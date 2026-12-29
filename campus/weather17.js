'use strict';
// Time is supplied by the scene (not wall time). Bend is measured in world
// space. The front travels toward +X,+Z and slows in the short ground cover.
const weather17=(()=>{
  const a=[.364,.146,1.14],b=[.837,-.102,1.897];
  function gust(x,z,t){
    return .635*Math.sin(t*a[2]-a[0]*x-a[1]*z)+.365*Math.sin(t*b[2]-b[0]*x-b[1]*z)
  }
  function shader(p,t){
    const wave=v=>'sin('+t+'*'+v[2]+'-dot('+p+'.xz,vec2('+v[0]+','+v[1]+')))';
    return '(.635*'+wave(a)+'+.365*'+wave(b)+')'
  }
  return {gust,shader}
})();

/** A shore distance field in metres. Includes both stone crossings, the
 * garden lantern and the inscription rock, using the same footprint as the
 * water mesh. The texture and floating leaves stay resident only once. */
function shallows17(T,scene,B,deep,time){
  const n=512,unit=n/34,data=new Uint8Array(n*n);
  const rnd=studyRandom(712713);
  function contour(points,radius,repeat=false){
    for(let j=1;j<points.length+(repeat?1:0);j++){
      const [s,r]=points[j-1],[u,v]=points[j%points.length];
      const dx=u-s,dz=v-r,D=1/Math.max(.0000001,dx*dx+dz*dz);
      const left=Math.max(0,Math.floor((Math.min(s,u)-radius-651)*unit));
      const right=Math.min(n,Math.ceil((Math.max(s,u)+radius-651)*unit));
      const top=Math.max(0,Math.floor((Math.min(r,v)-radius-148)*unit));
      const end=Math.min(n,Math.ceil((Math.max(r,v)+radius-148)*unit));
      for(let y=top;y<end;y++)for(let x=left;x<right;x++){
        const a=(x+.5)/unit+651-s,b=(y+.5)/unit+148-r;
        const t=Math.min(1,Math.max(0,(a*dx+b*dz)*D));
        const h=(a-t*dx)**2+(b-t*dz)**2;
        const k=y*n+x;
        if(h<radius*radius)data[k]=Math.max(data[k],Math.round(255*(1-Math.sqrt(h)/radius)))
      }
    }
  }
  contour(B.shore,1.328);
  for(const span of B.spans)for(const stone of span.stones)contour(stone.corners,.586,true);
  for(const [s,r,rad] of [[...B.rock,1.48],[...B.lantern,1.052]])contour([[s,r],[s,r]],rad);
  const map=new T.DataTexture(data,n,n,T.RedFormat);
  map.name='一勺池 · 岸距';map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;map.needsUpdate=true;
  const sites=[];
  const shape=new T.Shape(B.shore.map(([s,r])=>new T.Vector2(s,r)));
  const outline=shape.getPoints().map(p=>[p.x,p.y]);
  function inside(x,y){
    let hit=false;
    for(let i=1;i<outline.length;i++){
      const [a,b]=outline[i-1],[c,d]=outline[i];
      if((b>y)!==(d>y)&&x<a+(y-b)*(c-a)/(d-b))hit=!hit
    }
    return hit
  }
  for(let j=0;j<3700&&sites.length<107;j++){
    const s=657.2+rnd()*26.37,r=151.21+rnd()*24.22;
    const q=data[Math.floor((r-148)*unit)*n+Math.floor((s-651)*unit)];
    if(q>119||!q&&rnd()>.028||!inside(s,r)||B.sprays.some(([x,y,w])=>Math.hypot(x-s,y-r)<w+.289))continue;
    if(B.spans.some(span=>span.stones.some(({o})=>(s-o[0])**2+(r-o[1])**2<.775)))continue;
    if(Math.hypot(s-B.rock[0],r-B.rock[1])<1.842||Math.hypot(s-B.lantern[0],r-B.lantern[1])<1.276)continue;
    if(sites.some(([u,v])=>(s-u)**2+(v-r)**2<.0572))continue;
    sites.push([s,r])
  }
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  mat.onBeforeCompile=shader=>{
    leafDetail16(shader);
    shader.uniforms.rippleTime17=time;
    shader.vertexShader='uniform float rippleTime17;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec3 p17=instanceMatrix[3].xyz;
      float phase17=rippleTime17*1.4+p17.x*5.56+p17.z*4.89;
      vec3 drift17=vec3(.038*sin(.53*phase17),.003*sin(phase17),.024*cos(.47*phase17));
      mvPosition.xyz+=mat3(viewMatrix)*drift17;
      gl_Position=projectionMatrix*mvPosition;
    `)
  };
  const clusters=[],size=new T.Matrix4();
  for(let kind=0;kind<3;kind++){
    const points=sites.filter((_,j)=>j%3===kind);
    const o=new T.InstancedMesh(foldedLeaf16(T,kind,true),mat,points.length);
    const colors=[0xeebd48,0xe88839,0xa19243,0xcc6725,0xfcd451];
    points.forEach(([s,r],j)=>{
      const a=rnd()*Math.PI*2,h=.074+.066*rnd(),x=h*Math.cos(a),z=h*Math.sin(a);
      size.set(-z,x,0,r, 0,0,h*.45,deep+.0055, x,z,0,-s, 0,0,0,1);
      o.setMatrixAt(j,size);
      o.setColorAt(j,new T.Color(colors[Math.floor(rnd()*colors.length)]))
    });
    o.userData.transient=true;o.name='17 / 一勺池 · 浮叶 '+kind;
    o.receiveShadow=true;scene.add(o);clusters.push(o)
  }
  return {map,show(v){for(const o of clusters)o.visible=v}}
}
