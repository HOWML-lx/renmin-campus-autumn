/* The five controls below are physical distances / pixel budgets. The walk
   coordinates, FOV and the exported architecture never change with quality. */
const campusVideo16=(()=>{
  const tiers={
    low:   {label:'流畅',cap:1,    scale:.8, samples:2,near:1536, far:1024, sprigs:7, shadow:122, sight:.58, sharp:.06, ao:6, anis:2},
    medium:{label:'均衡',cap:1.14, scale:1, samples:2,near:2560, far:2048, sprigs:15,shadow:112, sight:.78, sharp:.09, ao:10,anis:4},
    high:  {label:'精细',cap:1.65, scale:1, samples:4,near:4096, far:3072, sprigs:23,shadow:98,  sight:1,   sharp:.15, ao:16,anis:8},
    ultra: {label:'极致',cap:2,    scale:1, samples:4,near:6144, far:4096, sprigs:29,shadow:88,  sight:1.16,sharp:.17, ao:24,anis:16}
  };
  const preference='renmin.viewer.v16.graphics';
  const valid=k=>Object.prototype.hasOwnProperty.call(tiers,k);
  function initial(options){
    const k=options.get('quality');
    if(valid(k))return k;
    try{
      if(!options.has('studio')){
        const saved=localStorage.getItem(preference);
        if(valid(saved))return saved
      }
    }catch{}
    return 'high'
  }
  function save(k){
    if(valid(k))try{localStorage.setItem(preference,k)}catch{}
  }
  return {tiers,valid,initial,save}
})();

// The far field, seen through a thin net, moves at a different speed.
// Keep conventional source-over colour, and use alpha in the HDR pass
// to add wire coverage above 1. No other surface uses this alpha range.
function netCoverage16(T,m){
  m.blending=T.CustomBlending;
  m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor;
  m.blendSrcAlpha=T.OneFactor;m.blendDstAlpha=T.OneFactor
}

/* A second, unlit directional source only supplies the landscape shadow.
   Sample it at the outer edge of the local shadow map. Both projections
   stay fixed in world texels while the player orbits or walks. */
function campusShadows16(T,renderer,scene,sun,sunward,album=false){
  const chunks=T.ShaderChunk;
  if(!chunks.shadowmap_pars_fragment.includes('campusShade16')){
    // MSAA fragments can be evaluated far outside a subpixel triangle.
    // Sample pigment inside the covered samples instead. This keeps
    // foreshortened folds in litter from extrapolating to HDR white.
    if(renderer.capabilities.isWebGL2){
      for(const key of ["color_pars_vertex","color_pars_fragment"])
        chunks[key]=chunks[key].replace(/\bvarying /g,'centroid varying ')
    }
    const eye='\n#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2\n'
      +'varying vec4 campusSunCentre;\n#endif\n';
    chunks.shadowmap_pars_vertex+=eye;
    chunks.shadowmap_vertex+='\n'+`
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2
      vec4 ground=vec4(cameraPosition.x,6.,cameraPosition.z,1.);
      campusSunCentre=vec4((directionalShadowMatrix[0]*ground).xy,(directionalShadowMatrix[1]*ground).xy);
    #endif
    `;
    chunks.shadowmap_pars_fragment+=eye;
    chunks.shadowmap_pars_fragment+='\n'+`
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2
    // Depth on a sloping surface changes across the 4 × 4 shadow filter.
    // Compare each texel to its own position on the receiving triangle.
    // Using one depth for all 16 samples drew stripes on narrow stone kerbs
    // and ripples on walls at sunset. Both lights are orthographic.
    vec2 plane16Slope(vec3 q) {
      vec3 v=cross(dFdx(q),dFdy(q));
      return -v.xy*(sign(v.z)/max(abs(v.z),1.e-18));
    }
    vec4 weights16(float t) {
      float u=1.-t;
      vec4 cubic=vec4(u*u*u,4.-6.*t*t+3.*t*t*t,4.-6.*u*u+3.*u*u*u,t*t*t)/6.;
      return mix(cubic,vec4(u,1.,1.,t)/3.,.45);
    }
    vec4 shadowRow16(sampler2D depths,vec2 uv,float depth,float u,float dz){
      return vec4(texture2DCompare(depths,uv,depth),
        texture2DCompare(depths,uv+vec2(u,0.),depth+dz),
        texture2DCompare(depths,uv+vec2(2.*u,0.),depth+2.*dz),
        texture2DCompare(depths,uv+vec2(3.*u,0.),depth+3.*dz));
    }
    float filtered16(sampler2D depths,vec2 size,float bias,vec3 q,vec2 slope) {
      if(min(q.x,q.y)<=0.||max(q.x,q.y)>=1.||q.z>1.)return 1.;
      vec2 unit=1./size;
      vec2 f=fract(q.xy*size-.5);
      vec2 at=q.xy-(f+1.)*unit;
      vec2 dz=clamp(slope*unit,vec2(bias*63.),vec2(-bias*63.));
      float z=q.z+bias-dot(f+1.,dz);
      vec4 wx=weights16(f.x),wy=weights16(f.y);
      float sum=0.;
      #pragma unroll_loop_start
      for ( int i = 0; i < 4; i ++ ) {
        sum+=dot(wx,shadowRow16(depths,at+vec2(0.,float(UNROLLED_LOOP_INDEX)*unit.y),
          z+float(UNROLLED_LOOP_INDEX)*dz.y,unit.x,dz.x))*wy[i];
      }
      #pragma unroll_loop_end
      return sum;
    }
    float campusShade16() {
      vec3 coord=vDirectionalShadowCoord[0].xyz;
      vec3 landscape=vDirectionalShadowCoord[1].xyz;
      vec2 nearSlope=plane16Slope(coord);
      vec2 farSlope=plane16Slope(landscape);
      vec2 bias=abs(coord.xy-campusSunCentre.xy);
      float blend=smoothstep(.205,.329,max(bias.x,bias.y));

      // Shadow texels per screen pixel. A road receding towards the horizon
      // may cover dozens of texels in the direction of travel. Preserve
      // detail across its width and average along the larger footprint.
      vec2 tex16=directionalLightShadows[0].shadowMapSize;
      vec3 dx16=dFdx(coord),dy16=dFdy(coord);
      vec3 major=dot(dx16.xy,dx16.xy)>dot(dy16.xy,dy16.xy)?dx16:dy16;
      float extent16=length(major.xy*tex16);
      float distance16=smoothstep(11.000,23.000,extent16);
      blend=max(blend,distance16*1.000);
      float a=1.,b=1.;
      if(blend<1.){
        float push16=directionalLightShadows[0].shadowBias;
        float wing16=smoothstep(1.350,4.900,extent16);
        major*=min(.374,7.74/max(extent16,.001));
        a=filtered16(directionalShadowMap[0],tex16,push16,coord,nearSlope);
        if(wing16>0.){
          float taps16=filtered16(directionalShadowMap[0],tex16,push16,coord-major,nearSlope)
            +filtered16(directionalShadowMap[0],tex16,push16,coord+major,nearSlope);
          a+=.322*wing16*(taps16-2.*a);
        }
      }
      if(blend>0.){
        b=filtered16(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,
          directionalLightShadows[1].shadowBias,landscape,farSlope);
        vec2 t=abs(vDirectionalShadowCoord[1].xy-campusSunCentre.zw);
        b=mix(b,1.,smoothstep(.261,.367,max(t.x,t.y)));
      }
      return mix(a,b,blend);
    }
    #endif
    `;
    // Offline photographs re-centre the cascades every exposure. This is
    // particularly important at an oblique angle, where the observer is
    // hundreds of metres behind the buildings that cast the visible shadows.
    if(album){
      chunks.shadowmap_pars_fragment=chunks.shadowmap_pars_fragment
        .replace('coord.xy-campusSunCentre.xy','coord.xy-vec2(.5)')
        .replace('vDirectionalShadowCoord[1].xy-campusSunCentre.zw','vDirectionalShadowCoord[1].xy-vec2(.5)')
        .replace('smoothstep(.261,.367,','smoothstep(.381,.477,')
    }
    for(const key of ['lights_fragment_begin','shadowmask_pars_fragment']){
      chunks[key]=chunks[key].replace(/^.*getShadow\( directionalShadowMap\[ i \].*$/m,line=>{
        const joint=line.replace(/getShadow\( directionalShadowMap.*?\[ i \] \)/,'campusShade16()');
        if(joint===line)throw Error('Unexpected r160 shadow shader');
        return '#if NUM_DIR_LIGHT_SHADOWS == 2\n#if UNROLLED_LOOP_INDEX == 0\n'+joint+'\n#endif\n#else\n'+line+'\n#endif'
      })
    }
  }
  const outer=new T.DirectionalLight(0xffffff,0);
  scene.add(outer,outer.target);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  // r160 normally intersects casters against the *view* layer mask.
  // Keep the shadow list independent from the observer's visibility.
  const shadowPass=renderer.shadowMap.render;
  renderer.shadowMap.render=function(lights,world,camera){
    if(!this.needsUpdate&&!this.autoUpdate)return;
    const previous=camera.layers.mask;
    camera.layers.enable(1);
    try{return shadowPass.call(this,lights,world,camera)}
    finally{camera.layers.mask=previous}
  };
  const maps=[sun,outer].map((light,i)=>{
    const shadow=light.shadow;
    light.castShadow=true;shadow.autoUpdate=false;
    return {i,light,shadow,s:Infinity,r:Infinity,size:0,span:0,pass:0}
  });
  const U=new T.Vector3(),V=U.clone();
  let cfg;
  function quality(options){
    cfg=options;
    for(const q of maps){
      const pixels=Math.min(q.i?cfg.far:cfg.near,renderer.capabilities.maxTextureSize);
      if(pixels!==q.size){
        q.shadow.map?.dispose();q.shadow.map=null;
        q.shadow.mapSize.set(pixels,pixels);q.size=pixels;
        q.s=Infinity
      }
    }
    renderer.shadowMap.needsUpdate=true
  }
  function track(s,r,y,aiming){
    const broad=aiming&&y>=200;
    if(broad){s=463;r=138}
    else if(aiming&&y>14){
      const advance=Math.min(245,(y-14)*Math.min(2.08,.85/Math.tan(Math.max(.25,-aiming.pitch))));
      s+=advance*Math.cos(aiming.yaw); r+=advance*Math.sin(aiming.yaw)
    }
    const force=renderer.shadowMap.needsUpdate;
    const height=y<25?0:y<55?1:y<105?2:y<180?3:4;
    U.set(sunward.z,0,-sunward.x).normalize();V.crossVectors(sunward,U);
    for(const q of maps){
      const {light,shadow,i}=q;
      const span=broad?(i?1800:1160):i?(aiming?[436,547,804,1090,1280]:[376,438,536,664,944])[height]:cfg.shadow*[1,1.44,2.13,3.07,4.88][height];
      if(!force&&span===q.span&&Math.hypot(s-q.s,r-q.r)<span*(i?.122:.143))continue;
      q.span=span;q.s=s;q.r=r;q.pass++;
      const pitch=span/q.size,far=i?Math.max(610,span*1.485):Math.max(384,span*1.56);
      const aim=light.target.position;
      aim.set(r,6,-s);
      for(const dir of [U,V]){
        const x=aim.dot(dir);
        aim.addScaledVector(dir,Math.round(x/pitch)*pitch-x)
      }
      light.position.copy(aim).addScaledVector(sunward,far*.608);
      const w=span*.5;
      Object.assign(shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:1,far});
      shadow.camera.updateProjectionMatrix();
      shadow.bias=-.118*pitch/far;
      shadow.normalBias=0;
      shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true
    }
  }
  return {quality,track,maps}
}

/* With a zero-to-one clip volume, the near plane can map to 1.0 and
   the distant skyline to 0.0 in a floating point depth buffer. This
   leaves the fragment shader free of gl_FragDepth on the main camera.
   MSAA can test visibility before shading a hidden window or branch. */
function campusDevice16(T,canvas,options){
  const mode=options.get('depth'),want=mode!=='log'&&mode!=='linear';
  const powerPreference='high-performance';
  const attrs={antialias:true,powerPreference,alpha:false};
  const gl=want&&canvas.getContext('webgl2',{...attrs,stencil:true});
  let clip=null;
  if(gl&&gl.getExtension('EXT_color_buffer_float')&&typeof gl.getInternalformatParameter==='function'){
    const samples=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.DEPTH_COMPONENT32F,gl.SAMPLES);
    if(samples&&Array.from(samples).includes(4))clip=gl.getExtension('EXT_clip_control')
  }
  const renderer=new T.WebGLRenderer({canvas,...attrs,context:gl||undefined,logarithmicDepthBuffer:!clip&&mode!=='linear'});
  return {renderer,clip}
}

function nearFirst16(T,renderer,clip){
  if(!clip)return (scene,camera)=>renderer.render(scene,camera);
  const state=renderer.state.buffers.depth,shadows=renderer.shadowMap;
  const projection=new T.Matrix4(),inverse=new T.Matrix4();
  const test=state.setFunc;
  const flip=d=>test(d===T.LessEqualDepth?T.GreaterEqualDepth:
    d===T.GreaterEqualDepth?T.LessEqualDepth:d===T.LessDepth?T.GreaterDepth:
    d===T.GreaterDepth?T.LessDepth:d);
  // The vendored Three r160 renderer builds visibility and sort keys
  // with the regular projection, then calls shadowMap.render even when
  // shadow updates are frozen. Change depth range only after this call.
  // The sun's orthographic depth maps and the reflected camera retain
  // their own clear, projection and comparison convention.
  return (scene,camera)=>{
    let applied=false;
    const shadowPass=shadows.render;
    shadows.render=function(lamps,world,eye){
      shadowPass.call(this,lamps,world,eye);
      if(eye!==camera||applied)return;
      projection.copy(camera.projectionMatrix);inverse.copy(camera.projectionMatrixInverse);
      applied=true;
      const m=camera.projectionMatrix.elements;
      m[10]=camera.near/(camera.far-camera.near);
      m[14]=camera.far*m[10];
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      clip.clipControlEXT(clip.LOWER_LEFT_EXT,clip.ZERO_TO_ONE_EXT);
      state.setClear(0);state.setFunc=flip
    };
    try{renderer.render(scene,camera)}
    finally{
      shadows.render=shadowPass;
      if(applied){
        camera.projectionMatrix.copy(projection);camera.projectionMatrixInverse.copy(inverse);
        clip.clipControlEXT(clip.LOWER_LEFT_EXT,clip.NEGATIVE_ONE_TO_ONE_EXT);
        state.setClear(1);state.setFunc=test;state.setFunc(T.LessEqualDepth)
      }
    }
  }
}
