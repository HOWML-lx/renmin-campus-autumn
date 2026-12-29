/* Autumn leaf atlas. One texel at the tips is about 2 mm on a two-metre spray.
   The species share a greyscale/champagne base so their final hues still come
   from the individually seeded trees in avenue.js. */
function leafAtlas(){
  const rnd=studyRandom(17709),size=512,ctx=paper(size*8,size*10),tau=Math.PI*2;
  ctx.scale(2,2);
  const pick=a=>a[Math.floor(rnd()*a.length)],j=()=>rnd()-.5;
  const shade=['#9d8965','#b3a37f','#cbb790','#d9c7a5','#efe2c8','#fff2d7','#fff9e9','#ffffff'];
  function branch(x,y,a,b,t,color='#947252'){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.strokeStyle=color;ctx.lineWidth=t;ctx.stroke()
  }
  function twig(x,y,dx,dy,t,c){
    const l=Math.hypot(dx,dy),nx=-dy/l*t,ny=dx/l*t;
    const a=x+.57*dx+dy*.065,b=y+.57*dy-dx*.065;
    ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-nx,y-ny);
    ctx.quadraticCurveTo(a-nx*.49,b-ny*.49,x+dx-nx*.12,y+dy-ny*.12);
    ctx.lineTo(x+dx+nx*.12,y+dy+ny*.12);
    ctx.quadraticCurveTo(a+nx*.49,b+ny*.49,x+nx,y+ny);ctx.closePath();ctx.fill()
  }
  function leaf(kind,x,y,theta,len,light,shape=0){
    const width=(shape||(.443+rnd()*.65))*len,tip=(rnd()-.47)*.109;
    ctx.save();ctx.translate(x,y);ctx.rotate(theta);ctx.scale(width,len);
    const l=Math.min(7,Math.max(0,Math.floor(light))),lit=shade[l];
    ctx.fillStyle=lit;ctx.beginPath();ctx.moveTo(-.017,.083);
    if(kind===0){ // fan with a cleft and scalloped margin
      ctx.lineTo(-.026,-.221);
      ctx.bezierCurveTo(-.06,-.393,-.33,-.558,-.677,-.758);
      ctx.quadraticCurveTo(-.746,-.791,-.675,-.923);
      ctx.bezierCurveTo(-.61,-1.032,-.58,-.956,-.54,-1.023);
      ctx.quadraticCurveTo(-.485,-1.122,-.394,-1.073);
      ctx.quadraticCurveTo(-.263,-1.177,-.199,-1.138);
      ctx.quadraticCurveTo(-.074,-1.192,-.062,-1.11);
      ctx.lineTo(tip*.5,-.876+rnd()*.21);ctx.lineTo(.025,-1.114);
      ctx.quadraticCurveTo(.092,-1.191,.198,-1.133);
      ctx.quadraticCurveTo(.327,-1.185,.37,-1.096);
      ctx.quadraticCurveTo(.496,-1.09,.541,-1.014);
      ctx.quadraticCurveTo(.784,-.937,.681,-.766);
      ctx.bezierCurveTo(.392,-.578,.185,-.49,.025,-.243);
    }else if(kind===1||kind===2){ // plane and maple
      const tipX=kind===1?.006:tip;
      for(const p of [[-.03,-.266],[-.213,-.247],[-.417,-.169],[-.376,-.253],[-.616,-.243],
          [-.501,-.365],[-.682,-.43],[-.62,-.475],[-.853,-.763],[-.599,-.69],[-.588,-.765],
          [-.408,-.613],[-.291,-.566],[-.35,-.856],[-.279,-.82],[-.258,-.994],[-.17,-.948],
          [tipX,-1.29],[.136,-.987],[.207,-1.008],[.226,-.866],[.36,-.952],[.286,-.58],
          [.53,-.708],[.514,-.632],[.811,-.797],[.654,-.493],[.727,-.413],[.494,-.382],
          [.631,-.265],[.455,-.261],[.539,-.149],[.324,-.245],[.043,-.252]])ctx.lineTo(...p);
    }else if(kind===4){ // a pointed poplar leaf, serrated from the shoulder
      ctx.lineTo(-.016,-.162);
      for(let i=0;i<=32;i++){
        const t=i/32,u=Math.abs(2*t-1),edge=u**.72;
        const x=(i<16?-1:1)*(.025+.504*Math.sin(Math.PI*(u*.394+.062)))*(i%2?1.053:.985);
        ctx.lineTo(x*(1-(1-u)**3),-1.187+edge*.93+(i%2?.029:0))
      }
      ctx.quadraticCurveTo(.338,-.057,.019,-.162)
    }else if(kind===5){
      ctx.lineTo(-.016,-.082);
      ctx.bezierCurveTo(-.478,-.348,-.431,-1.011,tip-.013,-1.10);
      ctx.quadraticCurveTo(tip,-1.09,tip+.035,-1.111);
      ctx.bezierCurveTo(.434,-.98,.468,-.355,.022,-.083)
    }else{
      ctx.lineTo(-.015,-.097);
      ctx.bezierCurveTo(-.499,-.228,-.496,-.744,tip,-1.194);
      ctx.bezierCurveTo(.225,-.902,.623,-.428,.022,-.116);
    }
    ctx.lineTo(.017,.083);ctx.closePath();ctx.fill();ctx.clip();
    // Fold and rim are asymmetric. The veins are wide enough to survive
    // reduction at eye height but do not turn white on the shadow side.
    ctx.fillStyle=pick(['#7c5a3e38','#6b45272a','#573f271d','#754a293c']);
    ctx.beginPath();ctx.moveTo(-1,-1.35);ctx.lineTo(tip,-1.35);
    ctx.quadraticCurveTo(-.15+j()*.15,-.553,0,.136);ctx.lineTo(-1,.13);ctx.fill();
    ctx.fillStyle='#fff6cd39';ctx.fillRect(-1,-1.29,2,.311);
    const vein=kind===0?'#fff6b88c':'#ffeaaeae';
    branch(0,.026,tip,-1.147,.024,vein);
    if(kind===0){
      for(const a of [-.642,-.487,-.318,-.168,.169,.3,.465,.598]){
        ctx.beginPath();ctx.moveTo(0,-.24);ctx.quadraticCurveTo(a*.407,-.641,a,-1.13+Math.abs(a)*.28);
        ctx.strokeStyle=vein;ctx.lineWidth=.013;ctx.stroke()
      }
    }else if(kind===1||kind===2){
      for(const side of [-1,1]){
        branch(0,-.268,side*.724,-.688,.017,vein);
        branch(0,-.253,side*.575,-.263,.015,vein);
        for(let i=0;i<3;i++)branch(.023,-.466-i*.175,side*(.358-i*.069),-.75-i*.153,.012,'#fff7da78')
      }
    }else if(len>12){
      for(const side of [-1,1])for(let i=0;i<5;i++){
        const y=-.22-i*.142;
        branch(tip*.53,y,side*(.38-i*.039),y-.191,.011,'#fff7da66')
      }
    }
    ctx.restore()
  }
  // Asymmetric branching spurs. Each attached leaf bunch has a small
  // shared stem, with shorter leaves along its length and open terminal tips.
  function spray(kind,variant){
    const ivy=kind===2,shrub=kind===3,small=ivy||shrub,open=variant===1;
    const originX=207+rnd()*93,originY=219+rnd()*85;
    const locs=[],size=ivy?47:shrub?29:kind===0?19.14:kind===4?23.2:20.41;
    const canPlace=(x,y,l)=>x>7+l*1.36&&x<505-l*1.36&&y>7+l*1.36&&y<505-l*1.36;
    function add(x,y,t,l,glow){
      if(!canPlace(x,y,l))return;
      locs.push([x,y,t,l,glow])
    }
    function spur(x,y,a,len,light,depth){
      const dx=Math.cos(a)*len,dy=Math.sin(a)*len;
      twig(x,y,dx,dy,small?1.96:1.17,'#a1855c');
      if(kind===5){
        // A compound locust leaf. Paired lateral leaflets follow one rachis
        // and touch it at every short stem, with a single terminal leaflet.
        const n=3+Math.floor(3*rnd());
        for(let k=0;k<n;k++)for(const side of [-1,1]){
          const u=.09+.803*k/n+(side>0?.032:0);
          const r=a+side*(1.445-.615*u+.232*j());
          const l=(15.91+rnd()*4.88)*(1.153-u*.362);
          add(x+dx*u,y+dy*u,r+1.571,l,light+u*2.22+j()*2.06);
        }
        add(x+dx,y+dy,a+1.571,17.78+rnd()*3,light+1.925);
        return
      }
      const n=ivy?3:shrub?6:6+Math.floor(3*rnd());
      for(let m=0;m<n;m++){
        const u=rnd()*.26+(m/n)*.83;
        const phi=a+(m%2===0?1:-1)*(.28+1.17*rnd());
        const xx=x+u*dx+dy*.09*u*(1-u),yy=y+u*dy-dx*.09*u*(1-u);
        const l=size*(.558+.89*rnd())*(small?1:1-depth*.038);
        const nudge=.046+.319*rnd(),px=xx+Math.cos(phi)*nudge*l,py=yy+Math.sin(phi)*nudge*l;
        if(canPlace(px,py,l)){
          branch(xx,yy,px,py,.974,'#c1a16a');
          add(px,py,phi+1.57+j()*.632,l,light+u*2+j()*2.92)
        }
      }
      add(x+dx,y+dy,a+1.57+j()*.81,size*(.8+.6*rnd()),light+2.48)
    }
    // Several offset centre branches rather than a ring of naked spokes.
    const n=ivy?7:shrub?9:open?7:9,drift=rnd()*6.28;
    for(let i=0;i<n;i++){
      let x=originX+54*j(),y=originY+48*j();
      const phi=drift+i*2.39996+j()*.56,extent=152+52*rnd();
      const bend=j()*1.52,inner=rnd()*1.6;
      const passes=ivy?3:shrub?4:variant===2?5:4;
      for(let k=0;k<passes;k++){
        const t=(k+.4)/passes,a=phi+bend*(t-.5);
        const dx=extent/passes*Math.cos(a),dy=extent/passes*Math.sin(a);
        const s=k%2?-1:1,tm=1.31+(1-t)*.76;
        twig(x,y,dx,dy,tm,small?'#8a704a':'#aa8b66');
        const shade=1.67+inner+(258-y)*.007+1.213*t;
        spur(x,y,a+s*(.55+1.1*rnd()),31+36*rnd(),shade,k);
        if(!ivy&&(k>0||!open))spur(x+.647*dx,y+.647*dy,a-s*(.52+.91*rnd()),26+42*rnd(),shade-.36,k);
        x+=dx;y+=dy
      }
      spur(x,y,phi+.24*bend,23+44*rnd(),3+inner,1)
    }
    // Small interior sprays close up the unsupported centres at eye level.
    for(let i=0;i<(open?5:11);i++){
      const x=251+189*j(),y=252+174*j();
      spur(x,y,rnd()*tau,33+37*rnd(),1.457+rnd()*2.517,0)
    }
    locs.sort((a,b)=>a[4]+a[1]*.009-b[4]-b[1]*.009);
    for(const p of locs)leaf(kind,...p)
  }
  function cedar(id){
    // Each branch lies across the image at a different angle. Open
    // slits to the heart of the spray so the next layer shows through.
    const rand=studyRandom(287283+id*97813);
    const sides=[],dir=(id-10)*1.41,arms=id===10?7:6;
    const shadow=['#746349','#9c825b','#b4a47f','#c3b78f','#d7cda8','#e2e7bc','#f3f1d8','#f9f7e4','#ffffff'];
    for(let j=0;j<arms;j++){
      const phi=dir+(j+rand()*.427)*tau/arms;
      const firstX=248+31*rand(),firstY=239+26*rand(),depth=rand();
      let x=firstX,y=firstY;
      const n=12+Math.floor(rand()*4),reach=140+70*rand(),bow=rand()*.64-.32;
      for(let b=0;b<n;b++){
        const t=b/n,a=phi+bow*(.56-t),l=reach/n;
        const dx=Math.cos(a)*l,dy=Math.sin(a)*l;
        twig(x,y,dx*1.29,dy*1.29,3.48-2.05*t,'#745331');
        const z=a+(b%2===1?1:-1)*(.522+.473*rand()-.344*t);
        const span=(1-.52*t)*(63+59*rand())*(b===0?.61:1);
        sides.push([x,y,z,span,.76+2.87*t+1.25*rand()+depth]);
        x+=dx;y+=dy
      }
      sides.push([x,y,phi-bow*.43,41+28*rand(),5.35])
    }
    // Small radial rosettes and long tapered needles run down each shoot.
    for(const [x,y,a,l,age] of sides.sort((a,b)=>a[4]-b[4])){
      const dx=l*Math.cos(a),dy=l*Math.sin(a);
      twig(x,y,dx,dy,1.84,'#9c854e');
      const rows=7+Math.round(l*.057);
      for(let j=0;j<=rows;j++){
        const t=(j+rand()*.39)/(rows+.26);
        const X=x+dx*t+.13*dy*t*(1.-t),Y=y+dy*t-.13*dx*t*(1.-t);
        const tilt=rand()*.48-.3;
        const light=age+.78*t+rand()*1.338;
        for(let i=-3;i<=3;i++){
          const b=a+tilt+(.567-.171*t)*(i+rand()*.938-.47);
          const len=(8.732+15.378*rand())*(1.13-.376*t);
          const u=Math.cos(b)*len,v=Math.sin(b)*len+4.22;
          if(Math.min(X+u,Y+v,512-X-u,512-Y-v)<9)continue;
          const tone=Math.min(8,Math.max(0,Math.floor(light+rand()*2.6-.72)));
          twig(X,Y,u,v,.67+rand()*.742,shadow[tone])
        }
      }
    }
  }
  function grass(){
    for(let i=0;i<217;i++){
      const x=47+rnd()*418,h=(.22+rnd()*.71)*461,a=j()*h*.83;
      const xx=Math.max(9,Math.min(499,x+a)),y=505-h;
      const base=4+rnd()*10;
      const grad=ctx.createLinearGradient(0,505,0,y);
      grad.addColorStop(0,'#5d563d');grad.addColorStop(.72,pick(shade.slice(1,5)));grad.addColorStop(1,'#fffff9');
      ctx.beginPath();ctx.moveTo(x,505);ctx.quadraticCurveTo(x+a*.16,505-h*.72,xx,y);
      ctx.quadraticCurveTo(x+a*.12+base,505-h*.72,x+base,505);ctx.closePath();ctx.fillStyle=grad;ctx.fill()
    }
  }
  for(let i=0;i<20;i++){
    ctx.save();ctx.translate(i%4*size,Math.floor(i/4)*size);
    ctx.beginPath();ctx.rect(6,6,500,500);ctx.clip();
    if(i<9)spray(Math.floor(i/3),i%3);
    else if(i<12)cedar(i);
    else if(i<14)spray(3,i%3);
    else if(i===14)grass();
    else if(i===15)leaf(0,257,445,.044,324,7,.955);
    else spray(i<18?4:5,i%2);
    ctx.restore()
  }
  ctx.resetTransform();return ctx
}
function makeLeafLibrary(T,sunward){
  const ctx=painted('leaves',leafAtlas);
  const map=paintMap(T,ctx);map.anisotropy=8;
  // The same alpha function is sampled by the canopy coverage check.
  let maskRef;
  if(!studio&&window.CAMPUS_COVER_BITS&&readPaint('leaves')){
    maskRef=runtime16.bytes(window.CAMPUS_COVER_BITS);delete window.CAMPUS_COVER_BITS
  }else{
    // Bit-pack the measured threshold into the same file as the atlas.
    // Loading the scene then needs no 4K canvas readback on the main thread.
    const preview=paper(2048);
    preview.drawImage(ctx.canvas,0,0,4096,4096,0,0,2048,2048);
    const pixels=preview.getImageData(0,0,2048,2048).data;
    maskRef=new Uint8Array(2048*2048/8);
    for(let i=0;i<2048*2048;i++)if(pixels[i*4+3]>96)maskRef[i>>3]|=1<<(i&7);
    if(studio){
      let encoded='';
      for(let k=0;k<maskRef.length;k+=16384)encoded+=String.fromCharCode(...maskRef.subarray(k,k+16384));
      window.CAMPUS_COVER_BITS=btoa(encoded)
    }
    preview.canvas.width=preview.canvas.height=1
  }
  const alphaAt=(u,v)=>leafCover17(maskRef,u,v);
  const clock={value:0},season={value:1},cutoff={value:1};
  const material=new T.MeshStandardMaterial({map,alphaTest:.326,vertexColors:true,alphaToCoverage:true,
      roughness:.94,side:T.DoubleSide});
  // Sleight of colour in shaded leaves imitates light transmitted through the blade.
  // Hits, depth writes and cast shadows still use the actual cutout geometry.
  material.defaultAttributeValues={fold16:[0]};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{treeTime:clock,leafCutoff:cutoff,paint:season,skyLight:{value:sunward}});
    shader.vertexShader=`uniform float treeTime,leafCutoff;
      attribute float fold16;
      varying vec3 leafP;
      varying float sideLight;
      uniform vec3 skyLight;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      float relax=smoothstep(48.*leafCutoff,85.7*leafCutoff,distance(cameraPosition,position));
      vec3 transformed=position-normal*(fold16*(1./248.)*relax);
      if(fold16>.5)vColor.rgb*=1.+.03559*relax;
      leafP=transformed;
      sideLight=abs(dot(normal,skyLight));
      float b=.935*${weather17.shader('position','treeTime')};
      b+=.118*sin(treeTime*2.5-position.x*2.7+position.y);
      float wave=sin(treeTime*3.12+position.x*3.71-position.z*1.76+position.y*1.6);
      float bend=(smoothstep(.1,5.5,position.y)*.069+.012)*(1.-relax);
      transformed+=normal*wave*(.004+bend*.126);
      transformed+=vec3(.927,.226,.372)*b*bend;
    `);
    shader.fragmentShader=`uniform float paint;
      uniform vec3 skyLight;
      varying vec3 leafP;
      varying float sideLight;
    `+shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',
      '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
      .replace('#include <alphatest_fragment>',`
        // Keep a continuous alpha edge in the four-sample scene target.
        vec2 leafUV17=vec2(vMapUv.x,vMapUv.y*1.25-.25);
        float rawAlpha=diffuseColor.a;
        float foot=min(.27,.53*fwidth(rawAlpha)+.019);
        float spent=length(vViewPosition);
        // At a grazing angle a cluster can flatten into a luminous stripe.
        // Preserve the fine blades and stalks drawn across those clusters.
        vec3 face16=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        float profile=abs(dot(normalize(face16),normalize(vViewPosition)));
        float garden=(1.-step(.5,leafUV17.x))*(1.-step(.25,leafUV17.y))*step(0.,leafUV17.y);
        float close=1.-smoothstep(1.26,5.83,spent);
        float needle16=step(.25,leafUV17.x)*step(.25,leafUV17.y)*(1.-step(.5,leafUV17.y));
        float paper=smoothstep(.078,.419+.099*garden,profile);
        float cameraSoft=smoothstep(.253,.852,spent);
        float nearby=1.-smoothstep(3.51,10.51,spent);
        rawAlpha*=mix(1.,paper,nearby)*cameraSoft;
        // During the final few metres hand over to actual folded leaves.
        // The small hedge and ivy layers do not use the same transition.
        float broad17=step(.5,leafP.y)*(1.-garden)*(1.-needle16);
        rawAlpha*=mix(1.,.097+.903*smoothstep(.645,3.743,spent),broad17);
        float cut=alphaTest-.044*smoothstep(37.,136.,spent)+.102*garden*close+.059*needle16*nearby-.036*needle16*(1.-nearby);
        // Replace crossed grass sprays by curved blades at walking distance.
        // The upper layers of the atlas contain the tree species.
        if(vMapUv.x>.5&&vMapUv.x<.75&&leafUV17.y<.25&&leafUV17.y>0.&&leafP.y<.69){
          rawAlpha*=smoothstep(2.91,7.26,length(vViewPosition));
        }
        float coverage=smoothstep(cut-foot,cut+foot,rawAlpha);
        if (rawAlpha < max(.098,cut-foot)) discard;`)
      .replace('#include <opaque_fragment>',`
        float mask=getShadowMask();
        float back=pow(max(0.,dot(normalize(leafP-cameraPosition),skyLight)),3.);
        float scatter=.5+.27*sin(leafP.x*4.+leafP.y*1.5)+.23*cos(leafP.z*3.62+leafP.y*1.8);
        float high=smoothstep(2.,8.,leafP.y);
        vec3 sky=vec3(.286,.335,.446)+vec3(.167,.211,.210)*high;
        vec3 direct=vec3(1.03,.938,.716)*(.582+.46*sideLight+.126*scatter);
        float red=smoothstep(.14,.74,diffuseColor.r);
        vec3 bounced=vec3(.44,.48,.11)*red*(.28+.59*scatter+.28*high);
        // Only the mip-filtered taps that include transparent texels need
        // compensation. Strong compensation in a close-up brightens every
        // pixel along the edge of the leaflet.
        float invAlpha=1./max(.37,diffuseColor.a);
        float balance=mix(.183,.87,smoothstep(1.1,13.,spent));
        vec3 albedo=mix(vec3(.65,.631,.55),diffuseColor.rgb*mix(1.,invAlpha,balance),paint);
        float inner=length(fract(leafUV17*4.)-.5);
        float canopy=.837+.235*smoothstep(.048,.427,inner)+.039*scatter;
        albedo*=mix(1.,canopy,paint);
        albedo*=mix(vec3(1.),vec3(1.136,1.148,1.061)*(.91+.157*scatter+.087*inner),needle16*paint);
        // Forward scatter through thin blades, with a cooler underside
        // inside the crown. The outer rim never becomes a white halo.
        float through17=back*(1.-.44*sideLight)*(.47+.53*mask);
        vec3 rim17=vec3(.485,.341,.092)*through17*(.28+.72*scatter);
        float leafEdge17=smoothstep(.13,.705,rawAlpha);
        vec3 autumn=sky+direct*mask+(vec3(.72,.54,.34)*back*(mask+.45)+bounced+rim17*(1.48-.48*leafEdge17))*paint;
        outgoingLight=albedo*autumn+vec3(.009,.011,.016)*(1.-mask);
        #include <opaque_fragment>
        gl_FragColor.a=coverage;`);
  };
  return {map,material,clock,season,cutoff,alphaAt,releaseMask(){maskRef=null}}
}
