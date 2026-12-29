/* Flower beds, clipped boxwood and young trees. Reuse the exact positions
 * of the planting geometry. These leaves, stems, and petals are animated
 * detail, separate from the building meshes and their surveyed indices. */
function planterList16(){
  const groups=new Map(),random=studyRandom(206104),count=[0,0,0,0,0,0];
  const sectors=/^(?:08 \/ (?:planted edges|food court shrubs|north hedge)|08 entrance \/ |09 \/ (?:Garden edging|street beyond the gates)|10 \/ (?:roses and clipped hedges|vine gallery \/ climbing stems)|12 \/ Court · boxwood and roses|1[345] \/ Railings and garden|14 \/ Linyuan · low garden planting|16 \/ Huixian \/ garden|Baijia - trimmed|Pinyuan 6 \/ west|Library - recessed|Library garden • pine trunks|Guoxue - limestone gateway|Dining hall - glass and light concrete|Huixian - hxB elevations)/;
  function save(kind,x,y,z,a,h,b,angle,tone){
    const id=1024*Math.floor(x/10)+Math.floor(z/10);
    let list=groups.get(id);
    if(!list)groups.set(id,list=[]);
    list.push({kind,x,y,z,a,h,b,tone,c:Math.cos(angle),s:Math.sin(angle),size:Math.max(a,b,h)});
    count[kind]++
  }
  function rose(x,y,z,size,tone){
    const phi=(x+z*1.453)*41;
    save(4,x,y,z,size,size*(.92+.224*Math.sin(phi)),size,phi,tone)
  }
  function bush(name,col,xyz,dims,angle){
    if(dims[0]===.094&&dims[1]===.061&&name==='12 / Court · boxwood and roses'){
      rose(...xyz,.107,col);return false
    }
    if(typeof col!=='number'||typeof angle!=='number'||!sectors.test(name)||
      xyz[1]>4.2||dims[0]<.096||dims[1]<.075||dims[2]<.082)return false;
    const green=(col>>8)&255,blue=col&255,red=col>>16;
    if(green<blue*1.21||green<red*.719)return false;
    const [x,y,z]=xyz,[w,h,d]=dims;
    save(0,x,y,z,w,h,d,angle,col);
    return true
  }
  function border(x,z,w,h,bloom){
    const phi=random()*6.283;
    save(1,x,.106,z,w*1.14,h*1.026,w*1.14,phi,[0x7b8d39,0x81983e,0x71842e,0x657632][Math.floor(random()*4)]);
    if(bloom){
      const hue=[0xe38524,0xfdb738,0xeda538,0xf59d36,0xe5bd68,0xeec97b,0xdd7838][Math.floor(random()*7)];
      save(2,x,.126,z,.91,h+.104,.91,phi+.226,hue)
    }
  }
  function hedge([s,r],[u,v],w,h){
    const dx=v-r,dz=s-u,len=Math.hypot(dx,dz);
    const n=Math.ceil(len/.449),pitch=len/n,phi=Math.atan2(-dz,dx);
    for(let j=0;j<n;j++){
      const t=(j+.5)/n;
      save(0,r+dx*t,.083+h*.423,-s+dz*t,pitch*.827,h*.441,w*.489,phi,random()<.5?0x607832:0x51662a)
    }
    // The exposed end faces have no neighbouring row of leaves.
    for(const t of [.02, .98])save(0,r+dx*t,.08+h*.412,-s+dz*t,.23,h*.395,w*.488,phi,0x627a2b)
  }
  function sedges(geom){
    // One rooted fan per group of four of the old straight triangles.
    // The first blade gives the azimuth. The others give a local height.
    const v=geom.attributes.position.array;
    for(let j=0;j<v.length;j+=36){
      const x=.5*(v[j]+v[j+3]),y=v[j+1],z=.5*(v[j+2]+v[j+5]);
      let h=v[j+7];
      for(let q=j+9;q+7<v.length&&q<j+36;q+=9)h=Math.max(h,v[q+7]);
      h=Math.min(.41,Math.max(.087,h-y));
      const phi=Math.atan2(z-v[j+8],v[j+6]-x);
      save(5,x,y-.006,z,h,h,h,phi,[0x738532,0x688035,0x566928,0x899733,0x909836][(j/36)%5])
    }
  }
  function crown(x,y,z,a,h,b,angle,tone){
    save(0,x,y,z,a,h,b,angle,tone)
  }
  return {groups,count,bush,border,hedge,rose,sedges,crown}
}

/* Bamboo in the north-west court. Share vertices along each side of
   the midrib. A fan of flat diamonds is conspicuous when viewed at eye
   level between the stems, so the blade curves and twists to its tip. */
function cane16(T){
  const n=79*10*8,steps=10,points=3*steps-1;
  const pos=new Float32Array(n*points*3),chart=new Float32Array(n*points*2);
  const rgb=new Uint8Array(pos.length),indices=new Uint32Array(n*12*(steps-1));
  let v=0,f=0;
  const col=new T.Color();
  function spray(p,u,shade,len,width,tip){
    const curve=(tip()-.5)*.567,camber=len*(.132+.123*tip()),fall=len*(.142+.613*tip());
    const twist=tip()*1.638-.819,rib=len*.025;
    col.set(shade);
    function vertex(t,side){
      const alpha=u+t*curve;
      const w=side*Math.pow(Math.max(.0,Math.sin(t*Math.PI)),.76)*(1.32-.824*t);
      const b=w*width;
      let i=3*v;
      pos[i]=p[1]+len*t*Math.sin(alpha)+b*Math.cos(alpha);
      pos[i+1]=p[2]+4*camber*t*(1-t)-fall*t+b*twist*(.73-.984*t)-rib*Math.abs(w);
      pos[i+2]=-(p[0]+len*t*Math.cos(alpha)-b*Math.sin(alpha));
      const light=(side<0?.885:side>0?1.024:1.13)*(.562+t*.742);
      rgb[i]=Math.min(255,col.r*light*255);
      rgb[i+1]=Math.min(255,col.g*light*255);
      rgb[i+2]=Math.min(255,col.b*light*255);
      chart[v*2]=w;chart[v*2+1]=t;
      return v++
    }
    function tri(a,b,c){indices[f++]=a;indices[f++]=b;indices[f++]=c}
    const root=vertex(0,0);
    for(let j=1;j<steps;j++){
      const left=vertex(j/steps,-1);
      vertex(j/steps,0);vertex(j/steps,1);
      if(j===1){tri(root,left,left+1);tri(root,left+1,left+2)}
      else for(let k=left;k<left+2;k++){
        tri(k-3,k,k+1);tri(k-3,k+1,k-2)
      }
    }
    const end=vertex(1,0);
    tri(end-3,end,end-2);tri(end-2,end,end-1)
  }
  function geometry(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(pos.slice(0,v*3),3));
    g.setAttribute('uv',new T.BufferAttribute(chart.slice(0,v*2),2));
    g.setAttribute('color',new T.BufferAttribute(rgb.slice(0,v*3),3,true));
    g.setIndex(new T.BufferAttribute(indices.slice(0,f),1));g.computeVertexNormals();
    return g
  }
  return {spray,geometry}
}

function bambooShader16(mesh,leaf){
  if(!mesh)return;
  const mat=mesh.material;
  mat.onBeforeCompile=shader=>{
    shader.uniforms.caneTicks16=leaf.clock;
    shader.vertexShader='uniform float caneTicks16;varying vec2 vane16;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vane16=uv;
        float wind=${weather17.shader('position','caneTicks16')};
        float wave=sin(1.742*position.y+position.x+caneTicks16*2.43);
        transformed+=vec3(.927,.55,.372)*uv.y*uv.y*(.012*wind+.007*wave);
      `);
    shader.fragmentShader='varying vec2 vane16;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float width16=max(.002,fwidth(vane16.x));
      float vein16=1.-smoothstep(.018,.023+.57*width16,abs(vane16.x));
      float ray16=sin(48.*vane16.x+2.122*vane16.y)+sin(104.*vane16.x-1.96*vane16.y);
      float near16=1.-smoothstep(.013,.118,width16);
      float wax16=.028*near16*ray16+.43*vein16*min(1.,.125/width16);
      float rust16=smoothstep(.788,1.,vane16.y);
      diffuseColor.rgb*=vec3(1.+wax16+.36*rust16,1.+wax16-.34*rust16,1.-.29*rust16);
    `).replace('#include <opaque_fragment>',`
      outgoingLight+=diffuseColor.rgb*(.185+.097*vane16.y);
      #include <opaque_fragment>
    `)
  }
}

// Tie retained low foliage to its original planting positions. Each
// four-corner leaf in the old beds has one longitudinal fold. Give it a
// curved edge, rib, smaller veins and an independently fluttering tip.
// The opaque three-corner inner shell of the classroom hedge stays put.
function hedgeFaces16(T,scene,leaf){
  const names=new Set(['Teaching courtyards - Youyi shrub beds','Baijia - soft hedge',
    '09 / hedges','10 / low branches','11 / shrubs']);
  for(const obj of scene.children){
    if(!names.has(obj.name))continue;
    const g=obj.geometry,m=obj.material;
    const count=g.attributes.position.count,idx=g.index.array;
    const uv=new Uint8Array(count*4);
    for(let i=0;i+5<idx.length;i+=3){
      const a=idx[i];
      if(a!==idx[i+3]||idx[i+2]!==idx[i+4]||idx[i+5]!==a+3)continue;
      const j=a*4,key=1+((a*37+(a>>2)*7)%254);
      uv[j]=128;uv[j+1]=0;
      uv[j+4]=0;uv[j+5]=112;
      uv[j+8]=128;uv[j+9]=255;
      uv[j+12]=255;uv[j+13]=112;
      for(let u=j;u<=j+12;u+=4){uv[u+2]=key;uv[u+3]=255}
      i+=3
    }
    g.setAttribute('bud16',new T.BufferAttribute(uv,4,true));
    m.alphaToCoverage=true;
    m.onBeforeCompile=shader=>{
      shader.uniforms.hedgeClock16=leaf.clock;
      shader.vertexShader='uniform float hedgeClock16;attribute vec4 bud16;varying vec4 frond16;\n'+
        shader.vertexShader.replace('#include <begin_vertex>',`
          #include <begin_vertex>
          frond16=vec4((bud16.x-.502)*2.,bud16.yzw);
          float sway=.008*${weather17.shader('position','hedgeClock16')}
                    +.003*sin(hedgeClock16*3.208+bud16.z*23.);
          transformed+=vec3(.927,.366,.372)*bud16.y*sway*bud16.w;
        `);
      shader.fragmentShader='varying vec4 frond16;\n'+
        shader.fragmentShader.replace('#include <color_fragment>',`
          #include <color_fragment>
          float alpha16=1.;
          vec2 uv16=frond16.xy;
          float pixel16=max(.001,max(fwidth(uv16.x),fwidth(uv16.y)));
          float near16=1.-smoothstep(.052,.34,pixel16);
          float face16=abs(dot(normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),normalize(vViewPosition)));
          float shine16=0.;
          if(frond16.w>.1){
            float x=uv16.x,t=uv16.y,k=frond16.z;
            float bend=sin(3.14159*t);
            float radial=x+.071*sin(t*6.283)*(.5-k);
            // The projected width shrinks continuously towards each end.
            float w=(.636-.348*t)*bend;
            float serrate=.014*sin(t*98.+sign(x)*k*3.)*(1.-smoothstep(.012,.063,pixel16));
            float d=w*(1.+serrate)-abs(radial);
            float inner16=1.-smoothstep(9.,16.,length(vViewPosition));
            float aa16=max(.01,pixel16*.58);
            alpha16=mix(1.,smoothstep(-aa16,aa16,d),inner16);
            alpha16*=mix(1.,smoothstep(.071,.234,face16),1.-smoothstep(.41,1.841,length(vViewPosition)));
            alpha16*=smoothstep(.089,.266,length(vViewPosition));
            float fiber16=1.-smoothstep(.011,.033+aa16,abs(radial));
            float vein16=(t-abs(x)*(.271+.174*t))*8.+.23*sign(x);
            float side16=1.-smoothstep(.024,.063+pixel16*4.,abs(fract(vein16)-.5));
            float h16=fract(sin(dot(floor(uv16*26.),vec2(39.31,71.26))+k*21.)*4893.);
            float spot16=step(.992,h16)*(1.-smoothstep(.1,.51,length(fract(uv16*26.)-.5)));
            float contour=(.815+.353*t+.134*k)+.108*near16*sign(x)*bend;
            float tint16=(.414*fiber16+.257*side16)*near16*bend;
            diffuseColor.rgb*=vec3(1.+.19*t*t,.993,.932)*contour;
            diffuseColor.rgb+=near16*(1.-smoothstep(.012,.047,pixel16))*(diffuseColor.rgb*vec3(.037,.048,.016)*(h16-.5)+vec3(.016,-.029,-.015)*spot16);
            diffuseColor.rgb+=tint16*(vec3(.117,.137,.068)+diffuseColor.rgb*.514);
            shine16=.067+.128*t;
          }
          if(alpha16<.012)discard;
        `).replace('#include <opaque_fragment>',`
          outgoingLight+=shine16*diffuseColor.rgb;
          #include <opaque_fragment>
          gl_FragColor.a=alpha16;
        `)
    };
    m.customProgramCacheKey=()=> '16 / evergreen hedge'
  }
}

function flowerBeds16(T,scene,sites,leaf,opts){
  const random=studyRandom(890227),J=()=>random()-.5,pi=Math.PI,V=T.Vector3;
  const ring=2.39996323,upper=new V(0,1,0);
  const proxy=scene.children.find(o=>o.name==='14 / Linyuan · low garden planting / trim');
  const sedges=scene.children.filter(o=>o.name==='10 / borders'||o.name==='09 / ground cover');
  for(const mesh of sedges)sites.sedges(mesh.geometry);
  // Curved sprays fit against a clipped crown. Each one bends around the
  // core with a second, independent tilt. Fine needles are full geometry.
  function shell(){
    const pos=[],norm=[],uv=[],color=[],idx=[];
    for(let i=0;i<23;i++){
      const h=1.015-(i+.46)/23*1.83,r=Math.sqrt(1-h*h),a=i*ring;
      const n=new V(Math.cos(a)*r,h,Math.sin(a)*r);
      const b=upper.clone().cross(n).normalize().applyAxisAngle(n,J()*pi);
      const q=n.clone().cross(b);
      const lo=random()<.52?.006:.256,light=(1.089+.628*h)*(.964+J()*.38);
      const side=.709+.232*J(),other=.721+.156*J(),sweep=J()*.244,fold=J()*.32;
      for(const [x,y] of [[0,0],[-1,-1],[1,-1],[1,1],[-1,1]]){
        const d=x===0?1.118+J()*.291:.782+x*sweep+y*fold;
        const point=n.clone().multiplyScalar(d).addScaledVector(b,x*side).addScaledVector(q,y*other);
        const normal=point.clone().normalize().lerp(n,.449).normalize();
        const l=light*(.954+.113*y+.14*J());
        pos.push(...point.toArray());norm.push(...normal.toArray());
        color.push(l*(1.021+.176*h),l,l*.945);uv.push(lo+.119*(1+x),.3+.0952*y)
      }
      const k=i*5;
      idx.push(k,k+1,k+2,k,k+2,k+3,k,k+3,k+4,k,k+4,k+1)
    }
    const g=new T.BufferGeometry();
    for(const [key,v,n] of [['position',pos,3],['normal',norm,3],['color',color,3],['uv',uv,2]]){
      g.setAttribute(key,new T.Float32BufferAttribute(v,n))
    }
    g.setIndex(idx);return g
  }
  // A fan of curved leaves, an autumn chrysanthemum and the new tips
  // growing over the boxwood. Coordinates along each blade carry its ribs.
  function botany(kind){
    const pos=[],rgb=[],chart=[],indices=[];
    function vertex(p,c,x=0,t=0,v=-1){
      pos.push(p.x,p.y,p.z);rgb.push(...c);chart.push(x,t,t,v);return pos.length/3-1
    }
    const circle=(a,r,y)=>new V(r*Math.cos(a),y,r*Math.sin(a));
    function blade(root,tip,width,bend,hue,gold=false){
      const stem=tip.clone().sub(root),right=stem.clone().cross(upper).normalize().multiplyScalar(width);
      const v=gold?-1:2;
      let last;
      const steps=kind===1?6:3;
      for(let j=0;j<=steps;j++){
        const t=j/steps,u=1-t;
        const p=root.clone().addScaledVector(stem,t);
        const radius=Math.pow(Math.sin(pi*t),gold?.48:.778)*(.758+.48*t);
        p.y+=bend*4*t*u;
        const baseIndex=pos.length/3;
        const l=hue*(gold?.916+.356*t:.422+.896*t);
        for(let i=-1;i<=1;i++){
          const q=p.clone().addScaledVector(right,i*radius);
          q.y+=(i===0?.205:(.057+i*.11))*width*radius;
          const c=l*(i===0?1.165:i===1?.927:.817);
          vertex(q,gold?[c*1.131,c*(.585+t*.533),c]:[c*(.877+.23*t),c,c*(.81+.22*t)],i*radius*.237,t,v)
        }
        if(j>0)for(let u=0;u<2;u++){
          const a=last+u,b=baseIndex+u;
          if(j>1)indices.push(a,b,a+1);
          if(j!==steps)indices.push(a+1,b,b+1)
        }
        last=baseIndex
      }
    }
    function twig(a,b,w,c){
      for(const dir of [new V(w,0,0),new V(0,0,w)]){
        const k=vertex(a.clone().sub(dir),c);vertex(a.clone().add(dir),c);
        vertex(b.clone().add(dir),c);vertex(b.clone().sub(dir),c);
        indices.push(k,k+1,k+2,k,k+2,k+3)
      }
    }
    if(kind===5){
      for(let i=0;i<10;i++){
        const a=i*ring,rad=.08+.02*i;
        const start=circle(a,rad,0),w=.021+random()*.029;
        const len=1.04-i*.062+J()*.203,reach=.326+i*.032;
        const hue=.901+random()*.414;
        for(let j=0;j<7;j++){
          const t=j/6;
          const p=start.clone().add(circle(a,reach*t*t,len*t+.101*Math.sin(t*pi)));
          const half=w*(1.02-t*t),k=pos.length/3;
          const l=hue*(.317+.921*t),ac=1+.324*t*t;
          for(let q=-1;q<=1;q++){
            vertex(p.clone().add(circle(a+1.571+.41*t,half*q,q===0?.046*t*(1-t):0)),[l*ac,q===0?l*1.175:l,l*.763])
          }
          if(j)for(let q=0;q<2;q++){
            indices.push(k-3+q,k+q,k-2+q);
            if(j!==6)indices.push(k-2+q,k+q,k+1+q)
          }
        }
      }
    }else if(kind===1){
      for(let i=0;i<13;i++){
        const az=ring*i,spread=.367+.596*i/13;
        const root=circle(az,.067,.014),tip=circle(az+J()*.295,spread,.886-.481*spread+J()*.381);
        blade(root,tip,.126+.171*random(),.241+random()*.336,.976+.697*J())
      }
    }else if(kind===2){
      for(let i=0;i<3;i++){
        const top=circle(i*ring,.071,.97+.174*J()),tint=.794+random()*.384;
        twig(new V(0,0,0),top,.0027,[.099,.42,.327]);
        for(let j=0;j<19;j++){
          const theta=j*ring,u=j/18;
          blade(top,top.clone().add(circle(theta,.056-.028*u,.024+.033*J()+.082*u)),.013,.031,tint+.24*J(),true)
        }
        const cap=vertex(top.clone().add(new V(0,.096,0)),[1.31,1.117,.908]);
        for(let k=0;k<8;k++){
          vertex(top.clone().add(circle(k*pi/4,.019,.071)),[.604,.368,.238]);
          indices.push(cap,cap+1+k,cap+1+(k+1)%8)
        }
      }
    }else if(kind===4){
      // A cup of overlapping petals, vertical at the heart and curling
      // out past the calyx. The outer two whorls have distinct lengths.
      twig(new V(0,-2.86,0),new V(0,-.58,0),.049,[.14,.432,.187]);
      // Seven flared outer petals curl round the receptacle. The inner
      // whorls rise past one another with a little twist at each edge.
      for(let i=0;i<22;i++){
        const a=ring*i,s=i/22,light=1.081-.115*s+J()*.132;
        const rim=1.449-s*1.17+J()*.187,wide=.736-.333*s,lift=.235+J()*.296;
        let last;
        const layers=i<7?6:4;
        for(let j=0;j<=layers;j++){
          const t=j/layers,base=pos.length/3;
          const d=i<7?.174+.931*Math.sin(t*pi*.786)+(rim-.742)*t**4:
            .26+(rim-.26)*Math.pow(t,.818)+Math.sin(pi*t)*.244;
          const h=i<7?-.814+1.513*t+Math.sin(t*pi)*.208-t**5*lift:
             -.113+.982*t+s*.464*t+Math.sin(t*pi)*.154-t**4*lift;
          for(const k of [-1,-.5,0,.5,1]){
            const theta=a+k*wide*(1.054-t*.206)+.32*t+.154*(1-t);
            const p=circle(theta,d-(k*k*.138+k**4*.112)*t**3,h-k*k*.172*t+.107*k+.033*J());
            p.y+=.117*p.x-.039*p.z;
            p.x-=.095*h;
            const v=light*(.319+t*1.114)*(k===1?.902:1);
            vertex(p,[v*1.218,v*(.681+t*.62),v*(.861+.264*t)])
          }
          if(j)for(let u=0;u<4;u++){
            const a=last+u,b=base+u;
            indices.push(a,b,a+1,a+1,b,b+1)
          }
          last=base
        }
      }
      for(let i=0;i<16;i++){
        const a=i*ring,q=Math.sqrt((i+1)/16);
        const p=circle(a,.223*q,.903+J()*.147);p.x-=.089;
        const k=vertex(p,[1.35,1.982,.338]);
        for(let j=0;j<4;j++){
          vertex(p.clone().add(circle(j*1.571,.048,-.079)),[1.115,.93,.37]);
          indices.push(k,k+1+j,k+1+(j+1)%4)
        }
      }
    }else{
      for(let i=0;i<14;i++){
        const h=.911-i*.078,r=Math.sqrt(1-h*h);
        const top=circle(i*ring,r,h),root=top.clone().multiplyScalar(.851);
        const tip=top.clone().multiplyScalar(1.238+.159*J());
        twig(root,tip,.0081,[.603,.303,.157]);
        for(let j=0;j<4;j++){
          const base=root.clone().lerp(tip,.144+j*.202);
          const a=i*ring+(j%2?-1:1)*(.496+random()*.86);
          const p=base.clone().add(circle(a,.351+.174*J(),.105+.185*J()));
          blade(base,p,.063+.044*random(),.051+.039*J(),(1.003+J()*.629)*(.993+.565*h))
        }
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    geo.setAttribute('chart16',new T.Float32BufferAttribute(chart,4));
    geo.setIndex(indices);flatNormals16(T,geo);return geo
  }
  const reach=[{value:42},{value:65},{value:46},{value:9},{value:13},{value:37}];
  const names=['boxwood','underplanting','autumn flowers','new shoots','roses','border grasses'];
  // The complete 14.3 m ultra ring includes both banks of some hedges.
  // Keep space behind the eye too, so a fast turn never evicts a near shoot.
  const caps=[7600,2290,660,4096,2048,6304],pool=[];
  for(let kind=0;kind<caps.length;kind++){
    const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    if(!kind){m.map=leaf.map;m.alphaTest=.301;m.alphaToCoverage=true}
    m.onBeforeCompile=shader=>{
      if(kind)leafDetail16(shader,true);
      shader.uniforms.ticks16=leaf.clock;shader.uniforms.limit16=reach[kind];
      shader.vertexShader='uniform float ticks16,limit16;varying float tintGlow;\n'+shader.vertexShader
        .replace('#include <begin_vertex>',`
          vec3 base=instanceMatrix[3].xyz;
          float d=distance(cameraPosition,base);
          float fade=1.-smoothstep(.614*limit16,limit16,d);
          vec3 transformed=position*fade;
          tintGlow=clamp(.32+.64*position.y,0.,1.);
        `)
        .replace('#include <project_vertex>',`
          // World-space wind keeps layers in the same hedge moving together.
          float s=${weather17.shader('base','ticks16')};
          float sway=.0149*s+.009*sin(ticks16*2.07+base.y+position.y);
          transformed.xz+=vec2(.927,.372)*tintGlow*sway*fade;
          #include <project_vertex>
        `);
      shader.fragmentShader='varying float tintGlow;\n'+shader.fragmentShader
        .replace('#include <opaque_fragment>',`
          outgoingLight+=diffuseColor.rgb*(.077+.236*tintGlow);
          #include <opaque_fragment>
        `);
      if(!kind)shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',`
        float foot=.038+min(.212,fwidth(diffuseColor.a)*.59);
        vec3 face=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        float edge=abs(dot(normalize(face),normalize(vViewPosition)));
        float d=length(vViewPosition);
        float alpha=diffuseColor.a*mix(smoothstep(.088,.383,edge),1.,smoothstep(.39,5.17,d));
        diffuseColor.rgb*=mix(1.,min(1.76,1./max(.47,diffuseColor.a)),.247+.616*smoothstep(1.2,7.4,d));
        diffuseColor.a=smoothstep(alphaTest-foot,alphaTest+foot,alpha);
        if(diffuseColor.a<.02)discard;
      `)
    };
    m.customProgramCacheKey=()=>kind?'16 / folded shrub':'16 / clipped shrub';
    const o=new T.InstancedMesh(kind?botany(kind):shell(),m,caps[kind]);
    o.name='16 / '+names[kind];o.frustumCulled=false;o.receiveShadow=true;
    o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(caps[kind]*3),3);
    o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.instanceColor.setUsage(T.DynamicDrawUsage);
    o.count=0;o.visible=false;o.layers.set(3);o.userData.transient=true;
    scene.add(o);pool.push(o)
  }
  const inks=new Map(),stats={capacity:caps,sites:sites.count,counts:caps.map(()=>0),full:caps.map(()=>0)};
  function put(p,i){
    const obj=pool[i],k=obj.count;
    if(k===caps[i]){stats.full[i]++;return}
    const M=obj.instanceMatrix.array,v=16*k,C=obj.instanceColor.array,u=3*k;
    const {x,y,z,a,h,b,c,s,tone}=p;
    M[v]=c*a;M[v+2]=-s*a;M[v+5]=h;M[v+8]=s*b;M[v+10]=c*b;
    M[v+12]=x;M[v+13]=y;M[v+14]=z;M[v+15]=1;
    let ink=inks.get(tone);
    if(!ink){
      ink=new T.Color(tone);inks.set(tone,ink)
    }
    C[u]=ink.r;C[u+1]=ink.g;C[u+2]=ink.b;
    obj.count++
  }
  let lx=Infinity,ly=Infinity,lz=Infinity,last=-1;
  function visit(x,y,z,show,config,view){
    const detail=show&&!opts.has('plainBeds')?config.sprigs:0;
    if(proxy)proxy.looseLeaf16=!!(detail&&sites.count[1]);
    for(const obj of sedges)obj.looseLeaf16=!!(detail&&sites.count[5]);
    if(last===detail&&!view?.changed&&(x-lx)**2+(y-ly)**2+(z-lz)**2<.973)return;
    lx=x;ly=y;lz=z;last=detail;
    reach[0].value=15+detail*1.717;
    reach[1].value=45+detail*1.23;
    reach[2].value=29+detail*1.16;
    reach[3].value=detail<15?0:detail*.492;
    reach[4].value=3+detail*.477;
    reach[5].value=14+detail*.928;
    for(const obj of pool){obj.visible=false;obj.count=0}
    stats.counts.fill(0);stats.full.fill(0);
    const r=reach[1].value+1.26;
    if(!detail||y>r+6)return;
    const distances=reach.map(v=>(v.value+1.1)**2);
    for(let i=Math.floor((x-r)/10);i<=Math.floor((x+r)/10);i++){
      for(let j=Math.floor((z-r)/10);j<=Math.floor((z+r)/10);j++){
        const list=sites.groups.get(i*1024+j);
        if(!list)continue;
        for(const p of list){
          const d=(x-p.x)**2+(z-p.z)**2+(y-p.y)**2;
          if(d>distances[p.kind]||view?.skips(p.x,p.y,p.z,p.kind===2?.862:p.size*1.768+.052))continue;
          put(p,p.kind);
          if(!p.kind&&d<distances[3]&&reach[3].value)put(p,3)
        }
      }
    }
    for(let i=0;i<pool.length;i++){
      const obj=pool[i],n=obj.count;stats.counts[i]=n;
      if(!n)continue;
      obj.visible=true;
      for(const a of [obj.instanceMatrix,obj.instanceColor]){
        a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true
      }
    }
  }
  visit.stats=stats;
  return visit
}
