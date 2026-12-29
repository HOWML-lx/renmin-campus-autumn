/* An original sky volume projected to a cylindrical cloud atlas once.
   The camera can rotate freely. Lighting and sky share a world-space sun. */
function cloudAtlas(){
  const w=4096,h=808,rnd=studyRandom(7642),noise=terrainNoise(5171);
  const side=w/(2*Math.PI), depth=new Float32Array(w*h), base=new Float32Array(w*h);
  function puff(x,y,z,r,aspect,ambient){
    const cx=Math.floor(x),cy=Math.floor(y),rx=Math.ceil(r),ry=Math.ceil(r*aspect);
    for(let j=Math.max(0,cy-ry);j<Math.min(h,cy+ry+1);j++){
      const vy=(j-y)/(r*aspect),range=Math.sqrt(Math.max(0,1-vy*vy))*r;
      for(let i=Math.ceil(x-range);i<cx+rx+1&&i<x+range;i++){
        const f=r*r*(1-vy*vy)-(i-x)**2;
        if(f<0)continue;
        const k=(i+w)%w+j*w;
        const value=z+Math.sqrt(f);
        if(value>depth[k]){depth[k]=value;base[k]=ambient+vy*.18}
      }
    }
  }
  function bank(direction,elevation,R,count){
    const x=w*.5+direction*side,y=elevation*side;
    const body=[];
    for(let i=0;i<count;i++){
      const u=(i/(count-1)-.5)*2, a=Math.pow(1-Math.abs(u),.7);
      const r=(.18+.64*a)*R*(.56+rnd()*.8),px=x+u*R*1.8,py=y+r*(.28+rnd()*.42);
      const z=(.72+rnd()*.42)*R;
      puff(px,py,z,r*1.1,.91,.68+rnd()*.14);
      puff(px,py-.34*r,z+.14*r,r*1.81,.29,.42+rnd()*.16);
      for(let k=0;k<10;k++){
        const angle=(rnd()-.12)*3.78,sx=px+r*Math.cos(angle),sy=py+r*.73*Math.sin(angle);
        const rad=r*(.16+rnd()*.33),sz=z+r*(.3+rnd()*.46);
        puff(sx,sy,sz,rad,.91,.61+.21*Math.sin(angle));
        body.push([sx,sy,sz,rad]);
      }
    }
    for(const [a,b,c,r] of body){
      for(let i=0;i<7;i++){
        const t=rnd()*6.28;
        puff(a+Math.sin(t)*r*.91,b+Math.cos(t)*r*.85,c+.32*r,r*(.12+rnd()*.25),.9,.63+.17*Math.cos(t))
      }
    }
  }
  // Low wisps and larger stacks have different elevations and scales.
  for(let i=0;i<38;i++)bank(i*.164-3.12,.024+rnd()*.083,18+rnd()*39,6);
  for(let i=0;i<15;i++)bank(i*.421-3.05,.125+rnd()*.147,25+rnd()*51,8);
  for(const q of [[-.275,.245,53],[.432,.34,42],[-.85,.44,101],[1.17,.251,79],
      [-1.56,.297,85],[1.77,.558,94],[2.87,.234,62],[-2.73,.26,56],[-2.1,.685,158],
      [.19,.79,70],[2.49,.767,121]])bank(...q,9);
  const data=new Uint8Array(w*h*4);
  const at=(x,y)=>((x+w)&(w-1))+w*Math.min(h-1,Math.max(0,y));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const idx=x+y*w;if(!depth[idx]&&y>718)continue;
    const edge=Math.min(1,x/22,(w-x)/22);
    const n=noise(.077*x,.109*y),m=noise(.33*x,.38*y);
    const ix=x+Math.round(edge*(n*4+noise(x*.021,y*.032)*5+m*1.8));
    const iy=y+Math.round(edge*(noise(y*.108,x*.077)*4+noise(y*.026,x*.02)*6+m*1.9));
    const k=at(ix,iy),a=depth[k];
    if(a<=0)continue;
    const b=depth[at(ix-2,iy+3)],c=depth[at(ix+2,iy-2)],rim=Math.min(1,Math.max(0,(a-b)/10));
    const form=Math.min(1,Math.max(0,.95*base[k]+.041*Math.max(-7,Math.min(7,c-b))+.11*rim+n*.085+m*.04));
    const t=Math.min(1,form*.843+Math.floor(form*6)*.033);
    const warm=y<87?1-y/87:0;
    data[idx*4]=Math.min(255,161+100*t+9*rim+warm*24);
    data[idx*4+1]=Math.min(255,191+67*t+9*rim+warm*15);
    data[idx*4+2]=Math.min(255,228+29*t-warm*5);
    data[idx*4+3]=Math.min(248,78+t*174)*(1-Math.max(0,y-611)/170)
  }
  const ctx=paper(w,h);
  ctx.putImageData(new ImageData(new Uint8ClampedArray(data.buffer),w,h),0,0);
  return ctx
}
function buildAutumnSky(T,sunward){
  const clouds=painted('sky',cloudAtlas);
  const atlas=paintTexture16(T,clouds);atlas.flipY=false;
  atlas.minFilter=T.LinearMipmapLinearFilter;atlas.magFilter=T.LinearFilter;
  atlas.wrapS=T.RepeatWrapping;atlas.generateMipmaps=true;atlas.needsUpdate=true;
  const mat=new T.ShaderMaterial({
    uniforms:{clouds:{value:atlas},sun:{value:sunward},clock:{value:0}},
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=projectionMatrix[3][2]>0.&&projectionMatrix[1][2]==0.?0.:gl_Position.w;}`,
    fragmentShader:`varying vec3 ray;uniform sampler2D clouds;uniform vec3 sun;uniform float clock;
      void main(){
        vec3 d=normalize(ray);float y=clamp(d.y,0.,1.);
        float away=max(0.,dot(d,sun));
        // Two decks of cloud. Translate along the same bearing as the
        // foliage, then advect the upper deck more slowly. Both are periodic
        // across the equirectangular seam and entirely free of camera motion.
        float bearing17=dot(d.xz,vec2(.927,.372));
        float cross17=dot(d.xz,vec2(-.372,.927));
        float az17=atan(d.x,-d.z)*.15915494;
        vec2 uv=vec2(.5+az17-clock*.000119,asin(y)*.806828);
        uv.y+=.0051*sin(clock*.069+bearing17*5.61)*smoothstep(.05,.61,y);
        uv.x+=.0026*cos(clock*.047+cross17*5.7)*y;
        // Use integral wave counts round the horizon. At atan's branch cut,
        // wrap the texture derivatives too so the mip level stays continuous.
        uv+=.000228*vec2(sin(uv.y*827.+uv.x*295.30971),sin(uv.x*760.26542+uv.y*118.));
        vec2 scale=vec2(1.,1.37),other=uv*scale+vec2(.256+clock*.000071,.036+.01*sin(clock*.037+bearing17*5.));
        #if __VERSION__ >= 300
          vec2 dx=dFdx(uv),dy=dFdy(uv);
          dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
          vec4 cloud=textureGrad(clouds,uv,dx,dy);
          vec4 drift=textureGrad(clouds,other,dx*scale,dy*scale);
        #else
          float bias=abs(d.x)<.025&&d.z>0.?-12.:0.;
          vec4 cloud=texture2D(clouds,uv,bias);
          vec4 drift=texture2D(clouds,other,bias);
        #endif
        cloud.a*=smoothstep(.14,.76,cloud.a);
        cloud.rgb=mix(cloud.rgb,vec3(1.,.974,.939),.101);
        float h=smoothstep(-.06,.94,y);
        float golden=smoothstep(0.,.63,-sun.z);
        float low17=1.-smoothstep(.114,.573,sun.y);
        float haze17=(1.-smoothstep(.03,.508,y))*(.272+.728*away*away);
        vec3 glow17=mix(vec3(1.,.807,.618),vec3(1.,.628,.386),golden);
        vec3 sky=mix(mix(vec3(.668,.799,.977),vec3(.89,.829,.784),golden),vec3(.55,.751,.941),smoothstep(0.,.199,y));
        sky+=vec3(.145,.104,.061)*smoothstep(.0,.093,y)*(1.-smoothstep(.093,.256,y));
        sky=mix(sky,vec3(.174,.446,.755),pow(h,.64));
        sky=mix(sky,mix(vec3(.616,.654,.798),vec3(.244,.402,.655),h),.457*low17);
        sky=mix(sky,glow17,low17*(.39+.604*pow(away,2.))*(1.-smoothstep(.03,.51,y)));
        sky=mix(sky,vec3(.989,.856,.763),.078*haze17);
        sky=mix(sky,mix(drift.rgb,glow17,low17*.542),drift.a*.217*smoothstep(.071,.321,y)*(1.-smoothstep(.61,.759,y)));
        sky+=vec3(.144,.097,.048)*pow(away,4.);
        vec3 tint=mix(cloud.rgb,vec3(1.,.934,.825),pow(away,5.)*.57);
        vec3 dusk17=mix(vec3(.621,.584,.648),glow17,clamp((cloud.r-.594)*2.42+.195*away,0.,1.));
        tint=mix(tint,dusk17,low17*.84);
        sky=mix(sky,tint,cloud.a*smoothstep(.006,.105,y)*(1.-smoothstep(.72,.926,y)));
        vec3 col=pow(sky,vec3(2.2));
        float passthrough=1.-.779*smoothstep(.42,1.,cloud.a);
        col+=mix(vec3(1.,.862,.546),vec3(1.,.508,.196),low17)*
          (.211*pow(away,12.)+.488*pow(away,115.)+passthrough*(1.654*pow(away,674.)+8.*smoothstep(.999828,.999935,away)));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  });
  const sky=new T.Mesh(new T.SphereGeometry(470,36,20),mat);
  sky.renderOrder=12;
  return sky
}
