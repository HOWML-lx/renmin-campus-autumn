/* Near-canopy layer. Folded deciduous leaves, a cedar spray and their
   petioles. The six meshes are reused around every tree, indexed by metre
   tiles. No frame-to-frame allocation, photos, billboards or remote assets. */
function fineCanopy(T,scene,library,sunward){
  const V=T.Vector3,pi=Math.PI,random=studyRandom(7215918),J=()=>random()-.5;
  const rows=new Map(),step=14;
  const tag=(x,z)=>x*1000+z;
  const reach={value:22};
  const fan=[[0,-.018],[-.07,.172],[-.28,.419],[-.65,.692],[-.57,.858],[-.34,.935],
             [-.15,.969],[-.03,.948],[.013,.742],[.051,.976],[.257,.952],[.446,.881],
             [.605,.775],[.644,.68],[.198,.358],[.052,.165]];
  const plane=[[0,-.07],[-.052,.14],[-.384,.064],[-.344,.179],[-.62,.123],[-.47,.306],
        [-.733,.58],[-.449,.525],[-.417,.63],[-.244,.403],[-.296,.73],[-.2,.656],
        [-.039,1.11],[.136,.723],[.229,.8],[.197,.433],[.598,.655],
        [.488,.501],[.693,.49],[.423,.278],[.596,.152],[.357,.193],[.401,.07],[.037,.153]];
  const broad=[[0,-.05],[-.155,.104],[-.287,.331],[-.313,.51],[-.208,.774],[.038,1],
               [.182,.712],[.286,.538],[.274,.262],[.136,.081]];
  const poplar=[[0,-.11],[-.038,.15],[-.287,.133],[-.414,.206],[-.507,.351],[-.422,.472],
                [-.353,.603],[-.246,.697],[-.158,.781],[-.103,.856],[.031,1.109],[.107,.886],
                [.206,.742],[.315,.621],[.418,.498],[.513,.357],[.412,.177],[.24,.128],[.043,.153]];
  const locust=[[0,-.066],[-.097,.085],[-.202,.239],[-.245,.45],[-.23,.679],[-.177,.843],
                [-.091,.956],[-.019,.978],[0,.949],[.052,.987],[.174,.861],[.226,.677],
                [.257,.45],[.199,.266],[.091,.079]];
  // Insert points on the curving portions only. The main veins, tapered
  // tip and central cleft are sharp. These are deterministic samples so
  // more geometry on the edge never alters the branching random sequence.
  function contour(points,which){
    if(which===1||which===2||which===5)return points;
    if(which===4)return points.flatMap((a,i)=>{
      const b=points[(i+1)%points.length];
      if(i<3||i>=16||i===9||i===10)return [a];
      return [a,[(a[0]+b[0])*.537,(a[1]+b[1])*.5+.014]]
    });
    const smooth=[],N=points.length;
    for(let k=0;k<N;k++){
      const a=points[(k+N-1)%N],b=points[k],c=points[(k+1)%N],d=points[(k+2)%N];
      smooth.push(b);
      const tip=which===0?(k===7||k===8||k===15):(k===0||k===4||k===5||k===9);
      const steps=which===0?(tip?1:2):(tip?2:3);
      for(let m=1;m<steps;m++){
        const t=m/steps,u=1-t;
        const arc=(i)=>b[i]*u+c[i]*t+.5*t*u*((2*b[i]-a[i]-c[i])*u+(2*c[i]-b[i]-d[i])*t);
        const rim=(which===0?.0092:.0046)*Math.sin(k*18.718+t*6.923);
        smooth.push([arc(0)*(1+rim),arc(1)+rim])
      }
    }
    return smooth
  }
  function template(which){
    const pos=[],color=[],charts=[],indices=[],edges=which===0?fan:which===1?plane:which===4?poplar:which===5?locust:broad;
    const blades=contour(edges,which);
    const add=(p,r,g,b,x=0,y=0,t=-1)=>{
      pos.push(p.x,p.y,p.z);color.push(r,g,b);
      charts.push(x*.705,y*.69,t,t<0?-1:which>=3?2:which);
      return pos.length/3-1
    };
    function vein(a,b,side,w,tint){
      const i=add(a.clone().addScaledVector(side,-w),...tint);
      add(a.clone().addScaledVector(side,w),...tint);
      add(b.clone().addScaledVector(side,w*.53),...tint);
      add(b.clone().addScaledVector(side,-w*.53),...tint);
      indices.push(i,i+1,i+2,i,i+2,i+3)
    }
    function plant(p,dir,s){
      const q=new V(-dir.z,J()*.96,dir.x).normalize();
      const n=q.clone().cross(dir).normalize(),bulge=.095+J()*.132,curve=.064+J()*.189;
      const pt=(x,y,z)=>p.clone().addScaledVector(dir,y*s).addScaledVector(q,x*s).addScaledVector(n,z*s);
      const hue=.88+J()*.553;
      const i=add(pt(0,.326,bulge),1.19*hue,1.084*hue,.778*hue,0,.326,.342);
      const ripples=edges.map(()=>J()*.04);
      let from=0;
      for(const point of blades){
        const [x,y]=point,j=edges.indexOf(point);
        if(j!==-1)from=j;
        const ripple=j!==-1?ripples[j]:.5*(ripples[from]+ripples[(from+1)%ripples.length])+.003*Math.sin(x*59+y*24);
        const k=hue*(.839+.25*y+.21*x);
        add(pt(x,y,curve*y*y-.062*Math.abs(x)+ripple),k*1.033,k,.842*k,x,y,Math.min(1,Math.hypot(y,x*.701)*1.121));
      }
      for(let j=0;j<blades.length;j++)indices.push(i,i+j+1,i+(j+1)%blades.length+1);
      // Soft spine on the fold catches the rim of the low sun.
      vein(pt(0,.024,.008),pt(0,.329,bulge+.006),q,s*.012,[1.4,1.29,1.05]);
    }
    const pine=which===2,petiole=[.246,.184,.091],up=new V(0,1,0);
    const stem=(a,b,w)=>{
      vein(a,b,up,w,petiole);vein(a,b,new V(0,0,1),w,petiole)
    };
    const v0=new V(0,0,0),joint=new V(.285,-.058,.047);
    stem(v0,joint,.0068);
    for(let i=0;i<(pine?7:4);i++){
      const side=i%2?1:-1,a=i===0?0:side*(.29+.67*random());
      const n=pine?10:which===1?5:which===5?6:7;
      let p=joint.clone().multiplyScalar(i===0?1:.431+random()*.569);
      const length=(pine?.297:.486)*(.734+random()*.429);
      for(let m=0;m<n;m++){
        const u=m/n,v=a+.39*J(),sign=m%2?-1:1;
        const dir=new V(Math.cos(v),-.37+.75*u+J()*.533,Math.sin(v)).normalize();
        const end=p.clone().addScaledVector(dir,length/n);
        stem(p,end,(1-u*.75)*(pine?.0034:.0047));
        const theta=sign*(.57+random()*.957)+a;
        const normal=new V(Math.cos(theta),J()*1.118-.28,Math.sin(theta)).normalize();
        if(pine){
          for(let j=0;j<4;j++){
            const k=.518+random()*.671;
            const tip=end.clone().addScaledVector(normal,.049+.068*random());
            tip.y+=J()*.101;tip.z+=J()*.053;
            vein(end,tip,dir,.00288,[k*1.24,k*1.34,k*1.07])
          }
        }else{
          if(which===5){
            const cross=new V(-dir.z,.04,dir.x).normalize();
            const len=.078+.039*random()-.027*u;
            for(const side of [-1,1]){
              const leaflet=cross.clone().multiplyScalar(side);
              leaflet.addScaledVector(dir,.29+u*.41).addScaledVector(up,.123+J()*.404).normalize();
              const joint=end.clone().addScaledVector(leaflet,.014);
              stem(end,joint,.00129);
              plant(joint,leaflet,len)
            }
            if(m===n-1)plant(end,dir,.084);
            p=end;continue
          }
          const mid=end.clone().addScaledVector(normal,.028+random()*.048);
          stem(end,mid,.0017);
          plant(mid,normal,(.091+.056*random())*(which===3?.844:1))
        }
        p=end
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(color,3));
    g.setAttribute('chart16',new T.Float32BufferAttribute(charts,4));
    g.setIndex(indices);g.computeVertexNormals();
    return g
  }
  const material=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.853});
  material.onBeforeCompile=shader=>{
    leafDetail16(shader,true);
    Object.assign(shader.uniforms,{bloomTime:library.clock,towards:{value:sunward},reach});
    shader.vertexShader=`attribute float rooted16; uniform float bloomTime;uniform float reach;varying float warm;
      uniform vec3 towards;varying vec3 atLeaf;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      vec3 p=instanceMatrix[3].xyz;
      float cutoff17=rooted16>1.5?min(reach,7.25):reach;
      float k=1.-smoothstep(cutoff17*.54,cutoff17,length(cameraPosition-p));
      vec3 transformed=position*k;
      // Slightly different arches on neighbouring shoots. The split fan
      // and stem share the same displacement at their join.
      float curl=sin(dot(p,vec3(.381,.677,.844)));
      transformed.y+=curl*position.x*position.x*.129*k;
      transformed.z+=sin(p.x+position.x*4.)*position.x*.077*k;
      float t=bloomTime;
      float b=.935*${weather17.shader('p','t')}+.118*sin(t*2.5-p.x*2.7+p.y);
      float bend=smoothstep(.1,5.5,p.y)*.069+.012;
      mat3 axes=mat3(instanceMatrix);
      transformed+=vec3(0.,.026,.013)*sin(t*3.+p.x+position.x*5.)*length(position)*k;
      float weight=mix(1.,smoothstep(0.,.86,length(position)),min(1.,rooted16));
      transformed+=transpose(axes)*vec3(.927,.226,.372)*b*bend*weight/max(.01,dot(axes[0],axes[0]));
      warm=abs(dot(normalize(axes*normal),towards));
      atLeaf=p;
    `);
    shader.fragmentShader=`uniform vec3 towards;varying vec3 atLeaf;varying float warm;
    `+shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',
       '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
      .replace('#include <opaque_fragment>',`
       float mask=getShadowMask();
       float back=pow(max(0.,dot(normalize(atLeaf-cameraPosition),towards)),2.5);
       float top=smoothstep(.6,7.,atLeaf.y);
       vec3 horizon=vec3(.343,.405,.49)+vec3(.18,.204,.178)*top;
       vec3 direct=vec3(1.06,.927,.69)*(.518+.543*warm);
       float gold=smoothstep(.14,.7,diffuseColor.r);
       vec3 albedo=diffuseColor.rgb*vec3(1.+.105*(warm-.5),.935+.115*top,.941);
       outgoingLight=albedo*(horizon+mask*direct+gold*vec3(.391,.446,.196)
          +vec3(.995,.63,.285)*back*(mask+.35))+vec3(.006,.008,.012);
       #include <opaque_fragment>`)
  };
  const plants=['ginkgo','plane','cedar','shrub','poplar','scholar'].map((key,i)=>{
    // A full turn by the pond can bring several neighbouring conifers
    // into the same detail ring. Reserve extra room for their sprays.
    const cap=key==='cedar'?8192:key==='poplar'||key==='scholar'?3072:4096;
    const mesh=new T.InstancedMesh(template(i),material,cap);
    const fixed=new T.InstancedBufferAttribute(new Uint8Array(cap),1);
    fixed.setUsage(T.DynamicDrawUsage);
    mesh.geometry.setAttribute('rooted16',fixed);
    mesh.name='Near foliage / '+key;mesh.frustumCulled=false;
    mesh.receiveShadow=true;mesh.castShadow=false;mesh.userData.transient=true;
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(3*cap),3);
    mesh.instanceColor.setUsage(T.DynamicDrawUsage);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;
    scene.add(mesh);return mesh
  });
  let detail=studyRandom(570112);
  function seed(n){detail=studyRandom(570112+n*3779)}
  function bud(p,w,id,tint,normal){
    if(id===14||id===15||w<.234)return;
    const kind=id<3?0:id<9?1:id<12?2:id<16?3:id<18?4:5;
    const pick=detail(),near=pick>(kind===2?.099:kind===3?.232:kind>=4?.113:id>=6?.063:.109);
    if(near&&pick>(kind===2?.25:kind===3?.31:kind>=4?.462:id>=6?.133:.381))return;
    const x=p.x+normal.x*w*.091,y=p.y+normal.y*w*.091,z=p.z+normal.z*w*.091;
    if(y<.23)return;
    const key=tag(Math.floor(x/step),Math.floor(z/step));
    let row=rows.get(key);if(!row){row=[];rows.set(key,row)}
    const az=detail()*2*pi,a=kind===3?Math.max(.02,(detail()-.145)*1.5):(detail()-.57)*1.32;
    const size=(kind===3?Math.min(.715,.398+w*.32):Math.min(1.39,.595+w*.218))*(.733+.522*detail());
    row.push(x,y,z,kind+(near?8:0),az,a,size,tint.r,tint.g,tint.b)
  }
  // The underside of the ginkgo arch is seen from a few metres away.
  // Give each small fork an oriented spray and anchor its base to the wood.
  // A negative size tags fixed bases in this CPU list only. The uploaded
  // transform always has positive scale.
  function shoot(from,p,tint,kind,i,w){
    const key=tag(Math.floor(p.x/step),Math.floor(p.z/step));
    let row=rows.get(key);if(!row){row=[];rows.set(key,row)}
    const dx=p.x-from.x,dz=p.z-from.z,dy=p.y-from.y;
    const turn=i*4.7+p.z+p.y*.714;
    const az=Math.atan2(-dz,dx)+.945*Math.cos(turn);
    const slope=Math.atan2(dy,Math.hypot(dx,dz))*.39-.318+.495*Math.sin(turn);
    const size=w*(.796+.202*Math.cos(turn*3));
    row.push(p.x,p.y,p.z,kind,az,slope,-size,tint.r,tint.g,tint.b)
  }
  function pack(){
    for(const [key,list]of rows)if(!ArrayBuffer.isView(list))rows.set(key,Float32Array.from(list))
  }
  function extend(src){
    for(const [key,list]of src){
      const old=rows.get(key);
      if(!old)rows.set(key,list);
      else{
        const pair=new Float32Array(old.length+list.length);
        pair.set(old);pair.set(list,old.length);rows.set(key,pair)
      }
    }
  }
  let rx=-1e5,ry=0,rz=0,show=true;
  function enabled(on){
    show=on;
    for(const plant of plants)plant.visible=show&&plant.count>0&&reach.value>0
  }
  function range(m){if(reach.value!==m){reach.value=m;rx=-1e5;enabled(show)}}
  function visit(s,r,y,view){
    if(!show||!reach.value)return;
    const x=r,z=-s;
    if(!view?.changed&&(x-rx)**2+(z-rz)**2+(y-ry)**2<1.96)return;
    rx=x;ry=y;rz=z;
    const R=reach.value+2.43,cut=R*R;
    for(const plant of plants)plant.count=0;
    for(let i=Math.floor((x-R)/step);i<=Math.floor((x+R)/step);i++){
      for(let j=Math.floor((z-R)/step);j<=Math.floor((z+R)/step);j++){
        const row=rows.get(tag(i,j));
        if(!row)continue;
        for(let v=0;v<row.length;v+=10){
          const X=row[v],Y=row[v+1],Z=row[v+2];
          const code=row[v+3],near=code>=8;
          if((x-X)**2+(y-Y)**2+(z-Z)**2>(near?77.44:cut))continue;
          const o=plants[code&7];
          if(o.count>=o.instanceMatrix.count)continue;
          const a=row[v+4],b=row[v+5],w=Math.abs(row[v+6]);
          if(view?.skips(X,Y,Z,w*1.43+.13))continue;
          o.geometry.attributes.rooted16.array[o.count]=near?2:row[v+6]<0?1:0;
          const co=Math.cos(a),si=Math.sin(a),u=w*Math.cos(b),v1=w*Math.sin(b);
          const M=o.instanceMatrix.array,colors=o.instanceColor.array;
          let m=o.count*16,c=o.count*3;
          M[m]=co*u;M[m+1]=v1;M[m+2]=-si*u;M[m+3]=0;
          M[m+4]=-co*v1;M[m+5]=u;M[m+6]=si*v1;M[m+7]=0;
          M[m+8]=si*w;M[m+9]=0;M[m+10]=co*w;M[m+11]=0;
          M[m+12]=X;M[m+13]=Y;M[m+14]=Z;M[m+15]=1;
          colors[c]=row[v+7];colors[c+1]=row[v+8];colors[c+2]=row[v+9];
          o.count++
        }
      }
    }
    for(const o of plants){
      o.visible=o.count>0;
      if(!o.count)continue;
      for(const a of [o.instanceColor,o.instanceMatrix,o.geometry.attributes.rooted16]){
        a.clearUpdateRanges();a.addUpdateRange(0,a.itemSize*o.count);
        a.needsUpdate=true
      }
    }
  }
  return {pack,shoot,bud,range,visit,enabled,seed,rows,extend}
}
