'use strict';
// Wall lettering. Canvas font metrics locate the strokes, then the outlines
// are triangulated into solid metal. No glyph atlas, alpha plane or font
// request is used by the renderer or the exported meshes.
const campusType=(()=>{
  const drafts=new WeakMap(),forms=new Map(),shapes=new Map();
  function layout(c){
    if(!drafts.has(c.canvas))drafts.set(c.canvas,{runs:[],board:false});
    return drafts.get(c.canvas)
  }
  function text(c,str,x,y,limit,ink=c.fillStyle,board=false){
    if(!String(str).trim())return;
    const box=layout(c);
    box.board||=board;
    const {a,b,c:skew,d,e,f}=c.getTransform();
    box.runs.push({str:String(str),font:c.font,align:c.textAlign,base:c.textBaseline,
      x,y,limit,ink,a,b,skew,d,e,f})
  }
  function seal(c,ink,base='',x=0,y=0,size=c.canvas.width){
    layout(c).runs.push({seal:true,ink,base,x,y,size})
  }
  function script(c,ink,drawing=c,name=''){
    const {width:w,height:h}=drawing.canvas;
    const key=['art',name,w,h,ink].join('|');
    // Unlabelled artwork is not interchangeable. Different characters
    // often share a canvas size and colour; only a named drawing is reusable.
    const cached=name&&(forms.get(key)||window.CAMPUS_TYPE?.[key]);
    if(cached){layout(c).runs.push({hand:cached,ink});return}
    const pad=paper(w+4,h+4);
    pad.drawImage(drawing.canvas,2,2);
    const hand=trace(pad,w+4,h+4,.63);
    for(const shape of hand)for(const ring of shape)for(const pt of ring){pt[0]-=2;pt[1]-=2}
    if(name)forms.set(key,hand);
    layout(c).runs.push({hand,ink})
  }
  // Interpolate at 50% ink coverage. Each crossed edge has two neighbours.
  // Keep counters as holes, including nested islands in handwritten marks.
  function trace(ctx,w,h,epsilon){
    const data=ctx.getImageData(0,0,w,h).data;
    const graph=new Map();
    function connect(a,b){
      const adj=graph.get(a);
      if(adj)adj.push(b);else graph.set(a,[b])
    }
    function link(a,b){connect(a,b);connect(b,a)}
    for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){
      const i=y*w+x,j=i*4+3;
      const a=data[j],b=data[j+4],c=data[j+w*4+4],d=data[j+w*4];
      const A=a>=128,B=b>=128,C=c>=128,D=d>=128;
      if(A===B&&A===C&&A===D)continue;
      const top=i*2,right=top+3,bottom=top+2*w,left=top+1;
      if(A===C&&B===D){
        if((a+b+c+d>=510)===A){link(top,right);link(bottom,left)}
        else{link(top,left);link(bottom,right)}
      }else if(A!==B)link(top,B!==C?right:C!==D?bottom:left);
      else if(B!==C)link(right,C!==D?bottom:left);
      else link(left,bottom)
    }
    function point(k){
      const i=k>>1,x=i%w,y=(i-x)/w,v=k&1,j=i*4+3;
      const t=(127.5-data[j])/(data[j+(v?w:1)*4]-data[j]);
      return [x+.5+(v?0:t),y+.5+(v?t:0)]
    }
    const loops=[];
    for(const start of graph.keys()){
      let last=-1,i=start;
      const path=[];
      do{
        const pair=graph.get(i);
        if(!pair||pair.length!==2)throw Error('An inscription reaches the edge of its drawing');
        path.push(point(i));
        graph.delete(i);const next=pair[0]===last?pair[1]:pair[0];last=i;i=next
      }while(i!==start);
      const curve=[];
      function thin(a,b){
        const [x,y]=path[a],[u,v]=path[b],dx=u-x,dy=v-y,q=dx*dx+dy*dy;
        let dist=epsilon*epsilon,s=-1;
        for(let j=a+1;j<b;j++){
          const px=path[j][0]-x,py=path[j][1]-y;
          const t=q?Math.min(1,Math.max(0,(px*dx+py*dy)/q)):0;
          const r=(px-t*dx)**2+(py-t*dy)**2;
          if(r>dist){dist=r;s=j}
        }
        if(s<0)curve.push(path[a]);else{thin(a,s);thin(s,b)}
      }
      path.push(path[0]);thin(0,path.length-1);
      if(curve.length<3)continue;
      const area=Math.abs(curve.reduce((a,[x,y],k)=>{
        const q=curve[(k+1)%curve.length];return a+x*q[1]-y*q[0]
      },0));
      if(area>1.6)loops.push({curve,area})
    }
    loops.sort((a,b)=>b.area-a.area);
    function inside([x,y],loop){
      let hit=false;
      for(let j=0,k=loop.length-1;j<loop.length;k=j++){
        const [a,b]=loop[j],[u,v]=loop[k];
        if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)hit=!hit
      }
      return hit
    }
    const groups=[];
    loops.forEach((row,i)=>{
      for(let j=i-1;j>=0;j--)if(inside(row.curve[0],loops[j].curve)){
        if(loops[j].group)loops[j].group.push(row.curve);
        if(loops[j].group)return;
        break
      }
      row.group=[row.curve];groups.push(row.group)
    });
    return groups
  }
  function lettering(r){
    const px=Number(r.font.match(/([.\d]+)px/)[1]),em=r.str.length>19?98:158;
    const font=r.font.replace(/[.\d]+px/,em+'px'),key=[font,r.str,r.base,r.align].join('|');
    if(!forms.has(key)&&window.CAMPUS_TYPE?.[key])forms.set(key,window.CAMPUS_TYPE[key]);
    if(!forms.has(key)){
      const c=paper(2);c.font=font;c.textAlign=r.align;c.textBaseline=r.base;
      const m=c.measureText(r.str),x=Math.ceil(m.actualBoundingBoxLeft)+6,y=Math.ceil(m.actualBoundingBoxAscent)+6;
      const w=Math.max(8,Math.ceil(x+m.actualBoundingBoxRight)+6),h=Math.max(8,Math.ceil(y+m.actualBoundingBoxDescent)+6);
      c.canvas.width=w;c.canvas.height=h;
      c.font=font;c.textAlign=r.align;c.textBaseline=r.base;
      c.fillText(r.str,x,y);
      const lines=trace(c,w,h,em===98?.68:.61);
      forms.set(key,{lines,x,y,width:m.width})
    }
    const {lines,x,y,width}=forms.get(key),sy=px/em,sx=Math.min(sy,r.limit?r.limit/width:sy);
    return lines.map(shape=>shape.map(loop=>loop.map(([u,v])=>{
      const X=r.x+(u-x)*sx,Y=r.y+(v-y)*sy;
      return [X*r.a+Y*r.skew+r.e,X*r.b+Y*r.d+r.f]
    })))
  }
  function build(T,canvas,w,h){
    const draft=drafts.get(canvas);
    if(!draft)return null;
    const {width:W,height:H}=canvas;
    const key=JSON.stringify([W,H,w,h,draft]);
    if(shapes.has(key))return shapes.get(key);
    // Earcut may remove the closing point of a loop. Count the post-cut
    // rings, then fill the final GPU arrays without intermediate JS meshes.
    const faces17=[];
    let points=0,count=0;
    function cast(rings,color,z,depth,round=false){
      const tone=new T.Color(color);
      const curves=rings.map((ring,i)=>{
        const curve=ring.map(([x,y])=>new T.Vector2(w*(x/W-.5),h*(.5-y/H)));
        if(T.ShapeUtils.isClockWise(curve)===(i===0))curve.reverse();
        return curve
      });
      const triangles=T.ShapeUtils.triangulateShape(curves[0],curves.slice(1));
      for(const curve of curves){
        points+=curve.length;count+=curve.length*12
      }
      count+=triangles.length*6;
      faces17.push({curves,triangles,tone,z,depth,round})
    }
    for(const r of draft.runs){
      if(r.seal){
        const size=r.size*h/H,disc=!!r.base;
        const z=disc?Math.min(.031,size*.019):0;
        if(disc){
          const ring=Array.from({length:160},(_,i)=>[r.x+r.size*(.5+.503*Math.cos(i*Math.PI/80)),r.y+r.size*(.5+.503*Math.sin(i*Math.PI/80))]);
          cast([ring],r.base,-.009,z+.009,true)
        }
        for(const shape of campusSealPaths){
          const rings=shape.map(row=>Array.from({length:row.length/2},(_,i)=>[r.x+r.size*row[2*i]/25200,r.y+r.size*row[2*i+1]/25200]));
          const depth=Math.min(.037,size*(disc?.012:.0082));
          cast(rings,r.ink,z-.002,depth,true)
        }
      }else{
        const faces=r.hand||lettering(r),em=r.hand?h:(parseFloat(r.font.match(/[.\d]+px/)[0])*h/H);
        const depth=Math.min(draft.maxDepth||.139,Math.max(.004,em*(draft.board?.046:.091)));
        for(const shape of faces)cast(shape,r.ink,-Math.min(.024,depth*.26),depth)
      }
    }
    if(!count)throw Error('Empty inscription '+key.slice(0,138));
    const positions=new Float32Array(18*points),normals=new Float32Array(18*points),tones=new Float32Array(18*points);
    const indices=points*6<65535?new Uint16Array(count):new Uint32Array(count);
    let v=0,f=0;
    function vertex(x,y,z,nx,ny,nz,tone,k){
      positions[v]=x;positions[v+1]=y;positions[v+2]=z;
      normals[v]=nx;normals[v+1]=ny;normals[v+2]=nz;
      tones[v]=k*tone.r;tones[v+1]=k*tone.g;tones[v+2]=k*tone.b;v+=3
    }
    for(const {curves,triangles,tone,z,depth,round} of faces17){
      const base=v/3;
      // Separate normals for the two faces and the darker return. A narrow
      // chamfer around the edge catches the sun when viewed along the wall.
      for(const curve of curves)for(const {x,y}of curve){
        vertex(x,y,z+depth,0,0,1,tone,1.07+.19*y/h);
        vertex(x,y,z,0,0,-1,tone,.36)
      }
      for(const [a,b,c] of triangles){
        indices[f++]=base+2*a;indices[f++]=base+2*b;indices[f++]=base+2*c;
        indices[f++]=base+2*c+1;indices[f++]=base+2*b+1;indices[f++]=base+2*a+1
      }
      const rim=Math.min(depth*.124,h*(round?.00083:.0034),.0068);
      for(const curve of curves){
        const start=v/3,n=curve.length;
        for(let j=0;j<n;j++){
          const p=curve[j],q=curve[(j+1)%n],a=curve[(j+n-1)%n];
          const l=p.distanceTo(a)||1,m=q.distanceTo(p)||1;
          const du=(p.y-a.y)/l+(q.y-p.y)/m,dv=(a.x-p.x)/l+(p.x-q.x)/m;
          const len=Math.hypot(du,dv)||1,nx=du/len,ny=dv/len;
          const offset=Math.min(rim,Math.min(l,m)*.185);
          const x=p.x+nx*offset,y=p.y+ny*offset;
          vertex(p.x,p.y,z,nx,ny,0,tone,.39);
          vertex(x,y,z+depth-rim,nx,ny,0,tone,.61);
          vertex(x,y,z+depth-rim,.8*nx,.8*ny,.6,tone,.83);
          vertex(p.x,p.y,z+depth,.6*nx,.6*ny,.8,tone,1.18);
          const u=start+j*4,v=start+((j+1)%n)*4;
          indices[f++]=u;indices[f++]=v;indices[f++]=u+1;indices[f++]=v;indices[f++]=v+1;indices[f++]=u+1;
          indices[f++]=u+2;indices[f++]=v+2;indices[f++]=u+3;indices[f++]=v+2;indices[f++]=v+3;indices[f++]=u+3
        }
      }
    }
    if(f!==indices.length||v!==positions.length)throw Error('Lettering capacity mismatch');
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(positions,3));
    g.setAttribute('normal',new T.BufferAttribute(normals,3));
    g.setAttribute('color',new T.BufferAttribute(tones,3));
    g.setIndex(new T.BufferAttribute(indices,1));g.parameters={width:w,height:h};g.computeBoundingBox();
    const info={geometry:g,board:draft.board,inscription:draft.runs.map(r=>r.str||(r.seal?'人大 1937':'script')).join('')};
    shapes.set(key,info);return info
  }
  function metal(T,name){
    const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.19,side:T.FrontSide});
    m.name=name;return m
  }
  function onBoard(c,str,x,y,limit,ink){text(c,str,x,y,limit,ink,true)}
  // Embossed text on a sloped or horizontal quadrilateral. Interpolate the
  // four actual corners (the Xinlu plaque is slightly tapered).
  function mounted(T,mesh,c,points,title,hide=false){
    const [a,b,d,e]=points.map(([s,r,y])=>new T.Vector3(r,y,-s));
    const u=b.clone().sub(a),v=e.clone().sub(a),w=u.length(),h=v.length();
    u.normalize();v.normalize();
    const n=u.clone().cross(v).normalize(),flip=n.y<0;
    if(flip)n.negate();
    const relief=build(T,c.canvas,w,h),g=relief.geometry.clone(),p=g.attributes.position;
    const point=new T.Vector3(),edge=new T.Vector3(),dir=new T.Vector3();
    const normals=g.attributes.normal;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i)/w+.5,y=p.getY(i)/h+.5,z=p.getZ(i);
      point.copy(a).lerp(b,x).lerp(edge.copy(e).lerp(d,x),y).addScaledVector(n,z);
      p.setXYZ(i,point.x,point.y,point.z);
      dir.copy(u).multiplyScalar(normals.getX(i)).addScaledVector(v,normals.getY(i)).addScaledVector(n,normals.getZ(i)).normalize();
      normals.setXYZ(i,dir.x,dir.y,dir.z)
    }
    const idx=g.index.array;
    if(flip)for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]];
    g.computeBoundingBox();
    const obj=mesh(title,g,metal(T,title),false,hide);
    obj.userData.inscription=relief.inscription
  }
  // Printed media use a thin raised layer instead of a deep cast return.
  function film(c,...params){
    onBoard(c,...params);
    layout(c).maxDepth=.006
  }
    // Cut each stroke at the boundaries of the actual rock triangles. This
  // keeps the joins on the stone when it curves away from the viewer.
  function inlay(T,shell,c,ink,normal,name,lift=.008){
    script(c,ink,c,name);
    const {geometry:g}=build(T,c.canvas,1,1),p=g.attributes.position;
    const {position:wall,uv}=shell.attributes,idx=shell.index.array;
    const box=g.boundingBox,z0=box.min.z,z1=box.max.z;
    const out=[],colors=[],color=g.attributes.color;
    const cells=new Map(),K=32;
    const grid=q=>Math.max(0,Math.min(K-1,Math.floor(q*K)));
    function scan(coords,visit){
      const [a,b,c]=coords;
      const l=grid(Math.min(a[0],b[0],c[0])),r=grid(Math.max(a[0],b[0],c[0]));
      const t=grid(Math.max(a[1],b[1],c[1]));
      for(let j=grid(Math.min(a[1],b[1],c[1]));j<=t;j++)
        for(let i=l;i<=r;i++)visit(i+j*K)
    }
    const cross=(a,b,x)=>(b[0]-a[0])*(x[1]-a[1])-(x[0]-a[0])*(b[1]-a[1]);
    for(let i=0;i<idx.length;i+=3){
      const ids=[idx[i],idx[i+1],idx[i+2]],q=ids.map(k=>[uv.getX(k),uv.getY(k)]);
      const det=cross(...q);
      if(Math.abs(det)<1e-10)continue;
      const patch={q,ids,det,last:-1};
      scan(q,key=>{
        if(!cells.has(key))cells.set(key,[]);
        cells.get(key).push(patch)
      })
    }
    function sample(k){
      return [.5+p.getX(k),.5+p.getY(k),lift*((p.getZ(k)-z0)/(z1-z0)-.37),
        color.getX(k),color.getY(k),color.getZ(k)]
    }
    for(let i=0;i<g.index.count;i+=3){
      const tri=[0,1,2].map(k=>sample(g.index.array[i+k]));
      scan(tri,key=>{
        const batch=cells.get(key);
        if(!batch)return;
        for(const patch of batch){
          if(patch.last===i)continue;
          patch.last=i;
          const {q,ids,det}=patch;
          let poly=tri;
          for(let k=0;k<3&&poly.length;k++){
            const a=q[k],b=q[(k+1)%3],next=[];
            let old=poly.at(-1),t=cross(a,b,old)/det;
            for(const pt of poly){
              const v=cross(a,b,pt)/det;
              if((t<0)!==(v<0)){
                const f=t/(t-v);
                next.push(old.map((val,j)=>val+(pt[j]-val)*f))
              }
              if(v>=0)next.push(pt);
              t=v;old=pt
            }
            poly=next
          }
          if(poly.length<3)continue;
          const pos=poly.map(pt=>{
            const v=cross(q[2],q[0],pt)/det,w=cross(q[0],q[1],pt)/det;
            return normal.map((axis,j)=>axis*pt[2]+wall.array[3*ids[0]+j]*(1-v-w)+
              wall.array[3*ids[1]+j]*v+wall.array[3*ids[2]+j]*w).map(Math.fround)
          });
          for(let k=2;k<pos.length;k++){
            // UV clipping at a stone edge can collapse two points after Float32 storage.
            // Discard only zero-area pieces, before emitting their vertices and colours.
            const [a,b,c]=[pos[0],pos[k-1],pos[k]];
            const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],
              u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
            if(x*v===y*u && y*w===z*v && z*u===x*w)continue;
            for(const j of [0,k-1,k]){
              out.push(...pos[j]);colors.push(...poly[j].slice(3))
            }
          }
        }
      })
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(out,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    const m=metal(T,name);m.side=T.DoubleSide;m.metalness=.035;m.roughness=.77;
    return [geo,m]
  }
  const has=c=>drafts.has(c.canvas);
  return {text,onBoard,film,seal,script,build,metal,mounted,inlay,has,exportRuns:()=>Object.fromEntries(forms)}
})();
