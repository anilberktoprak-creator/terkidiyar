// HİKÂYE VE FİNAL OYNATICISI: her resim kendi parçalarından yeniden kurulur; insanlar baş, kol, bacak ayrı ayrı oynar
window.HIKAYEOYNA=(()=>{
const V=window.HIKAYEPARCA||{},W=1600,H=900,TAU=Math.PI*2,{sin,cos,abs,min,max,PI}=Math,INK='#2a1a18';
const kis=(x,a=0,b=1)=>max(a,min(b,x)),yum=x=>{x=kis(x);return x*x*(3-2*x)},ara=(t,a,b)=>yum((t-a)/(b-a)),rg=(a,b)=>a+Math.random()*(b-a);
const tit=(t,p=0)=>sin(t*7+p)*.5+sin(t*11.3+p*2.1)*.3+sin(t*17.7+p*3.3)*.2;
const yayli=x=>{x=kis(x);return x===0?0:1+2.2*(x-1)**3+1.2*(x-1)**2};
// --- resimler
const bell={};
const al=s=>bell[s]||(bell[s]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>ok(i),()=>ok(i));i.onerror=()=>{delete bell[s];no()};i.src=s}));
const hazirla=ad=>V[ad]&&!AZ?Promise.all([al(`arka_${ad}.webp`),al(`parca_${ad}.webp`)]):Promise.reject();
const leke=(r,g,b)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,`rgba(${r},${g},${b},1)`);q.addColorStop(.35,`rgba(${r},${g},${b},.5)`);q.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=q;x.fillRect(0,0,128,128);return c};
let ISIK,DUMAN,NUR,GOLGE;const lekeler=()=>{ISIK||(ISIK=leke(255,168,70),DUMAN=leke(253,246,232),NUR=leke(255,240,190),GOLGE=leke(18,8,24))};
// --- oyuncunun dervişi: aynı parçalara tarayıcıda ayrılır
const PARCA='.bacak,.ayak,.arkol,.kesk,.bas2,#kol';const oyn={};
const MAF={bacaka:[.5,.02],bacakb:[.5,.02],ayaka:[.5,.1],ayakb:[.5,.1],arkol:[.85,.03],kesk:[.2,.02],bas2:[.5,.9],kol:[0,.6]};
let giysi=[];
function dervis(tip,tk=giysi){giysi=tk;const ad_=tip+'|'+tk;return oyn[ad_]||(oyn[ad_]=(async()=>{const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 -80 300 700');s.style.cssText='position:fixed;left:-9999px;top:0;width:300px;height:700px;visibility:hidden';s.innerHTML=`<g>${dervisSvg(tip,{tk})}</g>`;document.body.append(s);const kr=s.getBoundingClientRect(),L=[...s.querySelectorAll('path,circle,ellipse,rect,line,polygon')],S=[];
 for(const e of L){const a=e.closest(PARCA),ad=a?(a.id==='kol'?'kol':a.classList[0]+(a.classList[1]||'')):'',l=S.at(-1);if(l&&l.a===a&&S.length>1)l.L.push(e);else S.push({a,ad,L:[e]})}
 const sonuc=[];for(const q of S){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of q.L){const r=e.getBoundingClientRect();x0=min(x0,r.left-kr.left);y0=min(y0,r.top-kr.top);x1=max(x1,r.right-kr.left);y1=max(y1,r.bottom-kr.top)}x0=Math.floor(x0-4);y0=Math.floor(y0-4);x1=Math.ceil(x1+4);y1=Math.ceil(y1+4);
  let mx=0,my=0;if(q.a){const r=q.a.getBoundingClientRect(),m=MAF[q.ad]||[.5,1];mx=r.left-kr.left+r.width*m[0];my=r.top-kr.top+r.height*m[1]}
  L.forEach(e=>e.setAttribute('visibility','hidden'));q.L.forEach(e=>e.setAttribute('visibility','visible'));
  const w=x1-x0,h=y1-y0,x=`<svg xmlns="${NS}" width="${w*1.5}" height="${h*1.5}" viewBox="${x0} ${y0-80} ${w} ${h}">${s.innerHTML}</svg>`,i=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)}),c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);
  sonuc.push([q.ad,0,0,w,h,x0,y0,mx,my,1,c])}
 s.remove();return{s:sonuc,x:150,y:684,oy:1}})().catch(()=>null))}
// === OYNATICI
let canli=[],don=0,son=0;
function dongu(){don=0;canli=canli.filter(k=>k.tuval.isConnected);if(!canli.length)return;const t=performance.now();if(!document.hidden&&t-son>=30){son=t;for(const k of canli)k.kare(min(.06,(t-(k.o||t))/1000)),k.o=t}don=requestAnimationFrame(dongu)}
function tak(kutu,ad,sec={}){const st={kim:'',soz:-9,evre:0,evt:0,P:[],oyuncu:null,x:sec.x??800,kapali:0,metin:'',ev:{}},el={konus(k,m=''){st.kim=k;st.metin=m;st.soz=st.t||0;st.duydu?.(m)},evre(n){st.evre=n;st.evt=st.t||0},kadraj(x){st.x=x;st.olc?.()},st};
 if(AZ||!V[ad])return el;
 Promise.all([hazirla(ad),sec.tip?dervis(sec.tip):null]).then(([[ar,pr],oy])=>{if(!kutu.isConnected||AZ)return;lekeler();st.oyuncu=oy;kur(kutu,ad,ar,pr,st,sec,el);if(st.kim)st.duydu?.(st.metin)}).catch(e=>{if(e)console.warn("hikâye resmi",e)});return el}
function kur(kutu,ad,ar,pr,st,sec,el){
 const a=ar.cloneNode();a.className='h-arka';a.alt='';const v=document.createElement('canvas');v.className='h-can';kutu.querySelectorAll('.h-arka,.h-can').forEach(e=>e.remove());const once=kutu.querySelector('.iisik');kutu.insertBefore(a,once);kutu.insertBefore(v,once);const c=v.getContext('2d');let S=1,ox=0,oy=0;
 const temel=kutu.querySelector('img:not(.h-arka)');
 st.olc=()=>{const w=kutu.offsetWidth,h=kutu.offsetHeight;if(!w||!h)return;let s=max(w/W,h/H),px=50,py=100;if(temel){const p=getComputedStyle(temel).objectPosition.split(' ');px=parseFloat(p[0]);py=parseFloat(p[1])}else{const g=w/s;px=g>=W-1?50:kis((st.x-g/2)/(W-g))*100}
  a.style.objectPosition=`${px}% ${py}%`;const d=min(window.devicePixelRatio||1,1.5,1.5/s);const nw=Math.round(w*d),nh=Math.round(h*d);if(v.width!==nw||v.height!==nh){v.width=nw;v.height=nh}S=s*d;ox=(w-W*s)*px/100*d;oy=(h-H*s)*py/100*d};
 st.olc();const ro=window.ResizeObserver&&new ResizeObserver(()=>st.olc());ro?.observe(kutu);
 // çizim yardımcıları
 const K=pr.width/2048,rs=(x,y,w,h,...d)=>c.drawImage(pr,x*K,y*K,w*K,h*K,...d);
 const ob=V[ad].map(([t,n,s_],i)=>{const s=s_.map(q=>[q[0],q[1]/K,q[2]/K,q[3]/K,q[4]/K,...q.slice(5)]);let x0=1e9,y0=1e9,x1=-1,y1=-1;for(const q of s){x0=min(x0,q[5]);y0=min(y0,q[6]);x1=max(x1,q[5]+q[3]);y1=max(y1,q[6]+q[4])}return{t,n,s,i,x0,y0,x1,y1,x:(x0+x1)/2,y:y1,w:x1-x0,h:y1-y0,p:(i*2.399)%TAU,bas:s.find(q=>q[0]==='bas2')}});
 const G=t=>ob.filter(o=>o.t===t);
 const par=(q,dx=0,dy=0)=>q[10]?c.drawImage(q[10],q[5]+dx,q[6]+dy,q[3],q[4]):rs(q[1],q[2],q[3],q[4],q[5]+dx,q[6]+dy,q[3],q[4]);
 const et=(x,y,{r=0,sx=1,sy=1,k=0,dx=0,dy=0,a=1},f)=>{if(a<=.004)return;c.save();if(a<1)c.globalAlpha*=a;c.translate(x+dx,y+dy);if(r)c.rotate(r);if(k)c.transform(1,0,k,1,0,0);if(sx!==1||sy!==1)c.scale(sx,sy);c.translate(-x,-y);f();c.restore()};
 const tum=o=>{for(const q of o.s)par(q)};
 const ciz=(o,z={})=>et(z.x??o.x,z.y??o.y,z,()=>tum(o));
 const isik=(x,y,r,a,g=ISIK,ry=r)=>{if(a<=.004)return;const e=c.globalAlpha;c.globalAlpha=e*min(1,a);c.drawImage(g,x-r,y-ry,r*2,ry*2);c.globalAlpha=e};
 const goz=(t,p)=>{const m=(t+p*1.7)%(3.6+p*.35);return m<.15?max(.08,abs(m-.075)/.075):1};
 // kukla: parçalı insan. m={f:adım evresi, g:adım gücü, bas, kol, ar:arka kol, kes, el, ne:nefes}
 function kukla(o,t,m={},z={}){const g=m.g||0,f=m.f||0,zip=-abs(cos(f))*7*g,ne=sin(t*1.7+(o.p||0))*.9*(1-g*.6),B=o.s.find(q=>q[0]==='bas2');et(z.x??o.x,z.y??o.y,z,()=>{let ilk=1,ak=null;for(const q of o.s){const[n,,,,,,,px,py,yon]=q,Y=yon||1;
  if(n===''){if(ilk&&o.s.length>7&&(q[4]<34)){par(q)}else par(q,0,zip+ne*.4)}
  else if(n==='bacaka'||n==='bacakb'){const s=n==='bacaka'?1:-1;et(px,py,{r:sin(f)*s*.2*g*Y,dy:zip*.5-max(0,cos(f)*s)*5*g},()=>par(q))}
  else if(n==='ayaka'||n==='ayakb'){const s=n==='ayaka'?1:-1;et(px,py,{dx:sin(f)*s*-9*g*Y,dy:-max(0,cos(f)*s)*9*g,r:-max(0,cos(f)*s)*.16*g*Y},()=>par(q))}
  else if(n==='arkol'){ak=q;et(px,py,{r:((m.ar||0)+sin(f)*.13*g+sin(t*1.1+(o.p||0))*.012)*Y,dy:zip+ne*.4},()=>par(q))}
  else if(n==='kesk'){const e=ak||q;et(e[7],e[8],{r:((m.ar||0)+sin(f)*.13*g)*Y,dy:zip+ne*.4},()=>et(px,py,{r:(sin(f-.9)*.2*g+sin(t*1.5+(o.p||0))*.035+(m.kes||0))*Y},()=>par(q)))}
  else if(n==='bas2')et(px,py,{r:((m.bas||0)+sin(t*.8+(o.p||0))*.012+sin(f)*.02*g)*Y,dy:zip+ne+(m.bdy||0)},()=>par(q));
  else if(n==='goz'){const b=B||q;et(b[7],b[8],{r:((m.bas||0)+sin(t*.8+(o.p||0))*.012)*Y,dy:zip+ne+(m.bdy||0)},()=>et(px,py,{sy:m.goz??goz(t,o.p||0)},()=>par(q)))}
  else if(n==='kol'||n==='elk')et(px,py,{r:((m.kol||0)+(n==='kol'?sin(t*1.3+(o.p||0))*.014:0))*Y,dy:zip+ne*.4},()=>par(q));
  else if(n==='kuyruk')et(px,py,{r:sin(t*(m.kh||6)+(o.p||0))*.28*Y},()=>par(q));
  else if(n==='kanat')et(px,py,{sy:.35+.65*abs(sin(t*4.2+(o.p||0))),r:sin(t*4.2+(o.p||0))*.12},()=>par(q));
  else par(q);ilk=0}})}
 // oyuncu: tuvalin (x,y) noktasında, verilen ölçek ve yönde
 const oyuncu=(t,x,y,s,yon,m={},r=0)=>{const D=st.oyuncu;if(!D)return;c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s*yon,s);c.translate(-D.x,-D.y);D.p=1.3;kukla(D,t,m);c.restore()};
 const alev=(o,t,z=1)=>{const n=tit(t,o.p*3);isik(o.x,o.y-o.h*.35,o.h*(1.5+.18*n),(.42+.12*n)*min(1,z));ciz(o,{sy:z*(1+.11*n),sx:z*(1-.05*n),k:-.09*tit(t*.8,o.p+2)})};
 const agac=(o,t)=>{const k=(sin(t*.9+o.x*.01)*.6+sin(t*2.1+o.x*.02)*.25)*.028;ciz(o,{k:-k})};
 const bulut=(o,t)=>ciz(o,{dx:sin(t*.09+o.p)*46+t*1.2%1,dy:sin(t*.4+o.p)*3});
 const bayrak=(o,t,sol=1)=>{const q=o.s[0],n=Math.ceil(q[3]/4);for(let i=0;i<n;i++){const w=min(4,q[3]-i*4),u=sol?i*4/q[3]:1-i*4/q[3];rs(q[1]+i*4,q[2],w,q[4],q[5]+i*4,q[6]+sin(t*4-u*5+o.p)*q[4]*.09*u,w+.6,q[4])}};
 const su=(o,t,hiz=9)=>{const q=o.s[0],n=Math.ceil(q[4]/19);for(let i=0;i<n;i++){const h=min(19,q[4]-i*19),u=((i%2?1:-1)*sin(t*.7+i)*7-t*hiz*(.5+i/n))%q[3],d=u<0?u+q[3]:u;for(const e of[d,d-q[3]])rs(q[1],q[2]+i*19,q[3],h,q[5]+e,q[6]+i*19+sin(t*1.3+i*.8)*2,q[3],h)}};
 const halk=(o,t,g=1,ek={})=>ciz(o,{r:sin(t*1.15+o.p)*.013*g+(ek.r||0),sy:1+sin(t*1.9+o.p)*.009*g,dy:ek.dy||0,dx:ek.dx||0,sx:ek.sx||1,a:ek.a??1});
 const buhar=(o,t)=>{for(const u of[0,.5]){const f=((t*.22+u+o.p*.1)%1);ciz(o,{dy:20-f*58,k:sin(t*1.1+u*6+o.p)*.12,sx:.8+f*.5,a:sin(f*PI)*.95})}};
 // parçacıklar
 const P=st.P,at=(n,f)=>{for(let i=0;i<n;i++)P.push(f(i))};
 const kor=(x,y,g=1)=>{if(P.length<130)P.push({k:'kor',x:x+rg(-14,14)*g,y,vx:rg(-10,10),vy:rg(-70,-34)*g,s:rg(1.1,2.6),o:rg(1.4,2.8),t:0})};
 const parca=(t,dt)=>{for(let i=P.length-1;i>=0;i--){const p=P[i];p.t+=dt;if(p.t>p.o){P.splice(i,1);continue}
   if(p.k==='kor'){p.x+=(p.vx+sin(t*3+p.s*9)*16)*dt;p.y+=p.vy*dt;c.globalAlpha=(1-p.t/p.o)*.95;c.fillStyle=p.s>2?'#ffd06a':'#ff9a3a';c.beginPath();c.arc(p.x,p.y,p.s,0,TAU);c.fill()}
   else if(p.k==='toz'){p.x+=(p.vx+sin(t*.6+p.s*5)*5)*dt;p.y+=p.vy*dt;c.globalAlpha=sin(p.t/p.o*PI)*.75;c.fillStyle='#fff6cf';c.beginPath();c.arc(p.x,p.y,p.s,0,TAU);c.fill()}
   else if(p.k==='su'){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=1-p.t/p.o;c.fillStyle='#fdf6e8';c.beginPath();c.arc(p.x,p.y,p.s,0,TAU);c.fill()}
   else if(p.k==='tel'){if(p.y<p.dip){p.vy=min(p.vy+70*dt,95);p.y+=p.vy*dt;p.x+=(p.vx+sin(t*2.6+p.f)*34)*dt;p.r+=sin(t*2+p.f)*1.8*dt}c.globalAlpha=min(1,(p.o-p.t)*.8);c.save();c.translate(p.x,p.y);c.rotate(p.r);c.strokeStyle=INK;c.lineWidth=p.s;c.lineCap='round';c.beginPath();c.moveTo(-p.u/2,3);c.quadraticCurveTo(0,-p.u*.42,p.u/2,2);c.stroke();c.restore()}
   else if(p.k==='yap'){p.y+=p.vy*dt;p.x+=(p.vx+sin(t*1.4+p.f)*26)*dt;c.globalAlpha=min(1,p.t*2,(p.o-p.t));c.save();c.translate(p.x,p.y);c.rotate(p.f+t*1.1);c.scale(1,.35+.65*abs(sin(t*1.7+p.f)));c.fillStyle=p.r;c.beginPath();c.ellipse(0,0,p.s*1.7,p.s,0,0,TAU);c.fill();c.restore()}}c.globalAlpha=1};
 const yildizlar=(t,L)=>{c.fillStyle='#fffbe6';for(const[x,y,r,p]of L){const a=max(0,sin(t*1.3+p))**3;if(a<.04)continue;c.globalAlpha=a;c.beginPath();const q=r*(1+a);c.moveTo(x,y-q);c.quadraticCurveTo(x,y,x+q,y);c.quadraticCurveTo(x,y,x,y+q);c.quadraticCurveTo(x,y,x-q,y);c.quadraticCurveTo(x,y,x,y-q);c.fill()}c.globalAlpha=1};
 const yst=(n,x0,x1,y0,y1)=>Array.from({length:n},()=>[rg(x0,x1),rg(y0,y1),rg(4,8),rg(0,TAU)]);
 const kuslar=(t,x,y,n=5,s=1)=>{c.strokeStyle=INK;c.lineWidth=2.6*s;c.lineCap='round';for(let i=0;i<n;i++){const u=((t*32+i*47+x)%(W+300))-150,q=y+(i%3)*22+sin(t*.8+i)*9,k=sin(t*7+i*1.9)*8*s;c.beginPath();c.moveTo(u-13*s,q-k);c.quadraticCurveTo(u-5*s,q-3*s,u,q+2*s);c.quadraticCurveTo(u+5*s,q-3*s,u+13*s,q-k);c.stroke()}};
 // bir yere yürüyerek varma: kalan yol, adım evresi ve gücü yola bağlı; ayak kaymaz
 const var_=(t,yol,sure,bas=0)=>{const u=kis((t-bas)/sure),k=(1-u)**1.6;return{d:yol*k,f:yol*k*.062,g:kis(1.6*(1-u)**.6*(u>0?1:0)*(u<1?1:0)*min(1,yol/sure/38))}};
 const varsayilan=(o,t)=>{switch(o.t){case'a':return agac(o,t);case'f':return alev(o,t);case'b':return bulut(o,t);case'y':return bayrak(o,t);case'k':case'v':return halk(o,t);case'D':case'O':case'j':case'u':return kukla(o,t);case'h':return ciz(o,{r:sin(t*.9+o.p)*.018,sy:1+sin(t*1.8+o.p)*.008});case'd':return buhar(o,t);case'g':return ciz(o,{r:sin(t*1.1+o.p)*.03,dy:sin(t*1.4+o.p)*4,dx:sin(t*.12+o.p)*26});case'n':return ciz(o,{y:o.y-o.h/2,r:sin(t*.35)*.06,sx:1+sin(t*1.3)*.012,sy:1+sin(t*1.3)*.012});case's':return su(o,t);case'e':{const z=sin(t*.5+o.p*2);return ciz(o,{r:(z>.3?.09*abs(sin(t*3+o.p)):.01)*(o.i%2?1:-1),dx:sin(t*.13+o.p)*22})}default:tum(o)}};
 const kim=()=>st.kim,dedeKonusur=()=>kim()==='d'||kim()==='';
 // EŞREF: nefes alır, göz kırpar, kulak oynatır, kuyruğunu sallar; okşanınca gözünü yumup mırlar
 const esref=(o,t,soz)=>{const E=st.esref??={ok:-99,ku:3,ky:2},u=t-E.ok,m=u<3.4?min(ara(u,0,.35),1-ara(u,2.7,3.4)):0;if(t>E.ku)E.ks=t,E.kt=Math.random()<.5?0:1,E.ku=t+rg(2.5,6);if(soz>(E.sz??-9)){E.sz=soz;E.ks=t+.15;E.kt=0}
  const ne=sin(t*(m?2.6:1.9)),kul=i=>{const v=t-(E.ks??-9);return E.kt===i&&v>0&&v<.5?sin(v*26)*.16*(1-v*2):0},dy=ne*.9-m*3,bas=sin(t*.55)*.035+(dedeKonusur()?-.035:.02)-m*.09,hiz=m?3.4:1.25,B=o.s.find(q=>q[0]==='bas'),kirp=(t%5.3)<.17||(t%5.3>2.9&&t%5.3<3.06)&&(t%10.6>5.3);
  const bs=f=>et(B[7],B[8],{r:bas,dy},f);
  for(const q of o.s){const n=q[0];if(n==='kuyruk')et(q[7],q[8],{r:sin(t*hiz)*.09+sin(t*hiz*2.3)*.03,k:sin(t*hiz-.8)*.05},()=>par(q));
   else if(n==='')et(o.x,q[6]+q[4],{sy:1+ne*.008,sx:1-ne*.003},()=>par(q));
   else if(n==='kulsol'||n==='kulsag')bs(()=>et(q[7],q[8],{r:kul(n==='kulsol'?0:1)+(n==='kulsol'?-1:1)*m*.12},()=>par(q)));
   else if(n==='goz'){if(!kirp&&m<.5)bs(()=>par(q))}else if(n==='kapali'){if(kirp||m>=.5)bs(()=>par(q))}else bs(()=>par(q))}
  if(m>0){c.save();c.globalAlpha=min(1,m)*(1-ara(u,2.2,3.2));c.font='30px Rakkas,serif';c.textAlign='center';c.lineWidth=6;c.lineJoin='round';c.strokeStyle=INK;c.fillStyle='#ffe2a0';const y=o.y0-14-u*9,x=o.x-26+sin(t*30)*1.2;c.strokeText('mırrr',x,y);c.fillText('mırrr',x,y);c.restore()}};
 el.oksa=(X,Y)=>{const o=G('C')[0];if(!o)return false;const r=v.getBoundingClientRect(),x=((X-r.left)*v.width/r.width-ox)/S,y=((Y-r.top)*v.height/r.height-oy)/S;if(x<o.x0-8||x>o.x1+8||y<o.y0-8||y>o.y1+8)return false;(st.esref??={ku:3}).ok=st.t||0;window.SES?.bas();window.SES?.efekt('mirla');window.BASARIM?.kedi();return true};
 // === SAHNELER
 const SAH={
 ev(t,dt){if(!st.kar){st.kar=Array.from({length:70},()=>[rg(608,992),rg(172,458),rg(1.6,3.8),rg(18,46),rg(0,TAU)])}
  c.save();c.beginPath();c.rect(612,176,376,284);c.clip();c.fillStyle='#fff';for(const p of st.kar){p[1]+=p[3]*dt;if(p[1]>462)p[1]=170;c.globalAlpha=.92;c.beginPath();c.arc(p[0]+sin(t*.9+p[4])*12,p[1],p[2],0,TAU);c.fill()}c.globalAlpha=1;c.restore();
  // pencerenin kayıtları karın önünde kalsın
  c.drawImage(ar,ar.width*.4955,ar.height*.18,ar.width*.0095,ar.height*.335,W*.4955,H*.18,W*.0095,H*.335);c.drawImage(ar,ar.width*.382,ar.height*.333,ar.width*.237,ar.height*.016,W*.382,H*.333,W*.237,H*.016);
  const n=tit(t,1),O=G('O'),q=st.soz;isik(1318,500,520+30*n,.2+.06*n);if(Math.random()<dt*5)kor(1318,500,.7);
  for(const o of ob){if(o.t==='O'){const dede=o===O[0],kon=dede?dedeKonusur():!dedeKonusur(),e=yum((t-q)/.6),k=kon?e:1-e;
    if(dede)kukla(o,t,{bas:(sin(t*2.3)*.045+sin(t*3.7)*.02)*k-.02*(1-k),el:1,kol:(sin(t*2.6)*.13+sin(t*4.1)*.06-.04)*k+.16*(1-k),bdy:sin(t*4.6)*1.6*k});
    else kukla(o,t,{bas:kon?(sin(t*2.8)*.05)*k:(-.1+sin(t*.9)*.03)*(1-k*.6),bdy:kon?sin(t*5)*1.6*k:-2})}else if(o.t==='f'){alev(o,t);const g=tit(t,4);ciz(o,{dx:16,sx:.62,sy:.62*(1+.14*g),k:.1*g});ciz(o,{dx:-15,sx:.55,sy:.55*(1-.14*g),k:-.1*g})}else if(o.t==='C')esref(o,t,q);else varsayilan(o,t)}
  // sobanın ışığı halının ve yüzlerin üstünde gezer
  isik(1180,760,470,.13+.05*n,ISIK,150);parca(t,dt)},
 oba(t,dt){let k=0,kz=0;kuslar(t,300,96,5,.9);for(const o of ob){if(o.t==='k'){const cocuk=o.h<150;k++;if(cocuk){const j=(t*1.05+o.p)%2.6,u=j<.5?sin(j/.5*PI):j<1?sin((j-.5)/.5*PI)*.6:0;halk(o,t,1,{dy:-u*24,r:sin(t*3+o.p)*.035})}else halk(o,t,1.2,{r:k===1?sin(t*1.7)*.035:0})}else if(o.t==='c')ciz(o,{k:sin(t*.8+o.p)*.005});else varsayilan(o,t)}if(Math.random()<dt*7)kor(rg(805,900),640,.8);parca(t,dt)},
 defter(t){const Q=G('q'),b=t*2.7,yazan=Math.floor(b);let kal=null;
  for(const o of ob){if(o.t==='q'){const i=+o.n-1,u=kis(b-i),q=o.s[0];if(u<=0)continue;const w=q[3]*u;rs(q[1],q[2],w,q[4],q[5],q[6],w,q[4]);if(u<1)kal=[q[5]+w,q[6]+q[4]*.6+sin(t*22)*4]}
   else if(o.t==='m'){const buyuk=o.n==='buyuk',i=buyuk?0:+o.n.slice(2),bas=buyuk?7.6:2.2+i*1.15,u=(t-bas)/.32;if(u<=0)continue;if(buyuk){c.save();c.beginPath();const y=ara(t,bas,bas+1.5);c.rect(o.x0-9,o.y0-9,(o.w+18)*y,o.h+18);c.clip();tum(o);c.restore()}else{const s=1+1.5*(1-yum(u));ciz(o,{y:o.y-o.h/2,sx:s,sy:s,a:kis(u)});if(u>.8&&u<4){c.globalAlpha=kis(1-(u-.8)/3)*.5;c.strokeStyle='#c9302a';c.lineWidth=5;c.beginPath();c.arc(o.x,o.y-o.h/2,60+u*16,0,TAU);c.stroke();c.globalAlpha=1}}}
   else if(o.t==='k'){const ka=o.i===G('k')[0].i,te=o.i===G('k')[1].i;halk(o,t,1,{r:ka?sin(t*9)*.007*(b<18?1:0)-.01:te?sin(t*1.3)*.022:0,sx:1})}else varsayilan(o,t)}
  if(kal){et(kal[0],kal[1],{r:.32+sin(t*18)*.05},()=>{c.fillStyle='#fdf6e8';c.strokeStyle=INK;c.lineWidth=3;c.lineJoin='round';c.beginPath();c.moveTo(kal[0],kal[1]);c.lineTo(kal[0]+7,kal[1]-34);c.quadraticCurveTo(kal[0]-14,kal[1]-92,kal[0]+16,kal[1]-122);c.quadraticCurveTo(kal[0]+44,kal[1]-74,kal[0]+13,kal[1]-34);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(kal[0]+9,kal[1]-34);c.lineTo(kal[0]+16,kal[1]-108);c.stroke()})}},
 caldiran(t,dt){const g=ara(t,0,3.2);let sy=0;for(const o of ob){if(o.t==='r')ciz(o,{y:o.y-o.h/2,r:t*.12,sx:1+sin(t*1.5)*.012,sy:1+sin(t*1.5)*.012});else if(o.t==='k'||o.t==='z'){const f=o.x<800?1:-1,ad=1-g,b=abs(sin(t*5+o.i*.8))*7*ad;if(o.t==='z'){const q=sin(t*1.4+f)*.02;ciz(o,{y:602,dx:-f*110*ad,k:q,dy:-b*.4+sin(t*2)*2})}else ciz(o,{dx:-f*110*ad+sin(t*.7+o.i)*2,dy:-b-abs(sin(t*1.8+o.i*1.3))*2,r:f*.015+sin(t*1.3+o.p)*.014})}else if(o.t==='y'){const L=o.n==='sol',g=v.width/S;if(g<1000){const p0=L?190:1410;c.save();c.translate(800+(L?-1:1)*(g/2-44),170);c.scale(.72,.72);c.translate(-p0,-204);c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.moveTo(p0,194);c.lineTo(p0,540);c.stroke();bayrak(o,t,L);c.restore()}else bayrak(o,t,L)}else varsayilan(o,t)}
  if(P.length<34&&Math.random()<dt*7)P.push({k:'yap',x:rg(-60,1600),y:rg(-30,200),vx:rg(14,44),vy:rg(34,64),s:rg(3,6),f:rg(0,6),r:Math.random()<.5?'#ffb35a':'#4a1a28',o:rg(8,13),t:0});parca(t,dt);
  isik(800,330,330,.16+.05*sin(t*1.5))},
 sam(t,dt){st.yl||(st.yl=yst(46,20,1580,10,400));yildizlar(t,st.yl);isik(800,230,330,.2+.06*sin(t*.9),NUR);for(const o of ob){if(o.t==='r')ciz(o,{y:o.y-o.h/2,r:t*.06});else if(o.t==='O')kukla(o,t,{bas:-.03+sin(t*.6)*.05,bdy:sin(t*.6)*2});else varsayilan(o,t)}
  if(P.length<60&&Math.random()<dt*2.6)P.push({k:'tel',x:rg(720,880),y:rg(360,430),vx:rg(-22,22),vy:6,dip:rg(640,716),r:rg(-.6,.6),u:rg(18,30),s:rg(3.4,5.4),f:rg(0,6),o:16,t:0});parca(t,dt)},
 kafile(t,dt){const y=var_(t,560,9.5);let i=0;if(y.g>.2&&Math.random()<dt*9)P.push({k:'toz',x:rg(200,1300)-y.d,y:rg(715,745),vx:-14,vy:rg(-16,-5),s:rg(2,5),o:1.4,t:0});
  for(const o of ob){const dx=-y.d;if(o.t==='D'){i++;const T=t-9.5-i*.5,bor=T>0&&(T%7)<1.5?sin((T%7)/1.5*PI):0;kukla(o,t,{f:y.f+i*1.9,g:y.g,kol:-bor*.12,bas:-bor*.05},{dx})}
   else if(o.t==='j'){const d=y.g>0?0:min(1,(t-9.5)*.6);ciz(o,{dx,r:sin(y.f*.9)*.07*y.g+sin(t*2.6)*.085*d,dy:-abs(sin(y.f*.9))*6*y.g-abs(sin(t*2.6))*7*d})}
   else if(o.t==='h'){const d=y.g;o.w>150&&o.x>900&&o.x<1200?0:0;ciz(o,{dx,dy:-abs(sin(y.f*1.2+1))*9*d,r:sin(y.f*1.2)*.045*d+sin(t*.9)*.014})}
   else if(o.t==='k')halk(o,t,1.6);else varsayilan(o,t)}parca(t,dt)},
 yuz(t){st.yl||(st.yl=yst(60,10,1590,10,880));yildizlar(t,st.yl);isik(800,350,480+20*sin(t*1.1),.3+.1*sin(t*1.1),NUR);const ac=yayli(t/1.6);for(const o of ob){if(o.t==='r')o.n==='yaprak'?et(800,350,{r:t*.1,sx:.7+.3*ac,sy:.7+.3*ac},()=>tum(o)):et(800,350,{r:-t*.055,a:ara(t,.6,2.4)},()=>tum(o));
   else if(o.t==='l'){const s=o.x<800,k=sin(t*1.2+(+o.n)*.7)*.07;ciz(o,{x:s?o.x1:o.x0,y:o.y-o.h/2,r:s?k:-k})}
   else if(o.t==='o')ciz(o,{x:800,y:o.y1,sy:.2+.8*yayli((t-.7)/1.6)+sin(t*.9)*.012,sx:1+sin(t*.9)*.01});
   else if(o.t==='F')kukla(o,t,{},{sx:1+sin(t*1.1)*.008,sy:1+sin(t*1.1)*.008});
   else if(o.t==='u')kukla(o,t,{},{dy:sin(t*1.1+o.p)*18,dx:cos(t*.5+o.p)*24,r:sin(t*.8+o.p)*.05});
   else if(o.t==='e'||o.t==='h'||o.t==='j')kukla(o,t,{},{dy:sin(t*.8+o.p)*8,r:sin(t*.6+o.p)*.03});else varsayilan(o,t)}},
 magara(t,dt){const F=G('f'),K=G('k');if(!st.golge){const o=K[0],q=o.s[0],g=document.createElement('canvas');g.width=q[3];g.height=q[4];const x=g.getContext('2d');x.drawImage(pr,q[1]*K,q[2]*K,q[3]*K,q[4]*K,0,0,q[3],q[4]);x.globalCompositeOperation='source-in';x.fillStyle='#1a0810';x.fillRect(0,0,q[3],q[4]);st.golge=g}
  const n=tit(t,2);isik(800,560,300+24*n,.42+.12*n);
  c.save();c.beginPath();c.ellipse(795,612,232,300,0,PI,TAU);c.clip();const a=K[0];for(const[d,s,p]of[[-86,1.22,0],[94,1.12,2]]){const w=tit(t*.7,p);c.globalAlpha=.55+.1*w;const W2=a.w*s*(1+.03*w),H2=a.h*s*(1+.05*w);c.drawImage(st.golge,a.x+d-W2/2+w*7,a.y-H2,W2,H2)}c.globalAlpha=1;c.restore();
  F.slice(0,7).forEach((o,i)=>{const u=(t-.7-i*.75)/.55;if(u>0){isik(o.x,o.y-20,150,.34*kis(u)*(1+.2*tit(t,i)));alev(o,t,yayli(u));if(u<1.2&&!st.ev['f'+i]){st.ev['f'+i]=1;for(let j=0;j<9;j++)kor(o.x,o.y-16,.8)}}});
  for(const o of ob){if(o.t==='f'){if(o.y0>400)alev(o,t)}else if(o===K[0])ciz(o,{r:sin(t*1.1)*.022,sy:1+sin(t*1.5)*.012,dy:-abs(sin(t*1.1))*3});else if(o.t==='k'||o.t==='v'){const y=(o.x<800?1:-1),v=o.t==='v',e=G('k').find(k=>k!==K[0]&&abs(k.x-y*2-o.x)<70)||o,z=sin(t*1.5+e.x*.012);ciz(o,{y:712,r:z*.02,dy:-abs(z)*(v?13:4)*ara(t,5,8)})}else varsayilan(o,t)}
  if(Math.random()<dt*10)kor(Math.random()<.5?612:978,650);parca(t,dt)},
 ustura(t,dt){const u=t%4.2,g=u<1.9?yum(u/1.9):u<2.5?1:1-yum((u-2.5)/1.5),kes=u<1.9,n=tit(t,0);for(const o of ob){if(o.t==='f'){isik(o.x,o.y-30,190+16*tit(t,o.p),.16+.07*tit(t,o.p+1));alev(o,t)}else if(o.t==='F')kukla(o,t,{},{sy:1+sin(t*1.2)*.004,r:sin(t*.6)*.004});else if(o.t==='us')et(1612,600,{r:-.012+g*.05,sx:1+(6+g*34)/745,dy:-46+g*58},()=>tum(o));else varsayilan(o,t)}
  if(kes&&u>.25&&P.length<90&&Math.random()<dt*7)P.push({k:'tel',x:880-g*20+rg(-14,24),y:330-46+g*66+rg(-16,16),vx:rg(10,62),vy:rg(4,40),dip:rg(790,884),r:rg(-1,1),u:rg(20,36),s:rg(3.4,5.6),f:rg(0,6),o:22,t:0});parca(t,dt);isik(800,420,430,.09+.03*n)},
 yol(t,dt){const y=var_(t,150,8),k=y.d/150;kuslar(t,900,150,6,.95);for(const o of ob){if(o.t==='D')kukla(o,t,{f:y.f*2.6,g:y.g?max(.55,y.g):0,bas:t>9?sin(t*.5)*.05:0,kol:t>10&&(t%8)<1.4?-sin((t%8)/1.4*PI)*.12:0},{dx:-k*46,dy:k*170,sx:1+k*.14,sy:1+k*.14});else if(o.t==='j'){const h=ara(t,1.5,5.5),e=1-h,ko=e>0&&t>1.5?1:0;kukla(o,t,{kh:9},{dx:-e*520,dy:e*120-abs(sin(t*9))*12*ko,r:sin(t*9)*.07*ko})}else varsayilan(o,t)}parca(t,dt)},
 yuruyus(t,dt){const X=[110,330,560,790,1010,1230,1470],b=G('b')[0],v=34,yl=t*v;
  X.forEach((x,i)=>{const cx0=x+(i%2?-30:30),mx=(x+800)/2,ex=2*mx-cx0,gr=ara(t,.6+i*.22,4+i*.22);const nok=u=>{let A,B,C,q;if(u<.5){q=u*2;A=[x,420];B=[cx0,300];C=[mx,210]}else{q=u*2-1;A=[mx,210];B=[ex,120];C=[800,96]}const p=1-q;return[p*p*A[0]+2*p*q*B[0]+q*q*C[0],p*p*A[1]+2*p*q*B[1]+q*q*C[1]]};
   for(let j=0;j<44;j++){const u=((j/44+t*.055)%1);if(u>gr)continue;const[a,d]=nok(u);const r=11+u*15;isik(a+sin(t*1.1+u*9+i)*7*(1-u),d,r*1.8,.4*(1-u*.35)*kis((gr-u)*7),DUMAN)}});
  if(b){const u=yayli((t-3.2)/2.2);isik(800,90,330,.3*kis(u)*(1+.2*sin(t)),NUR);if(u>0)ciz(b,{y:b.y-b.h/2,sx:u*(1+sin(t*.9)*.02),sy:u*(1+sin(t*1.2)*.03),a:kis(u*1.3)})}
  let i=0;for(const o of ob){if(o.t==='b'||o.t==='du')continue;if(o.t==='k'||o.t==='v'||o.t==='D'||o.t==='h'&&o.y0>560||o.t==='j'){i++;if(o.x1>=1598&&o.x<1590&&o.w<60||o.x0<=0)continue;const T=o.t==='k'||o.t==='v'?1690:1840,xx=((o.x+yl+90)%T)-90,dx=xx-o.x,ph=yl*.075+o.p*2;
     if(o.t==='D')kukla(o,t,{f:ph,g:.95},{dx,sx:-1});else if(o.t==='j'&&o.w<100)kukla(o,t,{},{dx,dy:-abs(sin(ph*1.6))*7,r:sin(ph*1.6)*.04});else if(o.t==='v')ciz(o,{dx,dy:-abs(sin(ph))*8});else ciz(o,{dx,dy:-abs(sin(ph))*(o.t==='k'?6:8),r:sin(ph)*(o.t==='j'?.06:.03)})}else varsayilan(o,t)}
  if(P.length<50&&Math.random()<dt*12)P.push({k:'toz',x:rg(0,1600),y:rg(800,880),vx:-10,vy:rg(-18,-5),s:rg(2,5),o:1.6,t:0});parca(t,dt)},
 sehir(t,dt){st.yl||(st.yl=yst(22,20,1580,10,170));yildizlar(t,st.yl);const u=ara(t,0,8.5),dx=-(1-u)*(v.height>v.width?190:430)+sin(t*.35)*14*u,r=sin(t*2.1)*.022,dy=sin(t*2.1+.8)*7,A={x:650,y:800,dx,dy,r};
  for(const o of ob){if(o.t==='s'){su(o,t,16);for(let j=0;j<4;j++){const q=(t*.33+j/4)%1;c.globalAlpha=(1-q)*.75;c.strokeStyle='#fdf6e8';c.lineWidth=6*(1-q)+1;c.beginPath();c.ellipse(660+dx-q*60,832,120+q*330,14+q*46,0,0,TAU);c.stroke()}c.globalAlpha=1}
   else if(o.t==='at'){et(A.x,A.y,A,()=>tum(o));if(o.n==='bacak'){c.save();et(A.x,A.y,A,()=>{c.beginPath();c.rect(0,0,W,668);c.clip();oyuncu(t,655,910,.86,1,{kol:-.05+sin(t*.9)*.03,bas:sin(t*.7)*.04,ar:sin(t*2.1)*.06})});c.restore()}}
   else if(o.t==='ko')ciz(o,o.n==='isik'?{dx,sx:1+sin(t*2.1)*.05,a:.8}:{dx:dx+sin(t*1.7+o.p)*9,dy:sin(t*2.6+o.p)*7,sx:1+sin(t*2.1+o.p)*.12});else varsayilan(o,t)}
  if(P.length<70&&Math.random()<dt*(20-u*8))P.push({k:'su',x:(Math.random()<.5?560:760)+dx+rg(-24,24),y:846,vx:rg(-70,60),vy:rg(-150,-70),s:rg(1.6,4),o:rg(.6,1.1),t:0});parca(t,dt)},
 divan(t,dt){st.dus||(st.dus={1:-9,3:-9},st.duydu=m=>{const s=/bir yaprak düştü/.test(m)?2:/yaprak daha/.test(m)?4:/yaprak kalmadı/.test(m)?5:0;if(s&&st.dus[s]===undefined)st.dus[s]=st.t||0},st.duydu(st.metin));const K=G('k'),p=st.kim==='p',e=yum((t-st.soz)/.5);
  for(const x of[180,470])isik(x,430,210,.12+.03*sin(t*.7+x),NUR);
  for(const o of ob){if(o.t==='k'){if(o===K[0])ciz(o,{sy:1+sin(t*1.6)*.004,dy:p?sin(t*4.4)*1.4*e:0});else halk(o,t,o.x<400?.5:1.2,{r:o.x>400?sin(t*2)*.012*(p?1:0):0})}
   else if(o.t==='p'){const b=st.dus[o.n];if(b===undefined)continue;const u=kis((t-b)/2.6);if(u<1){const q=yum(u);et(o.x,o.y-o.h/2,{dx:(1180-o.x)*(1-q)+sin(u*11)*60*(1-u),dy:(500-o.y)*(1-u**1.5),r:sin(u*11)*.7*(1-u),sy:.55+.45*abs(cos(u*9)),a:kis(u*8)},()=>tum(o))}else tum(o)}
   else if(o.t==='j')kukla(o,t,{kh:4});else varsayilan(o,t)}
  oyuncu(t,470,850,1,1,{bas:st.kim==='s'?sin(t*2.6)*.04:0,ar:st.kim==='s'?(.06+sin(t*2.2)*.09)*e:0});
  if(P.length<26&&Math.random()<dt*4)P.push({k:'toz',x:rg(80,620),y:rg(300,620),vx:4,vy:rg(3,10),s:rg(1,2.6),o:5,t:0});parca(t,dt)},
 cem(t,dt){const F=G('f'),K=G('k'),ate=F.find(o=>o.h>90),kand=F.filter(o=>o!==ate),D=G('D'),n=tit(t,1),don_=st.evre?t-st.evt:0,hz=st.evre?ara(don_,0,3):0;st.aci=(st.aci||0)+dt*.62*hz;
  kand.map((o,i)=>[o,i]).sort((a,b)=>a[0].x-b[0].x).forEach(([o],i)=>{const u=(t-.4-i*.24)/.4;if(u>0){isik(o.x,o.y-8,62+6*tit(t,i),.4*kis(u)*(1+.2*tit(t,i)));alev(o,t,yayli(u))}});
  const dan=K.filter(o=>(o.x>600&&o.x<700||o.x>820&&o.x<1010)&&o.w>150&&o.h>190),otur=K.filter(o=>!dan.includes(o));
  const sal=o=>{const g=hz?sin(t*2.15)*.045*hz:0;halk(o,t,1.2,{r:g,dy:hz?-abs(sin(t*2.15))*4*hz:0})};otur.filter(o=>o.y<760).forEach(sal);
  isik(800,770,520+30*n,.3+.08*n,ISIK,150);
  // halka: beş can ateşin çevresinde döner
  const B=[[D[0],2.72],[D[1],.42],[dan[0],4.2],[dan[1],5.2],['o',1.95]],e=ara(don_,0,5),L=[];B.forEach(([o,a0],i)=>{if(st.oyuncu&&(sec.tip==='baci'&&i===0||sec.tip==='sair'&&i===1))return;const he=[2.72,.21,3.98,5.24,1.47][i],a=a0+(he-a0)*e+st.aci,x=800+305*cos(a),y=786+68*sin(a);L.push({o,x,y,a,i})});L.push({ate:1,y:786,x:800});L.sort((p,q)=>p.y-q.y);
  for(const q of L){if(q.ate){if(ate)alev(ate,t);continue}const s=.9+.1*sin(q.a),sp=st.aci*3.4+q.i*1.3,don1=hz?cos(sp):1,dz=hz*(don1<0?-1:1)*max(.42,abs(don1))+(1-hz),f=t*4.4+q.i,zip=-abs(sin(f*.5))*9*hz;
   isik(q.x,q.y+4,80,.35*hz,GOLGE,16);
   if(q.o==='o'){c.save();c.translate(q.x,q.y+58);c.scale(dz,1);oyuncu(t,0,0,.6*s,1,{f,g:hz*.8,ar:(.55+sin(t*2.15)*.3)*hz,bas:sin(t*2.15)*.07*hz});c.restore()}
   else if(q.o?.t==='D')kukla(q.o,t,{f,g:hz*.8,ar:(.55+sin(t*2.15+q.i)*.3)*hz,bas:sin(t*2.15)*.07*hz},{dx:q.x-q.o.x,dy:q.y+58-q.o.y,sx:dz*s,sy:s});
   else if(q.o)ciz(q.o,{dx:q.x-q.o.x,dy:q.y+20-q.o.y+zip,sx:dz*s,sy:s,r:sin(t*2.15+q.i)*.05*hz})}
  otur.filter(o=>o.y>=760).forEach(sal);
  if(Math.random()<dt*(7+hz*12))kor(800,730,1.1);parca(t,dt)},
 taht(t,dt){gunes(t,dt);for(const o of ob){if(o.t==='k'){const u=st.ev.yol?ara(t-st.ev.yol,0,2.2):0;halk(o,t,1,{dx:-u*(20+(o.x*.12)),r:-.02*u})}else if(o.t==='j')kukla(o,t,{kh:5});else varsayilan(o,t)}
  oyuncu(t,740,800,.74,1,{bas:sin(t*.6)*.05,ar:sin(t*.9)*.03});parca(t,dt);st.duydu||(st.duydu=m=>{if(/yavaşça açıldı/.test(m)&&!st.ev.yol)st.ev.yol=st.t||.01},st.duydu(st.metin))},
 tahtbos(t,dt){gunes(t,dt);for(const o of ob){if(o.t==='kes'){const u=ara(t,.7,2.6);if(u>.9){isik(o.x,o.y-20,150+14*sin(t*1.6),.5*ara(t,2.5,4)*(1+.2*sin(t*1.6)),NUR);if(Math.random()<dt*5)P.push({k:'toz',x:o.x+rg(-50,50),y:o.y-26,vx:rg(-5,5),vy:rg(-34,-14),s:rg(1.4,3.4),o:2.6,t:0})}ciz(o,{dy:-(1-u)*130,a:kis(u*3),r:(1-u)*.12})}else if(o.t==='k')halk(o,t,1,{dy:-abs(sin(t*1.6+o.p))*2,r:ara(t,2.6,4)*(o.x<1220?.03:-.03)});else if(o.t==='j')kukla(o,t,{kh:9});else varsayilan(o,t)}parca(t,dt)},
 oturus(t,dt){const n=sin(t*.8);st.duydu||(st.duydu=m=>{if(/kâtip geldi/.test(m))st.ev.kat=st.t||.01;if(/Köpek o gece/.test(m))st.ev.kop=st.t||.01},st.duydu(st.metin));const K=G('k');isik(800,420,460,.13+.04*n);
  c.save();c.beginPath();c.rect(0,0,W,590);c.clip();oyuncu(t,800,840,.92,1,{bas:st.ev.kop?.09:sin(t*.5)*.02});c.restore();
  for(const o of ob){if(o.t==='k'){if(o===K[2]){const u=st.ev.kat?ara(t-st.ev.kat,0,3.4):0;halk(o,t,1,{dx:(1-u)*620,dy:u<1&&u>0?-abs(sin(t*6))*6:0,r:u===1?sin(t*8)*.006:0})}else halk(o,t,.5)}
   else if(o.t==='j'){const u=st.ev.kop?(t-st.ev.kop-.8)/6:0;if(u<=0)kukla(o,t,{kh:1.6});else if(u<1.05){const x=u*760;kukla(o,t,{kh:2},{sx:-1,dx:-x,dy:u*26-abs(sin(x*.07))*8,r:sin(x*.07)*.04})}}else varsayilan(o,t)}
  const k=st.ev.kop?.24*ara(t-st.ev.kop,0,5):0;if(k){c.fillStyle=`rgba(8,3,16,${k})`;c.fillRect(0,0,W,H)}},
 tepeler(t,dt){st.yl||(st.yl=yst(120,10,1590,8,520));yildizlar(t,st.yl);
  const ky=(t-5)%11;if(t>5&&ky<1.1){const u=ky/1.1,x=1380-u*620,y=60+u*190,g=c.createLinearGradient(x,y,x+150,y-46);g.addColorStop(0,`rgba(255,250,220,${sin(u*PI)})`);g.addColorStop(1,'rgba(255,250,220,0)');c.strokeStyle=g;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+150,y-46);c.stroke()}
  const F=G('f');let i=0;for(const o of ob){if(o.t==='du'){const f=+o.n-1,x=[640,790,960,1130,1290,1440,1570][f],y=[592,570,580,560,580,570,592][f];for(let j=0;j<11;j++){const u=(j/11+t*.05+f*.13)%1;isik(x+sin(u*5+t*.5+f)*14*u+u*30,y-u*(300+f*6),13+u*24,.3*sin(u*PI),DUMAN)}}
   else if(o.t==='f'){isik(o.x,o.y-14,64+6*tit(t,o.p),.4+.12*tit(t,o.p));alev(o,t)}
   else if(o.t==='s')su(o,t,5);
   else if(o.t==='j'||o.t==='a'&&o.x>1000)continue;else varsayilan(o,t)}
  // yol sola, karanlığa çıkar
  const YOL=[[600,935],[520,862],[420,790],[300,745],[200,712],[120,684],[52,652]],nerde=u=>{const q=kis(u,0,.999)*6,i=Math.floor(q),f=q-i;return[YOL[i][0]+(YOL[i+1][0]-YOL[i][0])*f,YOL[i][1]+(YOL[i+1][1]-YOL[i][1])*f]},hiz=v.height>v.width?.5:sec.tip?1:.8;
  const it=G('j')[0],u=.12+t*.034*hiz,ky2=it&&nerde(u+.11);
  if(it&&u+.11<1){const s=1-(u+.11)*.42;kukla(it,t,{kh:6},{dx:ky2[0]-it.x,dy:ky2[1]-it.y-abs(sin(t*5))*4,r:sin(t*5)*.03,sx:s,sy:s})}
  if(sec.tip&&u<1){const[x,y]=nerde(u),s=.62*(1-u*.52),fa=kis((1-u)*9);c.globalAlpha=fa;oyuncu(t,x,y,s,-1,{f:t*3.1,g:.9});c.globalAlpha=1}
  for(const o of ob)if(o.t==='a'&&o.x>1000)agac(o,t)}};
 // tahtın üstüne vuran güneş
 function gunes(t,dt){const a=ara(t,.3,3.6),d=sin(t*.5)*.08;isik(800,470,240,.32*a,NUR);const u=ara(t,1.2,5);if(u>0){const L=[[[720,430],[900,430],[1330,700],[1090,790]],[[760,420],[840,420],[1250,640],[1150,700]]];L.forEach((q,i)=>{const g=c.createLinearGradient(800,430,1240,700);g.addColorStop(0,`rgba(255,246,205,${(.5+d)*u})`);g.addColorStop(1,`rgba(255,240,180,${(.1+d*.4)*u})`);c.fillStyle=g;c.beginPath();q.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0]+(j>1?sin(t*.3+i)*14:0),p[1]));c.closePath();c.fill()});isik(1220,560,250,(.34+d)*u,NUR)}
  if(P.length<60&&Math.random()<dt*11*u){const q=Math.random();P.push({k:'toz',x:800+q*430+rg(-50,50),y:450+q*230+rg(-50,60),vx:rg(-4,6),vy:rg(-6,6),s:rg(1.2,3.2),o:rg(3,6),t:0})}}
 st.t=0;const k={tuval:v,kare(dt){st.t+=dt;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,v.width,v.height);c.setTransform(S,0,0,S,ox,oy);c.globalAlpha=1;(SAH[ad]||(t=>ob.forEach(o=>varsayilan(o,t))))(st.t,dt)}};
 el.ileri=(s,adim=.05)=>{for(let i=0;i<s/adim;i++)k.kare(adim)};k.kare(0.001);canli.push(k);kutu.classList.add('canliydi');if(!don)don=requestAnimationFrame(dongu)}
return{tak,hazirla:ad=>hazirla(ad).catch(()=>{}),dervis}})();
