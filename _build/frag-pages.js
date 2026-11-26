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

