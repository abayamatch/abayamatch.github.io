/* abayaMatch graduation demo. All data stays in this browser. No real payments.
   All visible text comes from ar.json / en.json through t('key'). */
(function () {
'use strict';
var D = window.AM_DATA, L = window.AM_i18n, t = L.t;
var COLORS = { Black:'#111111', Pink:'#E8A59C', Burgundy:'#6B0F12', Beige:'#E6D2A0', Blue:'#3B82F6', Green:'#4C9F3F', Purple:'#7B3FBF', Gray:'#8E8E8E', White:'#F2F2F2' };
var CNAMES = Object.keys(COLORS);
var CATS = ['Open abayas','Closed abayas','Embroidered','Everyday','Occasion'];
var CITIES = ['Riyadh','Jeddah','Dammam','Khobar','Makkah','Madinah'];
function pcats(p){ return p.categories && p.categories.length ? p.categories : [p.category]; }
function fancyP(p){ return pcats(p).some(function(c){ return c === 'Embroidered' || c === 'Occasion'; }); }
var SIZES = [48,50,52,54,56,58,60];
var KEY = 'abayamatch-demo-v1';
var app = document.getElementById('app');

/* ---------- state ---------- */
function fresh(){ return { users:[{name:'Amal Al-Ghamdi',email:'demo@abayamatch.com',password:'demo1234',joined:'12 Nov 2026'}], me:null, store:null, admin:false,
  cart:[], favs:[], recent:[], search:null, orders:[], edits:{}, added:[], storeStatus:{}, newStores:[], hidden:{} }; }
var S;
try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
var F0 = fresh(); for (var k in F0) if (!(k in S)) S[k] = F0[k];
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(t('toast.storageFull')); } }
window.AM_reset = function(){ try { localStorage.removeItem(KEY); } catch (e) {} S = fresh(); location.hash = '#/'; render(); toast(t('toast.demoReset')); };

/* ---------- data helpers ---------- */
function stores(){ return D.stores.concat(S.newStores).map(function(s){ var o = Object.assign({}, s, (S.storeEdits || {})[s.id] || {}); if (S.storeStatus[s.id]) o.status = S.storeStatus[s.id]; return o; }); }
function store(id){ return stores().filter(function(s){ return s.id === id; })[0]; }
function allProducts(){ return D.products.concat(S.added).map(function(p){ var o = Object.assign({}, p, S.edits[p.id] || {}); o.hidden = !!S.hidden[p.id]; return o; }); }
function products(){ return allProducts().filter(function(p){ var s = store(p.store); return s && s.status === 'Active' && !p.hidden && p.stock !== 'Out of stock'; }); }
function product(id){ return allProducts().filter(function(p){ return p.id === id; })[0]; }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function sar(n){ return L.price(n); }

/* ---------- translated names (data.js keeps the English originals; edits made in the demo are shown as typed) ---------- */
var OP = {}, OS = {};
D.products.forEach(function(p){ OP[p.id] = p; }); D.stores.forEach(function(s){ OS[s.id] = s; });
function tx(key, fallback){ return L.has(key) ? t(key) : fallback; }
function pn(p){ var o = OP[p.id]; return o && p.name === o.name ? tx('products.' + p.id + '.name', p.name) : p.name; }
function pdesc(p){ var o = OP[p.id]; return o && p.description === o.description ? tx('products.' + p.id + '.description', p.description) : p.description; }
function brand(b){ return b ? tx('brands.' + b, b) : ''; }
function sn(s){ if (!s) return ''; var o = OS[s.id]; return o && s.name === o.name ? tx('stores.' + s.id + '.name', s.name) : s.name; }
function sabout(s){ var o = OS[s.id]; return o && s.about === o.about ? tx('stores.' + s.id + '.about', s.about) : s.about; }
function owner(s){ var o = OS[s.id]; return o && s.owner === o.owner ? tx('stores.' + s.id + '.owner', s.owner) : s.owner; }
function city(c){ return tx('cities.' + c, c); }
function cname(c){ return tx('colors.' + c, c); }
function catn(c){ return tx('cats.' + c, c); }
function person(n){ return tx('people.' + n, n); }
function both(key){ return [L.raw('en', key), L.raw('ar', key)].filter(function(x){ return typeof x === 'string'; }).join(' '); }

/* placeholder image: a plain tile, used only for an abaya without a photo */
function placeholder(){
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#EFE8E0"/></svg>');
}
function img(p, color){ return p.image ? p.image : placeholder(color || p.colors[0]); }
function imgTag(p, color){ return '<img src="' + esc(img(p, color)) + '" alt="' + esc(t('alt.product', { name: pn(p) })) + '" loading="lazy">'; }

/* ---------- icons ---------- */
var I = {
  heart:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>',
  bag:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
  user:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  cam:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  pic:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
  trash:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  check:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  filter:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  tick:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  x:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  /* directional: mirrored in Arabic by the .flip class */
  back:'<svg class="flip" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
};

/* ---------- toast ---------- */
/* One toast at a time, never saved anywhere. While hidden the element has the `hidden` attribute
   (display:none), so an empty box can never stay on screen or block taps.
   toast(message, true) adds the small check icon for a success message. */
var tt, tHide;
function toastEl(){ return document.getElementById('toast'); }
function reduced(){ return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function hideToast(now){
  var el = toastEl(); if (!el) return;
  clearTimeout(tt); clearTimeout(tHide);
  el.classList.remove('show');
  var done = function(){ el.hidden = true; el.innerHTML = ''; };
  if (now || reduced() || el.hidden) done(); else tHide = setTimeout(done, 250);
}
function toast(m, ok){
  var el = toastEl(); if (!el || !m) return;
  clearTimeout(tt); clearTimeout(tHide);
  var h = app.querySelector('header'), hb = h ? h.getBoundingClientRect().bottom : 0;
  el.style.top = Math.max(12, Math.round(hb) + 12) + 'px';
  el.innerHTML = (ok ? '<span class="tk" aria-hidden="true">' + I.tick + '</span>' : '') + '<span class="tm"></span>';
  el.querySelector('.tm').textContent = m;
  var was = !el.hidden && el.classList.contains('show');
  el.hidden = false;
  if (!was) { void el.offsetWidth; el.classList.add('show'); }
  tt = setTimeout(function(){ hideToast(false); }, 3000);
}
/* tap to dismiss; always start hidden on load and when the browser restores the page from its back/forward cache */
document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('#toast')) hideToast(true); });
window.addEventListener('pageshow', function(){ hideToast(true); });
window.addEventListener('pagehide', function(){ hideToast(true); });
hideToast(true);
/* gently pulse the cart icon (its badge count is already updated by the re-render) */
function bumpCart(){
  if (reduced()) return;
  Array.prototype.forEach.call(app.querySelectorAll('a.ib[href="#/cart"]'), function(a){ a.classList.remove('bump'); void a.offsetWidth; a.classList.add('bump'); });
}

/* ---------- layout ---------- */
function cartCount(){ return S.cart.reduce(function(a, c){ return a + c.qty; }, 0); }
function header(on){
  var n = [['#/','home'],['#/explore','explore'],['#/my-style','mystyle'],['#/for-stores','forstores']];
  var links = n.map(function(x){ return '<a href="' + x[0] + '"' + (x[1] === on ? ' class="on" aria-current="page"' : '') + '>' + t('nav.' + x[1]) + '</a>'; }).join('');
  var cc = cartCount();
  return '<header><div class="hd"><a class="logo" href="#/" data-flip="logo" lang="en" dir="ltr">abayaMatch</a><div class="hright"><nav class="nav" aria-label="' + t('nav.label') + '" data-flip="nav">' + links + '</nav><div class="hicons" data-flip="hicons">' + L.switcher() +
    '<a class="ib" href="' + (S.me ? '#/account' : '#/sign-in') + '" aria-label="' + (S.me ? t('nav.account') : t('nav.signin')) + '">' + I.user + '</a>' +
    '<a class="ib" href="#/cart" aria-label="' + t('nav.cartAria', { n: cc }) + '">' + I.bag + (cc ? '<span class="badge">' + cc + '</span>' : '') + '</a></div></div></div>' +
    '<nav class="mnav" aria-label="' + t('nav.label') + '" data-flip="mnav">' + links + '</nav></header>';
}
function footer(){
  return '<footer class="ft"><span class="muted">' + t('footer.copy') + '</span><span><a href="#/about">' + t('footer.about') + '</a><a href="#/for-stores">' + t('footer.forStores') + '</a><a href="#/store-login">' + t('footer.storeLogin') + '</a><a href="#" data-act="reset">' + t('footer.reset') + '</a></span></footer>';
}
function page(on, body){ return '<div class="wrap">' + header(on) + '<main>' + body + '</main>' + footer() + '</div>'; }

/* ---------- product card ---------- */
function card(p, match){
  var fav = S.favs.indexOf(p.id) >= 0, s = store(p.store);
  return '<a class="pc" href="#/product/' + p.id + '"><div class="pimg">' + imgTag(p) +
    (match ? '<span class="match">' + t('results.match', { n: match }) + '</span>' : '') +
    '<button type="button" class="heart' + (fav ? ' on' : '') + '" data-fav="' + p.id + '" aria-label="' + (fav ? t('card.unsave') : t('card.save')) + '" aria-pressed="' + fav + '">' + I.heart + '</button></div>' +
    '<div class="pname">' + esc(pn(p)) + '</div>' + (p.brand ? '<div class="pbrand">' + esc(brand(p.brand)) + '</div>' : '') + '<div class="psub">' + (p.brand ? t('card.soldBy', { store: esc(sn(s)) }) : esc(sn(s))) + '</div><div class="pprice">' + sar(p.price) + '</div>' +
    (match ? '<div style="font-size:12px;color:var(--bur);font-weight:600;margin-top:4px">' + esc(why(p)) + '</div>' : '') + '<div class="dots">' + p.colors.map(function(c){ return '<i style="background:' + COLORS[c] + (c === 'White' ? ';border:1px solid #D9D0C8' : '') + '" title="' + esc(cname(c)) + '"></i>'; }).join('') + '</div></a>';
}

/* ---------- filters ---------- */
var F = { cats:[], colors:[], sizes:[], min:'', max:'', stores:[], sort:'best', q:'' };
function resetF(){ F = { cats:[], colors:[], sizes:[], min:'', max:'', stores:[], sort:'best', q:'' }; }
function hay(p){
  var s = store(p.store) || {};
  return [p.name, both('products.' + p.id + '.name'), p.brand || '', p.brand ? both('brands.' + p.brand) : '', s.name, both('stores.' + p.store + '.name')]
    .concat(pcats(p).map(function(c){ return c + ' ' + both('cats.' + c); })).join(' ').toLowerCase();
}
function applyF(list){
  return list.filter(function(p){
    if (F.q && hay(p).indexOf(F.q.trim().toLowerCase()) < 0) return false;
    if (F.cats.length && !pcats(p).some(function(c){ return F.cats.indexOf(c) >= 0; })) return false;
    if (F.colors.length && !p.colors.some(function(c){ return F.colors.indexOf(c) >= 0; })) return false;
    if (F.sizes.length && !p.sizes.some(function(z){ return F.sizes.indexOf(z) >= 0; })) return false;
    if (F.min !== '' && p.price < +F.min) return false;
    if (F.max !== '' && p.price > +F.max) return false;
    if (F.stores.length && F.stores.indexOf(p.store) < 0) return false;
    return true;
  });
}
function sortL(list, scoreOf){
  var l = list.slice();
  if (F.sort === 'low') l.sort(function(a, b){ return a.price - b.price; });
  else if (F.sort === 'high') l.sort(function(a, b){ return b.price - a.price; });
  else if (scoreOf) l.sort(function(a, b){ return scoreOf(b) - scoreOf(a); });
  return l;
}
function filterPanel(showStore){
  var act = stores().filter(function(s){ return s.status === 'Active'; });
  function ck(name, val, on, label){ return '<label class="chk"><input type="checkbox" data-f="' + name + '" value="' + esc(val) + '"' + (on ? ' checked' : '') + '>' + label + '</label>'; }
  return '<aside class="card filters" id="filters" aria-label="' + t('filters.title') + '"><div class="sheet-h"><h2 style="font-size:24px">' + t('filters.title') + '</h2><button type="button" class="ib" data-act="closeF" aria-label="' + t('filters.close') + '">' + I.x + '</button></div>' +
    '<h3>' + t('filters.category') + '</h3>' + CATS.map(function(c){ return ck('cats', c, F.cats.indexOf(c) >= 0, catn(c)); }).join('') +
    '<h3>' + t('filters.color') + '</h3><div class="cols" style="gap:10px 6px">' + CNAMES.map(function(c){ return '<button type="button" class="col' + (F.colors.indexOf(c) >= 0 ? ' on' : '') + '" data-fcol="' + c + '" aria-pressed="' + (F.colors.indexOf(c) >= 0) + '" style="min-width:52px;font-size:12px"><i style="width:34px;height:34px;background:' + COLORS[c] + (c === 'White' ? ';border:1px solid #D9D0C8' : '') + '"></i>' + cname(c) + '</button>'; }).join('') + '</div>' +
    '<h3>' + t('filters.size') + '</h3><div class="szs">' + SIZES.map(function(z){ return '<button type="button" class="sz' + (F.sizes.indexOf(z) >= 0 ? ' on' : '') + '" data-fsz="' + z + '">' + z + '</button>'; }).join('') + '</div>' +
    '<h3>' + t('filters.price', { cur: L.sym() }) + '</h3><div style="display:flex;gap:10px"><label style="flex:1"><span class="sr">' + t('filters.minLabel') + '</span><input class="in" type="number" inputmode="numeric" placeholder="' + t('filters.min') + '" data-fp="min" value="' + esc(F.min) + '"></label><label style="flex:1"><span class="sr">' + t('filters.maxLabel') + '</span><input class="in" type="number" inputmode="numeric" placeholder="' + t('filters.max') + '" data-fp="max" value="' + esc(F.max) + '"></label></div>' +
    (showStore ? '<h3>' + t('filters.store') + '</h3>' + act.map(function(s){ return ck('stores', s.id, F.stores.indexOf(s.id) >= 0, esc(sn(s))); }).join('') : '') +
    '<button type="button" class="btn o w hide-d" data-act="clearF" style="margin-top:20px">' + t('filters.clear') + '</button>' +
    '<div class="sheet-f"><button type="button" class="btn o" data-act="clearF" style="flex:1">' + t('filters.clear') + '</button><button type="button" class="btn" data-act="closeF" style="flex:2">' + t('filters.show') + '</button></div></aside>';
}
function toolbar(count, best){
  return '<div class="toolbar"><div class="muted" style="font-size:14px">' + t('toolbar.count', { n: count }) + '</div><div style="display:flex;gap:10px;align-items:center">' +
    '<button type="button" class="btn o sm fbtn" data-act="openF">' + I.filter + ' ' + t('filters.title') + '</button>' +
    '<label><span class="sr">' + t('toolbar.sortBy') + '</span><select class="in" data-sort style="height:40px;border-radius:999px;width:auto;padding:0 14px">' +
    '<option value="best"' + (F.sort === 'best' ? ' selected' : '') + '>' + (best ? t('toolbar.best') : t('toolbar.featured')) + '</option>' +
    '<option value="low"' + (F.sort === 'low' ? ' selected' : '') + '>' + t('toolbar.low') + '</option><option value="high"' + (F.sort === 'high' ? ' selected' : '') + '>' + t('toolbar.high') + '</option></select></label></div></div>';
}

/* ---------- views: customer ---------- */
var V = {};
function uploadCard(){
  return '<div class="card" style="padding:28px" id="upcard"><div class="drop" data-act="pick" role="button" tabindex="0" aria-label="' + t('upload.title') + '"><div class="ic">' + I.cam + '</div><div style="font-weight:600;font-size:16px">' + t('upload.title') + '</div><div class="muted" style="font-size:13px">' + t('upload.hint') + '</div>' +
    '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:4px"><button type="button" class="btn o sm" data-act="pick">' + t('upload.choose') + '</button><button type="button" class="btn o sm" data-act="camera">' + t('upload.camera') + '</button></div></div>' +
    '<button type="button" class="btn w" data-act="pick" style="margin-top:16px">' + t('upload.find') + '</button><div class="muted center" style="font-size:13px;margin-top:10px">' + t('upload.privacy') + '</div>' +
    '<input type="file" accept="image/*" id="file" class="sr"><input type="file" accept="image/*" capture="environment" id="cam" class="sr"></div>';
}
function steps3(pad, big){
  return ['1', '2', '3'].map(function(i){
    return '<div class="card" style="padding:' + pad + '"><div class="num">' + i + '</div>' + (big ? '<h3 style="font-size:20px;margin-top:16px">' + t('steps.t' + i) + '</h3><div class="muted" style="font-size:15px;margin-top:8px">' : '<div style="font-weight:600;font-size:16px;margin-top:12px">' + t('steps.t' + i) + '</div><div class="muted" style="font-size:14px;margin-top:4px">') + t('steps.d' + i) + '</div></div>';
  }).join('');
}
V.home = function(){
  var feat = products().slice(0, 4);
  return page('home',
    '<section class="hero"><div><h1 class="big" style="font-size:46px">' + t('home.title') + '</h1><div class="muted" style="font-size:17px;margin-top:14px;max-width:520px">' + t('home.sub') + '</div><div style="margin-top:26px">' + uploadCard() + '</div></div>' +
    '<div class="card" style="padding:10px"><div class="pimg" style="aspect-ratio:571/613">' + '<img src="images/home-hero.jpg" alt="' + t('alt.hero') + '" style="object-position:50% 50%">' + '</div></div></section>' +
    '<section class="sec"><h2>' + t('steps.title') + '</h2><div class="g3">' + steps3('22px', false) + '</div></section>' +
    '<section class="sec"><h2>' + t('home.byCat') + '</h2><div class="cats"><button type="button" class="cat on" data-gocat="">' + t('common.all') + '</button>' + CATS.map(function(c){ return '<button type="button" class="cat" data-gocat="' + c + '">' + catn(c) + '</button>'; }).join('') + '</div>' +
    '<h3 style="font-size:18px;margin:30px 0 14px">' + t('home.byColor') + '</h3><div class="cols">' + CNAMES.map(function(c){ return '<button type="button" class="col" data-gocol="' + c + '"><i style="background:' + COLORS[c] + (c === 'White' ? ';border:1px solid #D9D0C8' : '') + '"></i>' + cname(c) + '</button>'; }).join('') + '</div></section>' +
    '<section class="sec"><div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:18px"><h2 style="margin:0">' + t('home.featured') + '</h2><a class="l" href="#/explore">' + t('common.viewAll') + '</a></div><div class="grid">' + feat.map(function(p){ return card(p); }).join('') + '</div></section>' +
    '<section class="sec card" style="background:var(--bur);color:#fff;border:0;padding:40px;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap"><div><h2 style="color:#fff;font-size:30px;margin:0">' + t('home.ctaTitle') + '</h2><div style="margin-top:8px;max-width:560px">' + t('home.ctaSub') + '</div></div><a class="btn" href="#/store-register" style="background:#fff;color:var(--bur);border-color:#fff">' + t('common.registerStore') + '</a></section>');
};
V.explore = function(q){
  if (q.cat !== undefined || q.color !== undefined) { resetF(); if (q.cat) F.cats = [q.cat]; if (q.color) F.colors = [q.color]; history.replaceState(null, '', '#/explore'); }
  var list = sortL(applyF(products()));
  return page('explore', '<h1 style="font-size:36px;margin-top:36px" class="big">' + t('explore.title') + '</h1><div class="muted" style="margin-top:6px">' + t('explore.sub') + '</div>' +
    '<div style="margin-top:20px;max-width:520px"><label><span class="sr">' + t('explore.searchLabel') + '</span><input class="in" type="search" placeholder="' + t('explore.searchPh') + '" data-q value="' + esc(F.q) + '"></label></div>' +
    '<div class="cats" style="margin-top:18px"><button type="button" class="cat' + (!F.cats.length ? ' on' : '') + '" data-pcat="">' + t('common.all') + '</button>' + CATS.map(function(c){ return '<button type="button" class="cat' + (F.cats.length === 1 && F.cats[0] === c ? ' on' : '') + '" data-pcat="' + c + '">' + catn(c) + '</button>'; }).join('') + '</div>' +
    '<div class="ex">' + filterPanel(true) + '<div>' + toolbar(list.length) + (list.length ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">' + list.map(function(p){ return card(p); }).join('') + '</div>' : noRes(t('explore.noneTitle'), t('explore.noneSub'))) + '</div></div>');
};
function noRes(title, sub){ return '<div class="card center" style="padding:48px 24px"><div class="ic" style="margin:0 auto">' + I.pic + '</div><h2 style="font-size:24px;margin-top:16px">' + title + '</h2><div class="muted" style="margin-top:8px">' + sub + '</div><button type="button" class="btn o" data-act="clearF" style="margin-top:20px">' + t('common.clearFilters') + '</button></div>'; }
function noResGo(title, sub){ return '<div class="card center" style="padding:48px 24px"><div class="ic" style="margin:0 auto">' + I.pic + '</div><h2 style="font-size:24px;margin-top:16px">' + title + '</h2>' + (sub ? '<div class="muted" style="margin-top:8px">' + sub + '</div>' : '') + '<button type="button" class="btn o" data-go="#/explore" style="margin-top:20px">' + t('common.exploreAbayas') + '</button></div>'; }
V.search = function(){
  return page('', '<div style="max-width:680px;margin:40px auto 0;text-align:center"><h1 class="big" style="font-size:40px">' + t('search.title') + '</h1><div class="muted" style="font-size:16px;margin-top:10px">' + t('search.sub') + '</div></div><div style="max-width:560px;margin:28px auto 0">' + uploadCard() + '</div>' +
    '<div class="g3" style="margin-top:40px">' + ['1', '2', '3'].map(function(i){ return '<div class="card" style="padding:20px"><div style="font-weight:600">' + t('search.tip' + i) + '</div><div class="muted" style="font-size:14px;margin-top:4px">' + t('search.tipd' + i) + '</div></div>'; }).join('') + '</div>');
};
/* simulated AI: detect the main color of the photo, then rank abayas */
function analyse(file){
  if (!file || !/^image\//.test(file.type)) { toast(t('err.photoType')); return; }
  var ov = document.createElement('div'); ov.className = 'ovl';
  ov.innerHTML = '<div class="card"><div class="prev" style="width:140px;margin-bottom:20px"><img id="ovimg" alt="' + t('alt.yourPhoto') + '"></div><div class="spin" aria-hidden="true"></div><h2 style="font-size:22px;margin-top:18px">' + t('search.finding') + '</h2><div class="muted" style="font-size:14px;margin-top:6px">' + t('search.looking') + '</div></div>';
  document.body.appendChild(ov);
  var r = new FileReader();
  r.onload = function(){
    var im = new Image();
    im.onload = function(){
      document.getElementById('ovimg').src = r.result;
      var c = document.createElement('canvas'), w = 240, h = Math.round(240 * im.height / im.width);
      c.width = w; c.height = h; var x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h);
      var thumb = c.toDataURL('image/jpeg', 0.7);
      var ft = features(x, w, h), hs = hist(x, w, h);
      setTimeout(function(){
        S.search = { thumb: thumb, color: ft.color, color2: ft.color2, detail: ft.detail, hist: hs, date: new Date().toISOString() };
        S.recent.unshift(S.search); S.recent = S.recent.slice(0, 6); save();
        resetF(); document.body.removeChild(ov); go('#/results');
      }, 1600);
    };
    im.onerror = function(){ document.body.removeChild(ov); toast(t('err.photoOpen')); };
    im.src = r.result;
  };
  r.readAsDataURL(file);
}
function classify(r, g, b){
  var mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255, v = mx, d = mx - mn, s = mx ? d / mx : 0, h = 0;
  if (d) { var R = r / 255, G = g / 255, B = b / 255; h = mx === R ? 60 * (((G - B) / d) % 6) : mx === G ? 60 * ((B - R) / d + 2) : 60 * ((R - G) / d + 4); if (h < 0) h += 360; }
  if (v < 0.16 || (v < 0.28 && s < 0.35)) return 'Black';
  if (s < 0.14) return v > 0.82 ? 'White' : v < 0.3 ? 'Black' : 'Gray';
  if (h >= 20 && h < 55 && s < 0.5 && v > 0.5) return 'Beige';
  if (h < 15 || h >= 335) return (v < 0.55 && s > 0.35) ? 'Burgundy' : 'Pink';
  if (h < 20) return v < 0.5 ? 'Burgundy' : 'Pink';
  if (h < 70) return v > 0.45 ? 'Beige' : 'Gray';
  if (h < 170) return 'Green';
  if (h < 255) return 'Blue';
  if (h < 300) return 'Purple';
  return s > 0.3 && v > 0.55 ? 'Pink' : 'Purple';
}
var CHROMA = ['Blue', 'Green', 'Purple', 'Pink', 'Burgundy'];
/* colour histogram of the centre of a photo: 9 colours x 3 brightness levels */
function hist(x, w, h){
  var d = x.getImageData(Math.floor(w * .2), Math.floor(h * .15), Math.max(1, Math.ceil(w * .6)), Math.max(1, Math.ceil(h * .75))).data, v = {}, n = 0;
  for (var i = 0; i < d.length; i += 16) { var r = d[i], g = d[i + 1], b = d[i + 2], Lm = (r + g + b) / 765; var k = classify(r, g, b) + (Lm < .33 ? 0 : Lm < .66 ? 1 : 2); v[k] = (v[k] || 0) + 1; n++; }
  for (var k2 in v) v[k2] = v[k2] / n; return v;
}
function simil(a, b){ var s = 0; for (var k in a) if (b[k]) s += Math.min(a[k], b[k]); return s; }
var PH = {};
function loadHist(src, done){
  if (!src || PH[src]) return; PH[src] = 'loading';
  var im = new Image(); im.onload = function(){ var c = document.createElement('canvas'), w = 160, h = Math.round(160 * im.height / im.width); c.width = w; c.height = h; var x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h); try { PH[src] = hist(x, w, h); } catch (e) { PH[src] = null; } if (done) done(); };
  im.onerror = function(){ PH[src] = null; }; im.src = src;
}
function preloadHists(cb){ allProducts().forEach(function(p){ if (p.image) loadHist(p.image, cb); }); }
window.AM_preload = preloadHists;
function features(x, w, h){
  var x0 = Math.floor(w * .2), y0 = Math.floor(h * .15), ww = Math.max(1, Math.ceil(w * .6)), hh = Math.max(1, Math.ceil(h * .75));
  var d = x.getImageData(x0, y0, ww, hh).data, cnt = {}, n = 0, edge = 0, prevL = null;
  for (var i = 0; i < d.length; i += 16) {
    var r = d[i], g = d[i + 1], b = d[i + 2], Lm = .3 * r + .59 * g + .11 * b;
    if (prevL !== null && Math.abs(Lm - prevL) > 38) edge++; prevL = Lm;
    var c = classify(r, g, b); cnt[c] = (cnt[c] || 0) + 1; n++;
  }
  var top = Object.keys(cnt).sort(function(a, b){ return cnt[b] - cnt[a]; });
  /* walls and backgrounds are usually neutral: a strong colour wins over them */
  var chroma = top.filter(function(c){ return CHROMA.indexOf(c) >= 0 && cnt[c] > n * .18; });
  if (chroma.length) top = [chroma[0]].concat(top.filter(function(c){ return c !== chroma[0]; }));
  else if (top[0] === 'White' && top[1] && cnt[top[1]] > cnt.White * .35) top = [top[1], 'White'].concat(top.slice(2).filter(function(c){ return c !== 'White'; }));
  var c1 = top[0] || 'Black', c2 = top[1] && cnt[top[1]] > n * .12 ? top[1] : null;
  return { color: c1, color2: c2, share: Math.round((cnt[c1] || 0) / Math.max(1, n) * 100), detail: edge / Math.max(1, n) > .09 ? 'detailed' : 'plain' };
}
window.AM_features = features;
function score(p){
  var f = S.search || { color: 'Black' }, s = 40, i = p.colors.indexOf(f.color);
  if (i === 0) s += 42; else if (i > 0) s += 32;
  if (f.color2 && p.colors.indexOf(f.color2) >= 0) s += 8;
  var fancy = fancyP(p);
  if (f.detail === 'detailed' && fancy) s += 6; if (f.detail === 'plain' && !fancy) s += 6;
  var ph = p.image && PH[p.image];
  if (f.hist && ph && typeof ph === 'object') { var sm = simil(f.hist, ph); s += Math.round(sm * 30) - 6; if (sm > .8) return Math.min(99, 90 + Math.round(sm * 9)); }
  var h = 0; for (var k = 0; k < p.id.length; k++) h = (h * 31 + p.id.charCodeAt(k)) % 997;
  return Math.max(30, Math.min(97, s + h % 5));
}
function why(p){
  var f = S.search || {}, out = [], ph = p.image && PH[p.image];
  if (f.hist && ph && typeof ph === 'object' && simil(f.hist, ph) > .55) out.push(t('why.similar'));
  if (p.colors.indexOf(f.color) >= 0) out.push(t('why.sameColor', { c: cname(f.color) }));
  else if (f.color2 && p.colors.indexOf(f.color2) >= 0) out.push(t('why.similarTone', { c: cname(f.color2) }));
  if (f.detail === 'detailed' && fancyP(p)) out.push(t('why.detailed'));
  if (f.detail === 'plain' && !fancyP(p)) out.push(t('why.simple'));
  return out.join(' · ');
}
V.results = function(){
  if (!S.search) return V.search();
  preloadHists(function(){ if (/^#\/results/.test(location.hash)) rerender(); });
  var all = products(), list = sortL(applyF(all), function(p){ var ph = p.image && PH[p.image]; return score(p) + (S.search.hist && ph && typeof ph === 'object' ? simil(S.search.hist, ph) : 0); }), sc = S.search;
  return page('', '<div class="card" style="padding:18px;margin-top:28px;display:flex;align-items:center;gap:18px;flex-wrap:wrap"><div class="prev" style="width:84px;margin:0;flex:none"><img src="' + sc.thumb + '" alt="' + t('alt.yourPhoto') + '"></div><div style="flex:1;min-width:200px"><h1 style="font-size:28px">' + t('results.title') + '</h1><div class="muted" style="font-size:14px;margin-top:4px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">' + t('results.found') + ' <span style="display:inline-flex;align-items:center;gap:6px;color:var(--ink);font-weight:600"><i style="width:14px;height:14px;border-radius:50%;display:inline-block;background:' + COLORS[sc.color] + ';border:1px solid #D9D0C8"></i>' + cname(sc.color) + '</span>' + (sc.color2 ? ' ' + t('results.with', { c: cname(sc.color2) }) : '') + ' · ' + (sc.detail === 'detailed' ? t('results.detailed') : t('results.simple')) + ' · ' + t('results.count', { n: list.length }) + '</div></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn o sm" href="#/search">' + t('results.change') + '</a><a class="btn sm" href="#/search">' + t('results.new') + '</a></div></div>' +
    '<div class="ex">' + filterPanel(true) + '<div>' + toolbar(list.length, true) + (list.length ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">' + list.map(function(p){ return card(p, score(p)); }).join('') + '</div>' : noRes(t('results.noneTitle'), t('results.noneSub'))) + '</div></div>');
};
V.product = function(q, id){
  var p = product(id); if (!p || p.hidden) return page('', noResGo(t('product.naTitle'), t('product.naSub')));
  var s = store(p.store), sel = P.id === id ? P : (P = { id: id, color: p.colors[0], size: null, view: 0 });
  var sim = products().filter(function(x){ return x.id !== id && (pcats(x).some(function(c){ return pcats(p).indexOf(c) >= 0; }) || x.colors.some(function(c){ return p.colors.indexOf(c) >= 0; })); }).slice(0, 3);
  var fav = S.favs.indexOf(p.id) >= 0;
  return page('', '<div class="pd"><div><div class="card" style="padding:10px"><div class="pimg">' + imgTag(p, sel.color) + '<button type="button" class="heart' + (fav ? ' on' : '') + '" data-fav="' + p.id + '" aria-label="' + (fav ? t('card.unsave') : t('card.save')) + '" aria-pressed="' + fav + '">' + I.heart + '</button></div></div>' +
    '<div class="thumbs">' + p.colors.map(function(c){ return '<button type="button" class="thumb' + (c === sel.color ? ' on' : '') + '" data-pcolor="' + c + '" aria-label="' + esc(cname(c)) + '"><img src="' + esc(img(p, c)) + '" alt=""></button>'; }).join('') + '</div></div>' +
    '<div><h1 style="font-size:32px">' + esc(pn(p)) + '</h1>' + (p.brand ? '<div class="pbrand" style="font-size:15px;margin-top:6px">' + t('product.brand', { b: esc(brand(p.brand)) }) + '</div>' : '') + '<div style="font-size:14px;margin-top:2px"><span class="muted">' + t('product.soldBy') + ' </span><a href="#/store/' + p.store + '" class="muted">' + esc(sn(s)) + '</a></div><div style="font-size:24px;font-weight:600;margin-top:8px">' + sar(p.price) + '</div>' + (p.stock === 'Low stock' ? '<div style="color:#7A5410;font-size:13px;margin-top:4px">● ' + t('status.Low stock') + '</div>' : '<div style="color:#2F6B2F;font-size:13px;margin-top:4px">● ' + t('status.In stock') + '</div>') +
    '<h3 style="font-size:18px;margin:20px 0 10px">' + t('product.color') + ' <span style="font-family:var(--sans);font-weight:500">' + cname(sel.color) + '</span></h3><div class="sw">' + p.colors.map(function(c){ return '<button type="button" class="swb' + (c === sel.color ? ' on' : '') + '" data-pcolor="' + c + '" aria-label="' + esc(cname(c)) + '" aria-pressed="' + (c === sel.color) + '" style="background:' + COLORS[c] + (c === 'White' ? ';border:1px solid #D9D0C8' : '') + '"></button>'; }).join('') + '</div>' +
    '<h3 style="font-size:18px;margin:20px 0 10px">' + t('product.size') + '</h3><div class="szs">' + SIZES.map(function(z){ var av = p.sizes.indexOf(z) >= 0; return '<button type="button" class="sz' + (!av ? ' x' : '') + (sel.size === z ? ' on' : '') + '"' + (av ? ' data-psize="' + z + '"' : ' disabled aria-disabled="true"') + '>' + z + '</button>'; }).join('') + '</div>' +
    '<div class="muted" style="font-size:14px;margin-top:8px">' + t('product.sizesNote') + '</div><div class="errt" id="szerr" hidden>' + t('product.chooseSize') + '</div>' +
    '<h3 style="font-size:18px;margin:18px 0 4px">' + t('product.description') + '</h3><div class="muted" style="font-size:14px">' + esc(pdesc(p)) + '</div>' +
    '<div class="st" style="margin:18px 0"><div class="av">' + esc(sn(s)[0]) + '</div><div><div class="serif" style="font-weight:700">' + esc(sn(s)) + '</div><div class="muted" style="font-size:12px">' + esc(city(s.city)) + '</div></div><a class="btn o sm" href="#/store/' + s.id + '" style="margin-inline-start:auto">' + t('product.visitStore') + '</a></div>' +
    '<button type="button" class="btn w" data-act="addcart">' + t('product.addCart') + '</button><div class="muted center" style="font-size:14px;margin:8px 0 14px">' + t('product.addCartNote') + '</div>' +
    '<button type="button" class="btn o w" data-act="buynow">' + t('product.buyNow') + '</button><div class="muted center" style="font-size:14px;margin:8px 0 14px">' + t('product.buyNowNote') + '</div>' +
    '<div class="note">' + t('product.deliveryNote') + '</div></div></div>' +
    (sim.length ? '<section class="sec"><h2 style="font-size:22px">' + t('product.similar') + '</h2><div class="grid">' + sim.map(function(x){ return card(x); }).join('') + '</div></section>' : ''));
};
var P = { id: null };
V.store = function(q, id){
  var s = store(id); if (!s) return page('', noResGo(t('store.notFound'), ''));
  var mine = products().filter(function(p){ return p.store === id; }), list = sortL(applyF(mine));
  return page('', '<div class="card" style="padding:26px;margin-top:28px;display:flex;gap:20px;align-items:center;flex-wrap:wrap"><div class="av" style="width:72px;height:72px;font-size:32px">' + esc(sn(s)[0]) + '</div><div style="flex:1;min-width:220px"><h1 style="font-size:32px">' + esc(sn(s)) + '</h1><div class="muted" style="font-size:14px;margin-top:4px">' + esc(city(s.city)) + ' · ' + t('toolbar.count', { n: mine.length }) + '</div><div style="margin-top:8px">' + esc(sabout(s)) + '</div></div>' +
    '<div style="display:flex;flex-direction:column;gap:8px;align-items:center"><button type="button" class="btn o" data-toast="' + esc(t('toast.storeSite')) + '">' + t('store.website') + '</button><div class="muted" style="font-size:12px">' + t('store.purchasesNote') + '</div></div></div>' +
    '<h2 style="font-size:26px;margin-top:32px">' + t('store.abayasFrom', { store: esc(sn(s)) }) + '</h2><div style="margin-top:14px;max-width:520px"><label><span class="sr">' + t('store.search') + '</span><input class="in" type="search" placeholder="' + t('store.search') + '" data-q value="' + esc(F.q) + '"></label></div>' +
    '<div class="ex">' + filterPanel(false) + '<div>' + toolbar(list.length) + (list.length ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">' + list.map(function(p){ return card(p); }).join('') + '</div>' : noRes(t('explore.noneTitle'), t('store.noneSub'))) + '</div></div>');
};
function cartLines(){ return S.cart.map(function(c, i){ var p = product(c.pid); return p ? { i: i, c: c, p: p } : null; }).filter(Boolean); }
function totals(){
  var lines = cartLines(), by = {}, sub = 0;
  lines.forEach(function(l){ (by[l.p.store] = by[l.p.store] || []).push(l); sub += l.p.price * l.c.qty; });
  var ship = Object.keys(by).reduce(function(a, sid){ return a + (store(sid) || {}).shipping; }, 0);
  return { by: by, sub: sub, ship: ship, total: sub + ship, items: cartCount(), stores: Object.keys(by).length };
}
/* The order total + checkout/pay button. On phones it is position:sticky (see styles.css): it floats above the
   bottom of the screen while you scroll and docks into the order summary when it reaches its place.
   The sentinel right after it tells an IntersectionObserver whether it is docked or floating (style only). */
function dock(inner){ return '<div class="dock">' + inner + '</div><div class="dock-sentinel" aria-hidden="true"></div>'; }
function sumRows(tt2){
  return '<div class="sumrow" style="margin-top:16px"><span class="muted">' + t('cart.subtotal', { items: t('cart.items', { n: tt2.items }) }) + '</span><span>' + sar(tt2.sub) + '</span></div><div class="sumrow"><span class="muted">' + t('cart.shipping', { stores: t('cart.stores', { n: tt2.stores }) }) + '</span><span>' + sar(tt2.ship) + '</span></div>';
}
V.cart = function(){
  var tot = totals();
  if (!tot.items) return page('', '<div class="card center" style="padding:56px 24px;margin-top:40px;max-width:640px;margin-inline:auto"><div class="ic" style="margin:0 auto">' + I.bag + '</div><h1 style="font-size:30px;margin-top:16px">' + t('cart.emptyTitle') + '</h1><div class="muted" style="margin-top:8px">' + t('cart.emptySub') + '</div><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:22px"><a class="btn" href="#/search">' + t('common.searchPhoto') + '</a><a class="btn o" href="#/explore">' + t('common.exploreAbayas') + '</a></div></div>');
  var groups = Object.keys(tot.by).map(function(sid){ var s = store(sid);
    return '<div class="card pad" style="padding:22px 26px 18px"><div style="display:flex;align-items:center;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--line)"><div class="av">' + esc(sn(s)[0]) + '</div><div style="flex:1"><div class="serif" style="font-weight:700;font-size:16px">' + esc(sn(s)) + '</div><div class="muted" style="font-size:13px">' + t('card.soldBy', { store: esc(sn(s)) }) + '</div></div><a class="l" href="#/store/' + sid + '">' + t('cart.visitStore') + '</a></div>' +
      tot.by[sid].map(function(l){ var p = l.p, c = l.c;
        return '<div class="ci"><a class="pimg" href="#/product/' + p.id + '">' + imgTag(p, c.color) + '</a><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;gap:12px"><a href="#/product/' + p.id + '" style="font-size:16px;font-weight:600;text-decoration:none">' + esc(pn(p)) + '</a>' + (p.brand ? '<span class="pbrand" style="display:block">' + esc(brand(p.brand)) + '</span>' : '') + '<b style="white-space:nowrap">' + sar(p.price * c.qty) + '</b></div>' +
          '<div class="muted" style="font-size:13px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">' + t('cart.color') + ' <i style="width:14px;height:14px;border-radius:50%;display:inline-block;background:' + COLORS[c.color] + ';border:1px solid #D9D0C8"></i><span style="color:var(--ink)">' + cname(c.color) + '</span> · ' + t('cart.size') + ' <span style="color:var(--ink)">' + c.size + '</span></div><div class="muted" style="font-size:13px">' + t('cart.each', { price: sar(p.price) }) + '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;gap:8px"><div class="qty" role="group" aria-label="' + esc(t('cart.qtyFor', { name: pn(p) })) + '"><button type="button" data-qty="' + l.i + '" data-d="-1" aria-label="' + t('cart.dec') + '">−</button><span>' + c.qty + '</span><button type="button" data-qty="' + l.i + '" data-d="1" aria-label="' + t('cart.inc') + '">+</button></div><button type="button" class="rm" data-rm="' + l.i + '">' + I.trash + t('cart.remove') + '</button></div></div></div>'; }).join('') +
      '<div style="display:flex;justify-content:space-between;font-size:14px;padding-top:14px;border-top:1px solid #EFE6DC"><span class="muted">' + t('cart.shipFrom', { store: esc(sn(s)) }) + '</span><b>' + sar(s.shipping) + '</b></div></div>'; }).join('');
  return page('', '<h1 class="big" style="font-size:36px;margin-top:36px">' + t('cart.title') + '</h1><div class="muted" style="margin-top:6px">' + t('cart.summaryLine', { items: t('cart.items', { n: tot.items }), stores: t('cart.storesFrom', { n: tot.stores }) }) + '</div>' +
    '<div class="co"><div style="display:flex;flex-direction:column;gap:20px">' + groups + '</div><div class="card pad sum" style="padding:26px"><div class="sum-head"><h2 style="font-size:22px">' + t('cart.orderSummary') + '</h2>' +
    sumRows(tot) + '</div>' +
    dock('<div class="total"><span style="font-weight:600">' + t('cart.total') + '</span><b>' + sar(tot.total) + '</b></div><a class="btn w" href="#/checkout" style="margin-top:22px">' + t('cart.checkout') + '</a>') +
    '<div class="sum-tail"><a class="btn o w" href="#/explore" style="margin-top:12px">' + t('cart.continue') + '</a><div class="muted center" style="font-size:13px;margin-top:14px">' + t('cart.payNote') + '</div></div></div></div>');
};
function miniSummary(tot, btn, tail){
  var head = '<h2 style="font-size:22px">' + t('cart.orderSummary') + '</h2>' + Object.keys(tot.by).map(function(sid){ return '<div style="margin-top:16px;padding-bottom:14px;border-bottom:1px solid var(--line)"><div class="serif" style="font-weight:700;font-size:14px">' + esc(sn(store(sid))) + '</div>' +
    tot.by[sid].map(function(l){ return '<div style="display:flex;gap:12px;align-items:center;margin-top:12px"><div class="pimg" style="width:56px;flex:none;border-radius:10px">' + imgTag(l.p, l.c.color) + '</div><div style="flex:1;min-width:0"><div style="font-weight:600;font-size:14px">' + esc(pn(l.p)) + '</div><div class="muted" style="font-size:12px">' + t('cart.line', { color: cname(l.c.color), size: l.c.size, qty: l.c.qty }) + '</div></div><b style="font-size:14px;white-space:nowrap">' + sar(l.p.price * l.c.qty) + '</b></div>'; }).join('') + '</div>'; }).join('') + sumRows(tot);
  var totalRow = '<div class="total"><span style="font-weight:600">' + (btn ? t('cart.total') : t('cart.totalPaid')) + '</span><b>' + sar(tot.total) + '</b></div>';
  if (btn) return '<div class="card pad sum" style="padding:24px"><div class="sum-head">' + head + '</div>' + dock(totalRow + btn) + '<div class="sum-tail">' + (tail || '') + '</div></div>';
  return '<div class="card pad" style="padding:24px">' + head + totalRow + '</div>';
}
var PAY = 'mada';
function payLabel(o){
  var p = o.pay; if (!p || typeof p === 'string') return p || '';
  return p.m === 'mada' ? t('checkout.paidMada', { n: p.last4 }) : p.m === 'visa' ? t('checkout.paidCard', { n: p.last4 }) : t('checkout.pay_' + p.m);
}
V.checkout = function(){
  var tot = totals(); if (!tot.items) { go('#/cart'); return ''; }
  var me = S.me || {};
  function f(id, l, ph, type, val, full, opt){ return '<div class="f"' + (full ? ' style="grid-column:1/-1"' : '') + '><label for="' + id + '">' + l + '</label><input class="in" id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" placeholder="' + esc(ph) + '" value="' + esc(val || '') + '"' + (opt ? '' : ' required') + '></div>'; }
  function sec(n, title, body){ return '<div class="card pad" style="padding:26px 28px"><div style="display:flex;align-items:center;gap:12px"><div class="num" style="width:32px;height:32px;font-size:15px">' + n + '</div><h2 style="font-size:22px">' + title + '</h2></div>' + body + '</div>'; }
  var opts = [['mada','mada'],['visa','Visa / Mastercard'],['apple','Apple Pay'],['stc','STC Pay']];
  var cardF = '<div class="g2" style="gap:0 16px;padding:0 4px 8px">' + f('cname', t('checkout.cardName'), t('checkout.cardName'), 'text', '', true) + f('cnum', t('checkout.cardNum'), '0000 0000 0000 0000', 'text', '', true) + f('cexp', t('checkout.expiry'), t('checkout.expiryPh')) + f('ccvc', t('checkout.cvc'), '123') + '</div>';
  return page('', '<h1 class="big" style="font-size:36px;margin-top:36px">' + t('checkout.title') + '</h1><div class="muted" style="margin-top:6px">' + t('checkout.sub') + '</div>' +
    '<form class="co" id="cof" novalidate><div style="display:flex;flex-direction:column;gap:20px">' +
    sec(1, t('checkout.contact'), '<div class="g2" style="gap:0 16px">' + f('name', t('form.fullName'), t('form.namePh'), 'text', me.name ? person(me.name) : '', true) + f('email', t('form.email'), 'name@example.com', 'email', me.email) + f('phone', t('checkout.mobile'), '05X XXX XXXX', 'tel') + '</div>') +
    sec(2, t('checkout.address'), '<div class="g2" style="gap:0 16px"><div class="f"><label for="city">' + t('form.city') + '</label><select class="in" id="city" name="city">' + CITIES.map(function(c){ return '<option value="' + c + '">' + city(c) + '</option>'; }).join('') + '</select></div>' + f('district', t('checkout.district'), t('checkout.district')) + f('street', t('checkout.street'), t('checkout.streetPh'), 'text', '', true) + f('postal', t('checkout.postal'), t('checkout.postal')) + f('notes', t('checkout.notes'), t('checkout.notesPh'), 'text', '', false, true) + '</div>') +
    sec(3, t('checkout.payment'), '<div role="radiogroup" aria-label="' + t('checkout.method') + '" style="display:flex;flex-direction:column;gap:12px;margin-top:18px">' + opts.map(function(o){ var on = PAY === o[0]; return '<div><label class="opt' + (on ? ' on' : '') + '"><input type="radio" name="pay" value="' + o[0] + '"' + (on ? ' checked' : '') + '><span style="flex:1"><span style="display:block;font-weight:600" lang="en">' + o[1] + '</span><span class="muted" style="font-size:13px">' + t('checkout.payd_' + o[0]) + '</span></span></label>' + (on && (o[0] === 'mada' || o[0] === 'visa') ? cardF : '') + '</div>'; }).join('') + '</div>' +
      '<div class="note" style="margin-top:16px">' + t('checkout.demoNote') + '</div>') +
    '</div><div class="sumcol">' + miniSummary(tot, '<button type="submit" class="btn w" style="margin-top:20px;height:56px;font-size:16px">' + t('checkout.payBtn', { price: sar(tot.total) }) + '</button>', '<div class="center" style="margin-top:6px"><a class="l" href="#/cart">' + t('checkout.back') + '</a></div>') + '</div></form>');
};
function etaRow(e){
  if (e.length === 3) { var s = store(e[0]); return [s ? sn(s) : e[0], L.date(e[1], true) + ' – ' + L.date(e[2], true)]; }
  return [e[0], e[1]];
}
V.confirmed = function(q, no){
  var o = S.orders.filter(function(x){ return x.no === no; })[0]; if (!o) { go('#/'); return ''; }
  var tot = o.totals;
  return page('', '<div class="center" style="max-width:620px;margin:40px auto 0"><div style="width:72px;height:72px;border-radius:50%;background:var(--bur);border:3px solid #C9A9A0;display:flex;align-items:center;justify-content:center;margin:0 auto">' + I.check + '</div><h1 class="big" style="font-size:38px;margin-top:20px">' + t('confirmed.title') + '</h1><div class="muted" style="font-size:16px;margin-top:10px">' + t('confirmed.thanks', { name: esc(o.name), email: '<bdi>' + esc(o.email) + '</bdi>' }) + '</div>' +
    '<div style="display:inline-flex;align-items:center;gap:8px;margin-top:18px;height:40px;padding:0 18px;border-radius:999px;background:var(--beige);border:1px solid #C9A9A0;font-size:14px"><span class="muted">' + t('confirmed.number') + '</span><b style="color:var(--bur)" dir="ltr">' + o.no + '</b></div></div>' +
    '<div class="co" style="margin-top:36px"><div>' + miniSummary(tot) + '</div><div style="display:flex;flex-direction:column;gap:20px">' +
    '<div class="card pad" style="padding:24px 26px"><h2 style="font-size:20px">' + t('checkout.address') + '</h2><div style="margin-top:12px;line-height:1.6"><b style="font-weight:600">' + esc(o.name) + '</b><div class="muted">' + esc(o.street) + t('common.comma') + esc(o.district) + '<br>' + esc(city(o.city)) + ' ' + esc(o.postal) + '<br><bdi>' + esc(o.phone) + '</bdi></div></div></div>' +
    '<div class="card pad" style="padding:24px 26px"><h2 style="font-size:20px">' + t('confirmed.eta') + '</h2>' + o.eta.map(function(e){ var r = etaRow(e); return '<div style="display:flex;justify-content:space-between;gap:12px;margin-top:12px"><span>' + esc(r[0]) + '</span><b style="font-weight:600">' + esc(r[1]) + '</b></div>'; }).join('') + '<div class="muted" style="font-size:13px;margin-top:12px">' + t('confirmed.separate') + '</div><div class="muted" style="font-size:13px;margin-top:6px">' + t('confirmed.paidWith', { pay: esc(payLabel(o)) }) + '</div></div>' +
    '<button type="button" class="btn w" data-toast="' + esc(t('toast.orderDetails', { no: o.no })) + '">' + t('confirmed.view') + '</button><a class="btn o w" href="#/explore">' + t('cart.continue') + '</a></div></div>');
};
function authPage(title, sub, body){ return page('', '<div class="auth"><div class="card"><h1 style="font-size:30px;text-align:center">' + title + '</h1>' + (sub ? '<div class="muted center" style="margin-top:10px">' + sub + '</div>' : '') + body + '</div></div>'); }
function fld(id, l, type, ph, val){ return '<div class="f"><label for="' + id + '">' + l + '</label><input class="in" id="' + id + '" name="' + id + '" type="' + type + '" placeholder="' + esc(ph || '') + '" value="' + esc(val || '') + '" required></div>'; }
V.signin = function(){ return authPage(t('auth.signinTitle'), t('auth.signinSub'), '<form id="sif" novalidate>' + fld('email', t('form.email'), 'email', 'name@example.com') + fld('password', t('form.password'), 'password', t('form.passwordPh')) + '<div style="text-align:end;margin-top:8px"><a class="l" href="#/forgot">' + t('auth.forgotLink') + '</a></div><div class="errt" id="ferr" hidden></div><button class="btn w" style="margin-top:20px">' + t('auth.signin') + '</button></form><div class="muted center" style="margin-top:16px;font-size:14px">' + t('auth.newHere') + ' <a class="l" href="#/sign-up">' + t('auth.createLink') + '</a></div><div class="note" style="margin-top:20px;font-size:13px">' + t('auth.demo') + ' <bdi>demo@abayamatch.com · demo1234</bdi></div>'); };
V.signup = function(){ return authPage(t('auth.signupTitle'), t('auth.signupSub'), '<form id="suf" novalidate>' + fld('name', t('form.fullName'), 'text', t('form.namePh')) + fld('email', t('form.email'), 'email', 'name@example.com') + fld('password', t('form.password'), 'password', t('form.min8')) + '<div class="errt" id="ferr" hidden></div><button class="btn w" style="margin-top:20px">' + t('auth.create') + '</button></form><div class="muted center" style="margin-top:16px;font-size:14px">' + t('auth.haveAccount') + ' <a class="l" href="#/sign-in">' + t('auth.signin') + '</a></div>'); };
var FP = 1;
V.forgot = function(){
  if (FP === 1) return authPage(t('forgot.t1'), t('forgot.s1'), '<form id="fp1" novalidate>' + fld('email', t('form.email'), 'email', 'name@example.com') + '<button class="btn w" style="margin-top:24px">' + t('forgot.send') + '</button></form><div class="center" style="margin-top:12px"><a class="l" href="#/sign-in">' + t('forgot.back') + '</a></div>');
  if (FP === 2) return authPage(t('forgot.t2'), t('forgot.s2'), '<a class="btn w" href="#/sign-in" style="margin-top:24px">' + t('forgot.back') + '</a><div class="muted center" style="font-size:14px;margin-top:16px">' + t('forgot.noMail') + ' <a class="l" href="#" data-fp="1">' + t('forgot.resend') + '</a> · <a class="l" href="#" data-fp="3">' + t('forgot.demoLink') + '</a></div>');
  if (FP === 3) return authPage(t('forgot.t3'), '', '<form id="fp3" novalidate>' + fld('np', t('form.newPassword'), 'password', t('form.min8')) + fld('np2', t('form.confirmPassword'), 'password', t('form.again')) + '<div class="errt" id="ferr" hidden></div><button class="btn w" style="margin-top:24px">' + t('forgot.save') + '</button></form>');
  return authPage(t('forgot.t4'), t('forgot.s4'), '<a class="btn w" href="#/sign-in" style="margin-top:24px" data-fp="1">' + t('auth.signin') + '</a>');
};
V.account = function(){
  if (!S.me) { go('#/sign-in'); return ''; }
  return page('', '<div style="max-width:640px;margin:40px auto 0;display:flex;flex-direction:column;gap:24px"><h1 style="font-size:34px">' + t('account.title') + '</h1>' +
    '<form class="card pad" id="acf" style="padding:32px 36px" novalidate><h2 style="font-size:20px">' + t('account.profile') + '</h2>' + fld('name', t('form.fullName'), 'text', '', person(S.me.name)) + fld('email', t('form.email'), 'email', '', S.me.email) + '<div style="display:flex;justify-content:flex-end;margin-top:22px"><button class="btn">' + t('common.saveChanges') + '</button></div></form>' +
    '<form class="card pad" id="pwf" style="padding:32px 36px" novalidate><h2 style="font-size:20px">' + t('form.password') + '</h2>' + fld('cp', t('account.current'), 'password', t('account.currentPh')) + fld('np', t('form.newPassword'), 'password', t('form.min8')) + fld('np2', t('account.confirmNew'), 'password', t('form.again')) + '<div class="errt" id="ferr" hidden></div><div style="display:flex;justify-content:flex-end;margin-top:22px"><button class="btn">' + t('account.update') + '</button></div></form>' +
    '<div class="card pad" style="padding:24px 36px;display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:20px">' + t('account.signout') + '</h2><button type="button" class="btn o" data-act="signout">' + t('account.signout') + '</button></div></div>');
};
var MST = 'saved';
V.mystyle = function(){
  var favs = S.favs.map(product).filter(function(p){ return p && !p.hidden; });
  var body = MST === 'saved'
    ? (favs.length ? '<div class="grid" style="margin-top:20px">' + favs.map(function(p){ return card(p); }).join('') + '</div>' : '<div class="card center" style="padding:48px 24px;margin-top:20px"><div class="ic" style="margin:0 auto">' + I.heart + '</div><h2 style="font-size:24px;margin-top:16px">' + t('mystyle.noSaved') + '</h2><div class="muted" style="margin-top:8px">' + t('mystyle.noSavedSub') + '</div><a class="btn" href="#/explore" style="margin-top:20px">' + t('common.exploreAbayas') + '</a></div>')
    : (S.recent.length ? '<div class="grid" style="margin-top:20px">' + S.recent.map(function(r, i){ return '<button type="button" class="pc" data-recent="' + i + '" style="text-align:start;cursor:pointer"><div class="pimg"><img src="' + r.thumb + '" alt="' + t('alt.yourPhoto') + '"></div><div class="pname">' + t('mystyle.photoSearch') + '</div><div class="psub">' + esc(L.date(r.date)) + ' · ' + cname(r.color) + '</div><div class="l" style="margin-top:4px">' + t('mystyle.viewResults') + '</div></button>'; }).join('') + '</div>' : '<div class="card center" style="padding:48px 24px;margin-top:20px"><div class="ic" style="margin:0 auto">' + I.cam + '</div><h2 style="font-size:24px;margin-top:16px">' + t('mystyle.noRecent') + '</h2><a class="btn" href="#/search" style="margin-top:20px">' + t('common.searchPhoto') + '</a></div>');
  return page('mystyle', '<h1 class="big" style="font-size:36px;margin-top:36px">' + t('mystyle.title') + '</h1><div class="muted" style="margin-top:6px">' + t('mystyle.sub') + '</div><div class="tabs" style="margin-top:20px"><button type="button" class="tb' + (MST === 'saved' ? ' on' : '') + '" data-mst="saved">' + t('mystyle.saved', { n: favs.length }) + '</button><button type="button" class="tb' + (MST === 'recent' ? ' on' : '') + '" data-mst="recent">' + t('mystyle.recent') + '</button></div>' + body);
};
V.forstores = function(){
  return page('forstores', '<div class="center" style="max-width:720px;margin:64px auto 0"><div class="muted eyebrow" style="font-size:13px;font-weight:600;color:var(--bur)">' + t('forstores.eyebrow') + '</div><h1 class="big" style="font-size:48px;margin-top:14px">' + t('forstores.title') + '</h1><div class="muted" style="font-size:17px;margin-top:16px">' + t('forstores.sub') + '</div><div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:30px"><a class="btn" href="#/store-register">' + t('common.registerStore') + '</a><a class="btn o" href="#/plans">' + t('common.viewPlans') + '</a></div><div class="muted" style="font-size:14px;margin-top:18px">' + t('forstores.already') + ' <a class="l" href="#/store-login">' + t('footer.storeLogin') + '</a></div></div>' +
    '<section class="sec"><h2 class="center">' + t('steps.title') + '</h2><div class="g3">' + ['1', '2', '3'].map(function(i){ return '<div class="card" style="padding:28px"><div class="num">' + i + '</div><h3 style="font-size:20px;margin-top:16px">' + t('forstores.st' + i) + '</h3><div class="muted" style="font-size:15px;margin-top:8px">' + t('forstores.sd' + i) + '</div></div>'; }).join('') + '</div></section>' +
    '<section class="sec"><h2 class="center">' + t('forstores.whyTitle') + '</h2><div class="g2">' + ['1', '2', '3', '4'].map(function(i){ return '<div class="card" style="padding:28px"><h3 style="font-size:19px">' + t('forstores.wt' + i) + '</h3><div class="muted" style="font-size:15px;margin-top:6px">' + t('forstores.wd' + i) + '</div></div>'; }).join('') + '</div></section>' +
    '<section class="sec card" style="background:var(--bur);border:0;padding:44px 48px;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap"><div><h2 style="color:#fff;font-size:30px;margin:0">' + t('forstores.plansTitle') + '</h2><div style="color:var(--beige);margin-top:10px">' + t('forstores.plansSub', { m: sar(t('plans.yourPrice')), y: sar(t('plans.yourPrice')) }) + '</div></div><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#/store-register" style="background:var(--bg);color:var(--bur);border-color:var(--bg)">' + t('common.registerStore') + '</a><a class="btn o" href="#/plans" style="color:#fff;border-color:#fff">' + t('common.viewPlans') + '</a></div></section>');
};
V.about = function(){
  return page('', '<div class="center" style="max-width:720px;margin:64px auto 0"><div class="eyebrow" style="font-size:13px;font-weight:600;color:var(--bur)">' + t('about.eyebrow') + '</div><h1 class="big" style="font-size:46px;margin-top:14px">' + t('home.title') + '</h1><div class="muted" style="font-size:17px;margin-top:16px">' + t('about.sub') + '</div></div>' +
    '<section class="sec"><h2 class="center">' + t('steps.title') + '</h2><div class="g3">' + steps3('28px', true) + '</div></section>' +
    '<section class="sec"><h2 class="center">' + t('about.whoTitle') + '</h2><div class="g2"><div class="card" style="padding:32px"><h3 style="font-size:22px">' + t('about.custTitle') + '</h3><div class="muted" style="margin-top:10px">' + t('about.custSub') + '</div><a class="btn" href="#/search" style="margin-top:22px">' + t('upload.find') + '</a></div><div class="card" style="padding:32px"><h3 style="font-size:22px">' + t('about.storeTitle') + '</h3><div class="muted" style="margin-top:10px">' + t('about.storeSub') + '</div><a class="btn o" href="#/for-stores" style="margin-top:22px">' + t('about.storeBtn') + '</a></div></div></section>');
};

/* ---------- router ---------- */
var ROUTES = { '': 'home', 'explore': 'explore', 'search': 'search', 'results': 'results', 'product': 'product', 'store': 'store', 'cart': 'cart', 'checkout': 'checkout', 'confirmed': 'confirmed',
  'sign-in': 'signin', 'sign-up': 'signup', 'forgot': 'forgot', 'account': 'account', 'my-style': 'mystyle', 'for-stores': 'forstores', 'about': 'about' };
window.AM_ROUTES = ROUTES; window.AM_V = V;
function parse(){
  var h = location.hash.replace(/^#\/?/, ''), qs = '', i = h.indexOf('?');
  if (i >= 0) { qs = h.slice(i + 1); h = h.slice(0, i); }
  var parts = h.split('/'), q = {};
  qs.split('&').forEach(function(kv){ if (kv) { var a = kv.split('='); q[decodeURIComponent(a[0])] = decodeURIComponent(a[1] || ''); } });
  return { name: parts[0] || '', arg: parts.slice(1).join('/'), q: q };
}
var last = '', booted = false;
function render(){
  if (!booted) return;
  var r = parse(), v = ROUTES[r.name], key = r.name + '/' + r.arg;
  if (key !== last && ['explore', 'results', 'store'].indexOf(r.name) >= 0 && last.split('/')[0] !== r.name) resetF();
  if (r.name !== 'forgot') FP = 1;
  var html = V[v || 'home'](r.q, r.arg);
  if (html) { app.innerHTML = html; watchDock(); }
  if (key !== last) window.scrollTo(0, 0);
  last = key;
  document.title = t('meta.title');
}
/* docked vs floating style for the order-total block: the sentinel sits right after the block's natural place.
   If it is below the sticky line, the block is floating; otherwise it is docked in the summary. No scroll listeners. */
var dockIO = null;
function watchDock(){
  if (dockIO) { dockIO.disconnect(); dockIO = null; }
  var s = app.querySelector('.dock-sentinel'), d = app.querySelector('.dock');
  if (!s || !d || !window.IntersectionObserver) return;
  var off = parseFloat(getComputedStyle(d).bottom) || 0;
  var cb = function(es){
    var e = es[es.length - 1], line = e.rootBounds ? e.rootBounds.bottom : window.innerHeight - off;
    d.classList.toggle('floating', !e.isIntersecting && e.boundingClientRect.top >= line);
  }, opts = { rootMargin: '0px 0px -' + Math.round(off) + 'px 0px' };
  /* root: this page's own viewport (also correct when the site is shown inside a frame) */
  try { dockIO = new IntersectionObserver(cb, Object.assign({ root: document }, opts)); } catch (x) { dockIO = new IntersectionObserver(cb, opts); }
  dockIO.observe(s);
}
function go(h){ if (location.hash === h) render(); else location.hash = h; }
window.AM_go = go; window.AM_render = render; window.AM_S = function(){ return S; }; window.AM_save = save; window.AM_toast = toast;
window.AM_pcats = pcats; window.AM_store = store; window.AM_stores = stores; window.AM_all = allProducts; window.AM_esc = esc; window.AM_sar = sar; window.AM_img = img; window.AM_placeholder = placeholder;
window.AM_ui = { header: header, footer: footer, COLORS: COLORS, CNAMES: CNAMES, CATS: CATS, SIZES: SIZES, CITIES: CITIES, I: I };
window.AM_names = { pn: pn, sn: sn, owner: owner, city: city, cname: cname, catn: catn, person: person, brand: brand };
window.addEventListener('hashchange', render);

/* ---------- events ---------- */
function rerender(){ var y = window.scrollY; render(); window.scrollTo(0, y); }
document.addEventListener('click', function(e){
  var el = e.target.closest('[data-fav],[data-act],[data-gocat],[data-gocol],[data-pcat],[data-fcol],[data-fsz],[data-pcolor],[data-psize],[data-qty],[data-rm],[data-mst],[data-recent],[data-toast],[data-fp],[data-go]');
  if (!el) return;
  var d = el.dataset;
  if (d.fav) { e.preventDefault(); e.stopPropagation(); var i = S.favs.indexOf(d.fav); if (i >= 0) { S.favs.splice(i, 1); toast(t('toast.unsaved')); } else { S.favs.push(d.fav); toast(t('toast.saved'), true); } save(); rerender(); return; }
  if (d.gocat !== undefined) { go('#/explore?cat=' + encodeURIComponent(d.gocat)); return; }
  if (d.gocol) { go('#/explore?color=' + encodeURIComponent(d.gocol)); return; }
  if (d.pcat !== undefined) { F.cats = d.pcat ? [d.pcat] : []; rerender(); return; }
  if (d.fcol) { tog(F.colors, d.fcol); rerender(); keepOpen(); return; }
  if (d.fsz) { tog(F.sizes, +d.fsz); rerender(); keepOpen(); return; }
  if (d.pcolor) { P.color = d.pcolor; rerender(); return; }
  if (d.psize) { P.size = +d.psize; rerender(); return; }
  if (d.qty) { var c = S.cart[+d.qty]; c.qty = Math.max(1, Math.min(10, c.qty + (+d.d))); save(); rerender(); return; }
  if (d.rm) { S.cart.splice(+d.rm, 1); save(); toast(t('toast.removedCart')); rerender(); return; }
  if (d.mst) { MST = d.mst; rerender(); return; }
  if (d.recent) { S.search = S.recent[+d.recent]; save(); resetF(); go('#/results'); return; }
  if (d.toast) { e.preventDefault(); toast(d.toast); return; }
  if (d.fp) { e.preventDefault(); FP = +d.fp; if (location.hash !== '#/forgot') location.hash = '#/forgot'; else rerender(); return; }
  if (d.go) { go(d.go); return; }
  var a = d.act;
  if (a === 'pick') { e.preventDefault(); var f = document.getElementById('file'); if (f) f.click(); }
  else if (a === 'camera') { e.preventDefault(); var cm = document.getElementById('cam'); if (cm) cm.click(); }
  else if (a === 'openF') { document.getElementById('filters').classList.add('open'); filtersOpen = true; }
  else if (a === 'closeF') { filtersOpen = false; var fl = document.getElementById('filters'); if (fl) fl.classList.remove('open'); }
  else if (a === 'clearF') { var q = F.q; resetF(); F.q = q; rerender(); keepOpen(); }
  else if (a === 'addcart' || a === 'buynow') {
    if (!P.size) { var er = document.getElementById('szerr'); er.hidden = false; toast(t('product.chooseSize')); return; }
    var ex = S.cart.filter(function(c){ return c.pid === P.id && c.color === P.color && c.size === P.size; })[0];
    if (ex) ex.qty = Math.min(10, ex.qty + 1); else S.cart.push({ pid: P.id, color: P.color, size: P.size, qty: 1 });
    save();
    if (a === 'buynow') go('#/checkout'); else { rerender(); toast(t('toast.addedCart'), true); bumpCart(); }
  }
  else if (a === 'signout') { S.me = null; save(); toast(t('toast.signedOut')); go('#/'); }
  else if (a === 'reset') { e.preventDefault(); window.AM_reset(); }
  else if (window.AM_extra && window.AM_extra(a, el, e)) {}
});
var filtersOpen = false;
function keepOpen(){ if (filtersOpen) { var fl = document.getElementById('filters'); if (fl) fl.classList.add('open'); } }
function tog(arr, v){ var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); }
document.addEventListener('change', function(e){
  var el = e.target;
  if (el.id === 'file' || el.id === 'cam') { analyse(el.files[0]); el.value = ''; return; }
  if (el.dataset.f) { tog(F[el.dataset.f], el.value); rerender(); keepOpen(); return; }
  if (el.dataset.sort !== undefined) { F.sort = el.value; rerender(); return; }
  if (el.name === 'pay') { PAY = el.value; var keep = formVals('cof'); rerender(); fillVals('cof', keep); return; }
});
var qT;
document.addEventListener('input', function(e){
  var el = e.target;
  if (el.dataset.q !== undefined) { F.q = el.value; clearTimeout(qT); qT = setTimeout(function(){ var pos = el.selectionStart; rerender(); var n = document.querySelector('[data-q]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} } }, 250); }
  if (el.dataset.fp) { F[el.dataset.fp] = el.value; clearTimeout(qT); qT = setTimeout(function(){ rerender(); keepOpen(); var n = document.querySelector('[data-fp="' + el.dataset.fp + '"]'); if (n) { n.focus(); var v = n.value; n.value = ''; n.value = v; } }, 500); }
  if (el.classList.contains('err')) el.classList.remove('err');
});
document.addEventListener('keydown', function(e){ if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('drop')) { e.preventDefault(); document.getElementById('file').click(); } });
document.addEventListener('dragover', function(e){ var d = e.target.closest && e.target.closest('.drop'); if (d) { e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', function(e){ var d = e.target.closest && e.target.closest('.drop'); if (d) d.classList.remove('over'); });
document.addEventListener('drop', function(e){ var d = e.target.closest && e.target.closest('.drop'); if (d) { e.preventDefault(); d.classList.remove('over'); analyse(e.dataTransfer.files[0]); } });

function formVals(id){ var f = document.getElementById(id), o = {}; if (!f) return o; Array.prototype.forEach.call(f.elements, function(el){ if (el.name && el.type !== 'radio') o[el.name] = el.value; }); return o; }
function fillVals(id, o){ var f = document.getElementById(id); if (!f) return; Object.keys(o).forEach(function(k){ if (f.elements[k] && f.elements[k].type !== 'radio') f.elements[k].value = o[k]; }); }
function need(form, names){
  var bad = null;
  names.forEach(function(n){ var el = form.elements[n]; var v = (el.value || '').trim(); var ok = v && (el.type !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)); if (!ok) { el.classList.add('err'); if (!bad) bad = el; } });
  if (bad) { bad.focus(); toast(t('err.fields')); return false; }
  return true;
}
function ferr(m){ var e = document.getElementById('ferr'); if (e) { e.textContent = m; e.hidden = false; } toast(m); }
window.AM_need = need; window.AM_ferr = ferr;
document.addEventListener('submit', function(e){
  var f = e.target; e.preventDefault();
  if (f.id === 'sif') { if (!need(f, ['email', 'password'])) return; var u = S.users.filter(function(x){ return x.email.toLowerCase() === f.email.value.trim().toLowerCase() && x.password === f.password.value; })[0]; if (!u) return ferr(t('err.loginDemo')); S.me = { name: u.name, email: u.email }; save(); toast(t('toast.welcomeBack', { name: person(u.name).split(' ')[0] }), true); go(S.cart.length ? '#/cart' : '#/'); }
  else if (f.id === 'suf') { if (!need(f, ['name', 'email', 'password'])) return; if (f.password.value.length < 8) return ferr(t('err.min8')); if (S.users.some(function(x){ return x.email.toLowerCase() === f.email.value.trim().toLowerCase(); })) return ferr(t('err.exists')); var nu = { name: f.name.value.trim(), email: f.email.value.trim(), password: f.password.value, joined: new Date().toISOString() }; S.users.push(nu); S.me = { name: nu.name, email: nu.email }; save(); toast(t('toast.accountCreated'), true); go('#/'); }
  else if (f.id === 'fp1') { if (!need(f, ['email'])) return; FP = 2; rerender(); }
  else if (f.id === 'fp3') { if (!need(f, ['np', 'np2'])) return; if (f.np.value !== f.np2.value) return ferr(t('err.mismatch')); FP = 4; rerender(); }
  else if (f.id === 'acf') { if (!need(f, ['name', 'email'])) return; var me = S.users.filter(function(x){ return x.email === S.me.email; })[0]; var nm = f.name.value.trim(); if (nm === person(S.me.name)) nm = S.me.name; S.me = { name: nm, email: f.email.value.trim() }; if (me) { me.name = S.me.name; me.email = S.me.email; } save(); toast(t('toast.changesSaved'), true); rerender(); }
  else if (f.id === 'pwf') { if (!need(f, ['cp', 'np', 'np2'])) return; if (f.np.value !== f.np2.value) return ferr(t('err.mismatchNew')); toast(t('toast.passwordUpdated'), true); f.reset(); }
  else if (f.id === 'cof') {
    var req = ['name', 'email', 'phone', 'district', 'street', 'postal']; if (PAY === 'mada' || PAY === 'visa') req = req.concat(['cname', 'cnum', 'cexp', 'ccvc']);
    if (!need(f, req)) return;
    var tot = totals(), no = 'AM-' + (100000 + Math.floor(Math.random() * 900000));
    var d0 = new Date(), day = function(n){ return new Date(d0.getTime() + n * 864e5).toISOString(); };
    var last4 = (f.cnum ? f.cnum.value.replace(/\D/g, '').slice(-4) : '') || '1234';
    var o = { no: no, name: f.name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(), city: f.city.value, district: f.district.value.trim(), street: f.street.value.trim(), postal: f.postal.value.trim(), pay: { m: PAY, last4: last4 },
      totals: { by: tot.by, sub: tot.sub, ship: tot.ship, total: tot.total, items: tot.items, stores: tot.stores },
      eta: Object.keys(tot.by).map(function(sid, i){ return [sid, day(2 + i), day(4 + i)]; }), date: d0.toISOString() };
    var btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = t('checkout.processing');    setTimeout(function(){ S.orders.unshift(o); S.cart = []; save(); go('#/confirmed/' + no); }, 1200);
  }
  else if (window.AM_submit) window.AM_submit(f, e.submitter);
});

/* first render waits for both languages and fonts, so text never shows untranslated or in a fallback font */
L.ready.then(function(){
  booted = true;
  if (window.AM_boot) window.AM_boot();
  render();
  preloadHists(function(){ if (/^#\/results/.test(location.hash)) rerender(); });
});
})();
