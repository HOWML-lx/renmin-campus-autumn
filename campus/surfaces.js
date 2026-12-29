/* All paint and texture coordinates originate here. No web requests or external image files. */
function studyRandom(seed){
  // Park–Miller, folding at the Mersenne modulus. Keep the original
  // rule for non-integral authoring seeds and signed offsets.
  if(!Number.isInteger(seed)||seed<0||seed>=2147483647)
    return ()=>((seed=seed*16807%2147483647)/2147483647);
  return ()=>{
    const n=seed*16807;
    const m=(n&2147483647)+Math.floor(n/2147483648);
    seed=m>=2147483647?m-2147483647:m;
    return seed/2147483647
  }
}
function terrainNoise(seed=532712){
  const rnd=studyRandom(seed),values=new Float32Array(65536);
  for(let i=0;i<values.length;i++)values[i]=rnd()*2-1;
  return function(x,y){
    const i=Math.floor(x),j=Math.floor(y),ix=i&255,iy=(j&255)<<8;
    let a=x-i,b=y-j;
    a=a*a*(3-2*a);b=b*b*(3-2*b);
    const rx=(i+1)&255,ry=(iy+256)&65535;
    return (values[iy+ix]*(1-a)+values[iy+rx]*a)*(1-b)+(values[ry+ix]*(1-a)+values[ry+rx]*a)*b
  }
}
function paper(width,height=width){
  const cv=document.createElement('canvas');cv.width=width;cv.height=height;
  return cv.getContext('2d')
}
function paintMap(T,ctx,repeat=false,linear=false){
  const map=paintTexture16(T,ctx);
  if(!linear)map.colorSpace=T.SRGBColorSpace;
  if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
  map.anisotropy=4;
  return map
}
// Gradient broken up at three scales for highlights, edges and mineral grain.
function paintStoneRelief(ctx,random){
  const w=ctx.canvas.width,h=ctx.canvas.height;
  const img=ctx.getImageData(0,0,w,h),c=img.data;
  const noise=terrainNoise(30291);
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      const k=4*(x+y*w),a=.012*(x-y*.6),b=.013*(y+x*.42);
      const f=noise(a,b),g=noise(a*2.8,b*4.3),j=noise(x*.09,y*.14);
      const grain=noise(a*26,b*32);
      const vein=1-Math.min(1,Math.abs(.85*f+.14*g+.048*j+.019*grain)*32);
      const mica=grain>.57?24:0;
      const facet=Math.round((f*.7+g*.37+j*.17)*5)*3.95;
      const value=f*13+g*17+j*13+grain*11+vein*33+mica+random()*25+facet-11;
      const v=Math.min(1,(h-y)/74);
      c[k]=c[k]*.986+value+12;c[k+1]=c[k+1]*.98+value+23;
      c[k+2]=c[k+2]*.93+value+28+5*v
    }
  }
  ctx.putImageData(img,0,0)
}
// The broad light face around the lettering meets the broken upper surface
// on diagonal fault lines. A rounded bevel makes the fracture readable from the side.
function faceRelief(u,v){
  const ridge=(n,w)=>Math.max(0,1-Math.abs(n)/w);
  const upper=Math.min(1,Math.max(0,(v-.35)*3.4));
  return .082*ridge(v-.17+(u-.89)*1.31,.14)*upper
    +.069*ridge(u-.775+(v-.51)*.48,.039)*upper
    -.082*ridge(u-.801+(v-.51)*.49,.028)*upper
    +.092*ridge(u-.345+(v-.23)*.37,.072)*Math.min(1,v*3)
    -.062*ridge(u-.371+(v-.21)*.345,.026)
    +.06*ridge(v-.384-.038*Math.sin(24*u),.11)
    -.063*ridge(v-.399+(u-.835)*.45,.041)*upper
}
// Indexed subdivision keeps adjacent boulder facets watertight, even on the reverse.
function rockShell(T,positions,uvs,faces,stride){
  const positionsIn=positions.slice(),uv=uvs.slice();
  let levels=faces;
  // The first five quads in each section bear the inscription.
  let tags=Array.from({length:levels.length/3},(_,i)=>i<(positions.length/(3*stride)-1)*stride*2&&i%(stride*2)<10);
  for(let pass=0;pass<3;pass++){
    const cache=new Map(),next=[],ids=[];
    function mid(i,j){
      const key=Math.min(i,j)*65536+Math.max(i,j);
      if(cache.has(key))return cache.get(key);
      const idx=positionsIn.length/3;
      for(let k=0;k<3;k++)positionsIn.push((positionsIn[i*3+k]+positionsIn[j*3+k])/2);
      uv.push((uv[i*2]+uv[j*2])/2,(uv[i*2+1]+uv[j*2+1])/2);
      cache.set(key,idx);return idx
    }
    for(let i=0;i<levels.length;i+=3){
      const a=levels[i],b=levels[i+1],c=levels[i+2],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
      next.push(a,ab,ca,b,bc,ab,c,ca,bc,ab,bc,ca);
      const tag=tags[i/3];ids.push(tag,tag,tag,tag)
    }
    levels=next;tags=ids
  }
  const n=terrainNoise(821);
  const ink=[];
  for(let k=0;k<levels.length;k+=3){
    const a=levels[k],b=levels[k+1],c=levels[k+2];
    if(tags[k/3]&&Math.max(uv[a*2],uv[b*2],uv[c*2])>.24&&Math.min(uv[a*2+1],uv[b*2+1],uv[c*2+1])<.61)
       ink.push(a,b,c)
  }
  const low=positions[0],high=positions[positions.length-stride*3];
  const top=Math.max(...positions.filter((_,i)=>i%3===1));
  for(let i=0;i<positionsIn.length;i+=3){
    const x=positionsIn[i],y=positionsIn[i+1],z=positionsIn[i+2],q=x+y*.7-.23*z;
    const t=n(q*5,3*y)*.039+n(q*11,11*y)*.013+n(q*21,21*y)*.011;
    const u=uv[2*i/3],v=uv[2*i/3+1];
    const rough=Math.max(.21,Math.min(1,Math.max(.13-v,v-.326,.34-u,u-.81)*19+.21));
    positionsIn[i]=Math.max(low,Math.min(high,x+n(2*q+z,4*y+z)*.042*rough));
    positionsIn[i+1]=Math.min(top,y+n(4*q,4*z-y)*.043*rough);
    positionsIn[i+2]+=t*rough+faceRelief(u,v);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positionsIn,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(levels);
  geometry.computeVertexNormals();
  const lettering=geometry.clone();lettering.setIndex(ink);
  return {geometry,lettering}
}
// Contours traced in a 4x detail view of the university's frontal photo.
// Photo origin of the detail (380,324). Keep the original joins, negative
// spaces and uneven baseline. No local font, text layout or remote asset.
function carvedMotto(T,lettering,d){
  const glyphs=[
    // 实
    `M193 42 Q215 42 230 71 L281 54 Q293 49 308 78 Q286 111 238 111 Q209 105 195 107 L141 130 L112 120 Q161 105 189 93 L193 73 L179 69 L192 67 Z
    M77 132 Q91 128 110 169 Q95 200 80 236 L48 238 L43 215 Q71 154 77 132Z
    M106 193 Q128 198 142 194 Q158 184 171 143 L177 174 Q196 182 207 164 L207 144 L183 138 L225 131 Q235 134 237 154 L277 140 Q300 134 315 151 L312 161 Q265 162 230 176 Q224 217 225 250 L199 248 L194 257 L217 278 Q208 339 204 432 L178 425 Q148 459 102 524 L70 533 Q59 511 74 500 C98 489 150 428 152 410 L149 393 L165 414 L174 411 L175 370 L137 356 Q128 409 88 481 L79 441 L114 311 L144 336 L142 347 L175 363 L181 290 L149 286 Q167 275 174 259 L135 277 L104 274 L117 243 Q106 214 106 193Z
    M146 246 L161 249 L171 212 Z M187 212 L186 232 L195 238 L197 211 Z
    M144 311 Q169 312 168 325 L165 349 Q160 329 144 311Z
    M208 448 Q250 449 257 487 L246 502 L229 498 Q221 469 208 448Z`,
    // 事
    `M548 44 Q579 44 588 63 L582 77 L619 64 Q636 61 647 90 Q604 93 570 113 L567 128 Q617 125 611 152 L590 193 L562 194 L561 210 Q606 201 615 227 L614 249 Q580 305 568 330 L569 348 Q541 349 520 372 Q507 414 513 514 Q485 527 461 505 Q399 468 377 438 Q444 471 480 477 L486 387 Q454 399 445 382 L435 356 Q468 370 494 351 L497 313 L478 297 L475 282 Q505 296 507 281 L511 251 Q451 289 425 293 Q405 293 399 263 C437 267 475 238 518 221 L522 198 L494 189 L522 134 L539 129 L540 117 Q505 120 486 116 Q474 101 491 88 Q504 83 540 86 L547 81 Z
    M555 171 L563 178 L577 152 L569 153 Z
    M534 325 Q565 285 581 234 Q560 234 548 246 Q532 287 534 325Z`,
    // 求
    `M1013 77 Q1040 80 1056 106 L1043 113 Q1027 96 1013 77Z
    M915 63 Q941 60 957 89 L944 121 Q957 121 979 105 L1012 132 Q989 149 949 158 L922 178 Q909 236 909 269 L919 268 Q971 219 986 191 Q1000 189 1015 216 Q980 249 943 281 L904 286 Q894 385 897 474 L865 496 L847 448 L831 439 L834 404 L855 433 Q870 273 877 210 L846 216 Q827 206 824 174 Q866 164 895 154 L912 102 Z
    M811 269 Q832 264 849 303 Q830 308 795 336 Q818 294 811 269 Z
    M809 337 Q826 365 811 389 L767 462 Q745 458 730 431 Q790 371 809 337 Z
    M923 323 Q949 346 968 339 Q1016 322 1043 305 L1031 342 Q1002 384 979 393 Q950 393 923 323Z`,
    // 是
    `M1279 64 Q1326 39 1352 44 Q1361 46 1356 84 Q1328 127 1311 188 L1349 165 Q1363 162 1369 192 Q1320 225 1282 258 Q1302 273 1299 311 Q1310 318 1332 291 L1363 285 L1373 299 Q1339 307 1319 328 L1297 330 L1288 411 Q1342 441 1367 438 L1423 407 L1429 443 L1380 483 Q1361 482 1334 461 C1294 432 1261 413 1225 405 Q1193 467 1141 525 L1112 520 L1113 497 Q1142 488 1159 451 Q1203 380 1203 352 Q1220 347 1234 361 L1230 395 L1247 398 L1253 284 Q1237 287 1210 303 L1192 288 L1192 263 L1211 268 Q1250 244 1276 217 L1277 166 L1256 178 L1245 212 L1208 205 L1235 98 Q1257 97 1289 120 L1307 70 Z`
  ].map(path=>new Path2D(path));
  // Project in physical coordinates. The existing rock UVs stretch over the
  // irregular top and the buried base, which would bend the lower strokes.
  const {position,uv}=lettering.attributes;
  for(let i=0;i<position.count;i++){
    const x=50+872*(.5+(position.getX(i)-d.stone_center[1])/d.stone_width);
    const y=490-422*(position.getY(i)-.759)/d.stone_visible;
    uv.setXY(i,(x-368)/384,1-(y-300)/192)
  }
  const ctx=paper(2048,1024);
  ctx.scale(4/3,4/3);ctx.translate(48,96);
  for(const glyph of glyphs)ctx.fill(glyph,'evenodd');
  const [g,mat]=campusType.inlay(T,lettering,ctx,'#102826',[0,0,1],'实事求是',.012);
  const mesh=new T.Mesh(g,mat);
  mesh.userData.inscription=mesh.name='实事求是';
  mesh.castShadow=mesh.receiveShadow=true;return mesh
}
