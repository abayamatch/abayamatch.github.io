/* abayaMatch demo: Store Dashboard and Admin. Demo data only, kept in this browser.
   All visible text comes from ar.json / en.json through t('key'). */
(function () {
'use strict';
var R = window.AM_ROUTES, V = window.AM_V, U = window.AM_ui, I = U.I, esc = window.AM_esc, sar = window.AM_sar, L = window.AM_i18n, t = L.t, N = window.AM_names;
function S(){ return window.AM_S(); }
function save(){ window.AM_save(); }
function toast(m){ window.AM_toast(m); }
function go(h){ window.AM_go(h); }
function rr(){ var y = window.scrollY; window.AM_render(); window.scrollTo(0, y); }
var STORE_LOGIN = { email: 'store@abayamatch.com', password: 'store1234', store: 'ward' };
var ADMIN_LOGIN = { email: 'admin@abayamatch.com', password: 'admin1234' };
function today(){ return new Date().toISOString(); }
function sw(c){ return '<i style="width:14px;height:14px;border-radius:50%;display:inline-block;background:' + U.COLORS[c] + ';border:1px solid #D9D0C8"></i>'; }
function tag(s){ var c = { Active: '', Pending: ' wait', Hidden: ' off', Suspended: ' bad', Rejected: ' bad', Paid: '', Failed: ' bad', 'Expiring soon': ' wait' }[s] || ''; return '<span class="tag' + c + '">' + esc(t('status.' + s)) + '</span>'; }
function plan(p){ return L.has('plan.' + p) ? t('plan.' + p) : p; }
function fld(id, l, type, ph, val, opt){ return '<div class="f"><label for="' + id + '">' + l + '</label><input class="in" id="' + id + '" name="' + id + '" type="' + type + '" placeholder="' + esc(ph || '') + '" value="' + esc(val == null ? '' : val) + '"' + (opt ? '' : ' required') + '></div>'; }
function pub(body){ return '<div class="wrap">' + U.header('forstores') + '<main>' + body + '</main>' + U.footer() + '</div>'; }
function auth(title, sub, body){ return pub('<div class="auth"><div class="card"><h1 style="font-size:30px;text-align:center">' + title + '</h1>' + (sub ? '<div class="muted center" style="margin-top:10px">' + sub + '</div>' : '') + body + '</div></div>'); }
function cityOpts(sel){ return U.CITIES.map(function(c){ return '<option value="' + c + '"' + (sel === c ? ' selected' : '') + '>' + N.city(c) + '</option>'; }).join(''); }

/* ---------- store: public pages ---------- */
V.sreg = function(){
  return pub('<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:32px;margin-top:40px;align-items:start" class="regg"><div><h1 class="big" style="font-size:40px">' + t('sreg.title') + '</h1><div class="muted" style="margin-top:12px;font-size:16px">' + t('sreg.sub') + '</div>' +
    '<div class="card pad" style="padding:24px;margin-top:24px"><h2 style="font-size:20px">' + t('steps.title') + '</h2>' + ['1', '2', '3'].map(function(i){ return '<div style="display:flex;gap:14px;margin-top:16px"><div class="num">' + i + '</div><div><div style="font-weight:600">' + t('sreg.st' + i) + '</div><div class="muted" style="font-size:14px">' + t('sreg.sd' + i) + '</div></div></div>'; }).join('') + '</div></div>' +
    '<form class="card pad" id="srf" style="padding:32px 36px" novalidate><h2 style="font-size:22px">' + t('sreg.st1') + '</h2><div class="muted" style="font-size:14px;margin-top:4px">' + t('sreg.step') + '</div><div class="g2" style="gap:0 16px">' + fld('sname', t('sreg.storeName'), 'text', t('sreg.storeNamePh')) + fld('owner', t('sreg.owner'), 'text', t('form.namePh')) + fld('phone', t('sreg.phone'), 'tel', '+966 5X XXX XXXX') + fld('email', t('form.email'), 'email', 'store@example.com') +
    '<div class="f"><label for="city">' + t('form.city') + '</label><select class="in" id="city" name="city">' + cityOpts() + '</select></div>' + fld('site', t('sreg.site'), 'text', 'https://', '', true) + '</div>' +
    '<div class="f"><label>' + t('sreg.logo') + '</label><div style="display:flex;align-items:center;gap:14px"><div class="av" id="logoPrev" style="width:56px;height:56px;overflow:hidden">' + (LOGO ? '<img src="' + LOGO + '" alt="" style="width:100%;height:100%;object-fit:cover">' : 'G') + '</div><button type="button" class="btn o sm" data-act="lpick">' + t('sreg.chooseFile') + '</button><span class="muted" style="font-size:13px">' + t('sreg.logoHint') + '</span><input type="file" accept="image/*" id="lfile" class="sr"></div></div>' +
    '<div class="g2" style="gap:0 16px">' + fld('password', t('form.password'), 'password', t('form.min8')) + fld('password2', t('form.confirmPassword'), 'password', t('form.again')) + '</div>' +
    '<div class="f"><label class="chk" style="font-weight:400"><input type="checkbox" name="terms"> ' + t('sreg.terms') + '</label></div><div class="errt" id="ferr" hidden></div>' +
    '<button class="btn w" style="margin-top:20px">' + t('sreg.submit') + '</button><div class="muted center" style="font-size:14px;margin-top:14px">' + t('sreg.have') + ' <a class="l" href="#/store-login">' + t('common.login') + '</a></div><div class="note" style="margin-top:16px;font-size:13px">' + t('sreg.separate') + '</div></form></div>');
};
var LOGO = '';
V.spending = function(){
  var em = (S().lastReg || {}).email;
  var steps = [['1', true], ['2', false], ['3', false]];
  return pub('<div style="max-width:620px;margin:48px auto 0"><div class="card pad center" style="padding:40px 36px"><div class="ic" style="margin:0 auto;width:72px;height:72px"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><div style="margin-top:16px"><span class="tag wait">' + t('spending.tag') + '</span></div><h1 style="font-size:30px;margin-top:14px">' + t('spending.title') + '</h1><div class="muted" style="margin-top:12px">' + t('spending.sub') + '</div>' +
    '<div style="text-align:start;margin-top:24px">' + steps.map(function(x, i){ return '<div style="display:flex;gap:14px;align-items:flex-start;margin-top:14px"><div class="num" style="' + (i > 1 ? 'background:#fff;color:var(--bur)' : '') + '">' + (x[1] ? '✓' : i + 1) + '</div><div><div style="font-weight:600">' + t('spending.st' + x[0]) + '</div><div class="muted" style="font-size:14px">' + t('spending.sd' + x[0]) + '</div></div></div>'; }).join('') + '</div>' +
    '<div class="note" style="margin-top:22px;text-align:start">' + t('spending.notify', { email: '<b><bdi>' + esc(em || t('spending.yourEmail')) + '</bdi></b>' }) + '</div>' +
    '<a class="btn w" href="#/" style="margin-top:22px">' + t('spending.home') + '</a><button type="button" class="btn o w" style="margin-top:12px" data-toast="' + esc(t('toast.support')) + '">' + t('common.support') + '</button><div class="muted" style="font-size:13px;margin-top:16px">' + t('spending.tip') + ' <a class="l" href="#/admin">' + t('admin.loginTitle') + '</a></div></div></div>');
};
V.slogin = function(){
  return auth(t('slogin.title'), t('slogin.sub'), '<form id="slf" novalidate>' + fld('email', t('form.email'), 'email', 'store@example.com') + fld('password', t('form.password'), 'password', t('form.passwordPh')) + '<div class="errt" id="ferr" hidden></div><button class="btn w" style="margin-top:22px">' + t('common.login') + '</button></form><div class="muted center" style="font-size:14px;margin-top:16px">' + t('slogin.new') + ' <a class="l" href="#/store-register">' + t('common.registerStore') + '</a></div><div class="note" style="margin-top:20px;font-size:13px">' + t('slogin.demo') + ' <bdi>store@abayamatch.com · store1234</bdi></div>');
};
V.plans = function(){
  function card(key, best){ return '<div class="card" style="padding:30px;' + (best ? 'border:2px solid var(--bur)' : '') + '">' + (best ? '<span class="pill">' + t('plans.best') + '</span>' : '') + '<h2 style="font-size:26px;margin-top:' + (best ? 12 : 0) + 'px">' + t('plan.' + key) + '</h2><div style="font:var(--hw) 30px var(--serif);color:var(--bur);margin-top:10px">' + sar(t('plans.yourPrice')) + '</div><div class="muted">' + t('plans.per' + key) + '</div><ul style="padding-inline-start:18px;margin:18px 0 0;line-height:1.9">' + ['1', '2', '3', '4', '5'].map(function(i){ return '<li>' + t('plans.f' + i) + '</li>'; }).join('') + '</ul><a class="btn w" href="#/store-register" style="margin-top:22px">' + t('plans.choose' + key) + '</a></div>'; }
  return pub('<div class="center" style="max-width:680px;margin:48px auto 0"><h1 class="big" style="font-size:40px">' + t('plans.title') + '</h1><div class="muted" style="margin-top:10px">' + t('plans.sub') + '</div></div><div class="g2" style="max-width:860px;margin:32px auto 0">' + card('Monthly', false) + card('Yearly', true) + '</div>');
};

/* ---------- dashboard shell ---------- */
function shell(kind, active, body){
  var items = kind === 'store'
    ? [['#/dashboard', 'overview'], ['#/dashboard/abayas', 'abayas'], ['#/dashboard/add', 'add'], ['#/dashboard/orders', 'orders'], ['#/dashboard/profile', 'profile'], ['#/dashboard/subscription', 'subscription'], ['#/dashboard/account', 'account']]
    : [['#/admin/overview', 'overview'], ['#/admin/stores', 'stores'], ['#/admin/abayas', 'abayas'], ['#/admin/customers', 'customers'], ['#/admin/subscriptions', 'subscriptions'], ['#/admin/reports', 'reports']];
  var ns = kind === 'store' ? 'dash.menu.' : 'admin.menu.';
  var who = kind === 'store' ? esc(N.sn(window.AM_store(S().store))) : t('admin.who');
  return '<div class="wrap"><header class="hd"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap" data-flip="logo"><a class="logo" href="' + (kind === 'store' ? '#/' : '#/admin/overview') + '" lang="en" dir="ltr">abayaMatch</a><span class="pill">' + (kind === 'store' ? t('dash.pill') : t('admin.pill')) + '</span></div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:flex-end" data-flip="tools">' + L.switcher() + '<span class="muted hide-m" style="font-size:14px">' + who + '</span><button type="button" class="btn o sm" data-act="' + kind + 'out">' + t('common.logout') + '</button></div></header>' +
    '<div class="dash"><nav class="side" aria-label="' + (kind === 'store' ? t('dash.menuLabel') : t('admin.menuLabel')) + '" data-flip="side">' + (kind === 'store' ? storeCard() : '') + items.map(function(x){ return '<a href="' + x[0] + '"' + (x[1] === active ? ' class="on" aria-current="page"' : '') + '>' + t(ns + x[1]) + '</a>'; }).join('') + '</nav><main class="main">' + body + '</main></div>' + U.footer() + '</div>';
}
function storeCard(){ var st = window.AM_store(S().store); return '<div class="hide-t" style="display:flex;align-items:center;gap:12px;padding:6px 4px 14px;margin-bottom:6px;border-bottom:1px solid var(--line)"><div class="av" style="overflow:hidden">' + (st.logo ? '<img src="' + st.logo + '" alt="" style="width:100%;height:100%;object-fit:cover">' : esc(N.sn(st)[0])) + '</div><div><div class="serif" style="font-weight:700">' + esc(N.sn(st)) + '</div><div class="muted" style="font-size:13px">' + t('dash.owner') + '</div></div></div>'; }
function stat(l, v, sub){ return '<div class="card stat"><div class="muted" style="font-size:14px">' + l + '</div><div class="v">' + v + '</div>' + (sub ? '<div class="muted" style="font-size:13px">' + sub + '</div>' : '') + '</div>'; }
/* heads are translation keys under th.*; the "action" column has no label on phones */
function tbl(heads, rows, cls){ return '<div class="card tw ' + (cls || 'mcards') + '" style="margin-top:16px"><table><thead><tr>' + heads.map(function(h){ return '<th' + (h === 'action' ? ' style="text-align:end"' : '') + '>' + t('th.' + h) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function(r){ return '<tr>' + r.map(function(c, i){ return '<td data-l="' + (i && heads[i] !== 'action' ? esc(t('th.' + heads[i])) : '') + '"' + (!i ? ' data-first' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
function thumb(p){ return '<div style="display:flex;align-items:center;gap:12px"><div class="pimg" style="width:44px;flex:none;border-radius:8px"><img src="' + esc(window.AM_img(p)) + '" alt=""></div><div><b style="font-weight:600">' + esc(N.pn(p)) + '</b>' + (p.brand ? '<div class="pbrand">' + esc(N.brand(p.brand)) + '</div>' : '') + '</div></div>'; }
function ordersFor(sid){
  var out = [];
  S().orders.forEach(function(o){ var lines = (o.totals.by || {})[sid]; if (lines) out.push({ o: o, lines: lines, total: lines.reduce(function(a, l){ return a + l.p.price * l.c.qty; }, 0) }); });
  return out;
}
function needStore(){ if (!S().store) { go('#/store-login'); return false; } return true; }
function needAdmin(){ if (!S().admin) { go('#/admin'); return false; } return true; }
function back(href, key){ return '<a class="l backl" href="' + href + '">' + I.back + t(key) + '</a>'; }

/* ---------- store dashboard ---------- */
V.dash = function(q, arg){
  if (!needStore()) return '';
  var sid = S().store, st = window.AM_store(sid), mine = window.AM_all().filter(function(p){ return p.store === sid; });
  var tab = arg || '';
  if (tab === 'abayas') {
    var fq = (DF.q || '').trim().toLowerCase(), list = mine.filter(function(p){ var stt = p.hidden ? 'Hidden' : (p.stock || 'In stock'); return (!fq || (p.name + ' ' + N.pn(p)).toLowerCase().indexOf(fq) >= 0) && (DF.status === 'All' || stt === DF.status); });
    return shell('store', 'abayas', '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h1 style="font-size:32px">' + t('dash.menu.abayas') + '</h1><a class="btn" href="#/dashboard/add">' + t('dash.addBtn') + '</a></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><label style="flex:1 1 240px;max-width:360px"><span class="sr">' + t('dash.searchPh') + '</span><input class="in" type="search" placeholder="' + t('dash.searchPh') + '" data-dq value="' + esc(DF.q || '') + '"></label><label><span class="sr">' + t('th.status') + '</span><select class="in" data-dstatus style="width:auto">' + ['All', 'In stock', 'Low stock', 'Out of stock', 'Hidden'].map(function(o){ return '<option value="' + o + '"' + (DF.status === o ? ' selected' : '') + '>' + (o === 'All' ? t('dash.allStatus') : t('status.' + o)) + '</option>'; }).join('') + '</select></label></div>' +
      (list.length ? tbl(['abaya', 'colors', 'sizes', 'price', 'status', 'action'], list.map(function(p){ return [thumb(p), '<span title="' + esc(p.colors.map(N.cname).join(' · ')) + '">' + p.colors.map(sw).join(' ') + '</span>',
        '<div style="display:flex;gap:4px;flex-wrap:wrap;font-size:12px">' + U.SIZES.map(function(z){ var av = p.sizes.indexOf(z) >= 0; return '<span style="padding:2px 6px;border-radius:999px;' + (av ? 'border:1px solid var(--bur);color:var(--bur)' : 'background:#EEE8E2;color:#7A6F69;text-decoration:line-through') + '">' + z + '</span>'; }).join('') + '</div>',
        sar(p.price), tag(p.hidden ? 'Hidden' : (p.stock || 'In stock')),
        '<div class="acts"><a class="btn o sm" href="#/product/' + p.id + '">' + t('common.view') + '</a><a class="btn o sm" href="#/dashboard/edit/' + p.id + '">' + t('common.edit') + '</a><button type="button" class="btn sm" data-hide="' + p.id + '">' + (p.hidden ? t('common.show') : t('common.hide')) + '</button></div>']; })) : '<div class="card center" style="padding:40px;margin-top:16px">' + t('dash.none') + ' <a class="l" href="#/dashboard/add">' + t('dash.addTitle') + '</a></div>'));
  }
  if (tab === 'account') {
    var cur = L.lang();
    return shell('store', 'account', '<h1 style="font-size:32px">' + t('dash.menu.account') + '</h1><form class="card pad" id="saf" style="padding:28px 32px;margin-top:20px;max-width:720px" novalidate>' + fld('owner', t('dash.ownerName'), 'text', '', N.owner(st)) + fld('lemail', t('dash.loginEmail'), 'email', '', st.email || STORE_LOGIN.email) + fld('npw', t('form.newPassword'), 'password', t('dash.keepPw'), '', true) +
      '<div class="f"><label for="lang">' + t('lang.label') + '</label><select class="in" id="lang" name="lang" data-langsel><option value="ar"' + (cur === 'ar' ? ' selected' : '') + ' lang="ar">العربية</option><option value="en"' + (cur === 'en' ? ' selected' : '') + ' lang="en">English</option></select></div><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:22px"><button type="button" class="btn o" data-toast="' + esc(t('toast.support')) + '">' + t('common.support') + '</button><button class="btn">' + t('common.saveChanges') + '</button></div></form>');
  }
  if (tab === 'add' || /^edit\//.test(tab)) return shell('store', tab === 'add' ? 'add' : 'abayas', form(tab === 'add' ? null : window.AM_all().filter(function(p){ return p.id === tab.slice(5); })[0]));
  if (tab === 'orders') {
    var os = ordersFor(sid);
    return shell('store', 'orders', '<h1 style="font-size:32px">' + t('dash.menu.orders') + '</h1><div class="muted" style="margin-top:6px">' + t('dash.ordersSub') + '</div>' +
      (os.length ? tbl(['order', 'customer', 'items', 'total', 'status'], os.map(function(x){ return ['<b style="font-weight:600" dir="ltr">' + x.o.no + '</b>', esc(x.o.name), x.lines.map(function(l){ return esc(N.pn(l.p)) + ' · ' + N.cname(l.c.color) + ' · ' + l.c.size + ' × ' + l.c.qty; }).join('<br>'), sar(x.total), tag('Paid')]; })) : '<div class="card center" style="padding:40px;margin-top:16px"><div class="muted">' + t('dash.noOrders') + '</div></div>'));
  }
  if (tab === 'profile') {
    return shell('store', 'profile', '<h1 style="font-size:32px">' + t('dash.menu.profile') + '</h1><form class="card pad" id="spf" style="padding:28px 32px;margin-top:20px;max-width:720px" novalidate>' + fld('sname', t('sreg.storeName'), 'text', '', N.sn(st)) + fld('city', t('form.city'), 'text', '', N.city(st.city)) + '<div class="f"><label for="ship">' + t('dash.shipFee', { cur: L.sym() }) + '</label><input class="in" id="ship" name="ship" type="number" value="' + esc(st.shipping) + '" required></div><div class="f"><label for="about">' + t('dash.about') + '</label><textarea class="in" id="about" name="about">' + esc(aboutOf(st)) + '</textarea></div><div style="display:flex;justify-content:flex-end;margin-top:20px"><button class="btn">' + t('common.saveChanges') + '</button></div></form>');
  }
  if (tab === 'subscription') {
    return shell('store', 'subscription', '<h1 style="font-size:32px">' + t('dash.menu.subscription') + '</h1><div class="card pad" style="padding:28px 32px;margin-top:20px;max-width:720px"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><div class="muted">' + t('dash.currentPlan') + '</div><div style="font:var(--hw) 26px var(--serif);margin-top:4px">' + esc(plan(st.plan)) + ' · ' + sar(t('plans.yourPrice')) + '</div></div>' + tag('Active') + '</div><div class="muted" style="margin-top:14px">' + t('dash.renews') + '</div><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px"><a class="btn o" href="#/plans">' + t('dash.changePlan') + '</a></div></div>');
  }
  var os2 = ordersFor(sid), rev = os2.reduce(function(a, x){ return a + x.total; }, 0);
  var act = mine.filter(function(p){ return !p.hidden && p.stock !== 'Out of stock'; }).length, hid = mine.filter(function(p){ return p.hidden; }).length, oos = mine.filter(function(p){ return p.stock === 'Out of stock'; }).length;
  return shell('store', 'overview', '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><h1 style="font-size:32px">' + t('dash.welcome', { name: esc(N.sn(st)) }) + '</h1><div class="muted" style="margin-top:6px">' + t('dash.today') + '</div></div><a class="btn" href="#/dashboard/add">' + t('dash.addBtn') + '</a></div>' +
    '<div class="g4" style="margin-top:20px">' + stat(t('dash.total'), mine.length, t('dash.totalSub')) + stat(t('dash.active'), act, t('dash.activeSub')) + stat(t('dash.hidden'), hid, t('dash.hiddenSub')) + stat(t('status.Out of stock'), oos, t('dash.oosSub')) + '</div>' +
    '<div class="g2" style="margin-top:16px">' + stat(t('dash.menu.orders'), os2.length, t('dash.ordersStatSub')) + stat(t('dash.sales'), sar(rev), t('dash.salesSub')) + '</div>' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:28px"><h2 style="font-size:20px">' + t('dash.latest') + '</h2><a class="l" href="#/dashboard/abayas">' + t('common.viewAll') + '</a></div>' + tbl(['abaya', 'price', 'status', 'action'], mine.slice(-4).reverse().map(function(p){ return [thumb(p), sar(p.price), tag(p.hidden ? 'Hidden' : (p.stock || 'In stock')), '<div class="acts"><a class="btn o sm" href="#/dashboard/edit/' + p.id + '">' + t('common.edit') + '</a></div>']; })));
};
function aboutOf(st){ var o = (window.AM_DATA.stores.filter(function(s){ return s.id === st.id; })[0]) || {}; return st.about === o.about && L.has('stores.' + st.id + '.about') ? t('stores.' + st.id + '.about') : st.about; }
var DRAFT = null, DF = { q: '', status: 'All' };
function form(p){
  if (!DRAFT || DRAFT.forId !== (p ? p.id : 'new')) DRAFT = p ? { forId: p.id, image: p.image || '', colors: p.colors.slice(), sizes: p.sizes.slice() } : { forId: 'new', image: '', colors: [], sizes: [] };
  var prevSrc = DRAFT.image || (p ? window.AM_img(p) : '');
  return back('#/dashboard/abayas', 'dash.backAbayas') + '<h1 style="font-size:32px;margin-top:12px">' + (p ? t('dash.editTitle') : t('dash.addTitle')) + '</h1><div class="muted" style="margin-top:6px">' + t('dash.publishNote') + '</div>' +
    '<form id="paf" class="card pad" style="padding:28px 32px;margin-top:20px" novalidate><div class="g2" style="gap:28px;align-items:start"><div>' +
    '<div style="font-size:14px;font-weight:600;margin-bottom:6px">' + t('dash.photo') + '</div><div class="drop" data-act="ppick" role="button" tabindex="0" style="padding:16px">' + (prevSrc ? '<div class="pimg" style="width:180px;margin:0 auto"><img src="' + esc(prevSrc) + '" alt="' + esc(t('alt.product', { name: p ? N.pn(p) : '' })) + '"></div><div class="muted" style="font-size:13px">' + (DRAFT.image ? t('dash.photoReady') : t('dash.noPhoto')) + '</div><span class="btn o sm">' + (DRAFT.image || (p && p.image) ? t('dash.replace') : t('dash.uploadPhoto')) + '</span>' : '<div class="ic">' + I.cam + '</div><div style="font-weight:600">' + t('upload.title') + '</div><div class="muted" style="font-size:13px">' + t('dash.photoHint') + '</div><span class="btn o sm">' + t('upload.choose') + '</span>') + '</div><input type="file" accept="image/*" id="pfile" class="sr">' +
    '</div><div>' + fld('pname', t('dash.pname'), 'text', t('dash.pnamePh'), p ? N.pn(p) : '') + fld('brand', t('dash.brand'), 'text', t('dash.brandPh'), p ? p.brand : '', true) + '<div class="f"><label for="price">' + t('dash.price', { cur: L.sym() }) + '</label><input class="in" id="price" name="price" type="number" placeholder="300" value="' + esc(p ? p.price : '') + '" required></div>' +
    '<div class="f"><label for="cat">' + t('filters.category') + '</label><select class="in" id="cat" name="cat">' + U.CATS.map(function(c){ return '<option value="' + c + '"' + (p && p.category === c ? ' selected' : '') + '>' + N.catn(c) + '</option>'; }).join('') + '</select></div>' + '<div class="f"><label for="stock">' + t('dash.stock') + '</label><select class="in" id="stock" name="stock">' + ['In stock', 'Low stock', 'Out of stock'].map(function(c){ return '<option value="' + c + '"' + (p && p.stock === c ? ' selected' : '') + '>' + t('status.' + c) + '</option>'; }).join('') + '</select></div></div></div>' +
    '<div class="f"><label>' + t('th.colors') + '</label><div class="cols" style="gap:10px 6px">' + U.CNAMES.map(function(c){ var on = DRAFT.colors.indexOf(c) >= 0; return '<button type="button" class="col' + (on ? ' on' : '') + '" data-dcol="' + c + '" aria-pressed="' + on + '" style="min-width:52px;font-size:12px"><i style="width:34px;height:34px;background:' + U.COLORS[c] + (c === 'White' ? ';border:1px solid #D9D0C8' : '') + '"></i>' + N.cname(c) + '</button>'; }).join('') + '</div></div>' +
    '<div class="f"><label>' + t('dash.sizes') + '</label><div class="szs">' + U.SIZES.map(function(z){ return '<button type="button" class="sz' + (DRAFT.sizes.indexOf(z) >= 0 ? ' on' : '') + '" data-dsz="' + z + '">' + z + '</button>'; }).join('') + '</div></div>' +
    '<div class="f"><label for="desc">' + t('product.description') + '</label><textarea class="in" id="desc" name="desc" placeholder="' + t('dash.descPh') + '">' + esc(p ? pdescOf(p) : '') + '</textarea></div><div class="errt" id="ferr" hidden></div>' +
    '<div style="display:flex;gap:12px;justify-content:flex-end;flex-wrap:wrap;margin-top:22px"><button type="submit" class="btn o" name="draft" value="1">' + t('dash.draft') + '</button><button type="submit" class="btn">' + (p ? t('dash.savePublish') : t('dash.publish')) + '</button></div></form>';
}
function pdescOf(p){ var o = (window.AM_DATA.products.filter(function(x){ return x.id === p.id; })[0]) || {}; return p.description === o.description && L.has('products.' + p.id + '.description') ? t('products.' + p.id + '.description') : p.description; }
function keepForm(){ var f = document.getElementById('paf'); if (!f) return null; return { pname: f.pname.value, brand: f.brand.value, price: f.price.value, cat: f.cat.value, stock: f.stock.value, desc: f.desc.value }; }
function putForm(v){ var f = document.getElementById('paf'); if (!f || !v) return; f.pname.value = v.pname; f.brand.value = v.brand; f.price.value = v.price; f.cat.value = v.cat; f.stock.value = v.stock; f.desc.value = v.desc; }
function photo(file){
  if (!file || !/^image\//.test(file.type)) { toast(t('err.photoType')); return; }
  var r = new FileReader();
  r.onload = function(){ var im = new Image(); im.onload = function(){
    var w = Math.min(600, im.width), h = Math.round(w * im.height / im.width), c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h); DRAFT.image = c.toDataURL('image/jpeg', 0.78);
    var ft = window.AM_features(x, w, h); var v = keepForm();
    if (DRAFT.colors.indexOf(ft.color) < 0) DRAFT.colors.unshift(ft.color);
    rr(); putForm(v); toast(t('toast.photoAdded', { c: N.cname(ft.color) }));
  }; im.src = r.result; };
  r.readAsDataURL(file);
}

/* ---------- admin ---------- */
V.alogin = function(){
  if (S().admin) { go('#/admin/overview'); return ''; }
  return '<div class="wrap"><header class="hd"><div style="display:flex;align-items:center;gap:12px" data-flip="logo"><span class="logo" lang="en" dir="ltr">abayaMatch</span><span class="pill">' + t('admin.pill') + '</span></div><div data-flip="tools">' + L.switcher() + '</div></header><div class="auth"><div class="card"><h1 style="font-size:30px;text-align:center">' + t('admin.loginTitle') + '</h1><div class="muted center" style="margin-top:10px">' + t('admin.loginSub') + '</div><form id="alf" novalidate>' + fld('email', t('form.email'), 'email', 'admin@example.com') + fld('password', t('form.password'), 'password', t('form.passwordPh')) + '<div class="errt" id="ferr" hidden></div><button class="btn w" style="margin-top:24px">' + t('common.login') + '</button></form><div class="note" style="margin-top:24px">' + t('admin.only') + '</div><div class="note" style="margin-top:12px;font-size:13px">' + t('admin.demo') + ' <bdi>admin@abayamatch.com · admin1234</bdi></div></div></div>' + U.footer() + '</div>';
};
V.adm = function(q, arg){
  if (!needAdmin()) return '';
  var all = window.AM_stores(), prods = window.AM_all(), tab = arg || 'overview';
  var pend = all.filter(function(s){ return s.status === 'Pending'; });
  function storeActs(s){ return s.status === 'Pending' ? '<div class="acts"><button type="button" class="btn sm" data-sst="' + s.id + ':Active">' + t('admin.approve') + '</button><button type="button" class="btn o sm" data-sst="' + s.id + ':Rejected">' + t('admin.reject') + '</button></div>'
    : '<div class="acts"><a class="btn o sm" href="#/admin/store/' + s.id + '">' + t('common.view') + '</a>' + (s.status === 'Active' ? '<button type="button" class="btn o sm" data-sst="' + s.id + ':Suspended">' + t('admin.suspend') + '</button>' : '<button type="button" class="btn sm" data-sst="' + s.id + ':Active">' + t('admin.reactivate') + '</button>') + '</div>'; }
  function count(sid){ return prods.filter(function(p){ return p.store === sid; }).length; }
  if (tab === 'stores') {
    var f = AF.stores, list = all.filter(function(s){ return f === 'All' || s.status === f; });
    return shell('admin', 'stores', '<h1 style="font-size:32px">' + t('admin.menu.stores') + '</h1><div class="muted" style="margin-top:6px">' + t('admin.storesSub') + '</div><div class="tabs" style="margin-top:18px">' + ['All', 'Pending', 'Active', 'Suspended', 'Rejected'].map(function(s2){ var n = s2 === 'All' ? all.length : all.filter(function(s){ return s.status === s2; }).length; return '<button type="button" class="tb' + (f === s2 ? ' on' : '') + '" data-af="stores:' + s2 + '">' + (s2 === 'All' ? t('common.all') : s2 === 'Pending' ? t('admin.waiting') : t('status.' + s2)) + ' (' + n + ')</button>'; }).join('') + '</div>' +
      tbl(['store', 'owner', 'city', 'plan', 'status', 'abayas', 'action'], list.map(function(s){ return ['<b style="font-weight:600">' + esc(N.sn(s)) + '</b>', esc(N.owner(s)), esc(N.city(s.city)), esc(plan(s.plan)), tag(s.status), count(s.id), storeActs(s)]; })));
  }
  if (/^store\//.test(tab)) {
    var s = window.AM_store(tab.slice(6)); if (!s) { go('#/admin/stores'); return ''; }
    var info = [['owner', N.owner(s)], ['email', s.email || t('admin.ph.email'), true], ['phone', s.phone || t('admin.ph.phone'), true], ['city', N.city(s.city)], ['site', s.site || '—', true], ['cr', s.cr || t('admin.ph.cr')], ['joined', L.date(s.joined)], ['plan', plan(s.plan)]];
    return shell('admin', 'stores', back('#/admin/stores', 'admin.backStores') + '<div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:16px"><div style="display:flex;align-items:center;gap:14px"><div class="av" style="width:56px;height:56px;font-size:24px">' + esc(N.sn(s)[0]) + '</div><div><h1 style="font-size:30px">' + esc(N.sn(s)) + '</h1><div style="margin-top:6px">' + tag(s.status) + '</div></div></div>' + storeActs(s) + '</div>' +
      '<div class="card pad" style="padding:24px 26px;margin-top:24px"><h2 style="font-size:20px">' + t('admin.storeInfo') + '</h2><div class="g2" style="gap:18px 32px;margin-top:18px">' + info.map(function(x){ return '<div><div class="muted" style="font-size:13px">' + t('th.' + x[0]) + '</div><div style="font-weight:500;margin-top:3px">' + (x[2] ? '<bdi>' + esc(x[1]) + '</bdi>' : esc(x[1])) + '</div></div>'; }).join('') + '</div></div>' +
      '<h2 style="font-size:20px;margin-top:28px">' + t('admin.storeAbayas') + '</h2>' + tbl(['abaya', 'price', 'status'], prods.filter(function(p){ return p.store === s.id; }).map(function(p){ return [thumb(p), sar(p.price), tag(p.hidden ? 'Hidden' : 'Active')]; })));
  }
  if (tab === 'abayas') {
    return shell('admin', 'abayas', '<h1 style="font-size:32px">' + t('admin.menu.abayas') + '</h1><div class="muted" style="margin-top:6px">' + t('admin.abayasSub') + '</div>' +
      tbl(['abaya', 'store', 'category', 'price', 'status', 'action'], prods.map(function(p){ var st = window.AM_store(p.store); return [thumb(p), esc(st ? N.sn(st) : ''), esc(window.AM_pcats(p).map(N.catn).join(' · ')), sar(p.price), tag(p.hidden ? 'Hidden' : 'Active'), '<div class="acts"><a class="btn o sm" href="#/product/' + p.id + '">' + t('common.view') + '</a><button type="button" class="btn sm" data-hide="' + p.id + '">' + (p.hidden ? t('common.show') : t('common.hide')) + '</button></div>']; })));
  }
  if (tab === 'customers') {
    var cs = S().users.concat([{ name: 'Lama Al-Zahrani', email: 'lama@example.com', joined: '10 Nov 2026' }, { name: 'Hessa Al-Mutairi', email: 'hessa@example.com', joined: '2 Nov 2026' }, { name: 'Dana Al-Subaie', email: 'dana@example.com', joined: '21 Oct 2026' }]);
    return shell('admin', 'customers', '<h1 style="font-size:32px">' + t('admin.menu.customers') + '</h1><div class="muted" style="margin-top:6px">' + t('admin.customersSub') + '</div>' +
      tbl(['customer', 'email', 'joined', 'orders', 'status', 'action'], cs.map(function(c){ var sus = !!(S().suspended || {})[c.email]; return ['<b style="font-weight:600">' + esc(N.person(c.name)) + '</b>', '<bdi>' + esc(c.email) + '</bdi>', esc(L.date(c.joined || today())), S().orders.filter(function(o){ return o.email === c.email; }).length, tag(sus ? 'Suspended' : 'Active'), '<div class="acts"><button type="button" class="btn o sm" data-sus="' + esc(c.email) + '">' + (sus ? t('admin.reactivate') : t('admin.suspend')) + '</button></div>']; })));
  }
  if (tab === 'subscriptions') {
    var act = all.filter(function(s){ return s.status === 'Active'; });
    return shell('admin', 'subscriptions', '<h1 style="font-size:32px">' + t('admin.subsTitle') + '</h1><div class="g4" style="margin-top:20px">' + stat(t('admin.activeSubs'), act.length) + stat(t('admin.monthly'), act.filter(function(s){ return s.plan === 'Monthly'; }).length) + stat(t('admin.yearly'), act.filter(function(s){ return s.plan === 'Yearly'; }).length) + stat(t('admin.waiting'), pend.length) + '</div>' +
      '<h2 style="font-size:20px;margin-top:28px">' + t('admin.storeSubs') + '</h2>' + tbl(['store', 'plan', 'status', 'amount'], all.filter(function(s){ return s.status !== 'Rejected'; }).map(function(s){ return ['<b style="font-weight:600">' + esc(N.sn(s)) + '</b>', esc(plan(s.plan)), tag(s.status), sar(t('plans.yourPrice'))]; })) +
      '<div class="note" style="margin-top:16px">' + t('admin.subsNote') + '</div>');
  }
  if (tab === 'reports') {
    var orders = S().orders, sales = orders.reduce(function(a, o){ return a + o.totals.total; }, 0), colorCount = {};
    S().recent.forEach(function(r){ colorCount[r.color] = (colorCount[r.color] || 0) + 1; });
    var cols = Object.keys(colorCount).sort(function(a, b){ return colorCount[b] - colorCount[a]; }), tot = S().recent.length || 1;
    return shell('admin', 'reports', '<h1 style="font-size:32px">' + t('admin.menu.reports') + '</h1><div class="muted" style="margin-top:6px">' + t('admin.reportsSub') + '</div><div class="g4" style="margin-top:20px">' + stat(t('admin.searches'), S().recent.length) + stat(t('dash.menu.orders'), orders.length) + stat(t('dash.sales'), sar(sales)) + stat(t('admin.listed'), prods.filter(function(p){ return !p.hidden; }).length) + '</div>' +
      '<div class="card pad" style="padding:24px 26px;margin-top:24px"><h2 style="font-size:20px">' + t('admin.topColors') + '</h2>' + (cols.length ? cols.map(function(c){ var pct = Math.round(colorCount[c] / tot * 100); return '<div style="display:flex;align-items:center;gap:12px;margin-top:14px">' + sw(c) + '<div style="width:90px">' + N.cname(c) + '</div><div style="flex:1;height:10px;background:#EFE6DC;border-radius:999px;overflow:hidden"><div style="width:' + pct + '%;height:100%;background:var(--bur)"></div></div><b style="width:44px;text-align:end">' + pct + '%</b></div>'; }).join('') : '<div class="muted" style="margin-top:10px">' + t('admin.noSearches') + '</div>') + '</div>');
  }
  var latest = prods.slice(-4).reverse();
  return shell('admin', 'overview', '<h1 style="font-size:32px">' + t('admin.menu.overview') + '</h1><div class="g4" style="margin-top:20px">' + stat(t('admin.registered'), all.length) + stat(t('admin.waiting'), pend.length) + stat(t('admin.listed'), prods.length) + stat(t('admin.menu.customers'), S().users.length + 3) + '</div>' +
    '<h2 style="font-size:20px;margin-top:28px">' + t('admin.pendingTitle') + '</h2>' + (pend.length ? tbl(['store', 'city', 'submitted', 'action'], pend.map(function(s){ return ['<b style="font-weight:600">' + esc(N.sn(s)) + '</b>', esc(N.city(s.city)), esc(L.date(s.joined)), storeActs(s)]; })) : '<div class="card center muted" style="padding:28px;margin-top:16px">' + t('admin.noPending') + '</div>') +
    '<h2 style="font-size:20px;margin-top:28px">' + t('dash.latest') + '</h2>' + tbl(['abaya', 'store', 'price', 'status'], latest.map(function(p){ var st = window.AM_store(p.store); return [thumb(p), esc(st ? N.sn(st) : ''), sar(p.price), tag(p.hidden ? 'Hidden' : 'Active')]; })));
};
var AF = { stores: 'All' };

/* ---------- routes ---------- */
R['store-register'] = 'sreg'; R['store-pending'] = 'spending'; R['store-login'] = 'slogin'; R['plans'] = 'plans'; R['dashboard'] = 'dash'; R['admin'] = 'adm';
var baseAdm = V.adm; V.adm = function(q, arg){ return arg ? baseAdm(q, arg) : V.alogin(); };

/* ---------- events ---------- */
window.AM_extra = function(a, el, e){
  if (a === 'storeout') { S().store = null; save(); toast(t('toast.loggedOut')); go('#/store-login'); return true; }
  if (a === 'adminout') { S().admin = false; save(); toast(t('toast.loggedOut')); go('#/admin'); return true; }
  if (a === 'lpick') { e.preventDefault(); document.getElementById('lfile').click(); return true; }
  if (a === 'ppick') { e.preventDefault(); document.getElementById('pfile').click(); return true; }
  return false;
};
document.addEventListener('click', function(e){
  var el = e.target.closest('[data-hide],[data-sst],[data-af],[data-dcol],[data-dsz],[data-sus]'); if (!el) return;
  var d = el.dataset, st = S();
  if (d.hide) { st.hidden[d.hide] = !st.hidden[d.hide]; save(); toast(st.hidden[d.hide] ? t('toast.hidden') : t('toast.visible')); rr(); }
  else if (d.sst) { var p = d.sst.split(':'); st.storeStatus[p[0]] = p[1]; save(); toast(t('toast.store' + p[1])); rr(); }
  else if (d.af) { var a = d.af.split(':'); AF[a[0]] = a[1]; rr(); }
  else if (d.dcol) { var v = keepForm(), i = DRAFT.colors.indexOf(d.dcol); if (i >= 0) DRAFT.colors.splice(i, 1); else DRAFT.colors.push(d.dcol); rr(); putForm(v); }
  else if (d.dsz) { var v2 = keepForm(), z = +d.dsz, j = DRAFT.sizes.indexOf(z); if (j >= 0) DRAFT.sizes.splice(j, 1); else DRAFT.sizes.push(z); DRAFT.sizes.sort(); rr(); putForm(v2); }
  else if (d.sus) { st.suspended = st.suspended || {}; st.suspended[d.sus] = !st.suspended[d.sus]; save(); rr(); }
});
document.addEventListener('change', function(e){
  if (e.target.id === 'pfile') { photo(e.target.files[0]); e.target.value = ''; }
  if (e.target.id === 'lfile') { var fl = e.target.files[0]; if (!fl) return; var r = new FileReader(); r.onload = function(){ var im = new Image(); im.onload = function(){ var c = document.createElement('canvas'); c.width = c.height = 160; var x = c.getContext('2d'), m = Math.min(im.width, im.height); x.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 160, 160); LOGO = c.toDataURL('image/jpeg', 0.8); var pv = document.getElementById('logoPrev'); if (pv) pv.innerHTML = '<img src="' + LOGO + '" alt="" style="width:100%;height:100%;object-fit:cover">'; }; im.src = r.result; }; r.readAsDataURL(fl); }
  if (e.target.dataset && e.target.dataset.dstatus !== undefined) { DF.status = e.target.value; rr(); }
});
var dqT; document.addEventListener('input', function(e){ if (e.target.dataset && e.target.dataset.dq !== undefined) { DF.q = e.target.value; clearTimeout(dqT); dqT = setTimeout(function(){ rr(); var n = document.querySelector('[data-dq]'); if (n) { n.focus(); var v = n.value; n.value = ''; n.value = v; } }, 300); } });
/* a field shown translated and left unchanged keeps the stored original */
function kept(input, shown, original){ var v = input.value.trim(); return v === shown ? original : v; }
window.AM_submit = function(f, sub){
  var st = S();
  if (f.id === 'srf') {
    if (!window.AM_need(f, ['sname', 'owner', 'phone', 'email', 'password', 'password2'])) return;
    if (f.password.value.length < 8) return window.AM_ferr(t('err.min8'));
    if (f.password.value !== f.password2.value) return window.AM_ferr(t('err.mismatch'));
    if (!f.terms.checked) return window.AM_ferr(t('err.terms'));
    var id = 's' + Date.now().toString(36);
    st.newStores.push({ id: id, name: f.sname.value.trim(), owner: f.owner.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(), city: f.city.value, site: f.site.value.trim(), logo: LOGO, plan: 'Monthly', shipping: 25, status: 'Pending', joined: today(), about: t('sreg.newAbout'), password: f.password.value });
    st.lastReg = { email: f.email.value.trim() }; LOGO = '';
    save(); go('#/store-pending');
  } else if (f.id === 'slf') {
    if (!window.AM_need(f, ['email', 'password'])) return;
    var em = f.email.value.trim().toLowerCase(), pw = f.password.value, sid = null;
    if (em === STORE_LOGIN.email && pw === STORE_LOGIN.password) sid = STORE_LOGIN.store;
    else st.newStores.forEach(function(s){ if (s.email.toLowerCase() === em && s.password === pw) sid = s.id; });
    if (!sid) return window.AM_ferr(t('err.storeLogin'));
    var s = window.AM_store(sid);
    if (s.status === 'Pending') { go('#/store-pending'); return; }
    if (s.status !== 'Active') return window.AM_ferr(t('err.storeState', { state: t('status.' + s.status) }));
    st.store = sid; save(); toast(t('toast.welcome', { name: N.sn(s) })); go('#/dashboard');
  } else if (f.id === 'alf') {
    if (!window.AM_need(f, ['email', 'password'])) return;
    if (f.email.value.trim().toLowerCase() !== ADMIN_LOGIN.email || f.password.value !== ADMIN_LOGIN.password) return window.AM_ferr(t('err.login'));
    st.admin = true; save(); go('#/admin/overview');
  } else if (f.id === 'paf') {
    if (!window.AM_need(f, ['pname', 'price'])) return;
    if (!DRAFT.image) return window.AM_ferr(t('err.photoNeeded'));
    if (!DRAFT.colors.length) return window.AM_ferr(t('err.color'));
    if (!DRAFT.sizes.length) return window.AM_ferr(t('err.size'));
    var orig0 = window.AM_all().filter(function(p){ return p.id === DRAFT.forId; })[0];
    var data = { brand: f.brand.value.trim(), name: orig0 ? kept(f.pname, N.pn(orig0), orig0.name) : f.pname.value.trim(), price: Math.max(1, Math.round(+f.price.value)), category: f.cat.value, stock: f.stock.value, colors: DRAFT.colors.slice(), sizes: DRAFT.sizes.slice(), description: (orig0 ? kept(f.desc, pdescOf(orig0), orig0.description) : f.desc.value.trim()) || t('dash.defaultDesc', { store: N.sn(window.AM_store(st.store)) }), image: DRAFT.image || '' };
    var isDraft = !!(sub && sub.name === 'draft');
    if (DRAFT.forId === 'new') {
      var nid = 'n' + Date.now().toString(36); data.id = nid; data.store = st.store; st.added.push(data); if (isDraft) st.hidden[nid] = true;
      DRAFT = null; save(); toast(isDraft ? t('toast.draftNew') : t('toast.published')); go('#/dashboard/abayas');
    } else {
      var inAdded = st.added.filter(function(p){ return p.id === DRAFT.forId; })[0];
      if (orig0 && orig0.categories && orig0.categories.indexOf(data.category) >= 0) data.categories = orig0.categories.slice(); else data.categories = [data.category];
      if (inAdded) Object.assign(inAdded, data); else st.edits[DRAFT.forId] = data;
      st.hidden[DRAFT.forId] = isDraft;
      DRAFT = null; save(); toast(isDraft ? t('toast.draftEdit') : t('toast.savedPublished')); go('#/dashboard/abayas');
    }
  } else if (f.id === 'saf') {
    if (!window.AM_need(f, ['owner', 'lemail'])) return;
    var cur = window.AM_store(st.store), ownerV = kept(f.owner, N.owner(cur), cur.owner);
    var ns0 = st.newStores.filter(function(x){ return x.id === st.store; })[0];
    if (ns0) { ns0.owner = ownerV; ns0.email = f.lemail.value.trim(); if (f.npw.value) ns0.password = f.npw.value; } else { st.storeEdits = st.storeEdits || {}; st.storeEdits[st.store] = Object.assign(st.storeEdits[st.store] || {}, { owner: ownerV }); }
    save(); toast(t('toast.accountSaved')); rr();
  } else if (f.id === 'spf') {
    if (!window.AM_need(f, ['sname', 'city', 'ship'])) return;
    var cs = window.AM_store(st.store);
    var ns = st.newStores.filter(function(s){ return s.id === st.store; })[0];
    var upd = { name: kept(f.sname, N.sn(cs), cs.name), city: kept(f.city, N.city(cs.city), cs.city), shipping: Math.max(0, +f.ship.value), about: kept(f.about, aboutOf(cs), cs.about) };
    if (ns) Object.assign(ns, upd); else { st.storeEdits = st.storeEdits || {}; st.storeEdits[st.store] = Object.assign(st.storeEdits[st.store] || {}, upd); }
    save(); toast(t('toast.profileSaved')); rr();
  }
};
window.AM_render();
})();
