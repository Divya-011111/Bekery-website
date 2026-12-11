/* FRONTEND DEMO ONLY: no real authentication. Never use client-side checks to protect real data. */
function initAdmin(){const draw=()=>{const P=products(),O=store.get('bk_orders',[]),C=coupons();
$('#stats').innerHTML=[['Orders',O.length],['Products',P.length],['Revenue',inr(O.reduce((s,o)=>s+o.total,0))]].map(s=>`<div class="box"><small>${s[0]}</small><h2>${s[1]}</h2></div>`).join('');
$('#ptable').innerHTML=`<tr><th>Name</th><th>Category</th><th>Price</th><th></th></tr>`+P.map(p=>`<tr><td>${p.name}</td><td>${p.cat}</td><td>${inr(p.price)}</td><td><button class="btn alt sm" data-ed="${p.id}">Edit</button> <button class="btn sm" data-del="${p.id}">Delete</button></td></tr>`).join('');
$('#otable').innerHTML=`<tr><th>ID</th><th>Customer</th><th>Total</th><th>Status</th></tr>`+O.map(o=>`<tr><td>${o.id}</td><td>${o.name}</td><td>${inr(o.total)}</td><td><select data-st="${o.id}">${['Placed','Baking','Out for delivery','Delivered'].map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('');
$('#ctable').innerHTML=Object.entries(C).map(([k,v])=>`<span class="tag">${k} ${v}% <button class="ib" data-cd="${k}" aria-label="Delete">✕</button></span> `).join('')};
document.addEventListener('click',e=>{const d=e.target.dataset;let P=products();
if(d.del){store.set('bk_products',P.filter(p=>p.id!=d.del));draw()}
if(d.ed){const p=P.find(x=>x.id==d.ed);$('#pid').value=p.id;$('#pn').value=p.name;$('#pc').value=p.cat;$('#pp').value=p.price;$('#pe').value=p.emoji;scrollTo({top:0})}
if(d.cd){const c=coupons();delete c[d.cd];store.set('bk_coupons',c);draw()}});
document.addEventListener('change',e=>{if(e.target.dataset.st){const O=store.get('bk_orders',[]);O.find(o=>o.id==e.target.dataset.st).status=e.target.value;store.set('bk_orders',O);toast('Status updated')}});
$('#pf').onsubmit=e=>{e.preventDefault();const P=products(),id=+$('#pid').value,o={name:$('#pn').value,cat:$('#pc').value,price:+$('#pp').value,emoji:$('#pe').value||'🍰'};
if(id)Object.assign(P.find(p=>p.id==id),o);else P.push({id:Date.now(),rating:4.5,desc:'Freshly baked.',best:false,...o});
store.set('bk_products',P);e.target.reset();$('#pid').value='';toast('Product saved');draw()};
$('#cf').onsubmit=e=>{e.preventDefault();const c=coupons();c[$('#ck').value.toUpperCase()]=+$('#cv').value;store.set('bk_coupons',c);e.target.reset();draw()};draw()}
