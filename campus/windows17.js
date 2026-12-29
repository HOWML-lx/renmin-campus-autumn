'use strict';
// Keep room coordinates in metres. As the observer passes a real pane the
// reveal, drape and far wall move relative to one another, not to the glass.
const room17 = `
  vec2 xy17=fract(vMapUv*vec2(8.,4.));
  vec2 seed17=floor(vMapUv*vec2(8.,4.));
  float branch17=fract(dot(seed17,vec2(.37653,.2352))+.072);
  float depth17=length(surface-cameraPosition);
  float w17=1.-smoothstep(27.,87.,depth17);
  vec2 footprint17=fwidth(xy17);
  if(w17>.003 && reflectance>.122 && vMapUv.y<.749 && aperture17.y>.65){
    vec2 size17=clamp(aperture17,vec2(.31,.58),vec2(5.36,4.64));
    vec2 uv17=(xy17-.5)*size17;
    vec2 dir17=vec2(dot(eye,normalize(cross(vec3(0.,1.,0.),axis))),eye.y)/
               max(.206,abs(dot(axis,eye)));
    vec2 radius17=size17*.50+vec2(.115,.143);
    vec2 time17=(radius17-sign(dir17)*uv17)/max(abs(dir17),vec2(.001));
    float recess17=1.75+1.53*branch17;
    float hit17=min(recess17,min(time17.x,time17.y));
    vec2 roomPoint17=uv17+dir17*hit17;
    float ce17=smoothstep(radius17.y-.036,radius17.y,roomPoint17.y);
    float flank17=smoothstep(radius17.x-.046,radius17.x,abs(roomPoint17.x));
    float here17=1.-smoothstep(.055,.261,hit17);
    float wall17=smoothstep(recess17-.023,recess17,hit17);
    vec3 tint17=mix(vec3(.44,.55,.611),vec3(.786,.634,.474),branch17);
    vec3 room17=tint17*(.076+.045*flank17+.086*ce17);
    room17+=vec3(.122,.125,.096)*max(.0,roomPoint17.y/size17.y)*wall17;
    float trim17=1.-smoothstep(.184,.292,hit17);
    room17*=1.-.53*trim17;
    // Recessed light and shelves on the back wall. Soften the small lines
    // conservatively at distance before the desktop renderer resolves MSAA.
    float aa17=max(.006,min(.071,dot(footprint17,size17)));
    float lit17=(1.-smoothstep(.061,.082+aa17,abs(hit17-1.219)))*
                (1.-smoothstep(.459,.50+aa17,abs(roomPoint17.x)))*ce17;
    room17+=vec3(.524,.419,.292)*lit17;
    float shelf17=step(.413,branch17)*wall17*
         (1.-smoothstep(-.038,.05,roomPoint17.y/size17.y))*
         (1.-smoothstep(.237,.384,abs(roomPoint17.x/size17.x-.088)));
    float rib17=1.-smoothstep(.018,.029+aa17,abs(fract(roomPoint17.x*3.)-.5)*.333);
    room17*=1.-shelf17*(.318+.276*rib17);
    // Thin curtains are separated from the outside plane by sixteen cm.
    vec2 fabric17=(uv17+dir17*.163)/size17+.5;
    float inside17=step(max(abs(fabric17.x-.5),abs(fabric17.y-.5)),.5);
    float part17=mix(.073,.413,fract(branch17*5.23));
    float width17=abs(fabric17.x-.5);
    float sheer17=smoothstep(part17,part17+max(.007,footprint17.x),width17);
    float wrinkle17=sin(fabric17.x*81.+fabric17.y*.82+5.1*branch17);
    float fold17=.715+.213*wrinkle17+.055*sin(fabric17.x*162.);
    fold17=mix(fold17,.738,smoothstep(.003,.023,footprint17.x));
    vec3 fabricTone17=mix(vec3(.268,.239,.201),vec3(.189,.251,.259),branch17);
    room17=mix(room17,fabricTone17*fold17,inside17*sheer17*step(.51,branch17)*.823);
    float lightPass17=.43+.10*smoothstep(-.1,.5,eye.y);
    interior=mix(interior,room17*lightPass17,w17*.544*(1.-.44*k));
    float rim17=min((.5-abs(xy17.x-.5))*size17.x,(.5-abs(xy17.y-.5))*size17.y);
    float seal17=1.-smoothstep(.021,.043+aa17*.57,rim17);
    interior*=1.-seal17*.416*w17;
    amount*=1.-(.201*seal17+.029)*w17;
    amount+=w17*.038*here17;
  }
`;

// Thin returns on broad openings. The actual edge of the light is used for
// the angled flashing and the shadow line. Rainwater runs to the outside.
function glazingDetails17(k,probes){
  const {frame,zone17:zone,sheet}=k;
  let lights=0,trim=0;
  for(const lamp of probes){
    const list=lamp.rebates;
    if(list.length)zone(lamp.name+' · 窗边',()=>{
      const face=sheet('trim').face;
      for(let j=0;j<list.length;j+=6){
        const [s,r,y,w,h,t]=[list[j],list[j+1],list[j+2],list[j+3],list[j+4],list[j+5]];
        const a=frame([s,r],[Math.sin(t),Math.cos(t)]),l=-w*.5+.032,b=w*.5-.031;
        const town=(s>355&&s<624&&r>243||s>795&&r<171||s<172&&r>34);
        const deep=h>1.353&&w>.956&&h<2.71;
        const top=y+h-.017;
        // Head reveal with slight return on both jambs.
        const edge=town?0x998e7c:0x627071;
        face([a.pt(l,.013,top),a.pt(b,.013,top),a.pt(b,.083,top+.014),a.pt(l,.083,top+.014)],edge);
        for(const x of [l,b]){
          const p=x+(x<0?-.019:.019);
          face([a.pt(x,.019,y+.039),a.pt(x,.018,top),a.pt(p,.081,top+.011),a.pt(p,.081,y+.038)],
             town?0xc5b699:0x7b8181,null,x===b);
        }
        if(deep){
          const d=town?.214:.147;
          // Adjust the fall, not the glazing plane, at an open joint.
          face([a.pt(l,.042,y+.021),a.pt(b,.042,y+.021),a.pt(b,d,y-.013),a.pt(l,d,y-.013)],town?0xb9ad98:0x999c97);
          face([a.pt(l,d,y-.052),a.pt(b,d,y-.052),a.pt(b,d,y-.013),a.pt(l,d,y-.013)],town?0x9f998f:0x777b77);
        }
        trim++;
      }
    });
    lights+=lamp.lights;lamp.rebates=null;
  }
  return {lights,trim};
}
