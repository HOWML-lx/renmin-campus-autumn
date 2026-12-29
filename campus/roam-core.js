'use strict';
// Local coordinates are measured west and north in metres.
const D=window.EAST,L=D.layers;
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
function lineData(c){
 c=c.filter(([x,z],i)=>!i||x!==c[i-1][0]||z!==c[i-1][1]);
 let total=0;const cum=c.map((p,i)=>{if(i)total+=Math.hypot(p[0]-c[i-1][0],p[1]-c[i-1][1]);return total});
 function at(l){
   l=clamp(l,0,total);
   let i=1,j=cum.length-1;
   while(i<j){const k=(i+j)>>1;if(cum[k]<l)i=k+1;else j=k}
   return c[i].map((v,j)=>c[i-1][j]+(v-c[i-1][j])*(l-cum[i-1])/(cum[i]-cum[i-1]))
 }
 function nearest(s,r){
   let best=Infinity,u=0;
   for(let i=1;i<c.length;i++){
     const [x,y]=c[i-1],dx=c[i][0]-x,dy=c[i][1]-y;
     const a=clamp(((s-x)*dx+(r-y)*dy)/(dx*dx+dy*dy),0,1);
     const gap=Math.hypot(x+a*dx-s,y+a*dy-r);
     if(gap<best){best=gap;u=cum[i-1]+a*(cum[i]-cum[i-1])}
   }return u
 }
 return {total,at,nearest}
}

// Keep vertical motion separate from flight so the walking speed and the
// collision boundaries remain in force up to and including the landing.
function createWalkingJump(walkingEye) {
  const gravity = 9.81, launchSpeed = Math.sqrt(2 * gravity * .54);
  let eye = null, speed = 0;
  function reset() { eye = null; speed = 0; }
  function start(s,r) {
    if (eye !== null) return;
    eye = walkingEye(s,r);
    speed = launchSpeed;
  }
  function advance(dt,s,r) {
    if (eye === null || dt <= 0) return false;
    // Integrate the parabola exactly, even at a variable frame rate.
    eye += (speed - .5 * gravity * dt) * dt;
    speed -= gravity * dt;
    if (eye <= walkingEye(s,r)) reset();
    return true;
  }
  return {start,advance,reset,get eye() { return eye; }};
}

function createCampusMotor(surfaceCanMove){
  // The bridge and the square are walkable above the B1 forecourt. The
  // only shared navigation strip lies on the level foot of the staircase.
  function mingdeLocal(x,z){
   const {origin,unit:[a,b]}=D.west.b1,dx=x-origin[0],dz=z-origin[1];
   return [dx*a+dz*b,dz*a-dx*b]
  }
  function inMingdeCourt(x,z){return x>906&&x<953&&z>268&&z<334}
  function mingdeLower(x,z){
   return inMingdeCourt(x,z)&&inPatch(D.west.b1.walk,...mingdeLocal(x,z))
  }
  function mingdeTransition(s,r){
   if(!inMingdeCourt(s,r))return;
   const c=D.west.b1,[u,d]=mingdeLocal(s,r);
   if(Math.abs(u-c.axis)>2.38)return;
   if(!c.active&&d<c.change&&mingdeLower(s,r))c.active=true;
   else if(c.active&&d>=c.change&&d<c.change+.62&&surfaceCanMove(s,r))c.active=false
  }
  function canMove(x,y){
   if(D.west.b1.active&&inMingdeCourt(x,y))return mingdeLower(x,y);
   return surfaceCanMove(x,y)
  }
  const air=createFlight(D,canMove);
  // The two passages are just wide enough for one body. When the command
  // follows the local tangent, let a footstep turn with the stones. Perpendicular
  // inputs, movement on the banks and every clearance check stay unchanged.
  const stones=D.baijia.spans.map(t=>lineData(t.path));
  function followStone(s,r,a,b){
   if(s<657||s>684||r<162||r>169||!inPatch(D.baijia.water,s,r))return false;
   const distance=Math.hypot(a,b);
   if(!distance)return false;
   for(const span of stones){
     const t=span.nearest(s,r),[x,y]=span.at(t);
     if(t<1.982||t>span.total-1.94||Math.hypot(x-s,y-r)>.427)continue;
     const [tx,tz]=span.at(span.nearest(s+a,r+b));
     if(Math.hypot(s+a-tx,r+b-tz)<.146)return false;
     const [left,lo]=span.at(t-.31),[right,hi]=span.at(t+.31);
     const dot=((right-left)*a+(hi-lo)*b)/(distance*Math.hypot(right-left,hi-lo));
     if(Math.abs(dot)<.216)return false;
     const step=distance*Math.sign(dot)*(.751+.249*Math.abs(dot));
     const [u,v]=span.at(t+step),blend=Math.exp(-distance*4.59);
     const next=[u+(s-x)*blend,v+(r-y)*blend];
     if(canMove(...next))return next
   }
   return false
  }
  function advancePlayer(dt,s,r,yaw,altitude,held,foliage){
   const u=Number(held.has('w'))-Number(held.has('s')),v=Number(held.has('d'))-Number(held.has('a'));
   const up=Number(held.has(' '))-Number(held.has('q')),fast=held.has('shift');
   const step=dt*(altitude?(fast?24:11):(fast?6.7:2.5))/Math.max(1,Math.hypot(u,v));
   const dx=step*(u*Math.cos(yaw)-v*Math.sin(yaw)),dz=step*(u*Math.sin(yaw)+v*Math.cos(yaw));
   // Subdivide long frames so that sprinting cannot skip a post or thin railing.
   const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.18)),a=dx/n,b=dz/n;
   for(let i=0;i<n;i++){
     if(altitude)[s,r,altitude]=air.move(s,r,altitude,a,b,dt*up*(fast?18:8)/n,foliage);
     else{
       const stone=followStone(s,r,a,b);
       if(stone){[s,r]=stone;continue}
       if(canMove(s+a,r+b)){s+=a;r+=b}
       else if(canMove(s+a,r))s+=a;
       else if(canMove(s,r+b))r+=b;
       mingdeTransition(s,r)
     }
   }
   return [s,r,altitude]
  }
  return {air,canMove,mingdeLocal,inMingdeCourt,mingdeLower,mingdeTransition,advancePlayer}
}
