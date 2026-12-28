/* Ina TechFM Christmas Overlay (Performance-Optimized). Auto-runs 1 Dec to 1 Jan. Add ?xmas=1 to force on. */
(function(){
var CFG={start:[11,1],end:[0,2],snow:true,lights:true,sleigh:true,countdown:true,gift:true,
wishes:['🎉 Merry Christmas from all of us at Ina TechFM!','🌟 Wishing you a bright, safe and prosperous New Year.','🎅 Our 24×7 teams keep your facilities running through the holidays.','❄ Warm wishes from 3,000+ professionals across 55+ cities.']};
CFG.endpoint='/api/xmas-greeting';(function(u){for(var k in u)CFG[k]=u[k]})(window.INA_XMAS_CONFIG||{});
var host,cv,raf,tm,tm2,ac,wi=0,snowOn=true,rsFn,visFn;
function inSeason(){var n=new Date(),y=n.getFullYear(),s=new Date(y,CFG.start[0],CFG.start[1]),e=new Date(y+(n>=s?1:0),CFG.end[0],CFG.end[1]);
 var s2=new Date(y-1,CFG.start[0],CFG.start[1]),e2=new Date(y,CFG.end[0],CFG.end[1]);return (n>=s&&n<e)||(n>=s2&&n<e2)}
var TT=[],E=['🎁','⭐','🍬','❄','🔔','🎄'];
function rain(r,n){for(var i=0;i<n;i++)(function(){var s=document.createElement('span'),d=2+Math.random()*1.6;s.textContent=E[Math.floor(Math.random()*6)];
 s.style.cssText='position:fixed;top:-40px;left:'+Math.random()*96+'%;font-size:'+(16+Math.random()*12)+'px;pointer-events:none;will-change:transform;transition:transform '+d+'s ease-in '+Math.random()*.7+'s;';r.appendChild(s);
 requestAnimationFrame(function(){requestAnimationFrame(function(){s.style.transform='translate3d(0,'+(innerHeight+80)+'px,0) rotate('+Math.random()*540+'deg)'})});TT.push(setTimeout(function(){s.remove()},(d+1)*1000))})()}
var SANTA=`<svg viewBox="0 -14 120 184" width="108" xmlns="http://www.w3.org/2000/svg"><ellipse cx="60" cy="163" rx="32" ry="4" fill="#000" opacity=".15"/><g class="bob"><g class="lg l"><rect x="41" y="118" width="16" height="24" rx="6" fill="#b3122b"/><rect x="38" y="132" width="21" height="7" rx="3.5" fill="#fff"/><path d="M38 137 h21 v11 a6 6 0 0 1 -6 6 h-13 a6 6 0 0 1 -2 -6z" fill="#2b2020"/></g><g class="lg r"><rect x="63" y="118" width="16" height="24" rx="6" fill="#b3122b"/><rect x="61" y="132" width="21" height="7" rx="3.5" fill="#fff"/><path d="M61 137 h21 v11 a6 6 0 0 1 -6 6 h-13 a6 6 0 0 1 -2 -6z" fill="#2b2020"/></g><path d="M32 84 C32 64 88 64 88 84 L99 130 C99 142 21 142 21 130Z" fill="#d8142f"/><path d="M76 72 C86 74 88 80 88 84 L99 126 L80 126Z" fill="#a80f25" opacity=".3"/><rect x="19" y="126" width="82" height="13" rx="6.5" fill="#fff"/><rect x="56" y="72" width="8" height="55" fill="#fff"/><rect x="24" y="100" width="72" height="11" fill="#222"/><rect x="51" y="97" width="18" height="17" rx="3" fill="#f6c542" stroke="#d49a1a" stroke-width="2"/><rect x="55" y="101" width="10" height="9" rx="1.5" fill="#222"/><path d="M31 88 L22 110" stroke="#d8142f" stroke-width="17" stroke-linecap="round"/><circle cx="21" cy="113" r="9.5" fill="#fff"/><circle cx="21" cy="118" r="7.5" fill="#222"/><g class="arm"><path d="M89 88 L104 64" stroke="#d8142f" stroke-width="17" stroke-linecap="round"/><circle cx="105" cy="61" r="9.5" fill="#fff"/><circle cx="106" cy="55" r="7.5" fill="#222"/></g><circle cx="38" cy="56" r="4.5" fill="#f2bf92"/><circle cx="82" cy="56" r="4.5" fill="#f2bf92"/><circle cx="60" cy="54" r="22" fill="#f7cfa6"/><path d="M38 64 C33 90 48 104 60 106 C72 104 87 90 82 64 C76 70 68 72 60 72 C52 72 44 70 38 64Z" fill="#fff" stroke="#e3e3e3" stroke-width="1.5"/><path d="M54 83 Q60 89 66 83" stroke="#a5222b" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M60 64 C52 57 41 61 39 70 C47 73 56 71 60 67 C64 71 73 73 81 70 C79 61 68 57 60 64Z" fill="#fff" stroke="#e3e3e3" stroke-width="1.5"/><circle cx="60" cy="61" r="5" fill="#f0a080"/><circle cx="45" cy="60" r="5" fill="#ff9aa2" opacity=".55"/><circle cx="75" cy="60" r="5" fill="#ff9aa2" opacity=".55"/><circle cx="51" cy="54" r="3" fill="#222"/><circle cx="69" cy="54" r="3" fill="#222"/><circle cx="52" cy="53" r="1" fill="#fff"/><circle cx="70" cy="53" r="1" fill="#fff"/><path d="M44 47 Q51 42 57 47M63 47 Q69 42 76 47" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M36 36 C32 8 52 -8 76 -6 C94 -4 100 14 102 34 L92 40Z" fill="#d8142f"/><rect x="31" y="30" width="64" height="15" rx="7.5" fill="#fff" stroke="#e3e3e3" stroke-width="1.2"/><circle cx="103" cy="38" r="8.5" fill="#fff" stroke="#e3e3e3" stroke-width="1.2"/></g></svg>`;
var SLEIGH=`<svg viewBox="0 0 410 140" width="250" xmlns="http://www.w3.org/2000/svg"><path d="M146 64 Q200 80 247 82 M146 68 Q250 96 357 82" stroke="#7a4a24" stroke-width="1.8" fill="none"/><g transform="translate(212,72)"><path d="M-30 -4 q-8 -4 -10 2 q4 6 12 4z" fill="#f4e6d0"/><g class="dl dA"><path d="M-22 8 L-36 24 L-46 36" stroke="#6e4526" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-47" cy="38" r="4" fill="#2b2020"/></g><g class="dl dB"><path d="M-14 8 L-14 26 L-10 40" stroke="#5b3a20" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-10" cy="42" r="4" fill="#2b2020"/></g><ellipse cx="0" cy="0" rx="33" ry="16" fill="#9a6538"/><ellipse cx="3" cy="8" rx="24" ry="7" fill="#d2a374"/><g class="dl dB"><path d="M20 8 L34 22 L44 34" stroke="#5b3a20" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="45" cy="36" r="4" fill="#2b2020"/></g><g class="dl dA"><path d="M24 8 L22 26 L28 40" stroke="#6e4526" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="29" cy="42" r="4" fill="#2b2020"/></g><path d="M22 -8 L34 -34 L46 -28 L36 6Z" fill="#9a6538"/><path d="M26 -12 L36 10" stroke="#c8102e" stroke-width="5"/><circle cx="35" cy="10" r="4.5" fill="#f6c542"/><path d="M40 -40 L36 -62 M36 -62 L27 -66 M37 -52 L47 -62 M43 -40 L50 -58 M50 -58 L58 -60" stroke="#d9b98a" stroke-width="3.2" stroke-linecap="round" fill="none"/><ellipse cx="44" cy="-30" rx="13" ry="10" transform="rotate(18 44 -30)" fill="#9a6538"/><ellipse cx="55" cy="-24" rx="8" ry="6" transform="rotate(18 55 -24)" fill="#b98556"/><ellipse cx="38" cy="-40" rx="3.5" ry="7" transform="rotate(-25 38 -40)" fill="#9a6538"/><circle cx="61" cy="-22" r="4.8" fill="#e0243f"/><circle cx="61" cy="-22" r="8" fill="#ff4d6d" opacity=".3"/><circle cx="46" cy="-33" r="2.3" fill="#222"/><circle cx="46.8" cy="-33.8" r=".8" fill="#fff"/></g><g transform="translate(322,72)"><path d="M-30 -4 q-8 -4 -10 2 q4 6 12 4z" fill="#f4e6d0"/><g class="dl dA"><path d="M-22 8 L-36 24 L-46 36" stroke="#6e4526" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-47" cy="38" r="4" fill="#2b2020"/></g><g class="dl dB"><path d="M-14 8 L-14 26 L-10 40" stroke="#5b3a20" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-10" cy="42" r="4" fill="#2b2020"/></g><ellipse cx="0" cy="0" rx="33" ry="16" fill="#9a6538"/><ellipse cx="3" cy="8" rx="24" ry="7" fill="#d2a374"/><g class="dl dB"><path d="M20 8 L34 22 L44 34" stroke="#5b3a20" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="45" cy="36" r="4" fill="#2b2020"/></g><g class="dl dA"><path d="M24 8 L22 26 L28 40" stroke="#6e4526" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="29" cy="42" r="4" fill="#2b2020"/></g><path d="M22 -8 L34 -34 L46 -28 L36 6Z" fill="#9a6538"/><path d="M26 -12 L36 10" stroke="#c8102e" stroke-width="5"/><circle cx="35" cy="10" r="4.5" fill="#f6c542"/><path d="M40 -40 L36 -62 M36 -62 L27 -66 M37 -52 L47 -62 M43 -40 L50 -58 M50 -58 L58 -60" stroke="#d9b98a" stroke-width="3.2" stroke-linecap="round" fill="none"/><ellipse cx="44" cy="-30" rx="13" ry="10" transform="rotate(18 44 -30)" fill="#9a6538"/><ellipse cx="55" cy="-24" rx="8" ry="6" transform="rotate(18 55 -24)" fill="#b98556"/><ellipse cx="38" cy="-40" rx="3.5" ry="7" transform="rotate(-25 38 -40)" fill="#9a6538"/><circle cx="61" cy="-22" r="4.8" fill="#e0243f"/><circle cx="61" cy="-22" r="8" fill="#ff4d6d" opacity=".3"/><circle cx="46" cy="-33" r="2.3" fill="#222"/><circle cx="46.8" cy="-33.8" r=".8" fill="#fff"/></g><g transform="translate(24,62)"><path d="M-6 52 L98 52 Q118 52 122 32 Q124 24 116 22" stroke="#f6c542" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 52 V38 M84 52 V38" stroke="#f6c542" stroke-width="4"/><ellipse cx="6" cy="2" rx="20" ry="22" fill="#a9733f"/><path d="M-6 -14 q10 -10 22 -2" stroke="#6e4526" stroke-width="3" fill="none"/><rect x="-4" y="-14" width="14" height="13" rx="2" fill="#1f9d5a" transform="rotate(-12 3 -8)"/><rect x="1" y="-14" width="3" height="13" fill="#f6c542" transform="rotate(-12 3 -8)"/><path d="M4 8 L104 8 Q118 10 122 28 Q100 44 60 44 L14 44 Q2 36 4 8Z" fill="#d8142f" stroke="#f6c542" stroke-width="3" stroke-linejoin="round"/><path d="M18 30 Q60 38 104 26" stroke="#f6c542" stroke-width="3" fill="none"/><path d="M8 16 L100 16" stroke="#a80f25" stroke-width="2" opacity=".5"/><g transform="translate(58,0)"><path d="M-16 8 C-16 -6 16 -6 16 8Z" fill="#d8142f"/><circle cx="0" cy="-12" r="11" fill="#f7cfa6"/><path d="M-11 -8 C-12 6 -4 12 0 12 C4 12 12 6 11 -8 C7 -2 3 -1 0 -1 C-3 -1 -7 -2 -11 -8Z" fill="#fff"/><path d="M0 -8 C-4 -11 -9 -9 -10 -6 C-6 -4 -2 -5 0 -7 C2 -5 6 -4 10 -6 C9 -9 4 -11 0 -8Z" fill="#fff"/><circle cx="0" cy="-10" r="2.6" fill="#f0a080"/><circle cx="-4.5" cy="-14" r="1.7" fill="#222"/><circle cx="4.5" cy="-14" r="1.7" fill="#222"/><path d="M-11 -17 C-11 -32 2 -38 14 -34 C20 -32 24 -26 28 -16 C20 -20 12 -20 10 -17Z" fill="#d8142f" transform="translate(-2,0)"/><rect x="-13" y="-22" width="28" height="8" rx="4" fill="#fff"/><circle cx="29" cy="-18" r="5" fill="#fff"/><path d="M14 6 L40 -2" stroke="#d8142f" stroke-width="9" stroke-linecap="round"/><circle cx="43" cy="-3" r="5" fill="#222"/></g></g></svg>`;
function extras(r,rm){
 var st=document.createElement('style');st.textContent=
 '.santa{position:fixed;left:0;bottom:10px;width:108px;transform:translate3d(-160px,0,0);pointer-events:auto;cursor:pointer;will-change:transform}'+
 '.santa svg,.sl svg{width:100%;height:auto;display:block}'+
 '.lg{transform-box:fill-box;transform-origin:50% 0}.arm{transform-origin:89px 88px}.dl{transform-box:fill-box;transform-origin:50% 0}.dA{animation:gal .55s ease-in-out infinite alternate}.dB{animation:gal .55s ease-in-out infinite alternate-reverse}@keyframes gal{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}'+
 '.santa.walk .lg.l{animation:step .45s ease-in-out infinite alternate}.santa.walk .lg.r{animation:step .45s ease-in-out infinite alternate-reverse}'+
 '@keyframes step{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}'+
 '.santa.walk .bob{animation:sbob .45s ease-in-out infinite alternate}@keyframes sbob{to{transform:translateY(-4px)}}'+
 '.santa.wave .arm{animation:wv .55s ease-in-out infinite alternate}@keyframes wv{from{transform:rotate(-22deg)}to{transform:rotate(16deg)}}'+
 '.bub{position:absolute;bottom:100%;left:50%;transform:translateX(-50%) scale(.6);opacity:0;transition:transform .25s,opacity .25s;background:#fff;color:#c8102e;font-weight:700;font-size:13px;padding:8px 12px;border-radius:14px;width:max-content;max-width:190px;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.2)}'+
 '.bub.on{opacity:1;transform:translateX(-50%) scale(1)}'+
 '.pile{position:fixed;left:0;right:0;bottom:0;height:9px;pointer-events:none;background:radial-gradient(circle at 12px 9px,#fff 10px,transparent 11px) repeat-x;background-size:26px 9px;opacity:.92}'+
 '.orn{position:fixed;top:12px;transform-origin:top center;animation:swing 3.2s ease-in-out infinite alternate;pointer-events:none;will-change:transform}'+
 '.orn i{display:block;width:1px;height:var(--h);margin:auto;background:#d6d6d6}'+
 '.orn b{display:block;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.85),var(--c) 55%)}'+
 '@keyframes swing{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}'+
 '.sl{position:fixed;top:28px;left:0;width:250px;line-height:0;pointer-events:none;will-change:transform;animation:fly 14s linear forwards}@keyframes fly{0%{transform:translate3d(-300px,0,0)}50%{transform:translate3d(calc(50vw - 125px),22px,0)}100%{transform:translate3d(calc(100vw + 60px),0,0)}}'+
 '@media(max-width:600px){.orn{display:none}.santa{width:76px;bottom:6px}.santa .bub{font-size:11px;padding:6px 9px;max-width:140px}.sl{width:155px;top:22px}}';
 r.appendChild(st);
 var d=document.createElement('div');d.className='pile';r.appendChild(d);
 if(!rm){[2,32,48,64,78,88,96].forEach(function(p,i){var o=document.createElement('div');o.className='orn';o.style.cssText='left:'+p+'%;--h:'+(8+(i%3)*9)+'px;--c:'+['#e0243f','#f2b632','#2fbf71','#1A95D1'][i%4]+';animation-delay:-'+i*.4+'s';o.innerHTML='<i></i><b></b>';r.appendChild(o)})}
 var el=document.createElement('div');el.className='santa';el.innerHTML='<div class="bub"></div>'+SANTA;r.appendChild(el);
 var bub=el.querySelector('.bub'),busy=false,lines=['Ho Ho Ho! Merry Christmas! 🎄','Have you been good this year? 🎅','Happy Holidays from Ina TechFM! 🎁'],li=0;
 function say(t,ms){bub.textContent=t;bub.classList.add('on');TT.push(setTimeout(function(){bub.classList.remove('on')},ms||2600))}
 function run(){if(busy)return;busy=true;el.style.transition='none';el.style.transform='translate3d(-160px,0,0)';el.className='santa walk';void el.offsetWidth;
  var half=innerWidth<600?38:54;
  var mid=Math.max(10,innerWidth/2-half);
  el.style.transition='transform 4s linear';el.style.transform='translate3d('+mid+'px,0,0)';
  TT.push(setTimeout(function(){el.className='santa wave';say(lines[li++%3],3600);rain(r,8)},4000));
  TT.push(setTimeout(function(){el.className='santa walk';el.style.transition='transform 4.5s linear';el.style.transform='translate3d('+(innerWidth+30)+'px,0,0)'},8600));
  TT.push(setTimeout(function(){el.className='santa';busy=false},13200))}
 el.onclick=function(){hoho();el.classList.add('wave');say('Ho Ho Ho! 🎁',2200);rain(r,14)};
 var dk=r.querySelector('.dock');if(dk){var b=document.createElement('button');b.className='s';b.title='Call Santa';b.textContent='🎅';b.onclick=run;dk.insertBefore(b,dk.firstChild)}
 if(!rm){TT.push(setTimeout(run,2800));TT.push(setInterval(run,75000))}}
function hoho(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var t=ac.currentTime;[0,.34,.68].forEach(function(o){var os=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
 os.type='sawtooth';f.type='lowpass';f.frequency.value=650;os.frequency.setValueAtTime(155,t+o);os.frequency.exponentialRampToValueAtTime(92,t+o+.26);
 g.gain.setValueAtTime(0,t+o);g.gain.linearRampToValueAtTime(.25,t+o+.04);g.gain.exponentialRampToValueAtTime(.001,t+o+.3);os.connect(f);f.connect(g);g.connect(ac.destination);os.start(t+o);os.stop(t+o+.32)})}catch(e){}}
var SNOWMAN='<svg viewBox="0 0 100 140" width="74" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="104" r="32" fill="#fff" stroke="#cfe3f0" stroke-width="2"/><circle cx="50" cy="62" r="24" fill="#fff" stroke="#cfe3f0" stroke-width="2"/>'+
'<path d="M28 60 L8 46 M8 46 L4 38 M8 46 L2 47" stroke="#6b4423" stroke-width="3" stroke-linecap="round" fill="none"/><g class="sarm"><path d="M72 60 L92 40 M92 40 L96 32 M92 40 L99 41" stroke="#6b4423" stroke-width="3" stroke-linecap="round" fill="none"/></g>'+
'<circle cx="50" cy="32" r="18" fill="#fff" stroke="#cfe3f0" stroke-width="2"/><rect x="30" y="20" width="40" height="5" rx="2" fill="#222"/><rect x="36" y="2" width="28" height="20" rx="3" fill="#222"/><rect x="36" y="14" width="28" height="5" fill="#c8102e"/>'+
'<circle cx="43" cy="31" r="2.3" fill="#222"/><circle cx="57" cy="31" r="2.3" fill="#222"/><path d="M50 36 L68 40 L50 42Z" fill="#ff8a1f"/><circle cx="40" cy="43" r="1.4" fill="#222"/><circle cx="45" cy="46" r="1.4" fill="#222"/><circle cx="50" cy="47" r="1.4" fill="#222"/><circle cx="55" cy="46" r="1.4" fill="#222"/><circle cx="60" cy="43" r="1.4" fill="#222"/>'+
'<path d="M30 48 Q50 62 70 48 L72 56 Q50 70 28 56Z" fill="#c8102e"/><rect x="62" y="54" width="8" height="18" rx="3" fill="#c8102e"/><circle cx="50" cy="78" r="3" fill="#222"/><circle cx="50" cy="92" r="3" fill="#222"/><circle cx="50" cy="106" r="3" fill="#222"/></svg>';
var TREE='<svg viewBox="0 0 80 112" width="60" xmlns="http://www.w3.org/2000/svg"><rect x="34" y="92" width="12" height="16" fill="#7a4a24"/><path d="M40 28 L66 62 L14 62Z" fill="#1f7a4d"/><path d="M40 44 L72 82 L8 82Z" fill="#228b57"/><path d="M40 58 L76 98 L4 98Z" fill="#1f7a4d"/>'+
'<path d="M40 2 L44 12 L55 12 L46 19 L50 30 L40 23 L30 30 L34 19 L25 12 L36 12Z" fill="#f2b632" class="tl"/>'+
'<circle class="tl" cx="34" cy="50" r="3" fill="#ff4d6d"/><circle class="tl" cx="48" cy="68" r="3" fill="#7fd1ff"/><circle class="tl" cx="26" cy="78" r="3" fill="#f2b632" style="animation-delay:.4s"/><circle class="tl" cx="56" cy="88" r="3" fill="#ff4d6d" style="animation-delay:.8s"/><circle class="tl" cx="38" cy="90" r="3" fill="#7fd1ff" style="animation-delay:1s"/><circle class="tl" cx="42" cy="40" r="3" fill="#fff" style="animation-delay:.6s"/></svg>';
var FACE='<svg viewBox="0 0 40 40" width="30" style="vertical-align:middle;margin-right:4px"><circle cx="20" cy="22" r="10" fill="#f6c9a0"/><path d="M10 24 Q11 40 20 40 Q29 40 30 24 Q25 31 20 30 Q15 31 10 24Z" fill="#fff"/><path d="M7 19 Q9 2 24 3 Q35 4 37 14 Q31 10 32 19Z" fill="#d8142f"/><rect x="6" y="16" width="29" height="6" rx="3" fill="#fff"/><circle cx="37" cy="13" r="3.5" fill="#fff"/><circle cx="16.5" cy="24" r="1.3" fill="#222"/><circle cx="23.5" cy="24" r="1.3" fill="#222"/><circle cx="20" cy="27" r="2" fill="#eba07a"/></svg>';
function extras2(r,rm){
 var st=document.createElement('style');st.textContent=
 '.fm{margin-top:10px}.fm label{display:block;font-size:12px;font-weight:600;margin-bottom:5px}.pop input[type=email]{width:100%;padding:9px 10px;border:1.5px solid #b7d4e6;border-radius:8px;font:inherit;font-size:14px;background:#fff;color:#12304a}.pop input[type=email]:focus{outline:2px solid #1A95D1;border-color:#1A95D1}.fm .ck{display:flex;gap:6px;font-weight:400;font-size:11px;margin:8px 0;align-items:flex-start;color:#5b7389}.fm button{width:100%;border:0;border-radius:20px;background:#c8102e;color:#fff;padding:10px;font-weight:700;cursor:pointer;font-size:14px}.fm button:disabled{opacity:.6;cursor:wait}#st{font-size:12px;margin-top:8px;min-height:16px}@media(prefers-color-scheme:dark){.pop input[type=email]{background:#0a1722;color:#e8f3fb;border-color:#22405a}.fm .ck{color:#9bb6ca}}'+
 '.scene{position:fixed;right:68px;bottom:6px;display:flex;align-items:flex-end;gap:2px;pointer-events:none}'+
 '.snow{position:relative;pointer-events:auto;cursor:pointer}'+
 '.snow .bub{max-width:150px}.sarm{transform-origin:72px 60px;animation:wv .9s ease-in-out infinite alternate}'+
 '.tl{animation:tw 1.6s infinite;will-change:opacity}'+
 '.wb{position:fixed;top:34px;left:50%;transform:translate3d(-50%,-140%,0);background:linear-gradient(90deg,#b3122b,#1f7a4d);color:#fff;font-weight:700;padding:10px 30px;border-radius:30px;box-shadow:0 8px 24px rgba(0,0,0,.3);border:2px solid #f2b632;font-size:22px;letter-spacing:.5px;text-align:center;width:max-content;max-width:92vw;pointer-events:none;will-change:transform;animation:drop 6s ease-in-out forwards}'+
 '@keyframes drop{12%,84%{transform:translate3d(-50%,0,0)}100%{transform:translate3d(-50%,-160%,0)}}'+
 '@media(max-width:600px){.scene{right:52px;bottom:4px}.scene .tr{display:none}.snow{transform:scale(.66);transform-origin:bottom right}.wb{font-size:16px;padding:8px 20px;top:22px}}@media(max-width:359px){.scene{display:none}}';
 r.appendChild(st);
 var sc=document.createElement('div');sc.className='scene';sc.innerHTML='<div class="tr">'+TREE+'</div><div class="snow"><div class="bub"></div>'+SNOWMAN+'</div>';r.appendChild(sc);
 var sn=sc.querySelector('.snow'),bb=sn.querySelector('.bub'),ls=['Brrr! Stay warm! ⛄','Nice to meet you! 🥕','Snow much fun! ❄'],k=0;
 sn.onclick=function(){bb.textContent=ls[k++%3];bb.classList.add('on');rain(r,8);TT.push(setTimeout(function(){bb.classList.remove('on')},2200))};
 var ok=true;try{ok=!sessionStorage.getItem('inaXwb');sessionStorage.setItem('inaXwb','1')}catch(e){}
 if(ok&&!rm){var w=document.createElement('div');w.className='wb';w.textContent='Merry Christmas';r.appendChild(w);TT.push(setTimeout(function(){w.remove()},6200))}}
function init(){
 if(host)return;
 var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 host=document.createElement('div');host.id='ina-xmas';host.style.cssText='position:fixed;inset:0;z-index:2147483000;pointer-events:none';
 var r=host.attachShadow({mode:'open'});
 var bulbCount=Math.min(24,Math.max(10,Math.round(innerWidth/64)));
 r.innerHTML='<style>*{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,sans-serif}'+
 '.lights{position:fixed;top:0;left:0;right:0;height:16px;display:flex;justify-content:space-around;overflow:hidden;pointer-events:none}'+
 '.lights:before{content:"";position:absolute;top:2px;left:0;right:0;height:2px;background:#1f7a4d}'+
 '.lights i{width:9px;height:12px;margin-top:3px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:currentColor;will-change:opacity;animation:tw 1.8s infinite}'+
 '.lights i:nth-child(4n+1){color:#e0243f}.lights i:nth-child(4n+2){color:#f2b632;animation-delay:.45s}.lights i:nth-child(4n+3){color:#2fbf71;animation-delay:.9s}.lights i:nth-child(4n){color:#1A95D1;animation-delay:1.35s}'+
 '@keyframes tw{50%{opacity:.28}}'+
 '.cd{position:fixed;left:14px;bottom:14px;pointer-events:auto;background:linear-gradient(135deg,#0b2a4a,#1A95D1);color:#fff;border-radius:16px;padding:9px 12px;box-shadow:0 6px 20px rgba(0,0,0,.28);font-size:12px;border:1.5px solid #f2b632;max-width:240px}'+
 '.cd b{font-size:13px;display:block;margin-bottom:4px}.t{display:flex;gap:6px}.t div{background:rgba(255,255,255,.18);border-radius:8px;padding:4px 7px;text-align:center;min-width:42px}.t strong{display:block;font-size:17px}.t small{font-size:9px;text-transform:uppercase;opacity:.85}'+
 '.x{position:absolute;top:2px;right:6px;background:none;border:0;color:#fff;cursor:pointer;font-size:14px;opacity:.8}'+
 '.dock{position:fixed;right:14px;bottom:14px;display:flex;flex-direction:column;gap:8px;align-items:flex-end;pointer-events:none}'+
 '.dock button{pointer-events:auto;cursor:pointer;border:0;border-radius:50%;width:46px;height:46px;font-size:22px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25)}'+
 '.dock button.g{background:#c8102e;will-change:transform;animation:bob 2.2s infinite}.dock button.s{width:36px;height:36px;font-size:16px}@keyframes bob{50%{transform:translate3d(0,-5px,0)}}'+
 '.pop{pointer-events:auto;position:fixed;right:14px;bottom:78px;width:290px;max-width:calc(100vw - 28px);max-height:calc(100dvh - 96px);overflow-y:auto;background:#fff;color:#12304a;border-radius:14px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.35);border-top:4px solid #c8102e;display:none;font-size:14px}.pop.on{display:block}'+
 '.pop h4{margin:0 0 6px;font-size:15px}.pop a{display:inline-block;margin-top:8px;background:#1A95D1;color:#fff;padding:7px 14px;border-radius:18px;text-decoration:none;font-size:13px}'+
 '@media(prefers-color-scheme:dark){.pop{background:#12273a;color:#e8f3fb}}@media(max-width:600px){.cd{left:8px;bottom:10px;padding:6px 8px;border-radius:12px;max-width:162px}.cd b{font-size:11px;margin-bottom:3px}.t{gap:4px}.t div{min-width:29px;padding:3px 4px;border-radius:6px}.t strong{font-size:13px}.t small{font-size:8px}.dock{right:8px;bottom:10px;gap:6px}.dock button{width:40px;height:40px;font-size:18px}.dock button.s{width:32px;height:32px;font-size:14px}.pop{left:10px;right:10px;bottom:62px;width:auto;max-width:none;padding:14px}}'+
 '</style>';
 function add(h){var d=document.createElement('div');d.innerHTML=h;while(d.firstChild)r.appendChild(d.firstChild)}
 if(CFG.lights)add('<div class="lights">'+'<i></i>'.repeat(bulbCount)+'</div>');
 if(CFG.snow){cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;pointer-events:none';r.appendChild(cv);snow(cv,rm)}
 if(CFG.countdown){add('<div class="cd"><b id="ct">🎆 New Year countdown</b><div class="t" id="tt"></div></div>');
  tick(r);tm=setInterval(function(){tick(r)},1000)}
 add('<div class="pop" id="pop"><h4>'+FACE+'Season’s Greetings</h4><div id="wish"></div><div class="fm"><label for="em">Get a Christmas greeting in your inbox 💌</label><input id="em" type="email" placeholder="you@company.com" maxlength="120" autocomplete="email"><input id="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0"><label class="ck"><input type="checkbox" id="cs"> I agree to receive this one-time greeting email from Ina TechFM.</label><button id="sd">Send my greeting 🎁</button><div id="st" role="status"></div></div></div>');
 var dk='<div class="dock">';
  dk+='<button class="s" id="snw" title="Toggle snow">❄</button>';
 if(CFG.gift)dk+='<button class="g" id="gf" title="Open your gift">🎁</button>';
 add(dk+'</div>');
 var q=function(i){return r.getElementById?r.getElementById(i):r.querySelector('#'+i)};
 if(q('gf'))q('gf').onclick=function(){var p=q('pop');p.classList.toggle('on');q('wish').textContent=CFG.wishes[wi++%CFG.wishes.length];if(p.classList.contains('on'))burst(r)};
 q('snw').onclick=function(){snowOn=!snowOn;if(cv){cv.style.display=snowOn?'':'none';if(snowOn&&!raf)startSnowLoop()}};
 if(q('sd')){q('sd').onclick=function(){send(r,q)};q('em').onkeydown=function(e){if(e.key==='Enter')send(r,q)}}
 if(CFG.sleigh&&!rm){var go=function(){var s=document.createElement('div');s.className='sl';s.innerHTML=SLEIGH;r.appendChild(s);setTimeout(function(){s.remove()},14300)};setTimeout(go,1800);tm2=setInterval(go,55000)}
 extras(r,rm);extras2(r,rm);document.body.appendChild(host)}
function tick(r){var n=new Date(),x=new Date(n.getFullYear()+1,0,1),t=r.getElementById?r.getElementById('tt'):r.querySelector('#tt'),c=r.querySelector('#ct');if(!t)return;
 if(n.getMonth()===0&&n.getDate()===1){c.textContent='🎆 Happy New Year!';t.innerHTML='';return}
 var d=x-n,v=[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60],l=['Days','Hrs','Min','Sec'];
 c.textContent='🎆 New Year countdown';t.innerHTML=v.map(function(a,i){return'<div><strong>'+a+'</strong><small>'+l[i]+'</small></div>'}).join('')}
var startSnowLoop=function(){};
function snow(cv,rm){
 if(rm)return;
 var cx=cv.getContext('2d',{alpha:true}),f=[];
 var count=innerWidth<768?24:44;
 function rs(){cv.width=innerWidth;cv.height=innerHeight}
 rs();rsFn=rs;addEventListener('resize',rsFn,{passive:true});
 for(var i=0;i<count;i++)f.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.3+1.1,s:Math.random()*0.9+0.6,d:Math.random()*6});
 var last=0;
 function frame(t){
  if(!snowOn||document.hidden){raf=0;return}
  raf=requestAnimationFrame(frame);
  if(t-last<30)return; // cap at ~33fps for ultra-smooth scrolling
  last=t;
  var w=cv.width,h=cv.height;
  cx.clearRect(0,0,w,h);
  cx.fillStyle='rgba(255,255,255,0.88)';
  cx.beginPath();
  for(var i=0;i<f.length;i++){
   var p=f[i];
   p.y+=p.s*1.5;
   p.x+=Math.sin(t/1200+p.d)*0.45;
   if(p.y>h){p.y=-5;p.x=Math.random()*w}
   if(p.x>w)p.x=0;else if(p.x<0)p.x=w;
   cx.moveTo(p.x+p.r,p.y);
   cx.arc(p.x,p.y,p.r,0,6.283);
  }
  cx.fill();
 }
 startSnowLoop=function(){if(!raf&&snowOn&&!document.hidden)raf=requestAnimationFrame(frame)};
 visFn=function(){if(document.hidden){if(raf){cancelAnimationFrame(raf);raf=0}}else startSnowLoop()};
 document.addEventListener('visibilitychange',visFn);
 startSnowLoop();
}
function burst(r){var e=['⭐','❄','🎄','✨','🔔'];for(var i=0;i<10;i++){var s=document.createElement('span'),a=i/10*6.28;
 s.textContent=e[i%5];s.style.cssText='position:fixed;right:40px;bottom:40px;font-size:20px;will-change:transform,opacity;transition:transform .9s ease-out,opacity .9s ease-out;pointer-events:none';r.appendChild(s);
 (function(s,a){requestAnimationFrame(function(){s.style.transform='translate3d('+Math.cos(a)*-180+'px,'+Math.sin(a)*-180+'px,0) rotate(360deg)';s.style.opacity=0});setTimeout(function(){s.remove()},950)})(s,a)}}
function send(r,q){var em=q('em').value.trim(),st=q('st'),bt=q('sd');
 function msg(t,c){st.textContent=t;st.style.color=c||''}
 if(q('hp').value)return;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)||em.length>120){msg('Please enter a valid email address.','#c8102e');return}
 if(!q('cs').checked){msg('Please tick the box to agree.','#c8102e');return}
 bt.disabled=true;msg('Wrapping your gift… 🎁');
 function done(t){msg(t,'#1f7a4d');bt.disabled=false;burst(r);rain(r,12);q('em').value=''}
 if(!CFG.endpoint){window.dispatchEvent(new CustomEvent('inaxmas:demo',{detail:{email:em}}));done('Demo mode: no real email is sent here.');return}
 fetch(CFG.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em})}).then(function(x){return x.json().catch(function(){return{}}).then(function(j){
  if(x.ok)done('Sent! Check your inbox (and spam folder) for a Christmas surprise 🎄');else{msg(j.error||'Could not send right now. Please try again.','#c8102e');bt.disabled=false}})}).catch(function(){msg('Network error. Please try again.','#c8102e');bt.disabled=false})}
function destroy(){
 TT.forEach(function(t){clearTimeout(t);clearInterval(t)});TT=[];
 if(rsFn)removeEventListener('resize',rsFn);
 if(visFn)document.removeEventListener('visibilitychange',visFn);
 if(raf)cancelAnimationFrame(raf);raf=0;
 clearInterval(tm);clearInterval(tm2);
 if(host){host.remove();host=null}
}
window.InaXmas={init:init,destroy:destroy};
var force=/[?&]xmas=1/.test(location.search);
if(force||inSeason()){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()}
})();
