/* Checkout, order confirmation, order history */
function initCheckout(){$('#sum').innerHTML=summaryHTML();$('#date').min=new Date().toISOString().slice(0,10);
$('#co').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),errs=[];
if(f.name.trim().length<2)errs.push('Enter your name');if(!validEmail(f.email))errs.push('Enter a valid email');if(!/^[6-9]\d{9}$/.test(f.phone))errs.push('Enter a 10-digit Indian mobile number');if(f.address.trim().length<10)errs.push('Enter your full address');if(!f.date)errs.push('Pick a delivery date');
if(!cart().length)errs.push('Your cart is empty');
$('#errs').innerHTML=errs.map(x=>`<p class="err">${x}</p>`).join('');if(errs.length)return;
const id='MC'+Date.now().toString().slice(-8),t=totals(),orders=store.get('bk_orders',[]);
orders.unshift({id,...f,items:cart().map(i=>({...byId(i.id),qty:i.qty})),total:t.total,status:'Placed',at:new Date().toLocaleString('en-IN')});
store.set('bk_orders',orders);store.set('bk_cart',[]);store.set('bk_coupon','');
$('#page').innerHTML=`<div class="box" style="text-align:center"><h1>🎉 Order confirmed</h1><p>Thank you, ${f.name}. Your order ID is</p><h2 class="pr">${id}</h2><p>Total ${inr(t.total)} · ${f.payment} · ${f.date} ${f.time}</p><a class="btn" href="orders.html">Track my orders</a></div>`;badges()}}
function initOrders(){const o=store.get('bk_orders',[]);$('#list').innerHTML=o.length?`<table><tr><th>ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr>${o.map(x=>`<tr><td>${x.id}</td><td>${x.at}</td><td>${x.items.map(i=>i.name+' ×'+i.qty).join(', ')}</td><td>${inr(x.total)}</td><td><span class="tag">${x.status}</span></td></tr>`).join('')}</table>`:'<p>No orders yet. <a href="shop.html"><u>Start shopping</u></a></p>'}
