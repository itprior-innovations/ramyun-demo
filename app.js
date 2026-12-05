const WA='918341736740';
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// configurator + booking work without GSAP
const st={broth:'Tonkotsu',base:329,noodle:'Thin',top:[]};
function calc(){const t=st.top.reduce((a,b)=>a+b.p,0);$('#tot').textContent='₹'+(st.base+t);
 const msg=`Hi Ramyun, I want: ${st.broth} ramen, ${st.noodle} noodle${st.top.length?', '+st.top.map(x=>x.v).join(', '):''}. Total ₹${st.base+t}.`;
 $('#bsend').href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;$('#bsend').target='_blank'}
$$('.chips').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=g.dataset.k;
 if(k==='top'){b.classList.toggle('on');st.top=$$('button.on',g).map(x=>({v:x.dataset.v,p:+x.dataset.p}))}
 else{$$('button',g).forEach(x=>x.classList.remove('on'));b.classList.add('on');
  if(k==='broth'){st.broth=b.dataset.v;st.base=+b.dataset.p;const im=$('#bimg');im.style.opacity=0;setTimeout(()=>{im.src=b.dataset.img;im.onload=()=>im.style.opacity=1;$('#btag').textContent=b.dataset.v},250)}
  else st.noodle=b.dataset.v}
 calc()}));calc();
const d=$('#bd');const t=new Date();t.setDate(t.getDate()+1);d.min=new Date().toISOString().slice(0,10);d.value=t.toISOString().slice(0,10);
$('#bf').addEventListener('submit',()=>{if(!$('#bn').value||!d.value)return;
 const m=`Hi Ramyun, table request: ${$('#bn').value}, ${$('#bg').value} guests, ${d.value} at ${$('#bt').value}.`;
 window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,'_blank')});
fetch('meta.json').then(r=>r.json()).then(m=>{const used=['p00','p01','p02','p03','p04','p05','p07','p08','p09','p10','p11','p13','p14'];
 $('#cr').innerHTML=m.filter(x=>used.some(u=>x.f.includes(u))).map(x=>`<a href="${x.page}" target="_blank" rel="noopener">${x.title.replace(/\.jpg$/i,'')}</a> · ${x.artist.slice(0,40)} · ${x.lic}`).join('<br>')}).catch(()=>{});
// scroll motion
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 const L=$$('.layers .L'),S=$$('.st'),n=L.length;
 gsap.set(L[0],{scale:1.25});
 const tl=gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom bottom',scrub:.6,onUpdate:s=>{$('.bar u').style.width=s.progress*100+'%'}}});
 tl.from('.h1 span',{yPercent:110,duration:.5,stagger:.15,ease:'power3.out'},0);
 tl.from('.jp',{opacity:0,x:40,duration:.5},0.1);
 tl.to('.hint',{opacity:0,duration:.3},.3);
 tl.to(L[0],{scale:1,duration:1},0);
 for(let i=0;i<n;i++){const at=1+i*1.4;
  if(i>0){tl.fromTo(L[i],{opacity:0,scale:1.2,clipPath:'inset(0 0 100% 0)'},{opacity:1,scale:1,clipPath:'inset(0 0 0% 0)',duration:.8,ease:'power2.inOut'},at-.4)}
  tl.fromTo(S[i],{opacity:0,y:30},{opacity:1,y:0,duration:.4},at);
  if(i<n-1)tl.to(S[i],{opacity:0,y:-20,duration:.3},at+.9)}
 tl.to('.h1',{opacity:.0,yPercent:-30,duration:.6},1.1);
 tl.to({},{duration:.6});
 gsap.utils.toArray('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 gsap.to('.sx img',{scale:1,ease:'none',scrollTrigger:{trigger:'.sx',start:'top bottom',end:'bottom top',scrub:true}});
 ScrollTrigger.matchMedia({'(min-width:821px)':()=>{
  const tr=$('.ctrack');gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth+innerWidth*.05),ease:'none',scrollTrigger:{trigger:'#craft',start:'top top',end:()=>'+='+(tr.scrollWidth),pin:true,scrub:.6,invalidateOnRefresh:true}})}});
}else{$$('.rv').forEach(e=>{e.style.opacity=1;e.style.transform='none'});$('.layers .L').style.transform='none'}
