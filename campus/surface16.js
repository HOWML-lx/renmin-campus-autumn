/* Apply offline cuts to indexed triangles, retaining each fragment's
   original UV channels, colour, normals and specular response. */
function trimSurfaces16(T,scene,raw){
  const pack=window.CAMPUS_JOINS;
  const state={checked:0,applied:0,skipped:[],trimmed:0,fragments:0};
  if(!pack||raw)return {state,refresh(){}};
  const byName=new Map(),updates=[],history=new WeakMap();
  const p=new T.Vector3();
  for(const o of scene.children){
    if(!o.isMesh)continue;
    const key=o.name||'';
    if(!byName.has(key))byName.set(key,[]);
    byName.get(key).push(o)
  }
  const at=(key,seq)=>byName.get(key)?.[seq];
  function vertexTriples17(s,t,p,rows,removed){
    for(let i=0,m=0;i<rows.length;i++){
      const row=rows[i],b=removed[m++]*3,c=removed[m++]*3,d=removed[m++]*3;
      const b0=s[b],b1=s[b+1],b2=s[b+2],c0=s[c],c1=s[c+1],c2=s[c+2],d0=s[d],d1=s[d+1],d2=s[d+2];
      for(let j=1;j<row.length;j+=2){
        const y=row[j]*1e-7,z=row[j+1]*1e-7,x=1-y-z;
        t[p++]=x*b0+y*c0+z*d0;t[p++]=x*b1+y*c1+z*d1;t[p++]=x*b2+y*c2+z*d2
      }
    }
  }
  function vertexPairs17(s,t,p,rows,removed){
    for(let i=0,m=0;i<rows.length;i++){
      const row=rows[i],b=removed[m++]*2,c=removed[m++]*2,d=removed[m++]*2;
      const b0=s[b],b1=s[b+1],c0=s[c],c1=s[c+1],d0=s[d],d1=s[d+1];
      for(let j=1;j<row.length;j+=2){
        const y=row[j]*1e-7,z=row[j+1]*1e-7,x=1-y-z;
        t[p++]=x*b0+y*c0+z*d0;t[p++]=x*b1+y*c1+z*d1
      }
    }
  }
  function vertexChannels17(s,t,p,rows,removed){
    for(let i=0,m=0;i<rows.length;i++){
      const row=rows[i],b=removed[m++]*3,c=removed[m++]*3,d=removed[m++]*3;
      const b0=s[b],b1=s[b+1],b2=s[b+2],c0=s[c],c1=s[c+1],c2=s[c+2],d0=s[d],d1=s[d+1],d2=s[d+2];
      for(let j=1;j<row.length;j+=2){
        const y=row[j]*1e-7,z=row[j+1]*1e-7,x=1-y-z;
        t[p++]=Math.round(x*b0+y*c0+z*d0);t[p++]=Math.round(x*b1+y*c1+z*d1);t[p++]=Math.round(x*b2+y*c2+z*d2)
      }
    }
  }
  function vertexNormals17(s,t,p,rows,removed){
    for(let i=0,m=0;i<rows.length;i++){
      const row=rows[i],b=removed[m++]*3,c=removed[m++]*3,d=removed[m++]*3;
      const b0=s[b],b1=s[b+1],b2=s[b+2],c0=s[c],c1=s[c+1],c2=s[c+2],d0=s[d],d1=s[d+1],d2=s[d+2];
      for(let j=1;j<row.length;j+=2){
        const y=row[j]*1e-7,z=row[j+1]*1e-7,x=1-y-z;
        const i0=Math.round(x*b0+y*c0+z*d0),i1=Math.round(x*b1+y*c1+z*d1),i2=Math.round(x*b2+y*c2+z*d2);
        const r=Math.sqrt(i0*i0+i1*i1+i2*i2)||1;
        t[p++]=i0/r*32767;t[p++]=i1/r*32767;t[p++]=i2/r*32767
      }
    }
  }
  function rebuild(o,rows,expected,round,id){
    // The GLB retains these original indices as a compact provenance record.
    // Faces that are no longer drawn still take part in the footprint survey.
    const removed=new Uint32Array(3*rows.length);let j0=0;
    const geo=o.geometry,idx=geo.index?.array;
    const original=idx?.length||geo.attributes.position.count;
    const get=k=>idx?idx[k]:k;
    // Test the position of every face being changed in the same world frame
    // as the binary survey. Sub-millimetre calibration changes invalidate it.
    let acc=49121,added=0;
    const digest=x=>{acc=Math.imul(acc^Math.round(Math.fround(x)*8192),16777619)>>>0};
    o.updateMatrixWorld(true);
    for(const row of rows){
      const face=row[0];
      added+=(row.length-1)/2;
      for(let k=0;k<3;k++){
        p.fromBufferAttribute(geo.attributes.position,get(3*face+k)).applyMatrix4(o.matrixWorld);
        digest(-p.z);digest(p.x);digest(p.y)
      }
    }
    state.checked++;
    if(acc!==expected)return null;
    const entries=Object.entries(geo.attributes),result=new T.BufferGeometry();
    const start=geo.attributes.position.count;
    for(const [name,a]of entries){
      const buf=new a.array.constructor(a.array.length+added*a.itemSize);
      buf.set(a.array);
      result.setAttribute(name,new T.BufferAttribute(buf,a.itemSize,a.normalized))
    }
    const order=start+added>=65535?Uint32Array:Uint16Array;
    const seq=new order(original-rows.length*3+added);
    let q=0,i=0,v=start;
    for(const row of rows){
      const a=3*row[0],b=get(a),c=get(a+1),d=get(a+2);
      removed[j0++]=b;removed[j0++]=c;removed[j0++]=d;
      if(idx&&a-i>384){seq.set(idx.subarray(i,a),q);q+=a-i;i=a}
      else while(i<a)seq[q++]=get(i++);
      i+=3;
      for(let j=1;j<row.length;j+=2)seq[q++]=v++
    }
    if(idx&&original-i>384){seq.set(idx.subarray(i),q);q+=original-i}
    else while(i<original)seq[q++]=get(i++);
    // Interpolate like channels together. The destination and its stride
    // stay constant through the whole pass, including panels with a UV2.
    for(const [name,attr] of entries){
      const n=attr.itemSize,s=attr.array,t=result.attributes[name].array,unit=name==='normal';
      let p=start*n;
      if(n===3&&s instanceof Float32Array&&!attr.normalized){
        vertexTriples17(s,t,p,rows,removed);
        if(unit)for(;p<t.length;p+=3){
          const a=t[p],b=t[p+1],c=t[p+2],r=Math.sqrt(a*a+b*b+c*c)||1;
          t[p]=a/r;t[p+1]=b/r;t[p+2]=c/r
        }
        continue
      }
      if(n===2&&s instanceof Float32Array&&!unit&&!attr.normalized){
        vertexPairs17(s,t,p,rows,removed);continue
      }
      if(n===3&&s instanceof Uint16Array&&!unit&&attr.normalized){
        vertexChannels17(s,t,p,rows,removed);continue
      }
      if(n===3&&unit&&s instanceof Int16Array&&attr.normalized){
        vertexNormals17(s,t,p,rows,removed);continue
      }
      for(let i=0,m=0;i<rows.length;i++){
        const row=rows[i],b=removed[m++]*n,c=removed[m++]*n,d=removed[m++]*n;
        for(let j=1;j<row.length;j+=2){
          const y=row[j]*1e-7,z=row[j+1]*1e-7,x=1-y-z;
          for(let u=0;u<n;u++){
            const val=x*s[b+u]+y*s[c+u]+z*s[d+u];
            t[p+u]=attr.normalized?Math.round(val):val
          }
          if(unit){
            const r=Math.sqrt(t[p]*t[p]+t[p+1]*t[p+1]+t[p+2]*t[p+2]);
            if(r>0){
              const scale=attr.normalized?(t instanceof Int8Array?127:32767):1;
              t[p]=t[p]/r*scale;t[p+1]=t[p+1]/r*scale;t[p+2]=t[p+2]/r*scale
            }
          }
          p+=n
        }
      }
    }
    if(q!==seq.length||v!==start+added)throw Error('16 / face index mismatch '+o.name);
    result.setIndex(new T.BufferAttribute(seq,1));result.name=geo.name;
    state.trimmed+=rows.length;state.fragments+=added/3;
    history.set(result,[...history.get(geo)||[],[round,id,removed]]);
    return result
  }
  for(const [round,pass] of [pack,...(pack.passes||[])].entries())
  for(const [batch,[key,id,verts,count,hash,guard,rows]]of pass.data.entries()){
    const obj=at(key,id),g=obj?.geometry;
    const deps=guard.map(([n,j])=>at(n,j));
    let cut=null;
    if(g&&g.attributes.position.count===verts&&(g.index?.count||verts)===count&&deps.every(Boolean))
      cut=rebuild(obj,rows,hash,round,batch);
    if(!cut){state.skipped.push(key+' ('+id+')');continue}
    state.applied++;
    obj.geometry=cut;
    const row=updates.find(a=>a[0]===obj);
    if(row){row[2]=cut;row[3].push(...deps)}
    else if(deps.length)updates.push([obj,g,cut,deps])
  }
  if(state.skipped.length)console.warn('Rebuild the face survey for changed meshes',state.skipped);
  delete window.CAMPUS_JOINS;
  return {state,audit:geo=>history.get(geo)?.map(([round,id,removed])=>[round,id,Array.from(removed)]),refresh(){
    // In architectural study mode a removed glass or trim layer must
    // expose the original uncut support instead of leaving a hole.
    for(const [obj,base,cut,deps] of updates)obj.geometry=deps.every(o=>o.visible)?cut:base
  }}
}
