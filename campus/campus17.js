'use strict';
// Small courtyards, sports ground and shopfronts. Each collidable addition is
// authored in the SAME metre frame as its mesh. A covered area has only pier,
// equipment and rear room footprints – its roof is not a ground obstruction.
function buildCampus17(api){
  const k=architecturalKit(api,api.data.quarters.jingyuan,170229);
  const grid=new Map(),cell=v=>Math.floor(v/12),boxes=[],air=[];
  function block(f,x,d,width,depth,label,top=0,ground=true){
    const [s,r]=f.pt(x,d),[m,n]=f.pt(x+1,d),a=m-s,b=n-r;
    const u=width*.5,v=depth*.5,w=u*Math.abs(a)+v*Math.abs(b),h=u*Math.abs(b)+v*Math.abs(a);
    if(top>3.4)air.push([s-w-.71,s+w+.71,r-h-.71,r+h+.71,top+1.92]);
    if(!ground)return;
    const item={s,r,a,b,u,v,label};boxes.push(item);
    for(let i=cell(s-w-1);i<=cell(s+w+1);i++)for(let j=cell(r-h-1);j<=cell(r+h+1);j++){
      const key=i*4096+j;
      if(!grid.has(key))grid.set(key,[]);
      grid.get(key).push(item);
    }
  }
  function clear(s,r,radius=.35){
    const bucket=grid.get(cell(s)*4096+cell(r));
    if(bucket)for(const {s:x,r:z,a,b,u,v} of bucket){
      const i=Math.max(0,Math.abs((s-x)*a+(r-z)*b)-u);
      const j=Math.max(0,Math.abs((r-z)*a-(s-x)*b)-v);
      if(i*i+j*j<radius*radius)return false;
    }
    return true;
  }
  const districts=[];
  function zone(name,fn){
    k.sector('17 / '+name);districts.push(name);
    fn();k.flush();
  }
  k.block17=block;k.zone17=zone;
  bookshop17(k);
  sportsHome17(k);
  lanes17(k);
  everyday17(k);
  masonry17(k);
  landmarks17(k,api.data);
  drains17(k);
  const windows=glazingDetails17(k,api.glass.probes);
  api.data.phase17.air=air;
  window.CAMPUS17stats={windows,districts,bodies:boxes.length,flight:air.length};
  return {clear,boxes,air};
}

function bookshop17(k){
  const {side,flat,glass,skin,raised,pipe,doorSet,block17:block,zone17:zone}=k;
  const f=side([395.1111,404.2082],[394.8102,418.8737]),g=k.frames.jingYardS;
  const iron=0x23514a,sill=0xd4c6a9,cedar=0x98512c,brass=0xe1b165,ink=0x28363a;
  const paper=0xefe5d4,blue=0x5b9ead,rust=0xaf4827,green=0x65856d;
  const rng=studyRandom(4171),pick=a=>a[Math.floor(rng()*a.length)];
  function books(a,x,y,w,d){
    const n=Math.max(2,Math.round((w-.15)/.167)),unit=(w-.14)/n;
    a.B(x,d-.085,y-.055,w,.26,.057,cedar);
    for(let i=0;i<n;i++){
      const p=x+unit*(i+.5-n/2),h=.21+.146*rng(),z=d-.078+.022*rng();
      const hue=pick([0x92443e,0xcb793a,0xc9a36c,paper,0xa4a47a,0x437571,ink,0x386074]);
      a.B(p,z,y+.002,unit-.009,.16,h,hue);
      flat(a,p,z+.082,y+h*.67,unit*.63,.014,hue===paper?ink:paper);
      if(i%3===0)flat(a,p,z+.083,y+.032,unit*.48,.018,brass);
    }
  }
  function shelf(a,x,d,y,w){
    a.B(x,d,y,w,.14,1.41,0x46352a);
    for(const s of [-1,1])a.B(x+s*(w*.5-.03),d+.133,y,.066,.28,1.422,cedar);
    for(let j=0;j<3;j++)books(a,x,y+.075+.441*j,w-.118,d+.252);
    a.B(x,d+.13,y+1.362,w+.025,.35,.062,0xb67c4e);
  }
  zone('静园 · 明德书店',()=>{
    // East gable. The painted panels use original, low-relief page and leaf
    // shapes. The book spines sit in front of the backing, behind the mullions.
    f.B(0,.145,.06,14.63,.374,6.36,0x929b9b);
    for(let i=0;i<11;i++)flat(f,0,.336,3.427+.268*i,14.61,.013,0x788686);
    f.hole([[-7.52,6.312],[7.52,6.312],[0,8.042]],.061,.28,0x8f9998);
    for(const s of [-1,1]){
      const slope=k.sheet('trim').face;
      slope([f.pt(0,.184,8.04),f.pt(s*7.517,.184,6.365),f.pt(s*7.517,-3.432,6.395),
             f.pt(0,-3.432,7.732)],0x526867,null,s<0);
      if(s>0)pipe(f.pt(0,.189,8.065),f.pt(0,-3.502,7.772),.071,0x687676);
      f.span(0,8.085,s*7.663,6.349,.31,.256,.31,rust);
      f.span(0,7.932,s*7.599,6.213,.37,.052,.138,0x713e2a);
      f.B(s*7.219,.338,.06,.247,.145,6.278,0x6e7c7c);
    }
    // The dormitory still has its own address and entry on the yard side.
    f.B(0,.439,.066,13.82,.39,3.328,0x627876);
    f.B(0,.688,.092,13.92,.265,.218,sill);
    f.B(0,.683,3.256,14.11,.488,.195,iron);
    f.B(0,.745,3.419,14.18,.52,.067,sill);
    f.B(0,.576,3.74,7.164,.55,1.559,iron);
    for(const y of [3.831,5.192])flat(f,0,.856,y,6.94,.018,brass);
    raised(f,'明德书店',0,.871,3.989,4.074,1.056,'#ffe7ba');
    raised(f,'M I N G D E    B O O K S',0,.412,5.534,4.597,.334,'#f9ecd5','Georgia');
    doorSet(f,0,.708,.087,2.938,2.938,2,iron,.27,{handle:brass,cross:true});
    f.B(0,1.01,.078,3.541,.93,.061,0x9b9484);
    for(const s of [-1,1]){
      const x=s*3.46;
      f.B(x,.677,.28,3.55,.135,2.766,ink);
      for(let i=0;i<2;i++)shelf(f,x-.83+1.66*i,.757,.424,1.617);
      glass(f,x,.766,1.925,3.173,1.099,4,1,{heavy:true,c:iron,mirror:.2});
      f.B(x,.898,.337,3.458,.504,.098,sill);
      for(const i of [-1,0,1])f.B(x+1.668*i,.929,.387,.082,.33,2.762,iron);
      f.B(s*1.571,.918,.304,.228,.302,2.912,iron);
      f.B(s*1.571,.929,.243,.283,.381,.187,sill);
      f.B(s*1.571,.972,2.989,.215,.25,.096,brass);
      const p=s*6.066;
      f.B(p,.71,.29,1.545,.133,2.872,blue);
      // Painted stack, open pages and a ginkgo twig.
      for(let j=0;j<6;j++)f.B(p+Math.sin(j*3.1)*.094,.805,.442+j*.115,1.103-j*.028,
          .065,.108,[green,paper,0xc99949,ink,rust,paper][j]);
      for(const t of [-1,1]){
        f.span(p,1.207,p+t*.57,1.464,.848,.105,.048,iron);
        f.span(p,1.288,p+t*.54,1.565,.862,.108,.045,paper);
      }
      f.span(p,1.466,p+s*.146,2.587,.84,.032,.045,green);
      for(let j=0;j<4;j++){
        const t=j%2?-1:1,u=p+s*(.036*j+.04),y=1.676+.21*j;
        f.hole([[u,y],[u+t*.351,y+.052],[u+t*.537,y+.299],[u+t*.243,y+.277]],.842,.026,j%2?brass:paper);
      }
      pipe(f.pt(s*1.96,.396,4.18),f.pt(s*1.96,2.047,3.297),.029,ink);
      f.B(s*2.066,1.879,3.03,.31,.163,.074,0xffde99);
    }
    f.B(0,1.168,3.126,4.753,1.953,.141,iron);
    f.B(0,2.102,3.134,4.798,.121,.164,cedar);
    for(let j=-6;j<=6;j++)f.B(.344*j,1.46,3.277,.044,1.291,.048,0x57766c);
    block(f,0,.402,14.72,.814,'明德书店',8.11);
    for(const s of [-1,1])block(f,s*3.492,.91,3.67,.392,'临街书架');
    // A projecting sign is visible from the lane between buildings.
    const flag=side(f.pt(-6.457,.518),f.pt(-6.457,2.016));
    f.B(-6.484,1.071,3.945,.085,2.022,.077,iron);
    for(const x of [-.489,.489])flag.post(x,.009,3.714,.294,.023,ink);
    flag.B(0,0,2.859,1.447,.157,.91,iron);
    raised(flag,'书',0,.094,2.984,.712,.671,'#ffe0a0');
  });
  zone('静园 · 书店南巷',()=>{
    // Windows, not another dorm entrance. Position of the counter along
    // this frontage is estimated from the two neighbouring shop nodes.
    const x=11.521;
    g.B(x,.125,.082,6.221,.369,3.28,0xe7dec6);
    g.B(x,.348,.07,6.299,.199,.871,0x5b8175);
    for(let i=-14;i<=14;i++)flat(g,x+i*.208,.453,.147,.025,.74,0x476961);
    glass(g,x,.346,.957,5.574,1.679,5,1,{heavy:true,c:iron,mirror:.232});
    g.B(x,.583,.92,5.812,.728,.087,0xc4a171);
    for(let i=-7;i<=7;i++){
      const hue=i%2?0x486c61:0xf5e4ba;
      g.B(x+i*.403,.788,2.684,.402,1.196,.126,hue);
      g.B(x+i*.403,1.369,2.539,.401,.054,.143,hue);
    }
    g.B(x,.296,2.89,5.296,.271,.801,iron);
    raised(g,'毛师傅  GELATO',x,.445,2.995,3.781,.565,'#fff0ce','sans');
    block(g,x,.31,6.28,.66,'静园南巷橱窗');
    g.B(20.914,.18,.087,7.097,.383,3.218,iron);
    for(const u of [19.266,22.529]){
      shelf(g,u,.452,.31,3.099);
      glass(g,u,.437,1.823,3.108,.947,3,1,{heavy:true,c:iron,mirror:.217});
    }
    g.B(20.926,.54,.191,6.841,.491,.125,cedar);
    g.B(20.926,.41,2.862,7.074,.77,.448,iron);
    raised(g,'明 德 书 店',20.926,.819,2.894,2.287,.403,'#f5ddbb');
    block(g,20.926,.398,7.174,.799,'书店南橱窗');
  });
}



function sportsHome17(k){
  const {frame,glass,raised,pipe,side,flat,doorSet,block17:block,zone17:zone}=k;
  const f=frame([594,-133.52],[0,-1]);
  const enamel=0xf2eee0,iron=0x33454b,green=0x277867,fire=0x9e382f,
    seat=0x263038,tan=0xc19a58,steel=0x94a3a6,white=0xd3dad5,mat=0x416d68;
  function bench(a,u,z,bar=true){
    block(a,u,z,bar?2.17:.89,2.04,'健身区 · 卧推凳');
    a.B(u,z,.082,bar?2.205:1.01,2.156,.038,0x384542);
    for(const i of [-1,1]){
      a.B(u,z+.741*i,.128,.683,.085,.079,steel);
      a.B(u,z+.741*i,.198,.092,.081,.286,white);
      a.B(u,z+i*.717,.462,.36,.282,.085,seat);
      if(!bar)continue;
      const x=u+.617*i;
      a.B(x,z+.467,.128,.107,1.07,.082,steel);
      a.B(x,z+.621,.197,.074,.086,1.498,white);
      a.B(x,z+.546,1.298,.092,.18,.057,iron);
      for(let j=0;j<9;j++)flat(a,x,z+.669,.681+j*.107,.033,.032,iron);
      pipe(a.pt(x,z+.061,.174),a.pt(x,z+.609,.831),.032,steel);
      for(let j=0;j<2;j++)pipe(a.pt(u+i*(.818+j*.068),z+.489,1.376),a.pt(u+i*(.882+j*.068),z+.489,1.376),.228-j*.056,seat);
    }
    if(bar)pipe(a.pt(u-1.048,z+.489,1.376),a.pt(u+1.048,z+.489,1.376),.027,steel);
    a.B(u,z,.431,.38,1.164,.103,seat);
    a.B(u,z,.38,.083,1.597,.067,steel);
  }
  zone('网球场南 · 体育之家',()=>{
    // The light L roof is visible in both aerial epochs. The front is open
    // to the west. The heated training room is set back from the colonnade.
    f.B(-.08,-12.24,.056,12.154,24.252,.046,mat);
    for(let i=-4;i<=4;i++)f.B(i*1.14,-7,.1021,.016,13.816,.002,0x527976);
    const w=11.791,room=frame([579.486,-133.52],[0,-1]);
    f.B(0,-19.289,.043,w,9.61,3.583,white);
    f.B(3.474,-26.193,.048,4.804,4.33,3.379,0xb6c1c0);
    block(f,0,-19.289,w,10.043,'体育之家 · 室内');
    block(f,3.474,-26.193,4.98,4.41,'体育之家 · 配房');
    for(const i of [-1,1]){
      const x=i*3.553;
      glass(room,x,.092,.672,3.784,2.258,3,1,{heavy:true,c:steel,mirror:.231});
      room.B(x,.111,.554,3.885,.331,.115,enamel);
      const wall=side(room.pt(i*5.9,-4.801+i*4.807),room.pt(i*5.9,-4.801-i*4.807));
      for(let j=-1;j<=1;j++){
        glass(wall,j*3.073,.059,.679,2.266,2.219,2,1,{c:iron,mirror:.194,heavy:true});
        wall.B(j*3.073,.111,.56,2.429,.313,.116,white);
      }
      wall.B(0,.036,.061,9.592,.071,.414,0x768485);
    }
    doorSet(room,0,.063,.116,2.506,2.856,2,iron,.24,{band:true});
    room.B(0,.173,3.014,4.328,.292,.644,green);
    raised(room,'体育之家',0,.333,3.046,2.213,.566,'#fff2dc','sans');
    f.B(3.488,-26.17,3.421,5.295,4.891,.173,0xd6d9d6);
    for(let i=0;i<9;i++)f.B(1.159+.588*i,-26.222,3.594,.031,4.766,.056,white);
    // Girders, braces and hanging luminaires below a folded standing seam roof.
    for(let j=0;j<=6;j++){
      const d=-.381-j*3.89;
      for(const i of [-1,1]){
        if(j<4){
          f.B(5.748*i,d,.109,.165,.15,3.782,enamel);
          f.B(5.748*i,d,.09,.276,.33,.246,steel);
          block(f,5.748*i,d,.315,.351,'体育之家 · 钢柱');
          f.span(5.68*i,2.939,4.845*i,3.761,d,.092,.081,steel);
        }
        f.span(6.259*i,3.853,0,4.445,d,.179,.156,steel);
        for(let a=0;a<4;a++)f.span(1.39*i*a,4.33-a*.127,(a+.56)*1.39*i,3.801,d,.051,.04,steel);
      }
      f.B(0,d,3.659,11.671,.159,.158,enamel);
      if(j<4)for(const x of [-2.581,2.581]){
        f.post(x,d,3.33,.382,.017,iron);
        f.post(x,d,3.279,.138,.139,white);
        f.post(x,d,3.241,.042,.211,0xffefc5);
      }
    }
    for(const i of [-1,1]){
      f.span(6.397*i,3.952,0,4.562,-11.967,.126,24.601,0xe4e5de);
      for(let j=0;j<=40;j++)f.span(6.381*i,4.034,0,4.645,.231-j*.608,.046,.044,0xbcc8c7);
      f.B(i*6.342,-11.961,3.783,.153,24.682,.239,0xc9d1cf);
      f.B(i*5.693,-6.818,3.4,.126,13.051,.327,green);
    }
    f.B(0,-11.969,4.558,.18,24.66,.144,steel);
    block(f,0,-11.972,12.841,24.791,'体育之家顶棚',4.721,false);
    f.B(0,-.368,3.097,11.723,.238,.637,green);
    f.B(0,-.205,3.078,11.884,.249,.086,enamel);
    raised(f,'体育之家',0,-.222,3.17,2.652,.521,'#f0e6d6','sans');
    for(const i of [-1,1])flat(f,i*3.603,-.241,3.412,3.891,.022,enamel);
    for(const i of [-1,1])for(let j=0;j<3;j++)bench(f,3.81*i,-3.017-j*3.872,j!==1);
    // Parallel bars with rounded elbows and pull-up bars along the edge.
    for(const i of [-1,1]){
      const x=4.182*i,z=3.962;
      block(f,x,z,1.412,2.793,'体育之家 · 室外器械');
      for(const a of [-1,1]){
        const p=x+a*(i>0?.68:.34);
        for(const j of [-1,1]){
          f.post(p,z+j*1.141,.073,i>0?2.32:1.157,.059,green);
          f.post(p,z+j*1.141,.077,.124,.138,steel);
          f.post(p,z+j*1.141,i>0?2.361:1.18,.101,.068,tan);
        }
        if(i>0)pipe(f.pt(x-.704,z+a*1.141,2.389),f.pt(x+.704,z+a*1.141,2.389),.026,steel);
        else pipe(f.pt(p,z-1.177,1.238),f.pt(p,z+1.177,1.238),.032,steel);
      }
    }
  });
}
