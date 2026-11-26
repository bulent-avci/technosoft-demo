// Technosoft – site davranışları (tüm sayfalar)
(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA='905305407587';

  // ---- Mobil menü
  const dr=$('#drawer');
  if(dr){
    const openDr=o=>{dr.classList.toggle('open',o);dr.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''};
    $('.burger').addEventListener('click',()=>openDr(true));
    $('.dr-head button',dr).addEventListener('click',()=>openDr(false));
    dr.addEventListener('click',e=>{if(e.target===dr||e.target.closest('a'))openDr(false)});
  }

  // ---- Mega menü (dokunmatik/klavye)
  $$('.hd-nav>li>button').forEach(b=>b.addEventListener('click',()=>{
    const li=b.parentElement,o=!li.classList.contains('open');
    $$('.hd-nav>li.open').forEach(x=>x.classList.remove('open'));li.classList.toggle('open',o);
  }));
  document.addEventListener('click',e=>{if(!e.target.closest('.hd-nav'))$$('.hd-nav>li.open').forEach(x=>x.classList.remove('open'))});

  // ---- Dil seçici
  const lang=$('.lang');
  if(lang){
    lang.addEventListener('click',e=>{if(e.target.closest('a')){e.preventDefault();return}lang.classList.toggle('open')});
    lang.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lang.classList.toggle('open')}if(e.key==='Escape')lang.classList.remove('open')});
    document.addEventListener('click',e=>{if(!e.target.closest('.lang'))lang.classList.remove('open')});
  }

  // ---- Site içi arama
  const q=$('#q'),res=$('#qres'),IDX=window.TS_INDEX||[];let sel=-1;
  if(q&&res){
    const norm=s=>s.toLocaleLowerCase('tr-TR');
    const render=()=>{const v=norm(q.value.trim());sel=-1;
      if(!v){res.classList.remove('open');res.innerHTML='';return}
      const hits=IDX.filter(([t,d])=>norm(t+' '+d).includes(v)).slice(0,7);
      res.innerHTML=hits.length?hits.map(([t,d,u])=>`<a href="${u}">${t}<small>${d}</small></a>`).join(''):'<a href="iletisim.html#demo">Sonuç yok<small>Bize sorun →</small></a>';
      res.classList.add('open')};
    q.addEventListener('input',render);
    q.addEventListener('keydown',e=>{const a=$$('a',res);if(!a.length)return;
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('on',i===sel))}
      if(e.key==='Enter'){e.preventDefault();(a[sel]||a[0]).click()}
      if(e.key==='Escape'){q.value='';render()}});
    document.addEventListener('click',e=>{if(!e.target.closest('.search'))res.classList.remove('open')});
  }

  // ---- Ana sayfa: sektör kartlarına bağlı hero slaytı
  const hero=$('#hero'),slides=$$('.slides .slide'),cards=$$('#sectors .sector'),sc=$('#sectors');
  if(hero&&slides.length){
    const DUR=7000;let cur=0,timer=null,paused=false;
    hero.style.setProperty('--dur',DUR+'ms');
    const go=(i,user)=>{
      cur=(i+slides.length)%slides.length;
      slides.forEach((s,k)=>{s.classList.toggle('on',k===cur);s.setAttribute('aria-hidden',k!==cur)});
      cards.forEach(c=>{const on=+c.dataset.i===cur;c.classList.remove('on');if(on){void c.offsetWidth;c.classList.add('on')}c.setAttribute('aria-pressed',on)});
      const card=cards.find(c=>+c.dataset.i===cur);
      if(card&&sc){const l=card.offsetLeft-sc.offsetLeft,r=l+card.offsetWidth;if(l<sc.scrollLeft||r>sc.scrollLeft+sc.clientWidth)sc.scrollTo({left:l-8,behavior:reduce?'auto':'smooth'})}
      restart();
    };
    const restart=()=>{clearTimeout(timer);if(!reduce&&!paused)timer=setTimeout(()=>go(cur+1),DUR)};
    cards.forEach(c=>c.addEventListener('click',()=>go(+c.dataset.i,true)));
    hero.addEventListener('mouseenter',()=>{paused=true;hero.classList.add('paused');clearTimeout(timer)});
    hero.addEventListener('mouseleave',()=>{paused=false;hero.classList.remove('paused');restart()});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else restart()});
    $$('.car-btns button').forEach(b=>b.addEventListener('click',()=>go(cur+ +b.dataset.dir,true)));
    go(0);
  }

  // ---- CNC logo şeridi
  const tr=$('#cncTrack');if(tr)tr.innerHTML+=tr.innerHTML.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"');

  // ---- PdWin vitrini (ana sayfa)
  const fb=$$('#feat button'),shots=$$('#shots img');
  if(fb.length){let fi=0,ft;const show=i=>{fi=i;fb.forEach((b,k)=>b.classList.toggle('on',k===i));shots.forEach((s,k)=>s.classList.toggle('on',k===i))};
    fb.forEach(b=>b.addEventListener('click',()=>{show(+b.dataset.i);clearInterval(ft)}));
    if(!reduce)ft=setInterval(()=>show((fi+1)%fb.length),4200)}

  // ---- Galeri (ürün sayfaları)
  $$('[data-gal]').forEach(g=>{const btn=$$('.gal-list button',g),img=$$('.screen-img img',g);
    btn.forEach((b,i)=>b.addEventListener('click',()=>{btn.forEach((x,k)=>x.classList.toggle('on',k===i));img.forEach((x,k)=>x.classList.toggle('on',k===i))}))});

  // ---- Referans sekmeleri
  $$('.tabs button').forEach(b=>b.addEventListener('click',()=>{
    $$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
    $$('.ref-grid').forEach(g=>g.hidden=g.dataset.g!==b.dataset.t);
  }));

  // ---- PenCep bandı: kelime + ekran
  const pw=$('#pcWord'),pimg=$$('#pcScr img');
  if(pw&&pimg.length&&!reduce){const W=['ölçün','çizin','fiyatlayın','3D gösterin'];let k=0;
    setInterval(()=>{k=(k+1)%W.length;pw.textContent=W[k];pimg.forEach((im,j)=>im.classList.toggle('on',j===k))},2600)}

  // ---- "Sizin dilinizde"
  const hello=$('#hello');
  if(hello&&!reduce){const H=[['Merhaba','tr','ltr'],['Hello','en','ltr'],['مرحبا','ar','rtl'],['Привет','ru','ltr']];let k=0;
    hello.style.transition='opacity .3s';
    setInterval(()=>{k=(k+1)%H.length;hello.style.opacity=0;setTimeout(()=>{hello.innerHTML=H[k][0]+'<span>.</span>';hello.lang=H[k][1];hello.dir=H[k][2];hello.style.opacity=1},300)},2200)}

  // ---- Alt sayfa gezinme çubuğu: aktif bölüm
  const sn=$$('.subnav a[href^="#"]');
  if(sn.length&&'IntersectionObserver' in window){
    const map=new Map(sn.map(a=>[a.getAttribute('href').slice(1),a]));
    const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){sn.forEach(a=>a.classList.remove('on'));const a=map.get(e.target.id);if(a)a.classList.add('on')}}),{rootMargin:'-45% 0px -50% 0px'});
    map.forEach((a,id)=>{const el=document.getElementById(id);if(el)so.observe(el)});
  }

  // ---- Demo formu: WhatsApp ya da e-posta mesajı hazırlar (sunucuya veri göndermez)
  $$('form[data-compose]').forEach(form=>{let ch='wa';const title=form.dataset.compose;
    $$('[data-ch]',form).forEach(b=>b.addEventListener('click',()=>ch=b.dataset.ch));
    form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.reportValidity();return}
      const seen={};for(const [k,v] of new FormData(form)){if(v)seen[k]=seen[k]?seen[k]+', '+v:v}
      const text=[title,...Object.entries(seen).map(([k,v])=>k+': '+v)].join('\n');
      const url=ch==='wa'?'https://wa.me/'+WA+'?text='+encodeURIComponent(text):'mailto:mail@technosoft.com.tr?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(text);
      const m=$('.fmsg',form);if(m)m.classList.add('show');window.open(url,'_blank')})});

  // ---- WhatsApp: hafta içi 09–18 (Türkiye saati) "online" mesajı
  const ONLINE_NAME='Batuhan A.',START=9,END=18;
  const fab=$('.wa-fab');let bubble=null,closed=false;
  const isOnline=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',weekday:'short',hour:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));const h=+p.hour%24;return!['Sat','Sun'].includes(p.weekday)&&h>=START&&h<END};
  const sync=()=>{if(!fab||closed)return;const on=isOnline();
    if(on&&!bubble){bubble=document.createElement('div');bubble.className='wa-bubble';bubble.innerHTML=`<span class="dot"></span>Şu an <b>${ONLINE_NAME}</b> online ve sorularınızı bekliyor<button aria-label="Kapat">×</button>`;
      $('button',bubble).addEventListener('click',()=>{closed=true;bubble.remove();bubble=null});document.body.appendChild(bubble)}
    if(!on&&bubble){bubble.remove();bubble=null}};
  setTimeout(sync,1200);setInterval(sync,60000);

  // ---- Sayaçlar + görünme animasyonu
  const fmt=n=>n.toLocaleString('tr-TR');
  const count=el=>{const end=+el.dataset.count,suf=el.dataset.suffix||'';const t0=performance.now();
    const step=t=>{const p=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(end*e))+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
    if(!reduce)$$('[data-count]',e.target).forEach(count);io.unobserve(e.target)}),{threshold:.12});
  $$('.rv').forEach(el=>io.observe(el));
})();
