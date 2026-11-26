// Kullanım:  node _build/build.js   (technosoft-site klasöründen)
// Ürün/çözüm sayfalarını, iletisim.html'i ve index.html'in üretilen bölümlerini yeniden yazar.
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
const {BR,INSTALLS,PRODUCTS,SECTORS}=require('./data.js');
const V=Date.now().toString().slice(-8); // CSS/JS önbellek sürümü
const P=Object.fromEntries(PRODUCTS.map(p=>[p.slug,p]));
const S=Object.fromEntries(SECTORS.map(s=>[s.slug,s]));
const pUrl=s=>`urun-${s}.html`, sUrl=s=>`cozum-${s}.html`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

const ICON={
 draw:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 12h9"/>',
 cost:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 14h8M8 18h5"/>',
 opt:'<path d="M3 6h18M3 12h12M3 18h7"/><circle cx="18" cy="16" r="3"/>',
 cnc:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
 report:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 shield:'<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.6c2.6.2 4.4 2 5 5"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l7-7"/>',
 palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="16" cy="10" r="1.3"/>',
 glass:'<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="5"/><rect x="13" y="10" width="8" height="11"/><rect x="3" y="13" width="8" height="8"/>',
 blinds:'<rect x="4" y="3" width="16" height="4"/><path d="M5 9h14M5 12h14M5 15h14M5 18h14"/>',
 building:'<path d="M4 21V5l8-3v19M12 9l8 3v9M8 8h1M8 12h1M8 16h1M15 14h2M15 17h2M2 21h20"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 pin:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 tel:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'
};
const ic=(k,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]||ICON.draw}</svg>`;
const ARROW='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CHEV='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>';
const PLAY='<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>';
const IMGICO='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>';
const ph=(cls,label,sub)=>`<div class="ph ${cls}">${IMGICO}<b>${label||'Resim gelecek'}</b>${sub?`<small>${sub}</small>`:''}</div>`;
const DEMO='demo.html';
const PLAYSTORE='https://play.google.com/store/apps/details?id=com.technosoft.pencep';
const GPLAY='<svg width="24" height="24" viewBox="0 0 24 24"><path fill="#34A853" d="M3.6 2.2 13.8 12 3.6 21.8c-.4-.2-.6-.7-.6-1.2V3.4c0-.5.2-1 .6-1.2z"/><path fill="#FBBC04" d="m17.1 15.3-3.3-3.3 3.3-3.3 3.8 2.2c1.1.6 1.1 1.6 0 2.2z"/><path fill="#EA4335" d="M13.8 12 3.6 21.8c.3.2.8.2 1.3-.1l12.2-6.4z"/><path fill="#4285F4" d="M13.8 12 17.1 8.7 4.9 2.3c-.5-.3-1-.3-1.3-.1z"/></svg>';

// ---------------- ORTAK PARÇALAR ----------------
const megaProducts=()=>{
  const col=(g,title)=>`<div><h4>${title}</h4><ul>${PRODUCTS.filter(p=>p.group===g).map(p=>`<li><a href="${pUrl(p.slug)}"><b>${p.name}</b><span>${p.menu}</span></a></li>`).join('')}</ul></div>`;
  return `<div class="mega"><div class="wrap">${col('Çizim','Çizim yazılımları')}${col('Üretim','Üretim yazılımları')}<div>${'<h4>Mobil</h4><ul>'+PRODUCTS.filter(p=>p.group==='Mobil').map(p=>`<li><a href="${pUrl(p.slug)}"><b>${p.name}</b><span>${p.menu}</span></a></li>`).join('')+'</ul>'}<h4 style="margin-top:22px">Hizmetler</h4><ul><li><a href="${DEMO}"><b>Kurulum ve eğitim</b><span>Uzman ekipten birebir</span></a></li><li><a href="${pUrl('pdwin')}#not"><b>Pd Ekstra → PdWin geçişi</b><span>Yükseltme seçenekleri</span></a></li></ul></div>
  <div class="promo"><span class="eyebrow">Yeni</span><b>PdWin yenilenen yüzüyle yayında</b><p>Sipariş, çizim, teklif ve kesim optimizasyonu tek ekranda.</p><a class="link" href="${pUrl('pdwin')}">Keşfedin ${ARROW}</a></div></div></div>`;
};
const megaSolutions=()=>{
  const half=Math.ceil(SECTORS.length/2);
  const ul=a=>`<ul>${a.map(s=>`<li><a href="${sUrl(s.slug)}"><b>${s.name}</b><span>${s.line}</span></a></li>`).join('')}</ul>`;
  return `<div class="mega"><div class="wrap"><div><h4>Üretici tipine göre</h4>${ul(SECTORS.slice(0,half))}</div><div><h4>Role ve pazara göre</h4>${ul(SECTORS.slice(half))}</div><div><h4>Sürece göre</h4><ul><li><a href="index.html#cozumler"><b>Sipariş ve teklif</b><span>PenCep · PdWin</span></a></li><li><a href="index.html#cozumler"><b>Optimizasyon</b><span>Profil ve cam</span></a></li><li><a href="index.html#cozumler"><b>CNC aktarımı</b><span>Tüm makineler</span></a></li></ul></div>
  <div class="promo"><span class="eyebrow">Çizimden üretime</span><b>Tek veri, tek yazılım ailesi</b><p>Sahada çizilen poz, fabrikada CNC'ye aynı veriyle gider.</p><a class="link" href="index.html#cozumler">Süreci görün ${ARROW}</a></div></div></div>`;
};
const HEADER=()=>`<!-- ============ ÜST BAR ============ -->
<div class="topbar">
  <div class="wrap">
    <div class="tb-l"><span>1990'dan beri kapı ve pencere sektörünün yazılım ortağı · 60+ ülke</span></div>
    <div class="tb-r"><a href="tel:+902164144935">+90 216 414 49 35</a><a href="https://wa.me/905305407587">WhatsApp Destek</a></div>
  </div>
</div>
<header>
  <span class="redbar" aria-hidden="true"></span>
  <div class="wrap hd-main">
    <a class="brand" href="index.html" aria-label="Technosoft ana sayfa"><img src="img/logo-light@2x.png" alt="Technosoft"><span class="since">36 yıldır sektörde</span></a>
    <div class="search">
      <input id="q" type="search" placeholder="Ürün, çözüm ya da konu arayın" autocomplete="off" aria-label="Sitede ara">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <div class="search-res" id="qres" role="listbox"></div>
    </div>
    <div class="hd-act">
      <div class="lang" tabindex="0" role="button" aria-haspopup="true" aria-label="Dil seçimi"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${ICON.globe}</svg>TR ${CHEV}
        <div class="lang-dd"><a class="on" href="#">Türkçe <small>✓</small></a><a href="#" aria-disabled="true">English <small>yakında</small></a></div></div>
      <a class="btn btn-red hide-m" href="${DEMO}" style="padding:9px 16px;font-size:14px">Demo Talep Et</a>
      <button class="burger" aria-label="Menüyü aç"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </div>
  <div class="wrap">
    <ul class="hd-nav">
      <li><button aria-haspopup="true">Ürünler ${CHEV}</button>${megaProducts()}</li>
      <li><button aria-haspopup="true">Çözümler ${CHEV}</button>${megaSolutions()}</li>
      <li><a href="index.html#referanslar">Referanslar</a></li>
      <li><a href="hakkimizda.html">Hakkımızda</a></li>
      <li><a href="index.html#sss">SSS</a></li>
      <li><a href="iletisim.html">İletişim</a></li>
    </ul>
  </div>
</header>
<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer-in">
    <div class="dr-head"><img src="img/logo-light@2x.png" alt="Technosoft"><button aria-label="Kapat"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <details><summary>Ürünler</summary>${PRODUCTS.map(p=>`<a href="${pUrl(p.slug)}">${p.name}</a>`).join('')}</details>
    <details><summary>Çözümler</summary>${SECTORS.map(s=>`<a href="${sUrl(s.slug)}">${s.name}</a>`).join('')}</details>
    <a class="dr-link" href="index.html#referanslar">Referanslar</a>
    <a class="dr-link" href="hakkimizda.html">Hakkımızda</a>
    <a class="dr-link" href="index.html#sss">SSS</a>
    <a class="dr-link" href="iletisim.html">İletişim</a>
    <div class="dr-cta"><a class="btn btn-red" href="${DEMO}">Demo Talep Et</a><a class="btn btn-ghost" href="tel:+902164144935">+90 216 414 49 35</a></div>
  </div>
</div>
`;
const FOOTER=()=>`<!-- ============ FOOTER ============ -->
<footer>
  <div class="wrap">
    <div class="f-grid">
      <div><img src="img/logo-light@2x.png" alt="Technosoft"><p>1990'dan beri kapı ve pencere üreticileri için çizim, üretim ve otomasyon yazılımları. 9 dil, 60+ ülke, 15.350+ kullanıcı.</p></div>
      <div><h4>Ürünler</h4><ul>${PRODUCTS.map(p=>`<li><a href="${pUrl(p.slug)}">${p.name}</a></li>`).join('')}</ul></div>
      <div><h4>Çözümler</h4><ul>${SECTORS.map(s=>`<li><a href="${sUrl(s.slug)}">${s.name}</a></li>`).join('')}</ul></div>
      <div><h4>Şirket</h4><ul><li><a href="hakkimizda.html">Hakkımızda</a></li><li><a href="index.html#referanslar">Referanslar</a></li><li><a href="index.html#sss">SSS</a></li><li><a href="${DEMO}">Demo Talep Et</a></li><li><a href="iletisim.html">İletişim</a></li></ul></div>
      <div><h4>İletişim</h4><ul><li><a href="tel:+902164144935">+90 216 414 49 35</a></li><li><a href="https://wa.me/905305407587">WhatsApp: +90 530 540 75 87</a></li><li><a href="mailto:mail@technosoft.com.tr">mail@technosoft.com.tr</a></li><li>Eğitim Mah. Patikayol Sok. Yıldırım Sitesi A Blok No:10/4, Kadıköy / İstanbul, Türkiye</li></ul></div>
    </div>
    <div class="legal"><span>© 2026 Technosoft Bilgisayar Yazılım San. ve Tic. Ltd. Şti.</span><div><a href="https://technosoft.com.tr/KK.html">Gizlilik ve KVKK</a><a href="#">English (yakında)</a></div></div>
  </div>
</footer>
<a class="wa-fab" href="https://wa.me/905305407587" aria-label="WhatsApp ile yazın"><svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg></a>
`;
const page=(title,desc,body)=>`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="https://technosoft.com.tr/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/ts.css?v=${V}">
</head>
<body>
${HEADER()}
${body}
${FOOTER()}
<script src="assets/data.js?v=${V}"></script>
<script src="assets/ts.js?v=${V}"></script>
</body>
</html>
`;

// ---------------- BÖLÜM PARÇALARI ----------------
const crumb=(trail)=>`<nav class="crumb" aria-label="Sayfa yolu"><div class="wrap"><a href="index.html">Ana sayfa</a>${trail.map((t,i)=>` <span>›</span> ${i===trail.length-1?`<b>${t[0]}</b>`:`<a href="${t[1]}">${t[0]}</a>`}`).join('')}</div></nav>`;
const logos=key=>`<div class="logo-grid">${BR[key].map(([f,n])=>`<div><img src="img/${f}" alt="${esc(n)}" loading="lazy"></div>`).join('')}</div>`;
const installs=()=>`<div class="installs" style="margin-top:28px">${INSTALLS.map(([f,a,b])=>`<div class="inst"><img src="img/brands/${f}" alt="" loading="lazy"><div><b>${a}</b><span>${b}</span></div></div>`).join('')}</div>`;
const phone=src=>`<div class="pc-phone"><div class="scr"><img class="on" src="img/${src}" alt="PenCep uygulama ekranı" loading="lazy"></div></div>`;
const faq=list=>`<div class="faq">${list.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const globalStrip=()=>`<div class="global-strip rv"><div><h3>Dünya çapında bir yazılım ailesi</h3><p>İstanbul'dan 60'tan fazla ülkeye; yazılımlarımız 9 dilde kullanılıyor.</p></div><div><b>9+</b><span>dil</span></div><div><b>60+</b><span>ülke</span></div><div><b>15.350+</b><span>kullanıcı</span></div></div>`;
const ctaBand=(t,p)=>`<section class="cta" style="padding-top:0"><div class="wrap"><div class="cta-box rv"><div><h2>${t}</h2><p>${p}</p></div><div class="hero-ctas"><a class="btn btn-red" href="${DEMO}">Demo Talep Et</a><a class="btn btn-line" href="tel:+902164144935">+90 216 414 49 35</a></div></div></div></section>`;
const productCard=(slug,role)=>{ if(slug==='custom') return `<a class="scard" href="${DEMO}"><small>Hizmet</small><b>Firmaya özel çözümler</b><span>${role}</span><span class="link">Görüşelim ${ARROW}</span></a>`;
  const p=P[slug];return `<a class="scard" href="${pUrl(slug)}"><small>${p.group}</small><b>${p.name}</b><span>${role||p.tag}</span><span class="link">Ürünü inceleyin ${ARROW}</span></a>`};
const sectorCard=slug=>{const s=S[slug];return `<a class="scard" href="${sUrl(slug)}"><small>Çözüm</small><b>${s.name}</b><span>${s.title}</span><span class="link">Çözümü inceleyin ${ARROW}</span></a>`};

// ---------------- ÜRÜN SAYFASI ----------------
function productPage(p){
  const heroVis = p.hero&&p.hero.phones ? `<div class="ph-phones">${p.hero.phones.map(phone).join('')}</div>`
    : p.hero ? `<div class="screen"><div class="screen-bar"><i></i><i></i><i></i><span>${p.name} · Technosoft</span></div><img src="img/${p.hero.img}" alt="${esc(p.hero.alt)}" style="width:100%;display:block"></div>`
    : ph('ph-dark','Resim gelecek',p.name+' ürün görseli');
  const nav=[['genel','Genel bakış'],['ozellikler','Özellikler'],p.gallery&&['ekranlar','Ekranlar'],p.videos&&['videolar','Videolar'],(p.brands||p.installs)&&['uyumluluk','Uyumluluk'],['sektorler','Sektörler'],['sss','SSS']].filter(Boolean);
  const rows=p.rows.map((r,i)=>`<div class="frow${i%2?' rev':''} rv"><div class="ft"><span class="eyebrow">${p.name}</span><h3>${r.t}</h3><p>${r.p}</p><ul>${r.li.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="fi">${r.phone?`<div style="display:grid;place-items:center">${phone(r.phone)}</div>`:r.img?`<img src="img/${r.img}" alt="${esc(r.t)}" loading="lazy">`:ph('ph-light','Resim gelecek',r.t)}</div></div>`).join('');
  const body=`${crumb([['Ürünler',pUrl(PRODUCTS[0].slug)],[p.name]])}
<section class="phero" id="genel">
  <span class="redbar" aria-hidden="true" style="top:72px;height:160px"></span>
  <div class="wrap">
    <div><span class="eyebrow">${p.cat}</span><h1>${p.name}</h1><div class="tag">${p.tag}</div><p>${p.desc}</p>
      <div class="facts">${p.facts.map(f=>`<span>${f}</span>`).join('')}</div>
      <div class="hero-ctas">${p.store?`<a class="btn btn-white" href="${PLAYSTORE}">Google Play'den indirin</a><a class="btn btn-red" href="https://www.pencep.com/">pencep.com</a>`:`<a class="btn btn-red" href="${DEMO}">Demo Talep Et</a><a class="btn btn-line" href="#ozellikler">Özellikleri inceleyin</a>`}</div></div>
    <div>${heroVis}</div>
  </div>
</section>
<nav class="subnav" aria-label="Sayfa bölümleri"><div class="wrap">${nav.map(([id,t])=>`<a href="#${id}">${t}</a>`).join('')}<a class="btn btn-red" href="${DEMO}">Demo Talep Et</a></div></nav>
<section id="ozellikler"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Neden ${p.short||p.name}?</span><h2 style="margin-top:10px">${p.tag}</h2></div></div>
  <div class="benefits">${p.benefits.map(([k,t,d])=>`<div class="bcard rv"><i>${ic(k)}</i><b>${t}</b><span>${d}</span></div>`).join('')}</div>
  <div style="margin-top:40px">${rows}</div>
  ${p.note?`<div class="upgrade rv" id="not" style="margin-top:24px"><div><b>${p.note.t}</b><br><span>${p.note.p}</span></div><a class="btn btn-red" href="${DEMO}" style="padding:10px 16px">Bize ulaşın</a></div>`:''}
</div></section>
${p.gallery?`<section class="sec-soft" id="ekranlar"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Program ekranları</span><h2 style="margin-top:10px">${p.name}'i yakından görün</h2></div></div>
  <div class="gal" data-gal><div class="screen"><div class="screen-bar"><i></i><i></i><i></i><span>${p.name}</span></div><div class="screen-img">${p.gallery.map(([f,t],i)=>`<img${i?'':' class="on"'} src="img/${f}" alt="${esc(p.name+' · '+t)}" loading="lazy">`).join('')}</div></div>
  <div class="gal-list">${p.gallery.map(([f,t],i)=>`<button${i?'':' class="on"'}><img src="img/${f}" alt="" loading="lazy"><span>${t}</span></button>`).join('')}</div></div>
</div></section>`:''}
${p.videos?`<section id="videolar"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Eğitim videoları</span><h2 style="margin-top:10px">${p.name} nasıl kullanılır?</h2><p class="lead">YouTube kanalımızdaki videolarla temel özellikleri adım adım öğrenin.</p></div></div>
  <!-- VİDEO: her karta YouTube bağlantısı eklenecek -->
  <div class="stack">${p.videos.map(v=>`<div class="scard"><div style="position:relative;aspect-ratio:16/9;margin-bottom:10px">${ph('ph-light','Video gelecek',v).replace('class="ph ph-light"','class="ph ph-light" style="height:100%"')}<span class="play" aria-hidden="true">${PLAY}</span></div><b style="font-size:17px">${v}</b></div>`).join('')}</div>
</div></section>`:''}
${p.brands||p.installs?`<section class="${p.gallery?'':'sec-soft'}" id="uyumluluk"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Uyumluluk</span><h2 style="margin-top:10px">${p.brands==='cnc'?'Uyumlu CNC makine markaları':'Verisi hazır profil markaları'}</h2></div></div>
  ${p.brands?logos(p.brands):''}${p.installs?`<h3 style="margin-top:40px;color:var(--navy)">Referans kurulumlarımızdan bazıları</h3>${installs()}`:''}
</div></section>`:''}
<section id="sektorler"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Kimler için</span><h2 style="margin-top:10px">${p.short||p.name} hangi işletmelere değer katar?</h2></div></div>
  <div class="stack">${p.sectors.map(sectorCard).join('')}</div>
  <div class="sec-head" style="margin:72px 0 28px"><div><span class="eyebrow">Ek yazılımlarla</span><h2 style="margin-top:10px">Daha etkin bir sistem kurun</h2></div></div>
  <div class="stack">${p.related.map(s=>productCard(s)).join('')}</div>
</div></section>
<section class="sec-soft" id="sss"><div class="wrap faq-grid">
  <div><span class="eyebrow">Sıkça sorulan sorular</span><h2 style="margin-top:10px">${p.short||p.name} hakkında</h2><p class="lead" style="margin-top:14px">Başka bir sorunuz mu var? Uzmanlarımız yardımcı olsun.</p><p style="margin-top:18px"><a class="link" href="${DEMO}">Bize ulaşın ${ARROW}</a></p></div>
  ${faq(p.faq)}
</div></section>
<section style="padding-bottom:40px"><div class="wrap">${globalStrip()}</div></section>
${ctaBand(p.store?`${p.name} ile sahada fark yaratın.`:`${p.short||p.name} ile üretiminizi hızlandırın.`, 'Kullandığınız profil markası ve makinelerinizle size özel canlı tanıtım hazırlayalım.')}`;
  return page(`${p.name} · ${p.cat} | Technosoft`,`${p.tag} ${p.desc}`,body);
}

// ---------------- ÇÖZÜM SAYFASI ----------------
function solutionPage(s,i){
  const others=SECTORS.filter(x=>x.slug!==s.slug).slice(0,3);
  const body=`${crumb([['Çözümler',sUrl(SECTORS[0].slug)],[s.name]])}
<section class="phero sol" id="genel">
  <span class="redbar" aria-hidden="true" style="top:72px;height:160px"></span>
  <div class="wrap">
    <div><span class="eyebrow">Çözümler · ${s.name}</span><h1 style="font-size:clamp(32px,4.2vw,54px)">${s.title}</h1><p>${s.text}</p>
      <div class="facts">${s.stack.filter(x=>x[0]!=='custom').map(x=>`<span>${P[x[0]].name}</span>`).join('')}</div>
      <div class="hero-ctas"><a class="btn btn-red" href="${DEMO}">Uzmanla görüşün</a><a class="btn btn-line" href="#urunler">Önerilen yazılımlar</a></div></div>
    <div><!-- GÖRSEL: ${s.name} için sektör fotoğrafı -->${ph('ph-dark','Resim gelecek',s.name+' fotoğrafı')}</div>
  </div>
</section>
<nav class="subnav" aria-label="Sayfa bölümleri"><div class="wrap"><a href="#zorluklar">Zorluklar</a><a href="#surec">Süreç</a><a href="#urunler">Yazılımlar</a>${s.brands||s.installs?'<a href="#uyumluluk">Uyumluluk</a>':''}<a href="#diger">Diğer sektörler</a><a class="btn btn-red" href="${DEMO}">Demo Talep Et</a></div></nav>
<section class="sec-soft" id="zorluklar"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Sektörün zorlukları</span><h2 style="margin-top:10px">Tanıdık geliyor mu?</h2><p class="lead">${s.name} için en sık karşılaştığımız sorunlar ve Technosoft'un cevabı.</p></div></div>
  <div class="pains">${s.pains.map(([q,a])=>`<div class="pain rv"><div class="q">${q}</div><div class="a"><b>Technosoft ile:</b> ${a}</div></div>`).join('')}</div>
</div></section>
<section class="flow" id="surec"><span class="redbar" aria-hidden="true"></span><div class="wrap">
  <span class="eyebrow">Uçtan uca süreç</span>
  <h2 style="margin:10px 0 14px;max-width:760px">Tek veri, tek yazılım ailesi.</h2>
  <p class="lead" style="max-width:640px">Her adımda aynı veri; yeniden giriş yok, kayıp yok.</p>
  <div class="steps">
    <div class="step rv"><i>${ic('phone')}</i><b>Ölçü & Sipariş</b><span>Sahada ölçün, siparişi açın</span><em>PenCep · PdWin</em></div>
    <div class="step rv"><i>${ic('draw')}</i><b>Çizim</b><span>Parametrik 2D/3D poz</span><em>PdWin · Alm Win</em></div>
    <div class="step rv"><i>${ic('cost')}</i><b>Teklif & Maliyet</b><span>Profil, cam, işçilik, fire</span><em>PdWin · Pd Ekstra</em></div>
    <div class="step rv"><i>${ic('opt')}</i><b>Optimizasyon</b><span>Profil ve cam kesimi</span><em>Cam Kesim</em></div>
    <div class="step rv"><i>${ic('cnc')}</i><b>CNC İşleme</b><span>Makineye doğrudan aktarım</span><em>CNC Yazılımı</em></div>
    <div class="step rv"><i>${ic('shield')}</i><b>Belge & Takip</b><span>CE ve montaj takibi</span><em>CE · Üretim Takip</em></div>
  </div>
</div></section>
<section id="urunler"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Önerilen yazılımlar</span><h2 style="margin-top:10px">${s.name} için yazılım ailesi</h2></div><a class="btn btn-ghost" href="${DEMO}">Size uygun paketi konuşalım</a></div>
  <div class="stack">${s.stack.map(([slug,role])=>productCard(slug,role)).join('')}</div>
</div></section>
${s.brands||s.installs?`<section class="sec-soft" id="uyumluluk"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Uyumluluk</span><h2 style="margin-top:10px">${s.brands==='cnc'?'Uyumlu CNC makine markaları':'Verisi hazır markalar'}</h2></div></div>
  ${s.brands?logos(s.brands):''}${s.installs?`<h3 style="margin-top:40px;color:var(--navy)">Referans kurulumlarımızdan bazıları</h3>${installs()}`:''}
</div></section>`:''}
<section id="diger"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Diğer çözümler</span><h2 style="margin-top:10px">Başka sektörlere de bakın</h2></div></div>
  <div class="stack">${others.map(x=>sectorCard(x.slug)).join('')}</div>
  <div style="margin-top:56px">${globalStrip()}</div>
</div></section>
${ctaBand('İşletmenize özel bir yol haritası çıkaralım.','Üretim yapınızı, makinelerinizi ve markalarınızı dinleyelim; size uygun yazılım ailesini birlikte belirleyelim.')}`;
  return page(`${s.name} için yazılım çözümleri | Technosoft`,`${s.title} ${s.text}`,body);
}

// ---------------- İLETİŞİM / DEMO ----------------
// ---------------- ORTAK FORM ----------------
const WAICO='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';
const contactList=()=>`<ul class="cinfo">
      <li><i>${ic('tel',20)}</i><div><b>Telefon</b><a href="tel:+902164144935">+90 216 414 49 35</a></div></li>
      <li><i>${WAICO}</i><div><b>WhatsApp destek</b><a href="https://wa.me/905305407587">+90 530 540 75 87</a></div></li>
      <li><i>${ic('mail',20)}</i><div><b>E-posta</b><a href="mailto:mail@technosoft.com.tr">mail@technosoft.com.tr</a></div></li>
      <li><i>${ic('pin',20)}</i><div><b>Merkez ofis</b><span>Eğitim Mah. Patikayol Sok. Yıldırım Sitesi A Blok No:10/4, Kadıköy / İstanbul, Türkiye</span></div></li>
      <li><i>${ic('clock',20)}</i><div><b>Çalışma saatleri (GMT+3)</b><span>Hafta içi 09:00–18:00 · Cumartesi 09:00–13:00</span></div></li>
    </ul>`;
const kvkk=`<label class="check"><input type="checkbox" required><span><a href="https://technosoft.com.tr/KK.html" style="color:var(--blue);font-weight:600">KVKK Aydınlatma Metni</a>'ni okudum; talebim için benimle iletişime geçilmesini kabul ediyorum. *</span></label>`;
const sendRow=`<div class="send"><button class="btn btn-red" type="submit" data-ch="wa">WhatsApp ile gönder</button><button class="btn btn-ghost" type="submit" data-ch="mail">E-posta ile gönder</button></div>
    <p style="font-size:12.5px;color:var(--muted);margin-top:10px">Form bilgileri sitede saklanmaz; mesajınız seçtiğiniz uygulamada hazırlanır.</p>
    <div class="fmsg">Mesajınız hazırlandı. Gönderdikten sonra en kısa sürede dönüş yapacağız.</div>`;
const smallHero=(eyebrow,h,p)=>`<section class="phero sol" style="padding:56px 0 64px"><span class="redbar" aria-hidden="true" style="top:60px;height:120px"></span><div class="wrap" style="grid-template-columns:1fr">
  <div><span class="eyebrow">${eyebrow}</span><h1 style="font-size:clamp(34px,4.4vw,56px)">${h}</h1><p>${p}</p></div>
</div></section>`;

// ---------------- İLETİŞİM ----------------
function contactPage(){
  const body=`${crumb([['İletişim']])}
${smallHero('İletişim','Size nasıl yardımcı olabiliriz?','Satış, lisans, yükseltme ya da teknik destek: Türkiye\'den ve dünyanın her yerinden bize ulaşın.')}
<section style="padding-bottom:48px"><div class="wrap">
  <div class="benefits">
    <a class="bcard" href="https://wa.me/905305407587"><i>${WAICO}</i><b>WhatsApp destek</b><span>+90 530 540 75 87 · En hızlı yanıt kanalı.</span></a>
    <a class="bcard" href="tel:+902164144935"><i>${ic('tel')}</i><b>Telefon</b><span>+90 216 414 49 35 · Satış ve teknik destek.</span></a>
    <a class="bcard" href="mailto:mail@technosoft.com.tr"><i>${ic('mail')}</i><b>E-posta</b><span>mail@technosoft.com.tr · Teklif ve kurumsal talepler.</span></a>
    <a class="bcard" href="demo.html"><i>${ic('users')}</i><b>Demo talebi</b><span>Kendi markanızla canlı tanıtım için ayrı formumuz.</span></a>
  </div>
</div></section>
<section class="sec-soft" id="iletisim-formu"><div class="wrap form-grid">
  <div>
    <span class="eyebrow">Merkez ofis</span><h2 style="margin:10px 0 12px;font-size:clamp(28px,3vw,40px)">Technosoft Bilgisayar Yazılım</h2>
    <p class="lead">Mesajlarınıza en kısa sürede dönüş yapıyoruz.</p>
    ${contactList()}
    <!-- HARİTA: Google Maps embed buraya -->
    <div style="margin-top:28px;aspect-ratio:16/10">${ph('ph-light','Harita gelecek','Kadıköy, İstanbul').replace('class="ph ph-light"','class="ph ph-light" style="height:100%;background:#fff"')}</div>
  </div>
  <form class="fcard" data-compose="Technosoft iletişim formu" novalidate>
    <h3 style="font-size:24px;color:var(--navy)">Bize yazın</h3><p style="color:var(--muted);font-size:14px;margin:4px 0 20px">Zorunlu alanlar * ile işaretlidir.</p>
    <div class="fields">
      <div class="field full"><label>Konu *</label><div class="opts">
        <label><input type="radio" name="Konu" value="Satış ve fiyat" required checked><span>Satış ve fiyat</span></label>
        <label><input type="radio" name="Konu" value="Teknik destek"><span>Teknik destek</span></label>
        <label><input type="radio" name="Konu" value="Pd Ekstra → PdWin yükseltme"><span>Yükseltme</span></label>
        <label><input type="radio" name="Konu" value="Yeni marka talebi"><span>Yeni marka talebi</span></label>
        <label><input type="radio" name="Konu" value="Diğer"><span>Diğer</span></label></div></div>
      <div class="field"><label for="c-ad">Ad Soyad *</label><input id="c-ad" name="Ad Soyad" required autocomplete="name"></div>
      <div class="field"><label for="c-firma">Firma</label><input id="c-firma" name="Firma" autocomplete="organization"></div>
      <div class="field"><label for="c-tel">Telefon *</label><input id="c-tel" name="Telefon" type="tel" required autocomplete="tel"></div>
      <div class="field"><label for="c-mail">E-posta</label><input id="c-mail" name="E-posta" type="email" autocomplete="email"></div>
      <div class="field full"><label for="c-msg">Mesajınız *</label><textarea id="c-msg" name="Mesaj" required></textarea></div>
    </div>
    ${kvkk}
    ${sendRow}
  </form>
</div></section>
${ctaBand('Canlı tanıtım mı istiyorsunuz?','Kullandığınız profil markası ve makinelerinizle size özel bir demo hazırlayalım.')}`;
  return page('İletişim | Technosoft','Technosoft ile iletişime geçin: satış, lisans, yükseltme ve teknik destek. İstanbul merkez ofis, telefon, WhatsApp ve e-posta.',body);
}

// ---------------- DEMO ----------------
function demoPage(){
  const prodOpts=PRODUCTS.map(p=>`<label><input type="checkbox" name="Ürün" value="${esc(p.name)}"><span>${p.short||p.name}</span></label>`).join('');
  const secOpts=SECTORS.map(s=>`<option>${s.name}</option>`).join('');
  const body=`${crumb([['Demo Talep Et']])}
<section class="phero" style="padding:64px 0 72px"><span class="redbar" aria-hidden="true" style="top:72px;height:160px"></span><div class="wrap">
  <div><span class="eyebrow">Ücretsiz canlı tanıtım</span><h1 style="font-size:clamp(34px,4.6vw,58px)">Yazılımı denerken kendi verilerinizi görün.</h1>
    <p>Uzmanlarımız, kullandığınız profil markası, makineleriniz ve üretim yapınıza göre size özel bir tanıtım hazırlar.</p>
    <div class="facts"><span>Ücretsiz</span><span>Kendi markanızla</span><span>Uzman eşliğinde</span></div></div>
  <div><div class="lg-cards">
    <div class="lg-card" style="background:rgba(255,255,255,.96)"><b class="n">1</b><h3>Formu doldurun</h3><p>Firmanızı, markalarınızı ve ilgilendiğiniz yazılımları öğrenelim.</p></div>
    <div class="lg-card" style="background:rgba(255,255,255,.96)"><b class="n">2</b><h3>Sizi arayalım</h3><p>Size dönüş yapar, uygun gün ve saati birlikte belirleriz.</p></div>
    <div class="lg-card" style="background:rgba(255,255,255,.96);grid-column:1/-1"><b class="n">3</b><h3>Kendi verinizle deneyin</h3><p>Markanız tanımlı, fiyat kurallarınız ayarlı şekilde yazılımı canlı görün; sorularınızı uzmanımıza sorun.</p></div>
  </div></div>
</div></section>
<section id="demo"><div class="wrap form-grid">
  <div>
    <span class="eyebrow">Tanıtımda neler göreceksiniz?</span><h2 style="margin:10px 0 18px;font-size:clamp(28px,3vw,40px)">Üretiminizin dijital hali, canlı olarak.</h2>
    <div class="cinfo" style="margin-top:0">
      <li style="list-style:none"><i>${ic('draw',20)}</i><div><b>Kendi pozlarınızla çizim</b><span>Sık ürettiğiniz doğramaları birlikte çizelim.</span></div></li>
      <li style="list-style:none"><i>${ic('cost',20)}</i><div><b>Gerçek fiyatlarla teklif</b><span>Markanızın verisiyle maliyet ve PDF teklif.</span></div></li>
      <li style="list-style:none"><i>${ic('opt',20)}</i><div><b>Kesim ve optimizasyon</b><span>Profil ve cam firesinin nasıl düştüğünü görün.</span></div></li>
      <li style="list-style:none"><i>${ic('cnc',20)}</i><div><b>Makinelerinizle entegrasyon</b><span>CNC aktarımı ve PenCep'ten sipariş akışı.</span></div></li>
    </div>
    <div class="upgrade" style="margin-top:28px;background:#fff;border:1px solid var(--line)"><div><b>Hemen denemek mi istiyorsunuz?</b><br><span>PenCep mobil uygulamasını Google Play'den indirip 21 gün ücretsiz kullanabilirsiniz.</span></div><a class="btn btn-ghost" href="${pUrl('pencep')}" style="padding:10px 16px">PenCep</a></div>
  </div>
  <form class="fcard" data-compose="Technosoft demo talebi" novalidate>
    <h3 style="font-size:24px;color:var(--navy)">Demo talep formu</h3><p style="color:var(--muted);font-size:14px;margin:4px 0 20px">Zorunlu alanlar * ile işaretlidir.</p>
    <div class="fields">
      <div class="field"><label for="f-ad">Ad Soyad *</label><input id="f-ad" name="Ad Soyad" required autocomplete="name"></div>
      <div class="field"><label for="f-firma">Firma *</label><input id="f-firma" name="Firma" required autocomplete="organization"></div>
      <div class="field"><label for="f-tel">Telefon *</label><input id="f-tel" name="Telefon" type="tel" required autocomplete="tel"></div>
      <div class="field"><label for="f-mail">E-posta</label><input id="f-mail" name="E-posta" type="email" autocomplete="email"></div>
      <div class="field"><label for="f-ulke">Ülke</label><input id="f-ulke" name="Ülke" value="Türkiye" autocomplete="country-name"></div>
      <div class="field"><label for="f-sek">Sektör</label><select id="f-sek" name="Sektör"><option value="">Seçiniz</option>${secOpts}</select></div>
      <div class="field full"><label>İlgilendiğiniz yazılımlar</label><div class="opts">${prodOpts}</div></div>
      <div class="field full"><label for="f-tip">Tercih ettiğiniz tanıtım şekli</label><select id="f-tip" name="Tanıtım şekli"><option>Online</option><option>Yerinde</option><option>Fark etmez</option></select></div>
      
      <div class="field full"><label for="f-not">Notunuz</label><textarea id="f-not" name="Not" placeholder="Kullandığınız profil markası, makineleriniz, uygun gün/saat..."></textarea></div>
    </div>
    ${kvkk}
    ${sendRow}
  </form>
</div></section>
<section class="sec-soft"><div class="wrap">${globalStrip()}</div></section>`;
  return page('Demo Talep Et · Ücretsiz Canlı Tanıtım | Technosoft','Technosoft yazılımlarını kendi profil markanız ve makinelerinizle görün. Ücretsiz online veya yerinde canlı tanıtım talep edin.',body);
}

// ---------------- HAKKIMIZDA ----------------
function aboutPage(){
  const countries=['Türkiye','Almanya','Hollanda','Fransa','İspanya','Kazakistan','Tacikistan','Cezayir','Vietnam','Amerika'];
  const body=`${crumb([['Hakkımızda']])}
<section class="phero sol"><span class="redbar" aria-hidden="true" style="top:72px;height:160px"></span><div class="wrap">
  <div><span class="eyebrow">Hakkımızda · 1990'dan beri</span><h1 style="font-size:clamp(34px,4.6vw,58px)">35 yılı aşkın süredir pencereye atılan ilk imza.</h1>
    <p>1990'da sektörün ilk PVC pencere otomasyon yazılımı Pd ile başladık. Bugün çizimden CNC'ye, sahadan fabrikaya uzanan bir yazılım ailesiyle 60'tan fazla ülkede üreticilerin yanındayız.</p>
    <div class="facts"><span>İstanbul merkezli</span><span>9 dil</span><span>60+ ülke</span><span>15.350+ kullanıcı</span></div></div>
  <div><!-- GÖRSEL: ofis / ekip fotoğrafı -->${ph('ph-dark','Resim gelecek','Ofis ve ekip fotoğrafı')}</div>
</div></section>
<section class="global accent"><div class="wrap">
  <span class="eyebrow">Rakamlarla Technosoft</span>
  <div class="counters rv" style="margin-top:28px">
    <div class="counter"><b data-count="36">36</b><span>yıllık tecrübe</span></div>
    <div class="counter"><b data-count="15350" data-suffix="+">15.350+</b><span>kullanıcı</span></div>
    <div class="counter"><b data-count="60" data-suffix="+">60+</b><span>ülke</span></div>
    <div class="counter"><b data-count="80" data-suffix="+">80+</b><span>profil markası</span></div>
    <div class="counter"><b data-count="9000" data-suffix="+">9.000+</b><span>üretici</span></div>
  </div>
</div></section>
<section class="sec-soft"><div class="wrap">
  <div class="frow rv"><div class="ft"><span class="eyebrow">Hikâyemiz</span><h3>Sektör standardından küresel yazılım ailesine</h3>
    <p>Technosoft, 1990 yılında Türkiye'de yazılım geliştirmeye başladı ve sektörün ilk PVC pencere otomasyon yazılımı olan Pd ile ticari faaliyete geçti. Pd kısa sürede dönemin neredeyse tüm üreticilerine ulaşarak sektör standardı haline geldi.</p>
    <p style="margin-top:12px">Büyüyen sektörün ihtiyaçlarına cevap vermek için Alm Win, cam kesim ve optimizasyon, CNC işleme merkezi ve panjur çizim yazılımlarını geliştirdik. Mobil cihazların yaygınlaşmasıyla, Türkiye'de ve dünyada bir ilk olan PenCep'i hayata geçirdik.</p>
    <p style="margin-top:12px">Büyük üreticiler için üretim ve montaj takibinin, teklif ve satış aksiyonlarının yönetildiği firmaya özel projelerle bugün pencere sektörünün tüm ihtiyaçlarına cevap veriyoruz.</p></div>
    <div class="fi">${ph('ph-light','Resim gelecek','Arşivden bir kare: ilk Pd yıllarından')}</div></div>
  <div class="tl rv" style="margin-top:24px">
    <div><b>1990</b><strong>Pd</strong><span>Sektörün ilk PVC pencere otomasyon yazılımı</span></div>
    <div><b>1993</b><strong>Pd Gold</strong><span>Dönemin sektör standardı</span></div>
    <div><b>1999</b><strong>Pd Win</strong><span>Windows'a geçiş</span></div>
    <div><b>2012</b><strong>Pd Ekstra</strong><span>Yeni nesil üretim otomasyonu</span></div>
    <div><b>PenCep</b><strong>Mobil</strong><span>Türkiye'de ve dünyada bir ilk</span></div>
    <div><b>2026</b><strong>Yeni PdWin</strong><span>2025–26 Ar-Ge'si ile yenilenen yüz</span></div>
  </div>
</div></section>
<section><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Neye inanıyoruz</span><h2 style="margin-top:10px">Vizyon, misyon ve değerlerimiz</h2></div></div>
  <div class="vmv" style="margin-top:0">
    <div class="rv"><h3>Vizyonumuz</h3><p>Pencere üretim sektöründe yenilikçi yazılım çözümleri sunarak, küresel ölçekte kalite ve verimlilik standartlarını belirleyen lider bir teknoloji şirketi olmak; endüstrinin dönüşümüne öncülük ederek sürdürülebilir ve yüksek performanslı üretime katkıda bulunmak.</p></div>
    <div class="rv"><h3>Misyonumuz</h3><p>Üretim süreçlerini optimize eden, kullanıcı dostu ve ileri teknolojiyle donatılmış yazılımlar geliştirmek; müşterilerimizin kapasite ve kalitesini artırırken maliyetlerini düşürmek; çalışan ve paydaş memnuniyetini en üst düzeyde tutmak.</p></div>
    <div class="rv"><h3>Değerlerimiz</h3><ul><li><b>Yenilikçilik</b> · sürekli Ar-Ge ve en yeni teknolojiler</li><li><b>Müşteri odaklılık</b> · beklentiyi aşan çözümler</li><li><b>Kalite</b> · mükemmeliyet arayışı</li><li><b>Takım çalışması</b> · yaratıcılığı destekleyen iş birliği</li><li><b>Sürekli gelişim</b> · öğrenen kurum kültürü</li></ul></div>
  </div>
</div></section>
<section class="world"><span class="redbar" aria-hidden="true"></span><div class="wrap w-grid">
  <div class="rv"><span class="eyebrow">Bir dünya şirketi</span><h2 style="margin:10px 0 14px">İstanbul'dan 60'tan fazla ülkeye.</h2>
    <p class="lead" style="color:#DCE4FF">Hedefimiz, yazılımlarımızın kullanıldığı ülke sayısını artırmak; küresel pazardaki varlığımızı büyütürken ülkemizin ihracat potansiyeline katkı sağlamak.</p>
    <div class="chips" style="margin-top:20px">${countries.map(c=>`<span style="background:rgba(255,255,255,.14);color:#fff">${c}</span>`).join('')}<span style="background:rgba(255,255,255,.14);color:#fff">ve daha fazlası</span></div></div>
  <div class="w-map rv"><img src="img/photos/map.webp" alt="Technosoft yazılımlarının kullanıldığı ülkeler haritası" loading="lazy"></div>
</div></section>
<section class="sec-soft"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">İş ortaklarımız</span><h2 style="margin-top:10px">Uyumlu çalıştığımız markalar</h2><p class="lead">80'den fazla profil sistemi ve yerli-yabancı tüm CNC makine markalarıyla.</p></div></div>
  <h3 style="color:var(--navy);margin-bottom:16px">Profil sistemleri</h3>${logos('pvc')}
  <h3 style="color:var(--navy);margin:40px 0 16px">CNC makine markaları</h3>${logos('cnc')}
</div></section>
<section><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Yazılım ailemiz</span><h2 style="margin-top:10px">Çizimden üretime tek aile</h2></div></div>
  <div class="stack">${PRODUCTS.slice(0,6).map(p=>productCard(p.slug)).join('')}</div>
</div></section>
${ctaBand('Hikâyemizin bir parçası olun.','35 yılı aşkın tecrübemizi üretiminize taşıyalım. Size özel canlı tanıtım için bize ulaşın.')}`;
  return page('Hakkımızda · 1990\'dan Beri Kapı Pencere Yazılımları | Technosoft','Technosoft 1990\'dan beri PVC ve alüminyum kapı-pencere üreticileri için yazılım geliştiriyor. Tarihçe, vizyon, misyon ve değerlerimiz.',body);
}

// ---------------- ANA SAYFA BÖLÜMLERİ ----------------
const SLIDE0={eyebrow:'1990\'dan beri · Kapı ve pencere yazılımlarında öncü',title:'Pencere, Kapı, Cam ve Cephe Sistemleri İçin Entegre Dijital Çözümler',text:'Siparişten çizime, tekliften kesim optimizasyonuna ve CNC işleme merkezine kadar tüm üretimi tek yazılım ailesiyle yönetin.',a:['Tüm ürünlere göz atın','#urunler']};
function heroBlock(){
  const slides=[SLIDE0,...SECTORS.map(s=>({eyebrow:'Çözümler · '+s.name,title:s.title,text:s.text,a:['Çözümü keşfedin',sUrl(s.slug)]}))];
  return `<!-- ============ HERO ============ -->
<section class="hero" id="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <span class="redbar" aria-hidden="true"></span>
  <div class="wrap">
    <div class="hero-top slides" aria-live="polite">
${slides.map((s,i)=>`      <div class="slide${i?'':' on'}"${i?' aria-hidden="true"':''}><span class="eyebrow">${s.eyebrow}</span><${i?'h2':'h1'} class="ht">${s.title}</${i?'h2':'h1'}><p>${s.text}</p><div class="hero-ctas"><a class="btn btn-white" href="${s.a[1]}">${s.a[0]}</a><a class="btn btn-red" href="${DEMO}">Demo Talep Et</a></div></div>`).join('\n')}
    </div>
    <div id="sektorler">
      <div class="sectors-head"><h3>Sektöre göre Technosoft'u keşfedin</h3>
        <div class="car-btns"><button data-dir="-1" aria-label="Önceki"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 6-6 6 6 6"/></svg></button><button data-dir="1" aria-label="Sonraki"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 6 6 6-6 6"/></svg></button></div></div>
      <!-- GÖRSEL: her karttaki .ph yerine sektör fotoğrafı (<img>) gelecek -->
      <div class="sectors" id="sectors">
${SECTORS.map((s,i)=>`        <button class="sector" data-i="${i+1}" aria-label="${esc(s.name)}"><div class="im">${ph('ph-dark','Resim gelecek')}</div><b>${s.name}</b><span>${s.line}</span><i class="prog"></i></button>`).join('\n')}
      </div>
    </div>
  </div>
</section>

`;
}
function productsBlock(){
  const feat=[['pdwin','site/pdwin-gorsel-4.webp','PVC Kapı ve Pencere Çizim Programı','Yalnızca bir çizim programı değil; üretimi uçtan uca yöneten, üretim verisini makinelerle buluşturan yeni nesil platform.',['Parametrik 2D/3D çizim','Teklif, sipariş ve üretim yönetimi','Cam ve profil kesim optimizasyonu','CNC\'ye doğrudan aktarım']],
              ['cnc',null,'CNC Profil ve İşleme Merkezi Yazılımı','Yerli ve yabancı tüm makine markalarının tüm modelleriyle uyumlu. İşlemleri göndermeden önce profil üzerinde görün.',['Her marka, her model','Kurulumda zaman kazancı','Ayar israfı olmadan aktarım','En az fireyle optimizasyon']],
              ['alm-win','photos/112-3b.jpg','Alüminyum Kapı ve Pencere Çizim Programı','Piyasadaki alüminyum markaları ve serileriyle uyumlu; ısı bariyerli profiller ve alüminyuma özel kesim kurallarıyla.',['Parametrik 2D/3D çizim','Gerçek alüminyum renkleri','Fire dahil detaylı maliyet','İşleme merkezlerine aktarım']]];
  const mini=['pd-ekstra','cam-kesim','panjur','ce-yonetim','pencep'];
  return `<!-- ============ ÜRÜNLER ============ -->
<section class="products accent" id="urunler">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">Ürün ailesi</span><h2 style="margin-top:10px">Üretimin her adımı için bir yazılım</h2><p class="lead">Birbiriyle konuşan yazılımlar: bir kez girilen veri çizimden CNC'ye kadar aynı kalır.</p></div>
      <a class="btn btn-ghost" href="${DEMO}">Uzmanla görüşün</a>
    </div>
    <!-- VİDEO: kırmızı oynat butonları YouTube tanıtım videolarına bağlanacak -->
    <div class="p-feature">
${feat.map(([slug,img,h,p,li])=>`      <article class="pcard rv">
        <a class="shot" href="${pUrl(slug)}">${img?`<img src="img/${img}" alt="${esc(P[slug].name)} ekranı" loading="lazy">`:ph('ph-light','Resim gelecek').replace('class="ph ph-light"','class="ph ph-light" style="height:100%;border-radius:0"')}<span class="play" aria-hidden="true">${PLAY}</span></a>
        <div class="name">${P[slug].short||P[slug].name}</div>
        <h3>${h}</h3><p>${p}</p>
        <ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul>
        <div class="acts"><a class="btn btn-primary" href="${DEMO}">Demo Talep Et</a><a class="link" href="${pUrl(slug)}">Detaylı bilgi ${ARROW}</a></div>
      </article>`).join('\n')}
    </div>
    <div class="p-grid">
${mini.map(slug=>`      <a class="pmini rv" href="${pUrl(slug)}"><div class="im">${ph('ph-light','Resim gelecek').replace('class="ph ph-light"','class="ph ph-light" style="height:100%;border-radius:0;border-width:0 0 2px"')}</div><div><b>${P[slug].short||P[slug].name}</b><span>${P[slug].menu}</span></div></a>`).join('\n')}
    </div>
  </div>
</section>

`;
}
function pencepBlock(){
  return `<!-- ============ PENCEP ============ -->
<section class="mobile-band">
  <div class="wrap mb-grid">
    <div class="rv">
      <span class="eyebrow">Mobil · Türkiye'de ve dünyada bir ilk</span>
      <h2 style="margin:10px 0 14px">Teklif, müşterinin yanında hazır: PenCep</h2>
      <p class="lead">Telefon ve tabletlerde ölçü alın, 3D çizin, markanızın verisiyle anında fiyat verin. İnternet olmasa da çalışır; onaylanan sipariş PdWin'e tek dokunuşla gider.</p>
      <div class="mb-points"><div><b>Zaman kazandırır</b><span>Anında çizim ve fiyat</span></div><div><b>Müşteri kazandırır</b><span>İlk ziyarette teklif</span></div><div><b>Çevrimdışı çalışır</b><span>Bağlanınca veri aktarır</span></div><div><b>4 dilde</b><span>TR · EN · AR · RU</span></div></div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center">
        <a class="store" href="${PLAYSTORE}">${GPLAY}<span><small>HEMEN İNDİRİN</small><b>Google Play</b></span></a>
        <a class="link" href="${pUrl('pencep')}">PenCep'i inceleyin ${ARROW}</a>
      </div>
    </div>
    <div class="pc-stage rv" aria-hidden="true">
      <div class="pc-word">Pencereyi anında <span id="pcWord">ölçün</span></div>
      <div class="pc-phone"><div class="scr" id="pcScr">
        <img class="on" src="img/pencep/05-lazer-ile-olcum.webp" alt=""><img src="img/pencep/01-cizim-ekrani.webp" alt="" loading="lazy"><img src="img/pencep/03-poz-analizi-fiyatli.webp" alt="" loading="lazy"><img src="img/pencep/02-3b-gorunum.webp" alt="" loading="lazy">
      </div></div>
      <div class="pc-float pc-f1"><i style="background:#FFF0E5;color:#FF7A1A">⤢</i><div><b>2000 × 1650 mm</b><small>Lazer metreden aktarıldı</small></div></div>
      <div class="pc-float pc-f2"><i style="background:var(--sky);color:var(--blue)">▤</i><div><b>Teklif hazır</b><small>3 poz · PDF</small></div></div>
      <div class="pc-float pc-f3"><i style="background:#E6F8EF;color:#12B76A">✓</i><div><b>WhatsApp ile gönderildi</b><small>Müşteri onayladı</small></div></div>
    </div>
  </div>
</section>

`;
}
function worldBlock(){
  return `<!-- ============ DÜNYA ============ -->
<section class="world">
  <span class="redbar" aria-hidden="true"></span>
  <div class="wrap w-grid">
    <div class="rv">
      <span class="eyebrow">Bir dünya şirketi</span>
      <h2 style="margin:10px 0 14px">İstanbul'dan 60'tan fazla ülkeye.</h2>
      <p class="lead" style="color:#DCE4FF">Yazılımlarımız dünya çapında dokuz binden fazla üreticinin üretim hattında çalışıyor; küresel varlığımızı büyüterek ülkemizin ihracatına katkı sağlıyoruz.</p>
      <div class="w-stats"><div><b>9+</b><span>dil</span></div><div><b>60+</b><span>ülke</span></div><div><b>15.350+</b><span>kullanıcı</span></div></div>
    </div>
    <div class="w-map rv"><img src="img/photos/map.webp" alt="Technosoft yazılımlarının kullanıldığı ülkeler haritası" loading="lazy"></div>
  </div>
</section>

<!-- ============ DİLLER ============ -->
<section class="langs accent" id="diller">
  <div class="wrap lg-grid">
    <div class="rv">
      <span class="eyebrow">Sizin dilinizde</span>
      <div class="hello" id="hello" lang="tr">Merhaba<span>.</span></div>
      <h2 style="margin:18px 0 12px;font-size:clamp(26px,3vw,38px)">Yazılımlarımız sizin dilinizde konuşuyor.</h2>
      <p class="lead">Üretim ekibiniz, bayileriniz ve yurt dışındaki müşterileriniz aynı yazılımı kendi dillerinde kullanır. Çok dilli ekipler, ihracat projeleri ve yabancı şubeler için hazırız.</p>
    </div>
    <div class="lg-cards">
      <div class="lg-card rv"><b class="n">9</b><h3>Masaüstü yazılımlar</h3><p>PdWin, Pd Ekstra, Alm Win ve üretim yazılımlarımız 9 dile çevrildi.</p>
        <!-- 9 dilin listesi Technosoft'tan alınıp buraya chip olarak eklenecek --></div>
      <div class="lg-card rv"><b class="n">4</b><h3>PenCep mobil</h3><p>Sahada, müşterinizin dilinde teklif.</p><div class="chips"><span>Türkçe</span><span>English</span><span>العربية</span><span>Русский</span></div></div>
      <div class="lg-card rv" style="grid-column:1/-1;border-top-color:var(--blue)"><h3 style="margin-top:0">60'tan fazla ülkede kullanıcı</h3><p>Avrupa'dan Orta Asya'ya, Afrika'dan Amerika'ya; yazılımlarımız farklı pazarların profil sistemleri ve standartlarıyla çalışıyor.</p><p style="margin-top:12px"><a class="link" href="${sUrl('ihracat')}">İhracat çözümleri ${ARROW}</a></p></div>
    </div>
  </div>
</section>

`;
}

// ---------------- YAZ ----------------
const repl=(t,start,end,content)=>{const i=t.indexOf(start),j=t.indexOf(end,i+1);if(i<0||j<0)throw new Error('İşaret bulunamadı: '+start+' / '+end);return t.slice(0,i)+content+t.slice(j)};
let idx=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
idx=repl(idx,'<!-- ============ ÜST BAR','<!-- ============ HERO',HEADER()+'\n');
idx=repl(idx,'<!-- ============ HERO','<!-- ============ KÜRESEL',heroBlock());
idx=repl(idx,'<!-- ============ ÜRÜNLER','<!-- ============ SÜREÇ',productsBlock());
idx=repl(idx,'<!-- ============ PENCEP','<!-- ============ REFERANSLAR',pencepBlock());
idx=repl(idx,'<!-- ============ DÜNYA','<!-- ============ SSS',worldBlock());
idx=repl(idx,'<!-- ============ FOOTER','<script src="assets/',FOOTER());
// eski site bağlantılarını yeni sayfalara yönlendir
const MAP={'Pdwin.html':pUrl('pdwin'),'PdEkstra.html':pUrl('pd-ekstra'),'AlmEkstra.html':pUrl('alm-win'),'cnc.html':pUrl('cnc'),'cam.html':pUrl('cam-kesim'),'Panjur.html':pUrl('panjur'),'ce.html':pUrl('ce-yonetim')};
for(const [k,v] of Object.entries(MAP))idx=idx.split('https://technosoft.com.tr/'+k).join(v);
idx=idx.split('iletisim.html#demo').join(DEMO).split('href="#demo"').join(`href="${DEMO}"`).split('href="https://www.pencep.com/"').join(`href="${pUrl('pencep')}"`);
idx=idx.replace(/<script src="assets\/ts\.js[^"]*"><\/script>/,`<script src="assets/data.js?v=${V}"></script>\n<script src="assets/ts.js?v=${V}"></script>`).replace(/assets\/ts\.css\?v=\d+/,`assets/ts.css?v=${V}`);
// Ana sayfa: Hakkımızda özetinden tam sayfaya bağlantı, iletişim bandındaki demo butonu
idx=idx.replace(/<a class="btn btn-white" href="https:\/\/wa\.me\/905305407587\?text=[^"]*">Demo Talep Et<\/a>/,`<a class="btn btn-white" href="${DEMO}">Demo Talep Et</a>`);
if(!idx.includes('id="hk-more"'))idx=idx.replace('dokuz binden fazla üreticiye hizmet veriyoruz.</p>','dokuz binden fazla üreticiye hizmet veriyoruz.</p>\n    <p id="hk-more" style="margin-top:16px"><a class="link" href="hakkimizda.html">Hikâyemizin tamamı '+ARROW+'</a></p>');
fs.writeFileSync(path.join(ROOT,'index.html'),idx);

for(const p of PRODUCTS)fs.writeFileSync(path.join(ROOT,pUrl(p.slug)),productPage(p));
SECTORS.forEach((s,i)=>fs.writeFileSync(path.join(ROOT,sUrl(s.slug)),solutionPage(s,i)));
fs.writeFileSync(path.join(ROOT,'iletisim.html'),contactPage());
fs.writeFileSync(path.join(ROOT,'demo.html'),demoPage());
fs.writeFileSync(path.join(ROOT,'hakkimizda.html'),aboutPage());

// tarayıcı tarafı: arama dizini
const IDX=[...PRODUCTS.map(p=>[p.name,p.menu,pUrl(p.slug)]),...SECTORS.map(s=>[s.name,'Çözüm · '+s.line,sUrl(s.slug)]),['Referanslar','Profil markaları ve CNC kurulumları','index.html#referanslar'],['Hakkımızda','Tarihçe, vizyon, misyon','hakkimizda.html'],['Demo talep et','Ücretsiz canlı tanıtım','demo.html'],['İletişim','Telefon, WhatsApp, e-posta, adres','iletisim.html'],['Sıkça sorulan sorular','Kapı pencere programı nedir?','index.html#sss']];
fs.writeFileSync(path.join(ROOT,'assets/data.js'),'window.TS_INDEX='+JSON.stringify(IDX)+';\n');
console.log('Üretildi:',PRODUCTS.length,'ürün,',SECTORS.length,'çözüm sayfası, iletisim.html, index.html (v='+V+')');
