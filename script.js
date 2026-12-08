// ---- Owner-editable settings ----
// Add authorised photo URLs/data-URIs here (key: image src). Leave '' to show a placeholder.
const IMG=['images/rainy-exterior.jpg','images/bun-samosa-chai.jpg','images/shop-exterior.jpg','images/chai-gol-samosa.jpg','images/kulhad-buns.jpg','images/queue.jpg','images/crowd-counter.jpg'];
const PHOTOS={hero:IMG[1],kadak:IMG[3],bun:IMG[4],gol:IMG[3],bunsamosa:IMG[1],g1:IMG[2],g2:IMG[3],g3:IMG[4],g4:IMG[1],g5:IMG[6],g6:IMG[5],g7:IMG[0]};
const POS={kadak:'50% 15%',gol:'50% 90%',bunsamosa:'50% 90%',bun:'50% 25%'};
// Add a verified number with country code, digits only, e.g. '91XXXXXXXXXX'. Leave '' to hide WhatsApp.
const WHATSAPP='';
// ---------------------------------
function ph(key,label,cls){
  const d=document.createElement('div');d.className='ph'+(cls?' '+cls:'');
  if(PHOTOS[key]){const i=new Image();i.src=PHOTOS[key];i.alt=label;i.loading='lazy';if(POS[key])i.style.objectPosition=POS[key];d.appendChild(i)}
  else d.innerHTML='<span><b>'+label+'</b>Placeholder. Replace with an authorised photograph.</span>';
  return d}
document.getElementById('heroPh').replaceWith(ph('hero','Sharma Ji Ki Chai, Lalbagh outlet'));
const favs=[['kadak','Kadak Chai','Traditional, strong and aromatic tea.','₹20 in a glass, ₹30 in a kulhad'],['bun','Bun Makkhan','Soft buns generously served with white butter.','₹25'],['gol','Gol Samosa','The distinctive round samosa with spiced potato filling.','₹15–₹25'],['bunsamosa','Bun Samosa','A bun and a gol samosa, together.','₹30']];
const fe=document.getElementById('favs');
favs.forEach(f=>{const c=document.createElement('article');c.className='pcard';c.appendChild(ph(f[0],f[1]));
  const t=document.createElement('div');t.className='t';t.innerHTML='<h3>'+f[1]+'</h3><p>'+f[2]+'</p><p class="pr">'+f[3]+'</p>';c.appendChild(t);fe.appendChild(c)});
const items=[['Chai (paper cup or glass)','₹20','bev'],['Chai (kulhad)','₹30','bev'],['Bun Makkhan','₹25','snack','Served with white butter'],['Bun Samosa','₹30','snack'],['Gol Samosa','₹15–₹25','snack','The round samosa'],['Mathri','₹15–₹25','snack'],['Suhal','₹15–₹25','snack'],['Laddu and Peda','₹15–₹25','sweet','Price per piece']];
const ml=document.getElementById('menuList');
items.forEach(i=>{const d=document.createElement('div');d.className='item';d.dataset.cat=i[2];d.innerHTML='<div><h3>'+i[0]+'</h3>'+(i[3]?'<small>'+i[3]+'</small>':'')+'</div><span class="price">'+i[1]+'</span>';ml.appendChild(d)});
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  ml.querySelectorAll('.item').forEach(it=>it.hidden=!(b.dataset.f==='all'||it.dataset.cat===b.dataset.f))}));
const shots=[['g1','Shop exterior, Lalbagh'],['g2','Chai and gol samosa'],['g3','Kulhad chai, glass chai and buns'],['g5','The crowd at the counter']];
const gal=document.getElementById('gal');
shots.forEach((s,n)=>{const b=document.createElement('button');b.setAttribute('aria-label','View '+s[1]);b.appendChild(ph(s[0],s[1]));b.addEventListener('click',()=>openLb(n));gal.appendChild(b)});
const lb=document.getElementById('lb');let cur=0;
function show(){const w=document.getElementById('lbPh');w.replaceChildren(ph(shots[cur][0],shots[cur][1]));document.getElementById('lbCap').textContent=shots[cur][1]+'  ('+(cur+1)+'/'+shots.length+')'}
function openLb(n){cur=n;show();lb.classList.add('open');lb.querySelector('.x').focus()}
function step(d){cur=(cur+d+shots.length)%shots.length;show()}
lb.querySelector('.x').onclick=()=>lb.classList.remove('open');
lb.querySelector('.pv').onclick=()=>step(-1);lb.querySelector('.nx').onclick=()=>step(1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
  if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
const burger=document.getElementById('burger'),links=document.getElementById('links');
burger.onclick=()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
const toTop=document.getElementById('top');
addEventListener('scroll',()=>toTop.classList.toggle('show',scrollY>600),{passive:true});
toTop.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('#tl li').forEach((li,n)=>{li.style.transitionDelay=(n*.12)+'s';io.observe(li)});
if(WHATSAPP){const w=document.getElementById('wa');w.hidden=false;w.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent('Hello Sharma Ji Ki Chai, I would like to know more.');w.target='_blank';w.rel='noopener'}
