/* Static bronze and granite campus landmarks. The positions use the two
   map points. The backs and small sculptural details are interpretations. */
function createMemorials(k){
  const {T,H,frame,sector,mesh,sheet,push,pipe,rod,cap,skin,flat,raised,rand,choice,soft,round}=k;
  const dark=0x292923,bronze=0x504834,metal=0x6a5d3f,patina=0x4f584b,drab=0x3b3c32,wear=0x88775a;
  const ball=new T.SphereGeometry(1,14,10);
  // The cross-sections have independent offsets and rotations. Pleats land
  // on the bronze base, rather than ending with a flat cut through the feet.
  function figure(f,base,stamp){
    const pt=(x,d,y)=>f.pt(x,d,base+y);
    function roundel(x,d,y,a,b,c,color,roll=0,pitch=0,shape=ball){
      const [s,r,h]=pt(x,d,y);
      push(shape,color,[r,h,-s],[a,b,c],new T.Quaternion().setFromEuler(new T.Euler(pitch,f.angle,roll,'YXZ')))
    }
    function skinRings(rows,col,pleats=0,n=28,offset=0){
      const index=[],pos=[],rgb=[];
      const color=new T.Color(col);
      for(let j=0;j<rows.length;j++)for(let i=0;i<n;i++){
        const [x,d,y,w,b,fold=0,tilt=0,skew=0]=rows[j];
        const a=i*2*Math.PI/n,s=Math.sin(a),c=Math.cos(a);
        const u=pleats*a+offset+j*.214;
        const creases=1+fold*(Math.sin(u)+.423*Math.sin(1.87*u+.141)+.19*Math.cos(.7*u));
        const [sx,r,z]=pt(x+s*w*creases,d+c*b*creases,y+s*tilt+skew*c);
        pos.push(r,z,-sx);
        const tone=.849+.138*Math.sin(u)+rand()*.126;
        rgb.push(color.r*tone,color.g*tone,color.b*tone);
        if(!j)continue;
        const prev=(j-1)*n+i,a0=prev-i+(i+1)%n;
        index.push(prev,a0,prev+n,a0,a0+n,prev+n)
      }
      const last=(rows.length-1)*n;
      for(let i=1;i<n-1;i++)index.push(0,i+1,i,last,last+i,last+i+1);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      g.setIndex(index);g.computeVertexNormals();
      const material=new T.MeshStandardMaterial({vertexColors:true,metalness:.29,roughness:.62,side:T.DoubleSide});
      material.name='Cast bronze · '+stamp;
      mesh(stamp+' / casting',g,material,true)
    }
    function sculpt(points,w,c){
      const a=points.map(([u,d,z])=>new T.Vector3(u,z,d));
      const curve=new T.CatmullRomCurve3(a,false,'centripetal');
      const g=new T.TubeGeometry(curve,Math.max(6,points.length*3),w,7,false);
      const [s,r,h]=pt(0,0,0);
      push(g,c,[r,h,-s],[1,1,1],f.angle);
      g.dispose()
    }
    function head(x,d,y,s,old){
      const orb=(u,v,g,a,b,c,col,angle=0)=>roundel(x+u*s,d+v*s,y+g*s,a*s,b*s,c*s,col,angle);
      const line=(a,w,col)=>sculpt(a.map(([u,t,r])=>[x+u*s,d+t*s,y+r*s]),w*s,col);
      orb(0,-.042,.012,.155,.196,.177,drab);
      orb(0,.018,.006,.146,.18,.15,bronze);
      orb(0,.025,-.091,.127,.113,.132,bronze);
      orb(0,.105,-.151,.08,.062,.071,bronze);
      for(const q of [-1,1]){
        orb(q*.142,.005,-.03,.029,.06,.039,metal,-.18*q);
        orb(q*.152,.031,-.031,.019,.035,.024,dark);
        orb(q*.06,.151,.019,.069,.019,.028,metal,-.128*q);
        orb(q*.062,.151,-.012,.041,.014,.012,dark);
        orb(q*.058,.161,-.008,.032,.005,.011,wear);
        orb(q*.075,.115,-.062,.053,.047,.042,bronze);
        if(old){
          line([[q*.021,.18,.019],[q*.064,.18,.028],[q*.139,.11,.013]],.011,wear);
          line([[q*.012,.172,-.096],[q*.083,.173,-.106],[q*.127,.128,-.175]],.022,dark)
        }
      }
      orb(0,.165,-.036,.025,.072,.031,metal);
      orb(0,.179,-.071,.042,.023,.029,metal);
      orb(0,.16,-.122,.047,.012,.016,dark);
      orb(0,.164,-.133,.039,.009,.015,metal);
      orb(-.012,-.01,.152,.154,.066,.184,dark);
      for(let i=-3;i<=3;i++){
        const u=i*.041;
        line([[u-.016,.131-Math.abs(u)*.336,.124],[u,.083,.193-Math.abs(u)*.16],[u+.021,-.022,.21],[u+.016,-.163,.159]],.018,drab)
      }
      if(old){
        orb(0,-.144,.142,.118,.11,.11,drab);
        orb(0,-.149,.216,.088,.062,.085,dark);
        skinRings([[x-.022*s,d+.203*s,y-.479*s,.038*s,.041*s,.138],
           [x-.011*s,d+.174*s,y-.381*s,.081*s,.061*s,.112],
           [x,d+.148*s,y-.217*s,.117*s,.096*s,.087],
           [x,d+.119*s,y-.119*s,.139*s,.068*s,.052]],drab,8);
        for(let i=-3;i<=3;i++){
          const q=i*.029;
          line([[q,.178,-.157],[q*.94,.243,-.243],[q*.61-.012,.235,-.362],[q*.256-.028,.224,-.476]],.0074,metal)
        }
      }
    }
    return {pt,orb:roundel,fold:skinRings,line:sculpt,head}
  }
  sector('12 / Bronze at the south garden');
  {
    const f=frame(H.spots.sage,[-.9978,-.0663]);
    f.B(0,0,.043,2.292,2.212,.167,0x949080);
    f.B(0,0,.211,2.087,2.009,1.08,0xaba69a);
    f.B(0,0,1.289,2.137,2.068,.153,0xbdb5a8);
    f.B(0,0,1.441,1.648,1.403,.093,dark);
    skin(f,0,1.009,.241,2.081,1.031,'mica',0xf7f0de,5.713);
    raised(f,'孔子',0,1.038,.531,1.239,.571,'#5f4b34');
    const {pt,orb,fold,line,head}=figure(f,1.528,'南园铜像');
    // Wide robe, inner hem, outer pleats and a folded sleeve across the front.
    fold([[-.111,-.085,.012,.704,.529,.158,.007],[-.093,-.075,.129,.64,.46,.126,.039],
      [-.032,-.071,.492,.562,.409,.146,.066,.093],[.02,-.011,.966,.417,.337,.091,-.011,.059],
      [.018,-.019,1.438,.332,.302,.074],[0,0,1.853,.313,.269,.065]],drab,11,56,.286);
    fold([[-.044,-.041,.717,.558,.429,.102,.069,.034],[.019,-.042,.94,.52,.388,.079,.034,-.035],
      [.007,-.027,1.23,.459,.331,.063],[0,.023,1.583,.374,.335,.039],
      [0,.034,1.868,.348,.332,.068],[0,.039,2.405,.491,.278,.049,.016],
      [0,.049,2.528,.461,.263,.051,-.025],[0,.062,2.667,.252,.202,.052],[0,.092,2.731,.172,.183,.037]],bronze,9,46);
    for(let q of [-1,1]){
      fold([[.421*q,.171,1.25,.237,.219,.198,.088*q,.136],
        [.404*q,.182,1.429,.251,.272,.127,.082*q,.169],[.413*q,.259,1.91,.272,.322,.081,.029*q],
        [.404*q,.162,2.269,.202,.262,.089,-.052*q,.106],[.341*q,.068,2.484,.151,.151,.076,-.07*q,.02]],drab,8,28);
      line([[.46*q,.211,1.31],[.471*q,.392,1.539],[.347*q,.547,1.919],[.253*q,.549,2.097],[.119*q,.53,2.226]],.151,bronze);
      orb(.081*q,.546,2.247,.118,.087,.113,metal,.57*q);
      for(let j=0;j<4;j++)orb(.029*q,.644,2.178+j*.036,.108,.018,.022,wear,.09*q);
      line([[.403*q,.413,1.44],[.288*q,.573,1.89],[.198*q,.65,2.189]],.023,metal);
      line([[.21*q,.14,2.613],[.282*q,.277,2.536],[.185*q,.349,2.261],[-.123*q,.371,1.911]],.043,metal);
      line([[.109*q,-.163,2.643],[.33*q,-.169,2.455],[.372*q,-.198,2.216],[.213*q,-.266,1.955]],.02,patina);
      orb(.197*q,.28,.074,.188,.115,.246,bronze)
    }
    for(let j=0;j<3;j++){
      const d=.362+.013*j;
      line([[-.392,.027,1.757-.047*j],[-.281,.288,1.681-.04*j],[.135,d,1.653-.039*j],[.367,.08,1.767-.035*j]],.023,metal);
      line([[-.37,.03,1.731-.047*j],[-.241,-.303,1.673-.043*j],[.19,-.309,1.695-.039*j],[.363,.08,1.737-.03*j]],.02,bronze)
    }
    orb(0,.09,2.691,.183,.249,.145,bronze);
    head(0,.194,2.966,1.179,true)
  }
  sector('12 / Bronze at the concert hall');
  {
    const f=frame(H.spots.painter,[.929,.3701]);
    f.B(0,0,.068,1.591,1.5,.167,0x928774);
    f.B(0,0,.236,1.401,1.253,.674,0xb5aa96);
    f.B(0,0,.91,1.434,1.288,.059,0xccc3af);
    f.B(0,0,.97,.979,.863,.087,0x474335);
    raised(f,'徐悲鸿',0,.636,.415,.827,.339,'#463e31');
    const {pt,orb,fold,line,head}=figure(f,1.049,'画家立像');
    for(const q of [-1,1]){
      const x=q<0?-.317:.254;
      orb(x,q*.052+.047,.071,.103,.09,.201,dark,.01,-.028);
      fold([[x,.019+.064*q,.088,.131,.147,.11],[x+.012,-.001+.054*q,.166,.109,.118,.086,-.031],
          [x*.819,.011,.542,.111,.125,.069],[x*.682,-.02,.802,.119,.138,.047],
          [q*.112,-.011,1.092,.141,.169,.072]],drab,7);
      line([[x,.174,.137],[x*.883,.138,.42],[x*.718,.125,.733],[q*.13,.162,.962]],.009,metal);
      for(let j=0;j<3;j++)line([[x-.102,.093,.138+j*.037],[x,.12,.124+j*.026],[x+.094,.101,.162+j*.019]],.008,bronze)
    }
    fold([[.013,-.014,.925,.278,.214,.067,.014,-.059],[.028,-.02,1.118,.235,.178,.062,.019],
       [.038,0,1.414,.219,.155,.049],[.023,.011,1.582,.264,.188,.023],[.01,-.017,1.723,.303,.154,.033,.014],
       [.005,-.039,1.817,.157,.132,.033]],bronze,7,34);
    for(const q of [-1,1]){
      // Angular lapels and pockets on the painter's coat.
      const l=[[-.082,1.784],[.182,1.686],[.113,1.564],[.183,1.531],[-.002,1.283],[.043,1.522]];
      f.hole(l.map(([x,y])=>[.076*q+x*q,y+1.044]),.131,.084,drab);
      line([[.116*q,.154,1.794],[.261*q,.123,1.695],[.189*q,.174,1.545],[.071*q,.203,1.327]],.012,metal);
      line([[.261*q,.049,1.133],[.203*q,.131,1.122],[.117*q,.162,1.144]],.014,metal)
    }
    for(let j=0;j<4;j++)orb(.034,.189,1.011+j*.128,.016,.018,.012,wear);
    orb(.012,.017,1.834,.112,.132,.106,bronze);
    head(.018,.046,1.998,.806,false);
    // Left arm bent under one elliptical palette, right hand holding brushes.
    line([[-.234,-.023,1.66],[-.298,-.012,1.443],[-.323,.012,1.299],[-.347,.042,1.018]],.086,drab);
    line([[.232,-.03,1.657],[.321,.014,1.467],[.339,.066,1.312],[.275,.286,1.331]],.095,bronze);
    orb(-.351,.033,.952,.052,.11,.063,metal);
    orb(.252,.301,1.342,.087,.054,.061,metal);
    orb(.331,.382,1.374,.339,.026,.188,wear,.201,.097);
    for(let j=0;j<6;j++){
      const u=Math.PI*(j/6+.059),x=.33+.257*Math.cos(u),z=.385+.121*Math.sin(u);
      orb(x,z,1.414+(x-.336)*.226,.027,.013,.023,j%2?bronze:drab)
    }
    for(let j=-1;j<=1;j++){
      pipe(pt(-.347,.122,.943),pt(-.312+.067*j,.08,.65),.009,wear);
      pipe(pt(-.31+.067*j,.08,.65),pt(-.31+.078*j,.09,.61),.012,dark)
    }
  }

  // Granite at the left of the steps. The inclined, rough perimeter and
  // the flatter inscribed area are different surfaces of the same stone.
  sector('12 / Museum · inscribed garden stone');
  {
    const f=frame(H.spots.stone,[-.832,.5547]);
    f.B(0,0,.061,2.391,1.917,.178,0xb4ada1);
    f.B(0,0,.238,2.124,1.672,.128,0xcdc4b1);
    const outline=[[-.864,.338],[-.963,.827],[-.901,1.24],[-.742,1.82],[-.706,2.318],[-.808,2.527],
      [-.667,2.873],[-.482,3.147],[-.273,3.172],[.037,3.881],[.489,3.803],[.706,3.687],[.672,3.124],[.732,2.948],
      [.672,2.53],[.832,2.338],[.759,1.752],[.859,1.597],[.892,.955],[.816,.552],[.713,.343],[.142,.322],[-.412,.337]].map(([x,y])=>[x*.913,.342+(y-.342)*.901]);
    const colors=[0xb08868,0xbf9c77,0xae8762,0xb08766,0xb98c62,0xc49c74,0xcba77f,0xb7926c];
    // Subdivide the mineral surface, keeping each corner on its shared
    // edge. A correlated height field breaks up the facets without adding
    // detached gravel in front of the writing.
    const relief=k.facets(),noise=terrainNoise(4219),memo=new Map();
    function mineral(pt){
      if(pt.mineral)return pt.mineral;
      const [s,r,y]=pt;
      // Repeated corners share their displacement. These are the same
      // 10-micron keys as the original decimal strings, in integer form.
      const id=Math.round(s*1e5)+','+Math.round(r*1e5)+','+Math.round(y*1e5);
      if(!memo.has(id)){
        const x=s-H.spots.stone[0],v=r-H.spots.stone[1];
        const q=x*4.79+v*2.157,n=y*4.26;
        const d=noise(q,n)*.018+noise(q*5,n*5)*.008+noise(q*13,n*13)*.0021;
        const light=.936+noise(.86*q,n)*.082+noise(q*13,n*9)*.154+noise(4.13*q,4.22*n)*.062;
        memo.set(id,[[s+d*.328,r-d*.838,y+d*.21],light])
      }
      return pt.mineral=memo.get(id)
    }
    const mid=(p,q)=>p.map((x,i)=>(x+q[i])*.5);
    function patch([a,b,c],tone,n=4){
      if(n>0){
        const x=mid(a,b),y=mid(a,c),z=mid(b,c);
        patch([a,x,y],tone,n-1);patch([x,z,y],tone,n-1);
        patch([x,b,z],tone,n-1);patch([y,z,c],tone,n-1);return
      }
      const [[p,u],[q,v],[r,w]]=[mineral(a),mineral(b),mineral(c)];
      const t=new T.Color(tone).multiplyScalar((u+v+w)/3);
      relief.face([p,q,r],t,[p,q,r].map(([s,r,h])=>[(s*.701-r*.915)/1.25,h*.808]))
    }
    let back=[];
    // Continuous bands with a smaller shoulder on the left.
    const rings=[[-.596,.782],[-.334,.974],[.272,1],[.512,.908],[.621,.814]];
    for(const [d,scale]of rings){
      const strip=outline.map(([x,y])=>f.pt((x-.068)*scale+.068+rand()*.051,d+(rand()-.5)*.094,
            .342+(y-.342)*(1-(1-scale)*.41)+rand()*.047));
      if(back.length)for(let i=0;i<strip.length;i++){
        const j=(i+1)%strip.length;
        patch([back[i],back[j],strip[i]],choice(colors));
        patch([strip[i],back[j],strip[j]],choice(colors))
      }
      back=strip
    }
    const center=f.pt(.013,.658,1.848),brown=0xb68c66;
    for(let i=0;i<back.length;i++){
      const j=(i+1)%back.length;
      patch([back[i],back[j],center],choice([0xc89b6d,0xc39870,0xbd936b]),5)
    }
    f.hole(outline.map(([x,y])=>[x*.803+.031,.35+(y-.35)*.898]),-.594,.856,0x927453);
    const speckle=painted('12 • weathered feldspar',()=>{
      const grain=paper(512),fn=studyRandom(12137);
      grain.fillStyle='#f3eee6';grain.fillRect(0,0,512,512);
      for(let j=0;j<129043;j++){
        const size=.3+fn()**5*3.1;
        grain.fillStyle=['#ffffff83','#67503c60','#9d7b5554','#533b204b','#c2b29a4d','#ffffffa0'][Math.floor(fn()*6)];
        grain.fillRect(fn()*512,fn()*512,size*.723,size)
      }
      return grain
    });
    const m=k.material('12 • warm granite',speckle,{vertexColors:true,roughness:.963});
    mesh('楷书题字石 · 粗面花岗岩',relief.geometry(),m,true);
    for(const [i,ch]of Array.from('業精於勤').entries()){
      const y=2.407-i*.532,w=.479+Math.sin(i*2.214)*.048;
      raised(f,ch,.108-i*.049,.671,y,w+.143,.611,'#34392d')
    }
  }
  ball.dispose()
}
