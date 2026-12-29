/* 13–15. Each building owns one footprint, facade reference frames and
   explicit cuts at walk height. Roof fixtures never close a doorway. */
function buildQuarter(api,H){
  const k=architecturalKit(api,H,H.phase*13143+53);
  const {sector,geom,poly,side,cap,sheet,rim,glass,flat,skin,entries,frames,stepFor,raised}=k;
  const name=key=>H.phase+' / '+key;
  function shell(b,volume=geom(b),height=b.height){
    sector(b.name+' '+b.id.replace('/','-'));
    if(b.lintel>0)poly(b.podium,b.lintel,b.tone);
    if(height>b.lintel)poly(volume,height-b.lintel,b.tone,b.lintel)
  }
  function streetWall(f,b,t,style='apricot',color=0xffffff,depth=.021,base=.036,rpt=3.42){
    // Match real apertures regardless of the order of the footprint ring.
    const [a,r]=f.pt(0,0),[u,v]=f.u;
    const doors=entries(b.key).filter(e=>e.unit[0]*u+e.unit[1]*v>.998&&
      Math.abs((e.center[1]-r)*u-(e.center[0]-a)*v)<.086)
      .map(e=>({...e,x:(e.center[0]-a)*u+(e.center[1]-r)*v}))
      .filter(e=>Math.abs(e.x)<f.length/2+.002).sort((l,r)=>l.x-r.x);
    function patch(a,b,lo,hi){
      if(b-a<.004||hi-lo<.005)return;
      if(!style)flat(f,(a+b)*.5,depth,lo,b-a,hi-lo,color);
      else skin(f,(a+b)*.5,depth,lo,b-a,hi-lo,style,color,rpt)
    }
    let left=-f.length/2;
    for(const e of doors){
      const x=e.x-e.opening/2;
      patch(left,x,base,t);
      left=e.x+e.opening/2;
      patch(x,left,Math.max(base,e.head),t);
      if(b.lintel>e.head)cap(f,e.x,-e.inset,e.head,e.opening,b.lintel-e.head,e.inset+.006,b.tone)
    }
    patch(left,f.length/2,base,t)
  }
  function number(f,s,u,d,y,w=1.09,h=.543,c=0x235563){
    f.B(u,d,y-.037,w+.089,.064,h+.074,0x7e7c70);
    f.B(u,d+.032,y-.018,w+.049,.037,h+.036,0xe5decb);
    f.B(u,d+.054,y,w,.021,h,c);
    raised(f,s,u,d+.082,y+h*.1,w*.89,h*.802,'#fff4da','sans')
  }
  function pitch(f,w,deep,y,eave,slope,tone,opts={}){
    // Ridge, two true sloping planes, folded verge, ribs and barge boards.
    const l=w/2+.179,r=deep+eave,mid=deep/2,a=y+slope;
    const steel=opts.steel||0x778486,trim=opts.trim||0xbbbdb3,
      left=opts.hip?Math.max(.18,l-opts.hip):l;
    const face=sheet('trim').face;
    for(const v of [-eave,r]){
      face([f.pt(-l,-v,y),f.pt(l,-v,y),f.pt(left,-mid,a),f.pt(-left,-mid,a)],tone,null,v>0);
      f.B(0,-v,y-.136,l*2+.042,.144,.145,trim);
      f.B(0,-v,y-.024,l*2+.107,.13,.047,steel);
      if(opts.ribs){
        const m=Math.ceil(w/opts.ribs),L=Math.sqrt((v-mid)**2+slope**2);
        for(let i=0;i<=m;i++){
          const x=(i/m-.5)*2*l;
          if(Math.abs(x)>left-.07)continue;
          face([f.pt(x-.023,-v,y+.015),f.pt(x+.023,-v,y+.015),f.pt(x+.023,-mid,a+.015),
                f.pt(x-.023,-mid,a+.015)],opts.ribColor||steel,null,v>0)
        }
      }
    }
    f.B(0,-mid,a-.07,2*left+.121,.154,.144,steel);
    for(const sign of [-1,1]){
      const x=sign*l;
      face([f.pt(x,eave,y),f.pt(x,-r,y),f.pt(sign*left,-mid,a)],opts.hip?tone:opts.gable||trim,null,sign<0);
      f.B(x,-mid,y-.127,.123,r+eave,.132,trim);
      for(const v of [-eave,r])k.stretch(f.pt(x,-v,y),f.pt(sign*left,-mid,a),.093,.103,steel)
    }
  }
  function laneDoor(e,opt={}){
    const {color=0x35544b,stone=0xb4ab97,unit=false,blind=false,posts=false,shade=true}=opt;
    const f=frames[e.key],t=stepFor(e),W=e.opening,inset=e.inset,w=W-.163,d=-inset+.067,
          z=t.top,y=e.head,h=y-z,span=e.width+.412;
    k.tread(f,t,inset);
    rim(f,0,d,z,W-.122,h-.082,inset+.127,.086,stone,0xd8ceb6);
    if(unit||blind){
      flat(f,0,d+.019,z,w,h-.054,0x192a29);
      for(const s of [-1,1]){
        const x=s*w*.25;
        f.B(x,d+.059,z+.032,w*.5-.023,.064,h-.125,color);
        if(!blind){
          glass(f,x,d+.102,z+.878,w*.39,h-1.184,1,1,{bar:.047,c:0x8b9c91,door:true,mirror:.21,handles:false});
          for(let a=-2;a<=2;a++)flat(f,x+w*a*.076,d+.157,z+.891,.015,h-1.205,0x354541);
          for(const v of [1.165,1.682])flat(f,x,d+.16,z+v,w*.392,.019,0x38524d)
        }
        for(const r of [.135,.76])f.B(x,d+.102,z+r,w*.426,.027,.037,0x708279);
        f.B(s*.101,d+.158,z+.781,.033,.08,.391,0xb0b5a4);
        f.B(s*W*.5,.068,.027,.115,.128,y+.077,0xc8bca7)
      }
      f.B(0,d+.036,z+.012,w,.14,.053,0x807d73);
      f.B(-W*.5-.201,.128,1.269,.123,.091,.22,0x4e504c);
      flat(f,-W*.5-.2,.181,1.395,.07,.021,0x67ceb1)
    }else k.doorSet(f,0,d,z,w,h-.091,opt.leaves||2,color,.271,{band:!!opt.band,handle:0xc4b99f});
    if(shade){
      const reach=opt.depth||t.landing+.369;
      f.B(0,reach*.491,y+.078,span,reach+.123,.164,stone);
      f.B(0,reach*.515,y+.239,span+.1,reach+.13,.078,opt.lip||0xe5dac0);
      f.B(0,reach+.033,y+.112,span+.091,.1,.114,0x938977);
      k.canopyLight(f,0,.524,y+.082,.091);
      for(const sign of [-1,1]){
        const x=sign*(span/2-.278);
        if(posts)f.B(x,reach-.246,0,.246,.27,y+.094,stone);
        else f.hole([[x-.084,y-.298],[x+.084,y-.298],[x+.084,y+.091],[x-.084,y+.091]],.03,.461,stone)
      }
    }
  }
  function plantPot(f,x,d,y,w=.6,flower=false){
    const terra=k.choice([0x944f36,0xa16047,0xc3ad81,0x894838]);
    cap(f,x,d,y,w,.173,.189,terra,0x784129);
    f.B(x,d+.094,y+.166,w+.043,.224,.047,0xb57b56);
    for(let i=0;i<5;i++){
      const u=x+w*(i/6-.333),z=y+.253+k.rand()*.151;
      const a=f.pt(u,d+.082,z-.092),b=f.pt(u-.079,d+.142,z+.108*k.rand()),c=f.pt(u+.123,d+.145,z+.063);
      sheet('trim').face([a,b,c],k.choice([0x476532,0x6d8339,0x668249,0x577449]));
      if(flower&&i%2===0)flat(f,u,d+.2,z+.047,.061,.062,k.choice([0xe38949,0xa63839,0xf4c460]))
    }
  }
  Object.assign(k,{name,shell,streetWall,number,pitch,laneDoor,plantPot});
  if(H.phase===13)buildJingyuan(k);
  else if(H.phase===14)buildLinyuan(k);
  else if(H.phase===15)buildNortheast(k);
  else throw new Error('Unknown campus quarter');
  quarterStreet(k);
  k.flush()
}
