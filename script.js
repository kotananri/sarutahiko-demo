
const grid=document.getElementById('propertyGrid');
function renderProps(type='all'){
 const list=(window.PROPERTIES||[]).filter(p=>type==='all'||p.type===type).slice(0,12);
 grid.innerHTML=list.map(p=>`<a class="property-card" href="${p.link}" target="_blank" rel="noopener"><img src="${p.img}" alt="${p.title}"><div><span>${p.type}</span><h3>${p.title}</h3></div></a>`).join('');
}
document.querySelectorAll('.property-filter button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.property-filter button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderProps(btn.dataset.type)}));
renderProps();
const news=document.getElementById('newsList');
news.innerHTML=(window.NEWS||[]).map(n=>`<li><a href="${n.link}" target="_blank" rel="noopener"><time>${n.date}</time><span>${n.title}</span></a></li>`).join('');
