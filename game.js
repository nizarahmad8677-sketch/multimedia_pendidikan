const $=s=>document.querySelector(s),st=$('#stage'),K={};
const A=n=>`assets/${n}.svg`,V=A('vga'),C=A('cpu'),B=A('virus'),R=A('lag');
const chars=l=>`<div class="chars">${l.map(s=>`<img src="${s}" alt="">`).join('')}</div>`;
const shuf=a=>[...a].sort(()=>Math.random()-.5);let mute=0,S,tm,raf,cur='';
const au={};['loby','stage','platformer','boss'].forEach(n=>{const a=new Audio(`assets/audio/${n}.mp3`);a.loop=true;a.volume=.45;au[n]=a});
function music(n){if(cur&&cur!==n)au[cur].pause();if(cur!==n){cur=n;au[n].currentTime=0}au[n].muted=mute;au[n].play().catch(()=>{})}
const resume=()=>{if(cur&&au[cur].paused)au[cur].play().catch(()=>{})};addEventListener('pointerdown',resume);addEventListener('keydown',resume);
const snd=(f,d=.12)=>{if(mute)return;try{const a=snd.a||(snd.a=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.type='square';g.gain.value=.05;o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}};
const LV=[
{t:'sort',n:'Kenalan dulu!',ch:[V,C],cats:['VGA','CPU'],intro:['Halo teman-teman! Kenalin, aku VGA!','Aku adalah otak dari komputer atau laptopmu!','Bedanya, CPU berpikir keras untuk semua sistem, VGA fokus ke grafis! Siapa yang mengerjakan tugas ini? (Tombol 1 / 2 juga bisa)'],
cards:[['Menampilkan visual ke layar',0],['Mengatur dan memproses semua data',1],['Membuat game & animasi kelihatan indah',0],['Otak dari komputer',1],['Memproses video dan grafis',0],['Berpikir untuk semua sistem',1]]},
{t:'mem',n:'Kartu Ingatan',ch:[V,C,B],intro:['Waduh! Bug Virus mengacak kartu ingatan kami!','Cocokkan pasangan yang berhubungan. Makin sedikit langkah, makin banyak bintang!']},
{t:'plat',n:'Lari Lompat!',ch:[V,B],intro:['Bug Virus berkeliaran di kelas! Bantu VGA mengumpulkan semua yang MILIK VGA.','Gerak: tombol ◀ ▶ (atau panah / A D). Lompat: ⬆ (atau spasi / W).','Injak Bug Virus dari atas untuk mengalahkannya. Jangan ambil milik CPU!']},
{t:'sort',n:'Seri & Brand',ch:[V,C,B],v:B,cats:['VGA (GPU)','CPU','Keduanya'],intro:['Inget ya, semakin tinggi seri kami, komputer makin lancar jaya, no lag-lag club!','Bug Virus ikut mengacau. Jawab cepat sebelum waktu habis!','Catatan: Intel & AMD bikin CPU, NVIDIA & AMD bikin VGA.'],
cards:[['RTX',0],['Core i7',1],['RX',0],['Ryzen 7',1],['NVIDIA',0],['Intel',1],['AMD',2],['Radeon',0],['Core i5',1]]},
{t:'boss',n:'BOSS: Raja Lag',ch:[V,C,R],intro:['Hahaha! Aku Raja Lag! Komputer kalian akan kubuat lemot selamanya!','Jangan asal beli, pelajari dulu biar gak salah pilih! Jawab benar untuk menyerang Raja Lag!']}];
const BQ=[['Siapa yang fokus mengolah grafis?',['VGA','CPU','Keyboard'],0],['Siapa "otak" komputer?',['VGA','CPU','Monitor'],1],['RTX adalah seri dari...',['CPU','VGA','RAM'],1],['Core i7 adalah seri dari...',['CPU','VGA','Mouse'],0],['Saat main game berat, VGA dan CPU...',['Tidur','Kerja keras bersama','Dimatikan'],1],['Semakin tinggi seri, komputer makin...',['Lemot','Lancar','Mati'],1],['Brand yang bikin CPU dan VGA sekaligus?',['Intel','NVIDIA','AMD'],2],['Sebelum beli komputer sebaiknya...',['Asal pilih','Pelajari kebutuhan','Pilih termurah'],1]];
const save=()=>localStorage.setItem('vgacpu',S.unlocked);
function hud(){$('#hud').hidden=0;$('#lvl').textContent=`Level ${S.l+1}/${LV.length}`;$('#hearts').textContent='❤️'.repeat(Math.max(S.hp,0))+'🖤'.repeat(3-Math.max(S.hp,0));$('#score').textContent=`⭐ ${S.score}`}
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
$('#mu').onclick=e=>{mute=!mute;e.target.textContent=mute?'🔇':'🔊';Object.values(au).forEach(a=>a.muted=mute)};
addEventListener('keydown',e=>{if(!S)return;if(S.mode=='sort'){const b=$(`.cat[data-i="${+e.key-1}"]`);b&&!b.disabled&&b.click()}if(S.mode=='plat'){K[e.code]=1;if(/Space|Arrow/.test(e.code))e.preventDefault()}});
addEventListener('keyup',e=>K[e.code]=0);
function clean(){clearInterval(tm);cancelAnimationFrame(raf);S.mode=''}
function title(){music('loby');S={unlocked:+localStorage.getItem('vgacpu')||0,score:0,hp:3,l:0,mode:''};clean();$('#hud').hidden=1;
st.innerHTML=`<div class="box">${chars([V,C,B])}<h1>VGA & CPU Quest</h1><p>Lawan Bug Virus dan Raja Lag bersama tim impian VGA & CPU!</p><button id="go">▶ MULAI</button><button id="map">🗺 Pilih Level</button></div>`;
$('#go').onclick=()=>{S.score=0;start(0)};$('#map').onclick=lvlMap}
function lvlMap(){st.innerHTML=`<div class="box"><h1>Peta Level</h1><div class="map">${LV.map((x,i)=>`<button ${i>S.unlocked?'disabled':''} data-i="${i}" title="${x.n}">${i>S.unlocked?'🔒':i+1}</button>`).join('')}</div><button id="b">← Kembali</button></div>`;
document.querySelectorAll('.map button').forEach(b=>b.onclick=()=>{S.score=0;start(+b.dataset.i)});$('#b').onclick=title}
function start(i){clean();S.l=i;S.hp=3;S.i=0;S.ok=0;S.combo=0;S.d=0;story()}
function story(){hud();const L=LV[S.l];music(L.t=='plat'?'platformer':L.t=='boss'?'boss':'stage');st.innerHTML=`<div class="box"><h2>${L.n}</h2>${chars(L.ch)}<div class="bubble">${L.intro[S.d]}</div><button id="nx">${S.d<L.intro.length-1?'Lanjut ▶':'MAIN! 🎮'}</button></div>`;
$('#nx').onclick=()=>{snd(660);if(S.d++<L.intro.length-1)story();else({sort,mem,plat,boss})[L.t]()}}
function sort(){S.mode='sort';S.q=shuf(LV[S.l].cards);S.i=0;S.ok=0;S.combo=0;sq()}
function sq(){hud();const L=LV[S.l];if(S.i>=S.q.length)return win(S.ok==S.q.length?3:S.ok>=S.q.length-2?2:1,`Benar ${S.ok} dari ${S.q.length}.`);const c=S.q[S.i];let t=100;
st.innerHTML=`<div class="box rel">${L.v?`<img class="vill" src="${L.v}" alt="">`:''}<div>Soal ${S.i+1}/${S.q.length} ${S.combo>1?`🔥 Combo x${S.combo}`:''}</div><div class="bar"><i id="tb"></i></div><div class="card" id="cd">${c[0]}</div><div class="fb" id="fb">Ini milik siapa?</div>${L.cats.map((x,i)=>`<button class="cat c${i}" data-i="${i}">${x}</button>`).join('')}</div>`;
clearInterval(tm);tm=setInterval(()=>{$('#tb').style.width=(t-=1)+'%';if(t<=0)ans(-1)},150);
document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>ans(+b.dataset.i))}
function ans(i){clearInterval(tm);const c=S.q[S.i],cd=$('#cd'),ok=i===c[1];document.querySelectorAll('.cat').forEach(b=>b.disabled=1);
if(ok){S.combo++;S.score+=10*S.combo;S.ok++;snd(880);cd.classList.add('good');$('#fb').textContent='✅ Benar! Mantap!'}
else{S.combo=0;S.hp--;snd(160,.3);cd.classList.add('bad');$('#fb').textContent=`❌ Yang benar: ${LV[S.l].cats[c[1]]}`}
hud();setTimeout(()=>{if(S.hp<=0)return over();S.i++;sq()},1100)}
function mem(){S.mode='mem';hud();const P=[['Otak komputer','CPU'],['Fokus ke grafis','VGA'],['RTX','GeForce'],['Core i7','Intel'],['Ryzen 7','AMD CPU'],['Santai saat idle','Idle']];
S.deck=shuf(P.flatMap((p,i)=>[{i,t:p[0]},{i,t:p[1]}]));S.open=[];S.done=0;S.moves=0;S.lock=0;
st.innerHTML=`<div class="box"><div class="bubble">Langkah: <b id="mv">0</b></div><div class="grid">${S.deck.map((c,k)=>`<button class="mc" data-k="${k}">❓</button>`).join('')}</div></div>`;
document.querySelectorAll('.mc').forEach(b=>b.onclick=()=>flip(b))}
function flip(b){if(S.lock||b.classList.contains('up'))return;const c=S.deck[+b.dataset.k];b.classList.add('up');b.textContent=c.t;snd(500,.06);S.open.push([b,c]);if(S.open.length<2)return;
S.moves++;$('#mv').textContent=S.moves;const[[b1,c1],[b2,c2]]=S.open;S.open=[];
if(c1.i===c2.i){b1.classList.add('ok');b2.classList.add('ok');snd(880);S.score+=20;hud();if(++S.done==6)setTimeout(()=>win(S.moves<=10?3:S.moves<=14?2:1,`Selesai dalam ${S.moves} langkah!`),700)}
else{S.lock=1;snd(160,.2);setTimeout(()=>{[b1,b2].forEach(x=>{x.classList.remove('up');x.textContent='❓'});S.lock=0},900)}}
function plat(){S.mode='plat';hud();st.innerHTML=`<div class="box"><div class="bubble">Misi: kumpulkan 5 item milik <b>VGA</b>! Terkumpul: <b id="got">0</b>/5</div><canvas id="cv" width="800" height="400"></canvas><div class="pad"><button id="bl">◀</button><button id="bj">⬆ LOMPAT</button><button id="br">▶</button></div></div>`;
const cv=$('#cv'),x=cv.getContext('2d'),vi=new Image(),bi=new Image();vi.src=V;bi.src=B;
[['bl','ArrowLeft'],['bj','Space'],['br','ArrowRight']].forEach(([id,k])=>{const b=$('#'+id);b.onpointerdown=e=>{e.preventDefault();K[k]=1};['onpointerup','onpointerleave','onpointercancel'].forEach(ev=>b[ev]=()=>K[k]=0)});
const P=[[0,360,800,40],[110,280,150,14],[330,220,150,14],[540,280,150,14],[640,160,140,14],[40,170,150,14]];
const items=[['RTX',185,250,1],['Core i7',405,190,0],['RX',615,250,1],['GeForce',710,130,1],['Ryzen 7',115,140,0],['Radeon',60,330,1],['Render',450,330,1],['Intel Core',770,330,0]].map(a=>({t:a[0],x:a[1],y:a[2],ok:a[3],on:1}));
const p={x:30,y:300,w:40,h:52,vx:0,vy:0,g:0,inv:0},v={x:500,y:320,w:40,h:40,d:-1,on:1,rt:0};let got=0;
(function loop(){if(S.mode!='plat')return;
p.vx=(K.ArrowLeft||K.KeyA?-5:0)+(K.ArrowRight||K.KeyD?5:0);if((K.Space||K.ArrowUp||K.KeyW)&&p.g){p.vy=-14;p.g=0;snd(520,.08)}
p.vy+=.7;const pb=p.y+p.h;p.x=Math.max(0,Math.min(800-p.w,p.x+p.vx));p.y+=p.vy;p.g=0;
P.forEach(q=>{if(p.vy>=0&&p.x+p.w>q[0]&&p.x<q[0]+q[2]&&p.y+p.h>=q[1]&&pb<=q[1]+2){p.y=q[1]-p.h;p.vy=0;p.g=1}});
if(v.on){v.x+=v.d*2.2;if(v.x<300||v.x>760)v.d*=-1}else if(--v.rt<=0){v.on=1;v.x=700}
if(p.inv>0)p.inv--;
items.forEach(i=>{if(i.on&&Math.abs(p.x+20-i.x)<50&&Math.abs(p.y+26-i.y)<36){i.on=0;if(i.ok){got++;S.score+=25;snd(900);$('#got').textContent=got}else{S.hp--;snd(160,.3)}hud()}});
if(v.on&&p.x+p.w>v.x&&p.x<v.x+v.w&&p.y+p.h>v.y&&p.y<v.y+v.h){if(p.vy>0&&pb<=v.y+14){v.on=0;v.rt=180;p.vy=-10;S.score+=30;snd(700);hud()}else if(!p.inv){S.hp--;p.inv=90;snd(160,.3);hud()}}
if(S.hp<=0){clean();return over()}if(got>=5){const h=S.hp;clean();return win(h==3?3:h==2?2:1,'Semua item VGA terkumpul!')}
x.fillStyle='#f3e7cf';x.fillRect(0,0,800,400);x.fillStyle='#2e5b45';x.fillRect(500,40,260,110);x.fillStyle='#8a5a2b';x.fillRect(0,360,800,40);
P.slice(1).forEach(q=>{x.fillStyle='#6b4423';x.fillRect(q[0],q[1],q[2],q[3])});
x.font='bold 15px sans-serif';x.textAlign='center';items.forEach(i=>{if(!i.on)return;x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=3;x.beginPath();x.roundRect(i.x-38,i.y-16,76,32,8);x.fill();x.stroke();x.fillStyle='#000';x.fillText(i.t,i.x,i.y+5)});
if(v.on)x.drawImage(bi,v.x,v.y,v.w,v.h);if(!p.inv||p.inv%10<5)x.drawImage(vi,p.x,p.y,p.w,p.h);
raf=requestAnimationFrame(loop)})()}
function boss(){S.mode='boss';S.bhp=5;S.q=shuf(BQ);S.i=0;bq()}
function bq(){hud();if(S.i>=S.q.length){S.q=shuf(BQ);S.i=0}const q=S.q[S.i],o=shuf(q[1].map((t,j)=>[t,j==q[2]]));let t=100;
st.innerHTML=`<div class="box"><div class="arena"><div><img id="pl" src="${V}" alt=""><div>Kamu</div></div><div><img class="boss" id="bs" src="${R}" alt=""><div class="hpb"><i style="width:${S.bhp*20}%"></i></div></div></div><div class="bar"><i id="tb"></i></div><div class="bubble">${q[0]}</div><div id="fb" class="fb"></div>${o.map(a=>`<button class="opt" data-ok="${+a[1]}">${a[0]}</button>`).join('')}</div>`;
clearInterval(tm);tm=setInterval(()=>{$('#tb').style.width=(t-=1)+'%';if(t<=0)bans(0)},150);document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>bans(+b.dataset.ok))}
function bans(ok){clearInterval(tm);document.querySelectorAll('.opt').forEach(b=>b.disabled=1);
if(ok){S.bhp--;S.score+=30;snd(880);$('#bs').classList.add('hit');$('#fb').textContent='💥 Serangan kena Raja Lag!'}else{S.hp--;snd(160,.3);$('#pl').classList.add('hit');$('#fb').textContent='😈 Raja Lag membalas! Lag...'}
hud();setTimeout(()=>{if(S.bhp<=0)return win(S.hp==3?3:S.hp==2?2:1,'Raja Lag dikalahkan!');if(S.hp<=0)return over();S.i++;bq()},1100)}
function over(){clean();music('loby');st.innerHTML=`<div class="box"><h1>Game Over 💥</h1>${chars([V,C,B])}<div class="bubble">Nyawa habis! Pelajari lagi lalu coba ulang ya!</div><button id="r">🔁 Coba Lagi</button><button id="m">Menu</button></div>`;$('#r').onclick=()=>{S.score=0;start(S.l)};$('#m').onclick=title}
function win(s,msg){clean();music('loby');const last=S.l==LV.length-1;if(!last&&S.l+1>S.unlocked){S.unlocked=S.l+1;save()}snd(1040,.4);
st.innerHTML=`<div class="box"><h1>${last?'🏆 TAMAT!':'Level Selesai!'}</h1><div class="stars">${'⭐'.repeat(s)}${'☆'.repeat(3-s)}</div>${chars([V,C])}<div class="bubble">${last?'CPU yang cerdas + VGA yang hebat = komputer idaman! Skor akhir: '+S.score+'. Sampai jumpa di kelas Informatika berikutnya! Dadahh!':`${msg} Skor: ${S.score}.`}</div>${last?'<button id="m">Main Lagi</button>':'<button id="n">Level Berikutnya ▶</button>'}</div>`;
if(last)$('#m').onclick=title;else $('#n').onclick=()=>start(S.l+1)}
title();
