/* Wisteria gallery, east lane furnishings, court lighting, bikes and
   understorey. All colour and contact textures are drawn locally. */
function buildVineGarden(k){
  const {T,H,box,rod,push,pipe,stretch,sector,mesh,material,poly,slab,side,frame,
    glass,rim,flat,skin,signPlate,caption,panel,facets,soft,round,rand,choice}=k;
  const grey=0xa8a296,ash=0xc5bcae,iron=0x374b45,pearl=0xece4d2,yellow=0xe6ab3c;
  const line=(x,y,u,v,w,c)=>zebra.stripe((x+u)/2,(y+v)/2,.033,Math.hypot(x-u,y-v),w,c,-Math.atan2(v-y,u-x));
  sector('10 / roads and plots');
  const pavers=slab(H.paving,.046,'paving',4.354,0xf3e2ca);
  const street=poly(H.asphalt,0,null,.032),grass=poly(H.green,0,null,.074);
  function surface(name,g,repeat,colors){
    const uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/repeat,uv.getY(i)/repeat);
    const mat=material('10 • '+name,painted('10 • '+name,()=>{
      const c=paper(512),r=studyRandom(25369);
      c.fillStyle=colors[0];c.fillRect(0,0,512,512);
      for(let i=0;i<39963;i++){
        c.fillStyle=colors[1+Math.floor(r()*(colors.length-1))];
        const size=1+r()*(g===street?1.2:2.4);
        c.fillRect(r()*512,r()*512,size,g===street?size:size*1.7)
      }
      return c
    }));
    return mesh('10 / '+name,g,mat,false)
  }
  const road=surface('asphalt',street,4.173,['#777779','#696868','#666363','#827c76','#827e7b','#706e6a','#8f8f87']);
  const lawn=surface('lawn',grass,6.2,['#798445','#60703b','#92944f','#95803e','#6b793f','#758844','#937f3e','#849047']);
  // Soft ambient occlusion under parked cycles, benches, trunks and plinths.
  const t=paper(1536,2048),m=2048/344;
  t.fillStyle='#fff';t.fillRect(0,0,1536,2048);
  t.setTransform(m,0,0,m,68*m,120*m);
  t.lineCap='round';t.lineJoin='round';
  function shade(pts,w,a){
    t.strokeStyle='rgba(38,26,15,'+a+')';t.lineWidth=w;
    t.beginPath();for(const [x,r]of pts)t.lineTo(x,r);t.stroke()
  }
  function drop(x,y,w,d,a=.38){
    const v=w>d?w*.371:0,u=w>d?0:d*.37;
    const line=[[x-v,y-u],[x+v,y+u]];
    shade(line,Math.min(w,d)*1.651,a*.5);shade(line,Math.min(w,d),a)
  }
  for(const b of H.houses)for(const [w,a] of [[7.37,.08],[3.88,.155],[1.33,.297],[.41,.478]])shade(b.coords[0],w,a);
  for(const [x,r] of H.trees){drop(x,r,1.56,1.567,.33);drop(x,r,.744,.746,.52)}
  for(const [x,y,n,l]of H.racks){
    const a=l?0:.342*n,b=l?.342*n:0;
    for(const [w,o]of [[2.81,.192],[1.63,.321]])shade([[x-a,y-b],[x+a,y+b]],w,o);
    for(let j=0;j<n;j++)if(j%3===0){
      const u=(j-(n-1)/2)*.704;
      for(const q of [-1,1])box(x+(l?q*.954:u),y+(l?u:q*.954),.048,l?.051:1.267,l?1.267:.051,.006,0xeae2bd)
    }
  }
  for(const [s,r,b] of k.data.district.sceneryCars.slice(H.carsAt,k.data.youyi.carStart)){
    const x=Math.cos(b)*1.364,y=Math.sin(b)*1.364;
    for(const [w,a]of [[2.81,.249],[1.832,.391]])shade([[s-x,r-y],[s+x,r+y]],w,a);
    for(const q of [-1,1])box(s-q*Math.sin(b)*1.211,r+q*Math.cos(b)*1.211,.048,4.989,.075,.008,pearl,-b)
  }
  for(const [s,r] of H.seats)drop(s,r,2.059,.772);
  for(const [name,s,r,w,d] of H.details)drop(s,r,Math.max(.56,w),Math.max(.54,d));
  for(const [s,r] of H.lamps)drop(s,r,.552,.562);
  for(const [s,r,radius] of H.balls){
    drop(s,r,radius*2.08,radius*2.12,.47);
    rod(s,r,.042,.083,radius*.87,0xaaa391);
    push(soft,choice([0xccc9bb,0xc4c0b0,0xc2bcae]),[r,radius+.04,-s],[radius,radius*.957,radius])
  }
  for(const row of H.curb){
    shade(row,1.464,.162);shade(row,.454,.244);
    for(let i=1;i<row.length;i++){
      const g=side(row[i-1],row[i]),L=g.length;
      if(L<.029)continue;
      const [s,r]=g.pt(0,0);
      const n=Math.ceil(L/1.27),garden=s<7&&r>58;
      for(let j=0;j<n;j++){
        const u=L*((j+.5)/n-.5);
        g.B(u,0,.017,L/n-(n===1?-.017:.009),garden?.13:.161,garden?.107:.166,
          garden?choice([0xb9a58a,0xb39d81,0xb6a084]):choice([0xaba498,0xb7b0a4,0xb3aba1]))
      }
    }
  }
  const ao=new T.CanvasTexture(t.canvas);ao.channel=1;
  for(const obj of [lawn,road,pavers]){
    const g=obj.geometry,p=g.attributes.position,uv=[];
    for(let j=0;j<p.count;j++)uv.push((68-p.getZ(j))*m/1536,1-(120+p.getX(j))*m/2048);
    g.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));g.setAttribute('uv2',g.attributes.uv1);
    obj.material=obj.material.clone();obj.material.aoMap=ao;obj.material.aoMapIntensity=.922
  }
  sector('10 / crossings and road edge');
  const zebra=roadInk16(T,'10 / eastern crossings',mesh);
  for(const [s,r,w,d,swap]of H.crossings){
    const n=Math.floor(d/.781);
    for(let j=0;j<n;j++){
      const u=(j-(n-1)/2)*.778;
      zebra.stripe(s+(swap?u:0),r+(swap?0:u),.03304,swap?.404:w,swap?w:.404,0xe7dfc9)
    }
  }
  for(const [s,r]of [[14.34,56.31],[14.3,88.21],[26.58,117.1],[79.66,119.39],[117.52,171.32],[113.65,194.03],
    [13.75,147.04],[12.92,189.75],[100.8,-67.51],[99.12,-98.92],[130.3,-44.116],[116.21,-106.449],[159.8,-43.117]]){
    rod(s,r,.044,.019,.351,0x59534d);rod(s,r,.061,.009,.301,0x757066);
    for(let j=-3;j<=3;j++)box(s+.067*j,r,.071,.022,.544-.051*Math.abs(j),.005,0x544e46,.063)
  }
  // Yellow edge returns and the hatched area at the intersection.
  for(const [s,r,x,z]of [[80,-45.44,94.92,-45.58],[95.01,-45.61,98.41,-47.12],
      [103.2,-47.31,105.96,-45.98],[105.96,-45.98,120.69,-46.372],
      [144.31,-45.03,166.17,-45.34],[166.24,-45.383,167.62,-46.477],
      [13.236,44.59,13.571,47.735],[13.926,51.068,15.47,65.52]]){
    line(s,r,x,z,.118,yellow)
  }
  for(const [x,y,len]of [[132.27,-45.494,11.48],[106.068,-45.892,6.184]]){
    const q=1.488;
    for(const v of [0,1])line(x,y-v*q,x+len,y-v*q-len*.014,.097,yellow);
    for(const v of [0,len])line(x+v,y-.014*v,x+v,y-.014*v-q,.097,yellow);
    for(let j=0;j<len-1.47;j+=1.399)line(x+j,y-j*.014,x+j+q,y-(j+q)*.014-q,.081,yellow)
  }

  zebra.add();
  function gallery(p){
    sector('10 / vine gallery / granite and timber');
    const {center:[x,y],pitch,spans:n,half:w,head:z}=p,L=n*pitch,i0=x-L/2,lo=i0-.611,hi=x+L/2+.611;
    const dark=0x503426,grain=[0x624633,0x714936,0x6c4837,0x573828],timber=()=>choice(grain),g=facets();
    const stone=[0xc9bfb0,0xb9b3a8,0xcac4b8,0xb7b3a8,0xbfb9ac];
    for(let j=0;j<=n;j++){
      const s=i0+j*pitch;
      for(const q of [-1,1]){
        const r=y+q*w;
        drop(s,r,.748,.763,.57);
        box(s,r,.029,.415,.43,.16,0x91897b);
        box(s,r,.184,.377,.385,.46,grey);
        box(s,r,.632,.326,.332,z-.847,choice(stone));
        for(const l of [-1,1]){
          box(s+.153*l,r,.656,.03,.349,z-.886,0xb9b4a7);
          box(s,r+l*.16,.691,.334,.031,z-.986,choice(stone))
        }
        box(s,r,z-.337,.414,.418,.178,0xaea696);
        box(s,r,z-.181,.486,.434,.223,dark);
        box(s,r,z-.092,.79,.449,.153,timber());
        for(const sign of [-1,1]){
          box(s+sign*.169,r,z-.481,.089,.436,.547,0x674939);
          box(s,r+sign*.272,z-.377,.393,.112,.615,timber());
          box(s,r+sign*.286,z-.197,.426,.119,.085,0x423120);
          box(s,r+sign*.284,z-.334,.087,.143,.072,0x806448)
        }
        for(const height of [.711,1.056,2.3])box(s,r,height,.332,.331,.017,0xada594)
      }
      box(s,y,z+.011,.229,2*w+1.159,.241,timber());
      box(s,y,z+.249,.247,2*w+.982,.073,0x937259);
      for(const q of [-1,1])box(s,y+q*(w+.605),z+.061,.248,.061,.182,0x694832)
    }
    for(const q of [-1,1]){
      box(x,y+q*w,z+.09,L+1.27,.267,.27,0x4e3326);
      for(const r of [w-.351,w+.36])box(x,y+q*r,z+.277,L+1.195,.153,.167,timber());
      for(const r of [.334,1.038,2.067])box(x,y+q*r,z+.337,L+1.05,.072,.096,0x624637)
    }
    for(let u=lo;u<hi;u+=.359){
      box(u,y,z+.428,.098,2*w+1.307,.123,timber());
      for(const q of [-1,1])box(u,y+q*(w+.666),z+.455,.088,.101,.126,0x826049)
    }
    for(const [s,r,angle,kind]of H.seats){
      if(kind!=='vine')continue;
      const sg=Math.sign(angle),d=sg>0?0x75533c:0x6b4734;
      for(let j=0;j<5;j++)box(s,r+(j-2)*.103,.458,2.654,.097,.057,j%2?d:timber());
      for(const q of [-1,1]){
        const u=s+q*.919;
        box(u,r,.047,.128,.391,.419,dark);
        box(u,r,.354,.183,.496,.103,timber());
        box(u,r-.222*sg,.173,.104,.094,.866,dark)
      }
      box(s,r+.009,.233,2.348,.072,.112,dark);
      for(let j=0;j<3;j++){
        box(s,r-sg*(.187+j*.014),.664+j*.13,2.662,.061,.121,timber());
        for(const q of [-1,1])box(s+.917*q,r-sg*(.148+j*.014),.716+j*.13,.027,.011,.025,0x9f885e)
      }
    }
    // Each climbing stem curls round a post before it branches. Compound
    // leaves are folded along their veins. Autumn foliage, no spring flowers.
    sector('10 / vine gallery / climbing stems');
    const shades=[0x526727,0x738030,0x85913c,0x6e8935,0x445d21,0xa89a39,0xaaba45,0x6d852c];
    function twig(x,r,height,len,a,sag){
      const dx=Math.cos(a),dr=Math.sin(a),tone=choice(shades);
      const at=t=>[x+dx*len*t,r+dr*len*t,height-sag*t*t];
      const [s,v,y]=at(.54);
      g.face([at(0),[s+.009*dr,v-.009*dx,y],at(1),[s-.008*dr,v+.008*dx,y]],0x664523);
      for(let j=1;j<=4;j++)for(const q of [-1,1]){
        const a=at(j*.213),w=.049+rand()*.05,dl=.152+rand()*.104;
        const X=dx*.58+dr*q*.793,R=dr*.58-dx*q*.793;
        const b=[a[0]+X*dl,a[1]+R*dl,a[2]-.062-rand()*.126];
        const c=[(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5-.023];
        for(const l of [-1,1]){
          const v=[c[0]+l*R*w,c[1]-l*X*w,c[2]+.039];
          g.face([a,v,b,c],l===1?tone:choice(shades),null,l>0)
        }
      }
    }
    for(const q of [-1,1]){
      for(const j of [0,2,3,5,6]){
        const s=i0+pitch*j,r=y+q*w,phi=.3*j+.48*q;
        for(let i=0;i<2;i++){
          let a=[s+.183*q,r-.192*q,.06];
          for(let l=1;l<=22;l++){
            const h=l*(z+.557)/22,angle=phi+i*1.44+l*.448;
            const b=[s+.318*Math.cos(angle),r+.308*Math.sin(angle),h];
            pipe(a,b,Math.max(.017,.076-i*.028-h*.013),i?0x564335:0x4e3823);a=b;
            if(l>11&&l<19&&rand()>.52)twig(b[0],b[1],Math.max(h,2.487),.39,angle,.19)
          }
          const out=[a[0]+(i?-1:1)*1.47,a[1]-q*.64,a[2]+.12];
          pipe(a,out,.052,0x59422d)
        }
      }
      for(let s=lo;s<hi;s+=.171+rand()*.199){
        const r=y+q*(w+.51),h=2.923+rand()*.654;
        twig(s,r,h,.799,q*Math.PI/2+rand()-.5,.21+rand()*.567);
        for(let j=0;j<4;j++)twig(s+rand()*.43,r+q*rand()*.39,h+rand()*.34,.466,rand()*6.28,.475+rand()*.228)
      }
    }
    for(let i=0;i<790;i++){
      const s=lo+rand()*(hi-lo),r=y+(rand()-.5)*5.489,h=z+.579+rand()*.392;
      if(Math.abs(r-y)<.471&&rand()<.471)continue;
      twig(s,r,h,.563+rand()*.353,rand()*6.283,.165+rand()*.227);
      if(i%4===0)push(round,choice(shades),[r,h-.015,-s],[.437,.18,.619])
    }
    mesh('10 / gallery / pinnate leaves',g.geometry(),new T.MeshStandardMaterial({
      vertexColors:true,side:T.DoubleSide,roughness:.86}),true);
    ao.needsUpdate=true
  }
  gallery(H.pergola);
  eastUnderstory(k,drop);

  sector('10 / lamps and signs');
  for(const [s,r] of H.lamps){
    const north=r>0,steel=north?0x384241:0x2e493e;
    rod(s,r,.038,.121,.187,0x83796c);
    rod(s,r,.138,.349,.132,steel);
    rod(s,r,.479,4.877,.073,steel);
    for(const y of [.5,.636,3.892,5.203])rod(s,r,y,.066,.089,0x867c66);
    const g=side([s-.1,r],[s+.1,r]);
    for(const q of [-1,1]){
      g.B(q*.257,0,4.717,.56,.093,.093,steel);
      pipe(g.pt(q*.053,0,4.319),g.pt(q*.501,0,4.744),.033,steel);
      const x=q*.498;
      g.B(x,0,4.759,.291,.241,.081,0x51534d);
      g.B(x,0,4.833,.242,.19,.651,0xe8dfc1);
      g.B(x,0,5.488,.348,.291,.091,steel);
      for(const a of [-1,1])for(const b of [-1,1])g.B(x+a*.121,b*.101,4.811,.023,.021,.714,steel);
      g.B(x,0,5.578,.267,.224,.067,steel);
      g.post(x,0,5.645,.071,.058,0x9d8058)
    }
  }
  function marker(g,style){
    const red=style==='p';
    g.B(0,0,.041,.843,.284,2.757,0xa09f98);
    g.B(0,0,.06,.874,.365,.116,0x757872);
    for(const q of [-1,1]){
      const c=paper(330,907);c.fillStyle=red?'#9c3028':'#2a5d5d';c.fillRect(0,0,330,907);
      c.fillStyle='#eae6d8';c.font='bold 234px Georgia';c.textAlign='center';
      campusType.onBoard(c,'P',164,268);
      c.strokeStyle='#ebdabe';c.lineWidth=6;c.strokeRect(40,44,250,274);
      c.font='bold 47px "Microsoft YaHei"';campusType.onBoard(c,red?'停车区':'自行车',165,425);
      c.font='bold 24px Georgia';campusType.onBoard(c,red?'PARKING':'BICYCLES',165,466);
      c.lineWidth=3;c.beginPath();
      if(!red)for(const x of [112,218]){
        c.moveTo(x+48,597);c.arc(x,597,48,0,Math.PI*2);c.stroke()
      }
      c.font='bold 74px Georgia';campusType.onBoard(c,'→',165,797);
      const f=q>0?g:side(g.q,g.p);
      panel(f,'停车指示',c,0,.152,.257,.686,2.421);
      f.B(0,.155,2.713,.847,.077,.052,0xa5a8a3)
    }
  }

  function vendor(g,w,d,red){
    const paint=red?0x992b24:0x852b24,lip=0xd8a75c,skirt=0xc55935;
    g.B(0,0,.474,w-.344,d-.117,1.455,paint);
    g.B(0,-d*.36,1.904,w-.245,.564,.718,0x743527);
    for(const q of [-1,1]){
      g.B(0,q*(d/2-.057),.52,w-.365,.088,.528,0xa43127);
      g.B(q*(w/2-.22),0,.566,.143,d-.166,2.079,paint);
      g.B(q*(w/2-.189),0,1.233,.101,d-.174,1.326,0x65251f);
      for(let i=0;i<8;i++)g.B(q*(w/2-.125),0,1.423+.082*i,.061,.832,.043,0xbbb5a6);
      for(const sign of [-1,1]){
        const u=q*w*.309,e=sign*d*.417;
        for(const [r,z,c]of [[.371,e,0x383637],[.244,e+sign*.127,grey],[.143,e+sign*.156,barrel]]){
          pipe(g.pt(u,z-.078,.394),g.pt(u,z+.077,.394),r,c)
        }
      }
    }
    const a=d*.5;
    g.B(0,a-.401,1.186,w-.55,.621,1.254,0x4b4236);
    g.B(0,a-.074,1.076,w-.377,.263,.113,lip);
    for(const q of [-1,1])g.B(q*(w/2-.31),a-.047,1.118,.082,.086,1.529,0xe5d6bd);
    g.B(0,a-.041,1.189,w-.532,.073,.224,0xdad0b2);
    for(let i=0;i<8;i++){
      const u=(i-3.5)*(w-.844)/8;
      g.B(u,a-.056,1.494+rand()*.05,.283,.119,.372,choice([0xdbad5e,0xdfca7f,0x9d3f2d,0xd7be91,0x91a74c]));
      flat(g,u,a+.027,1.64,.228,.078,0xf8eac8)
    }
    g.B(0,a-.137,2.166,w-.608,.183,.327,0xc77633);
    g.B(0,0,2.533,w-.082,d,.168,0x932d25);
    g.B(0,-.06,2.697,w-.329,d*.771,.334,0x48382a);
    g.B(0,a,2.433,w,.227,.303,paint);
    for(let i=0;i<17;i++)g.B((i-8)*w/17,a+.113,2.327,w/17-.016,.119,.109,i%2?skirt:paint);
    caption(g,red?'人大美食':'校园餐车',0,a+.161,2.465,2.778,.268,'#ffe9ba','"KaiTi",serif');
    caption(g,red?'人大味道':'校园餐车',0,a+.017,.629,1.921,.392,'#f6d398','"KaiTi",serif')
  }
  const barrel=0x787d7c;
  function lockers(f,w,d,green){
    const v=d/2,n=Math.floor((w-.11)/.446),m=(w-.065)/n;
    f.B(0,0,.065,w,d,1.982,0x726f68);
    f.B(0,.039,2.047,w+.061,d+.166,.126,0x676c67);
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*m,terminal=i%10===4;
      for(let j=0;j<6;j++){
        const h=.237+j*.269,col=green?choice([0xabbeaa,0xccd3c4,0x9eb3a6]):choice([0xeaa937,0xd49a31,0xe3a33c,0xe2b453]);
        const screen=terminal&&j>1&&j<5;
        if(screen){
          f.B(x,v+.014,h,m-.015,.048,.273,0x394748);
          if(j===3)flat(f,x,v+.065,h+.092,m-.099,.243,0xadc9cb)
        }else{
          f.B(x,v+.019,h,m-.013,.056,.254,col);
          flat(f,x-m*.337,v+.052,h+.125,.063,.041,0x5a5e55)
        }
      }
    }
    f.B(0,v+.036,1.861,w-.041,.019,.155,green?teal:0xf4d085);
    for(let b=0;b<w-1.4;b+=3.677)
      caption(f,green?'快递自提柜':'外卖取餐柜',b+1.2-w*.5,v+.077,1.866,1.182,.14,green?'#faf3d3':'#503620')
  }
  const teal=0x31594d;
  function pavilion(f,w,d,counter){
    const v=d/2,y=2.87;
    f.B(0,0,.038,w,d,.082,0xabaa9f);
    for(const q of [-1,1]){
      for(const a of [-1,1])f.B(q*(w*.5-.133),a*(d*.5-.127),.099,.088,.097,y-.161,barrel);
      f.B(q*(w*.5-.111),0,.131,.087,d-.057,2.43,0x708683)
    }
    f.B(0,-v+.085,.04,w-.124,.17,2.606,0x556863);
    f.B(0,0,2.537,w,d,.204,0x878f86);
    for(let j=0;j<16;j++)f.B(w*(j/16-.47),0,2.733,w*.054,d-.033,.074,0xadb9b1);
    if(counter){
      const cols=Math.floor(w/2.47);
      for(let j=0;j<cols;j++){
        const u=(j+.5-cols/2)*(w-.4)/cols,pitch=(w-.4)/cols;
        f.B(u,.014,.112,pitch-.043,d-.114,.899,teal);
        f.B(u,.025,.982,pitch-.034,d,.088,0xbebdb2);
        glass(f,u,v-.166,1.141,pitch-.12,1.178,3,1,{mirror:.159,c:0x44504a,heavy:true});
        f.B(u,v-.019,.147,pitch-.059,.067,.789,choice([0x607963,0x7b8e7a,0x9b5945]));
        f.B(u,v-.011,1.014,pitch-.046,.146,.058,0xbfc9bd)
      }
      f.B(0,v-.039,2.351,w,.176,.404,0x863028);
      caption(f,'紫藤园 · 生活服务',0,v+.077,2.403,3.14,.296)
    }else{
      f.B(0,-.669,.1,w-.719,.762,.912,0x9b8c6e);
      for(let i=0;i<14;i++)f.B((i-6.5)*(w-.914)/14,-.599,1.022,.364,.394,.221,choice([0xc7b188,0xb19260,0xbb9b72]))
    }
  }
  function board(f,w){
    for(const q of [-1,1])f.post(q*(w/2-.11),0,.024,2.493,.048,barrel);
    f.B(0,0,.673,w-.132,.153,1.736,0x415d4f);
    f.B(0,0,2.398,w+.099,.536,.124,0x4e6157);
    const c=paper(1194,415);c.fillStyle='#355949';c.fillRect(0,0,1194,415);
    c.font='bold 46px "Microsoft YaHei"';c.textAlign='center';c.fillStyle='#f9efd6';campusType.onBoard(c,'公 告 栏',597,58);
    for(let j=0;j<7;j++){
      const x=17+j*166;
      c.fillStyle=choice(['#eae3c8','#ede4d4','#e8e8d4']);c.fillRect(x,89,153,302);
      c.fillStyle=choice(['#954034','#386059','#905036']);c.fillRect(x+16,113,121,16);
      c.fillStyle='#99897a';
      for(let m=0;m<18;m++)c.fillRect(x+12,147+m*12,68+rand()*56,3.6)
    }
    panel(f,'楼前公告',c,0,.091,.706,w-.227,1.601)
  }
  sector('10 / service points');
  for(const [type,x,y,w,d,a] of H.details){
    const along=w>=d,q=along&&y>175?-1:1;
    const f=along?side([x-q*w/2,y],[x+q*w/2,y]):side([x,y-d/2],[x,y+d/2]);
    const L=Math.max(w,d),D=Math.min(w,d);
    switch(type){
      case 'p':case 'cycle': marker(f,type);break;
      case 'cart': case 'cart2':vendor(f,L,D,type==='cart');break;
      case 'locker':case 'express':case 'parcel':lockers(f,L,D,type!=='locker');break;
      case 'snacks':case 'shelter':pavilion(type==='shelter'?side(f.q,f.p):f,L,D,type==='snacks');break;
      case 'notice':case 'news':board(x>100?side(f.q,f.p):f,L);break;
      case 'post':
        rod(x,y,.023,.819,.057,0x863729);
        for(const z of [.25,.52,.761])rod(x,y,z,.047,.061,0xeac161);
        rod(x,y,.848,.038,.056,0xb7afa1);break;
      case 'unit':
        for(let i=-1;i<=1;i++){
          const g=x>150?side(f.q,f.p):f;
          g.B(i*.867,0,.066,.85,.767,1.623,0xb3b2a8);
          for(let j=0;j<2;j++)k.condenser(g,i*.868,.014,.189+j*.761)
        }break;
      case 'bins':
        for(let i=0;i<5;i++){
          const x=(i-2)*.786,c=[0x427762,0x47678a,0x6f6d62,0x814332,0x6c6b65][i];
          f.B(x,0,.16,.689,.916,.947,c);f.B(x,0,1.09,.728,.963,.073,c);
          f.B(x,-.471,.491,.181,.026,.216,0xd2cfc3);
          for(const q of [-1,1])f.B(x+q*.276,.237,.044,.091,.189,.174,iron)
        }
        for(const q of [-1,1])f.B(q*(L/2-.09),.771,.079,.079,.081,2.19,grey);
        f.B(0,.106,2.282,L,D-.119,.125,0x646b64);break
    }
  }
}

function eastUnderstory(k,drop){
  const {T,H,facets,sector,push,round,box,mesh,rand:r,choice:pick,rod,pipe,side}=k;
  const grass=facets(),hedge=facets(),petal=facets(),dry=facets();
  const tone=[0x4c6b2b,0x576433,0x536527,0x737d25,0x8a8838,0x657230,0x495b28];
  const yellow=[0xebbc35,0xa76426,0xbf9737,0xd3a134,0xb27326,0xd8b74b,0xa97524],tau=2*Math.PI;
  const flower=[0xbe3342,0xd04c42,0xb53131,0xd65850,0xc7412b,0xbe4449];
  function spear(x,y,h,L){
    const a=r()*tau,v=Math.cos(a),w=Math.sin(a),s=.013+r()*.031;
    grass.face([[x+s*w,y-s*v,h],[x-s*w,y+s*v,h],[x+L*.461*v,y+L*.461*w,h+L]],pick(tone))
  }
  function fallen(x,y,z,n,radius){
    for(let i=0;i<n;i++){
      const a=r()*tau,b=r()*tau,s=x+Math.cos(a)*r()*radius,t=y+Math.sin(a)*r()*radius,
        d=.037+r()*.052,h=z+r()*.007,dx=d*Math.cos(b),dy=d*Math.sin(b);
      dry.face([[s-dx,t-dy,h],[s-.652*dy,t+.652*dx,h+.011],[s+dx,t+dy,h+.013],[s+.517*dy,t-.517*dx,h]],pick(yellow))
    }
  }
  function shrub(x,y,w,d,h,red=false,dense=false){
    const c=pick(tone);
    push(round,c,[y,.122+h*.387,-x],[d,h*.628,w],r()*.49);
    if(w>.48)drop(x,y,1.18*w,d*1.46,.319);
    const n=dense?68:27;
    for(let j=0;j<n;j++){
      const a=2.4*j,J=r()**.5,dx=Math.cos(a)*J,dy=Math.sin(a)*J;
      const X=x+w*dx,Y=y+d*dy,Z=.098+h*(.941-.324*J*J+r()*.12),u=.064+.068*r();
      hedge.face([[X-u*.612,Y,Z-.107],[X+u*.453,Y-u*.476,Z-.099],
                  [X+u*dx,Y+dy*u,Z+.058],[X-u*.54,Y+u*.571,Z-.05]],pick(tone));
      if(red&&j%9===2){
        const tint=pick(flower);
        k.beds16?.rose(Y,Z+.131,-X,.069,tint);
        for(let l=0;l<6;l++){
          const phi=tau*l/6,wx=.069*Math.cos(phi),wy=.069*Math.sin(phi);
          petal.face([[X,Y,Z+.079],[X+wx*.711-wy*.541,Y+wy*.711+wx*.541,Z+.136],
              [X+wx,Y+wy,Z+.145+r()*.032],[X+wx*.711+wy*.541,Y+wy*.711-wx*.541,Z+.116]],tint)
        }
        petal.face([[X-.03,Y,Z+.124],[X,Y-.036,Z+.137],[X+.025,Y,Z+.127],[X,Y+.03,Z+.129]],0xf7b439)
      }
    }
  }
  sector('10 / roses and clipped hedges');
  for(const row of H.curb){
    for(let i=1;i<row.length;i++){
      const g=side(row[i-1],row[i]);
      const count=Math.ceil(g.length/.211);
      for(let j=0;j<count;j++){
        const u=(j+r())/count-.5;
        for(const q of [-1,1]){
          const [x,y]=g.pt(g.length*u,q*(.195+r()*.277));
          if(inPatch(H.green,x,y)){
            for(let b=0;b<4;b++)spear(x+r()*.14,y+r()*.11,.076,.114+r()*.227);
            if(g.length>4.4&&j%4===1&&y>58&&y<167&&x<115){
              shrub(x,y,.312,.29,.294+r()*.327,x<0||y<66||r()<.067)
            }
            if(j%3===1)fallen(x,y,.078,5,.396)
          }else if(j%2===0&&inPatch(H.paving,x,y))fallen(x,y,.051,5,.391)
        }
      }
    }
  }
  for(const [x0,y0,x1,y1]of H.hedges)for(let y=y0+.32;y<y1-.1;y+=.338)
    shrub((x0+x1)/2,y,.293,.343,.638+r()*.066,false,true);
  // Low red roses fitted only inside the two long planting strips.
  for(let x=22.4;x<112.2;x+=.461)for(const y of [47.868,58.341]){
    if(inPatch(H.green,x,y)&&x%10<7.32)shrub(x,y,.453,.418,.499+r()*.213,true,true)
  }
  for(const [x,y,R,h,type]of H.trees){
    const inBed=inPatch(H.green,x,y);
    if(inBed){
      const low=x<8&&y<89;
      for(let j=0;j<41;j++){
        const a=r()*tau,u=x+Math.cos(a)*r()*2.7,v=y+Math.sin(a)*r()*2.7;
        if(!inPatch(H.green,u,v))continue;
        for(let t=0;t<4;t++)spear(u+r()*.13,v+r()*.13,.076,.104+r()*.247);
        if(j%15===1&&inPatch(H.green,u+.461,v+.471)&&inPatch(H.green,u-.461,v-.471))
          shrub(u,v,.47+r()*.27,.443+r()*.148,.353+r()*.537,low&&r()<.3)
      }
      fallen(x,y,.081,type==='pine'?9:32,1.84)
    }else if(inPatch(H.paving,x,y)){
      box(x,y,.045,1.207,1.207,.009,0x655845);
      for(const q of [-1,1]){
        box(x+q*.625,y,.049,.082,1.336,.062,0x999384);
        box(x,y+q*.625,.049,1.197,.083,.062,0xa09a8b)
      }
      for(let j=-7;j<=7;j++){
        const m=j*.078,len=Math.abs(m)<R+.105?.613-(R+.121):.613;
        for(const q of [-1,1])box(x+m,y+q*(.609-len/2),.053,.043,len,.01,0x565649)
      }
      fallen(x,y,.066,type==='ginkgo'?93:44,2.3)
    }
    // The lime bands along this walk are part of the trunks in avenue.js.
  }
  for(let i=0;i<64;i++){
    const x=-24.14+r()*19.72,y=73.87+r()*4.44;
    fallen(x,y,.057,5,.397)
  }
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94});
  for(const [name,g]of [['low branches',hedge],['borders',grass],['rose beds',petal],['dry leaves',dry]])
    mesh('10 / '+name,g.geometry(),mat,false,false,true)
}
