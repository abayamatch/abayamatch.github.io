/*
  abayaMatch languages (Arabic + English)
  =======================================
  All visible text lives in ar.json and en.json. This file loads them, formats
  prices (Saudi Riyal symbol) and dates, and switches language with a soft fade.
  The chosen language is remembered in this browser. Default: Arabic.
  Add ?lang=en or ?lang=ar to the address to open the site in a language.
*/
(function () {
'use strict';
var KEY = 'abayamatch-lang', LANGS = ['ar', 'en'];
var DICT = {}, lang = 'ar';
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/* Official Saudi Riyal symbol (Saudi Central Bank), drawn as SVG because most fonts do not include U+20C1 yet */
var RIYAL = '<path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/>';

/* ---------- choose the language ---------- */
function remember(l){ try { localStorage.setItem(KEY, l); } catch (e) {} }
(function pick(){
  var m = location.search.match(/[?&]lang=(ar|en)\b/), saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  lang = m ? m[1] : (LANGS.indexOf(saved) >= 0 ? saved : 'ar');
  if (m) {
    remember(lang);
    var rest = location.search.replace(/([?&])lang=(ar|en)&?/, '$1').replace(/[?&]$/, '');
    try { history.replaceState(null, '', location.pathname + rest + location.hash); } catch (e) {}
  }
})();

/* ---------- lookup ---------- */
function raw(l, key){ var o = DICT[l]; var parts = key.split('.'); for (var i = 0; i < parts.length && o != null; i++) o = o[parts[i]]; return o; }
function plural(o, n, l){
  var c = 'other';
  try { c = new Intl.PluralRules(l).select(n); } catch (e) { c = n === 1 ? 'one' : 'other'; }
  return o[c] != null ? o[c] : o.other;
}
function tl(l, key, v){
  var s = raw(l, key); if (s == null && l !== 'en') s = raw('en', key);
  if (s == null) return key;
  if (Array.isArray(s)) return s;
  if (typeof s === 'object') s = plural(s, v && v.n != null ? +v.n : 0, l);
  return v ? String(s).replace(/\{(\w+)\}/g, function(m, k){ return k in v ? v[k] : m; }) : s;
}
function t(key, v){ return tl(lang, key, v); }
function has(key){ return raw(lang, key) != null; }

/* ---------- numbers, prices, dates (Western digits in both languages) ---------- */
function num(n){ return isNaN(+n) || n === '' ? String(n) : Number(n).toLocaleString('en-US'); }
function sym(){ return '<svg class="rs" viewBox="0 0 1124.14 1256.39" role="img" aria-label="' + t('currency.name') + '" focusable="false">' + RIYAL + '</svg>'; }
function price(n){ var v = num(n); return '<span class="price">' + (lang === 'ar' ? v + '&nbsp;' + sym() : sym() + '&nbsp;' + v) + '</span>'; }
function toDate(v){
  if (!v) return null; if (v instanceof Date) return v;
  if (/^\d{4}-\d\d-\d\d/.test(v)) return new Date(v);
  var m = /^(\d{1,2}) ([A-Z][a-z]{2})(?: (\d{4}))?$/.exec(String(v).trim());
  if (m && MON.indexOf(m[2]) >= 0) return new Date(m[3] ? +m[3] : new Date().getFullYear(), MON.indexOf(m[2]), +m[1]);
  return null;
}
function date(v, noYear){
  var d = toDate(v); if (!d || isNaN(d.getTime())) return String(v == null ? '' : v);
  return d.getDate() + ' ' + t('months')[d.getMonth()] + (noYear ? '' : ' ' + d.getFullYear());
}

/* ---------- page language, direction, title, SEO ---------- */
function apply(){
  var h = document.documentElement;
  h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
  var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.description'));
  var base = location.origin + location.pathname;
  Array.prototype.forEach.call(document.querySelectorAll('link[rel="alternate"][hreflang]'), function(el){
    var hl = el.getAttribute('hreflang'); el.setAttribute('href', hl === 'x-default' ? base : base + '?lang=' + hl);
  });
}
function switcher(){
  function b(l, label){ var on = lang === l; return '<button type="button" data-lang="' + l + '" lang="' + l + '"' + (on ? ' class="on"' : '') + ' aria-pressed="' + on + '">' + label + '</button>'; }
  return '<div class="lsw" role="group" aria-label="' + t('lang.label') + '">' + b('en', 'EN') + '<span class="lsw-sep" aria-hidden="true"></span>' + b('ar', 'عربي') + '</div>';
}

/* ---------- switching: soft fade for content, header and menu glide to their new places ---------- */
var busy = false;
function calm(){ return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
function rects(root){ var o = {}; Array.prototype.forEach.call(root.querySelectorAll('[data-flip]'), function(el){ o[el.getAttribute('data-flip')] = el.getBoundingClientRect(); }); return o; }
function glide(root, before){
  Array.prototype.forEach.call(root.querySelectorAll('[data-flip]'), function(el){
    var a = before[el.getAttribute('data-flip')]; if (!a || !el.animate) return;
    var b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: .35 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'ease-in-out' });
  });
}
function setLang(l){
  if (LANGS.indexOf(l) < 0 || l === lang || busy) return;
  remember(l);
  var app = document.getElementById('app'), y = window.scrollY;
  function swap(){ lang = l; apply(); window.AM_render(); window.scrollTo(0, y); }
  if (calm()) { swap(); return; }
  busy = true;
  var before = rects(app);
  app.classList.add('i18n-out');
  setTimeout(function(){
    swap();
    glide(app, before);
    void app.offsetWidth;
    app.classList.remove('i18n-out');
    setTimeout(function(){ busy = false; }, 320);
  }, 160);
}
document.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('[data-lang]'); if (b) { e.preventDefault(); setLang(b.getAttribute('data-lang')); } });
document.addEventListener('change', function(e){ if (e.target.hasAttribute && e.target.hasAttribute('data-langsel')) setLang(e.target.value); });

/* ---------- load both languages and both font sets before the first render ---------- */
var V = '3'; /* keep in step with the ?v= numbers in index.html */
function load(l){ return fetch(l + '.json?v=' + V).then(function(r){ if (!r.ok) throw new Error(l + '.json ' + r.status); return r.json(); }).then(function(j){ DICT[l] = j; }); }
function fonts(){
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  var specs = [['400 16px Inter', 'Abaya'], ['600 16px Inter', 'Abaya'], ['700 16px "Playfair Display"', 'Abaya'], ['600 16px "Playfair Display"', 'Abaya'],
    ['400 16px Tajawal', 'عباية'], ['500 16px Tajawal', 'عباية'], ['700 16px Tajawal', 'عباية'], ['600 16px "El Messiri"', 'عباية']];
  var all = Promise.all(specs.map(function(s){ return document.fonts.load(s[0], s[1]).catch(function(){}); }));
  return Promise.race([all, new Promise(function(r){ setTimeout(r, 1800); })]);
}
var ready = Promise.all([load('en'), load('ar'), fonts()]).then(apply);
ready.catch(function(){
  var a = document.getElementById('app');
  if (a) a.innerHTML = '<p style="padding:40px;text-align:center;font-family:Arial,sans-serif">Please open abayaMatch through a web address (for example http://localhost:8000).<br>يرجى فتح الموقع عبر رابط ويب.</p>';
});

window.AM_i18n = { t: t, tl: tl, has: has, raw: raw, lang: function(){ return lang; }, num: num, sym: sym, price: price, date: date, switcher: switcher, setLang: setLang, ready: ready };
})();
