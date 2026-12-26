/* Small helpers shared by this site's own code. No dependencies. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function _mk(e,a,k){for(const n in a||{}){const v=a[n];if(n.startsWith('aria-')){e.setAttribute(n,String(v));continue}if(v==null||v===false)continue;if(n.startsWith('on'))e.addEventListener(n.slice(2),v);else if(n==='html')e.innerHTML=v;else if(n==='css')e.style.cssText=v;else if(n==='value')e.value=v;else if(n==='checked')e.checked=v;else e.setAttribute(n,v===true?'':v)}k.flat(9).forEach(c=>c!=null&&c!==false&&e.append(c));return e}
const h=(t,a,...k)=>_mk(document.createElement(t),a,k);
const s=(t,a,...k)=>_mk(document.createElementNS('http://www.w3.org/2000/svg',t),a,k);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const range=n=>Array.from({length:n},(_,i)=>i);
function rng(seed){let a=seed>>>0;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};f.int=n=>Math.floor(f()*n);f.pick=x=>x[f.int(x.length)];f.shuffle=x=>{x=[...x];for(let i=x.length-1;i>0;i--){const j=f.int(i+1);[x[i],x[j]]=[x[j],x[i]]}return x};return f}
const store={get(k,d){try{const v=localStorage.getItem(location.pathname+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(location.pathname+k,JSON.stringify(v))}catch(e){}}};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let _tt;function toast(m){let t=$('#toast');if(!t){t=h('div',{id:'toast',role:'status'});document.body.append(t)}t.textContent=m;t.classList.add('on');clearTimeout(_tt);_tt=setTimeout(()=>t.classList.remove('on'),2600)}
function save(name,data,type='text/plain'){const b=data instanceof Blob?data:new Blob([data],{type});const a=h('a',{href:URL.createObjectURL(b),download:name});document.body.append(a);a.click();a.remove();toast('Saved '+name)}
function copy(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Copied')).catch(()=>toast('Copy is blocked in this browser'))}
/* canvas that follows its CSS size and the screen density */
function fit(c,draw){const x=c.getContext('2d');const go=()=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);x.setTransform(d,0,0,d,0,0);draw(x,r.width,r.height)};new ResizeObserver(go).observe(c);go();return go}
function loop(f){let l=performance.now(),on=true;const t=n=>{if(!on)return;const d=Math.min(.05,(n-l)/1000);l=n;if(!document.hidden)f(d,n/1000);requestAnimationFrame(t)};requestAnimationFrame(t);return()=>on=false}
let _ac;const ac=()=>{_ac=_ac||new(window.AudioContext||window.webkitAudioContext)();if(_ac.state==='suspended')_ac.resume();return _ac};
function tone(f,d=.15,type='sine',v=.12,at=0){try{const a=ac(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function drag(el,o){el.style.touchAction='none';el.addEventListener('pointerdown',e=>{if(o.down&&o.down(e)===false)return;try{el.setPointerCapture(e.pointerId)}catch(_){}const m=e=>o.move&&o.move(e),u=e=>{el.removeEventListener('pointermove',m);el.removeEventListener('pointerup',u);el.removeEventListener('pointercancel',u);o.up&&o.up(e)};el.addEventListener('pointermove',m);el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u)})}
const at=(e,el)=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return Object.assign([x,y,r.width,r.height],{x,y})};
/* run fn when a section scrolls into view */
function seen(el,fn,o={threshold:.35}){const i=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fn(e.target);if(!o.repeat)i.unobserve(e.target)}}),{threshold:o.threshold||.35});(el.length!=null&&!el.tagName?[...el]:[el]).forEach(x=>i.observe(x))}
const money=(n,c='$')=>c+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const scrub=(els,fn)=>{els=[...els];let l=-1;const f=()=>{const y=innerHeight*.6;let i=0;els.forEach((e,k)=>{if(e.getBoundingClientRect().top<y)i=k});const r=els[i].getBoundingClientRect();fn(i,Math.max(0,Math.min(1,(y-r.top)/r.height)),i!==l);l=i};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()};
