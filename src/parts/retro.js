/* ===== retro pack: monitor extras and small touches ===== */
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* --- monitor: channel knob, static, crash --- */
const stat=el('div','stat'),osd=el('div','osd'),bsod=el('div','bsod');stat.setAttribute('aria-hidden','true');osd.setAttribute('aria-hidden','true');scr.append(stat,osd,bsod);
const CH=[['CH 1 AMBER',''],['CH 2 GREEN','chg'],['CH 3 WHITE','chw']];let chI=0,osdT=0;
function staticBurst(ms){scr.classList.add('static');noise(ms/1000,.06,4000,.4);setTimeout(()=>scr.classList.remove('static'),ms)}
function showOsd(t){osd.textContent=t;osd.classList.add('show');clearTimeout(osdT);osdT=setTimeout(()=>osd.classList.remove('show'),1300)}
function channel(i){wake();chI=i;scr.classList.remove('chg','chw');staticBurst(RM?0:320);if(CH[i][1])scr.classList.add(CH[i][1]);showOsd(CH[i][0])}
{const kc=btn('CH',()=>{if(!pOn)return;channel((chI+1)%CH.length)},'knob chk');kc.id='kCh';kc.setAttribute('aria-label','Change screen colour: amber, green or white');const ks=document.querySelector('.knobs');if(ks)ks.prepend(kc)}
function crash(){if(!pOn||busy)return;bsod.textContent='';bsod.append(el('b',null,' '+PF.os.toUpperCase()+' '));
 ['A problem has been detected and '+PF.os+' has paused to protect your vibes.','','ERROR: COFFEE_LEVEL_CRITICAL (0x0000C0FE)','','* Press any key or tap to restart.'].forEach(t=>{bsod.append(document.createTextNode(t),document.createElement('br'))});
 scr.classList.add('crash');tone(160,.6,.08,'square',90);
 const go=()=>{document.removeEventListener('keydown',go,true);bsod.removeEventListener('click',go);scr.classList.remove('crash');power(false);setTimeout(()=>power(true),900)};
 setTimeout(()=>{document.addEventListener('keydown',go,true);bsod.addEventListener('click',go)},500)}

/* --- screensaver: three modes, starts after 30 s idle --- */
{const MODES=['stars','toasters','pipes'];let mi=+LS.get('ac-ss','0')||0;
 const run=()=>{const W=ss.width=scr.clientWidth,H=ss.height=scr.clientHeight,mode=MODES[mi%3];mi++;LS.set('ac-ss',String(mi%3));
  if(mode==='toasters'){const ts=Array.from({length:9},(_,i)=>({x:Math.random()*W*1.2,y:Math.random()*H-H*.2,s:.8+Math.random()*1.2,k:i%3===0}));let f=0;
   const fr=()=>{f++;sx.fillStyle='#000';sx.fillRect(0,0,W,H);for(const t of ts){t.x-=t.s;t.y+=t.s*.6;if(t.x<-60||t.y>H+40){t.x=W+Math.random()*80;t.y=Math.random()*H*.6-60}
    if(t.k){sx.fillStyle='#C98B4A';sx.fillRect(t.x,t.y,26,22);sx.fillStyle='#E9C08A';sx.fillRect(t.x+3,t.y+3,20,16);continue}
    sx.fillStyle='#BFC5CC';sx.fillRect(t.x,t.y,40,28);sx.fillStyle='#8A9098';sx.fillRect(t.x,t.y+22,40,6);sx.fillStyle='#1E1913';sx.fillRect(t.x+8,t.y-3,10,4);sx.fillRect(t.x+22,t.y-3,10,4);
    const wy=Math.sin(f*.25+t.x*.05)*10;sx.fillStyle='#F4F1EA';sx.beginPath();sx.moveTo(t.x+40,t.y+8);sx.lineTo(t.x+58,t.y+2+wy);sx.lineTo(t.x+40,t.y+18);sx.fill();sx.beginPath();sx.moveTo(t.x,t.y+8);sx.lineTo(t.x-18,t.y+2-wy);sx.lineTo(t.x,t.y+18);sx.fill()}
    raf=requestAnimationFrame(fr)};fr();return}
  if(mode==='pipes'){sx.fillStyle='#000';sx.fillRect(0,0,W,H);const G=18;let p=null,n=0;const cols=['#D9622B','#F2B544','#5DB8BB','#6BC46B','#9B59B6'];
   const fr=()=>{if(!p||Math.random()<.08||n>60){p={x:Math.floor(Math.random()*W/G),y:Math.floor(Math.random()*H/G),d:Math.floor(Math.random()*4),c:cols[Math.floor(Math.random()*5)]};n++;if(n>60){sx.fillStyle='rgba(0,0,0,.6)';sx.fillRect(0,0,W,H);n=0}}
    if(Math.random()<.2){p.d=(p.d+(Math.random()<.5?1:3))%4;sx.fillStyle='#fff';sx.beginPath();sx.arc(p.x*G+G/2,p.y*G+G/2,5,0,7);sx.fill()}
    const [dx,dy]=[[1,0],[0,1],[-1,0],[0,-1]][p.d];const x0=p.x*G+G/2,y0=p.y*G+G/2;p.x+=dx;p.y+=dy;if(p.x<0||p.y<0||p.x*G>W||p.y*G>H){p=null}else{sx.strokeStyle=p.c;sx.lineWidth=7;sx.lineCap='round';sx.beginPath();sx.moveTo(x0,y0);sx.lineTo(p.x*G+G/2,p.y*G+G/2);sx.stroke()}
    raf=setTimeout(()=>requestAnimationFrame(fr),40)};fr();return}
  return 'stars'};
 const orig=startSaver;
 startSaver=function(){if(ssOn||RM||!pOn||busy||!done)return;const W=scr.clientWidth;if(run()==='stars'){orig();return}ssOn=true;ssAt=Date.now();scr.classList.add('saver')};
 const origStop=stopSaver;stopSaver=function(){if(!ssOn)return;if(Date.now()-ssAt<600)return;clearTimeout(raf);origStop()};
 }

/* --- dial-up toast for outbound links --- */
{const box=$('gDialT'),L=$('gDialL'),P=$('gDialP');let T=[];
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="https://"][target="_blank"],a[href^="http://"][target="_blank"]');if(!a)return;
  let host='';try{host=new URL(a.href).host.replace(/^www\./,'')}catch(_){return}
  T.forEach(clearTimeout);T=[];box.hidden=false;L.textContent='ATDT '+host.toUpperCase();P.style.transition='none';P.style.width='0';void P.offsetWidth;P.style.transition='';
  if(live()){for(let i=0;i<6;i++)tone(i%2?1200:2400,.07,.03,'square',0,.2+i*.07);noise(.5,.04,1800,.6,.7)}
  T.push(setTimeout(()=>{L.textContent='CONNECTING AT 56 KBPS...';P.style.width='100%'},300),setTimeout(()=>{L.textContent='CONNECTED TO '+host.toUpperCase()},1800),setTimeout(()=>{box.hidden=true},3400))},true)}

/* --- lamp: flicker when switched on --- */
{const lamp=$('lamp');lamp.addEventListener('click',()=>{if(lamp.getAttribute('aria-pressed')==='true'&&!RM){lamp.classList.remove('flick');void lamp.offsetWidth;lamp.classList.add('flick')}});
 lamp.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&lamp.getAttribute('aria-pressed')==='true'&&!RM){lamp.classList.remove('flick');void lamp.offsetWidth;lamp.classList.add('flick')}})}

/* --- disk box write-protect switch --- */
{const low=document.querySelector('.comp.low .dbox:last-child');if(low){const wp=document.createElement('button');wp.type='button';wp.className='dbox wp';wp.style.setProperty('--bc','#7FCFCF');wp.id='wpBtn';wp.setAttribute('aria-pressed','false');wp.setAttribute('aria-label','Write-protect off');wp.innerHTML='WRITE-PROTECT<b>OFF</b>';low.replaceWith(wp);
  wp.addEventListener('click',()=>{const v=wp.getAttribute('aria-pressed')!=='true';wp.setAttribute('aria-pressed',v);wp.innerHTML='WRITE-PROTECT<b>'+(v?'ON':'OFF')+'</b>';wp.setAttribute('aria-label','Write-protect '+(v?'on':'off'));click();tone(v?1200:800,.05,.04,'square')})}
 const ins=insertDisk;insertDisk=async function(i,src){const wp=$('wpBtn');if(wp&&wp.getAttribute('aria-pressed')==='true'){wake();tone(300,.25,.06,'square');tone(220,.3,.06,'square',0,.25);await untilReady();
  openApp('WRITE PROTECTED',b=>{b.append(el('p',null,'DISK ERROR: This drive refuses write-protected disks.'),el('p',null,'(A real drive would read it. This one is stubborn.)'),el('p',null,'Flip WRITE-PROTECT to OFF on the disk shelf, then try again.'))});return}
  return ins(i,src)}}

/* --- clickable keyboard: clicked keys type into the terminal --- */
{const kb=$('kbd');let caps=false,shift=false;
 const SH={'1':'!','2':'@','3':'#','4':'$','5':'%','6':'^','7':'&','8':'*','9':'(','0':')','-':'_','=':'+','[':'{',']':'}',';':':',"'":'"',',':'<','.':'>','/':'?','`':'~','\\':'|'};
 kb.addEventListener('click',e=>{const k=e.target.closest('.k');if(!k||!kb.contains(k))return;const id=k.dataset.k||'';wake();hit(id);
  if(!pOn||!done){return}
  if(scr.classList.contains('app'))closeApp();
  const lo=id.toLowerCase();
  if(lo==='enter'){click();$('tf').requestSubmit?$('tf').requestSubmit():$('tf').dispatchEvent(new Event('submit',{cancelable:true}));return}
  if(lo==='backspace'||lo==='bksp'){cmd.value=cmd.value.slice(0,-1);key();cmd.dispatchEvent(new Event('input'));return}
  if(lo==='shift'){shift=!shift;k.classList.toggle('lit',shift);key();return}
  if(lo==='capslock'||lo==='caps'){caps=!caps;k.classList.toggle('lit',caps);key();return}
  let ch=lo===' '||lo==='space'||lo===''?' ':id.length===1?id:'';
  if(!ch){key();return}
  if(/[a-z]/i.test(ch))ch=(caps!==shift)?ch.toUpperCase():ch.toLowerCase();else if(shift&&SH[ch])ch=SH[ch];
  if(shift){shift=false;kb.querySelectorAll('.k.lit').forEach(x=>{if(/shift/i.test(x.dataset.k))x.classList.remove('lit')})}
  if(cmd.value.length<80){cmd.value+=ch;cmd.dispatchEvent(new Event('input'))}key();
  const r=scr.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)scr.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})});
 kb.removeAttribute('aria-hidden');kb.setAttribute('role','group');kb.setAttribute('aria-label','On-screen keyboard: click keys to type in the terminal');}

/* --- typewriter ding on the terminal --- */
{let rung=false;cmd.addEventListener('input',()=>{if(cmd.value.length>=28&&!rung){rung=true;tone(2093,.5,.04,'sine');tone(4186,.25,.015,'sine')}if(cmd.value.length<5)rung=false});
 $('tf').addEventListener('submit',()=>{rung=false;noise(.18,.05,3200,1.2);tone(2093,.45,.035,'sine',0,.15)})}

/* --- tear-off calendar: once a day, yesterday's page comes off --- */
{const c=document.querySelector('.cal');const today=new Date().toDateString();
 if(c&&!RM&&LS.get('ac-tear','')!==today&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();LS.set('ac-tear',today);
  const y=new Date(Date.now()-864e5),pg=el('div','tearpg');pg.setAttribute('aria-hidden','true');pg.append(el('span','cm',y.toLocaleString('en',{month:'short'}).toUpperCase()),el('span','cd',String(y.getDate())));c.append(pg);
  setTimeout(()=>{pg.classList.add('go');noise(.3,.06,2600,.8)},900);setTimeout(()=>pg.remove(),2400)},{threshold:.7});io.observe(c)}}

/* --- terminal commands --- */
Object.assign(C,{crash:()=>{line('Uh oh.');setTimeout(crash,400)},channel:()=>{channel((chI+1)%CH.length);line(CH[chI][0])}});
{const h=C.help;C.help=()=>{h();line('Fun:');line('  channel    switch screen colour');line('  fortune    ask the 8-ball');line('  crash      do not type this')}}
