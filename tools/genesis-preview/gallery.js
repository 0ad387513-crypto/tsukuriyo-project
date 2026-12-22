'use strict';
const names=["スサノオ","ヤマトタケル","オオクニヌシ","タケミカヅチ","オモイカネ","アメノウズメ","ヒノカグツチ","アマテラス","ツクヨミ","ヤマタノオロチ"];
const lines=["こっからが本気だ！ついて来れるか？","徒党を組んだところで無意味だ","今こそ好機です！皆さん、準備はいいですか？","さあ……終幕の刻だ","これが——最適解です","みんな、見ててね……とっておきだよ","全部、燃やし尽くしてやらあ！","どうか、これで……終わりにしましょう","……刻よ、止まって","我らが真の力見せてやろう！"];
const voiceMs=[3040,3280,4080,2880,2640,3120,3760,3280,2400,4240];
const $=id=>document.getElementById(id);
const frame=$('view');
const paths={
 play:'M7 4L20 12L7 20Z', pause:'M7 5V19M17 5V19',prev:'M5 5V19M19 5L8 12L19 19Z',
 next:'M19 5V19M5 5L16 12L5 19Z',again:'M4 10A8 8 0 1 1 6 17M4 4V10H10',
 sound:'M3 9H7L12 4V20L7 15H3Z M16 8Q20 12 16 16 M19 5Q26 12 19 19',
 mute:'M3 9H7L12 4V20L7 15H3Z M16 9L22 15 M22 9L16 15',
 expand:'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15'
};
function icon(key){
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['play','prev','next'].includes(key)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(key==='pause'?4:1.7)+'" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>';
}
for(const k of ['prev','next','again','expand'])$(k).innerHTML=icon(k);
$('sound').innerHTML=icon('mute');
const nav=document.querySelector('nav');
names.forEach((name,i)=>{
 const button=document.createElement('button');
 button.innerHTML='<img alt="" src="../../kami_illustrations/selection/'+String(i+1).padStart(3,'0')+'.webp"><span>'+name+'</span>';
 button.onclick=()=>choose(i+1);
 nav.append(button);
});
let no=3,scope='full',time=0,total=0,playing=false,loading=true,enabled=false,cc=false;
let shots=[],sounds=[],serial=0,shot=null,stamp=0,raf=0,ended=false;
const labels={cutin:'カットイン',awakening:'開眼',closeup:'発動'};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function resize(){
 frame.style.transform='scale('+($('screen').getBoundingClientRect().width/1280)+')';
}
new ResizeObserver(resize).observe($('screen'));
function schedule(){
 const duration=no===3?3600:no===7?4300:[6,10].includes(no)?4200:2400;
 shots=[];total=0;shot=null;
 function add(stage,ms,hold=0){shots.push({start:total,stage,ms});total+=ms+hold}
 stopSounds();sounds=[];
 function audio(src,at,volume){const a=new Audio();a.preload='none';a.src='../../'+src;a.volume=volume;sounds.push({a,at,started:false})}
 if(scope!=='closeup'){
   add('cutin',voiceMs[no-1]+200);
   audio('sfx/skill2.mp3',0,.22);audio('voices/'+no+'/skill2.mp3',0,.77);
   if(no===1)add('awakening',3000);
 }
 if(scope!=='cutin'){
   if(no===7){audio('sfx/hit.mp3',total+duration*.12,.48);audio('sfx/effect.mp3',total+duration*.54,.32)}
   if(no===10)audio('sfx/dragon_heavy.mp3',total+duration*.82,.35);
   add('closeup',duration,no===10?3200:0);
 }
 $('seek').max=total;
}
function stopSounds(){sounds.forEach(s=>{s.a.pause();s.started=false})}
function syncSound(){
 if(!enabled||!playing)return;
 for(const s of sounds){
   if(time<s.at||s.started)continue;
   s.started=true;
   const offset=(time-s.at)/1000;
   if(offset>=s.a.duration)continue;
   s.a.playbackRate=Number($('speed').value);s.a.currentTime=offset;
   s.a.play().catch(()=>{});
 }
}
function render(){
 if(loading)return;
 const s=shots.filter(item=>item.start<=time).pop();
 const local=clamp(time-s.start,0,s.ms);
 if(shot!==s){
   shot=s;
   // 盤面の絶対座標が必要な場面以外は、表示枠の大きさで直接描画する。
   frame.classList.toggle('native',s.stage==='cutin'||(s.stage==='closeup'&&no>=6));
   frame.contentWindow.setShot(no,s.stage,s.ms,local);
   $('phase').textContent=labels[s.stage];
 }else frame.contentWindow.showTime(local);
 $('subtitle').hidden=!cc||s.stage!=='cutin';
 $('seek').value=time;$('seek').style.setProperty('--fill',(100*time/total)+'%');
 $('time').textContent=(time/1000).toFixed(1)+' / '+(total/1000).toFixed(1)+' 秒';
 syncSound();
}
function tick(now){
 if(!playing)return;
 time=Math.min(total,time+Math.max(0,now-stamp)*Number($('speed').value));stamp=now;
 render();
 if(time>=total){
   if($('mode').value==='all'){choose(no%10+1);return}
   if($('mode').value==='once'){ended=true;pause();return}
   stopSounds();time=0;shot=null;
 }
 raf=requestAnimationFrame(tick);
}
function controls(){
 const btn=playing?'一時停止':'再生';
 $('play').title=btn;$('play').setAttribute('aria-label',btn);
 $('play').innerHTML=$('center').innerHTML=icon(playing?'pause':'play');
}
function pause(){cancelAnimationFrame(raf);playing=false;stopSounds();controls()}
function play(){
 if(loading||playing)return;
 if(ended||time>=total){time=0;shot=null;ended=false}
 playing=true;stamp=performance.now();render();controls();raf=requestAnimationFrame(tick)
}
function toggle(){playing?pause():play()}
function seek(t){
 if(loading)return;
 stopSounds();ended=false;time=clamp(t,0,total);stamp=performance.now();render()
}
async function choose(n,auto=true){
 const ticket=++serial;
 pause();no=n;loading=true;ended=false;time=0;
 $('loading').hidden=false;
 $('name').textContent=names[no-1];$('num').textContent=String(no).padStart(2,'0');
 $('index').textContent=$('num').textContent+' / 10';
 $('subtitle').textContent='「'+lines[no-1]+'」';
 Array.from(nav.children).forEach((el,i)=>el.setAttribute('aria-pressed',i===no-1));
 if(location.protocol.startsWith('http'))history.replaceState(null,'','?kami='+no);
 schedule();
 await frame.contentWindow.prepare(no);
 if(serial!==ticket)return;
 loading=false;$('loading').hidden=true;
 if(auto)play();else{time=600;render();controls()}
}
$('scope').onclick=e=>{
 if(!e.target.dataset.mode)return;
 scope=e.target.dataset.mode;
 for(const b of $('scope').children)b.setAttribute('aria-pressed',b.dataset.mode===scope);
 if(!loading){pause();schedule();time=0;ended=false;play()}
};
$('toggle').onclick=$('play').onclick=toggle;
$('again').onclick=()=>{seek(0);play()};
$('prev').onclick=()=>choose((no+8)%10+1);$('next').onclick=()=>choose(no%10+1);
$('cc').onclick=()=>{cc=!cc;$('cc').setAttribute('aria-pressed',cc);render()};
$('sound').onclick=()=>{
 enabled=!enabled;$('sound').setAttribute('aria-pressed',enabled);$('sound').innerHTML=icon(enabled?'sound':'mute');
 if(enabled){if(scope==='closeup')syncSound();else{seek(0);play()}}else stopSounds()
};
$('speed').onchange=()=>sounds.forEach(s=>s.a.playbackRate=Number($('speed').value));
$('seek').oninput=e=>seek(+e.target.value);
$('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('player').requestFullscreen();
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
document.addEventListener('keydown',e=>{
 if(e.target.matches('select,input')||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();pause();seek(time+(e.key==='ArrowRight'?100:-100))}
});
function start(){
 const n=Number(new URLSearchParams(location.search).get('kami'));
 choose(Number.isInteger(n)&&n>=1&&n<=10?n:3,!matchMedia('(prefers-reduced-motion:reduce)').matches);
}
if(frame.contentWindow.prepare)start();else frame.addEventListener('load',start,{once:true});

