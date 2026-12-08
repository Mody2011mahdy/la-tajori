const data=[
[2949,'Green Triangle Set','set','A green triangle pendant with a clear-stone border and matching earrings.'],
[2926,'Green Triangle Drops','earrings','Angular green drops with pear-shaped accents.'],
[2931,'Green Teardrop Set','set','A silver-tone necklace and drop earrings with green teardrop accents.'],
[2915,'Berry Chandelier Drops','earrings','Berry-colored centers with rows of clear drops.'],
[2972,'Green Halo Set','set','Layers of green and clear accents with matching drop earrings.'],
[2004,'Color Mosaic Drops','earrings','Long earrings with pink, blue, and red accents.'],
[2995,'Rose Floral Drops','earrings','Flower-shaped drops with rose-colored centers.'],
[2977,'Green Beaded Choker Set','set','A green beaded choker with coordinating dome earrings.'],
[2908,'Pink Square Set','set','Pink square accents on a necklace and matching drops.'],
[2919,'Green Halo Studs','earrings','Square green centers framed by clear accents.'],
[2149,'Green Flower Accent','accent','A flower silhouette with a soft green center.'],
[2143,'Scalloped Flower Accent','accent','A scalloped border surrounds a petal pattern.'],
[2202,'Floral Link Set','set','Flower accents connect the necklace and matching earrings.'],
[2253,'Blush Drop Set','set','Blush squares and clear drops on a matching necklace and earring set.'],
[2121,'Berry Hoop Drops','earrings','Gold-tone hoops with berry and clear accents.'],
[2251,'Gold Loop Choker Set','set','Gold-tone loops with coordinating earrings.'],
[2134,'Green Leaf Drops','earrings','Green leaf-shaped drops with a gold-tone pattern.'],
[2156,'Pearl-Tone Swirl','accent','A pearl-tone center framed by a swirl of clear accents.'],
[2238,'Gold Collar Set','set','A gold-tone collar with clear drops and matching earrings.'],
[2246,'Gold Cluster Set','set','A gold-tone choker and matching earrings.'],
[2275,'Blue Teardrop Earrings','earrings','Two blue and green drops in a gold-tone frame.'],
[2282,'Pearl-Tone Cluster Earrings','earrings','A geometric cluster of pearl-tone accents.'],
[2284,'Green Flower Drops','earrings','Gold-tone flowers above green drops.']
];
const categories={set:'Necklace set',earrings:'Earrings',accent:'Jewelry accent'};
const grid=document.querySelector('#grid');
const dialog=document.querySelector('#detail');
let shown=data,index=0,trigger;
function render(filter){
 shown=data.filter(item=>filter==='all'||item[2]===filter);
 grid.replaceChildren(...shown.map(([id,name,type],i)=>{
  const card=document.createElement('button'); card.className='card'; card.type='button';
  card.style.setProperty('--delay',Math.min(i,6)*35+'ms');
  card.innerHTML='<div class="card-photo"><img loading="lazy" alt=""><span aria-hidden="true">↗</span></div><h3></h3><small></small>';
  const img=card.querySelector('img'); img.src=''+id+'.jpg';
  card.querySelector('h3').textContent=name;
  card.querySelector('small').textContent=categories[type];
  card.onclick=()=>{trigger=card; show(i);dialog.showModal();document.querySelector('.close').focus();};return card;
 }));
 document.querySelector('#results').textContent=shown.length+' pieces shown';
}
function show(i){
 index=i;const [id,name,type,description]=shown[i];
 const img=document.querySelector('#detail-photo');img.src=''+id+'.jpg';img.alt=name;
 document.querySelector('#detail-name').textContent=name;
 document.querySelector('#detail-type').textContent=categories[type];
 document.querySelector('#detail-desc').textContent=description;
 document.querySelector('#position').textContent=(i+1)+' of '+shown.length;
 document.querySelector('#previous').disabled=i===0;
 document.querySelector('#next').disabled=i===shown.length-1;
}
document.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>trigger?.focus());
document.querySelector('#previous').onclick=()=>show(index-1);
document.querySelector('#next').onclick=()=>show(index+1);
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&index>0)show(index-1);if(e.key==='ArrowRight'&&index<shown.length-1)show(index+1);});
for(const b of document.querySelectorAll('[data-filter]')) b.onclick=()=>{
 for(const other of document.querySelectorAll('[data-filter]')) other.setAttribute('aria-pressed',other===b);
 render(b.dataset.filter);
};
const looks=[
 [2253,'Blush and clear necklace with matching drop earrings','Let a coordinated set do the work. Pair it with a solid-color dress and pull your hair back to show the earrings.'],
 [2238,'Gold-tone collar with matching earrings','Try a gold-tone collar with a dark top. Leave the neckline open so the drops have room.'],
 [2972,'Green necklace with matching green drop earrings','Pair a green statement set with a simple neckline so the color stands out.']
];
for(const b of document.querySelectorAll('[data-look]')) b.onclick=()=>{
 for(const other of document.querySelectorAll('[data-look]')) other.setAttribute('aria-pressed',other===b);
 const [id,alt,copy]=looks[Number(b.dataset.look)];
 const image=document.querySelector('.occasion>img'); image.src=''+id+'.jpg'; image.alt=alt;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)image.animate([{opacity:.5},{opacity:1}],380);
 document.querySelector('#look-copy').textContent=copy;
};
render('all');
