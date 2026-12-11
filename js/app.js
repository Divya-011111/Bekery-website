/* Shared helpers, layout, shop, wishlist, auth */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
const inr=n=>'₹'+Number(n).toLocaleString('en-IN');
const products=()=>store.get('bk_products',null)||(store.set('bk_products',DEFAULT_PRODUCTS),DEFAULT_PRODUCTS);
const byId=id=>products().find(p=>p.id==id);
function toast(msg){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;$('#toasts').append(t);setTimeout(()=>t.remove(),2600)}
/* Layout injected on every page */
const LINKS=[['index','Home'],['shop','Shop'],['offers','Offers'],['gallery','Gallery'],['about','About'],['faq','FAQ'],['contact','Contact']];
function layout(){const pg=document.body.dataset.page;
$('#hdr').innerHTML=`<header><div class="wrap nav"><a class="brand" href="index.html">🥐 Maison Crumb</a><nav id="nav" aria-label="Main">${LINKS.map(l=>`<a href="${l[0]}.html" class="${pg==l[0]?'on':''}">${l[1]}</a>`).join('')}<a href="orders.html">My Orders</a><a href="login.html">Login</a></nav>
<a class="ib" href="wishlist.html" aria-label="Wishlist">♡<b id="wc">0</b></a><a class="ib" href="cart.html" aria-label="Cart">🛒<b id="cc">0</b></a>
<button class="ib" id="theme" aria-label="Toggle theme">🌓</button><button class="ib" id="burger" aria-label="Menu">☰</button></div></header>`;
$('#ftr').innerHTML=`<footer><div class="wrap cols"><div><h3>Maison Crumb</h3><p>Small-batch bakery. Baked at 5 am, at your door by noon.</p></div><div><b>Shop</b><a href="shop.html">All products</a><a href="offers.html">Offers</a><a href="custom.html">Custom cake</a></div><div><b>Help</b><a href="faq.html">FAQ</a><a href="contact.html">Contact</a><a href="admin.html">Admin demo</a></div></div><p class="wrap" style="margin-top:24px;opacity:.6;font-size:.8rem">© 2026 Maison Crumb. Demo project.</p></footer><div id="toasts" aria-live="polite"></div><button id="top" aria-label="Back to top">↑</button><div class="modal" id="modal"><div class="box" id="mbody"></div></div>`;
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
$('#theme').onclick=()=>{const d=document.documentElement.dataset.theme=='dark'?'light':'dark';document.documentElement.dataset.theme=d;store.set('bk_theme',d)};
document.documentElement.dataset.theme=store.get('bk_theme','light');
addEventListener('scroll',()=>$('#top').style.display=scrollY>500?'block':'none');$('#top').onclick=()=>scrollTo({top:0});
$('#modal').onclick=e=>{if(e.target.id=='modal'||e.target.dataset.close)e.target.closest('.modal').classList.remove('open')};badges()}
function badges(){$('#wc').textContent=store.get('bk_wish',[]).length;$('#cc').textContent=store.get('bk_cart',[]).reduce((s,i)=>s+i.qty,0)}
/* Product card + grid */
function card(p){const w=store.get('bk_wish',[]).includes(p.id);return `<article class="card"><div class="ph" role="img" aria-label="${p.name}">${p.emoji}</div><div class="cb"><h3>${p.name}</h3><p>${p.desc}</p><span class="pr">${inr(p.price)}</span> <small>★ ${p.rating}</small>
<div class="row"><button class="btn sm" data-add="${p.id}">Add to cart</button><button class="ib" data-wish="${p.id}" aria-label="Wishlist">${w?'♥':'♡'}</button><button class="btn alt sm" data-view="${p.id}">Details</button></div></div></article>`}
function renderGrid(el,list){el.innerHTML=list.length?list.map(card).join(''):'<p>No products found. Try another search.</p>'}
document.addEventListener('click',e=>{const t=e.target;
if(t.dataset.add)addToCart(+t.dataset.add);
if(t.dataset.wish){const id=+t.dataset.wish,w=store.get('bk_wish',[]),i=w.indexOf(id);i<0?w.push(id):w.splice(i,1);store.set('bk_wish',w);t.textContent=i<0?'♥':'♡';badges();toast(i<0?'Added to wishlist':'Removed from wishlist');if(document.body.dataset.page=='wishlist')initWishlist()}
if(t.dataset.view){const p=byId(t.dataset.view);$('#mbody').innerHTML=`<div class="ph">${p.emoji}</div><h2>${p.name}</h2><p>${p.desc} Baked fresh daily, no preservatives.</p><p class="pr">${inr(p.price)} · ★ ${p.rating}</p><div class="row"><button class="btn" data-add="${p.id}">Add to cart</button><button class="btn alt" data-close="1">Close</button></div>`;$('#modal').classList.add('open')}});
/* Shop: search, filter, sort */
function initShop(){const cats=['All',...new Set(products().map(p=>p.cat))];
$('#cat').innerHTML=cats.map(c=>`<option>${c}</option>`).join('');
const run=()=>{let l=products().filter(p=>(($('#cat').value=='All')||p.cat==$('#cat').value)&&(p.name+p.desc).toLowerCase().includes($('#q').value.toLowerCase()));
const s=$('#sort').value;if(s=='lo')l.sort((a,b)=>a.price-b.price);if(s=='hi')l.sort((a,b)=>b.price-a.price);renderGrid($('#grid'),l)};
['q','cat','sort'].forEach(i=>$('#'+i).oninput=run);run()}
function initHome(){renderGrid($('#feat'),products().slice(0,4));renderGrid($('#best'),products().filter(p=>p.best).slice(0,4))}
function initWishlist(){const w=store.get('bk_wish',[]);renderGrid($('#grid'),products().filter(p=>w.includes(p.id)))}
/* Forms: newsletter, contact, login/register (demo only, no real auth) */
function validEmail(v){return /^\S+@\S+\.\S+$/.test(v)}
document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.demo)return;e.preventDefault();
const em=f.querySelector('[type=email]');if(em&&!validEmail(em.value))return toast('Enter a valid email');
if(f.dataset.demo=='login'||f.dataset.demo=='register'){store.set('bk_user',{email:em.value});toast('Demo login saved locally');setTimeout(()=>location='shop.html',900)}
else{toast(f.dataset.demo=='news'?'Subscribed. Welcome to the crumb club!':'Message sent. We will reply soon.');f.reset()}});
