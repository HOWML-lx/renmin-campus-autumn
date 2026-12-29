/* Projected axes are in meters. The fountain has no raised base or water plane. */
function buildGarden(api){
 const {T,data,scene,push,box,rod,limb,group,soft,rand}=api;
 const [cs,cr]=data.center,d=data.dims,holes=[],rest=[];
 const at=(r,a)=>[cs+r*Math.sin(a),cr+r*Math.cos(a)];
 const v=(r,a,y)=>{const [s,x]=at(r,a);return [x,y,-s]};
 function tile(ri,ro,a,b,y,c){
   const corners=[v(ri,a,y),v(ro,a,y),v(ro,b,y)];
   if(ri!==0)corners.push(v(ri,b,y));
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(corners.flat(),3));
   g.setIndex(ri===0?[0,1,2]:[0,1,2,0,2,3]);g.computeVertexNormals();push(g,c);g.dispose()
 }
 group('Dry fountain - level paving');
 const tau=2*Math.PI;
 for(const [r0,r1,n,dark] of [[0,1.42,32,0],[1.42,1.9,48,1],[1.9,3,40,0],[3,4.38,52,0],[4.38,5,72,1],[5,6.36,72,0],[6.36,7.46,88,0],[7.46,8.1,96,1],[8.1,8.81,104,0]]){
   for(let i=0;i<n;i++){
     const stone=dark?[0x474651,0x4c4b54,0x55535a]:[0xc7c3b8,0xd7cebb,0xbfbbaf,0xc9c3b8];
     const a=tau*i/n,b=a+tau/n;
     tile(r0,r1,a,b,.023,0x777570);
     tile(r0+.007,r1-.007,a+.0017,b-.0017,.026,stone[Math.floor(rand()*stone.length)]);
   }
 }
 for(const [r,count,h] of d.spray_rings){
   for(let i=0;i<count;i++){
     const a=i*tau/count,[s,x]=at(r,a);
     rod(s,x,.025,.008,r?.088:.28,0xb69b63);
     rod(s,x,.033,.004,r?.052:.21,0x303d47);
     holes.push([x,-s,a,r,h]);
   }
 }
 group('Arbor - provisional');
 const inner=d.arbor_inner,outer=d.arbor_outer,H=d.arbor_height;
 for(const side of [0,Math.PI]){
  for(let j=0;j<32;j++){
   const a=side-.57+j*1.14/32,b=a+1.14/32;
   tile(inner-.8,outer+.5,a,b,.029,j%2?0xd4c1a1:0xdacbae)
  }
  for(let i=-2;i<=2;i++){
    const a=side+i*.255;
    for(const radius of [inner,outer]){
      const [s,x]=at(radius,a);rest.push([s,x,.17]);
      rod(s,x,.03,H,.13,0xd5c6a2);rod(s,x,.03,.34,.18,0x928275);
      rod(s,x,H-.19,.22,.18,0xc3b291)
    }
  }
  for(const radius of [inner,outer]){
   for(let i=0;i<24;i++){
     const a=side-.535+(i+.5)*1.07/24;
     box(...at(radius,a),H,radius*1.07/24+.018,.25,.22,0x8c6440,a)
   }
  }
  for(let i=-14;i<=14;i++){
    const a=side+i*.038;
    box(...at((inner+outer)/2,a),H+.19,.13,outer-inner+.9,.16,0xb4875b,a);
    // Arbor planting is swept entirely into the seasonal leaf layer.
    // Preserve the following spray seeds when upgrading archived footage.
    if(i%2===0)for(let k=0;k<12;k++)rand();
  }
 }
 for(const seat of data.seats){
   const a=seat.angle;
   for(let i=0;i<5;i++)box(...at(outer-1.19+i*.119,a),d.seat_height-.07,2.78,.109,.07,0xb87949,a);
   for(const k of [-1,1]){
     const b=a+.064*k;
     box(...at(outer-.94,b),.03,.10,.56,.36,0x494844,b);
     box(...at(outer-.676,b),.38,.085,.08,.56,0x494844,b)
   }
   for(let i=0;i<3;i++)box(...at(outer-.67,a),.57+i*.133,2.78,.062,.114,0xa56940,a);
 }
 // Jet centers follow y = v*t - g*t*t/2. Thin translucent sheets hold the cores,
 // point sprites carry spray, droplets and glints above the stone.
 const spray=new T.Group(), pos=[],vel=[],pattern=[],ribbons=[],uv=[],tri=[],cycles=[];
 const R=()=>rand()-.5;
 for(const [x,z,a,r,h] of holes){
   const dx=Math.cos(a),dz=-Math.sin(a),travel=r>7?-.73:r>3?-.36:r>1?.48:.1;
   const rise=Math.sqrt(19.62*h),duration=2*rise/9.81;
   const clouds=r===0?4700:r<2?350:r<6?100:42;
   const off=rand()*6.28;
   for(let i=0;i<clouds;i++){
     const fan=r?.47:i%3===0?1.89:.58;
     const j=R()*fan,k=R()*fan;
     pos.push(x+.045*R(),.068,z+.045*R());
     vel.push(dx*travel/duration+j,rise*(1+R()*(r?.21:.14)),dz*travel/duration+k);
     pattern.push(rand(),rand()*(r?.071:.15)+.033,off)
   }
   const width=r===0?.31:r<3?.097:r<6?.042:.018;
   for(let cross=0;cross<2;cross++){
     const n=r?15:26,base=ribbons.length/3;
     for(let i=0;i<=n;i++){
       const t=i/n;
       for(let sign of [-1,1]){
         const w=sign*width*(1+1.6*t);
         ribbons.push(x+dx*travel*t+(cross?w:0),.055+4*h*t*(1-t),z+dz*travel*t+(cross?0:w));
         uv.push(sign,t);cycles.push(off)
       }
       if(i){const q=base+i*2;tri.push(q-2,q-1,q,q-1,q+1,q)}
     }
   }
 }
 const clock={value:0},px={value:1};
 function geometry(position,attrs){
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(position,3));
    for(const [name,[data,n]]of Object.entries(attrs))g.setAttribute(name,new T.Float32BufferAttribute(data,n));return g
 }
 const dots=geometry(pos,{speed:[vel,3],pattern:[pattern,3]});
 const water=new T.Points(dots,new T.ShaderMaterial({
   uniforms:{time:clock,px},transparent:true,depthWrite:false,
   vertexShader:`uniform float time,px;attribute vec3 speed,pattern;varying float alpha,stretch;
    void main(){float vy=speed.y*(.97+.055*sin(time*2.+pattern.z));
    float t=fract(pattern.x+time*4.905/speed.y)*vy/4.905;
    vec3 p=position+vec3(speed.x,vy,speed.z)*t;p.y-=4.905*t*t;
    float gust17=${weather17.shader('position','time')};
    p.xz+=vec2(.927,.372)*max(0.,p.y)*t*(.039+.032*gust17);
    vec4 v=modelViewMatrix*vec4(p,1.);
    stretch=1.+.18*abs(vy-9.81*t);
    gl_Position=projectionMatrix*v;gl_PointSize=clamp(px*pattern.y*sqrt(stretch)/max(.25,-v.z),1.2,26.);
    alpha=(.52+.28*sin(pattern.x*42.+time*6.))*(1.-.916*smoothstep(31.,124.,-v.z));}`,
   fragmentShader:`varying float alpha,stretch;void main(){
    vec2 drop17=(gl_PointCoord-.5)*vec2(stretch,1.);
    float f=length(drop17);if(f>.5)discard;
    float sparkle=smoothstep(.71,.8,alpha);
    float rim17=smoothstep(.114,.431,f);
    float point17=1.-smoothstep(.03,.199,length(drop17+vec2(.151,.127)));
    vec3 hue17=mix(vec3(.491,.656,.728),vec3(.86,.938,1.),rim17);
    gl_FragColor=vec4(hue17+sparkle*vec3(1.3,1.15,.86)+point17*vec3(1.013,.98,.781),alpha*(1.-smoothstep(.252,.5,f)));
    #include <colorspace_fragment>
   }`
 }));
 const sheet=geometry(ribbons,{uv:[uv,2],phase:[cycles,1]});sheet.setIndex(tri);
 const streams=new T.Mesh(sheet,new T.ShaderMaterial({
   uniforms:{time:clock},transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:`uniform float time;attribute float phase;varying vec2 u;varying float fade;
    void main(){vec3 p=position;u=uv;p.y*=.946+.085*sin(time*2.+phase);
    p.x+=.0032*p.y*sin(time*3.5+phase+4.*u.y);
    p.xz+=vec2(.927,.372)*p.y*u.y*(.061+.051*${weather17.shader('position','time')});
    vec4 mv=modelViewMatrix*vec4(p,1.);
    fade=1.-.72*smoothstep(50.,113.,-mv.z);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying vec2 u;uniform float time;varying float fade;void main(){
    float a=pow(max(0.,1.-abs(u.x)),.86)*clamp(1.-u.y*.91,0.,1.);
    float wave=sin(95.*u.y-time*17.+u.x*8.);
    gl_FragColor=vec4(vec3(.782,.92,.995)+wave*.109,a*fade*(.81+.17*wave));
    #include <colorspace_fragment>
   }`
 }));
 for(const obj of [water,streams]){obj.frustumCulled=false;spray.add(obj)}
 splashDrops(api,spray,holes,clock,px);
 scene.add(spray);
 const floor=sprayPaving(api,clock);
 return {rest,floor,update(visible,t,height){spray.visible=visible;clock.value=t;px.value=height*.94}}
}
