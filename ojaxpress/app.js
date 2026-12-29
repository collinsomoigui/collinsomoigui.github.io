'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = n => { n = Math.round(n * 100) / 100; return '$' + n.toLocaleString('en-US', n % 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : {}); };
const item = id => ITEMS.find(i => i.id === id);
const I = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  me: '<circle cx="12" cy="8" r="3.7"/><path d="M5 20c.6-3.8 3.4-5.6 7-5.6s6.400 1.800 7 5.600"/>',
  heart: '<path d="M12 20S4 15.200 4 9.500A4.200 4.200 0 0 1 12 7.600 4.200 4.200 0 0 1 20 9.500C20 15.200 12 20 12 20Z"/>',
  cart: '<path d="M3 4h2.500l2.200 11h10l2-8H6.300"/><circle cx="9" cy="19" r="1.400"/><circle cx="16.500" cy="19" r="1.400"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* state */
const KEY = 'ojaxpress-1';
let S = { cart: [], saved: ['miglia', 'jordan'], orders: [], city: 0, extra: {} };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} bar(); };

const match = p => { const x = S.extra[p.id] || [0, 0]; return [p.match[0] + x[0], p.match[1] + x[1]]; };
const priceOf = (p, o) => p.price + ((p.optPrice || [])[o] || 0);
const shipOf = (p, q = 1) => Math.round(p.ship * CITIES[S.city][1]) * q;
const lineImg = l => { const p = item(l.id); return p.opt2 && l.o2 != null ? p.opt2[1][l.o2][1] : p.optImg ? p.optImg[l.o] : p.img; };
const lineOpt = l => { const p = item(l.id); return p.opt[1][l.o] + (p.opt2 ? ', ' + p.opt2[1][l.o2][0].toLowerCase() : ''); };
const totals = c => { const g = c.reduce((a, l) => a + priceOf(item(l.id), l.o) * l.q, 0), s = c.reduce((a, l) => a + shipOf(item(l.id), l.q), 0); return { g, s, t: g + s }; };
const count = () => S.cart.reduce((a, l) => a + l.q, 0);

function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600); }
const wasOf = (p, o = 0) => p.was && p.was + ((p.optPrice || [])[o] || 0);
const off = p => p.was ? `<span class="tag num"><span aria-hidden="true">-${Math.round((1 - p.price / p.was) * 100)}%</span><span class="sr">${Math.round((1 - p.price / p.was) * 100)} percent off</span></span>` : '';
const price = (p, o = 0) => { const w = wasOf(p, o); return `<p class="price num${w ? ' sale' : ''}">${usd(priceOf(p, o))}${w ? ` <s><span class="sr">Was </span>${usd(w)}</s>` : ''}</p>`; };
const load = (a, b, k = '') => `<div class="load ${k}" aria-hidden="true"><i style="width:${a / b * 100}%"></i></div>`;
const stars = p => `<p class="rate num"><span class="stars" role="img" aria-label="${p.rate} out of 5 stars"><i style="width:${p.rate * 20}%"></i></span><span aria-hidden="true">(${p.n})</span><span class="sr">from ${p.n} ratings</span></p>`;
const left = p => p.sold ? `${load(...p.sold)}<p class="sold num">Sold ${p.sold[0]}/${p.sold[1]} Products</p>` : `<p class="stock num"><b><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3 11 4.500 5L17.500 4"/></svg>In Stock</b><span>${p.stock} Products</span></p>`;
const heart = p => `<button class="save" data-save="${p.id}" aria-pressed="${S.saved.includes(p.id)}" aria-label="Save ${esc(p.name)}">${ic('heart')}</button>`;
const card = p => `<li class="card">${off(p)}${heart(p)}<div class="pic${p.white ? ' w' : ''}"><img src="img/${p.img}.webp" alt="" loading="lazy"></div><h3><a href="#/item/${p.id}">${esc(p.name)}</a></h3>${stars(p)}${price(p)}${left(p)}</li>`;
const grid = (a, k = '', first = '') => `<ul class="grid ${k}">${first}${a.map(card).join('')}</ul>`;
/* the sale ends every Sunday at midnight, on the buyer's own clock */
const ends = () => { const d = new Date(); d.setDate(d.getDate() + (7 - d.getDay()) % 7); d.setHours(23, 59, 59, 999); return d; };
const clock = () => { const s = Math.max(0, Math.floor((ends() - Date.now()) / 1000)); return [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].map(x => String(Math.floor(x)).padStart(2, '0')); };
const timer = () => `<p class="timer num"><span>Hurry Up! Offer ends in:</span><span class="sr">Sunday at midnight</span><span class="t4" aria-hidden="true">${clock().map(x => `<b>${x}</b>`).join('<i>:</i>')}</span></p>`;
setInterval(() => { const c = clock(); $$('.t4').forEach(e => $$('b', e).forEach((b, i) => { if (b.textContent !== c[i]) b.textContent = c[i]; })); }, 1000);
const promo = '<li class="promo"><a href="#/deals"><span class="sr">Hurry up. Save up to 80%. The weekend only shopping days. See all deals.</span><span class="pr" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><b>HURRY UP</b><span class="big"><em>SAVE UP TO</em>80%</span><span class="wk">THE WEEKEND ONLY <u>SHOPPING DAYS</u></span><strong>12:12</strong></span></a></li>';
const flame = '<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 7.500A8.500 8.500 0 1 1 3.500 13M3 8.500l2.500-1 1 2.700M12 7.500V13h4"/></svg>';

/* header and footer */
const NAV = [['', 'Home'], ['shop', 'Shop'], ['brands', 'Product'], ['blog', 'Blog'], ['deals', 'Top deals']];
function shell() {
  $('#top').innerHTML = `<div class="h1r"><a class="logo" href="#/" aria-label="OjaXpress, home"><img src="img/logo.webp" alt="" width="151" height="36"></a>
  <form class="find" role="search"><input type="search" name="q" aria-label="Search the shop" placeholder="Phones, shoes, Nike" autocomplete="off"><button aria-label="Search">${ic('find')}<span class="lb2">Search</span></button></form>
  <div class="icons"><button class="mnav btn-m" data-menu aria-expanded="false" aria-controls="cats" aria-label="Menu">${ic('menu')}</button><a href="#/account" aria-label="Account">${ic('me')}<span class="lb">Account</span></a><a href="#/saved" id="b-s"></a><a href="#/cart" id="b-c"></a></div></div>
  <div class="h2r"><button class="menu" data-menu aria-expanded="false" aria-controls="cats">${ic('menu')}All categories</button><nav aria-label="Main">${NAV.map(([h, t]) => `<a href="#/${h}" data-n="${h}"${h === 'deals' ? ' class="deals"' : ''}>${t}</a>`).join('')}</nav><a class="promise" href="#/how">See it before it ships</a></div>
  <div class="drop" id="cats" hidden><ul class="mpages">${NAV.concat([['how', 'How it works']]).map(([h, t]) => `<li><a href="#/${h}">${t}</a></li>`).join('')}</ul><ul>${CATS.map(c => `<li><a href="#/shop?c=${c[0]}"><img src="img/${c[2]}.webp" alt=""><span>${c[1].replace('/', '/<wbr>')}</span></a></li>`).join('')}</ul></div>`;
  $('#foot').innerHTML = `<p>OjaXpress. A concept by Collins Omoigui. Brand names belong to their owners.</p><nav aria-label="Footer"><a href="#/how">How it works</a><a href="#/how?s=returns">Returns</a><a href="#/orders">Your orders</a><a href="#/blog">Blog</a><a href="#/credits">Photo credits</a></nav>`;
  $('.find').onsubmit = e => { e.preventDefault(); const q = e.target.q.value.trim(); go('shop' + (q ? '?q=' + encodeURIComponent(q) : '')); };
  bar();
}
function bar() {
  const n = count(), t = totals(S.cart).g;
  $('#b-s').innerHTML = `${ic('heart')}${S.saved.length ? `<span class="badge num">${S.saved.length}</span>` : ''}`; $('#b-s').setAttribute('aria-label', `Saved, ${S.saved.length}`);
  $('#b-c').innerHTML = `${ic('cart')}${n ? `<span class="badge num">${n}</span>` : ''}<span class="lb num">${usd(t)}</span>`; $('#b-c').setAttribute('aria-label', `Cart, ${n} ${n === 1 ? 'item' : 'items'}, ${usd(t)}`);
}
function menu(open) { $('#cats').hidden = !open; $$('[data-menu]').forEach(b => b.setAttribute('aria-expanded', open)); }

/* pages */
const P = {};
P[''] = () => ['OjaXpress', `<div class="wrap first"><section class="hero" aria-label="New in">
  <a class="h-a" href="#/item/sworks"><img src="img/bike.webp" alt=""><span class="t"><span>New in</span><h1>S-Works road bike</h1><span>${usd(item('sworks').price)}, checked and photographed before it ships</span><span class="btn white">See the bike</span></span></a>
  <a class="h-b" href="#/item/miglia"><img src="img/watch.webp" alt=""><span class="t"><b>Chopard Mille Miglia</b><span class="go">See the watch</span></span></a>
  <a class="h-c" href="#/item/jordan"><img src="img/shoe.webp" alt=""><span class="t"><b>Air Jordan 1 Retro High</b><span class="go">See the shoes</span></span></a></section>
  <section aria-label="Shop by category"><h2 class="sr">Shop by category</h2><div class="cats">${CATS.slice(0, 7).map(c => `<a href="#/shop?c=${c[0]}"><img src="img/${c[2]}.webp" alt="" loading="lazy" style="border-color:${c[4]}"><span>${c[1].replace('/', '/<wbr>')}</span><small class="num">${c[3]} UNITS</small></a>`).join('')}</div></section></div>
  <div class="wrap"><section class="sec"><div class="top"><h2>${flame}<span class="hot">Hot deals!</span> Get our best prices</h2>${timer()}</div>${grid(ITEMS.filter(p => p.hot), 'six', promo)}</section>
  <section class="sec"><div class="top"><h2>Featured products</h2><a class="more" href="#/shop">View more</a></div>${grid(ITEMS.filter(p => p.feat), 'six')}</section>
  <section class="how"><div><h2>What you see is what you get</h2><p>Your exact item, photographed for you before it leaves us.</p><a href="#/how">How it works</a></div><ol class="steps"><li><h3>You order</h3><p>The full cost, with delivery, is on every item page.</p></li><li><h3>We send you its photo</h3><p>Your exact item, tested, with any marks shown.</p></li><li><h3>You say yes</h3><p>Then it ships. If it is not right, you get your money back.</p></li></ol></section></div>`];
const byMatch = (a, b) => { const x = match(a), y = match(b); return y[0] / y[1] - x[0] / x[1] || y[1] - x[1]; };

const PRICES = [['Under $100', 0, 100], ['$100 to $500', 100, 500], ['$500 to $2,000', 500, 2000], ['Over $2,000', 2000, 1e9]];
let F = { cats: [], brands: [], prices: [], sort: '' };
function listing(title, base, lead) {
  const w = base.filter(p => (!F.cats.length || F.cats.includes(p.cat)) && (!F.brands.length || F.brands.includes(p.brand)) && (!F.prices.length || F.prices.some(i => p.price >= PRICES[i][1] && p.price < PRICES[i][2])));
  const s = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, match: byMatch }[F.sort]; if (s) w.sort(s);
  const brands = [...new Set(base.map(p => p.brand))].sort(), cats = CATS.filter(c => base.some(p => p.cat === c[0]));
  const ck = (g, v, t) => `<label class="ck"><input type="checkbox" data-f="${g}" value="${v}"${F[g].includes(g === 'prices' ? +v : v) ? ' checked' : ''}>${t}</label>`;
  const fl = `<div class="filters"><fieldset><legend>Category</legend>${cats.map(c => ck('cats', c[0], c[1])).join('')}</fieldset><fieldset><legend>Brand</legend>${brands.map(b => ck('brands', b, b === 'No brand' ? 'Other makers' : b)).join('')}</fieldset><fieldset><legend>Price</legend>${PRICES.map((r, i) => ck('prices', i, r[0])).join('')}</fieldset></div>`;
  const on = F.cats.length + F.brands.length + F.prices.length;
  return `<div class="wrap"><div class="head"><div><h1>${title}</h1><p class="mute" id="n" role="status">${lead ? lead + ' ' : ''}${w.length} ${w.length === 1 ? 'item' : 'items'}</p></div>${title === 'Top deals' ? timer() : ''}<label class="sort">Sort by <select data-sort><option value="">Newest</option>${[['match', 'Closest to picture'], ['low', 'Lowest price'], ['high', 'Highest price']].map(o => `<option value="${o[0]}"${F.sort === o[0] ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></label></div>
  <div class="shop">${fl}<details class="fm"${listing.open ? ' open' : ''}><summary>Filters${on ? ` (${on} on)` : ''}</summary>${fl}</details><div>${w.length ? grid(w) : `<div class="empty"><h2>Nothing matches yet</h2><p>Try fewer filters, or a simpler word like “phone”.</p><button class="btn" data-clear>Clear the filters</button></div>`}</div></div></div>`;
}
P.shop = q => {
  const t = (q.get('q') || '').toLowerCase(), base = t ? ITEMS.filter(p => { const h = (p.name + ' ' + p.brand + ' ' + CATS.find(c => c[0] === p.cat)[1] + ' ' + p.about).toLowerCase(); return t.split(/\s+/).every(w => h.includes(w) || h.includes(w.replace(/s$/, ''))); }) : ITEMS;
  const one = F.cats.length === 1 && !t && CATS.find(c => c[0] === F.cats[0]);
  return [t ? 'Search' : 'Shop', listing(t ? `Results for “${esc(q.get('q'))}”` : one ? one[1] : 'Shop everything', base)];
};
P.deals = () => ['Top deals', listing('Top deals', ITEMS.filter(p => p.was), 'The old price is what we charged last month.')];
P.brands = () => { const g = {}; ITEMS.forEach(p => (g[p.brand] = g[p.brand] || []).push(p)); const o = Object.keys(g).sort((a, b) => (a === 'No brand') - (b === 'No brand') || a.localeCompare(b));
  return ['Products by brand', `<div class="wrap"><div class="head"><h1>Products by brand</h1></div>${o.map(b => `<section class="sec"><div class="top"><h2>${b === 'No brand' ? 'Other makers' : b}</h2></div>${grid(g[b], 'br')}</section>`).join('')}</div>`]; };

let V = {};
P.item = (q, id) => { const p = item(id); if (!p) return P.lost(); if (V.id !== id) V = { id, o: 0, o2: 0, s: p.shots[0] };
  const c = CATS.find(c => c[0] === p.cat), n = priceOf(p, V.o), s = shipOf(p), more = ITEMS.filter(x => x.brand === p.brand && p.brand !== 'No brand').concat(ITEMS.filter(x => x.cat === p.cat)).concat([...ITEMS].sort(byMatch)).filter((x, i, a) => x !== p && a.indexOf(x) === i).slice(0, 6);
  return [p.name, `<div class="wrap"><nav class="crumb" aria-label="Where you are"><a href="#/shop">Shop</a><span aria-hidden="true">/</span><a href="#/shop?c=${c[0]}">${c[1]}</a></nav><div class="pd">
  <div><div class="stage${/^phone-/.test(V.s) ? ' tall' : ''}${p.white ? ' w' : ''}">${off(p)}<img src="img/${V.s}.webp" alt="${esc(p.name)}"></div>${p.shots.length > 1 ? `<div class="th">${p.shots.map((x, i) => `<button data-shot="${x}" aria-pressed="${x === V.s}" aria-label="Picture ${i + 1} of ${p.shots.length}"><img src="img/${x}.webp" alt=""></button>`).join('')}</div>` : ''}</div>
  <div class="buy"><div><p class="mute">${p.brand === 'No brand' ? '' : p.brand}</p><h1>${esc(p.name)}</h1><p style="margin-top:8px">${p.about}</p></div><div class="pl">${stars(p)}${price(p, V.o)}${left(p)}</div>
  <div class="proof">${load(...match(p), 'ok')}<p><b class="num">${match(p)[0]} of ${match(p)[1]} buyers</b> said it matched the pictures.</p><p class="small" style="margin-top:4px">Yours is photographed and sent to you before it ships.</p></div>
  ${p.opt2 ? `<fieldset class="opts"><legend>${p.opt2[0]}</legend>${p.opt2[1].map((x, i) => `<label><input type="radio" name="o2" value="${i}"${V.o2 === i ? ' checked' : ''}><span>${x[0]}</span></label>`).join('')}</fieldset>` : ''}
  <fieldset class="opts"><legend>${p.opt[0]}</legend>${p.opt[1].map((x, i) => `<label><input type="radio" name="o" value="${i}"${V.o === i ? ' checked' : ''}><span>${x}</span></label>`).join('')}</fieldset>
  <div class="cost num"><div><label for="city">Delivery to</label><select id="city" data-city>${CITIES.map((x, i) => `<option value="${i}"${S.city === i ? ' selected' : ''}>${x[0]}</option>`).join('')}</select></div><div><span>Arrives in about ${CITIES[S.city][2]}</span><span>${usd(s)}</span></div><div class="tot"><span>You pay in total</span><span>${usd(n + s)}</span></div></div>
  <div class="two"><button class="btn" data-add>Add to cart</button><button class="btn line" data-buy>Buy now</button></div></div></div>
  <div class="info"><section><h2>What may look different</h2><ul class="dot">${p.diff.map(x => `<li>${x}</li>`).join('')}</ul></section><section><h2>What we check</h2><ul class="tick">${p.check.map(x => `<li>${x}</li>`).join('')}</ul></section><section><h2>In the box</h2><ul class="dot">${p.box.map(x => `<li>${x}</li>`).join('')}</ul></section></div>
  <section class="sheet"><h2>What buyers said</h2><p class="mute small">Sample reviews, written for this concept.</p>${p.rev.map(r => `<div class="rev"><b class="${r[1] === 'Matched' ? 'y' : 'n'}">${r[1]}</b> <span class="mute">${r[0]}</span><p>${r[2]}</p></div>`).join('')}</section>
  <section class="sec"><div class="top"><h2>You may also like</h2></div>${grid(more, 'six')}</section></div>`]; };

P.saved = () => ['Saved', `<div class="wrap"><div class="head"><h1>Saved</h1></div><div class="gap">${S.saved.length ? grid(S.saved.map(item)) : `<div class="empty"><h2>Nothing saved yet</h2><p>Tap the heart on anything you like. It will wait for you here.</p><a class="btn" href="#/shop">Look around</a></div>`}</div></div>`];
const sums = c => { const t = totals(c); return `<div class="cost num"><div><span>Items</span><span>${usd(t.g)}</span></div><div><span>Delivery to ${CITIES[S.city][0]}</span><span>${usd(t.s)}</span></div><div class="tot"><span>Total</span><span>${usd(t.t)}</span></div></div>`; };
P.cart = () => ['Cart', `<div class="wrap"><div class="head"><h1>Your cart</h1></div>${S.cart.length ? `<div class="cols"><ul>${S.cart.map((l, i) => { const p = item(l.id); return `<li class="row"><img src="img/${lineImg(l)}.webp" alt=""><div><h3><a href="#/item/${p.id}" style="color:inherit">${esc(p.name)}</a></h3><p class="mute small">${lineOpt(l)}</p><div class="qty"><button data-q="${i},-1" aria-label="One less ${esc(p.name)}">−</button><span class="num" aria-label="${l.q} in cart">${l.q}</span><button data-q="${i},1" aria-label="One more ${esc(p.name)}">+</button></div> <button class="link" data-q="${i},-99" aria-label="Remove ${esc(p.name)}">Remove</button></div><p class="r num">${usd(priceOf(p, l.o) * l.q)}</p></li>`; }).join('')}</ul><aside class="sum" aria-label="Total"><h2>What you will pay</h2>${sums(S.cart)}<p class="small">This is the final price. Nothing is added later.</p><a class="btn wide" href="#/checkout">Go to checkout</a></aside></div>` : `<div class="empty"><h2>Your cart is empty</h2><p>The deals are a good place to start.</p><a class="btn" href="#/deals">See top deals</a></div>`}</div>`];

const PAY = [['photo', 'Pay when I approve the photo', 'We hold the item. You pay after you have seen a photo of it and said yes.', 'Recommended'], ['door', 'Pay at the door', 'Open the box while the rider waits. Pay only if it is right.'], ['card', 'Pay now by card', 'We keep your money safe until you approve the photo. In a real shop, the card form would open next.']];
let C = { name: '', phone: '', street: '', pay: 'photo', err: {} };
P.checkout = () => { if (!S.cart.length) return P.cart(); const f = (k, l, h, a) => `<label class="fld${k === 'street' ? ' full' : ''}">${l}<input name="${k}" value="${esc(C[k])}" autocomplete="off" ${a || ''} ${C.err[k] ? `aria-invalid="true" aria-describedby="e-${k}"` : ''}>${C.err[k] ? `<span class="err" id="e-${k}">${C.err[k]}</span>` : ''}</label>`;
  return ['Checkout', `<div class="wrap"><div class="head"><div><h1>Checkout</h1><p class="mute">No account needed.</p></div></div><form class="cols" id="co" novalidate><div>
  <section class="block"><h2>Where should it go?</h2><p class="small" style="margin-bottom:12px">This is a demo, so please do not type your real details. <button type="button" class="link" data-sample>Fill in a sample person</button></p><div class="fields">${f('name', 'Name')}${f('phone', 'Phone number', '', 'inputmode="tel"')}${f('street', 'Street and house number')}<label class="fld">City<select data-city name="city">${CITIES.map((x, i) => `<option value="${i}"${S.city === i ? ' selected' : ''}>${x[0]}</option>`).join('')}</select></label></div></section>
  <section class="block"><h2 id="ph">How do you want to pay?</h2><div class="pay" role="radiogroup" aria-labelledby="ph">${PAY.map(p => `<label><input type="radio" name="pay" value="${p[0]}"${C.pay === p[0] ? ' checked' : ''}><span><b>${p[1]}</b>${p[3] ? `<em>${p[3]}</em>` : ''}<br><span class="small mute">${p[2]}</span></span></label>`).join('')}</div></section></div>
  <aside class="sum" aria-label="Your order"><h2>Your order</h2><ul class="small">${S.cart.map(l => `<li style="display:flex;justify-content:space-between;gap:12px;padding:4px 0"><span>${l.q > 1 ? l.q + ' × ' : ''}${esc(item(l.id).name)}</span></li>`).join('')}</ul>${sums(S.cart)}<button class="btn wide">Place the order</button><p class="small">You can cancel for free until it ships.</p></aside></form></div>`]; };

/* orders. stage: 0 photo ready, 1 on the way, 2 at the door, 3 done, 8 finding another, 9 refunded */
const STEPS = ['Ordered', 'Checked and photographed', 'You approve it', 'On the way', 'You have it'];
P.order = (q, id) => { const o = S.orders.find(x => x.id === id); if (!o) return P.lost(); const l = o.items[o.at || 0], p = item(l.id), m = lineImg(l), at = [2, 3, 4, 5][o.st] ?? 1, tall = /^phone-/.test(m);
  const tl = o.st === 9 ? '' : `<ol class="track">${STEPS.map((s, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"${i === at ? ' aria-current="step"' : ''}>${s}</li>`).join('')}</ol>`;
  const pic = `<figure class="shot${tall ? ' tall' : ''}${p.white ? ' w' : ''}"><img src="img/${m}.webp" alt="Photo of your ${esc(p.name)}"><figcaption><span>Your exact item</span><span class="num">Order ${o.id}, photo ${o.try || 1}</span></figcaption></figure>`;
  const many = o.items.length > 1 ? `<p class="mute">Item ${(o.at || 0) + 1} of ${o.items.length}</p>` : '';
  const due = o.pay === 'photo' ? `Approving pays ${usd(o.t)}.` : o.pay === 'door' ? `You pay ${usd(o.t)} at the door.` : `You have paid ${usd(o.t)}. We are holding it.`;
  let b;
  if (o.st === 0) b = `<div class="cols">${pic}<div class="panel"><div>${many}<h2>Is this the one you want?</h2><p style="margin-top:6px">${esc(p.name)}, ${lineOpt(l)}. ${(o.at || 0) === o.items.length - 1 ? due : ''}</p></div><ul class="tick">${p.check.map(x => `<li>${x}</li>`).join('')}</ul><div class="note"><h3>Look out for this</h3><p class="small">${p.diff[0]}</p></div><div class="acts"><button class="btn" data-yes="${o.id}">Yes, send it</button><button class="btn bad" data-no="${o.id}">Something is wrong</button></div></div></div>`;
  if (o.st === 7) b = `<div class="cols">${pic}<form class="panel" data-why="${o.id}"><h2>What is wrong with it?</h2><div class="pay" role="radiogroup" aria-label="What is wrong">${['The colour is not right', 'It has a mark I do not like', 'It is the wrong size or model', 'I changed my mind'].map((x, i) => `<label><input type="radio" name="w" value="${i}"${i ? '' : ' checked'}><span>${x}</span></label>`).join('')}</div><div class="acts"><button class="btn" name="d" value="swap">Find me another one</button><button class="btn line" name="d" value="refund">${o.pay === 'card' ? 'Give me my money back' : 'Cancel the order'}</button></div><button type="button" class="link" data-back="${o.id}" style="justify-self:start">Go back to the photo</button></form></div>`;
  if (o.st === 1) b = `<div class="cols">${pic}<div class="panel"><h2>It is on the way</h2><p>To ${esc(o.name)} in ${o.city}. It should arrive in about ${CITIES.find(c => c[0] === o.city)[2]}.</p><p>${o.pay === 'door' ? `Have ${usd(o.t)} ready. Open the box before you pay.` : 'Open the box while the rider is there. If it is wrong, hand it straight back.'}</p><div class="note"><p class="small">This is a demo, so you can skip the wait.</p><button class="btn line" data-next="${o.id}" style="margin-top:10px">Jump to delivery day</button></div></div></div>`;
  if (o.st === 2) b = `<div class="cols">${pic}<div class="panel"><div>${many}<h2>Does it match the pictures?</h2><p style="margin-top:6px">Your answer goes into the score that the next buyer sees.</p></div><div>${load(...match(p), 'ok')}<p class="match num"><b>${match(p)[0]} of ${match(p)[1]}</b> said yes so far</p></div><div class="acts"><button class="btn" data-m="${o.id},1">Yes, it matches</button><button class="btn line" data-m="${o.id},0">Not quite</button></div></div></div>`;
  if (o.st === 3) b = `<div class="cols">${pic}<div class="panel"><div class="note ok"><h2>Thank you. All done.</h2><p style="margin-top:6px">The score for ${esc(p.name)} is now ${match(p)[0]} of ${match(p)[1]}.</p></div><p>Changed your mind? You have 14 days to send it back, and we pay for the pickup.</p><div class="acts"><a class="btn" href="#/shop">Keep shopping</a><button class="btn line" data-ret="${o.id}">Send it back</button></div></div></div>`;
  if (o.st === 9) b = `<div class="cols"><div class="panel"><h2>${o.pay === 'photo' && !o.paid ? 'Cancelled. You were not charged.' : o.pay === 'door' && !o.paid ? 'Cancelled. You owe nothing.' : `${usd(o.t)} is going back to you`}</h2><p style="margin-top:6px">${o.paid || o.pay === 'card' ? 'It takes one to three days to arrive.' : 'We have put the item back on the shelf.'}${o.back ? ' A rider will pick up the item tomorrow.' : ''}</p><div class="acts" style="margin-top:16px"><a class="btn" href="#/shop">Keep shopping</a></div></div></div>`;
  return ['Order ' + o.id, `<div class="wrap"><nav class="crumb" aria-label="Where you are"><a href="#/orders">Your orders</a></nav><div class="sheet hd"><h1>Order ${o.id}</h1>${tl}</div>${b}</div>`]; };
const stName = o => ({ 0: 'Photo ready for you', 7: 'Photo ready for you', 1: 'On the way', 2: 'Delivered', 3: 'Done', 9: 'Cancelled or returned' }[o.st]);
const olist = () => S.orders.length ? S.orders.map(o => `<li class="ord"><img src="img/${lineImg(o.items[0])}.webp" alt=""><div><h3>${esc(item(o.items[0].id).name)}${o.items.length > 1 ? ` and ${o.items.length - 1} more` : ''}</h3><p class="small mute num">${o.id}, ${usd(o.t)}. ${stName(o)}</p></div><a class="btn line" href="#/order/${o.id}" aria-label="Open order ${o.id}">${o.st === 0 ? 'See the photo' : 'Open'}</a></li>`).join('') : '';
P.orders = () => ['Your orders', `<div class="wrap"><div class="head"><h1>Your orders</h1></div>${S.orders.length ? `<ul class="sheet">${olist()}</ul>` : `<div class="empty"><h2>No orders yet</h2><p>When you order, the photo of your item shows up here.</p><a class="btn" href="#/shop">Start shopping</a></div>`}</div>`];
P.account = () => ['Account', `<div class="wrap"><div class="head"><div><h1>Your account</h1><p class="mute">You are shopping as a guest. You do not need a password.</p></div></div><div class="cols"><section class="sheet"><h2>Orders</h2>${S.orders.length ? `<ul>${olist()}</ul>` : '<p>Nothing here yet. <a href="#/shop">Start shopping</a></p>'}</section><section class="sum"><h2>Deliver to</h2><label class="fld">City<select data-city>${CITIES.map((x, i) => `<option value="${i}"${S.city === i ? ' selected' : ''}>${x[0]}</option>`).join('')}</select></label><p class="small">We use this to show the full cost on every item.</p><a href="#/saved">Saved items (${S.saved.length})</a><button class="link" data-reset style="justify-self:start">Start the demo again</button></section></div></div>`];
P.how = () => ['How it works', `<div class="wrap"><div class="read sheet"><h1>See it before it ships</h1><p>People stop trusting online shops when the thing that arrives is not the thing in the picture. So we close that gap before anything leaves us.</p></div><section class="how"><h2>From order to door</h2><ol class="steps"><li><h3>You order</h3><p>No account. The total already includes delivery.</p></li><li><h3>We check and photograph</h3><p>Serial number, colour, marks. It is your item, not a sample.</p></li><li><h3>You say yes or no</h3><p>Yes, and it ships. No, and we swap it or refund you.</p></li></ol></section><div class="info"><section><h2>The match score</h2><p>After delivery we ask one question: does it match the pictures? We show how many people answered and how many said yes.</p></section><section><h2>Paying</h2><p>Pay after you approve the photo, at the door, or now by card. Your money is held until you say yes.</p></section><section id="returns"><h2>Returns</h2><p>You have 14 days. We send a rider and we pay for the pickup. Your money is back in one to three days.</p></section></div><p style="margin-top:32px"><a class="btn" href="#/shop">Start shopping</a></p></div>`];
P.blog = (q, id) => { const p = POSTS.find(x => x.id === id); if (p) return [p.t, `<div class="wrap"><nav class="crumb" aria-label="Where you are"><a href="#/blog">Blog</a></nav><article class="read sheet"><h1>${p.t}</h1><img src="img/${p.img}.webp" alt="">${p.b.map(x => `<p>${x}</p>`).join('')}${p.src ? `<p><a href="${p.src[1]}" target="_blank" rel="noopener">${p.src[0]} (opens a new tab)</a></p>` : ''}</article></div>`];
  return ['Blog', `<div class="wrap"><div class="head"><h1>Blog</h1></div><ul class="posts">${POSTS.map(x => `<li class="card"><div class="pic bl"><img src="img/${x.img}.webp" alt=""></div><h3><a href="#/blog/${x.id}">${x.t}</a></h3><p class="mute">${x.d}</p></li>`).join('')}</ul></div>`]; };
P.credits = () => ['Photo credits', `<div class="wrap"><div class="read sheet"><h1>Photo credits</h1><p>These photos come from Wikimedia Commons. I cut out the backgrounds and adjusted the light on some of them. The cut out versions keep the same licence.</p><ul class="cr">${CREDITS.map(c => `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c[3].replace(/ /g, '_'))}" target="_blank" rel="noopener">${esc(c[0])}</a><span class="mute">${esc(c[1])}, ${c[2]}</span></li>`).join('')}</ul></div></div>`];
P.lost = () => ['Not found', `<div class="wrap"><div class="empty" style="margin-top:32px"><h1>We cannot find that page</h1><a class="btn" href="#/">Go home</a></div></div>`];

/* router */
const go = h => { if (location.hash === '#/' + h) draw(); else location.hash = '/' + h; };
let last = null;
function draw(stay) {
  const [path, qs] = location.hash.replace(/^#\/?/, '').split('?'), [pg, id] = path.split('/'), q = new URLSearchParams(qs || '');
  if (!stay && location.hash !== last) { F = { cats: q.get('c') ? [q.get('c')] : [], brands: [], prices: [], sort: q.get('s') === 'match' ? 'match' : '' }; listing.open = false; }
  const [t, h] = (P[pg] || P.lost)(q, id); $('#main').innerHTML = h; let lv = 0; $$('#main h1,#main h2,#main h3').forEach(e => { if (e.tagName === 'H3' && lv === 1) e.setAttribute('aria-level', 2); else lv = +e.tagName[1]; }); document.title = t === 'OjaXpress' ? t : t + ' | OjaXpress';
  $$('[data-n]').forEach(a => { if (a.dataset.n === pg) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  menu(false); if (pg !== 'shop' || !q.get('q')) $('.find input').value = ''; else $('.find input').value = q.get('q');
  if (!stay) { scrollTo(0, 0); if (last !== null) $('#main').focus({ preventScroll: true }); if (q.get('s') === 'returns') $('#returns').scrollIntoView(); }
  last = location.hash;
}
function redraw(sel) { const y = scrollY; draw(true); scrollTo(0, y); if (sel) { const e = $$(sel).find(x => x.offsetParent !== null || x.type === 'radio'); e && e.focus({ preventScroll: true }); } }
function add() { const p = item(V.id), l = S.cart.find(x => x.id === p.id && x.o === V.o && (x.o2 ?? 0) === (p.opt2 ? V.o2 : 0)); if (l) l.q++; else S.cart.push({ id: p.id, o: V.o, o2: p.opt2 ? V.o2 : undefined, q: 1 }); keep(); }
const ord = id => S.orders.find(o => o.id === id);
const move = f => { f(); keep(); draw(); $('#main').focus({ preventScroll: true }); };

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) { if (!e.target.closest('.drop')) menu(false); return; } const d = b.dataset;
  if ('menu' in d) return menu($('#cats').hidden);
  if (b.closest('.drop')) menu(false);
  if (d.save) { const on = S.saved.includes(d.save); S.saved = on ? S.saved.filter(x => x !== d.save) : [...S.saved, d.save]; keep(); toast(on ? 'Removed from saved' : 'Saved'); if (location.hash.startsWith('#/saved')) { redraw(); $('#main').focus({ preventScroll: true }); } else $$(`[data-save="${d.save}"]`).forEach(x => x.setAttribute('aria-pressed', !on)); }
  if (d.shot) { V.s = d.shot; redraw(`[data-shot="${d.shot}"]`); }
  if ('add' in d) { add(); toast('Added to your cart'); }
  if ('buy' in d) { add(); go('checkout'); }
  if (d.q) { const [i, n] = d.q.split(',').map(Number); S.cart[i].q += n; const gone = S.cart[i].q < 1; if (gone) S.cart.splice(i, 1); keep(); redraw(gone ? null : `[data-q="${d.q}"]`); if (gone) { toast('Removed'); $('#main').focus({ preventScroll: true }); } }
  if ('clear' in d) { F = { cats: [], brands: [], prices: [], sort: '' }; if (/q=/.test(location.hash)) go('shop'); else redraw(); }
  if ('sample' in d) { C = { ...C, name: 'Ada Sample', phone: '0800 000 0000', street: '12 Example Street', err: {} }; redraw('[name=name]'); }
  if (d.yes) move(() => { const o = ord(d.yes); if ((o.at || 0) < o.items.length - 1) o.at = (o.at || 0) + 1; else { o.st = 1; o.at = 0; if (o.pay !== 'door') o.paid = 1; } });
  if (d.no) move(() => ord(d.no).st = 7);
  if (d.back) move(() => ord(d.back).st = 0);
  if (d.next) move(() => { const o = ord(d.next); o.st = 2; o.paid = 1; });
  if (d.m) move(() => { const [id, y] = d.m.split(','), o = ord(id), k = o.items[o.at || 0].id, x = S.extra[k] || [0, 0]; S.extra[k] = [x[0] + +y, x[1] + 1]; if ((o.at || 0) < o.items.length - 1) o.at = (o.at || 0) + 1; else o.st = 3; });
  if (d.ret) move(() => { const o = ord(d.ret); o.st = 9; o.back = 1; });
  if ('reset' in d) { S = { cart: [], saved: ['miglia', 'jordan'], orders: [], city: 0, extra: {} }; keep(); go(''); toast('The demo is fresh again'); }
});
document.addEventListener('change', e => { const t = e.target, d = t.dataset;
  if (d.f) { const v = d.f === 'prices' ? +t.value : t.value; F[d.f] = t.checked ? [...F[d.f], v] : F[d.f].filter(x => x !== v); listing.open = !!t.closest('.fm'); redraw(`[data-f="${d.f}"][value="${t.value}"]`); }
  if ('sort' in d) { F.sort = t.value; redraw('[data-sort]'); }
  if ('city' in d) { S.city = +t.value; keep(); redraw('[data-city]'); }
  if (t.name === 'o' && t.closest('.buy')) { V.o = +t.value; const p = item(V.id); if (p.optImg) V.s = p.optImg[V.o]; redraw(`[name=o][value="${V.o}"]`); }
  if (t.name === 'o2') { V.o2 = +t.value; V.s = item(V.id).opt2[1][V.o2][1]; redraw(`[name=o2][value="${V.o2}"]`); }
  if (t.name === 'pay') C.pay = t.value;
});
document.addEventListener('input', e => { const n = e.target.name; if (['name', 'phone', 'street'].includes(n) && e.target.closest('#co')) C[n] = e.target.value; });
document.addEventListener('submit', e => {
  if (e.target.id === 'co') { e.preventDefault(); C.err = {}; if (C.name.trim().length < 2) C.err.name = 'Tell us who will receive it.'; if (C.phone.replace(/\D/g, '').length < 7) C.err.phone = 'We need a number the rider can call.'; if (C.street.trim().length < 5) C.err.street = 'Add the street and house number.';
    const k = Object.keys(C.err)[0]; if (k) return redraw(`#co [name=${k}]`);
    const o = { id: 'OX' + (2041 + S.orders.length), items: S.cart, t: totals(S.cart).t, city: CITIES[S.city][0], pay: C.pay, name: C.name.trim(), st: 0, at: 0 }; S.orders.unshift(o); S.cart = []; keep(); go('order/' + o.id); toast('Order placed. Your photo is ready.'); }
  if (e.target.dataset.why) { e.preventDefault(); const o = ord(e.target.dataset.why), swap = e.submitter && e.submitter.value === 'swap'; move(() => { if (swap) { o.st = 0; o.try = (o.try || 1) + 1; } else o.st = 9; }); if (swap) toast('We found another one. Here is its photo.'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#cats').hidden) { menu(false); $$('[data-menu]').find(b => b.offsetParent).focus(); } });
addEventListener('hashchange', () => draw());
shell(); draw();
