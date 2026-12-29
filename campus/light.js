/* A linear colour pass for the C autumn study. The same camera is used for
   measured and painted views. No image-space displacement or zoom. */
function autumnLight(T,renderer,sun,sunward,options,clip){
  const gl=renderer.getContext();
  if(!renderer.capabilities.isWebGL2||!gl.getExtension('EXT_color_buffer_float'))return null;
  const album=!!options.album;
  const drawMain=nearFirst16(T,renderer,clip);
  const hdr={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
  const main=new T.WebGLRenderTarget(1,1,{...hdr,depthTexture:new T.DepthTexture(1,1,clip?T.FloatType:T.UnsignedIntType)});
  const samples=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);
  const supported=Array.from(samples||[]);
  function configure(cfg){
    const n=supported.length?Math.min(cfg.samples,Math.max(...supported)):0;
    if(main.samples!==n){main.dispose();main.samples=n}
    uniforms.amount.value=cfg.sharp;
    uniforms.aoCount.value=cfg.ao
  }
  const mist=new T.WebGLRenderTarget(1,1,{...hdr,depthBuffer:false});
  const soft=new T.WebGLRenderTarget(1,1,{...hdr,depthBuffer:false});
  const halo=new T.WebGLRenderTarget(1,1,{...hdr,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const uniforms={
    previous:{value:null},prior:{value:new T.Matrix4()},reuse:{value:0},
    amount:{value:0},aoCount:{value:16},
    sensor17:{value:new T.Vector4(1,1,0,0)},offset17:{value:new T.Vector2()},grain17:{value:0},
    depthTex:{value:main.depthTexture},source:{value:main.texture},mist:{value:mist.texture},
    softTex:{value:soft.texture},halo:{value:halo.texture},shadowTex:{value:null},
    scale:{value:new T.Vector2()},pixel:{value:new T.Vector2()},quarter:{value:new T.Vector2()},
    nearFar:{value:new T.Vector2()},eye:{value:new T.Vector3()},basis:{value:new T.Matrix3()},
    sunMatrix:{value:sun.shadow.matrix},lightDir:{value:sunward}
  };
  configure(options);
  const scene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const plane=new T.Mesh(new T.PlaneGeometry(2,2));plane.frustumCulled=false;scene.add(plane);
  const base=`
    varying vec2 coord;
    uniform sampler2D depthTex,source,shadowTex,mist,softTex,halo;
    uniform vec2 scale,pixel,quarter,nearFar;
    uniform float amount;uniform int aoCount;
    uniform vec4 sensor17;uniform vec2 offset17;uniform float grain17;
    uniform mat4 sunMatrix;uniform mat3 basis;uniform vec3 eye,lightDir;
    float depth(vec2 uv){
      float z=texture2D(depthTex,uv).x;
      #if ${clip?1:0}
      return nearFar.x*nearFar.y/(nearFar.x+z*(nearFar.y-nearFar.x));
      #elif defined(USE_LOGDEPTHBUF)
      return exp2(z*log2(nearFar.y+1.))-1.;
      #else
      return nearFar.x*nearFar.y/(nearFar.y-z*(nearFar.y-nearFar.x));
      #endif
    }
    vec3 viewPoint(vec2 p,float d){
      return vec3((p*2.-1.${album?'+offset17':''})*scale,-1.)*d;
    }
    float brightness(vec3 c){return dot(c,vec3(.227,.692,.081));}
    float grit(vec2 p){
      return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
    }
  `;
  function fx(code){
    return new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
      vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader:base+code})
  }
  const raySteps=album?48:20;
  const volume=fx(`
    #include <packing>
    float column(vec3 worldRay,float distance){
      float maxD=min(distance,44.);
      vec3 o=(sunMatrix*vec4(eye,1.)).xyz;
      vec3 v=(sunMatrix*vec4(worldRay*maxD,0.)).xyz;
      float lit=0.,sampleSeed=fract(grit(gl_FragCoord.xy)+grain17);
      for(int i=0;i<${raySteps};i++){
        float k=(float(i)+sampleSeed)/${raySteps}.;
        vec3 p=o+k*v;
        float d=unpackRGBAToDepth(texture2D(shadowTex,p.xy));
        float y=eye.y+k*maxD*worldRay.y;
        lit+=step(p.z+.00004,d)*(1.-smoothstep(6.,12.,y))*(1.-.46*k);
      }
      float towards=max(0.,dot(worldRay,lightDir));
      return lit*(maxD/${raySteps}.)*(.00123+.0034*towards+.0053*towards*towards);
    }
    vec3 highlights(vec2 uv){
      vec3 c=texture2D(source,uv).rgb;
      float value=.75*brightness(c)+.25*max(c.r,max(c.g,c.b));
      return min(c,vec3(3.25))*smoothstep(.585,1.14,value);
    }
    void main(){
      float d=depth(coord);
      vec3 v=basis*viewPoint(coord,1.);
      float ls=column(normalize(v),d*length(v));
      vec2 du=quarter*.246;
      vec3 shine=.25*(highlights(coord-du)+highlights(coord+du)
        +highlights(coord+vec2(du.x,-du.y))+highlights(coord+vec2(-du.x,du.y)));
      gl_FragColor=vec4(shine,ls);
    }`);
  const blur=`
    vec4 soften(sampler2D tex,vec2 stepUV){
      vec4 col=texture2D(tex,coord)*.228;
      vec2 t=stepUV*1.417;
      col+=.311*(texture2D(tex,coord-t)+texture2D(tex,coord+t));
      t=stepUV*3.31;
      col+=.075*(texture2D(tex,coord-t)+texture2D(tex,coord+t));
      return col;
    }`;
  const horiz=fx(blur+'void main(){gl_FragColor=soften(mist,vec2(quarter.x,0.));}');
  const vert=fx(blur+'void main(){gl_FragColor=soften(softTex,vec2(0.,quarter.y));}');
  const output=fx(`
    // Short-range contact darkening uses metric depth in view space, independent
    // of the field of view. Reject samples that lie on a remote surface.
    float contact(vec3 center,vec3 norm){
      float radius=clamp(.154+(-center.z)*.024,.16,1.04),r2=radius*radius;
      vec2 baseRadius=min(vec2(.04)/sensor17.xy,.5*radius/(-center.z)/scale);
      vec2 dir=${album?'vec2(cos(6.2831853*grain17),sin(6.2831853*grain17))':'vec2(.814,.581)'};
      mat2 turn=mat2(-.73737,.67549,-.67549,-.73737);
      float ao=0.;
      float n=float(aoCount);
      for(int i=0;i<${album?40:24};i++){
        if(i>=aoCount)break;
        float ring=.056+.944*(float(i)+.36)/n;
        vec2 t=coord+baseRadius*dir*ring;
        vec3 delta=viewPoint(t,depth(t))-center;
        float d2=dot(delta,delta)+.000013;
        float att=(1.-smoothstep(.0,r2,d2))*smoothstep(.0,.00034,d2);
        ao+=att*max(0.,dot(norm,delta)*inversesqrt(d2)-.077);
        dir=turn*dir;
      }
      return 1.-clamp(ao*(2.793/n),0.,.556)*(1.-smoothstep(42.,95.,-center.z));
    }
    // Luma-guided local contrast. Limit gain on leaf silhouettes and on
    // thin wires to avoid ringing along the skyline or a handwritten sign.
    vec3 detail(vec3 x){
      vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
      vec3 e=texture2D(source,coord+dx).rgb,w=texture2D(source,coord-dx).rgb;
      vec3 n=texture2D(source,coord+dy).rgb,s=texture2D(source,coord-dy).rgb;
      vec3 lo=min(min(e,w),min(n,s)),hi=max(max(e,w),max(n,s));
      float l=brightness(x);
      float contrast=brightness(hi-lo)/(.065+l);
      vec3 delta=x-.25*(e+w+n+s);
      float weight=1.-.74*smoothstep(.23,.91,contrast);
      return x+clamp(delta*amount*weight*1.83,vec3(-.035),vec3(.043));
    }
    vec3 shoulder(vec3 x){
      vec3 e=max(x-.73,vec3(0.));
      return min(x,vec3(.73))+.27*(1.-exp(-e*3.704));
    }
    void main(){
      float d=depth(coord);
      vec3 point=viewPoint(coord,d);
      vec3 normal=normalize(cross(dFdx(point),dFdy(point)));
      float shade=d>94.?1.:contact(point,normal);
      vec3 sourceColor=detail(texture2D(source,coord).rgb);
      vec4 bloom=texture2D(halo,coord);
      vec3 broad=texture2D(halo,coord,2.4).rgb;
      float light=brightness(sourceColor);
      float high=smoothstep(.14,.86,light);
      vec3 color=sourceColor*mix(vec3(.974,1.003,1.083),vec3(1.069,1.023,.994),high);
      // A warmer, very weak bounce from the leaf litter and paving
      // under overhangs. Bleed decays within the first few metres.
      float cover17=1.-shade;
      color+=vec3(.052,.031,.016)*cover17*(1.-high);
      color*=vec3(shade,shade,sqrt(shade)*.429+shade*.571);
      float warm17=1.-smoothstep(.147,.601,lightDir.y);
      color*=mix(vec3(1.),vec3(1.042,1.014,.965),warm17*high);
      float saturation=1.045-.044*high;
      color=mix(vec3(brightness(color)),color,saturation);
      color+=vec3(.0045,.0045,.006)*(1.-high);
      color+=vec3(1.,.862,.657)*(bloom.rgb*.121+broad*.049);
      color+=bloom.a*vec3(1.,.77,.44)*(.479+.421*high+.144*warm17);
      // Very mild lens fall-off. The projection and the centre remain untouched.
      vec2 dxy=(coord*2.-1.)*sensor17.xy+sensor17.zw;
      float edge=dot(dxy,dxy);
      color*=1.011-.076*edge;
      // Keep HDR highlights for optical accumulation and develop once.
      ${album?'color=max(color-.004,vec3(.00003));':'color=shoulder(max(color-.004,vec3(.001)));'}
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`);
  // Clip the previous resolved image to the current pixel's neighbourhood.
  // Project a moving view without jitter in camera space so both walk
  // and flight work with logarithmic depth, even several blocks from origin.
  const stable=fx(`
    uniform sampler2D previous;
    uniform mat4 prior;
    uniform float reuse;
    vec3 compress16(vec3 c){return c/(1.+brightness(c));}
    vec3 expand16(vec3 c){return c/max(.05,1.-brightness(c));}
    void main(){
      float z=depth(coord);
      vec4 rgba=texture2D(source,coord);
      vec3 now=rgba.rgb;
      // A transparent wire has no depth of its own. Its coverage in alpha
      // prevents the previous image projecting it onto the distant lawn.
      gl_FragColor=vec4(now,rgba.a>1.012?-1.:z);
      if(rgba.a>1.012)return;
      if(reuse<=0.||z>=nearFar.y*.99)return;
      vec4 last=prior*vec4(viewPoint(coord,z),1.);
      if(last.w<=0.)return;
      vec2 uv=.5+.5*last.xy/last.w;
      if(min(uv.x,uv.y)<.001||max(uv.x,uv.y)>.999)return;
      vec2 motion=(uv-coord)/pixel;
      float shift=length(motion);
      if(shift>104.)return;
      vec4 prev=textureLod(previous,uv,0.);
      float dz=abs(prev.a-last.w)/max(1.,last.w);
      if(dz>.064)return;
      vec3 c=compress16(now);
      vec3 e=compress16(textureLodOffset(source,coord,0.,ivec2(1,0)).rgb);
      vec3 w=compress16(textureLodOffset(source,coord,0.,ivec2(-1,0)).rgb);
      vec3 n=compress16(textureLodOffset(source,coord,0.,ivec2(0,1)).rgb);
      vec3 s=compress16(textureLodOffset(source,coord,0.,ivec2(0,-1)).rgb);
      vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));
      vec3 mean=(e+w+n+s+2.*c)/6.;
      vec3 spread=sqrt(abs((e*e+w*w+n*n+s*s+2.*c*c)/6.-mean*mean));
      // Compensate some of the bilinear resampling blur. The clamp below
      // prevents ringing on window frames, autumn foliage and netting.
      vec2 f=fract(uv/pixel-.5);
      vec3 compensated=compress16(prev.rgb)+.69*(
        f.x*(1.-f.x)*(c-.5*(e+w))+f.y*(1.-f.y)*(c-.5*(n+s)));
      vec3 bound=spread*1.53+.001;
      vec3 history=clamp(compensated,min(c,max(lo,mean-bound)),max(c,min(hi,mean+bound)));
      float err=abs(brightness(compensated)-brightness(c));
      float weight=reuse*(1.-smoothstep(.014,.063,dz))*(1.-smoothstep(6.,104.,shift)*.84);
      weight*=1.-.85*smoothstep(.094,.359,err);
      gl_FragColor.rgb=expand16(mix(c,history,weight));
    }
  `);
  const history=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{...hdr,depthBuffer:false}));
  const prevVP=new T.Matrix4(),oldEye=new T.Vector3(),orientation=new T.Quaternion();
  // At rest, integrate two opposite subpixel samples *after* lighting.
  // Use the raw samples, never the previous blend. This stops a stationary
  // edge changing brightness every other frame (including its contact shadow).
  // Both targets are reused from the moving pass. No added AA textures.
  const still=fx(`
    uniform sampler2D previous;
    uniform float reuse;
    void main(){
      vec3 c=texture2D(source,coord).rgb;
      if(reuse>.0)c=mix(c,texture2D(previous,coord).rgb,reuse);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }
  `);
  const params=new URLSearchParams(location.search);
  const allow=!params.has('noHistory'),pair=!params.has('noStillAA');
  const sx=.23,sy=.23;
  let index=0,ready=false,stamp=0,priorLight=-1,rest=0;
  const priorLens=new T.Matrix4();
  function reset(){ready=false;rest=0}
  function shift(camera,t,w,h){
    if(history[0].width!==w||history[0].height!==h){
      for(const rt of history)rt.setSize(w,h);
      reset()
    }
    const u=uniforms;
    const good=ready&&priorLight===sun.intensity&&t>=stamp&&t-stamp<.27&&
      oldEye.distanceToSquared(camera.position)<2.25&&Math.abs(orientation.dot(camera.quaternion))>.993;
    const steady=pair&&good&&t-stamp<.124&&camera.position.equals(oldEye)&&
      camera.quaternion.equals(orientation)&&priorLens.equals(camera.projectionMatrix);
    u.previous.value=ready?history[index].texture:null;
    if(steady){
      rest++;
      u.reuse.value=rest>1?.5:0
    }else{
      // Colour samples at rest are already tone mapped. Discard them the
      // instant the player moves, zooms, changes the sun, or teleports.
      u.reuse.value=good&&!rest?(u.aoCount.value>16?.698:.628):0;
      rest=0;
      u.prior.value.multiplyMatrices(prevVP,camera.matrixWorld);
      prevVP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      priorLens.copy(camera.projectionMatrix);
      oldEye.copy(camera.position);orientation.copy(camera.quaternion)
    }
    index=1-index;
    stamp=t;priorLight=sun.intensity;ready=true;
    return rest<=1?0:(rest%2?1:-1)*Math.min(1,(rest-1)/3)
  }
  function pass(target,material){
    plane.material=material;
    renderer.setRenderTarget(target);renderer.render(scene,ortho)
  }
  function draw(world,camera,target=null,walkTime=null,sensor=null){
    const u=uniforms,w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
    if(main.width!==w||main.height!==h){
      main.setSize(w,h);
      const w4=Math.ceil(w*.33333),h4=Math.ceil(h*.33333);
      for(const rt of [mist,soft,halo])rt.setSize(w4,h4);
      u.pixel.value.set(1/w,1/h);u.quarter.value.set(1/w4,1/h4)
    }
    const a=camera.projectionMatrix.elements;
    if(album){
      u.offset17.value.set(a[8],a[9]);
      if(sensor)u.sensor17.value.fromArray(sensor.region);
      else u.sensor17.value.set(1,1,0,0);
      u.grain17.value=sensor?.turn||0
    }
    u.scale.value.set(1/a[0],1/a[5]);u.nearFar.value.set(camera.near,camera.far);
    u.eye.value.copy(camera.position);u.basis.value.setFromMatrix4(camera.matrixWorld);
    const temporal=allow&&walkTime!==null&&!target&&u.aoCount.value>=16&&w*h<=6200000;
    if(!temporal)reset();
    const q=temporal?shift(camera,walkTime,w,h):0;
    renderer.setRenderTarget(main);
    if(q){
      a[8]+=2*sx*q/w;a[9]+=2*sy*q/h;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      try{drawMain(world,camera)}
      finally{
        camera.projectionMatrix.copy(priorLens);
        camera.projectionMatrixInverse.copy(priorLens).invert()
      }
    }else drawMain(world,camera);
    u.shadowTex.value=sun.shadow.map.texture;
    if(temporal&&!rest){
      pass(history[index],stable);
      u.source.value=history[index].texture
    }
    try{
      pass(mist,volume);pass(soft,horiz);pass(halo,vert);
      if(rest){
        pass(history[index],output);
        u.source.value=history[index].texture;
        pass(target,still)
      }else pass(target,output)
    }finally{u.source.value=main.texture}
  }
  // The last pass targets the display. The other three work in linear light.
  for(const [target,materials]of [[mist,[volume,horiz,vert,stable,output]],[null,[output,still]]]){
    renderer.setRenderTarget(target);
    for(const m of materials){plane.material=m;renderer.compile(scene,ortho)}
  }
  return {draw,reset,exposureInfo:()=>({samples:main.samples,ao:uniforms.aoCount.value,raySteps,album}),settling:()=>pair&&ready&&rest<5,configure(cfg){configure(cfg);reset();if(cfg.ao<16)for(const rt of history)rt.dispose()}}
}
