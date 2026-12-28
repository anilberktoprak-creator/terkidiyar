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
function sec(y){if(y===ad)return;ad=y;hazir=false;cv.style.opacity=0;const L=window.SAHNECANLI?.[y];if(!L||AZ)return;Promise.all([res(`canli_${y}.webp`),res(`oynar_${y}.webp`)]).then(([a,b])=>{if(ad!==y)return;arka=a;parca=b;kiv=[];koyu=null;if(GOLGE.has(y)){koyu=document.createElement('canvas');koyu.width=b.width;koyu.height=b.height;const k=koyu.getContext('2d');k.drawImage(b,0,0);k.globalCompositeOperation='source-in';k.fillStyle='#12060a';k.fillRect(0,0,b.width,b.height)}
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
 if(gece)for(const p of P)if(p.t==='n'){const x=p.x+p.w/2,y=p.y+p.h/2,R=p.w*1.3,q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,'#fff6d0');q.addColorStop(.2,'#fff0c0');q.addColorStop(.23,'#dfe6ff44');q.addColorStop(1,'#dfe6ff00');g.globalCompositeOperation='lighter';g.globalAlpha=.75;g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 // ateşin ışığı ve kıvılcımı
 g.globalCompositeOperation='lighter';for(const p of A){const x=p.x+p.w/2,y=p.y+p.h*.6,n=.82+.12*Math.sin(t*8.3+p.f)+.08*Math.sin(t*14.9),R=(p.h*2.3+60)*n*(gece?1.35:1),q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,'#ff9a3a');q.addColorStop(.45,'#ff6a1a55');q.addColorStop(1,'#ff5a0a00');g.globalAlpha=(gece||koyu?.42:.2)*n;g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);if(kiv.length<26&&Math.random()<d*7)kiv.push({x:x+(Math.random()-.5)*p.w*.5,y:p.y+p.h*.4,o:0,v:40+Math.random()*50,f:Math.random()*9})}
 kiv=kiv.filter(k=>(k.o+=d/1.7)<1);for(const k of kiv){k.y-=k.v*d;k.x+=Math.sin(t*4+k.f)*14*d;g.globalAlpha=1-k.o;g.fillStyle='#ffc46a';g.beginPath();g.arc(k.x,k.y,1.9*(1-k.o*.6),0,TAU);g.fill()}g.globalCompositeOperation='source-over';g.globalAlpha=1}
let kay=-999;addEventListener('scroll',()=>kay=performance.now(),{passive:true});
(function don(t){requestAnimationFrame(don);if(t-son<33||!hazir||!W||t-kay<140)return;if(AZ||document.hidden||!gor||!document.getElementById('giris').hidden||window.INTRO?.acikMi()||window.FINAL?.acikMi()||window.ORTULU?.()){son=0;return}const d=son?Math.min(.1,(t-son)/1000):.03;son=t;kare(t,d)})(0);
window.SAHNEOYNA={sec,vakit(x){if(v===x)return;v=x;if(hazir&&!AZ){cv.animate([{opacity:.25},{opacity:1}],{duration:900});kare(performance.now(),.03)}},kapat(){ad='';hazir=false;cv.style.opacity=0}};
}
