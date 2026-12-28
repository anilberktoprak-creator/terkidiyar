// SAHNELER: her insan, ağaç, tente, bayrak, ateş ayrı bir parça; kendi huyunca kıpırdar
{
const zem=document.getElementById('zem'),orta=document.getElementById('orta'),cv=document.createElement('canvas');cv.id='zemcan';cv.setAttribute('aria-hidden','true');zem.append(cv);
const g=cv.getContext('2d'),TAU=Math.PI*2,RS={},IC=new Set(['kadi','pazar','magara','ruya','r_agac','r_ates','r_sehir','r_av','r_kopru','r_kulhan']),GOLGE=new Set(['magara','r_kulhan','r_ates']);
let W=0,H=0,O=1,ad='',P=[],arka=null,parca=null,koyu=null,kiv=[],hazir=false,son=0,gor=true,v='ogle',vk=0;
let K=1;// parça resminin 1000 birimlik sahneye göre keskinliği
const rs=(im,x,y,w,h,...d)=>g.drawImage(im,x*K,y*K,w*K,h*K,...d);
const kis=(x,a,b)=>Math.max(a,Math.min(b,x)),yum=u=>u*u*(3-2*u);
const boy=()=>{const w=orta.clientWidth,h=orta.clientHeight;if(!w||!h)return;O=Math.min(innerWidth<700?1.5:1.75,devicePixelRatio||1);W=w;H=h;cv.width=Math.round(w*O);cv.height=Math.round(h*O);son=0};new ResizeObserver(boy).observe(orta);new IntersectionObserver(e=>gor=e[e.length-1].isIntersecting).observe(orta);
const res=u=>RS[u]??=new Promise((r,y)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>{delete RS[u];y()};i.src=u});
// MEVSİM: aynı resim kışın kar tutar, baharda çiçek açar, güzün sararır. Resim yüklenince bir kez boyanır
const IKLIMSIZ=new Set([...IC,'kar']),MB=new Map();
const benek=(x,y,o)=>{const h=(a,b)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)},X=x/o,Y=y/o,i=Math.floor(X),j=Math.floor(Y),u=X-i,w=Y-j,a=u*u*(3-2*u),b=w*w*(3-2*w);return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b};
// her resimde toprağın başladığı çizgi (beş nokta) ve boyanmayacak yapılar [x0,x1,y1]
const YERI={dag:[.71,.69,.7,.71,.7],deniz:[.8,.8,.8,.8,.8],frig:[.63,.635,.635,.63,.63],gecit:[.795,.79,.8,.78,.79],harabe:[.6,.585,.605,.605,.605],kale:[.695,.71,.71,.7,.71],kaplica:[.575,.55,.595,.6,.6],kasaba:[.61,.61,.62,.62,.62],koy:[.565,.56,.58,.6,.585],orman:[.565,.545,.565,.58,.545],ova:[.485,.485,.485,.485,.485],peri:[.6,.61,.61,.61,.61],sedir:[.6,.58,.605,.605,.585],su:[.515,.505,.525,.53,.51],tasoyma:[.625,.61,.62,.62,.62],tekke:[.6,.59,.61,.605,.6],yol:[.6,.58,.61,.625,.59],ziyaret:[.625,.605,.62,.61,.6]},YAPILI={frig:[.4,.9,.84],peri:[.26,1.01,.8],tasoyma:[.46,.815,.84],tekke:[.5,.96,.76],ziyaret:[.555,.8,.785]};
// Boyama uzun iş: her birkaç satırda bir durabilir (yield), arada oyun akmaya devam eder
function* boya(im,m,L,ad){const Uf=YERI[ad]||[.6,.6,.6,.6,.6],Yp=YAPILI[ad],ufuk=x=>{const q=kis(x,0,.9999)*4,i=q|0;return Uf[i]+(Uf[i+1]-Uf[i])*(q-i)},yapida=(x,y)=>Yp&&x>Yp[0]&&x<Yp[1]&&y<Yp[2],kozalak=ad==='sedir';const c=document.createElement('canvas'),w=c.width=im.width,h=c.height=im.height,x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);yield;const D=x.createImageData(w,h),d=D.data,o=w/1000,SER=64;for(let y=0;y<h;y+=SER){d.set(x.getImageData(0,y,w,Math.min(SER,h-y)).data,y*w*4);yield}
 // gürültüyü seyrek ızgarada hesapla
 const gs=6,gw=Math.ceil(w/gs)+1,gh=Math.ceil(h/gs)+1,G=new Float32Array(gw*gh);for(let j=0;j<gh;j++){for(let i=0;i<gw;i++)G[j*gw+i]=.65*benek(i*gs,j*gs,46*o)+.35*benek(i*gs,j*gs,15*o);if(j%8===7)yield}
 const UX=new Float32Array(w);for(let X=0;X<w;X++)UX[X]=ufuk(X/w);const boyaR=function*(x0,y0,x1,y1,agac){const H=y1-y0,dar=kozalak||(x1-x0)/H<.52,ton=agac?((x0*7+y0*3)%10)/10:0;for(let y=Math.max(0,y0|0);y<Math.min(h,y1);y++){if(y%8===0)yield;for(let X=Math.max(0,x0|0);X<Math.min(w,x1);X++){const i=(y*w+X)*4;if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),C=mx-mn,lu=.3*r+.59*g+.11*b,n=G[(y/gs|0)*gw+(X/gs|0)],v=(y-y0)/H;let hu=0;if(C)hu=mx===r?((g-b)/C+6)%6*60:mx===g?((b-r)/C+2)*60:((r-g)/C+4)*60;const sa=mx?C/mx:0;let R=r,Q=g,B=b,k=0;
   if(agac){const yap=hu>52&&hu<178&&sa>.13||hu>30&&hu<=52&&sa>.3&&v<.72;if(!yap)continue;
    if(m===1){k=kis((1.12-v*1.35+(n-.5)*1.5)*1.35,.12,.94);const t=Math.min(1.12,lu/118);R=226*t;Q=234*t;B=248*t}
    else if(m===3){if(dar)continue;const q=ton+n*.55,t=lu/128;k=.9;if(q<.55){R=236*t;Q=176*t;B=58*t}else if(q<1.02){R=224*t;Q=128*t;B=48*t}else{R=196*t;Q=78*t;B=46*t}}
    else{if(dar)continue;k=n>.57?kis((n-.57)*9,0,.82):0;const t=lu/118;if(ton<.5){R=250*t;Q=186*t;B=206*t}else{R=252*t;Q=238*t;B=236*t}}}
   else{const UFUK=UX[X],yp_=yapida(X/w,v),yer=!yp_&&v>UFUK&&hu>28&&hu<142&&sa>.1&&sa<.72;
    if(m===1){if(yer){k=.93;const t=Math.min(1.09,.3+lu/235);R=228*t;Q=236*t;B=250*t}else{k=v>UFUK+.1?.12:.42;const t=lu*1.04;R=t*.97;Q=t*1.01;B=t*1.1;if(v>.2&&v<UFUK+.05&&lu>186&&sa<.2&&hu>195){k=.72;R=244;Q=248;B=255}}}
    else if(m===3){if(yer){k=.62+.25*n;R=lu*1.2;Q=lu*(1.0+.05*n);B=lu*.58}else if(v<UFUK){k=.16;R=lu*1.12;Q=lu*.98;B=lu*.8}}
    else if(yer){k=.3;R=lu*.93;Q=lu*1.14;B=lu*.62}}
   if(k){d[i]=r+(R-r)*k;d[i+1]=g+(Q-g)*k;d[i+2]=b+(B-b)*k}}}};
 if(L){const a=w/L.W;for(const p of L.p)if(p[0]==='a')yield*boyaR(p[1]*a,p[2]*a,(p[1]+p[3])*a,(p[2]+p[4])*a,1);else if(p[0]==='b'&&m===1)for(let y=p[2]*a|0;y<(p[2]+p[4])*a;y++)for(let X=p[1]*a|0;X<(p[1]+p[3])*a;X++){const i=(y*w+X)*4;d[i]*=.93;d[i+1]*=.96}}else yield*boyaR(0,0,w,h);
 // güz: yere düşmüş yapraklar; kış: yerde ışıltı; bahar: fazladan çiçek
 for(let y=0;y<h;y+=SER){x.putImageData(D,0,0,0,y,w,Math.min(SER,h-y));yield}if(!L){let s=7;const rn=()=>(s=(s*16807)%2147483647)/2147483647;if(m!==1)for(let i=0;i<(m===3?230:170);i++){const X=rn()*w,UFUK=ufuk(X/w),Y=h*(UFUK+.05+(1-UFUK-.05)*Math.pow(rn(),.8)),q=.5+.8*(Y/h-UFUK),e=x.getImageData(X|0,Math.min(h-1,Y|0),1,1).data;if(yapida(X/w,Y/h)||e[2]>e[1]||e[0]+e[1]<190)continue;x.save();x.translate(X,Y);x.rotate(rn()*3);x.strokeStyle='#4a2a1a';x.lineWidth=.9*o;x.fillStyle=(m===3?['#d8782a','#c9501f','#e0a92e','#a8341c']:['#ffc4dc','#fff6ea','#f08ab0','#fff0a8'])[rn()*4|0];x.beginPath();if(m===3)x.ellipse(0,0,6.4*o*q,2.9*o*q,0,0,7);else for(let j=0;j<5;j++){const a=j*1.257;x.moveTo(0,0);x.arc(Math.cos(a)*2.7*o*q,Math.sin(a)*2.7*o*q,2.3*o*q,0,7)}x.fill();if(m===3)x.stroke();else{x.fillStyle='#e0a92e';x.beginPath();x.arc(0,0,1.5*o*q,0,7);x.fill()}x.restore()}}
 return c}
// işi küçük dilimlere böler; oyuncu başka yere geçerse yarıda bırakır (null döner)
async function dilimle(is,surer){for(;;){const t=performance.now();do{const a=is.next();if(a.done)return a.value}while(performance.now()-t<6);await new Promise(r=>setTimeout(r));if(!surer())return null}}
async function mevsimlik(y,m,a,b,surer){const n=y+m;if(!MB.has(n)){let c;try{const p=await dilimle(boya(a,m,null,y),surer),q=p&&await dilimle(boya(b,m,{W:1500,p:window.SAHNECANLI[y]},y),surer);if(!q)return null;c=[p,q]}catch(e){c=[a,b]}if(MB.size>3)MB.delete(MB.keys().next().value);MB.set(n,c)}return MB.get(n)}
// kar, taç yaprağı, kuru yaprak
let tane=[],mvs=0;const TANE={1:[70,['#ffffff'],[16,46],[-14,10],[1.4,3.4]],2:[20,['#ffc4dc','#fff','#ffe3ee'],[12,24],[10,34],[2.4,4.2]],3:[26,['#c9501f','#e09a2a','#a8341c','#d8782a'],[20,44],[8,40],[3.4,6]]};const ar=(a,b)=>a+Math.random()*(b-a);
const taneKur=m=>{const q=TANE[m];tane=q?Array.from({length:q[0]},()=>({x:ar(0,1000),y:ar(0,460),vy:ar(...q[2]),vx:ar(...q[3]),b:ar(...q[4]),f:ar(0,9),r:q[1][Math.random()*q[1].length|0]})):[]};
function taneCiz(t,d){for(const p of tane){p.y+=p.vy*d;p.x+=(p.vx+13*Math.sin(t*1.2+p.f))*d;if(p.y>466){p.y=-6;p.x=ar(-60,1000)}if(p.x>1010)p.x=-8;if(p.x<-70)p.x=1005;g.fillStyle=p.r;g.globalAlpha=mvs===1?.9:.95;g.beginPath();if(mvs===1)g.arc(p.x,p.y,p.b,0,TAU);else g.ellipse(p.x,p.y,p.b,p.b*(.25+.4*Math.abs(Math.sin(t*2+p.f))),Math.sin(t*1.4+p.f)*1.3,0,TAU);g.fill()}g.globalAlpha=1}
let secNo=0;
function sec(y,m=0){if(IKLIMSIZ.has(y))m=0;if(y===ad&&m===mvs)return;ad=y;mvs=m;taneKur(m);orta.classList.toggle('mvc',!!m&&!AZ);hazir=false;cv.style.opacity=0;const L=window.SAHNECANLI?.[y];if(!L||AZ)return;Promise.all([res(`canli_${y}.webp`),res(`oynar_${y}.webp`)]).then(async([a,b])=>{const no=++secNo,surer=()=>no===secNo&&ad===y&&mvs===m;if(ad!==y||mvs!==m)return;if(m){const c=await mevsimlik(y,m,a,b,surer);if(!c||!surer())return;[a,b]=c}arka=a;parca=b;kiv=[];koyu=null;if(GOLGE.has(y)){koyu=document.createElement('canvas');koyu.width=b.width;koyu.height=b.height;const k=koyu.getContext('2d');k.drawImage(b,0,0);k.globalCompositeOperation='source-in';k.fillStyle='#12060a';k.fillRect(0,0,b.width,b.height)}
 K=b.width/1000;P=L.map(([t,sx,sy,w,h,x,y],i)=>({t,sx:sx/K,sy:sy/K,w:w/K,h:h/K,x,y,f:(i*2.399)%TAU,n:i}));hazir=true;kare(performance.now(),.03);cv.style.opacity=1}).catch(()=>{})}
// yatay dilimler: tabana yakın olan durur, tepe oynar
const yatay=(p,d,dx,dy,o=1,im=parca)=>{for(let y=0;y<p.h;y+=d){const h=Math.min(d,p.h-y),u=1-(y+h/2)/p.h;rs(im,p.sx,p.sy+y,p.w,h,p.x+dx(u,y),p.y+p.h-(p.h-y)*o+(dy?dy(u):0),p.w,h*o+.7)}};
const dikey=(p,d,dy,y0=0,y1=p.h)=>{for(let x=0;x<p.w;x+=d){const w=Math.min(d,p.w-x);rs(parca,p.sx+x,p.sy+y0,w,y1-y0,p.x+x,p.y+y0+dy(x/p.w,x),w+.6,y1-y0)}};
const CIZ={
 a(p,t,r){const s=(.55+.45*r)*Math.min(9,p.h*.045);yatay(p,p.h>110?5:4,u=>s*Math.pow(u,1.7)*(Math.sin(t*1.05+p.f+p.x*.006)+.45*Math.sin(t*2.6+p.f*2)+.5*r))},
 k(p,t){const nef=1+.013*Math.sin(t*1.9+p.f),w=(t*.11+p.f/TAU+p.n*.37)%1,soz=w<.42?1:0,eg=w>.6&&w<.78?Math.sin((w-.6)/.18*Math.PI):0,s=p.h/110;yatay(p,3,(u,y)=>1.5*s*u*Math.sin(t*.8+p.f)+(u>.58?eg*(u-.58)*13*s*(p.n%2?1:-1):0)+(soz&&u>.36&&u<.66?Math.sin((u-.36)/.3*Math.PI)*1.9*s*Math.sin(t*11+p.f)*Math.max(0,Math.sin(t*3.1+p.f)):0),null,nef)},
 h(p,t){const w=(t*.13+p.f)%1,e=w>.55&&w<.8?Math.sin((w-.55)/.25*Math.PI):0;yatay(p,3,u=>(1.2*Math.sin(t*1.1+p.f)+e*5)*Math.pow(u,1.6),null,1+.012*Math.sin(t*2.1+p.f)-.03*e)},
 b(p,t){rs(parca,p.sx,p.sy,p.w,p.h,p.x+24*Math.sin(t*.06+p.f),p.y+2*Math.sin(t*.3+p.f),p.w,p.h)},
 t(p,t,r){const y=Math.round(p.h*.43);rs(parca,p.sx,p.sy+y-1,p.w,p.h-y+1,p.x,p.y+y-1,p.w,p.h-y+1);const s=1+1.3*r;dikey(p,4,(u,x)=>s*(1.4*Math.sin(x*.075+t*2.5+p.f)+.8*Math.sin(x*.16+t*3.7)),0,y+1)},
 c(p,t,r){yatay(p,4,u=>(.8+r)*Math.sin(u*5+t*1.8+p.f)*Math.sin(u*Math.PI))},
 y(p,t,r){dikey(p,2,u=>(1+4.6*u*(.6+.6*r))*Math.sin(u*6.5-t*5.4+p.f)*Math.min(1,u*3))},
 n(p,t){const x=p.x+p.w/2,y=p.y+p.h/2;if(v==='gece'){g.fillStyle='#f6ecca';g.strokeStyle='#2a1a18';g.lineWidth=2.4;g.beginPath();g.arc(x,y,p.w*.27,0,TAU);g.fill();g.stroke();return}const o=1+.025*Math.sin(t*1.3);g.save();g.translate(x,y);g.rotate(.05*Math.sin(t*.5));g.scale(o,o);rs(parca,p.sx,p.sy,p.w,p.h,-p.w/2,-p.h/2,p.w,p.h);g.restore()},
 g(p,t){g.save();g.translate(p.x+p.w/2,p.y+p.h);g.rotate(.035*Math.sin(t*1.1+p.f));rs(parca,p.sx,p.sy,p.w,p.h,-p.w/2+4*Math.sin(t*.35+p.f),-p.h+2.6*Math.sin(t*1.5+p.f),p.w,p.h);g.restore()},
 s(p,t){for(let y=0;y<p.h;y+=7){const h=Math.min(7,p.h-y);g.globalAlpha=.72+.28*Math.sin(t*1.4+y*.21);rs(parca,p.sx,p.sy+y,p.w,h,p.x+7*Math.sin(t*.8+y*.13),p.y+y,p.w,h)}g.globalAlpha=1},
 w(p,t){g.save();g.translate(p.x+p.w/2,p.y+p.h*.16);g.rotate(.045*Math.sin(t*1.3)+.02*Math.sin(t*3.1));rs(parca,p.sx,p.sy,p.w,p.h*.42,-p.w/2,-p.h*.16,p.w,p.h*.42);g.restore();rs(parca,p.sx+p.w*.42,p.sy+p.h*.3,p.w*.16,p.h*.7,p.x+p.w*.42,p.y+p.h*.3,p.w*.16,p.h*.7)},
 d(p,t){for(let y=0;y<p.h;y+=3){const u=1-y/p.h;g.globalAlpha=kis(1.15-u,.1,1)*(.7+.3*Math.sin(t*1.7+p.f));rs(parca,p.sx,p.sy+y,p.w,3,p.x+(2+9*u)*Math.sin(u*6-t*2.1+p.f),p.y+y-6*u,p.w,3.6)}g.globalAlpha=1},
 f(p,t){const o=1+.09*Math.sin(t*9.3+p.f)+.05*Math.sin(t*15.1);yatay(p,3,u=>p.w*.13*Math.pow(u,1.4)*(Math.sin(t*7.2+u*4+p.f)+.5*Math.sin(t*12.7+u*7)),null,o)}};
// ışığın saati
const VAK={sabah:['#ffe0c4','#ffb27a',.2],ogle:['#ffffff','#ffffff',0],aksam:['#ffb488','#ff6a3a',.3],gece:['#5468b8','#2a3a8a',1]};
function kare(ms,d){const t=ms/1000,o=Math.max(W/1000,H/460),x0=(W-1000*o)/2,y0=(H-460*o)*(ad==='kadi'?(H<140?.5:.8):.97);g.setTransform(O*o,0,0,O*o,O*x0,O*y0);g.drawImage(arka,0,0,1000,460);
 const r=.5+.5*Math.sin(t*.45)*Math.sin(t*.17+1),A=P.filter(p=>p.t==='f'),gece=!IC.has(ad)&&v==='gece';
 if(koyu&&A.length)for(const p of P){if(p.t!=='k'&&p.t!=='h')continue;const a=A[0],fx=a.x+a.w/2,yn=p.x+p.w/2<fx?-1:1,n=1.62+.07*Math.sin(t*8.1+p.f)+.05*Math.sin(t*13);g.globalAlpha=.3+.07*Math.sin(t*9.7+p.f);const w=p.w*n,h=p.h*n;rs(koyu,p.sx,p.sy,p.w,p.h,p.x+p.w/2+yn*(44+5*Math.sin(t*6.3+p.f))-w/2,p.y+p.h-h-8,w,h);g.globalAlpha=1}
 for(const p of P)CIZ[p.t]?.(p,t,r);
 if(!IC.has(ad)){const V=VAK[v];if(V[2]){g.globalCompositeOperation='multiply';g.fillStyle=V[0];g.globalAlpha=1;g.fillRect(-50,-50,1100,600);if(v!=='gece'){g.globalCompositeOperation='lighter';const q=g.createLinearGradient(v==='sabah'?0:1000,0,v==='sabah'?700:300,300);q.addColorStop(0,V[1]);q.addColorStop(1,'#0000');g.globalAlpha=V[2];g.fillStyle=q;g.fillRect(-50,-50,1100,600)}g.globalCompositeOperation='source-over';g.globalAlpha=1}
  if(gece){g.fillStyle='#fff3c4';for(let i=0;i<34;i++){const x=(i*271.3)%1000,y=(i*i*17.7)%110;g.globalAlpha=(.35+.5*Math.abs(Math.sin(t*1.3+i)))*(1-y/130);g.beginPath();g.arc(x,y,1+(i%3)*.55,0,TAU);g.fill()}g.globalCompositeOperation='lighter';for(let i=0;i<13;i++){const x=(i*83+60*Math.sin(t*.3+i*2))%1000,y=330+((i*47)%110)+16*Math.sin(t*.7+i),a=Math.max(0,Math.sin(t*1.6+i*1.9));g.globalAlpha=a*.35;g.fillStyle='#d8ff7a';g.beginPath();g.arc(x,y,8,0,TAU);g.fill();g.globalAlpha=a;g.fillStyle='#f6ffb0';g.beginPath();g.arc(x,y,1.9,0,TAU);g.fill()}g.globalCompositeOperation='source-over';g.globalAlpha=1}}
 if(mvs)taneCiz(t,d);
 if(gece)for(const p of P)if(p.t==='n'){const x=p.x+p.w/2,y=p.y+p.h/2,R=p.w*1.3,q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,'#fff6d0');q.addColorStop(.2,'#fff0c0');q.addColorStop(.23,'#dfe6ff44');q.addColorStop(1,'#dfe6ff00');g.globalCompositeOperation='lighter';g.globalAlpha=.75;g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 // ateşin ışığı ve kıvılcımı
 g.globalCompositeOperation='lighter';for(const p of A){const x=p.x+p.w/2,y=p.y+p.h*.6,n=.82+.12*Math.sin(t*8.3+p.f)+.08*Math.sin(t*14.9),R=(p.h*2.3+60)*n*(gece?1.35:1),q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,'#ff9a3a');q.addColorStop(.45,'#ff6a1a55');q.addColorStop(1,'#ff5a0a00');g.globalAlpha=(gece||koyu?.42:.2)*n;g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);if(kiv.length<26&&Math.random()<d*7)kiv.push({x:x+(Math.random()-.5)*p.w*.5,y:p.y+p.h*.4,o:0,v:40+Math.random()*50,f:Math.random()*9})}
 kiv=kiv.filter(k=>(k.o+=d/1.7)<1);for(const k of kiv){k.y-=k.v*d;k.x+=Math.sin(t*4+k.f)*14*d;g.globalAlpha=1-k.o;g.fillStyle='#ffc46a';g.beginPath();g.arc(k.x,k.y,1.9*(1-k.o*.6),0,TAU);g.fill()}g.globalCompositeOperation='source-over';g.globalAlpha=1}
let kay=-999;addEventListener('scroll',()=>kay=performance.now(),{passive:true});
(function don(t){requestAnimationFrame(don);if(t-son<33||!hazir||!W||t-kay<140)return;if(AZ||document.hidden||!gor||!document.getElementById('giris').hidden||window.INTRO?.acikMi()||window.FINAL?.acikMi()||window.ORTULU?.()){son=0;return}const d=son?Math.min(.1,(t-son)/1000):.03;son=t;kare(t,d)})(0);
window.SAHNEOYNA={sec,vakit(x){if(v===x)return;v=x;if(hazir&&!AZ){cv.animate([{opacity:.25},{opacity:1}],{duration:900});kare(performance.now(),.03)}},kapat(){ad='';hazir=false;cv.style.opacity=0}};
}
