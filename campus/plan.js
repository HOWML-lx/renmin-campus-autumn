'use strict';
// Draw the campus map in the same local metre grid as the 3D scene.
const svgPoint=([s,r])=>[-s,-r].join(',');
const path=(item,fill,stroke='',width=.55)=> {
 const rings=item.type==='MultiPolygon'?item.coordinates.flat():item.type==='LineString'?[item.coordinates]:item.coordinates;
 const d=rings.map(r=>'M'+r.map(svgPoint).join(' ')+(item.type==='LineString'?'':'Z')).join('');
 return '<path d="'+d+'" fill="'+fill+'" fill-rule="evenodd" stroke="'+(stroke||'none')+'" stroke-width="'+width+'" stroke-linejoin="round"/>'
};

function northPlan(Z,rect){
  let art=path(Z.asphalt,'#cac8bc')+path(Z.paving,'#f7f1de')+path(Z.green,'#a8be8a')+
          path(Z.paths,'#e9c5ab')+path(Z.twin.foot,'#8d6456');
  for(const {xy,size}of Z.low)art+=rect(...xy,size[0],size[1],'#ae7059');
  for(const [,x,y,w]of Z.gates)art+=rect(x,y,w,3.19,'#914831');
  for(const [x,y,w]of Z.shades)art+=rect(x,y,w,2.83,'#ab5c5e');
  return art
}

function redPlan(H,rect){
  const g=H.pergola;
  let art=path(H.paving,'#f5ebd6')+path(H.asphalt,'#c8c7bd')+path(H.green,'#a6bf86');
  art+=rect(...g.center,g.pitch*g.spans+1.04,5.182,'#946547');
  for(const t of [H.outerStair,H.westStair])art+=rect(t.s,(t.start+t.bottom)*.5,t.width,t.start-t.bottom,'#9cafa6');
  for(const [name,x,y,w,d] of H.details)if(Math.max(w,d)>=2.66)art+=rect(x,y,w,d,'#a58970');
  return art
}

function youyiPlan(H,rect){
  let art=path(H.paving,'#f3e9d6')+path(H.asphalt,'#c3c2b7')+path(H.green,'#aac37d')+
    path(H.garden.ren,'#fffae9')+path(H.well,'#928877');
  for(const h of H.houses)if(h.attached)art+=path(h.podium,'#d4b287','#a48267');
  for(const [s,r,w,d,k]of H.skylights)art+=rect(s,r,w,d,k==='stone'?'#cab991':'#92b9bd');
  for(const [a,b]of H.joints)art+=rect((a+b)/2,H.court.y,b-a,.802,'#927459');
  const [p,q]=H.bridge.axis;
  art+=rect((p[0]+q[0])/2,(p[1]+q[1])/2,q[0]-p[0],H.bridge.width,'#87aeb8');
  return art
}

function artsPlan(H,rect){
  let value=path(H.asphalt,'#babbb0')+path(H.paving,'#f8eee0')+path(H.plaza,'#efddc6')+path(H.green,'#afc787');
  const {center:[x,y],unit:[a,b]}=H.frames.arc;
  const rim=Array.from({length:47},(_,j)=>{
    const angle=H.drum.angle*(j/23-1),u=H.drum.edge*Math.sin(angle),v=H.drum.edge*Math.cos(angle);
    return [x+u*a-v*b,y+u*b+v*a]
  });
  value+=path({coordinates:[[[x,y],...rim,[x,y]]]},'#d0b282','#9c7754');
  for(const p of ['painter','sage','stone'])value+=rect(...H.spots[p],2.5,2.5,'#764b39');
  return value
}

function quarterPlan(){
  let result='';
  for(const H of Object.values(D.quarters)){
    result+=path(H.asphalt,'#c2c2bb')+path(H.paving,'#f6ebdb')+path(H.green,'#adc382');
    if(H.ball)result+=path(H.ball,'#6b9c86','#44745a',.28);
    if(H.pitch)result+=path(H.pitch,'#7faa69','#659c52',.71);
    for(const [a,b]of H.fences)result+=path({type:'LineString',coordinates:[a,b]},'none','#466454',.51)
  }
  return result
}

function homePlan(P){
 return path(P.asphalt,'#c8c6bd')+path(P.paving,'#faf5e5')+path(P.green,'#a0b988')
}

function westPlan(Y,rect,arcade){
  let art=path(Y.asphalt,'#c7c6bf')+path(Y.paving,'#fbf8ee')+path(Y.square,'#f8efe1')+
    path(Y.garden,'#acc18e');
  const {left,right,run,start,count,end}=Y.terrace;
  art+=rect((left+right)/2,(start+end)/2,right-left,end-start,'#f8efe1');
  for(let i=0;i<count;i++)art+=rect((left+right)/2,start+i*run,right-left,.12,'#ad9278');
  for(const [a,b]of Y.rails)art+=path({type:'LineString',coordinates:[a,b]},'none','#9c9387',.29);
  for(const t of Y.wells)art+=path(t,'#a59a8a','#745950',.34);
  for(const house of Y.houses){
    for(const t of house.volumes){
      const base=t.base>1,color=base?'#e7c9b892':t.top>50?'#ba7459':t.top>30?'#ca9076':'#d2a58e';
      art+=path(t.tag==='hxB'?arcade.podium:t.foot,color,'#9c715c',.42)
    }
  }
  for(const [s,r]of Y.portalPosts)art+=rect(s,r,2.12,2.12,'#815741');
  art+=rect(Y.portalWall[0],Y.portalWall[1],1.54,Y.portalWall[2],'#915840');
  const [x,z]=Y.statue,[a,b]=Y.statueUnit;
  const corner=(u,v)=>[x+a*u-b*v,z+b*u+a*v];
  art+=path({coordinates:[[corner(-2.5,-.7),corner(2.5,-.7),corner(2.5,.7),corner(-2.5,.7)]]},'#454238');
  for(const b of Y.benches)art+=rect(b[0],b[1],2.4,.71,'#835640');
  for(const coords of Y.overpass)art+=path({type:'LineString',coordinates:coords},'none','#9c9d96',11);
  return art
}

function districtPlan(X,rect){
  const {park,sport}=X,[x,z]=sport.center;
  let art=path(X.paving,'#fcf8ed')+path(X.garden,'#adc797')+path(park.square,'#ecd8bf');
  const B=D.baijia;
  art+=path(X.wu.plaza,'#eee1cd')+path(X.wu.verge,'#d9b988')+
    path(B.lawn,'#a2bf86')+path(B.flag,'#fff6de')+path(B.sand,'#ecd8b4')+
    path(B.court,'#eedec8')+path(B.deck,'#bc9970','#957854',.41)+
    path(B.bank,'#d6c4a0')+path(B.water,'#80b5b0','#528e8f',.177);
  for(const wing of B.wings)for(const {o:[s,r],u:[a,b],w} of wing){
    const line=[-1,1].map(k=>[s+k*a*w*.5,r+k*b*w*.5]);
    art+=path({type:'LineString',coordinates:line},'none','#356958',1.23)
  }
  for(const {o:[s,r],u:[a,b],w,h,posts,d} of B.ports){
    const q=(u,v)=>[s+u*a-v*b,r+u*b+v*a];
    art+=path({coordinates:[[q(-w/2,-d),q(-w/2,d),q(w/2,d),q(w/2,-d)]]},'#63886d','#365b4a',.22);
    for(const k of posts)for(const j of [-d,d])art+=rect(...q(k,j),.55,.55,'#73432a')
  }
  for(const {stones} of B.spans)for(const {corners} of stones)
    art+=path({coordinates:[corners]},'#f4f3e4','#67604f',.091);
  for(const [s,r]of B.bench)art+=rect(s,r,2.061,.622,'#7a5d42');
  for(const [s,r]of [B.rock,B.smallRock,B.lantern])art+=rect(s,r,1.29,1.19,'#77655b');
  const capsule=(r,c,stroke='none',weight=0)=>'<rect x="'+(-x-r)+'" y="'+(-z-r-sport.leg/2)+'" width="'+
    (2*r)+'" height="'+(2*r+sport.leg)+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+weight+'"/>';
  art+=path(park.track,'#cc8167')+capsule(sport.outside,'#c16c56');
  for(let j=0;j<=8;j++)art+=capsule(sport.inside+sport.lane_m*j,'none','#ffddbb',.238);
  art+=path(park.pitch,'#98b873','#f4f4d3')+rect(x,z,67.9,.352,'#f4f4d3')+
       '<circle cx="'+(-x)+'" cy="'+(-z)+'" r="9.15" fill="none" stroke="#f6f4de" stroke-width=".51"/>';
  for(const [a,b,l] of X.stands)art+=rect(a,b,4.7,l,'#538eac');
  for(const k of ['tennis','flood','westBasket','mixed'])art+=path(park[k],'#8da891','#587b5d');
  for(const [typ,s,r,q,w,h] of X.courts){
    const tip=(u,d)=>[s+u*Math.cos(q)-d*Math.sin(q),r+d*Math.cos(q)+u*Math.sin(q)];
    const outline=[tip(-w/2,-h/2),tip(w/2,-h/2),tip(w/2,h/2),tip(-w/2,h/2)];
    art+=path({coordinates:[outline]},typ==='tennis'||typ==='flood'?'#5e8ca3':'#c6876a','#fffaee',.336);
    art+=path({type:'LineString',coordinates:[tip(-w/2,0),tip(w/2,0)]},'none','#fffaed',.341)
  }
  return art
}

function campusPlan({hyp=true,arbor=true,foliage=true,running=true}={}){
 const C=D.central,S=C.surfaces;
 const rect=(s,r,w,h,c)=>'<rect x="'+(-s-w/2)+'" y="'+(-r-h/2)+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 let art=rect(460,119,1268,764,'#e5eadc')+path(L.base,'#b6c99e')+path(L.road,'#c7c6be')+path(L.paving,'#fffef4','#c3b996');
 if(hyp)art+=path(L.side,'#e9be84','#b28651')+path(L.steps,'#d4b894');
 art+=path(S.court,'#eae7d5')+path(S.courtBeds,'#acc690')+path(S.walk,'#fbf9ef')+path(S.beds,'#b7cea4')+path(S.turf,'#abca86','#779e6a')+path(S.red,'#ddc0ab')+path(S.axis,'#fff','#ccbfb3');
 const d=C.dims;
 art+=rect(...d.center,...d.rail,'#ac4937')+rect(...d.east_seal,2.56,2.56,'#854423')+
      rect(...d.west_stone,2.76,2.76,'#854423');
 for(const b of D.background)if(!b.outside)art+=path({coordinates:b.coords},'#cfd5c4','#b5bba9');
 art+=districtPlan(D.district,rect)+westPlan(D.west,rect,D.phase16.arcade)+homePlan(D.residence)+northPlan(D.zhixing,rect)+redPlan(D.honglou,rect)+youyiPlan(D.youyi,rect)+artsPlan(D.arts,rect)+quarterPlan();
 for(const t of C.steps.concat(D.district.stairs,D.west.steps,D.residence.steps,D.zhixing.steps,D.honglou.steps,D.youyi.steps,D.arts.steps,...Object.values(D.quarters).map(q=>q.steps))){
   const [a,b]=t.unit,l=t.landing+(t.advance??t.count*t.run);
   const q=(x,y)=>[t.center[0]+x*a-y*b,t.center[1]+x*b+y*a];
   art+=path({coordinates:[[q(-t.width*.5,0),q(t.width*.5,0),q(t.width*.5,l),q(-t.width*.5,l),q(-t.width*.5,0)]]},'#caad8c','#9b8068')
 }
 for(const b of D.blocks){
   if(b.phase07)continue;
   if(b.quarter){
     const tone=b.key==='jing11'?'#bd7962':b.style==='cycles'?'#96b2ba':b.phase13?'#d9b59a':b.phase14?'#dfc4a3':'#d1bcab';
     art+=path(b.podium,tone,'#947763');continue
   }
   if(b.phase11){art+=path(b.podium,b.key.startsWith('df')?'#d7a682':'#d9c6ac','#a88363');continue}
   if(b.phase10){art+=path(b.podium,b.key.startsWith('red')?'#dda286':'#ddc9ae','#ac876b');continue}
   if(b.phase09&&b.arches){art+=path(b.arches.base,'#d6c2a9','#ad9681');continue}
   for(const part of (b.authored&&b.parts)||[b])art+=path({coordinates:part.coords},part.height<1?'#efe2ce':'#d6c2a9','#ad9681')
 }
 art+=path(L.rails,'#907c63')+path(L.canopy,'#c9c3af','#a99d83')+path(L.supports,'#9b8876')+path(L.wings,'#ac9e88')+path(L.hedge,'#965948')+path(L.stone,'#564b3a')+path(L.fountain,'#d7d5c7','#8b846d');
 if(arbor)art+=path(L.rest,'#cab281','#887854')+path(L.posts,'#594627')+path(L.benches,'#814523');
 const dot=(s,r,rad,color,opacity=1)=>'<circle cx="'+(-s)+'" cy="'+(-r)+'" r="'+rad+'" opacity="'+opacity+'" fill="'+color+'"/>';
 for(const [rad] of D.dims.spray_rings)if(rad)art+='<circle cx="'+(-D.center[0])+'" cy="'+(-D.center[1])+'" r="'+rad+'" stroke="'+(running?'#398fa5':'#726455')+'" fill="none" stroke-width=".85"/>';
 if(foliage)for(const [a,b,rad,h,style] of D.planting){
   if(style==='bamboo')continue;
   const amber=style==='avenue'||style==='ginkgo'||style.startsWith('ash');
   art+=dot(a,b,style==='avenue'?4.4:Math.min(3.22,h*.235),amber?'#ce8c25':style==='maple'?'#b23521':style==='deciduous'||style==='poplar'?'#8f9e43':'#4f805d',amber?.61:.48)
 }
 art+='<g stroke="#fff" stroke-width=".44">'+[L.stonePOI,L.gate].map(p=>dot(...p.coordinates,.82,'#a5462e')).join('')+'</g>';
 // Show the actual cabin footprints away from the residential wings.
 const shops=[[D.phase16.arcade,'明德店','gift','#ad7452'],[D.phase16.chongdeShop,'崇德店','gift-east','#6c9f92']];
 const shopNames=shops.map(([pod,title,key,colour])=>{
   const [[x,z]]=pod.gift;
   art+=path(pod.shopPlan,colour,'#725848',.48);
   return [x+2.2,z+1+(pod.limits[0]+pod.limits[2])/2,title,key]
 });
 return {art,shopNames,dot}
}
