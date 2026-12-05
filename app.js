window.__appv=3;
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// configurator + booking work without GSAP
const st={broth:'Tonkotsu',base:329,noodle:'Thin',top:[]};
function calc(){const t=st.top.reduce((a,b)=>a+b.p,0);$('#tot').textContent='₹'+(st.base+t);
 }
$('#bsend').addEventListener('click',e=>{e.preventDefault();
 const t=st.top.reduce((a,b)=>a+b.p,0);
 $('#bok2').textContent=`Demo only: your ${st.broth} bowl with ${st.noodle} noodle (₹${st.base+t}) would be sent to the restaurant on WhatsApp from this button. Nothing was sent.`});
$$('.chips').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=g.dataset.k;
 if(k==='top'){b.classList.toggle('on');st.top=$$('button.on',g).map(x=>({v:x.dataset.v,p:+x.dataset.p}))}
 else{$$('button',g).forEach(x=>x.classList.remove('on'));b.classList.add('on');
  if(k==='broth'){st.broth=b.dataset.v;st.base=+b.dataset.p;const im=$('#bimg');im.style.opacity=0;setTimeout(()=>{im.src=b.dataset.img;im.onload=()=>im.style.opacity=1;$('#btag').textContent=b.dataset.v},250)}
  else st.noodle=b.dataset.v}
 calc()}));calc();
const d=$('#bd');const t=new Date();t.setDate(t.getDate()+1);d.min=new Date().toISOString().slice(0,10);d.value=t.toISOString().slice(0,10);
$('#bf').addEventListener('submit',()=>{if(!$('#bn').value||!d.value)return;
 $('#bok').textContent=`Demo booking received: ${$('#bn').value}, ${$('#bg').value} guests, ${d.value} at ${$('#bt').value}. Nothing was sent.`});
fetch('meta.json').then(r=>r.json()).then(m=>{const used=['p00','p01','p02','p03','p04','p05','p07','p08','p09','p10','p11','p13','p14','hero'];
 $('#cr').innerHTML=m.filter(x=>used.some(u=>x.f.includes(u))).map(x=>`<a href="${x.page}" target="_blank" rel="noopener">${x.title.replace(/\.jpg$/i,'')}</a> · ${x.artist.slice(0,40)} · ${x.lic}`).join('<br>')}).catch(()=>{});
// scroll motion
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 const tl=gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom bottom',scrub:.6}});
 tl.from('.h1 span',{yPercent:110,duration:.5,stagger:.15,ease:'expo.out'},0);
 tl.from('.jp',{opacity:0,x:40,duration:.5},0.1);
 tl.to('.hint',{opacity:0,duration:.3},.3);
 tl.to('.h1',{opacity:0,yPercent:-30,duration:.6},.35);
 tl.to('.jp',{opacity:0,duration:.4},.45);
 tl.to({},{duration:.6});
 gsap.utils.toArray('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 gsap.to('.sx img',{scale:1,ease:'none',scrollTrigger:{trigger:'.sx',start:'top bottom',end:'bottom top',scrub:true}});
 ScrollTrigger.matchMedia({'(min-width:821px)':()=>{
  const tr=$('.ctrack');gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth+innerWidth*.05),ease:'none',scrollTrigger:{trigger:'#craft',start:'top top',end:()=>'+='+(tr.scrollWidth),pin:true,scrub:.6,invalidateOnRefresh:true}})}});
}else{$$('.rv').forEach(e=>{e.style.opacity=1;e.style.transform='none'});$$('.st').forEach(e=>e.classList.add('on'))}

// scroll-driven bowl assembly (canvas, real photo cutouts)
(function(){
 const cv=$('#asm');if(!cv)return;const ctx=cv.getContext('2d');
 const ORDER=['bowl','noodles','chashu1','chashu2','egg','scallion','nori','spoon'];
 // [start,end, dx,dy (scene px), rot (rad), scale]
 const FX={bowl:[0,.14,0,120,0,.82],noodles:[.14,.30,260,360,.5,.9],chashu1:[.30,.40,-420,160,-.5,.9],chashu2:[.37,.47,160,420,.4,.9],egg:[.47,.58,420,-200,.8,.8],scallion:[.58,.68,-60,-380,-.7,.7],nori:[.68,.80,160,-420,.6,.9],spoon:[.80,.90,-520,60,-.15,1]};
 const SC={W:1000,H:970};let meta,imgs={},ready=false,p=0,raf=0,dpr=1,cw=0,ch=0;
 const ease=t=>1-Math.pow(1-t,4);
 function size(){const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);cw=r.width;ch=r.height;cv.width=cw*dpr;cv.height=ch*dpr;draw()}
 function draw(){raf=0;if(!ready)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);
  const narrow=cw<720,s=Math.min(cw/SC.W*(narrow?1.02:.9),ch/SC.H*(narrow?.62:.92)),
   ox=narrow?(cw-SC.W*s)/2:cw*.56-SC.W*s/2,oy=narrow?ch*.12:(ch-SC.H*s)/2;
  ORDER.forEach(n=>{const f=FX[n],m=meta.parts[n];let t=Math.max(0,Math.min(1,(p-f[0])/(f[1]-f[0])));if(t<=0)return;const e=ease(t),k=1-e;
   ctx.save();ctx.globalAlpha=Math.min(1,t*3);
   const cx=ox+(m.x+m.w/2)*s,cy=oy+(m.y+m.h/2)*s;
   ctx.translate(cx+f[2]*k*s,cy+f[3]*k*s);ctx.rotate(f[4]*k);const sc=f[5]+(1-f[5])*e;ctx.scale(sc,sc);
   if(n!=='bowl'&&k>.02){ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=30*k*s+4;ctx.shadowOffsetY=18*k*s}
   ctx.drawImage(imgs[n],-m.w*s/2,-m.h*s/2,m.w*s,m.h*s);ctx.restore()})}
 function upd(){const h=$('#hero'),r=h.getBoundingClientRect(),tot=h.offsetHeight-innerHeight;p=Math.max(0,Math.min(1,-r.top/tot));
  $('.bar u').style.width=p*100+'%';
  const i=p<.14?-1:p<.30?0:p<.47?1:p<.68?2:3;$$('.st').forEach((el,j)=>el.classList.toggle('on',j===i));
  if(!raf)raf=requestAnimationFrame(draw)}
 fetch('img/asm/meta.json?v=1').then(r=>r.json()).then(m=>{meta=m;let c=0;ORDER.forEach(n=>{const im=new Image();im.onload=()=>{if(++c===ORDER.length){ready=true;size();upd()}};im.src='img/asm/'+n+'.webp?v=1';imgs[n]=im})});
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',()=>{size();upd()});size();upd();
})();
