/* 神技の見た目だけを定義する。カードの効果・勝敗判定は変更しない。 */
"use strict";
const DIVINE_SKILL_THEMES = Object.freeze({
  '1': { motif: 'storm', color: '#f3ae77', accent: '#fff0dd', skills: ['風が記憶を運ぶ', '天叢雲が新たな姿を結ぶ'] },
  '2': { motif: 'blade', color: '#c6e4ff', accent: '#ffffff', skills: ['一閃が道を開く', '孤高の刃が戦場を断つ'] },
  '3': { motif: 'grove', color: '#7ce598', accent: '#ffe4a0', skills: ['獣霊の足音が響く', '大地から眷属が集う'] },
  '4': { motif: 'thunder', color: '#ffd83d', accent: '#fff5a8', skills: ['雷をその身に纏う', '布都御魂が轟く'] },
  '5': { motif: 'script', color: '#bba0ff', accent: '#79f5f2', skills: ['言霊が力をほどく', '八意の糸が運命を繋ぎ替える'] },
  '6': { motif: 'camellia', color: '#e9a7b6', accent: '#fff0d8', skills: ['舞に心が引き寄せられる', '羽衣と椿の舞が時を縛る'] },
  '7': { motif: 'flame', color: '#ff773b', accent: '#fff0a0', skills: ['灰の中に記憶が灯る', '紅蓮の焔が焼き尽くす'] },
  '8': { motif: 'sun', color: '#ffd97b', accent: '#fffbea', skills: ['光が命を護る', '鏡の光が命を呼び戻す'] },
  '9': { motif: 'moon', color: '#86d3ff', accent: '#e5d6ff', skills: ['月影へと還る', '凍てつく月が時を止める'] },
  '10': { motif: 'dragon', color: '#e66379', accent: '#ffbf69', skills: ['龍血が封印から溢れる', '八つの影が天を喰らう'] },
});
const DIVINE_SKILL_CUTINS = Object.freeze({
  "1": "kami_cutin/susanoo-cutin-ad6e2e8270ec.webp",
  "2": "kami_cutin/yamato-takeru-cutin-bare-right-5a5636e0c2dc.webp",
  "3": "kami_cutin/okuninushi-grove-fbcb0ea0488a.webp",
  "4": "kami_cutin/takemikazuchi-cutin-fa6f656e6b96.webp",
  "5": "kami_cutin/omoikane-cutin-114849a0db96.webp",
  "6": "kami_cutin/amenouzume-cutin-741b91c4db34.webp",
  "7": "kami_cutin/hinokagutsuchi-refined-v2-efe159dd1aea.webp",
  "8": "kami_cutin/amaterasu-cutin-8ec22a9e9639.webp",
  "9": "kami_cutin/tsukuyomi-moonlight-7e8946a08851.webp",
  "10": "kami_cutin/orochi-kuro-card-robe-aac801784c5d.webp"
});
const DIVINE_SKILL1_EYES = Object.freeze({
  "1": "kami_cutin_eyes/redesign/susanoo-5455bb4d3449.webp",
  "2": "kami_cutin_eyes/redesign/yamato-takeru-46cae4b6c177.webp",
  "3": "kami_cutin_eyes/redesign/okuninushi-20aae46bb33a.webp",
  "4": "kami_cutin_eyes/redesign/takemikazuchi-51d31e402bfe.webp",
  "5": "kami_cutin_eyes/redesign/omoikane-2eb36bc92dc1.webp",
  "6": "kami_cutin_eyes/redesign/amenouzume-052ed499325a.webp",
  "7": "kami_cutin_eyes/redesign/hinokagutsuchi-0a77fe747a89.webp",
  "8": "kami_cutin_eyes/redesign/amaterasu-ceb522a53438.webp",
  "9": "kami_cutin_eyes/redesign/tsukuyomi-f6ab915aec44.webp",
  "10": "kami_cutin_eyes/redesign/orochi-four-seals-5d09ea15496b.webp"
});
function divineSkill1EyeUrl(kami) {
  // オロチは新衣装の目元（四つの封印の場面にも使う）。
  if (String(kami && kami.no) === '10') return DIVINE_OROCHI_EYES;
  return DIVINE_SKILL1_EYES[String(kami && kami.no)] || null;
}
// 封印解除後の盤面だけ素顔へ切り替える。共有・巻き戻しにも同じ封印状態を使う。
function divineBattlePortrait(kami, seal) {
  if (!kami || String(kami.no) !== "10" || seal == null || seal === '' || Number(seal) !== 0) return null;
  return { image: DIVINE_SKILL_CUTINS["10"], focus: [0.595, 0.43], aspect: 900 / 1600, zoom: 2.2 };
}
const DIVINE_SKILL_AWAKENINGS = Object.freeze({
  '1': 'kami_cutin/susanoo-open-8c6af90cd364.webp',
});
const DIVINE_SKILL_AWAKENING_FRAMES = Object.freeze({
  '1': Object.freeze(['kami_cutin/susanoo-half-849bf300ab43.webp']),
});
const DIVINE_CAMELLIA_ATLAS = 'divine_assets/camellia-atlas-e11e33d1fe46.webp';
const DIVINE_UZUME_PETAL_ATLAS = 'divine_assets/camellia-petals-eight-6cabafaedf28.webp';
const DIVINE_UZUME_FAN = 'divine_assets/amenouzume-golden-fan-2cc76299100e.webp';
const DIVINE_UZUME_FAN_FRAMES = Object.freeze([
  DIVINE_UZUME_FAN,
]);
const DIVINE_UZUME_SILK = 'divine_assets/amenouzume-hagoromo-2ef2602b4401.webp';
const DIVINE_UZUME_HAGOROMO_POSES = 'divine_assets/amenouzume-hagoromo-wind-poses-c0da1212d44f.webp';
const DIVINE_HINO_RED_SLASH = 'divine_assets/hinokagutsuchi-red-slash-8dbac9d0078c.webp';
const DIVINE_HINO_FIRE_WALL_FRAMES = Object.freeze([
  'divine_assets/hinokagutsuchi-fire-wall-ignition-a35083ccbd3c.webp',
  'divine_assets/hinokagutsuchi-fire-wall-rise-47b74843538a.webp',
  'divine_assets/hinokagutsuchi-fire-wall-peak-79b373320830.webp',
  'divine_assets/hinokagutsuchi-fire-wall-decay-f6399d6e3bd4.webp',
]);
const DIVINE_YATA_MIRROR = 'divine_assets/yata-golden-mirror-back-2d2896c377be.webp';
// 同じ構図の仮面を割り、素顔へ。破片は透明な仮面素材から切り出す。
const DIVINE_OROCHI_EYES = 'divine_assets/orochi-kuro-eyes-6fbca40ba38e.webp';
const DIVINE_OROCHI_UNIFIED_SCENE = DIVINE_SKILL_CUTINS['10'];
const DIVINE_OROCHI_MASKED_SCENE = 'kami_cutin/orochi-kuro-mask-card-dd427c2ea1dc.webp';
const DIVINE_OROCHI_FRACTURE = 'divine_assets/orochi-kuro-fracture-card-a44a9f0b6681.webp';
const DIVINE_OROCHI_MASK_OVERLAY = 'kami_cutin/orochi-mask-overlay-41e4332590d0.webp';
const DIVINE_OROCHI_DARK_PORTRAIT = 'divine_assets/orochi-eight-expressions-deccd174b69e.webp';
const DIVINE_OROCHI_DARK_MASK = 'divine_assets/orochi-partial-mask-1e19308af08b.webp';
const DIVINE_OROCHI_MASK_CREST = 'divine_assets/orochi-mask-crest-58ac728c565c.webp';
const DIVINE_FIELD_SCROLL = 'divine_assets/omoikane-cover-scroll-716871aa6baa.webp';
const DIVINE_SPIRIT_OWL = 'divine_assets/okuninushi-spirit-owl-c314c28c139c.webp';
// 赤と白の椿と花びらを交互に切り出す。花は周辺へ置き、中央を塞がない。
function divineCamelliaStyle(i, blossom = false) {
  const anchors = [[5,22],[88,16],[14,70],[85,68],[42,85],[91,43]];
  const position = blossom ? anchors[(i-1)%anchors.length] : [(i*37)%100,(i*23)%100];
  const variant=((i-1)*5)%8;
  return {backgroundImage:`url('${blossom?DIVINE_CAMELLIA_ATLAS:DIVINE_UZUME_PETAL_ATLAS}')`,
    backgroundPosition:blossom?`${((i-1)%2)*50}% 0%`:`${(variant%4)*100/3}% ${variant<4?0:100}%`,
    '--i':i,'--camellia-x':position[0]+'%','--camellia-y':position[1]+'%',
    '--camellia-size':(blossom?40+(i%3)*12:14+(i%5)*4)+'px','--camellia-turn':((i%2?1:-1)*(35+i*7))+'deg'};
}
function divineSkillTheme(kami, index) {
  const theme = DIVINE_SKILL_THEMES[String(kami && kami.no)] || DIVINE_SKILL_THEMES['8'];
  return { eyes: divineSkill1EyeUrl(kami), palm: index===2 && theme.motif==='camellia' ? 'divine_assets/uzume-relaxed-palm-9515cc4bfc85.webp' : null, impactLayers: index === 2 ? (GENESIS_LAYERS[theme.motif] || []) : [], impactArt: index === 2 ? GENESIS_IMPACTS[String(kami && kami.no)] : null, sealedCutin: index === 2 && String(kami && kami.no) === '10' ? DIVINE_OROCHI_MASKED_SCENE : null, kamiNo: String(kami && kami.no), cutin: index === 2 ? DIVINE_SKILL_CUTINS[String(kami && kami.no)] : null, awakening: index === 2 ? DIVINE_SKILL_AWAKENINGS[String(kami && kami.no)] || null : null, awakeningFrames: index === 2 ? DIVINE_SKILL_AWAKENING_FRAMES[String(kami && kami.no)] || [] : [], motif: theme.motif, color: theme.color, accent: theme.accent, label: theme.skills[index === 2 ? 1 : 0], index };
}

// Atlas cells are native painted sprites; movements and lighting stay code-driven.
const DIVINE_SPRITES = Object.freeze({
  kusanagi: [0, 0], spiritSword: [1, 0], beasts: [2, 0], rabbit: [3, 0],
  futsunomitama: [0, 1], scroll: [1, 1], silk: [2, 1], brokenChain: [3, 1],
  mirror: [0, 2], magatama: [1, 2], dragons: [2, 2], ofuda: [3, 2],
});
function divineSpriteStyle(name) {
  if (name === 'mirror') return { backgroundImage: `url('${DIVINE_YATA_MIRROR}')`, backgroundPosition: 'center', backgroundSize: 'contain' };
  if (name === 'fan') return { backgroundImage: `url('${DIVINE_UZUME_FAN}')`, backgroundPosition: 'center', backgroundSize: 'contain' };
  if (name === 'silk') return { backgroundImage: `url('${DIVINE_UZUME_SILK}')`, backgroundPosition: 'center', backgroundSize: 'contain' };
  if (name === 'futsunomitama') return { backgroundImage: "url('divine_assets/futsunomitama-seven-453501cd77c5.webp')", backgroundPosition: 'center', backgroundSize: 'contain' };
  if (name === 'kusanagi' || name === 'spiritSword') return {
    backgroundImage: name === 'kusanagi' ? "url('divine_assets/totsuka-sword-d380260b8deb.webp')" : "url('divine_assets/spirit-sword-08a642135453.webp')",
    backgroundPosition: 'center', backgroundSize: 'contain',
  };
  const cell = DIVINE_SPRITES[name] || [0, 0];
  return { backgroundPosition: `${cell[0] * 100 / 3}% ${cell[1] * 50}%` };
}

// 創世神技の決め絵と、前景の運動。対戦の処理は既存のタイマーだけで進める。
const GENESIS_IMPACTS = Object.freeze({
  1: 'divine_assets/genesis-skyward-hd-f70e85a4aa56.webp',
  2: 'divine_assets/genesis-impact-02-0f80b4773323.webp',
  3: 'divine_assets/okuninushi-charge-ccc7e13a4ddd.webp',
  4: 'divine_assets/genesis-impact-04-5de0a0c5911f.webp',
  5: 'divine_assets/genesis-impact-05-a8a5bef71ea7.webp',
  6: 'divine_assets/genesis-impact-06-c875119e3841.webp',
  7: 'divine_assets/genesis-impact-07-126050edd6c3.webp',
  8: 'divine_assets/genesis-impact-08-12eaf50e7fe5.webp',
  9: 'divine_assets/genesis-lake-hd-10698719178c.webp',
  10: DIVINE_OROCHI_UNIFIED_SCENE,
});
const GROVE_POSES = ['divine_assets/okuninushi-flight-1648035b0869.webp', 'divine_assets/okuninushi-leap-54aa4821231b.webp', 'divine_assets/okuninushi-woods-a92c1f1b53f5.webp'];

const GENESIS_LAYERS = Object.freeze({
  grove: [...GROVE_POSES, 'divine_assets/grove-wolf-6237e34816b6.webp',
    'divine_assets/grove-stag-cf3b857efe13.webp', 'divine_assets/grove-boar-6ef2560a7ff4.webp'],
  camellia: ['divine_assets/genesis-kagura-f600bc3fe5b8.webp', 'divine_assets/uzume-fan-turn-a31d5854883b.webp', DIVINE_UZUME_PETAL_ATLAS],
  flame: ['divine_assets/genesis-rift-03ef507175c0.webp','divine_assets/genesis-basalt-69e391dc2aa5.webp'],
  sun: ['divine_assets/yata-twilight-4a0d95dfe20e.webp',DIVINE_YATA_MIRROR],
  moon: ['divine_assets/tsukuyomi-wave-91aa101c2fe4.webp'],
  dragon: [DIVINE_OROCHI_FRACTURE],
});

// 盤面上の技を見せたあと、各効果の発生時刻に合わせて絵を開く。
const GENESIS_CUES = {
  storm: .36, blade: .49, grove: .655, thunder: .42, script: .54,
  camellia: .67, flame: .54, sun: .36, moon: .39, dragon: .70,
};
// 接写の原画（1672×941）の座標を1/2.5にした割れ目。隣り合う破片で同じ節点と断面を使う。
let orochiFracture;
function orochiFractureGeometry(){
  if(orochiFracture)return orochiFracture;
  const origin=[426,163];
  const outline=new Path2D(
    'M265 80 Q287 107 325 125 Q345 125 361 130 L365 104 372 98 Q361 73 345 51 '+
    'Q390 69 417 106 Q457 118 480 181 L493 215 501 226 508 259 510 287 '+
    'Q510 300 489 298 L415 292 417 285 409 291 380 286 362 280 380 276 369 276 '+
    'L390 258 Q359 264 340 251 L350 251 335 244 Q316 199 302 164 Q264 117 265 80 Z');
  // 同じ節点で亀裂と破片を作り、額の巴紋から目尻と顎に沿って分岐させる。
  const nodes=[
    [360,31],[400,103],origin,[413,181],[438,205],[457,247],[473,323],
    [234,42],[352,131],[355,164],[230,126],[300,171],[348,195],[305,229],
    [390,219],[370,252],[314,294],[413,276],[356,324],
    [485,36],[464,105],[457,155],[504,172],[469,203],[523,239],[543,329]
  ];
  const faces=[
    [7,0,1,8,10],[8,1,2,9],[10,8,9,12,11],[11,12,13],[13,12,14,15,16],
    [9,2,3,14,12],[3,4,14],[14,4,5,17,15],[16,15,17,18],[17,5,6,18],
    [0,19,20,1],[1,20,21,2],[20,22,21],[2,21,22,23,3],[3,23,4],
    [4,23,22,24,5],[5,24,25,6]
  ];
  const edges=new Map();
  function edge(a,b){
    const lo=Math.min(a,b),hi=Math.max(a,b),key=lo*nodes.length+hi;
    let line=edges.get(key);
    if(!line){
      const [x,y]=nodes[lo],dx=nodes[hi][0]-x,dy=nodes[hi][1]-y;
      const length=Math.hypot(dx,dy);
      const count=Math.max(3,Math.ceil(length/12)),points=[];
      for(let j=0;j<=count;j++){
        const u=j/count;
        const d=(j===0||j===count)?0:(Math.sin(key*87+j*41.7)+.38*Math.sin(j*12.04+key))*Math.min(3.4,length*.08)/length;
        points.push([x+dx*u-dy*d,y+dy*u+dx*d]);
      }
      line={points,uses:0,length};edges.set(key,line);
    }
    line.uses++;
    return a===lo?line.points:line.points.slice().reverse();
  }
  const pieces=faces.map(ids=>{
    const path=new Path2D();
    let x=0,y=0;
    ids.forEach((id,j)=>{
      x+=nodes[id][0];y+=nodes[id][1];
      for(const pt of edge(id,ids[(j+1)%ids.length]))path.lineTo(...pt);
    });
    path.closePath();
    return {path,x:x/ids.length,y:y/ids.length};
  });
  const cracks=[];
  for(const {points,uses,length} of edges.values()){
    if(uses!==2)continue;
    const distance=([x,y])=>Math.hypot(x-origin[0],y-origin[1]);
    if(distance(points[0])>distance(points[points.length-1]))points.reverse();
    const path=new Path2D();
    for(const pt of points)path.lineTo(...pt);
    cracks.push({path,start:.026+distance(points[0])*.00052,length:length*1.34});
  }
  return orochiFracture={outline,pieces,cracks,origin};
}

const frozenMoonFrames=new WeakMap();
function paintGenesisImpact(ctx, motif, images, t) {
  const {sin, cos, PI, pow, floor, min, max} = Math;
  const turn = PI*2;
  const clamp = x => max(0,min(1,x));
  const phase = (from,to) => clamp((t-from)/(to-from));
  const ease = u => 1-pow(1-u,3);
  const rand = i => { const v=sin(i*127.1+12.5)*43758.545; return v-floor(v); };
  const cue = GENESIS_CUES[motif];
  const u = phase(cue,1);
  const enter = phase(cue-.025,cue+.07);
  const fade = motif==='dragon' ? 1 : 1-phase(.88,1);
  const ready = im => im && im.complete && im.naturalWidth;
  // 斬撃の残光が消えたらそのフレームを保持。巻き戻しや素材の読込中は描画を続ける。
  const holdMoon=motif==='moon' && t>=.565 && t<=.88 && images.every(ready);
  if(holdMoon && frozenMoonFrames.get(ctx)===images)return;
  frozenMoonFrames.delete(ctx);
  ctx.clearRect(0,0,1280,720);
  if (!fade || cue==null) return;
  function stroke(path,color,width,alpha) {
    if(alpha<=0)return;
    ctx.globalAlpha=clamp(alpha)*fade;
    ctx.lineWidth=width; ctx.strokeStyle=color; ctx.stroke(path);
  }
  function glow(x,y,r,color,alpha) {
    if(alpha<=0||r<=0)return;
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#fffde2');g.addColorStop(.24,color);g.addColorStop(1,color+'00');
    ctx.globalAlpha=clamp(alpha)*fade;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  function arc(x,y,rx,ry,color,alpha,w=3){
    const path=new Path2D();path.ellipse(x,y,rx,ry,0,0,turn);
    stroke(path,color,w,alpha);
  }
  function trail(path,color,w,alpha) {
    stroke(path,color,w*5,alpha*.15);
    stroke(path,color,w*2,alpha*.55);
    stroke(path,'#fffde6',w*.65,alpha);
  }
  // 曲線に沿って頭と尾を動かす。
  function ribbon(point,start,end,color,width,alpha) {
    const path=new Path2D();
    for(let j=0;j<=48;j++)path.lineTo(...point(start+(end-start)*j/48));
    trail(path,color,width,alpha);
  }
  function pose(im,k,x,y,size,alpha) {
    if(!ready(im)||alpha<=0)return;
    const w=im.naturalWidth/2,h=im.naturalHeight/2;
    ctx.globalAlpha=alpha*fade;
    ctx.drawImage(im,(k%2)*w,floor(k/2)*h,w,h,x-size/2,y-size/2,size,size);
  }
  ctx.save();
  ctx.lineCap='round';
  function scene(im,amount=1) {
    if(!ready(im)||amount<=0)return;
    ctx.globalAlpha=fade*clamp(amount);
    ctx.drawImage(im,0,0,1280,720);
  }
  function veil(color,amount){
    ctx.globalAlpha=fade*clamp(amount);ctx.fillStyle=color;ctx.fillRect(0,0,1280,720);
  }
  // 扇の要を基準に、手のひらから小指側、手の甲へと握りを送る。
  // 3列×2段の原画上の要と、扇の上辺の中心。手首の太さは全コマ共通。
  function kagura(){
   const T=t*4.2;
   const [bloom,stage,fan,petals]=images;
   const exp=Math.exp;
   const ramp=(x,a,b)=>clamp((x-a)/(b-a));
   const smooth=(x,a,b)=>{let u=ramp(x,a,b);return u*u*(3-2*u)};
   const begin=.38, duration=.32, end=begin+duration;
   const fade=1-smooth(T,3.80,4.2), enter=smooth(T,2.635,2.855);
   const poses=[[265,256,264,204],[269,257,246,152],[265,257,236,83],[264,254,257,17],[247,256,277,85],[246,256,270,205]];
   function pose(time){
     const u=(time-begin)/duration,p=smooth(u,0,1), wrist=smooth(u,.12,1.04);
     const follow=smooth(time,end-.07,end+.46), lift=smooth(time,-.04,begin-.04);
     const x=954-656*p-292*follow;
     const y=540-44*sin(PI*p)+128*(1-lift)+506*follow*follow;
     const rot=.34-.78*wrist-.23*follow;
     const frame=u<.04?0:u<.225?1:u<.36?2:u<.64?3:u<.81?4:5;
     return {x,y,rot,frame};
   }

   function scene(im,a){if(!ready(im))return;ctx.globalAlpha=clamp(a)*fade;ctx.drawImage(im,0,0,1280,720)}
   if(enter<1)scene(stage,1);if(enter>0)scene(bloom,enter);
   // 残光は過去の扇の縁をたどる。帯は奥から手前へ幅を変えて消える。
   const tail=.33;
   if(T>begin && T<end+tail){
     ctx.globalCompositeOperation='lighter';
     const hi=ramp(T,begin,end),lo=ramp(T-tail,begin,end);
     const opacity=(1-smooth(T,end-.035,end+tail))*fade;
     const curve=(s,offset)=>{
       const u=lo+(hi-lo)*s, a=pose(begin+duration*u),r=301+offset;
       const age=T-begin-duration*u;
       return [a.x+sin(a.rot)*r-104*age,a.y-cos(a.rot)*r+age*38+offset*.12];
     };
     function band(center,width,color,power){
       ctx.beginPath();
       for(let j=0;j<=100;j++){
         const f=1-Math.abs(j-50)/50;
         const w=width*Math.pow(max(0,sin(PI*f)),1.32)*(.7+.3*smooth(hi,0,.6))*(j>50?-1:1);
         ctx.lineTo(...curve(f,center+w));
       }
       ctx.closePath();ctx.globalAlpha=opacity*power;const sheen=ctx.createLinearGradient(...curve(0,center),...curve(1,center));
       sheen.addColorStop(0,color+'00');sheen.addColorStop(.39,color+'a0');sheen.addColorStop(.82,color);sheen.addColorStop(1,color+'1a');
       ctx.fillStyle=sheen;ctx.fill()
     }
     {
       band(0,31,'#ffbc54',.19);band(0,11,'#ffdb73',.49);
       band(0,5,'#fff4c6',.99);band(-38,1.7,'#f6d486',.76)
     }
   }
   const wind=smooth(T,begin+duration*.51,1.64)*(1-smooth(T,2.49,3.32));
   const spiral=(h,a,r)=>[638+88*h*sin(h*4+T*1.45)+(74+h*512)*cos(a)*r,468-525*h+sin(a)*(17+h*108)*r];
   if(wind>0){
     ctx.globalCompositeOperation='lighter';
     for(let i=0;i<4;i++){
       const rise=1.14*smooth(T,.51,2.19);
       ctx.beginPath();
       for(let j=0;j<=100;j++){
        const h=rise*j/100;ctx.lineTo(...spiral(h,h*10.7-T*4.6+i*2.51,.94))
       }
       ctx.globalAlpha=.32*wind*fade;ctx.strokeStyle='#9cefc3';ctx.lineWidth=i%2?1.3:3;ctx.stroke()
     }
   }
   ctx.globalCompositeOperation='source-over';
   function scatter(front){
    if(!ready(petals))return;
    const w=petals.naturalWidth/4,h=petals.naturalHeight/2;
    for(let i=0;i<144;i++){
      const u=.16+.66*rand(i+43),release=begin+duration*u,age=T-release;
      if(age<0)continue;
      const a=i*2.4+age*(2.85+rand(i+501)*1.6),z=sin(a);
      if((z>0)!==front)continue;
      const b=smooth(age,.09,.98),alt=(age*(.36+rand(i+78)*.23)+rand(i+296)*1.13)%1.13;
      const [px,py]=spiral(alt,a,.61+rand(i+344)*.53);
      const {x,y,rot,frame}=pose(release);
      const [pin,,tip,width]=poses[frame],off=(tip-pin-rand(i+67)*width*.55)*712/512;
      const r=92+rand(i+30)*244;
      const speed=656*6*u*(1-u)/duration;
      const travel=(speed*1.14+rand(i+42)*1170)*(1-exp(-age*5.6))/5.6;
      const tx=(x+sin(rot)*r+cos(rot)*off-travel)*(1-b)+b*px;
      const ty=(y-cos(rot)*r+sin(rot)*off-age*(96+rand(i+95)*310)+age*age*125)*(1-b)+b*py;
      const sz=(11+rand(i+87)*34)*(1+z*.33);
      ctx.save();ctx.translate(tx,ty);ctx.rotate(i+age*3.9);ctx.scale(1,.17+.83*Math.abs(cos(i+age*4.8)));
      ctx.globalAlpha=fade*(front ? .94 : .58)*smooth(age,0,.056)*(1-b+b*min(1,alt*9))*(1-.74*enter);
      ctx.drawImage(petals,i%4*w,Math.floor(i/4)%2*h,w,h,-sz/2,-sz/2,sz,sz);ctx.restore()
    }
   }
   scatter(false);
   if(ready(fan)&&T<end+.46){
     const {x,y,rot,frame}=pose(T),[px,py]=poses[frame],w=fan.naturalWidth/3,h=fan.naturalHeight/2;
     ctx.save();ctx.translate(x,y);ctx.rotate(rot);
     ctx.globalAlpha=fade*(1-smooth(T,end+.08,end+.4));
     ctx.drawImage(fan,frame%3*w,Math.floor(frame/3)*h,w,h,-712*px/512,-712*py/512,712,712);ctx.restore()
   }
   scatter(true);
   // 舞台の花紋に集光し、金扇が現れる瞬間だけ光を客席まで広げる。
   if(T>2.26 && T<3.62){
     const charge=smooth(T,2.26,2.68), burst=smooth(T,2.61,2.82);
     const shine=charge*(1-smooth(T,2.78,3.16));
     const x=633,y=468;
     ctx.save();
     ctx.globalCompositeOperation='lighter';
     glow(x,y,50+130*charge+790*burst,'#ffbd50',shine*(.6-.14*burst));
     ctx.save();ctx.translate(x,y);ctx.scale(1,.15);
     glow(0,0,70+320*charge+365*burst,'#ffe38c',shine*.65);
     ctx.restore();
     // 扇骨のように開く光。薄い帯を重ね、粒は足さない。
     const spread=smooth(T,2.53,2.91);
     const rayPower=smooth(T,2.49,2.76)*(1-smooth(T,2.82,3.32));
     if(rayPower>0){
       ctx.translate(x,y);
       for(let j=-6;j<=6;j++){
         const len=(166+spread*665)*(.74+.25*rand(432+j));
         const w=len*(.035+.071*rand(184+j));
         ctx.save();ctx.rotate(j*(.083+.149*spread)+.033*sin(j*34));
         const light=ctx.createLinearGradient(0,0,0,-len);
         light.addColorStop(0,'#fff8ce');light.addColorStop(.44,'#ffde8a88');light.addColorStop(1,'#ffbb4a00');
         ctx.fillStyle=light;ctx.globalAlpha=rayPower*(.29+.22*rand(50+j));
         ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-w,-len);ctx.lineTo(w,-len);ctx.closePath();ctx.fill();
         ctx.restore();
       }
     }
     ctx.restore();
     // 水面だけにゆっくり反射を残す。
     const reflection=smooth(T,2.75,2.96)*(1-smooth(T,2.96,3.62));
     ctx.save();ctx.globalCompositeOperation='lighter';
     for(const side of [-1,1])glow(x+side*(230+270*smooth(T,2.75,3.58)),642,215,'#ffce78',reflection*.23);
     ctx.restore();
   }

  }
  // 爪が岩盤をえぐる衝撃と、溜めた熱が噴き出す衝撃を分ける。
  function inferno(){
    const strike=phase(.09,.23),release=phase(.52,.68);
    const pressure=phase(.28,.52);
    const jolt=sin(PI*strike)*16+sin(PI*release)*24;
    veil('#0f0306',1);
    ctx.save();
    ctx.translate(640+sin(t*321)*jolt,360+cos(t*258)*jolt);
    ctx.scale(1+jolt*.003,1+jolt*.003);ctx.translate(-640,-360);
    if(strike<1)scene(images[2]);
    // 爪先が通過するまでは無傷の岩肌だけを見せる。
    if(strike>0){
      const cut=new Path2D();
      // 画面右に構えた左爪から、右上→左下へ岩を切り開く。
      cut.moveTo(1400,840);
      for(let i=0;i<=60;i++){
        const v=i/60;
        cut.lineTo(1465-2090*strike+264*v+rand(i)*58,790-860*v);
      }
      cut.lineTo(1400,-70);cut.closePath();
      ctx.save();ctx.clip(cut);scene(images[1]);ctx.restore();
    }
    veil('#240206',.64*pressure);
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<3;i++){
      const k=phase(.087+i*.018,.198+i*.018);
      if(k<=0||k>=1)continue;
      const point=v=>[1505-1280*v*1.36,v*890-90+142*sin(v*PI)+i*85-117];
      const talon=new Path2D();
      for(let j=0;j<=32;j++){
        const v=j/32,[x,y]=point(k-.55*(1-v));
        talon.lineTo(x,y-34*v*v*(1-v)*4);
      }
      for(let j=32;j>=0;j--){
        const v=j/32,[x,y]=point(k-.55*(1-v));
        talon.lineTo(x,y+16*v*v*(1-v)*4);
      }
      ctx.globalAlpha=fade*sin(PI*k);
      ctx.fillStyle='#ffab52';ctx.fill(talon);
      stroke(talon,'#ff4706',8,.64*sin(PI*k));
      glow(...point(k),235,'#ff6806',.9);
    }
    // 岩の割れ目そのものが赤熱し、割れ目から細かい火の粉が吹き上がる。
    if(pressure>0 && release<1){
      scene(images[1],pressure*(1-release));
      const strength=pressure*(1-release);
      for(let i=0;i<22;i++){
        const p=(rand(i+183)+t*6)%1,seed=rand(i+205);
        const x=80+seed*1190+sin(p*4+i)*22;
        const y=650-seed*370+rand(i+90)*190-240*p;
        const h=(4+rand(i+9)*29)*strength;
        ctx.fillStyle=i%3?'#ff7b09':'#ffe36c';
        ctx.globalAlpha=.62*strength*(1-p)*fade;
        ctx.fillRect(x,y,1+2*rand(i),h);
      }
    }
    ctx.globalCompositeOperation='source-over';
    if(release>0){
      ctx.save();ctx.beginPath();ctx.moveTo(-40,800);
      for(let x=-40;x<1360;x+=20)ctx.lineTo(x,810-ease(release)*1100+123*sin(x*.006)+rand(x)*96);
      ctx.lineTo(1380,820);ctx.clip();scene(images[0]);ctx.restore();
    }
    ctx.restore();
    ctx.globalCompositeOperation='lighter';
    glow(660,475,920,'#ff8d1b',sin(PI*phase(.505,.622))*.94);
    for(let i=0;i<54;i++){
      const first=i<20,seed=rand(i+73);
      const age=t-(first ? .095+.13*(1-seed):.51+rand(i+180)*.156);
      if(age<0)continue;
      const v=age*(first?3.6:2.22);
      if(v>=1)continue;
      const origin=first?seed*1180:420+seed*530;
      const x=origin+(origin-640)*v*1.34+v*(rand(i+35)-.5)*870;
      const y=(first?690-seed*353:710)-v*((first?430:890)+rand(i+89)*1080)+995*v*v;
      const s=(first?3:5)+rand(i)*16;
      ctx.save();ctx.translate(x,y);ctx.rotate(i+v*11);
      ctx.globalAlpha=fade*(1-v*v)*(i%4===0?1:.57);
      if(i%4===0){
        ctx.globalCompositeOperation='source-over';
        ctx.beginPath();ctx.moveTo(-s,0);ctx.lineTo(-s*.35,-s*.9);ctx.lineTo(s*.8,-s*.26);ctx.lineTo(s,s*.65);ctx.lineTo(0,s*1.48);ctx.closePath();
        ctx.fillStyle='#270d10';ctx.fill();ctx.strokeStyle='#ff5714';ctx.lineWidth=2;ctx.stroke();
      }else{
        ctx.fillStyle=i%2?'#ff7804':'#ffda80';ctx.fillRect(-1.4,-s*.5,3,s);
      }
      ctx.restore();
    }
  }
  // 鏡の縁を走る反射が中心に集まり、雲の隙間から地上まで光が通る。
  function sunrise(){
    const [day,sky,mirror]=images;
    const descend=ease(phase(0,.255)),light=phase(.095,.35);
    const fall=ease(phase(.235,.435)),open=phase(.37,.625);
    const power=sin(PI*phase(.23,.73));
    const cy=70+descend*68,x=640;
    const radius=237+55*(1-descend);
    const base=cy+radius*.325,foot=base+fall*(539-base);
    if(open<1)scene(sky);
    scene(day,open);
    ctx.globalCompositeOperation='lighter';
    function aura(x,y,w,h,color,a){
      ctx.save();ctx.translate(x,y);ctx.scale(1,h/w);glow(0,0,w,color,a);ctx.restore();
    }
    const beam=(l,r,spread,alpha,color)=>{
      if(foot<=base||alpha<=.001)return;
      const g=ctx.createLinearGradient(0,base,0,foot);
      g.addColorStop(0,'#ffffed');g.addColorStop(.49,color);g.addColorStop(1,color+'00');
      ctx.fillStyle=g;ctx.globalAlpha=alpha*fade;
      ctx.beginPath();ctx.moveTo(x+l,base-10);ctx.lineTo(x+r,base-10);
      ctx.lineTo(x+r*spread,foot);ctx.lineTo(x+l*spread,foot);ctx.fill();
    };
    const energy=light*(1-open);
    if(t<.625){
      glow(640,cy,500,'#ff9631',.34*energy);
      for(let i=0;i<54;i++){
        const a=(rand(i+23)-.5)*2;
        const off=sin(3*t+i)*6+185*a;
        beam(off,off+1+rand(i)*16,1.5+rand(i+86)*.8,energy*(.025+.13*rand(i+144)),'#ffbf55');
      }
      for(let j=1;j<=12;j++){
        const w=j*j*1.04;
        beam(-w,w,1.6,energy*(.058+.094*(1-j/12)),'#ffdf85');
      }
      aura(640,foot,74+fall*240,155, '#ffc44b',power*.6);
      aura(640,foot,290,13,'#ffe796',power*.9);
      if(ready(mirror)){
        ctx.globalCompositeOperation='source-over';
        ctx.globalAlpha=fade*(1-open)*phase(0,.078);
        ctx.drawImage(mirror,x-radius,cy-radius*.62,2*radius,1.24*radius);
        ctx.globalCompositeOperation='lighter';
      }
      const trace=ease(phase(.036,.275));
      for(const d of [-1,1]){
        const a=PI*trace;
        const tx=x+d*radius*.95*sin(a),ty=cy-radius*.326*cos(a);
        aura(tx,ty,97,48,'#ffbd3a',.8*energy);
        aura(tx,ty,175,3.4,'#ffda72',energy);
      }
      aura(x,base,radius*1.1,40,'#ffb034',energy*.9);
      aura(x,base,148,126,'#ffbd3d',energy*.72);
    }
    glow(640,360,687,'#ffcc6a',sin(PI*open)*.32);
    for(let i=0;i<96;i++){
      const v=(rand(i)+t*(.21+rand(i+11)*.66))%1;
      const tx=x+(rand(i+14)-.5)*(490+v*630)+sin(v*7+i)*19;
      const ty=610-v*457;
      const a=light*pow(sin(PI*v),2)*(.65+.35*sin(i+t*18));
      if(i%7===0)aura(tx,ty,20,3,'#ffdf79',a*.7);
      ctx.fillStyle='#ffe3a3';ctx.globalAlpha=fade*a;
      ctx.beginPath();ctx.arc(tx,ty,.62+rand(i+125)*1.85,0,turn);ctx.fill();
    }
    for(let i=0;i<3;i++){
      const q=phase(.385+.089*i,.83+.068*i);
      if(q>0&&q<1)arc(x,536,700*ease(q),118*ease(q),'#ffe2a9',.62*sin(q*PI),2);
    }
  }
  // 鎌が右から左へ抜ける。波と飛沫はそれぞれ刃の到着した時刻で止める。
  function stillMoon(){
    const [lake,wave]=images;
    const start=.307,end=.413;
    const k=phase(start,end),shine=phase(end,.565);
    const stop=x=>min(t,start+(end-start)*clamp((1480-x)/1650));
    const slash=v=>[1480-1650*v,82+627*v+119*sin(PI*v)];
    scene(lake);
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<53;i++){
      const x=rand(i+55)*1280;
      const q=(stop(x)*1.66+rand(i+43))%1;
      const y=594+q*q*137;
      const path=new Path2D();
      path.moveTo(x-10-q*57,y);
      path.quadraticCurveTo(x,y+rand(i+26)*6,x+22+q*53,y-1);
      stroke(path,'#7cbeff',1+q*2,sin(q*PI)*.67);
    }
    // 波頭向きに飛び出したしぶきは重力で弧を描く。鎌が通った後は落ちない。
    for(const side of [1,-1]){
      const right=side===-1,clock=stop(right?965:358);
      const size=right?544:872;
      const drift=clock*(right?516:642);
      const top=right?487:365;
      const level=top+156-156*ease(clamp(clock/.42));
      if(ready(wave)){
        ctx.save();ctx.translate(right?1280:0,0);ctx.scale(side,1);
        ctx.globalCompositeOperation='source-over';
        ctx.globalAlpha=fade;
        const h=size*wave.naturalHeight/wave.naturalWidth;
        ctx.drawImage(wave,-size*.31+drift,level-h*.16,size,h);
        ctx.restore();
      }
      for(let i=0;i<122;i++){
        const seed=i+(right?801:12);
        const age=clock-rand(seed)*.49+.16;
        if(age<0)continue;
        const x=size*.26+drift+age*(130+rand(seed+301)*810);
        const y=level+rand(seed+150)*154-age*(420+rand(seed+79)*1040)+age*age*2405;
        const r=.74+pow(rand(seed+311),3)*5;
        ctx.save();ctx.translate(right?1280-x:x,y);ctx.rotate(side*(.5+age*5));
        ctx.globalAlpha=fade*clamp(age*16)*.9;
        ctx.fillStyle='#92bcff';ctx.beginPath();ctx.ellipse(0,0,r*.55,r*1.48,0,0,turn);ctx.fill();
        ctx.fillStyle='#fff';ctx.fillRect(-r*.23,-r,r*.47,r*.59);ctx.restore();
      }
    }
    // 奥の桜、手前を横切る花びら、波しぶきに同じ停止時刻を適用する。
    // 風で回る薄い花弁の表裏と桜特有の切り込みを、止まった後にも残す。
    ctx.globalCompositeOperation='source-over';
    const crystal=ease(phase(start,end+.035));
    veil('#081136',.19*crystal);
    const petal=new Path2D();
    petal.moveTo(0,1.22);
    petal.bezierCurveTo(-.27,.94,-1.04,-.22,-.5,-.95);
    petal.quadraticCurveTo(-.22,-1.23,0,-.71);
    petal.quadraticCurveTo(.26,-1.21,.51,-.95);
    petal.bezierCurveTo(1.01,-.18,.49,.86,0,1.22);
    const tint=ctx.createLinearGradient(0,-1,0,1);
    tint.addColorStop(0,'#fffaff');tint.addColorStop(.43,'#ffcee1');tint.addColorStop(1,'#ed6da1');
    const foreground=[[214,-66,25],[973,12,21],[416,109,15]];
    for(let i=0;i<73;i++){
      const hero=foreground[i];
      const near=i<11;
      const x0=hero ? hero[0] : rand(i+21)*1370-60;
      const depth=near?1.2+.45*rand(i+90):.53+.42*rand(i+66);
      const wind=tick=>x0+depth*(tick*318+sin(10*tick+i)*61);
      const clock=stop(wind(stop(x0)));
      const x=wind(clock);
      const y=hero ? hero[1]+clock*(792+i*110) : ((i*137.2+rand(i+30)*239+clock*(553+174*rand(i+46))*depth)%970)-119;
      const size=hero ? hero[2] : near?13+rand(i+14)*11:3+rand(i+11)*7;
      const spin=hero ? (i+1)*Math.PI+(clock-.36)*11 : i*3.33+clock*(7+rand(i)*6);
      ctx.save();ctx.translate(x,y);ctx.rotate(spin*.62);
      ctx.scale(size*(.26+.74*Math.abs(cos(spin))),size);
      ctx.globalAlpha=fade*(near ? .97:.51+.38*rand(i+44));
      ctx.fillStyle=tint;ctx.fill(petal);
      if(near){
        ctx.strokeStyle='#ffffffba';ctx.lineWidth=.04;ctx.stroke(petal);
        ctx.beginPath();ctx.moveTo(0,1);ctx.quadraticCurveTo(.15,.5,0,-.62);ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalCompositeOperation='lighter';
    if(!k||shine===1)return;
    // 冷たい細い刃先と、切っ先に向かって厚みを増す鎌の背を別に描く。
    const edge=new Path2D();
    for(let j=0;j<=64;j++)edge.lineTo(...slash(k*j/64));
    const steel=new Path2D(edge);
    for(let j=64;j>=0;j--){
      const v=j/64,[x,y]=slash(v*k);
      const width=91*pow(sin(PI*v),.77)*pow(v,1.54)*k;
      steel.lineTo(x-1.2*width,y-width);
    }
    steel.closePath();
    const g=ctx.createLinearGradient(...slash(0),...slash(k));
    g.addColorStop(0,'#2533ff00');g.addColorStop(.35,'#7886ff');g.addColorStop(.82,'#daffff');g.addColorStop(1,'#ffffff');
    ctx.globalAlpha=fade*pow(1-shine,2);ctx.fillStyle=g;ctx.fill(steel);
    trail(edge,'#5189ff',13*(1-shine),1-shine);
    stroke(edge,'#ffffff',3,1-shine);
    const [tipX,tipY]=slash(k);
    glow(tipX,tipY,172,'#86c8ff',sin(PI*k));
    if(k<1){
      ctx.save();ctx.translate(tipX,tipY);ctx.rotate(-.29);
      ctx.scale(1,.075);glow(0,0,300,'#c2edff',.95);ctx.restore();
    }
    glow(640,420,805,'#5f91ff',.26*sin(PI*phase(.31,.46)));
  }
  // 接写専用の原画で亀裂と破片を描く。仮面の輪郭は原画の座標系で指定する。
  function unseal(){
    const [portrait,closeup]=images;
    // 角の白い照りを抑え、髪と龍の玉には赤い反射を残す。
    function shadeHorn(x,y,rx,ry,angle){
      ctx.save();
      ctx.translate(x,y);ctx.rotate(angle);ctx.scale(rx,ry);
      const shade=ctx.createRadialGradient(0,0,0,0,0,1);
      shade.addColorStop(0,'rgba(15,0,6,.62)');
      shade.addColorStop(.6,'rgba(15,0,6,.46)');
      shade.addColorStop(1,'rgba(15,0,6,0)');
      ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();
    }
    veil('#000000',1);
    if(t<.319 && ready(closeup)){
      const {outline,pieces,cracks,origin}=orochiFractureGeometry();
      const split=phase(.158,.319);
      const [cx,cy]=origin;
      const kick=sin(PI*phase(.157,.188));
      ctx.save();
      ctx.translate(640+kick*3*sin(410*t),356+kick*5*cos(290*t));
      const zoom=1+.085*ease(phase(0,.19));
      const width=1672/2.5,height=941/2.5;
      ctx.scale(zoom*1280/width,zoom*720/height);
      ctx.translate(-width/2,-height/2);
      const paintMask=alpha=>{
        ctx.globalAlpha=alpha;
        ctx.drawImage(closeup,0,0,width,height);
        shadeHorn(161,190,132,120,0);
        shadeHorn(367,14,70,49,0);
      };
      if(!split)paintMask(1);
      else if(t<.217){
        // 脱落した仮面の裏は闇。髪や背景は同じ場所に留めたまま暗転させる。
        const surround=new Path2D();surround.rect(0,0,width,height);surround.addPath(outline);
        ctx.save();ctx.clip(surround,'evenodd');paintMask(1-phase(.158,.217));ctx.restore();
      }
      if(split>0)for(const [i,{path,x,y}] of pieces.entries()){
        const dx=x-cx,dy=y-cy;
        const dist=Math.hypot(dx,dy);
        const age=max(0,split-dist*.00057-rand(i+33)*.054);
        const a=Math.atan2(dy,dx)+.56*(rand(i+12)-.5);
        const travel=age*(133+rand(i+72)*202);
        const spin=age*(rand(i+48)-.5)*4.4,tilt=age*(1.4+rand(i+31)*3);
        const alpha=1-phase(.257,.319);
        ctx.save();
        ctx.translate(x+cos(a)*travel,y+sin(a)*travel+age*age*218);
        ctx.rotate(spin);
        const side=sin(tilt);
        ctx.transform(cos(tilt),side*.13,0,1,0,0);
        ctx.translate(-x,-y);
        ctx.clip(outline);ctx.clip(path);
        if(cos(tilt)>0)paintMask(alpha);
        else {ctx.globalAlpha=alpha;ctx.fillStyle='#210e16';ctx.fill(path)}
        // 破片の傾きに応じて黒い断面と反射光を見せる。
        ctx.globalCompositeOperation='source-over';
        stroke(path,'#100910',.8+5*Math.abs(side),alpha);
        stroke(path,'#ff8a68',.8+1.35*Math.abs(side),alpha*(.32+.68*pow(cos(tilt),4)));
        ctx.restore();
      }
      if(t<.179){
        ctx.save();ctx.clip(outline);
        for(const {path,start,length} of cracks){
          if(t<=start)continue;
          ctx.setLineDash([length*phase(start,start+length*.00047),length*2]);
          stroke(path,'#16030a',2.4,1-split*6);
          ctx.globalCompositeOperation='lighter';
          trail(path,'#ef0022',.62+.45*phase(.118,.159),.92*(1-phase(.154,.179)));
          ctx.globalCompositeOperation='source-over';
        }
        ctx.restore();
      }
      ctx.globalCompositeOperation='lighter';
      glow(cx,cy,116,'#eb132c',.66*sin(PI*phase(.149,.184)));
      // 少量の細片が大きな破片よりも速く飛び、落下する。
      if(split>0)for(let i=0;i<47;i++){
        const k=split-.14*rand(i+62);
        if(k<=0)continue;
        const a=turn*rand(211+i),speed=187+431*rand(309+i);
        const x=cx+cos(a)*k*speed,y=cy+sin(a)*k*speed+245*k*k;
        const r=.5+2.8*rand(i+55);
        ctx.save();ctx.translate(x,y);ctx.rotate(a+18*k*rand(i+35));
        ctx.fillStyle=i%4?'#f24c36':'#ffae7a';
        ctx.globalAlpha=(1-phase(.214,.307))*(.25+.72*Math.abs(cos(a+14*k)));
        ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(.7*r,-.44*r);ctx.lineTo(1.3*r,.13*r);ctx.fill();ctx.restore();
      }
      ctx.restore();
    }
    if(t<.355)return;
    const stare=ease(phase(.355,.448)),face=phase(.493,.675),roar=phase(.715,.934);
    // 解放後は一枚絵を共用する。顔から髪、龍へ光を広げ、毛先を途中で切らない。
    if(face>0){
      scene(portrait,face*face*(3-2*face));
      shadeHorn(501,111,163,81,1.05);
      shadeHorn(769,111,154,77,-1.05);
      const reveal=phase(.51,.90);
      if(reveal<1){
        const radius=60+708*reveal*reveal;
        const shade=ctx.createRadialGradient(640,330,radius,640,330,radius+258);
        shade.addColorStop(0,'transparent');
        shade.addColorStop(.25,'rgba(0,0,0,.16)');
        shade.addColorStop(.75,'rgba(0,0,0,.84)');
        shade.addColorStop(1,'#000');
        veil(shade,1);
      }
    }
    ctx.globalCompositeOperation='lighter';
    glow(640,386,584,'#ad0018',.22*sin(PI*roar));
    // 素顔の瞳の中心に合わせ、絵が現れたら目の光だけを残す。
    for(const [x,y,dir] of [[602,331,1],[691,327,-1]]){
      ctx.save();ctx.translate(x,y);ctx.rotate(dir*.21);
      ctx.scale(1,.14+.86*stare);
      glow(0,0,32,'#bb0010',.43*stare*(1-.80*face+.26*sin(PI*roar)));
      ctx.fillStyle='#ff0011';ctx.globalAlpha=fade*stare*(1-face);ctx.beginPath();
      ctx.moveTo(-16*dir,-5);ctx.quadraticCurveTo(0,-3,14*dir,1);
      ctx.quadraticCurveTo(0,10,-16*dir,-5);ctx.fill();
      glow(0,0,6,'#ff1a14',stare*(1-.8*face));
      ctx.restore();
    }
    if(roar>0&&roar<1)for(let i=0;i<52;i++){
      const a=turn*rand(i),r=190+rand(i+43)*690;
      const s=roar*roar;
      ribbon(v=>[640+cos(a)*r*v,335+sin(a)*r*v*.73],.92+s,1+s*1.5,'#b20421',1,.22*sin(roar*PI));
    }
  }
  const action={camellia:kagura,flame:inferno,sun:sunrise,moon:stillMoon,dragon:unseal}[motif];
  if(action){
    action();ctx.restore();
    if(holdMoon)frozenMoonFrames.set(ctx,images);
    return;
  }
  if(motif==='grove' && ready(images[3]) && enter<1){
    ctx.globalAlpha=1-enter;
    ctx.drawImage(images[3],0,0,1280,720);
    ctx.globalAlpha=1;
  }
  // 一枚絵は固定し、光の境界、風、舞う葉などを別々に描画する。
  if(enter>0 && ready(images[0])){
    ctx.save();
    const boundary=new Path2D(),r=ease(enter);
    if(motif==='blade'){
      boundary.moveTo(-10,730);boundary.lineTo(-10,730-1450*r);
      boundary.lineTo(1290,1450-1450*r);boundary.lineTo(1290,730);
    }else if(motif==='script'||motif==='storm'||motif==='thunder'){
      boundary.rect(640-650*r,0,1300*r,720);
    }else boundary.ellipse(640,360,960*r,560*r,0,0,turn);
    ctx.clip(boundary);
    ctx.globalAlpha=fade*min(1,enter*2);
    ctx.drawImage(images[0],0,0,1280,720);
    ctx.restore();
  }
  ctx.globalCompositeOperation='lighter';
  const burst=sin(PI*phase(cue-.045,cue+.085));
  glow(640,380,730,'#ffda94',burst*.52);
  if(motif==='grove'){
    const pack=1-enter;
    glow(510,265,320,'#e4eb6a',phase(0,.09)*pack*.54);
    ctx.globalCompositeOperation='source-over';
    // 白兎が最初の一歩を踏み出してから、奥の獣を順に走らせる。
    function run(slot,start,x0,y0,x1,y1,size,cycles){
      const p=phase(start,.68);
      if(!p||!pack)return;
      const d=p*(.58+.42*p),gait=p*cycles;
      const x=x0+(x1-x0)*d,y=y0+(y1-y0)*d;
      const span=size*(.39+.61*d);
      pose(images[slot],floor(gait*4)%4,x,y-span*.29-24*pow(sin(PI*gait),2),span,clamp(p*6)*pack);
    }
    run(5,.163,687,385,951,490,390,2.4);
    run(6,.208,715,449,1180,676,428,2.8);
    run(4,.126,436,433,143,623,520,2.68);
    const fly=phase(.18,.7);
    pose(images[1],floor(fly*11)%4,603+fly*526,236-112*sin(PI*fly),218+fly*180,clamp(fly*5)*pack);
    const leap=phase(.018,.682),hop=min(1.999,leap*2),v=hop%1;
    const size=210+leap*345,x=417+leap*285,ground=486+leap*230;
    ctx.save();ctx.translate(x,ground);ctx.scale(1,.16);
    const shadow=ctx.createRadialGradient(0,0,0,0,0,size*.42);
    shadow.addColorStop(0,'#050800');shadow.addColorStop(1,'#05080000');
    ctx.globalAlpha=(1-2.4*v*(1-v))*clamp(leap*10)*pack;
    ctx.fillStyle=shadow;ctx.fillRect(-size,-size,size*2,size*2);ctx.restore();
    pose(images[2],v<.12?0:v<.38?1:v<.78?2:3,x,ground-size*.33-4*v*(1-v)*(100+floor(hop)*47),size,clamp(leap*10)*pack);
    ctx.globalCompositeOperation='lighter';
    arc(554,598,240*phase(.35,.53),54*phase(.35,.53),'#b9ff7d',sin(PI*phase(.35,.53)),4);
  }
  if(motif==='storm'){
    const a=phase(.025,.87);
    for(let i=0;i<3;i++){
      const angle=a*10+i*turn/3;
      ribbon(v=>[640+(105+v*475)*cos(angle+v*7),625-555*v+42*v*sin(angle+v*7)],
        0,1,'#ff8224',2+i*1.8,.58*sin(PI*a));
    }
    arc(640,633,850*ease(u),120*ease(u),'#ffd688',1-u,5);
  }
  if(motif==='blade'){
    for(let i=1;i<=36;i++){
      const v=(t-.34-rand(i)*.42)/.19;
      if(v<0||v>=1.5)continue;
      const x=rand(i+43)*1300,y=447+rand(i+29)*265;
      if(v<1){
        const k=v*v;
        ribbon(z=>[x+(1-z)*420,y-(1-z)*790],k-.19,k,'#68afff',2+rand(i+19)*3,.94);
      }else{
        const q=(v-1)*2;
        glow(x,y,65,'#54c7ff',1-q);
        arc(x,y,80*q,17*q,'#abedff',1-q);
      }
    }
  }
  if(motif==='thunder'){
    for(let i=0;i<14;i++){
      const k=phase(.34+.016*i,.51+.016*i);
      if(!k)continue;
      const bolt=new Path2D(),a=i*2.4;
      bolt.moveTo(640,598);
      for(let j=1;j<=24*k;j++){
        bolt.lineTo(640+cos(a)*j*38+rand(j+100*i)*60-30,598+sin(a)*j*32+rand(j+40*i)*62-31);
      }
      trail(bolt,'#ffcc21',2+i%4,(1-phase(.51+.016*i,.84+.008*i))*.8);
    }
    glow(640,598,355,'#ffdc58',phase(.32,.44)*(1-phase(.45,.74)));
  }
  if(motif==='script'){
    const p=phase(.27,.93);
    for(let i=0;i<8;i++){
      const point=v=>[638+568*sin(v*turn),357+sin(v*turn*2)*(120+i*14)*cos(p*PI+i*.54)];
      const k=(p+i/8)%1;
      ribbon(point,k-.31,k,i%2?'#ae73ff':'#43e1ec',2,sin(p*PI)*.86);
      glow(...point(k),18,'#d481ff',.88*sin(p*PI));
    }
  }
  if(motif==='grove'||motif==='storm'){
    ctx.globalCompositeOperation='source-over';
    for(let i=0;i<50;i++){
      const v=(t*1.17+rand(i+5))%1;
      const x=1450*v-90+sin(i+v*7)*91;
      const y=rand(i+48)*720+cos(i+7*v)*110;
      const size=5+rand(i+14)*13;
      ctx.save();ctx.translate(x,y);ctx.rotate(v*9+i);
      ctx.globalAlpha=sin(PI*v)*fade;
      ctx.fillStyle='#ffcf50';
      ctx.beginPath();ctx.ellipse(0,0,size,size*(.08+.40*Math.abs(cos(v*12+i))),0,0,turn);ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

// 実際に登場するカミの素材だけ先読みする。
function divineSkillAssetUrls(kami) {
  const atlas = 'divine_assets/relic-atlas-0fd1e7d6f3dc.webp';
  const assets = {
    '1': ['divine_assets/totsuka-sword-d380260b8deb.webp'],
    '2': ['divine_assets/spirit-sword-08a642135453.webp'],
    '3': GROVE_POSES,
    '4': ['divine_assets/futsunomitama-seven-453501cd77c5.webp'],
    '5': [DIVINE_FIELD_SCROLL],
    '6': [DIVINE_UZUME_SILK, DIVINE_UZUME_HAGOROMO_POSES, DIVINE_CAMELLIA_ATLAS, DIVINE_UZUME_PETAL_ATLAS, ...DIVINE_UZUME_FAN_FRAMES],
    '7': [DIVINE_HINO_RED_SLASH, ...DIVINE_HINO_FIRE_WALL_FRAMES],
    '8': [DIVINE_YATA_MIRROR],
    '9': ['divine_assets/lunar-relics-ac681e76d45f.webp'],
    '10': [DIVINE_OROCHI_MASKED_SCENE, DIVINE_OROCHI_MASK_OVERLAY, DIVINE_OROCHI_MASK_CREST],
  };
  const no=String(kami && kami.no);
  return [...new Set([DIVINE_SKILL_CUTINS[no], ...(assets[no] || []), DIVINE_SKILL_AWAKENINGS[no], ...(DIVINE_SKILL_AWAKENING_FRAMES[no] || [])].filter(Boolean))];
}
function divineTransferStyle(transfer, duration) {
  const from = transfer.from, to = transfer.to;
  const size = Math.max(210, from.height * 1.8);
  return { left: (from.left + from.width/2-size/2)+'px', top: (from.top+from.height/2-size/2)+'px',
    width:size+'px', height:size+'px', '--fx-duration':duration+'ms',
    '--transfer-x':(to.left+to.width/2-from.left-from.width/2)+'px', '--transfer-y':(to.top+to.height/2-from.top-from.height/2)+'px' };
}
// 時間差で上空へ放ち、両陣へ降らせる。残すカードの上空から着地点までを避ける。
function divineBladeVolley(layout, survivors = []) {
  if (!layout) return [];
  const { origin, enemy, friendly } = layout;
  const fields = [enemy, friendly].filter(Boolean), count = friendly ? 36 : 24;
  const blades = [];
  for (let i=0;i<count;i++) {
    const field = fields[i%fields.length];
    const clearance = Math.max(48,Math.min(72,field.width*.065));
    // 垂直の降下経路にも余白を確保する。下段への剣も上段の生存者を横切らない。
    const safeColumns = Array.from({length:97},(_,j)=>field.left+field.width*(.06+.88*j/96))
      .filter(x=>survivors.every(r=>x<r.left-clearance || x>r.left+r.width+clearance));
    if (!safeColumns.length) continue;
    const x = safeColumns[Math.floor(((i*7)%count)/count*safeColumns.length)];
    const y = field.top + field.height * (.2 + ((i*11)%23)/36);
    const skyX=origin.x+enemy.width*((i%8-3.5)*.105),skyY=-260-(i%4)*35;
    const dx=skyX-origin.x, dy=skyY-origin.y;
    blades.push({left:origin.x+'px',top:origin.y+'px','--sky-x':dx+'px','--sky-y':dy+'px',
      '--blade-angle':(Math.atan2(dx,-dy)*180/Math.PI)+'deg','--launch-start':((i*5)%count)/(count-1)*.22,
      '--rain-start':.56+((i*13)%count)/(count-1)*.22,'--impact-start':.68+((i*13)%count)/(count-1)*.22,
      '--impact-x':x+'px','--impact-y':y+'px','--rain-distance':(y+320)+'px','--blade-scale':(.65+(i%4)*.12)});
  }
  return blades;
}
function divineBeastManifestations() {
  return [
    {name:'wolf',color:'#8fcaff',x:17,y:43},
    {name:'stag',color:'#95ffd0',x:40,y:57},
    {name:'boar',color:'#ffd68e',x:62,y:43},
    {name:'owl',color:'#f0e9b8',x:82,y:57},
  ].map((beast,i)=>Object.assign({},beast,{style:{left:beast.x+'%',top:beast.y+'%','--summon-color':beast.color,'--summon-start':i*.11,'--summon-span':.4,'--animal-cell':(i*100/3)+'%'},artStyle:beast.name==='owl'?{backgroundImage:"url('"+DIVINE_SPIRIT_OWL+"')",backgroundPosition:'center',backgroundSize:'contain'}:{}}));
}
function divineOrochiMaskFragments() {
  // 同じ折れた境界を共有する、不揃いな八つの破片。放射状の星形にはしない。
  const pieces = [
    [[0,0],[48,0],[44,21],[51,38],[29,42],[0,28]],
    [[48,0],[100,0],[100,30],[74,36],[62,27],[51,38],[44,21]],
    [[0,28],[29,42],[25,57],[0,68]],
    [[29,42],[51,38],[57,52],[48,64],[25,57]],
    [[51,38],[62,27],[74,36],[100,30],[100,67],[75,60],[57,52]],
    [[0,68],[25,57],[48,64],[42,82],[53,100],[0,100]],
    [[48,64],[57,52],[75,60],[72,78],[82,100],[53,100],[42,82]],
    [[75,60],[100,67],[100,100],[82,100],[72,78]],
  ];
  return pieces.map((boundary,i)=>{
    const center=boundary.reduce((a,p)=>[a[0]+p[0]/boundary.length,a[1]+p[1]/boundary.length],[0,0]);
    const angle=Math.atan2(center[1]-52,center[0]-51);
    return {clipPath:'polygon('+boundary.map(v=>v[0]+'% '+v[1]+'%').join(',')+')',
      '--fragment-x':(Math.cos(angle)*(160+i%3*32))+'px','--fragment-y':(Math.sin(angle)*(125+i%3*27))+'px',
      '--fragment-turn':((i%2?1:-1)*(12+i*4))+'deg','--fragment-order':i};
  });
}
function divineOrochiSeals() {
  // 能力アイコンへの到着段階は維持し、札の代わりに仮面の破片を運ぶ。
  return divineOrochiMaskFragments().map((fragment,i)=>({
    left:(50+Math.cos(i*Math.PI/4)*15)+'%',top:(50+Math.sin(i*Math.PI/4)*15)+'%',
    '--seal-fly-x':fragment['--fragment-x'],'--seal-fly-y':fragment['--fragment-y'],
    '--seal-tilt':fragment['--fragment-turn'],'--seal-order':i,
  }));
}
// 赤白の花びらに位相・高さ・半径の差を付け、扇の周囲を連続したらせんとして巻き上げる。
function divineUzumeSpiralPetalStyle(i) {
  const variant=((i-1)*5)%8;
  const phase = ((i * 23) % 56) * Math.PI / 28;
  // 根元を細く、上に行くほど外へ広がる花びらの渦にする。
  const radius = 7 + (i % 7) * 1.1;
  const orbit = step => `${(Math.cos(phase + step * .94) * radius * (.7 + step * .22)).toFixed(2)}vw`;
  const depth = step => (.78 + (Math.sin(phase + step * .94) + 1) * .16).toFixed(2);
  const flight = Object.fromEntries(Array.from({length:11},(_,step)=>[
    [`--petal-orbit-${step}`,orbit(step)],
    [`--petal-depth-${step}`,depth(step)],
  ]).flat());
  return {
    '--petal-image': `url('${DIVINE_UZUME_PETAL_ATLAS}')`,
    '--petal-cell-x': `${(variant%4)*100/3}%`,
    '--petal-cell-y': `${variant<4?0:100}%`,
    '--petal-size': `${38 + (i % 5) * 7}px`,
    '--petal-flutter-ms': `${440+(i%6)*95}ms`,
    '--petal-flutter-delay': `${-(i%9)*91}ms`,
    '--petal-radius-start': `${(radius*.7).toFixed(2)}vw`,
    '--petal-radius-end': `${(radius*2.9).toFixed(2)}vw`,
    '--petal-delay': `${-((i * 13) % 17) * 31}ms`,
    '--petal-entry-x': `${(i * 37) % 114 - 57}vw`,
    '--petal-entry-y': `${-78 - (i % 8) * 7}vh`,
    '--petal-gather-x': `${((i * 37) % 114 - 57) * .25}vw`,
    '--petal-height-shift': `${(i % 9) * 2 - 8}vh`,
    '--petal-turn': `${230 + (i % 7) * 37}deg`,
    ...flight,
  };
}
function divineUzumeHagoromoPoseStyle(i) {
  const cell=i-1;
  return {backgroundImage:`url('${DIVINE_UZUME_HAGOROMO_POSES}')`,backgroundPosition:`${(cell%2)*100}% ${Math.floor(cell/2)*100}%`,'--pose-delay':`${cell*650}ms`};
}
// 割れた仮面の八片を集め、実際の能力アイコンへ導く。
function divineOrochiSealArrivalStyles(viewport = typeof window !== 'undefined' ? window : {innerWidth:1200,innerHeight:800}) {
  return divineOrochiSeals().map((seal,i)=>({
    '--seal-from-x':(viewport.innerWidth*(parseFloat(seal.left)/100-.5)+parseFloat(seal['--seal-fly-x']))+'px',
    '--seal-from-y':(viewport.innerHeight*(parseFloat(seal.top)/100-.5)+parseFloat(seal['--seal-fly-y']))+'px',
    '--seal-turn':seal['--seal-tilt'], '--seal-order':i,
  }));
}
function divineOrochiSealMarkStyle(rect, viewport = typeof window !== 'undefined' ? window : {innerWidth:1200,innerHeight:800}) {
  if (!rect) return null;
  const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
  return {left:x+'px',top:y+'px',width:rect.width+'px',height:rect.height+'px',
    '--arrival-x':`calc(50vw - ${x}px)`,'--arrival-y':`calc(50vh - ${y}px)`,
    '--arrival-scale':Math.min(viewport.innerHeight*.38/rect.height,viewport.innerWidth*.32/rect.width)};
}
function divineThunderBranches() {
  return Array.from({length:14}, (_,i) => {
    let seed=(i+1)*7919;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
    const angle = i*Math.PI*2/14 + (random()-.5)*.32, points=['M500 530'], vertices=[];
    let radius=0,drift=0;
    const count=34+Math.floor(random()*16);
    for(let j=1;j<=count;j++) {
      radius+=10+random()*17;
      drift=drift*.86+(random()-.5)*19;
      const r=radius, jitter=drift+(random()-.5)*11;
      const x=500+Math.cos(angle)*r-Math.sin(angle)*jitter,y=530+Math.sin(angle)*r+Math.cos(angle)*jitter;
      vertices.push({x,y});points.push('L'+x.toFixed(1)+' '+y.toFixed(1));
    }
    for(const j of [7,15,25]) {
      const a=vertices[j], fork=angle+(random()>.5?1:-1)*(.3+random()*.6);
      points.push(`M${a.x.toFixed(1)} ${a.y.toFixed(1)}`);
      let r=0;
      for(let k=1;k<=12;k++) {r+=6+random()*14;const jitter=(random()-.5)*15;points.push('L'+(a.x+Math.cos(fork)*r-Math.sin(fork)*jitter).toFixed(1)+' '+(a.y+Math.sin(fork)*r+Math.cos(fork)*jitter).toFixed(1))}
    }
    return points.join(' ');
  });
}
function divineFieldScrolls(layout) {
  if (!layout || !layout.enemy || !layout.friendly) return [
    {left:'3%',top:'17%',width:'94%',height:'29%'},
    {left:'3%',top:'51%',width:'94%',height:'29%'},
  ];
  return [layout.enemy,layout.friendly].map(field=>{
    const r=field.cover || field;
    return {left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'};
  });
}
function divineThunderSwordStyle(rect) {
  if (!rect) return null;
  const x=rect.left+rect.width/2,y=rect.top-rect.width*.25,size=Math.min(230,Math.max(110,rect.width*1.6));
  return {left:x+'px',top:y+'px',width:size+'px',height:size*1.45+'px',
    '--sword-start-x':`calc(50vw - ${x}px)`,'--sword-start-y':`calc(45vh - ${y}px)`};
}
// 中央の大きな天叢雲を、実際の能力アイコンと同じ位置・大きさへ収める。
function divineSusanooSwordStyle(rect, viewport = typeof window !== 'undefined' ? window : {innerWidth:1200,innerHeight:800}) {
  if (!rect) return null;
  const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
  return {left:x+'px',top:y+'px',width:rect.width+'px',height:rect.height+'px',
    '--arrival-x':`calc(50vw - ${x}px)`,'--arrival-y':`calc(50vh - ${y}px)`,
    '--arrival-scale':Math.min(viewport.innerHeight*.68/rect.height,viewport.innerWidth*.64/rect.width)};
}

// 爪は選んだカードの位置へ、爆発は相手カミの位置へそれぞれ合わせる。
function divineFlameClawLayout(targets = []) {
  const rects = targets.filter(r => r && ['left','top','width','height'].every(k => Number.isFinite(r[k])) && r.width > 0 && r.height > 0);
  if (!rects.length) return {sweep:null,dissolve:null,eruptionLayers:[],burst:null};
  const kami = rects.find(r => r.kind === 'kami') || rects[rects.length-1];
  const card = rects.find(r => r.kind !== 'kami') || null;
  const ky=kami.top+kami.height/2;
  const strike=card ? {left:card.left+card.width/2+'px',top:card.top+card.height/2+18+'px',
    width:Math.max(560,card.width*6)+'px',height:Math.max(360,card.height*3)+'px',
    '--claw-angle':'-12deg',backgroundImage:"url('"+DIVINE_HINO_RED_SLASH+"')"} : null;
  const dissolve=card ? {style:{left:card.left+'px',top:card.top+'px',width:card.width+'px',height:card.height+'px'},
    image:card.image?"url('"+card.image+"')":'none'} : null;
  const viewportWidth=typeof window !== 'undefined' ? window.innerWidth : 1200;
  const viewportHeight=typeof window !== 'undefined' ? window.innerHeight : 800;
  // 16:9の一枚絵を画面幅いっぱいに置く。縦長画面では中央を切り出して高さを確保する。
  const flameWidth=Math.max(viewportWidth,viewportHeight*.55*16/9);
  const flameHeight=flameWidth*9/16;
  const flameBottom=ky+Math.max(95,kami.height*1.1);
  const eruptionLayers=DIVINE_HINO_FIRE_WALL_FRAMES.map((url,phase)=>({phase,style:{
    left:((viewportWidth-flameWidth)/2)+'px',top:(flameBottom-flameHeight)+'px',
    width:flameWidth+'px',height:flameHeight+'px',backgroundImage:"url('"+url+"')"}}));
  const burst={left:'0px',top:(ky-Math.max(220,kami.height*2))+'px',width:viewportWidth+'px',height:Math.max(450,kami.height*4)+'px'};
  return {sweep:strike,dissolve,eruptionLayers,burst};
}

if (typeof Vue !== 'undefined') {
  Vue.component('genesis-impact', {
    props: {effect:Object, duration:Number},
    template: '<canvas class="genesis-impact" width="1600" height="900"></canvas>',
    mounted() {
      const canvas=this.$el, ctx=canvas.getContext('2d');
      if(!ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      // 描画座標は1280×720のまま、決め絵を縮小してから再拡大しない。
      ctx.scale(canvas.width/1280,canvas.height/720);
      const {motif}=this.effect;
      const urls=[this.effect.impactArt,...(this.effect.impactLayers || [])];
      const images=urls.map(url=>{const im=new Image();im.src=url;return im;});
      const start=performance.now();
      const clock=canvas.getAnimations()[0];
      let prev=-1;
      const draw=now=>{
        const t=clock ? clock.effect.getComputedTiming().progress : (now-start)/Math.max(1,this.duration);
        if(t!=null && t!==prev){
          paintGenesisImpact(ctx,motif,images,t);
          prev=t;
        }
        if(t<1 && !(clock && clock.playState==='paused'))this.impactFrame=requestAnimationFrame(draw);
      };
      // 読み込み途中で停止した確認画面にも、同じ時刻で絵を反映する。
      this.refresh=()=>{
        cancelAnimationFrame(this.impactFrame);
        prev=-1;this.impactFrame=requestAnimationFrame(draw);
      };
      this.art=images;
      images.forEach(im=>{im.onload=this.refresh;});
      this.refresh();
    },
    beforeDestroy() {
      cancelAnimationFrame(this.impactFrame);
      if(this.art)this.art.forEach(im=>{im.onload=null;});
    },
  });
  Vue.component('divine-skill1-sigil', {
    props:{theme:Object,duration:{type:Number,default:1800}},
    template:`<div class="skill1-sigil divine-painted" :style="{'--divine-color':theme.color,'--fx-duration':duration+'ms'}" aria-hidden="true"><svg viewBox="0 0 600 600" fill="none"><circle cx="300" cy="300" r="274"/><circle cx="300" cy="300" r="259"/><circle cx="300" cy="300" r="195"/><circle cx="300" cy="300" r="100"/><path d="M300 40 L484 116 L560 300 L484 484 L300 560 L116 484 L40 300 L116 116 Z M300 105 L438 162 L495 300 L438 438 L300 495 L162 438 L105 300 L162 162 Z"/><g v-for="i in 8" :key="i" :transform="'rotate('+i*45+' 300 300)'"><path d="M300 26 L300 72 M287 33 L300 45 L313 33 M300 110 Q375 202 300 292 Q225 202 300 110 Z"/><circle cx="300" cy="67" r="6"/></g><g v-for="i in 32" :key="'tick'+i" :transform="'rotate('+i*11.25+' 300 300)'"><path d="M300 42 L300 53"/></g></svg></div>`,
  });
  // 同じ全体演出の後半で対象だけを照らす。別の演出を再生しない。
  Vue.component('divine-target-impact', {
    props: { rect:Object, effect:Object, duration:{type:Number,default:2400} },
    computed: { impactStyle(){return {left:this.rect.left+'px',top:this.rect.top+'px',width:this.rect.width+'px',height:this.rect.height+'px','--fx-duration':this.duration+'ms','--divine-color':this.effect.color}} },
    template: `<div class="divine-target-impact divine-painted" :class="'impact-'+effect.motif" :style="impactStyle" aria-hidden="true"><div v-if="rect.image" class="impact-card-memory" :style="{backgroundImage:'url('+rect.image+')'}"></div><div class="impact-aura"></div><i v-for="i in 7" :key="i" class="impact-mote" :style="{'--i':i}"></i></div>`,
  });
  Vue.component('divine-scroll-transfer', {
    props: { transfer:Object, duration:{type:Number,default:2400} },
    computed: { motionStyle(){return divineTransferStyle(this.transfer,this.duration)}, theme(){return divineSkillTheme({no:5},2)} },
    template: `<div class="divine-script-transfer" :style="motionStyle" aria-hidden="true"><div class="divine-transfer-card" :style="{backgroundImage:'url('+transfer.image+')',width:transfer.from.width+'px',height:transfer.from.height+'px'}"></div></div>`,
  });
  Vue.component('divine-orochi-seal-arrival', {
    props:{landing:Object,duration:{type:Number,default:1200}},
    computed:{crest(){return DIVINE_OROCHI_MASK_CREST},seals(){return divineOrochiSealArrivalStyles()},crestStyle(){return divineOrochiSealMarkStyle(this.landing)}},
    template:`<div class="orochi-seal-arrival divine-painted" :style="{'--fx-duration':duration+'ms'}" aria-hidden="true">
      <i v-for="(seal,i) in seals" :key="i" class="orochi-seal-return" :style="seal"></i>
      <div v-if="crestStyle" class="orochi-seal-crest" :style="crestStyle"><img :src="crest" alt=""></div>
    </div>`,
  });
  Vue.component('divine-sprite', {
    props: ['name'], computed: { spriteStyle() { return divineSpriteStyle(this.name); } },
    template: '<div class="divine-sprite" :class="\'sprite-\'+name" :style="spriteStyle" aria-hidden="true"></div>',
  });
  Vue.component('divine-skill-art', {
    data() { return {awakeningFailed:false}; },
    methods: { artError(event) { if (!event.target.dataset.fallback) { event.target.dataset.fallback = '1'; event.target.src = this.effect.motif==='dragon' ? DIVINE_OROCHI_UNIFIED_SCENE : 'kami_cutin/' + this.effect.kamiNo + '.webp'; } }, awakeningError() { this.awakeningFailed = true; }, camelliaStyle(i, blossom) { return divineCamelliaStyle(i, blossom); }, spiralPetalStyle(i) { return divineUzumeSpiralPetalStyle(i); }, hagoromoPoseStyle(i) { return divineUzumeHagoromoPoseStyle(i); } },
    props: { effect: Object, layout:Object, targets:Array, survivors:Array, swordLanding:Object, stage: { type: String, default: 'closeup' }, duration: { type: Number, default: 3000 } },
    computed: { cinematic(){return this.stage==='closeup' && this.effect.index===2 && ['camellia','flame','sun','moon','dragon'].includes(this.effect.motif)}, volley(){return divineBladeVolley(this.layout,this.survivors || [])}, beastManifestations(){return divineBeastManifestations()},orochiFragments(){return divineOrochiMaskFragments()},orochiMasked(){return DIVINE_OROCHI_MASKED_SCENE},orochiMaskOverlay(){return DIVINE_OROCHI_MASK_OVERLAY},orochiDarkPortrait(){return DIVINE_OROCHI_DARK_PORTRAIT},orochiDarkMask(){return DIVINE_OROCHI_DARK_MASK},thunderBranches(){return divineThunderBranches()},fieldScrolls(){return divineFieldScrolls(this.layout)},thunderSwordStyle(){return divineThunderSwordStyle(this.targets && this.targets[0])},susanooSwordStyle(){return divineSusanooSwordStyle(this.swordLanding)},flameClaw(){return divineFlameClawLayout(this.targets || [])},uzumeFanFrames(){return DIVINE_UZUME_FAN_FRAMES} },
    template: `<div class="divine-art divine-painted" :class="['divine-'+effect.motif,'divine-level-'+effect.index,'divine-stage-'+stage]" :style="{'--divine-color':effect.color,'--divine-accent':effect.accent,'--fx-duration':duration+'ms'}" aria-hidden="true">
      <template v-if="!cinematic"><div class="divine-mist"></div><div class="divine-ground"></div></template>
      <div v-if="stage === 'cutin' && effect.index === 2 && effect.cutin" class="genesis-scene">
        <div class="genesis-horizon"></div>
        <svg v-if="effect.palm" class="genesis-hero uzume-portrait" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient :id="'palm-gradient-'+_uid">
              <stop offset="88%" stop-color="white"/><stop offset="100%" stop-color="white" stop-opacity="0"/>
            </radialGradient>
            <mask :id="'palm-mask-'+_uid" maskUnits="userSpaceOnUse" x="225" y="462" width="565" height="402">
              <ellipse cx="504" cy="669" rx="240" ry="192" :fill="'url(#palm-gradient-'+_uid+')'"/>
            </mask>
          </defs>
          <image width="1672" height="941" :href="effect.cutin" preserveAspectRatio="none"/>
          <image x="225" y="462" width="565" height="402" :href="effect.palm" :mask="'url(#palm-mask-'+_uid+')'"/>
        </svg>
        <img v-else class="genesis-hero" :src="effect.sealedCutin || effect.cutin" alt="" @error="artError">
        <div class="genesis-aura-ring"></div>
        <!-- 仮面絵の contain に合わせる。オロチ用の黒い下地を陰影に重ねない。 -->
        <svg v-if="effect.sealedCutin" class="genesis-hero horn-shade" style="background:transparent;pointer-events:none" viewBox="0 0 620 348.75" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs><radialGradient :id="'horn-'+_uid">
            <stop stop-color="#100008" stop-opacity=".52"/><stop offset="100%" stop-color="#100008" stop-opacity="0"/>
          </radialGradient></defs>
          <g :fill="'url(#horn-'+_uid+')'"><ellipse cx="298" cy="151" rx="41" ry="42"/><ellipse cx="351" cy="88" rx="24" ry="24"/></g>
        </svg>
        <template v-if="!['camellia','flame','dragon','moon'].includes(effect.motif)"><i v-for="i in 18" :key="'genesis-mote'+i" class="genesis-mote" :style="{'--i':i,'--mote-x':((i*43)%100)+'%','--mote-y':((i*29)%100)+'%','--mote-turn':(i*37)+'deg'}"></i></template>
        <div v-if="effect.motif === 'blade' || effect.motif === 'thunder'" class="genesis-slash"></div>
        <div v-if="effect.motif === 'script'" class="genesis-fate-thread"></div>
        <div v-if="effect.motif === 'sun'" class="genesis-sunrays"></div>

        <div v-if="effect.motif === 'dragon'" class="genesis-eclipse"></div>
      </div>
      <div v-else-if="stage === 'awakening' && effect.awakening" class="susanoo-awakening-scene">
        <div class="susanoo-awakening-frame"><div class="susanoo-awakening-camera">
          <img class="susanoo-awakening-base" :src="effect.cutin" alt="" @error="artError">
          <template v-if="!awakeningFailed"><img v-for="(frame,i) in effect.awakeningFrames" :key="frame+'-'+i" class="susanoo-awakening-eyes eyes-half" :src="frame" alt="" @error="awakeningError"></template>
          <img v-if="!awakeningFailed" class="susanoo-awakening-eyes" :src="effect.awakening" alt="" @error="awakeningError">
          <template v-if="!awakeningFailed"><i class="susanoo-eye-light eye-left"></i><i class="susanoo-eye-light eye-right"></i></template>
        </div></div>
        <div v-if="!awakeningFailed" class="susanoo-awakening-flare"></div>
      </div>
      <div v-else-if="!cinematic" class="divine-scene" :class="{'flame-target-scene':effect.motif==='flame' && effect.index===2}">
        <template v-if="effect.motif === 'storm'">
          <div class="susanoo-sword-arrival" :class="{'susanoo-sword-travel':susanooSwordStyle}" :style="susanooSwordStyle"><divine-sprite name="kusanagi"></divine-sprite></div>
          <div class="resolve-blade-current"></div><div class="resolve-storm-burst"></div>
          <div v-if="effect.index!==2" v-for="i in 5" :key="'wind'+i" class="scarlet-vortex" :style="{'--i':i}"></div>
          <i v-for="i in 28" :key="'leaf'+i" class="resolve-storm-spark" :style="{'--i':i}"></i>
        </template>
        <template v-if="effect.motif === 'blade'">
          <div class="blade-release-halo" :style="layout?{left:layout.origin.x+'px',top:layout.origin.y+'px'}:{}"></div>
          <div v-for="(blade,i) in volley" :key="'blade'+i" class="spirit-volley-blade" :style="blade"><divine-sprite name="spiritSword"></divine-sprite></div>
          <div v-for="(blade,i) in volley" :key="'rain'+i" class="spirit-rain-blade" :style="{left:blade['--impact-x'],top:blade['--impact-y'],'--rain-distance':blade['--rain-distance'],'--blade-scale':blade['--blade-scale'],'--rain-start':blade['--rain-start']}"><divine-sprite name="spiritSword"></divine-sprite></div>
          <div v-for="(blade,i) in volley" :key="'land'+i" class="spirit-blade-impact" :style="{left:blade['--impact-x'],top:blade['--impact-y'],'--impact-start':blade['--impact-start']}"></div>
        </template>
        <template v-if="effect.motif === 'grove' && effect.index !== 2">
          <div class="grove-halo"></div>
          <div v-for="beast in beastManifestations" :key="beast.name" class="beast-manifestation" :style="beast.style"><i v-for="j in 12" :key="j" class="summon-orb-mote" :style="{'--orb-x':Math.cos(j*Math.PI/6)*150+'px','--orb-y':Math.sin(j*Math.PI/6)*100+'px'}"></i><div class="summon-light-orb"></div><div class="summon-animal-form beast-light-form" :style="beast.artStyle"></div><div class="summon-morph-halo"></div></div>
          <div class="beast-manifestation rabbit-manifestation"><i v-for="j in 16" :key="j" class="summon-orb-mote" :style="{'--orb-x':Math.cos(j*Math.PI/8)*220+'px','--orb-y':Math.sin(j*Math.PI/8)*150+'px'}"></i><div class="summon-light-orb"></div><divine-sprite name="rabbit" class="summon-animal-form white-rabbit-form"></divine-sprite><div class="summon-morph-halo"></div></div>
        </template>
        <template v-if="effect.motif === 'thunder'">
          <divine-sprite name="futsunomitama" class="hero-prop thunder-sword" :class="{'thunder-sword-travel':thunderSwordStyle}" :style="thunderSwordStyle"></divine-sprite>
          <svg class="futsu-lightning" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none"><path class="thunder-descent" d="M510 -20 L503 12 L516 34 L496 55 L505 78 L485 111 L496 135 L482 159 L501 182 L489 211 L513 237 L498 266 L521 294 L507 320 L519 346 L500 371 L511 398 L497 427 L509 456 L496 487 L500 530"/><g v-for="(path,i) in thunderBranches" :key="i" :style="{'--branch-delay':(i%4)*17+'ms','--branch-width':(1.2+i%4*.45)}"><path class="thunder-branch-halo" :d="path" pathLength="1"/><path class="thunder-branch-core" :d="path" pathLength="1"/></g></svg>
          <div class="lightning-impact"></div><div class="lightning-cage"></div>
        </template>
        <template v-if="effect.motif === 'script'">
          <div v-for="(field,i) in fieldScrolls" :key="'field-scroll'+i" class="mystic-field-scroll" :style="field"><div class="field-scroll-mist"></div><div class="field-scroll-paper"></div><div class="field-scroll-release"></div><i v-for="j in 16" :key="j" class="field-scroll-mote" :style="{'--i':j}"></i></div>
        </template>
        <template v-if="effect.motif === 'camellia'">
          <template v-if="effect.index === 2">
            <i v-for="i in 2" :key="'uzume-gust-'+i" class="uzume-soft-gust" :class="'uzume-soft-gust-'+i"></i>
            <div class="uzume-hagoromo-flight"><i v-for="i in 4" :key="'hagoromo-pose-'+i" class="uzume-hagoromo-pose" :style="hagoromoPoseStyle(i)"></i></div>
            <div class="uzume-fan-flight"><img class="uzume-fan-frame" :src="uzumeFanFrames[0]" alt=""></div>
            <i v-for="i in 56" :key="'spiral-petal-'+i" class="uzume-spiral-petal" :style="spiralPetalStyle(i)"><span class="uzume-spiral-petal-art"></span></i>
          </template>
          <template v-else>
            <div class="sweet-wind"></div>
            <divine-sprite name="silk" class="hero-prop heavenly-silk"></divine-sprite>
            <divine-sprite name="silk" class="hero-prop heavenly-silk silk-echo"></divine-sprite>
            <svg class="hagoromo-stream" viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none"><path d="M-100 430 C130 90 330 570 580 280 S870 70 1100 230"/><path d="M-100 170 C180 490 410 20 620 310 S850 510 1100 350"/></svg>
            <i v-for="i in 4" :key="'bloom'+i" class="camellia-particle camellia-blossom" :style="camelliaStyle(i, true)"></i>
            <i v-for="i in (stage==='closeup'?36:12)" :key="'petal'+i" class="camellia-particle camellia-petal" :style="camelliaStyle(i, false)"></i>
          </template>
        </template>
        <template v-if="effect.motif === 'flame' && effect.index === 2">
          <div v-if="flameClaw.sweep" class="hino-strike" :style="flameClaw.sweep"></div>
          <div v-if="flameClaw.dissolve" class="hino-card-dissolve" :style="flameClaw.dissolve.style"><div class="hino-card-dissolve-art" :style="{backgroundImage:flameClaw.dissolve.image}"><span v-if="flameClaw.dissolve.image==='none'">選んだレガシー</span></div></div>
          <div v-for="(layer,i) in flameClaw.eruptionLayers" :key="'hino-eruption-'+i" class="hino-eruption" :class="'hino-eruption-'+layer.phase" :style="layer.style"></div>
          <div v-if="flameClaw.burst" class="hino-eruption-glare" :style="flameClaw.burst"></div>
        </template>
        <template v-if="effect.motif === 'flame' && effect.index !== 2">
          <div class="inferno-sweep-frames"></div><div class="inferno-impact"></div>
          <div class="inferno-wave"></div><div class="inferno-heat"></div>
          <i v-for="i in 30" :key="'ember'+i" class="inferno-ember" :style="{'--i':i}"></i>
        </template>
        <template v-if="effect.motif === 'sun'">
          <div class="yata-descent">
            <div class="yata-descending-light">
              <div class="mirror-rays"></div><div class="warm-lightfall"></div><div class="solar-corona"></div>
              <i v-for="i in 8" :key="'beam'+i" class="solar-beam" :style="{'--i':i}"></i>
            </div>
            <div class="yata-underside-glow"></div>
            <divine-sprite name="mirror" class="yata-mirror"></divine-sprite>
          </div>
          <div class="rebirth-ripple"></div><div class="rebirth-ripple second"></div>
          <i v-for="i in 16" :key="'light'+i" class="sun-mote" :style="{'--i':i}"></i>
        </template>
        <template v-if="effect.motif === 'moon'">
          <div class="lunar-relic lunar-magatama"></div><div class="lunar-relic lunar-crescent"></div><div class="lunar-relic lunar-full"></div>
          <div class="lunar-current"></div><div class="lunar-current second"></div>
          <i v-for="i in 32" :key="'moment'+i" class="time-suspended-shard" :style="{'--i':i,'--shard-x':((i*37)%100)+'%','--shard-y':((i*23)%100)+'%','--shard-size':(7+i%5*2)+'px'}"></i>
          <div class="lunar-stillness"></div><div class="time-freeze-wave"></div>
        </template>
        <template v-if="effect.motif === 'dragon'">
          <div class="orochi-void"></div><div class="orochi-blood-mist"></div><div class="orochi-forbidden-flash"></div>
          <div class="orochi-dark-art">
            <img class="orochi-dark-portrait" :src="orochiDarkPortrait" alt="">
            <div class="orochi-dark-shroud"></div>
            <div class="orochi-dark-mask-stage">
              <img class="orochi-dark-mask" :src="orochiDarkMask" alt="">
              <img v-for="(fragment,i) in orochiFragments" :key="'fragment'+i" class="orochi-mask-fragment" :style="fragment" :src="orochiDarkMask" alt="">
              <svg class="orochi-mask-cracks" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path class="crack-first" pathLength="1" d="M48 0 L44 21 L51 38 L57 52 L48 64 L42 82 L53 100"/>
                <path class="crack-second" pathLength="1" d="M51 38 L29 42 L0 28 M57 52 L75 60 L100 67 M51 38 L62 27 L74 36 L100 30"/>
                <path class="crack-third" pathLength="1" d="M29 42 L25 57 L0 68 M25 57 L48 64 M75 60 L72 78 L82 100"/>
              </svg>
            </div>
          </div>
        </template>
      </div>
      <i v-if="!cinematic" v-for="i in (effect.index===2 ? 18 : 8)" :key="'dust'+i" class="divine-dust" :style="{'--i':i}"></i>
      <div v-if="!cinematic" class="divine-soft-flash"></div>
      <genesis-impact v-if="stage==='closeup' && effect.index===2" :effect="effect" :duration="duration"></genesis-impact>
    </div>`,
  });
}
if (typeof module !== 'undefined') module.exports = { DIVINE_SKILL1_EYES, divineSkill1EyeUrl, divineBattlePortrait, DIVINE_OROCHI_DARK_PORTRAIT, DIVINE_OROCHI_DARK_MASK, divineOrochiMaskFragments, DIVINE_OROCHI_MASKED_SCENE, DIVINE_OROCHI_MASK_OVERLAY, DIVINE_OROCHI_MASK_CREST, DIVINE_FIELD_SCROLL, DIVINE_SPIRIT_OWL, divineFlameClawLayout, DIVINE_HINO_RED_SLASH, DIVINE_HINO_FIRE_WALL_FRAMES, DIVINE_OROCHI_UNIFIED_SCENE, DIVINE_UZUME_FAN_FRAMES, DIVINE_UZUME_HAGOROMO_POSES, divineUzumeSpiralPetalStyle, divineUzumeHagoromoPoseStyle, DIVINE_SKILL_THEMES, DIVINE_SKILL_CUTINS, DIVINE_SKILL_AWAKENINGS, DIVINE_SKILL_AWAKENING_FRAMES, divineSkillTheme, divineSkillAssetUrls, DIVINE_SPRITES, divineSpriteStyle, divineTransferStyle, divineBladeVolley, divineThunderBranches, divineFieldScrolls, divineThunderSwordStyle, divineSusanooSwordStyle, divineOrochiSealArrivalStyles, divineOrochiSealMarkStyle, divineBeastManifestations };
