// The same closed outlines fit the stone reliefs, gate and smaller plaques.
function westSeal(ink='#9b1f34',base=''){
  const c=paper(768);
  campusType.seal(c,ink,base);
  return c
}

// Mingde stele. The calligraphy is modelled as individual reliefs, with
// through openings, on the brick pier. The linework follows the frontal and
// oblique views published by the Renmin University schools of Philosophy and Economics.
function mingdeScript(k,wall){
  const {T,push}=k;
  // Outlines in the oblique drawing. Undo the horizontal compression and
  // the masonry's slope here so all strokes share the same vertical.
  const shapes=[
    // 明
    ['M152 269 L161 279 Q173 258 184 263 L196 250 Q201 245 205 251 Q211 245 214 252 L217 283 Q214 294 207 270 L204 282 L203 297 Q217 326 224 333 Q220 286 222 242 Q223 232 220 231 Q207 245 198 244 Q214 221 225 224 Q239 227 234 241 C227 257 232 296 233 324 Q237 358 228 354 Q221 353 203 311 Q200 347 190 347 Q184 346 185 334 Q197 328 197 257 L186 267 Q200 285 179 304 Q169 312 167 297 Q165 287 176 272 Q163 278 166 295 Q170 314 161 311 Q151 310 151 292 Z',
     'M175 298 Q175 282 181 276 Q183 286 175 298 Z'],
    // 德
    ['M172 417 Q179 415 178 423 L173 433 Q189 441 179 449 L176 451 Q179 494 171 501 Q164 502 163 494 Q174 489 172 455 L166 461 Q161 461 161 456 L176 445 Q164 440 170 430 Z'],
    ['M217 385 Q223 382 225 392 L231 407 Q229 423 187 436 Q182 431 204 425 Q219 416 217 385 Z'],
    ['M187 450 L193 455 Q202 442 215 435 Q232 428 222 449 Q216 466 209 464 L211 475 Q211 480 204 477 L199 468 L203 466 Q201 460 195 461 L192 472 L188 470 Z',
     'M199 453 Q208 444 217 441 Q214 451 211 455 Q207 452 204 455 Z'],
    ['M199 483 Q204 487 217 482 C237 475 249 493 227 494 L229 487 Q226 483 215 490 Q199 498 199 483 Z'],
    ['M188 485 Q192 488 187 504 Q184 520 180 515 Q175 510 188 485 Z'],
    ['M195 501 Q207 507 229 509 L225 500 C253 512 230 520 212 513 Q197 509 195 501 Z'],
    // 楼
    ['M157 617 Q166 623 185 594 Q188 563 197 561 Q207 560 202 572 L192 589 Q187 636 191 683 L181 677 L183 626 L184 601 Q160 639 157 617 Z',
     'M195 578 Q195 568 200 568 L199 572 Z'],
    ['M156 658 Q181 626 184 633 Q169 649 163 668 Q157 669 156 658 Z'],
    ['M215 559 Q225 554 216 574 L212 591 Q251 566 245 586 Q237 603 221 612 C232 627 220 639 211 643 L213 662 L223 662 Q225 654 222 643 Q228 644 230 664 Q255 676 229 707 Q213 707 210 701 C226 705 250 680 230 668 Q228 677 216 678 L222 666 L214 666 L215 677 Q212 679 210 666 Q187 677 211 684 L205 690 Q187 686 198 671 Q202 666 209 663 L208 644 Q203 646 201 640 L207 640 L205 616 L201 613 L200 593 L205 597 L209 595 Z',
     'M214 596 L235 586 Q231 595 221 603 L219 599 L216 607 L212 609 Z',
     'M211 620 L219 615 Q220 628 212 635 Z']
  ];
  function path(outline,inner){
    const raw=outline.split(' '),g=inner?new T.Path():new T.Shape();
    const p=(x,y)=>[(x-195)*.03552,27.679-(y-450-.105*(x-195))*.02584];
    const point=()=>p(Number(raw.shift()),Number(raw.shift()));
    while(raw.length){
      const t=raw.shift();
      if(t==='Z'){g.closePath();break}
      raw.unshift(t.slice(1));
      if(t[0]==='M')g.moveTo(...point());
      if(t[0]==='L')g.lineTo(...point());
      if(t[0]==='Q')g.quadraticCurveTo(...point(),...point());
      if(t[0]==='C')g.bezierCurveTo(...point(),...point(),...point())
    }
    return g
  }
  const strokes=shapes.map(([outline,...holes])=>{
    const g=path(outline,false);
    g.holes=holes.map(h=>path(h,true));
    return g
  });
  for(const [d,h,col] of [[.068,.149,0x59423a],[.217,.059,0xe1e1d5]]){
    const relief=new T.ExtrudeGeometry(strokes,{depth:h,bevelEnabled:false,curveSegments:9});
    const [s,r]=wall.pt(0,d);
    push(relief,col,[r,0,-s],[1,1,1],wall.angle);
    relief.dispose()
  }
}

function westHand(text,ink,vertical=false){
  const n=Array.from(text).length,W=vertical?318:290*n,H=vertical?318*n:316;
  const c=paper(W,H);
  c.font='bold 263px "STXingkai","KaiTi","STKaiti","FangSong",serif';
  c.lineJoin='round';c.textBaseline='middle';c.textAlign='center';
  for(const [i,ch] of [...text].entries()){
    const x=vertical?157:(i+.5)*290,y=(vertical?(i+.5)*318:152)+9;
    c.save();c.translate(x,y);
    c.rotate((vertical?[-.095,.035,-.03]:[-.035,.043,-.09,.012,-.057,.023])[i]||0);
    c.transform(.985,-.055,-.051,1,0,0);
    campusType.text(c,ch,-2,-2,null,ink);c.restore()
  }
  return c
}

// Outline strokes for the six raised letters on the outward-facing wall.
// Normalised within each glyph so the sign remains stable without KaiTi.
// The inclined cross bars and the open form of 国 are intentional.
function westWordmark(c,x,y,w,h,ink){
  const strokes=[
    'M21 32 Q30 35 45 27 L45 8 Q45 4 54 7 Q61 9 60 16 L60 23 C77 21 84 14 89 26 Q97 39 88 41 L59 52 Q58 62 58 98 Q57 108 51 100 C46 92 46 65 45 57 L38 58 Q34 55 42 51 L44 49 L44 36 L36 39 L35 53 Q36 60 29 59 L21 36 Z M59 33 L59 45 Q73 40 78 29 Z',
    'M18 34 Q22 33 25 41 L27 65 Q38 59 47 56 L48 53 L41 48 Q40 44 37 43 L34 40 L43 36 L44 25 Q49 24 53 31 L58 41 Q64 36 62 26 Q74 25 72 40 L67 55 L67 68 L80 75 Q80 52 75 30 Q72 11 62 13 L35 25 Q29 27 31 22 L56 9 Q73 1 79 15 Q87 31 92 78 Q94 97 89 98 L75 84 Q60 82 42 91 Q36 94 34 84 L34 76 Q38 73 40 82 L55 72 L49 68 Q59 62 56 61 L45 64 L27 72 L27 82 Q23 90 17 85 Q11 76 18 34 Z',
    'M38 74 Q60 16 60 8 Q55 4 48 17 L19 75 Q10 93 20 91 L30 85 Z M57 46 C69 48 91 68 105 69 L109 75 Q98 82 89 78 C78 72 67 56 57 46 Z',
    'M27 30 Q35 17 55 11 Q72 0 66 25 Q64 36 53 40 L34 43 L34 66 L47 52 L45 43 L53 43 L63 45 Q75 34 79 40 Q83 45 68 56 C70 67 79 81 87 77 Q94 73 98 58 Q102 83 91 91 Q69 100 55 65 L36 78 Q34 94 28 95 C24 96 21 92 21 86 L17 36 Q18 29 26 33 Q37 36 49 30 Q54 25 52 20 Z',
    'M34 9 Q28 4 42 5 Q53 6 52 14 L52 33 Q71 21 82 25 Q94 32 80 34 L56 44 Q78 70 106 78 Q112 84 95 86 Q86 89 79 80 L52 48 Q47 87 23 99 Q17 102 22 93 Q37 77 38 53 Q25 62 13 57 Q6 49 17 48 L39 41 Z',
    'M13 24 Q25 20 26 33 Q31 49 21 47 Q16 47 13 24 Z M30 17 Q38 23 47 19 L49 12 L71 9 Q79 8 78 17 L81 45 Q94 47 96 58 L82 57 Q72 53 66 63 L69 70 Q86 63 93 74 L71 78 L72 89 Q74 104 62 101 L42 96 L58 92 L58 80 L31 93 Q22 91 34 85 L58 74 L57 65 Q43 71 39 65 L71 54 Q82 48 61 49 L35 55 L23 64 L24 76 Q10 79 11 68 L11 54 Q13 51 21 57 L35 50 L30 17 Z M54 18 L48 26 L55 30 L68 16 Z M39 34 L47 46 L51 38 L46 32 Z M60 42 L69 46 L69 34 L61 36 Z M63 26 L69 27 L68 21 Z'
  ];
  c.save();c.translate(x,y);c.scale(w/673,h/111);
  for(let i=0;i<6;i++){
    const path=new Path2D(strokes[i]);
    c.save();c.translate([0,108,202,318,439,562][i],[0,1,1,0,1,0][i]);
    c.transform(1,-.058,-.033,1,.63,4);
    c.lineJoin='round';c.lineWidth=.92;
    c.strokeStyle='#801528';c.stroke(path);c.fillStyle=ink;c.fill(path,'evenodd');
    c.restore()
  }
  c.restore()
}

function westNameWall(){
  const c=paper(2048,496);
  campusType.seal(c,'#8b1527','',16,7,480);
  westWordmark(c,498,9,1518,329,'#931f27');
  campusType.script(c,'#931f27',c,'西门 · 中国人民大学');
  c.font='bold 86px "Times New Roman",serif';c.textAlign='center';
  campusType.text(c,'RENMIN UNIVERSITY OF CHINA',1266,433,1490,'#851925');
  return c
}
