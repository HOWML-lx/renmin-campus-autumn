'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {project,east,work,release,pkg,name,emblem,setupName,ensure,tempDir,read,stageRenderer} = require('./common.cjs');

const archives = {
  electron:{
    file:'electron-v45.8.2-win32-x64.zip',
    url:'https://github.com/electron/electron/releases/download/v45.8.2/electron-v45.8.2-win32-x64.zip',
    digest:'995589212d0daceb6e37e828dcc565765c343aba9bf2b7acbc4f912c8b1be3b3'
  },
  nsis:{
    file:'nsis-3.12.zip',
    url:'https://downloads.sourceforge.net/project/nsis/NSIS%203/3.12/nsis-3.12.zip',
    digest:'56581f90db321581c5381193d796fffcf2d24b2f8fed2160a6c6a3baa67f2c4f'
  }
};
const sum = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const digest = file => sum(fs.readFileSync(file));
const run = (file,args,cwd) => execFileSync(file,args,{cwd,windowsHide:true,stdio:'inherit'});

function extract(source,dir) {
  const archive = path.join(work,source.file);
  if (!fs.existsSync(archive) || digest(archive) !== source.digest) {
    const candidate = path.join(dir,source.file);
    run('curl.exe',['--retry','3','--retry-all-errors','--connect-timeout','25','--fail','--location','--silent','--show-error','--output',candidate,source.url],dir);
    assert.equal(digest(candidate),source.digest,'Archive mismatch: '+source.file);
    fs.copyFileSync(candidate,archive);
  }
  run('tar.exe',['-xf',archive,'-C',dir],dir);
}

// Downsample the master independently for each Windows shell icon size.
async function makeArtwork(dir,bin) {
  const {Resvg} = require('@resvg/resvg-js'), {Data} = require('resedit');
  const sharp = require('sharp');
  const ico = new Data.IconFile();
  for (const size of [16,20,24,32,40,48,64,128,256]) {
    const png = await sharp(emblem).resize(size).png().toBuffer();
    ico.icons.push({data:new Data.RawIconItem(png,size,size,32)});
  }
  const iconFile = Buffer.from(ico.generate());
  fs.writeFileSync(path.join(dir,'autumn.ico'),iconFile);
  // A distinct icon path refreshes shortcuts on top of the 1.0 installation.
  fs.writeFileSync(path.join(bin,'autumn.ico'),iconFile);

  const mark = '<image x="35" y="61" width="94" height="94" href="data:image/png;base64,' +
    (await sharp(emblem).resize(188).png().toBuffer()).toString('base64') + '"/>';
  const panel = '<svg xmlns="http://www.w3.org/2000/svg" width="164" height="314">' +
    '<rect width="164" height="314" fill="#123732"/>' +
    '<circle cx="82" cy="108" r="54" fill="none" stroke="#dfbd75" opacity=".55"/>' +
    '<circle cx="82" cy="108" r="59" fill="none" stroke="#dfbd75" opacity=".24"/>' + mark +
    '<g fill="none" stroke="#d7b879" stroke-width=".9" opacity=".64">' +
    '<path d="M-3 323 82 228 167 323M-24 323 82 228 188 323M52 325 82 228 112 325M82 228V171"/>' +
    '<path d="M67 186H97M74 192H90M0 237 82 228 164 237M0 258 82 228 164 258M0 280 82 228 164 280"/>' +
    '</g></svg>';
  const image = new Resvg(panel,{fitTo:{mode:'zoom',value:2}}).render();
  // NSIS welcome pages use a 24-bit bottom-up DIB.
  const {width:w,height:h,pixels} = image, row = (3*w+3)&~3;
  const bmp = Buffer.alloc(54+row*h);
  bmp.write('BM'); bmp.writeUInt32LE(bmp.length,2); bmp.writeUInt32LE(54,10);
  bmp.writeUInt32LE(40,14); bmp.writeUInt32LE(w,18); bmp.writeUInt32LE(h,22);
  bmp.writeUInt16LE(1,26); bmp.writeUInt16LE(24,28); bmp.writeUInt32LE(row*h,34);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const k = 4*(y*w+x), i = 54+(h-1-y)*row+3*x;
    bmp[i]=pixels[k+2]; bmp[i+1]=pixels[k+1]; bmp[i+2]=pixels[k];
  }
  fs.writeFileSync(path.join(dir,'welcome.bmp'),bmp);
  return ico.icons.map(item=>item.data);
}

async function writeLauncher(runtime,bin,icons,headerHash) {
  const re = require('resedit'), fuses = require('@electron/fuses');
  const exe = re.NtExecutable.from(fs.readFileSync(path.join(runtime,'electron.exe')),{ignoreCert:true});
  const resources = re.NtExecutableResource.from(exe);
  const [group] = re.Resource.IconGroupEntry.fromEntries(resources.entries);
  re.Resource.IconGroupEntry.replaceIconsForResource(resources.entries,group.id,group.lang,icons);
  const filename = name+'.exe';
  for(const v of re.Resource.VersionInfo.fromEntries(resources.entries)) {
    for(const lang of v.getAllLanguagesForStringValues()) {
      v.setFileVersion(pkg.version+'.0',lang.lang);
      v.setProductVersion(pkg.version+'.0',lang.lang);
      v.removeStringValue(lang,'SquirrelAwareVersion');
      v.setStringValues(lang,{
        CompanyName:'秋日漫游（个人项目）',FileDescription:pkg.description,InternalName:filename,
        OriginalFilename:filename,ProductName:name,LegalCopyright:'秋日漫游 · Electron contributors'
      });
    }
    v.outputToResourceEntries(resources.entries);
  }
  const integrity = Buffer.from(JSON.stringify([{file:'resources\\app.asar',alg:'SHA256',value:headerHash}]));
  resources.entries.push({type:'INTEGRITY',id:'ELECTRONASAR',lang:1033,codepage:0,bin:Uint8Array.from(integrity).buffer});
  resources.outputResource(exe);
  const dest = path.join(bin,filename);
  fs.writeFileSync(dest,Buffer.from(exe.generate()));
  const {FuseV1Options:F} = fuses;
  await fuses.flipFuses(dest,{
    version:fuses.FuseVersion.V1,
    [F.RunAsNode]:false,
    [F.EnableNodeOptionsEnvironmentVariable]:false,
    [F.EnableNodeCliInspectArguments]:false,
    [F.OnlyLoadAppFromAsar]:true,
    [F.EnableEmbeddedAsarIntegrityValidation]:true
  });
  const wired = await fuses.getCurrentFuseWire(dest);
  assert.equal(wired[F.OnlyLoadAppFromAsar],49);
  assert.equal(wired[F.EnableEmbeddedAsarIntegrityValidation],49);
}

async function buildApp() {
  if (process.platform !== 'win32' || process.arch !== 'x64') throw Error('Build on Windows x64');
  const development=process.argv.includes('--dev');
  const dir=development ? ensure(path.join(work,'dev')) : tempDir('build');
  const runtime=ensure(path.join(dir,'runtime'));
  const app=ensure(path.join(dir,'app')), bin=ensure(path.join(dir,'windows-x64'));
  extract(archives.electron,runtime);
  const modules=stageRenderer(path.join(app,'campus'));
  for(const filename of ['main.cjs','preload.cjs']) fs.copyFileSync(path.join(project,filename),path.join(app,filename));
  const {name:projectName,version,description,productName,main}=pkg;
  fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({name:projectName,productName,version,description,main}));
  if (development) {
    run(path.join(runtime,'electron.exe'),[app],app);
    return;
  }
  const asar = require('@electron/asar');
  const archive = path.join(ensure(path.join(bin,'resources')),'app.asar');
  await asar.createPackage(app,archive);
  const headerHash=sum(asar.getRawHeader(archive).headerString);
  for(const entry of fs.readdirSync(runtime,{withFileTypes:true})) {
    if (entry.isFile() && !['electron.exe','version'].includes(entry.name)) {
      fs.copyFileSync(path.join(runtime,entry.name),path.join(bin,entry.name));
    }
  }
  ensure(path.join(bin,'locales'));
  for(const locale of ['zh-CN','zh-TW','en-US']) {
    const file = path.join('locales',locale+'.pak');
    fs.copyFileSync(path.join(runtime,file),path.join(bin,file));
  }
  fs.copyFileSync(path.join(east,'vendor','THREE-LICENSE.txt'),path.join(bin,'THREE-LICENSE.txt'));
  const geo = ensure(path.join(bin,'map-data'));
  const data = path.join(project,'map-data');
  for(const f of fs.readdirSync(data).filter(f => f.endsWith('.geojson'))) {
    fs.copyFileSync(path.join(data,f),path.join(geo,f));
  }
  fs.copyFileSync(path.join(project,'LICENSE'),path.join(bin,'APPLICATION-LICENSE.txt'));
  fs.writeFileSync(path.join(bin,'开始漫游.txt'),'\ufeff'+read(path.join(project,'NOTICES.txt')).replace(/\r?\n/g,'\r\n'));
  await writeLauncher(runtime,bin,await makeArtwork(dir,bin),headerHash);
  const files = fs.readdirSync(bin,{recursive:true}).filter(f=>fs.statSync(path.join(bin,f)).isFile()).sort();
  const hashes = {};
  for (const f of files) hashes[f] = digest(path.join(bin,f));
  const info={dir,bin,files,hashes,headerHash,modules:modules.length,appSize:files.reduce((n,f)=>n+fs.statSync(path.join(bin,f)).size,0)};
  fs.writeFileSync(path.join(work,'latest.json'),JSON.stringify(info,null,2));
  console.log('Desktop build',bin,'size',info.appSize,'bytes');
  return info;
}

function installer(info) {
  const {bin,dir,files,appSize}=info;
  extract(archives.nsis,dir);
  // Generate an exact uninstall list: never recursively remove a chosen directory.
  const subdirs = [...new Set(files.map(f=>path.dirname(f)).filter(f=>f!=='.'))];
  const commands = files.map(f=>'  Delete "$INSTDIR\\'+f+'"')
    .concat(subdirs.map(f=>'  RMDir "$INSTDIR\\'+f+'"')).join('\r\n');
  fs.writeFileSync(path.join(dir,'manifest.nsh'),'\ufeff'+commands+'\r\n');
  fs.writeFileSync(path.join(dir,'setup.nsi'),'\ufeff'+read(path.join(__dirname,'setup.nsi')));
  run(path.join(dir,'nsis-3.12','makensis.exe'),['/V3','/DVERSION='+pkg.version,
    '/DPRODUCT='+name,'/DAPP_SIZE='+Math.ceil(appSize/1024),'/DAPP_DIR='+bin,'/DOUT='+path.join(dir,setupName), 'setup.nsi'],dir);
  const setup=path.join(dir,setupName);
  fs.mkdirSync(release,{recursive:true});
  const target=path.join(release,setupName);
  fs.copyFileSync(setup,target);
  const hash=digest(target);
  assert.equal(hash,digest(setup));
  fs.writeFileSync(target+'.sha256',hash+'  '+setupName+'\n');
  console.log('Installer',target,fs.statSync(target).size,hash);
  return target;
}

module.exports={buildApp,installer,digest};
if(require.main===module) buildApp().then(info=>{
  if(info && !process.argv.includes('--app-only')) installer(info);
}).catch(err=>{console.error(err);process.exitCode=1});
