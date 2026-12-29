/* North pitches. The boundary net, touchline, goal and passable gate are
   independent. The images used for checking the building never enter the game. */
function northPitches(k){
  const {T,H,sector,name,sheet,mesh,material,facets,poly,frames,side,pipe,stretch}=k;
  sector(name('North ground'));
  const floor=.099,white=0xf8f5da,post=0xecefe3,iron=0x344c44,silver=0x87918d;
  const grass=painted('North · artificial turf',()=>{
    const c=paper(768),rng=studyRandom(74635);
    c.fillStyle='#4a7834';c.fillRect(0,0,768,768);
    const colors=['#416e32','#477338','#5c8b41','#628e44','#6f963f','#779855',
       '#2d5b34','#2f622b','#527e39','#326137','#234a2c','#559043'];
    for(let i=0;i<168341;i++){
      const x=rng()*768,y=rng()*768;
      c.fillStyle=colors[Math.floor(colors.length*rng())];
      c.fillRect(x,y,.84+rng()*2.46,1.7+rng()*3.426)
    }
    return c
  });
  const fieldMat=material('North grounds · grass',grass,{roughness:.964});
  fieldMat.map.anisotropy=8;
  const lines=facets(),shade=facets(),fence=facets();
  const net=painted('North · knitted net',()=>{
    const c=paper(512);
    c.clearRect(0,0,512,512);
    for(let i=0;i<=8;i++){
      c.fillStyle='#324d47';
      c.fillRect(i*64-2,0,4,512);
      c.fillRect(0,i*64-2,512,4);
      for(let j=0;j<8;j++)c.fillRect(i*64-3,j*64-3,6,6)
    }
    return c
  });
  function ground({ground,key,length:L,width:W,players,goal:[gw,gh]}){
    const f=frames[key+'Field'],x=L*.5,z=W*.5,big=players===7;
    const geo=poly(ground,0,null,floor),p=geo.attributes.position,uv=geo.attributes.uv;
    for(let i=0;i<p.count;i++){
      const s=-p.getZ(i),r=p.getX(i);
      uv.setXY(i,(s+.0262*r)/4.371,(r-.0262*s)/4.371)
    }
    mesh(name(key+' / turf'),geo,fieldMat,false);
    const thick=big?.109:.086,y=floor+.007;
    function line(x0,z0,x1,z1,w=thick,height=y,c=white){
      const a=x1-x0,b=z1-z0,l=Math.hypot(a,b);
      const d=b*w*.5/l,r=a*w*.5/l;
      lines.face([f.pt(x0+d,z0-r,height),f.pt(x1+d,z1-r,height),f.pt(x1-d,z1+r,height),
                  f.pt(x0-d,z0+r,height)],c)
    }
    function arc(u,d,r,t=0,e=2*Math.PI,w=thick){
      const n=Math.max(9,Math.ceil((e-t)*Math.max(1.832,r)*3.617));
      const pt=(i,r)=>f.pt(u+r*Math.cos(t+(e-t)*i/n),d+r*Math.sin(t+(e-t)*i/n),y+.001);
      for(let j=0;j<n;j++){
        lines.face([pt(j,r-w/2),pt(j+1,r-w/2),pt(j+1,r+w/2),pt(j,r+w/2)],white)
      }
    }
    line(0,-z,0,z);arc(0,0,big?3.78:3.026);f.post(0,0,y-.002,.006,.132,white);
    for(const sign of [-1,1]){
      line(-x,sign*z,x,sign*z);line(sign*x,-z,sign*x,z);
      for(let d of [-1,1]){
        const first=sign<0?(d<0?0:1.5*Math.PI):d<0?.5*Math.PI:Math.PI;
        arc(sign*x,sign*z,big?.978:.542,first,first+Math.PI/2)
      }
      const spot=big?8.631:5.876;
      f.post(sign*(x-spot),0,y-.002,.005,.124,white);
      if(big){
        for(const [a,r]of [[8.099,9.986],[3.293,5.153]]){
          for(const d of [-1,1])line(sign*x,d*r,sign*(x-a),d*r);
          line(sign*(x-a),r,sign*(x-a),-r)
        }
        const start=sign>0?.513*Math.PI:-.487*Math.PI;
        arc(sign*(x-8.014),0,3.011,start,start+.975*Math.PI)
      }else{
        for(const d of [-1,1]){
          const start=sign===1?(d>0?.5*Math.PI:Math.PI):(d>0?0:1.5*Math.PI);
          arc(sign*x,d*gw/2,5.61,start,start+Math.PI/2)
        }
        line(sign*(x-5.61),-gw*.5,sign*(x-5.61),gw*.5)
      }
      // The cords are thin strips with a sag in section, open to the field.
      const pt=(d,h,r)=>f.pt(sign*(x+r),d,floor+h);
      for(const d of [-gw/2,gw/2]){
        pipe(pt(d,.035,0),pt(d,gh,0),.058,post);
        pipe(pt(d,.061,0),pt(d,.061,1.338),.042,post);
        pipe(pt(d,gh,0),pt(d,gh,.692),.032,post);
        pipe(pt(d,.05,1.338),pt(d,gh,.692),.042,post);
        pipe(pt(d,.066,.235),pt(d,.45,1.206),.017,post);
        for(let j=0;j<12;j++){
          const r=(j+1)/13;
          stretch(pt(d,.058,1.32*r),pt(d,gh,.692*r),.01,.012,0xb3c3ba)
        }
        for(let j=0;j<16;j++){
          const u=(j+1)/17;
          stretch(pt(d,gh*u,0),pt(d,gh*u,1.348-.668*u),.013,.012,0xc8d3c9)
        }
      }
      for(const [v,r,t]of [[.056,1.34,.043],[gh,0,.064],[gh,.689,.035]])
        pipe(pt(-gw/2,v,r),pt(gw/2,v,r),t,post);
      for(let i=0;i<=Math.round(gw/.147);i++){
        const d=gw*(i/Math.round(gw/.147)-.5),bow=.236*(1-(d*2/gw)**2);
        const a=pt(d,.047,1.31),b=pt(d,gh*.46,1.032+bow),c=pt(d,gh,.691),top=pt(d,gh,0);
        for(const [p0,p1]of [[a,b],[b,c],[c,top]])stretch(p0,p1,.014,.014,0xc6d0c3)
      }
      for(let j=1;j<16;j++){
        const u=j/16,t=gh*u;
        const pos=d=>pt(d,t,1.347-.657*u+.236*(1-(d*2/gw)**2)*(1-Math.abs((u-.478)*1.91)));
        for(let i=0;i<6;i++)stretch(pos(gw*(i/6-.5)),pos(gw*((i+1)/6-.5)),.012,.013,0xc8d4ca)
      }
    }
  }
  for(const field of H.fields)ground(field);
  mesh(name('Paint / 7 + 5 + 5'),lines.geometry(),
       new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.876}),false);
  sector(name('Posts / wire / lighting'));
  for(const [a,b,h]of H.nets){
    const f=side(a,b),L=f.length,n=Math.max(1,Math.round(L/4.19));
    for(let i=0;i<=n;i++){
      const u=L*(i/n-.5);
      f.post(u,0,.056,h,.054,iron);
      f.post(u,0,.058,.226,.096,0x59645d);
      f.post(u,0,h-.062,.183,.077,0x54716a);
      if(!i||i===n){
        f.span(u,.161,u+(i?-1:1)*1.354,1.61,.013,.039,.051,iron)
      }
    }
    for(const [z,w]of [[.164,.054],[1.93,.032],[3.839,.027],[h-.047,.053]])
      f.B(0,0,z,L,.064,w,iron);
    const height=h-.209;
    fence.face([f.pt(-L*.5,.001,.161),f.pt(L*.5,.001,.161),f.pt(L*.5,.001,h-.048),
          f.pt(-L*.5,.001,h-.048)],0xffffff,
        [[0,0],[L/1.044,0],[L/1.044,height/1.044],[0,height/1.044]]);
    shade.face([f.pt(-L*.5,-.047,.106),f.pt(L*.5,-.047,.106),
        f.pt(L*.5,.047,.106),f.pt(-L*.5,.047,.106)],0x314534)
  }
  const m=material('North pitches · twine',net,{alphaTest:.316,roughness:.782});
  m.map.anisotropy=4;
  mesh(name('Knot netting'),fence.geometry(),m,false);
  mesh(name('Post contact'),shade.geometry(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false);
  for(const [x,y,h,d]of H.sportLights){
    const f=k.frame([x,y],[-.999657,-.02619]);
    f.post(0,0,.064,h,.082,silver);f.post(0,0,.059,.517,.179,0x5f6660);
    for(let i=0;i<2;i++){
      const z=h-.991+i*.794;
      f.B(0,0,z,1.593,.096,.084,0x60635f);
      for(let s of [-1,1]){
        f.B(.648*s,d*.139,z+.021,.056,.342,.076,silver);
        const g=side(f.pt(.647*s,0),f.pt(.647*s,d*.611));
        g.span(-.073,z+.029,.309,z-.094,.06,.195,.499,0x595e5a);
        g.span(-.052,z-.074,.258,z-.171,.06,.04,.421,0xfff5d8)
      }
    }
  }
}
