/* Wet stone stays at the existing grade. All reflections below are part of the
   paving material. There is no additional surface covering the spray nozzles. */
function sprayPaving({T,glass,data,sunward},clock){
  const [s,r]=data.center;
  const wet={value:1};
  const mat=new T.MeshStandardMaterial({roughness:.783,vertexColors:true,side:T.DoubleSide});
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      wet,jetTime:clock,jetOrigin:{value:new T.Vector3(r,0,-s)},
      deckSky:glass.wetSky,sunDir:{value:sunward}
    });
    shader.vertexShader='varying vec3 plaza;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n plaza=position;');
    shader.fragmentShader=`
      varying vec3 plaza;
      uniform float wet,jetTime;
      uniform vec3 jetOrigin,sunDir;
      uniform samplerCube deckSky;
      float noise1(vec2 p){
        vec3 b=fract(p.xyx*vec3(.1697,.1713,.1091));b+=dot(b,b.yzx+31.42);
        return fract((b.x+b.y)*b.z);
      }
      float noise2(vec2 p){
        vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
        return mix(mix(noise1(i),noise1(i+vec2(1,0)),f.x),
                   mix(noise1(i+vec2(0,1)),noise1(i+vec2(1,1)),f.x),f.y);
      }
      float rings(vec2 p,float m,float count,float drift){
        float a=atan(p.y,p.x)+3.14159265;
        float n=6.2831853/count;
        vec2 q=vec2(cos(floor(a/n+.5)*n),sin(floor(a/n+.5)*n));
        float d=length(q*m+p);
        return (1.-smoothstep(.025,.36,d))*(.5+.5*sin(48.*d+drift-jetTime*11.));
      }
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(plaza.y<.0275){
        vec2 q=(plaza-jetOrigin).xz;
        float f=length(q);
        float stone=noise2(q*26.)*.115+noise2(q*72.)*.17+noise2(q*3.)*.054-.187;
        outgoingLight*=1.+stone;
        if(wet>.0){
          float grains=noise2(q*7.)-.5;
          float puddle=noise2(q*1.6)*.44+noise2(q*.62)*.35+grains*.19;
          float fall=.63*exp(-2.5*abs(f-7.11))+.78*exp(-2.1*abs(f-4.38))+.86*exp(-1.8*abs(f-2.01));
          float film=clamp((puddle+fall+.279)*(1.-smoothstep(8.0,8.88,f)),0.,1.);
          float skirt=rings(q,7.09,80.,.8)+rings(q,4.34,40.,.32)+rings(q,2.13,16.,1.6);
          vec2 impact17=q*2.926;
          vec2 unit17=floor(impact17),uv17=fract(impact17);
          float phase17=noise1(unit17),age17=fract(jetTime*1.72+phase17*4.);
          vec2 centre17=.5+vec2(phase17-.5,noise1(unit17+13.)-.5)*.45;
          float strike17=length(uv17-centre17)-.249*sqrt(age17);
          float ring17=(1.-smoothstep(.004,.039+fwidth(strike17),abs(strike17)))*(1.-age17)*fall;
          float vibration=sin(f*52.-jetTime*8.)*fall+ring17*1.26;
          vec3 eye=normalize(plaza-cameraPosition);
          vec3 nrm=normalize(vec3(noise2(q*4.24+jetTime*.81)-.5,0.,noise2(q*4.7-jetTime*.73)-.5)*
            (.049+.082*fall+.065*skirt)+vec3(grains*.013,1.,vibration*.018));
          vec3 ray=reflect(eye,nrm);
          vec3 color=textureCube(deckSky,ray*29.+plaza-jetOrigin,1.45).rgb;
          float fres=.12+.57*pow(1.-clamp(abs(dot(eye,nrm)),.0,1.),4.);
          vec3 damp=outgoingLight*vec3(.49,.58,.67);
          vec3 result=mix(damp,color,fres*(.7+.3*film));
          float hit=pow(max(0.,dot(ray,sunDir)),145.);
          result+=vec3(1.,.88,.65)*hit*1.48+vec3(.23,.29,.32)*skirt+vec3(.282,.327,.38)*ring17;
          outgoingLight=mix(outgoingLight,result,film*wet);
        }
      }else{
        float spec=pow(max(0.,dot(reflect(normalize(plaza-cameraPosition),vec3(0.,1.,0.)),sunDir)),48.);
        outgoingLight+=spec*vec3(.52,.38,.19);
      }
      #include <opaque_fragment>`);
  };
  return {wet,mat}
}
// Secondary drops start at the ballistic impact points, fan out and fall back
// to the pavement. Ground mist fades with distance; the distant stone stays readable.
function splashDrops({T,rand},spray,holes,clock,px){
  const xyz=[],vel=[],cycle=[],size=[];
  for(const [x,z,a,r,h] of holes){
    const drift=r>7?-.73:r>3?-.36:r>1?.48:.1,dx=Math.cos(a),dz=-Math.sin(a);
    const n=r===0?750:r<2?85:r<6?52:23;
    for(let i=0;i<n;i++){
      const curve=rand()*6.283,length=.18+rand()**2*(r>7?.76:1.13);
      const height=.041+rand()**3*(r>7?.15:.38);
      const speed=Math.sqrt(19.62*height);
      const spread=r?.21:.83;
      const sx=x+dx*drift+(rand()-.5)*spread,sz=z+dz*drift+(rand()-.5)*spread;
      xyz.push(sx,.044,sz);
      vel.push(Math.cos(curve)*length,speed,Math.sin(curve)*length);
      cycle.push(rand());size.push(.009+rand()**2*.048)
    }
  }
  const geo=new T.BufferGeometry();
  for(const [name,data,n] of [['position',xyz,3],['speed',vel,3],['cycle',cycle,1],['diam',size,1]])
    geo.setAttribute(name,new T.Float32BufferAttribute(data,n));
  const mat=new T.ShaderMaterial({
    uniforms:{time:clock,px},transparent:true,depthWrite:false,
    vertexShader:`attribute vec3 speed;attribute float cycle,diam;varying float alpha;uniform float px,time;
      void main(){
        float t=fract(cycle+time*4.905/speed.y)*speed.y/4.905;
        vec3 drop=position+t*speed;drop.y-=4.905*t*t;
        vec4 mv=modelViewMatrix*vec4(drop,1.);gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(px*diam/max(.2,-mv.z),1.,14.);
        alpha=(.29+.48*sin(cycle*94.+time*4.))*(1.-smoothstep(20.,68.,-mv.z));}`,
    fragmentShader:`varying float alpha;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float r=length(p);if(r>.5)discard;
        float rim=smoothstep(.22,.423,r);
        float spark=1.-smoothstep(.046,.216,length(p+vec2(.133,.156)));
        vec3 c=mix(vec3(.39,.61,.743),vec3(.792,.929,1.),rim)+vec3(1.63,1.355,.912)*spark;
        gl_FragColor=vec4(c,clamp(alpha,.0,.72)*(1.-smoothstep(.401,.5,r))*(.54+.46*rim+.4*spark));
        #include <colorspace_fragment>
      }`
  });
  const drops=new T.Points(geo,mat);
  drops.frustumCulled=false;drops.renderOrder=4;spray.add(drops)
}
