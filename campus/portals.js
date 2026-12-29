/* Phase 16. Door and canopy construction in metres, shared by the sport
   halls, the clinic and the arcade. Geometry is emitted through the same
   material batches as the surrounding elevations. */
'use strict';
function threshold16(k){
  const {T,pipe}=k;
  const trim=0xb3b4b0,dark=0x38444b,sill=0x8c8d87;
  function words(f,text,x,d,y,width,height,ink='#f9eed9',font='600 135px "Microsoft YaHei",sans-serif'){
    const c=paper(Math.min(3072,Math.ceil(163*width/height)),178);
    c.textAlign='center';c.textBaseline='middle';c.font=font;
    campusType.text(c,text,c.canvas.width/2,91,c.canvas.width*.98,ink);
    const m=new T.MeshBasicMaterial({map:paintMap(T,c),alphaTest:.36});
    return f.panel(text,x,d,y,width,height,m,false,true)
  }
  // A complete glazed vestibule including the transom, separate active
  // leaves, recessed sidelights, anti-collision band and pull handles.
  function doors(f,x,d,y,w,h,n=6,edge=trim,stripe=0xd4c4a8){
    const width=w/n,head=Math.min(h*.788,2.77),left=x-w/2,bar=.062;
    f.B(x,d-.102,y,w+.16,.187,h,0x1b262e);
    for(let i=0;i<n;i++){
      const u=left+(i+.5)*width,active=n<4||i>0&&i<n-1;
      const v=d+(active?.054:0);
      f.pane(u,v,y+.127,width-.069,head-.175,true,0,.285);
      f.pane(u,d+.02,y+head+.063,width-.071,h-head-.12,false,0,.309);
      f.B(u,v+.055,y+.033,width-.009,.082,.142,edge);
      f.B(u,v+.057,y+1.192,width-.066,.03,.069,stripe);
      f.B(u,v+.053,y+1.294,width-.069,.021,.015,0xdce1dc);
      if(active){
        const side=i%2?1:-1,a=u+side*(width*.5-.15);
        f.post(a,v+.208,y+.789,.993,.024,0xd9cdb9);
        for(const l of [.873,1.694])pipe(f.pt(a,v+.078,y+l),f.pt(a,v+.214,y+l),.019,sill);
        for(const l of [.326,head-.28])f.post(u-side*(width*.5-.035),v+.095,y+l,.116,.022,dark);
        for(const sign of [-1,1])f.B(u+sign*(width/2-.048),v+.036,y+.134,.032,.076,head-.132,edge)
      }
    }
    for(let i=0;i<=n;i++)f.B(left+i*width,d+.064,y,i===0||i===n?.122:bar,.132,h,edge);
    f.B(x,d+.17,y+.006,w+.258,.366,.029,0xb3aaa0);
    f.B(x,d+.092,y+head-.021,w+.077,.156,.122,edge);
    f.B(x,d+.064,y+h-.057,w+.115,.123,.144,edge);
    f.B(x,d+.137,y+head+.098,.32,.121,.071,0x323938)
  }
  function canopy(f,x,d0,d1,y,w,fascia=.37,metal=0x9ba1a0,soffit=0xc8c1af){
    const d=(d0+d1)/2,b=d1-d0;
    f.B(x,d,y,w,b,fascia,metal);
    f.B(x,d1-.024,y+.071,w+.03,.106,.039,dark);
    f.B(x,d,y+fascia,w+.124,b+.09,.078,0xcecdc7);
    f.B(x,d,y-.063,w-.23,b-.19,.067,soffit);
    for(const s of [-1,1])f.B(x+s*(w/2-.084),d,y-.072,.084,b-.11,.138,sill);
    const n=Math.max(Math.floor(w/.96),4);
    for(let i=1;i<n;i++)f.B(x+w*(i/n-.5),d,y-.067,.016,b-.24,.01,sill);
    for(let j=0;j<2;j++)for(let i=1;i<n;i+=2){
      const u=x+w*((i+.5)/n-.5),v=d0+b*(.29+j*.434);
      f.B(u,v,y-.095,.436,.194,.036,0x72736d);
      f.B(u,v,y-.107,.362,.143,.022,0xffefca)
    }
  }
  function notice(f,x,d,y,w,h,title,accent=0x597275){
    f.B(x,d,y,w,.115,h,accent);
    f.B(x,d+.068,y+.058,w-.106,.024,h-.373,0xe3e1d7);
    words(f,title,x,d+.086,y+h-.267,w-.182,.229);
    const notes={
      '科室索引':['内科　外科','口腔科　眼科','耳鼻喉科','中医科　针灸科','检验科　放射科','药房　收费室'],
      '门诊指南':['挂号与咨询','门诊候诊区','检查与检验','门诊药房','医疗费用结算','急诊　东侧入口'],
      '急诊入口':['急 诊','EMERGENCY','中国人民大学','校医院'],
      '场馆服务':['前台咨询','入馆检票','储物更衣','淋浴区','教学泳道','游泳区'],
      '入馆须知':['有序入场','请佩戴泳帽','入池前淋浴','请勿奔跑','爱护设施','文明游泳']
    };
    const lines=notes[title],space=(h-.482)/lines.length;
    const c=paper(882,Math.round(882*(h-.482)/(w-.15)));
    c.textAlign='left';c.textBaseline='middle';
    const pitch=c.canvas.height/lines.length;
    for(let i=0;i<lines.length;i++){
      const a=y+h-.383-space*(i+.5);
      if(i)f.B(x,d+.085,a+space*.5,w-.229,.009,.008,0xa4b7b1);
      f.B(x-w*.368,d+.087,a-.033,.068,.016,.068,accent);
      c.font='600 '+Math.min(100,Math.round(pitch*.513))+'px "Microsoft YaHei", sans-serif';
      campusType.text(c,lines[i],149,(i+.5)*pitch,706,'#344441')
    }
    f.panel(title+' · 导视',x,d+.093,y+.099,w-.15,h-.482,
      new T.MeshBasicMaterial({map:paintMap(T,c),alphaTest:.38}),false,true);
    for(const z of [-1,1])for(const v of [.111,h-.116])
      f.B(x+z*(.5*w-.032),d+.066,y+v,.027,.023,.027,0xc2c5c0)
  }
  function handrail(f,x,a,b,y1,y2,h=.905,metal=0x9c9b94){
    const n=Math.max(2,Math.round(Math.abs(b-a)/.92));
    for(let i=0;i<=n;i++)f.post(x,a+(b-a)*i/n,y1+(y2-y1)*i/n,h,.026,metal);
    for(const h0 of [h,h*.49])pipe(f.pt(x,a,y1+h0),f.pt(x,b,y2+h0),h===h0?.036:.022,metal)
  }
  return {doors,canopy,words,notice,handrail}
}

function clinic16(k){
  const {faces,skin,frame,panes,group,pipe}=k;
  const {words,canopy,doors,notice}=threshold16(k);
  const metal=0x495158,stone=0xcfc9bd,slate=0x787775,trim=0xb1b1aa;
  const col=0xd5cfc4,lip=0xdad8d0;
  const levels=[.08,4.34,7.86,11.38,14.90,18.42,21.94];
  // Seen from the floodlit courts: two blind ends, a deep stone grid
  // with uninterrupted ledges, the projecting name above the central bay.
  faces('clinic',(f,edge,ring,b)=>{
    const front=edge===0,east=edge===1,end=edge===1||edge===3;
    const {B,length:L}=f,H=b.height;
    group('16 / Clinic / '+['courts','emergency','south','west'][edge]);
    skin(f,0,.038,.018,L,H,'marble',0xe6e4df,5.19);
    B(0,.102,.021,L,.19,.522,slate);
    B(0,.196,H-.392,L+.348,.489,.484,stone);
    B(0,.217,H+.094,L+.542,.526,.094,lip);
    const n=end?5:14,span=L-(end?3.55:8.42),pitch=span/n;
    const left=-span/2,s=front?.545:.275;
    for(let j=0;j<=n;j++){
      const u=left+j*pitch;
      B(u,s/2+.099,.067,j===0||j===n?.764:.655,s+.173,H-.419,col);
      for(let i=1;i<6;i++)B(u,s+.192,levels[i]+.293,.648,.028,.022,trim)
    }
    for(let i=0;i<=6;i++){
      const base=levels[i];
      if(i>0){
        B(0,s+.094,base-.125,span+.774,.271,.241,lip);
        B(0,s-.031,base-.354,span+.574,.184,.234,slate)
      }
      if(i===6)break;
      for(let j=0;j<n;j++){
        const u=left+(j+.5)*pitch,w=pitch-.723;
        if(front&&i===0&&Math.abs(u)<7.45 || east&&i===0&&Math.abs(u)<5.04)continue;
        const y=base+(i?.621:.648),h=levels[i+1]-y-.444;
        B(u,.124,y-.107,w+.103,.167,h+.239,metal);
        for(const dir of [-1,1])B(u+dir*(w/2-.016),.234,y,.094,.182,h,metal);
        f.pane(u,.224,y+.031,w-.078,h-.058,false,(i*7+j*31)%19===1?.046:0,.33);
        const variation=(i*17+j*27+edge*11)%5;
        const split=u-w*.211;
        B(u,.274,y+h*.754,w-.04,.091,.071,metal);
        B(split,.272,y+.023,.059,.094,h-.033,metal);
        B(u,.334,y-.102,w+.056,.568,.108,0xaba9a3);
        if(!front&&variation===1&&i>1){
          B(u+.338,.643,base-.11,.994,.52,.587,0xbcbcb4);
          for(let j=0;j<6;j++)B(u+.313,.911,base-.05+j*.084,.802,.035,.032,0x767570)
        }
      }
    }
    for(const x of [-1,1]){
      const u=x*(L/2-.69);
      f.post(u,.268,.22,H-.54,.071,0x94938d);
      for(let i=0;i<6;i++)B(u,.217,levels[i]+1.162,.21,.286,.058,trim)
    }
  });
  const north=frame([647.787,-141.99],[.999101,-.042395]);
  group('16 / Clinic / canopy');
  const {B}=north;
  B(0,.282,.026,14.49,.486,4.209,0x534f4b);
  doors(north,0,.774,.059,8.936,3.528,8,0x798184,0xc0d4d6);
  for(const dir of [-1,1]){
    B(dir*5.57,.552,.094,1.997,.981,3.915,slate);
    B(dir*6.16,3.21,.011,.38,.421,4.036,0xa19e99);
    B(dir*6.16,3.21,.034,.436,.488,.569,0x666868);
    B(dir*6.16,3.21,3.612,.465,.525,.221,trim);
    B(dir*4.566,.994,.072,.208,.326,3.594,trim);
    notice(north,dir*5.508,1.101,1.074,1.337,1.748,dir>0?'门诊指南':'科室索引',0x3b7679)
  }
  canopy(north,0,.154,4.012,3.864,14.873,.399,0x676d6d,0xb2af9f);
  for(let i=-4;i<=4;i++)B(i*1.263,3.036,4.31,.04,.068,1.114,0x898a84);
  for(const y of [4.595,5.145])B(0,3.091,y,11.056,.075,.035,0x797a74);
  north.label('中国人民大学校医院',0,3.268,4.604,11.366,1.204,'bronze',false,1.065);
  words(north,'HOSPITAL OF RENMIN UNIVERSITY OF CHINA',0,4.063,3.966,8.968,.272);
  // Bay edges stop at the edge of the pavement, clear of traffic.
  group('16 / Clinic / forecourt');
  for(const spot of k.data.phase16.bays){
    const g=frame(spot,[.999101,-.042395]);
    for(const x of [-1.312,1.312])g.B(x,0,.021,.069,4.914,.006,0xece3cf);
    g.B(0,-2.384,.028,2.553,.075,.006,0xece3cf);
    for(const x of [-.667,.667]){
      g.B(x,-1.961,.029,.588,.141,.099,0x383735);
      for(const off of [-.165,.165])g.B(x+off,-1.961,.121,.095,.135,.011,0xf9bb36)
    }
  }
  // East kerbside emergency entrance, independent of the main entrance.
  group('16 / Clinic / east entrance');
  const east=frame([618.099,-152.327],[.04316,.999068]);
  east.B(0,.305,.046,9.59,.545,4.145,0x9c9b90);
  doors(east,0,.622,.065,5.933,3.302,6,trim,0xb04038);
  canopy(east,0,.178,2.914,3.607,9.998,.791,0x923129);
  words(east,'急  诊    Emergency Room',.71,2.954,3.695,6.499,.632);
  for(const [w,h]of [[.544,.186],[.18,.541]])east.B(-3.009,2.946,4.01-h/2,w,.086,h,0xffecdc);
  notice(east,3.755,.638,1.068,1.106,1.644,'急诊入口',0xa3332f);
  for(const x of [-3.49,3.49]){
    east.post(x,2.343,.045,.781,.081,trim);
    east.post(x,2.343,.535,.134,.082,0xc34337)
  }
  group('16 / Clinic / roof');
  for(const x of [-20,2.9,23]){
    const w=x>10?6.56:10.12;
    north.B(x,-6.61,22.956,w,7.38,2.343,0xb1ada5);
    north.B(x,-6.61,25.303,w+.408,7.623,.211,0xd4d0c3);
    for(let j=-2;j<=2;j++)north.B(x,-2.873,24.196+j*.12,w-.91,.131,.067,0x787b78)
  }
}

function aquatics16(k){
  const {T,entry,faces,skin,group,bay,panes,pipe,facets,stretch,mesh,frame}=k;
  const {doors,canopy,notice,handrail,words}=threshold16(k),steel=0x79878f,post=0xc6c9c8;
  // Light grey metal panels, a dark glazed side to the tennis courts
  // and a narrow perimeter coping. The old doorway on the east is gone.
  faces('swimming',(g,i)=>{
    group('16 / Aquatics / span '+i);
    const L=g.length,roof=12.29,wide=i===3||i===4||i===1;
    const n=Math.max(1,Math.round(L/(wide?7.4:5.7)));
    skin(g,0,.091,.032,L,roof,'marble',0xb6c5cf,6.241);
    g.B(0,.142,.039,L,.36,.798,0x667477);
    g.B(0,.204,roof-.203,L+.343,.514,.352,0x89979d);
    g.B(0,.172,roof+.157,L+.404,.616,.082,0xcbd0d3);
    for(let j=0;j<n;j++){
      const x=L*((j+.5)/n-.5),w=L/n;
      if(wide&&!(i===1&&(j===0||j===n-1))){
        const bottom=i===1?1.671:.953;
        panes(g,x,.196,bottom,w-.609,10.154-bottom,4,3,0x465358,.053,.445);
        g.B(x,.411,bottom-.129,w-.49,.602,.138,steel)
      }else{
        bay(g,x,.135,7.416,w-.721,2.657,0x7b898c,3);
        if(i===0)bay(g,x,.137,1.347,w-.959,2.85,steel,3)
      }
      g.B(x-w/2,.318,.109,.494,.69,10.013,post);
      g.B(x-w/2,.487,.216,.31,.415,9.684,0xc3c7c7);
      if(j%2===0){
        g.post(x-w/2,.714,.434,10.272,.059,0x829097);
        for(let a=0;a<4;a++)g.B(x-w/2,.703,.704+2.71*a,.17,.172,.05,steel)
      }
      g.B(x,.223,10.159,w,.32,.094,0x70878f)
    }
  });
  const span=frame([545.05,-118.78],[.99991,.01362]);
  for(const sign of [-1,1]){
    const q=facets(),p=(x,y,z)=>span.pt(x,y,z);
    for(let i=0;i<57;i++){
      const a=-28.95+i*57.91/57,b=a+57.91/57;
      q.face([p(18.683*sign,a,12.48),p(0,a,14.12),p(0,b,14.12),p(18.683*sign,b,12.48)],
        [0x919d9f,0x929fa1,0x95a2a4,0x97a1a2][i%4]);
      stretch(p(18.68*sign,a,12.492),p(0,a,14.14),.049,.071,0xabb5b7)
    }
    q.face([p(18.691,-sign*28.954,12.357),p(-18.691,-sign*28.954,12.357),p(0,-sign*28.954,14.12)],0x99a5a7);
    mesh('Swim hall roof '+sign,q.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));
    span.B(sign*18.479,0,12.293,.42,57.92,.203,0x839393)
  }
  span.B(0,0,14.082,.684,58.16,.146,0xadb5b8);
  group('16 / Aquatics / south annex');
  const f=entry('pool');
  faces('annex',(g,i)=>{
    const L=g.length,center=i===1?(g.pt(0,0)[0]-548.903)/.999125:0;
    const slab=(l,r,y,h)=>skin(g,(r+l)/2,.083,y,r-l,h,'marble',0xb9c6cd,5.29);
    const edge=(x,w)=>{
      g.B(x,.158,.039,w,.334,.741,0x697779);
      g.B(x,.179,4.075,w,.318,.156,steel)
    };
    if(i===1){
      for(const [l,r] of [[-L/2,center-5.47],[center+5.47,L/2]]){
        slab(l,r,.013,4.186);edge((r+l)/2,r-l)
      }
      slab(-L/2,L/2,4.199,4.218)
    }else{slab(-L/2,L/2,.014,8.403);edge(0,L)}
    g.B(0,.219,8.339,L+.362,.504,.271,steel);
    const n=Math.round(L/3.82);
    for(let j=0;j<n;j++){
      const x=L*((j+.5)/n-.5);
      if(i===1&&Math.abs(x-center)<6.995)continue;
      for(const u of [1.034,5.225])bay(g,x,.132,u,2.458,1.811,steel,2);
      if(i===3&&j>9){
        g.B(x,.706,3.031,3.642,1.456,.094,0x3d8b99);
        for(const dir of [-1,1])pipe(g.pt(x+dir*1.765,.134,3.593),g.pt(x+dir*1.765,1.382,3.069),.028,post)
      }
    }
  });
  group('16 / Aquatics / south entrance');
  const {B}=f;
  B(0,-.077,.045,10.934,.461,4.15,0x4d5857);
  doors(f,0,.374,.431,7.691,3.301,8,0x6e7c7f,0x85b9bb);
  for(const sign of [-1,1]){
    B(4.864*sign,1.504,.053,1.137,2.892,4.215,0xb6bcbf);
    B(4.86*sign,2.986,.052,1.165,.168,.692,0x627579);
    B(4.87*sign,3.002,.753,.982,.116,3.404,post);
    notice(f,4.874*sign,3.112,1.228,.93,1.853,sign===1?'场馆服务':'入馆须知',0x257383);
    handrail(f,4.156*sign,.676,1.656,.434,.434);
    handrail(f,4.156*sign,1.666,2.746,.431,.041)
  }
  canopy(f,0,.366,3.344,3.979,11.816,.211,0x63767b);
  B(0,3.096,4.188,11.682,.512,1.238,0xd5d6ce);
  B(0,3.296,5.413,11.866,.302,.124,0x457784);
  B(0,3.328,4.211,11.727,.118,.068,0x507e88);
  f.label('游泳馆',0,3.403,4.294,4.217,1.007,'seal',false,1.236);
  words(f,'SWIMMING POOL',0,3.382,3.984,3.014,.199);
  for(const sign of [-1,1])for(let j=0;j<3;j++){
    const left=sign*2.632;
    for(let i=0;i<24;i++){
      const pt=t=>f.pt(left+sign*t*.09,3.397,4.677+j*.177+.068*Math.sin(t*.357));
      pipe(pt(i),pt(i+1),.021,0x387e91)
    }
  }
  const wing=frame([562.828,-156.814],[.999129,.041831]);
  wing.B(0,0,8.398,66.589,13.073,.188,0x9a9e9b);
  for(let j=0;j<66;j++)wing.B(j-32.5,0,8.579,.042,12.937,.038,0xb9c0c1);
  // Short, enclosed connection from the entry wing into the natatorium.
  span.B(3.04,-29.971,.05,11.272,3.788,6.048,0x849397);
  span.B(3.04,-29.971,6.091,11.661,3.814,.204,post)
}
