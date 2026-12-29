'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {gzipSync,gunzipSync} = require('node:zlib');
const pkg = require('../package.json');
const project = path.resolve(__dirname,'..');
const east = path.join(project,'campus');
const work = path.resolve(process.env.CAMPUS_BUILD_ROOT || path.join(project,'.cache'));
const release = path.join(project,'dist');
const emblem = path.join(east,'emblem.png');
const name = pkg.productName;
const setupName = pkg.name + '-' + pkg.version + '-windows-x64-setup.exe';
const read = file => fs.readFileSync(file,'utf8');
const ensure = dir => { fs.mkdirSync(dir,{recursive:true}); return dir; };
const tempDir = prefix => fs.mkdtempSync(path.join(ensure(work),prefix+'-'));

// Store only render data in the compressed bundles. Generate local scripts at
// build time so the desktop app can load them offline under its CSP.
function stageRenderer(folder) {
  ensure(folder);
  const scripts = JSON.parse(read(path.join(east,'boot.js'))
    .match(/const scriptFiles = (\[[\s\S]*?\]);/)[1]);
  const files = [...scripts.filter(s => s !== 'joins.js'), 'index.html','game.css','boot.js','map.js','player.js','east-gate.webp','emblem.png'];
  for (const file of files) {
    const target = path.join(folder,file);
    ensure(path.dirname(target));
    fs.copyFileSync(path.join(east,file),target);
  }
  for (const key of ['joins','plots16','courtyards16','drifts16','type-cache','art-cache','glass-day','glass-late']) {
    const bytes = fs.readFileSync(path.join(project,'assets',key+'.json.gz'));
    const entries = Object.entries(JSON.parse(gunzipSync(bytes)));
    const body = entries.map(([id,value]) => {
      if (!/^CAMPUS_\w+$/.test(id)) throw Error('Invalid asset key in '+key);
      return 'window.'+id+'='+JSON.stringify(value)+';\n';
    }).join('');
    fs.writeFileSync(path.join(folder,key+'.js'),body);
  }
  // Tree workers need the same Three.js build as the main renderer.
  const three = fs.readFileSync(path.join(folder,'vendor','three.min.js'));
  const encoded = gzipSync(three).toString('base64');
  fs.writeFileSync(path.join(folder,'grove-lib.js'),'window.CAMPUS_GROVE_LIB="'+encoded+'";\n');
  return scripts;
}

module.exports = {project,east,work,release,pkg,name,emblem,setupName,ensure,tempDir,read,stageRenderer};
