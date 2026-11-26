// Technosoft site içeriği – tek veri kaynağı.
// Ürün ve çözüm sayfaları, ana sayfadaki slayt, menüler ve arama bu dosyadan üretilir.
// İçerik technosoft.com.tr'deki bilgilere dayanır; yeni rakam/iddia eklemeden önce doğrulayın.

const BR = {
  pvc: [['Schueco_logo.svg','Schüco'],['veka.png','Veka'],['kommerling.png','Kömmerling'],['winsa.svg','Winsa'],['egepen_logo.jpg','Egepen'],['firatpen.jpg','Fıratpen'],['asas.svg','Asaş'],['adopen-logo-bg.svg','Adopen'],['technoplst.svg','Technoplast'],['winner.svg','Winner'],['maestro.png','Maestro'],['pimatech.png','Pimatech'],['windoli-logo-de.png','Windoli'],['wintech.png','Wintech'],['euroline.png','Euroline'],['europen.svg','Europen'],['erpen.png','Erpen'],['gedizpen.svg','Gedizpen']].map(([f,n])=>['brands/pvc/'+f,n]),
  alm: [['akpa.png','Akpa'],['assan.png','Assan Alüminyum'],['asas.png','Asaş'],['aldoks.png','Aldoks'],['cuhadar.png','Çuhadar'],['ersas.png','Ersaş'],['iqalm.png','IQ Alm'],['karpenalm.png','Karpen'],['kurtoglu.png','Kurtoğlu'],['saray.png','Saray'],['zahit.png','Zahit']].map(([f,n])=>['brands/alm/'+f,n]),
  panjur: [['somfy.png','Somfy'],['aluplast.png','Aluplast'],['alenda.png','Alenda'],['alusel.png','Alusel'],['asas.png','Asaş'],['desipanjur.png','Desi Panjur']].map(([f,n])=>['brands/panjur/'+f,n]),
  cnc: [['intellimach-intel-makina-logo.png','Intellimach'],['haffner_logo.png','Haffner'],['artikon.png','Artikon'],['ozgenc.png','Özgenç'],['schtec.png','Schtec'],['kaban_logo.png','Kaban'],['murat_logo.png','Murat Makine'],['ozcelik.png','Özçelik'],['plasmak.jpg','Plasmak'],['yilmaz.png','Yılmaz Makine'],['elumatec-logo-orange.svg','elumatec'],['osman.png','O-Lima']].map(([f,n])=>['brands/'+f,n])
};

const INSTALLS = [
  ['yilmaz.png','Polat Pen · İstanbul','Yılmaz PIM 6508'],['kaban_logo.png','Salihli Pen · Manisa','Kaban SB 3011'],
  ['ozgenc.png','Uygar Pen · Isparta','Özgenç Turbo Cut 500'],['schtec.png','VYS Alüminyum · Ankara','Schtec SMC 320'],
  ['ozgenc.png','Aypen · Konya','Özgenç Turbo Cut 500'],['kaban_logo.png','Yılmaz Pen · Antalya','Kaban SB 3011'],
  ['kaban_logo.png','Aydın Yapı · Karaman','Kaban SB 3011'],['yilmaz.png','Egehan Cephe · Denizli','Yılmaz işleme merkezi']
];

// ---------------- ÜRÜNLER ----------------
const PRODUCTS = [
{ slug:'pdwin', name:'PdWin', group:'Çizim', menu:'PVC kapı pencere çizim programı', cat:'PVC çizim ve üretim platformu',
  tag:'PVC kapı ve pencere üretimini uçtan uca yöneten yeni nesil platform.',
  desc:'Siparişten çizime, tekliften kesim optimizasyonuna ve CNC işleme merkezine kadar tüm süreci tek ekrandan yönetin. 2026\'da yenilenen arayüzüyle daha sade, daha hızlı, daha güçlü.',
  facts:['80+ profil markası','9 dil','CNC entegrasyonu','Yeni sürüm · 2026'],
  hero:{img:'site/pdwin-gorsel-4.webp',alt:'PdWin pencere çizim ekranı'},
  benefits:[['draw','Parametrik 2D/3D çizim','Kasa, kanat, orta kayıt, sürme ve özel şekilli tüm doğramalar ölçüsüyle.'],['cost','Doğru maliyet','Profil, aksesuar, cam ve işçilik dahil otomatik fiyat ve teklif.'],['opt','En az fire','Cam ve profil kesiminde optimizasyon ile malzemeden tasarruf.'],['cnc','Makineye doğrudan','Üretim verisi işleme merkezine yeniden girilmeden gider.']],
  rows:[
    {t:'Kullanıcı dostu arayüz',p:'Pencere çizmek hiç olmadığı kadar kolay ve pratik. Sade tasarımı sayesinde ekibinizdeki herkes kısa sürede uyum sağlar; menüler ve araçlar hızlı erişim için düzenlenmiştir.',li:['Sık kullanılan tipleri şablon olarak kaydetme','Bina ve site işlerinde pozları saniyeler içinde çoğaltma','Klavye ve fareyle hızlı ölçü girişi'],img:'site/pdwin-gorsel-4.webp'},
    {t:'Gerçek zamanlı tasarım ve modelleme',p:'Tasarım sürecini anlık yönetin; her değişikliği anında görün. Hatalar üretime geçmeden fark edilir, zaman ve malzeme kaybı önlenir.',li:['Her değişiklik anında ekranda','Kesim listesi ve işlemler önceden görünür','Sipariş, poz ve durum tek listede'],img:'site/pdwin-gorsel-3.webp'},
    {t:'Proje planlama ve maliyet hesaplama',p:'Profil, aksesuar, cam ve işçilik dahil maliyeti otomatik hesaplayın; teklifinizi kalem kalem analiz edip PDF olarak gönderin.',li:['Kalem kalem maliyet ve kâr analizi','Müşteriye hazır PDF teklif','Siparişten üretime durum takibi'],img:'photos/pdwin-yeni-teklif-analizi.webp'},
    {t:'Esnek entegrasyon',p:'Farklı yazılım ve sistemlerle kolayca entegre olur. CAD uyumu sayesinde projelerinizi dışa aktarmak pratiktir; PenCep\'ten gelen siparişler doğrudan PdWin\'e düşer.',li:['CAD yazılımlarına dışa aktarım','Cam Kesim ve CE Yönetim ile entegre','PenCep siparişlerini yeniden girişsiz alma'],img:'site/pdwin-gorsel-5.webp'}],
  gallery:[['site/pdwin-gorsel-1.png','Giriş ekranı'],['site/pdwin-gorsel-3.webp','Sipariş yönetimi'],['site/pdwin-gorsel-4.webp','Pencere çizimi'],['photos/pdwin-yeni-teklif-analizi.webp','Teklif analizi'],['site/pdwin-gorsel-5.webp','Kesim optimizasyonu']],
  brands:'pvc', sectors:['pvc','cnc-tesisleri','bayiler','ihracat'], related:['cnc','cam-kesim','pencep','ce-yonetim'],
  note:{t:'Pd Ekstra kullanıyor musunuz?',p:'PdWin\'e yükseltme başladı. Mevcut verilerinizle geçiş ve lisans seçenekleri için bize ulaşın.'},
  faq:[['PdWin ne işe yarar?','PdWin; PVC kapı ve pencereleri ölçüsüyle çizer, teklif ve maliyet hesaplar, kesim listesi ve optimizasyon çıkarır, üretim verilerini CNC işleme merkezlerine gönderir.'],['PdWin hangi profil markalarıyla uyumlu?','Yerli ve yabancı 80\'den fazla doğrama markasının sistemleriyle çalışır.'],['Pd Ekstra kullanıyorum, PdWin\'e geçebilir miyim?','Evet. Pd Ekstra kullanıcıları PdWin\'e geçiş yapabilir. Geçiş ve lisans seçenekleri için bizimle iletişime geçin.'],['Satın almadan deneyebilir miyim?','PdWin demo sürümü yakında yayınlanacak. Bu süre içinde canlı tanıtım için bizimle iletişime geçebilirsiniz.']]},

{ slug:'pd-ekstra', name:'Pd Ekstra', group:'Çizim', menu:'PVC üretim otomasyonu', cat:'PVC üretim otomasyonu',
  tag:'Türkiye\'nin öncü PVC pencere ve kapı üretim otomasyonu.',
  desc:'Yıllardır sevilen özellikleri korunarak yenilenen arayüzüyle; çizim, teklif, finans ve stok yönetimini tek yazılımda toplar.',
  facts:['Yeni arayüz','7 alternatifli teklif','Finans ve ödeme takibi','PdWin\'e geçiş imkânı'],
  hero:{img:'photos/111-13b.webp',alt:'Pd Ekstra çizim ekranı'},
  benefits:[['draw','Klasik çizim ekranı','Sekizgen dahil her doğrama; maun, meşe kaplama, karolaj ve menfez.'],['bolt','Hızlı çizim','Şablonlar ve toplu çoğaltma ile büyük işlerde zaman kazanın.'],['cost','Teklif yönetimi','Tek doğramanın veya tüm işin teklifini 7 alternatifle sunun.'],['report','Finans ve muhasebe','Ödeme tablosu, hatırlatma ve tahsilat takibi tek tuşta.']],
  rows:[
    {t:'Yeni arayüz, daha konforlu deneyim',p:'Kullanıcılarımızın yıllardır alıştığı özellikler korunarak daha şık ve modern bir tasarıma kavuştu. Sade yapısı kullanım kolaylığını artırırken daha işlevsel bir deneyim sunar.',li:['Tanıdık iş akışı, modern görünüm','Daha az tık, daha hızlı sonuç','Farklı serilerde kasa ve orta kayıt'],img:'photos/111-13b.webp'},
    {t:'Profil kesim listesi',p:'Çizim tamamlandığında profil kesim listesi hazırdır. Tek tuşla profilleri optimize edin, atölyeye doğru listeyi gönderin.',li:['Tek tuşla profil optimizasyonu','Atölyeye hazır kesim listesi','Toplu işlerde çoğaltılan pozlar'],img:'photos/111-12b.webp'},
    {t:'Teklif analizi',p:'Müşteriye tek doğramanın ve/veya tüm işlerin teklifini, 7 alternatifle birlikte sunun; ödeme durumunu tek tuşla görün.',li:['7 alternatifli teklif','Ödemesi gelen müşterileri hatırlatma','Ödeme düşme ve durum takibi'],img:'photos/111-11b.webp'}],
  gallery:[['photos/111-13b.webp','Pd çizim ekranı'],['photos/111-12b.webp','Profil kesim listesi'],['photos/111-11b.webp','Teklif analizi']],
  videos:['Doğrama çizimi','Stok oluşturma','Köşeli doğrama çizimi','Panjur çizimi'],
  brands:'pvc', sectors:['pvc','panjur-ureticileri','bayiler'], related:['pdwin','panjur','cam-kesim','cnc'],
  note:{t:'Bir sonraki adım: PdWin',p:'Pd Ekstra kullanıcıları yenilenen PdWin\'e geçiş yapabilir. Yükseltme seçenekleri için bize ulaşın.'},
  faq:[['Pd Ekstra hâlâ destekleniyor mu?','Pd Ekstra kullanıcılarımıza destek vermeye devam ediyoruz; yeni özellikler için PdWin\'e geçişi öneriyoruz.'],['Pd Ekstra\'dan PdWin\'e geçebilir miyim?','Evet. Geçiş ve lisans seçenekleri için bizimle iletişime geçin.'],['Eğitim videoları var mı?','Evet. YouTube kanalımızda Pd Ekstra\'nın temel özelliklerinin nasıl kullanıldığını anlatan videolar bulunuyor.']]},

{ slug:'alm-win', name:'Alm Win', group:'Çizim', menu:'Alüminyum kapı pencere çizimi', cat:'Alüminyum çizim ve üretim',
  tag:'Alüminyum doğramaya özel çizim, maliyet ve üretim yazılımı.',
  desc:'Piyasadaki alüminyum markaları ve serileriyle uyumlu çalışır; ısı bariyerli profilleri, 45° ve 90° birleşimleri ve alüminyuma özel kesim kurallarını bilir.',
  facts:['Tüm alüminyum markaları','Gerçek alüminyum renkleri','Parametrik 2D/3D','CNC aktarımı'],
  hero:{img:'photos/112-3b.jpg',alt:'Alm Win çizim ekranı'},
  benefits:[['draw','Çizim gücü','İhtiyacınıza göre her doğrama tipini çizin ve detaylandırın.'],['palette','Gerçek renkler','Orijinal alüminyum renkleriyle gerçekçi müşteri görselleri.'],['opt','Optimizasyon','Malzeme kullanımını en verimli şekilde planlayın.'],['layers','Tüm markalar ve seriler','Hangi sistemi kullanırsanız kullanın, kolayca entegre olun.']],
  rows:[
    {t:'Tüm alüminyum profil sistemleriyle uyumlu',p:'Isı bariyerli profiller, 45° ve 90° birleşimler, eşik ve aksesuarlar alüminyuma özel kurallarla hesaplanır. PVC mantığıyla değil, alüminyumun diliyle çalışır.',li:['Isı bariyerli profil desteği','Birleşim ve aksesuar kuralları','Yerli ve yabancı sistemler'],img:null},
    {t:'Parametrik 2D/3D çizim ve gerçek renkler',p:'Pencere, kapı, sürme ve cephe doğramalarını parametrik olarak çizin. Gerçek alüminyum renkleriyle müşterinize karar verdiren görseller sunun.',li:['Parametrik çizim','Gerçek renk paleti','Müşteriye hazır görsel'],img:'photos/112-3b.jpg'},
    {t:'Fire dahil maliyet, optimizasyon ve CNC',p:'Profil, aksesuar, işçilik ve fire dahil detaylı maliyet analizi yapın; profil kesiminde maksimum verim alın ve üretim verisini işleme merkezlerine doğrudan gönderin.',li:['Detaylı maliyet ve teklif','Profil kesim optimizasyonu','İşleme merkezine doğrudan aktarım'],img:null}],
  brands:'alm', sectors:['aluminyum','dis-cephe','cnc-tesisleri'], related:['cnc','cam-kesim','ce-yonetim','pdwin'],
  faq:[['Alm Win ne işe yarar?','Alüminyum kapı ve pencereleri ölçüsüyle çizer, teklif ve maliyet hesaplar, kesim listesi, optimizasyon ve üretim raporları hazırlar, verileri CNC işleme merkezlerine aktarır.'],['PVC programından farkı ne?','Alüminyumda profil birleşimleri, ısı bariyerli profiller, aksesuarlar ve kesim kuralları PVC\'den farklıdır. Alm Win bu kurallara göre geliştirilmiştir.'],['Hangi alüminyum markalarıyla çalışır?','Piyasadaki tüm alüminyum markaları ve serileriyle uyumlu olarak tasarlanmıştır.'],['Satın almadan görebilir miyim?','Evet. Canlı tanıtım ve demo için bizimle iletişime geçin.']]},

{ slug:'cnc', name:'CNC İşleme Merkezi', short:'CNC', group:'Üretim', menu:'Tüm makine markalarıyla uyumlu', cat:'Profil ve işleme merkezi yazılımı',
  tag:'Tüm makine markalarının tüm modelleriyle uyumlu CNC yazılımı.',
  desc:'PVC ve alüminyum doğrama üreten fabrikalar için geliştirildi. Çizimden gelen işlemleri profil üzerinde önceden görün, en az fireyle işleme merkezine sorunsuz aktarın.',
  facts:['Her marka','Her model','PVC ve alüminyum','Önizlemeli aktarım'],
  hero:null,
  benefits:[['cnc','Her marka','Sektördeki yerli ve yabancı tüm makine markalarıyla uyumlu.'],['layers','Her model','Makine markalarının tüm modelleriyle çalışır.'],['clock','Zaman kazandırır','Kurulumda zaman kazandırır, üretimin uzun süre durmasını önler.'],['leaf','İsrafı önler','Ayar denemeleriyle vakit ve profil harcamazsınız.']],
  rows:[
    {t:'İşlemleri göndermeden önce görün',p:'Profil üzerinde yapılacak delme, frezeleme ve kesim işlemlerini makineye göndermeden önce ekranda görün; hatalı işlem ve profil sarfiyatının önüne geçin.',li:['Profil üzerinde işlem önizleme','Hatalı kesimin önlenmesi','PdWin ve Alm Win\'den doğrudan veri'],img:null},
    {t:'Kurulumda üretim durmaz',p:'Tüm makinelerle uyumlu olduğu için kurulum hızlıdır; ayarlamalarla vakit ve profil kaybetmeden üretime devam edersiniz.',li:['Hızlı devreye alma','Makine değişse de aynı yazılım','Türkiye genelinde referans kurulumlar'],img:null}],
  brands:'cnc', installs:true, sectors:['cnc-tesisleri','pvc','aluminyum'], related:['pdwin','alm-win','cam-kesim','pd-ekstra'],
  faq:[['Hangi makinelerle çalışır?','Technosoft CNC yazılımı, yerli ve yabancı tüm makine markalarının tüm modelleriyle uyumludur.'],['Çizim programımla bağlantılı mı?','Evet. PdWin ve Alm Win\'de çizilen pozların işlemleri doğrudan işleme merkezine gönderilir.'],['Referans kurulumlarınızı görebilir miyim?','Evet. Farklı marka ve model işleme merkezlerindeki uygulamalarımızı ve videolarımızı paylaşabiliriz.']]},

{ slug:'cam-kesim', name:'Cam Kesim Optimizasyonu', short:'Cam Kesim', group:'Üretim', menu:'Daha az fire, daha çok kâr', cat:'Cam kesim ve yerleşim optimizasyonu',
  tag:'Pencere camında maksimum verim, minimum fire.',
  desc:'Kapı ve pencere camlarının kesimi ve yerleşimi için gelişmiş algoritmalarla çalışan optimizasyon yazılımı. PdWin veya Alm Win ile entegre ya da bağımsız kullanılabilir.',
  facts:['PdWin ile entegre','Alm Win ile entegre','Bağımsız kullanım','Gelişmiş algoritmalar'],
  hero:null,
  benefits:[['leaf','Verimlilik','Minimum fireyle maksimum verim; düşük üretim maliyeti.'],['opt','Hassas kesim','Her kesimde yüksek doğruluk ve mükemmel uyum.'],['users','Kullanıcı dostu','Kolay ve hızlı kullanım, özelleştirilebilir seçenekler.'],['clock','Zaman kazandırır','Otomatik optimizasyon süreçleriyle kısa üretim süresi.']],
  rows:[
    {t:'Çizimden gelen ölçüler doğrudan optimizasyonda',p:'PdWin (PVC) veya Alm Win (alüminyum) ile entegre çalışarak cam ölçülerini yeniden girmeden optimize eder; isterseniz bağımsız olarak da kullanabilirsiniz.',li:['PdWin ve Alm Win entegrasyonu','Bağımsız kullanım seçeneği','Elle liste hazırlamaya son'],img:null},
    {t:'Daha az fire, daha çevre dostu üretim',p:'Levha başına daha fazla parça yerleştirerek malzeme israfını azaltın; zaman ve maliyet tasarrufu sağlarken üretiminizi daha verimli ve çevre dostu hale getirin.',li:['Levha başına daha fazla parça','Daha az cam atığı','Planlanabilir üretim süreleri'],img:null}],
  sectors:['cam-atolyeleri','pvc','aluminyum'], related:['pdwin','alm-win','cnc','ce-yonetim'],
  faq:[['Çizim programı olmadan kullanabilir miyim?','Evet. Cam Kesim Optimizasyonu bağımsız olarak da kullanılabilir.'],['Hangi programlarla entegre?','PdWin (PVC) ve Alm Win (alüminyum) ile entegre çalışır.']]},

{ slug:'panjur', name:'Panjur Çizim Yazılımı', short:'Panjur', group:'Çizim', menu:'Panjur çizim ve üretim', cat:'Panjur çizim ve üretim yazılımı',
  tag:'Panjur çiziminin ötesinde, komple bir üretim yazılımı.',
  desc:'Mono blok veya dışa takılan panjurları çizin, kesim listesini alın, maliyet ve teklifinizi hazırlayın, stok hareketlerinizi takip edin.',
  facts:['Mono blok ve dışa takma','Stok yönetimi','Maliyet ve teklif','PdWin ile uyumlu'],
  hero:{img:'photos/114-3b.jpg',alt:'Panjur çizim ekranı'},
  benefits:[['bolt','Pratik','PdWin ile çizdiğiniz doğramalara kolayca panjur ekleyin.'],['draw','Kullanışlı','Panjur özelliklerini kolayca değiştirerek modifiye edin.'],['opt','Optimizasyon ve stok','Minimum atık, anlık stok hareketi takibi.'],['report','Finansal yönetim','Müşteri ve tedarikçi ödeme tabloları.']],
  rows:[
    {t:'Tasarım ve üretim',p:'Mono blok veya dışa takılan panjurların üretimi için uygundur. Pratik arayüzü ile panjurları kolayca çizebilir, kesim listelerini alabilirsiniz.',li:['Mono blok ve dışa takma panjur','Doğramaya panjur ekleme','Kesim listesi'],img:'photos/114-3b.jpg'},
    {t:'Maliyet, teklif ve stok yönetimi',p:'Üretim maliyetlerinizi detaylı analiz ederek bütçenizi kontrol altında tutun; teklifleri kolayca hazırlayın ve stoklarınızdaki hareketleri anlık izleyin.',li:['Detaylı maliyet analizi','Hızlı teklif','Anlık stok takibi'],img:null}],
  brands:'panjur', sectors:['panjur-ureticileri','pvc'], related:['pdwin','pd-ekstra','cam-kesim','cnc'],
  faq:[['Doğramayla birlikte çizebilir miyim?','Evet. PdWin ile çizdiğiniz doğramalara kolayca panjur ilave edebilirsiniz.'],['Hangi panjur tipleri destekleniyor?','Mono blok ve dışa takılan panjurlar desteklenir.']]},

{ slug:'ce-yonetim', name:'CE Yönetim Yazılımı', short:'CE Yönetim', group:'Üretim', menu:'TS EN 14351-1 dokümantasyonu', cat:'CE dokümantasyon yazılımı',
  tag:'TS EN 14351-1 uyumlu CE dokümantasyonu, ek iş yükü olmadan.',
  desc:'Kapı ve pencere üreten firmaların AB standartlarında dokümantasyon yapabilmesi için geliştirildi. Takibi zorunlu bilgi ve formları pratik biçimde düzenleyin.',
  facts:['TS EN 14351-1','AB ihracatı','ISO belgelerine destek','Pratik kullanım'],
  hero:null,
  benefits:[['shield','Yasal zorunluluk','Yasal yükümlülüklerinizi yerine getirmenizi sağlar.'],['globe','Avrupa\'ya açılın','AB ülkelerine ihracatta avantaj sağlar.'],['cost','Kalite standartları','ISO gibi sertifikalar için gerekli belgeleri oluşturun.'],['bolt','Pratik kullanım','Kolay arayüzüyle ilave iş yükü yaratmaz.']],
  rows:[
    {t:'Zorunlu bilgi ve formlar tek yerde',p:'TS EN 14351-1 çerçevesinde takibi zorunlu bilgileri ve formları tek yazılımda düzenleyin; denetimlerde aradığınız belgeye hemen ulaşın.',li:['Standarda uygun formlar','Düzenli belge arşivi','Denetime hazır dokümantasyon'],img:null},
    {t:'İhracatta avantaj',p:'Avrupa Birliği standartlarını fabrikanıza taşıyın. Doğru dokümantasyon, AB pazarına açılmanın ilk adımıdır.',li:['AB standartlarında dokümantasyon','Kalite sertifikalarına hazırlık','Üretimle uyumlu kayıtlar'],img:null}],
  sectors:['ihracat','pvc','aluminyum'], related:['pdwin','alm-win','cam-kesim','cnc'],
  faq:[['Hangi standardı kapsıyor?','TS EN 14351-1 kapı ve pencere standardı çerçevesindeki zorunlu bilgi ve formları kapsar.'],['Kimler kullanmalı?','Kapı ve pencere üreten, özellikle AB ülkelerine ihracat yapan veya yapmayı hedefleyen tüm firmalar.']]},

{ slug:'pencep', name:'PenCep', group:'Mobil', menu:'Sahada ölçü, çizim ve teklif', cat:'Mobil ölçü, çizim ve teklif',
  tag:'Sahada ölçün, çizin, teklifi müşterinin yanında verin.',
  desc:'Telefon ve tabletler için 3D olarak geliştirilmiş hızlı çizim ve teklif uygulaması. İnternet olmadan çalışır; bağlantı kurulduğunda veriyi aktarır, onaylanan siparişi PdWin\'e gönderir.',
  facts:['Android','iOS yakında','Çevrimdışı çalışır','4 dil'],
  hero:{phones:['pencep/05-lazer-ile-olcum.webp','pencep/01-cizim-ekrani.webp']},
  benefits:[['clock','Zaman kazandırır','Anında doğrama çizer, fiyat verirsiniz.'],['globe','Özgürlük kazandırır','Her zaman, her yerde çizim ve teklif.'],['users','Müşteri kazandırır','Hızlı teklifle müşteri memnuniyeti.'],['shield','Prestij sağlar','Logolu PDF teklifle güçlü firma imajı.']],
  rows:[
    {t:'01 · Ölçün ve çizin',p:'Lazer metreden ya da kameradan gelen ölçüyle PVC pencere, kapı, sürme ve diğer doğramaları kolayca çizin.',li:['Bluetooth lazer metre','Kamerayla ölçüm (LiDAR\'lı cihazlar)','Elle hızlı giriş'],phone:'pencep/01-cizim-ekrani.webp'},
    {t:'02 · 3 boyutlu görüntüleyin',p:'Meşe, maun gibi kaplama renkleri ve 3D görüntüleme sayesinde müşteriniz ne aldığını görsün.',li:['Kanatları açılıp kapanan 3D','Kaplama ve renkler','Müşteriye anında gösterim'],phone:'pencep/02-3b-gorunum.webp'},
    {t:'03 · Teklif hazırlayın',p:'Çizdiğiniz doğramanın bayi veya müşteri fiyat teklifini markanızın verisiyle anında oluşturun.',li:['Profil kodu ve ısı değeri','İskonto, montaj, KDV ayrı','PDF ve WhatsApp ile paylaşım'],phone:'pencep/03-poz-analizi-fiyatli.webp'},
    {t:'04 · Verileri aktarın',p:'İnternet bağlantısı olmasa da çalışır; bağlantı sağlandığında veri aktarımı yapar ve onaylanan siparişi PdWin\'e gönderir.',li:['Çevrimdışı çalışma','Otomatik veri aktarımı','PdWin\'e tek dokunuş'],phone:'pencep/05-lazer-ile-olcum.webp'}],
  sectors:['bayiler','pvc','ihracat'], related:['pdwin','pd-ekstra','cnc','cam-kesim'],
  store:true,
  faq:[['Hangi cihazlarda çalışır?','Android telefon ve tabletlerde yayında; iPhone ve iPad sürümü yakında.'],['İnternet gerekli mi?','Hayır. Çevrimdışı çalışır; bağlantı kurulduğunda verileri aktarır.'],['Hangi dilleri destekliyor?','Türkçe, İngilizce, Arapça ve Rusça.']]}
];

// ---------------- ÇÖZÜMLER (SEKTÖRLER) ----------------
const SECTORS = [
{ slug:'pvc', name:'PVC Kapı & Pencere Üreticileri', line:'PdWin · Pd Ekstra', icon:'draw',
  title:'PVC doğrama üretiminizi çizimden CNC\'ye tek veriyle yönetin.',
  text:'Sipariş, çizim, teklif ve kesim PdWin\'de; işleme merkezine aktarım CNC yazılımında. Bir kez girilen veri tüm üretim boyunca aynı kalır.',
  pains:[['Aynı poz ofiste defalarca çiziliyor','PdWin\'de bir kez çizilen poz teklif, kesim listesi ve CNC\'ye aynı veriyle gider.'],['Teklifler gecikiyor, fiyatlar tutarsız','Profil, aksesuar, cam ve işçilik dahil otomatik maliyet; PenCep ile sahada anında teklif.'],['Fire ve hatalı kesim kâr yiyor','Profil ve cam kesim optimizasyonu; işlemlerin makineye gönderilmeden önizlenmesi.']],
  stack:[['pdwin','Çizim, teklif ve üretim yönetimi'],['cnc','İşleme merkezine hatasız aktarım'],['cam-kesim','Cam kesiminde minimum fire'],['pencep','Sahada ölçü ve anında teklif'],['ce-yonetim','CE dokümantasyonu'],['pd-ekstra','Klasik üretim otomasyonu']],
  brands:'pvc'},
{ slug:'aluminyum', name:'Alüminyum Sistem Üreticileri', line:'Alm Win', icon:'layers',
  title:'Alüminyuma özel kurallarla çizin, fiyatlayın ve kesin.',
  text:'Isı bariyerli profillerden sürme ve cephe doğramalarına kadar; Alm Win alüminyumun diliyle çalışır, CNC yazılımı işleme merkezine taşır.',
  pains:[['PVC mantığıyla çalışan yazılımlar yetersiz kalıyor','Alm Win; ısı bariyerli profiller, 45°/90° birleşimler ve alüminyuma özel kesim kurallarıyla geliştirildi.'],['Müşteri rengi ve görünümü hayal edemiyor','Gerçek alüminyum renkleriyle gerçekçi görseller; karar süresi kısalır.'],['Profil pahalı, fire maliyetli','Fire dahil detaylı maliyet ve profil kesim optimizasyonu.']],
  stack:[['alm-win','Alüminyum çizim, maliyet ve rapor'],['cnc','Alüminyum işleme merkezine aktarım'],['cam-kesim','Cam optimizasyonu'],['ce-yonetim','CE dokümantasyonu']],
  brands:'alm'},
{ slug:'cam-atolyeleri', name:'Cam Atölyeleri', line:'Cam Kesim Optimizasyonu', icon:'glass',
  title:'Her levhadan daha fazla parça, daha az fire.',
  text:'Gelişmiş algoritmalarla cam kesimi ve yerleşimi; PdWin ve Alm Win\'den gelen ölçülerle yeniden giriş olmadan.',
  pains:[['Levha başına fire yüksek','Gelişmiş algoritmalar levhaya daha fazla parça yerleştirir, israfı azaltır.'],['Kesim listesi elle hazırlanıyor','PdWin veya Alm Win\'den gelen cam ölçüleri doğrudan optimizasyona girer.'],['Yoğun dönemde planlama zorlaşıyor','Otomatik optimizasyon üretim süresini kısaltır, planı öngörülebilir kılar.']],
  stack:[['cam-kesim','Cam kesim ve yerleşim optimizasyonu'],['pdwin','PVC doğramadan cam ölçüleri'],['alm-win','Alüminyum doğramadan cam ölçüleri']]},
{ slug:'cnc-tesisleri', name:'CNC\'li Üretim Tesisleri', line:'CNC İşleme Merkezi', icon:'cnc',
  title:'Hangi makineyi kullanırsanız kullanın, çizim doğrudan işleme merkezine.',
  text:'Yerli ve yabancı tüm makine markalarının tüm modelleriyle uyumlu CNC yazılımı; işlemleri göndermeden önce profil üzerinde görün.',
  pains:[['Her makine için ayrı yazılım ve ayar','Tüm marka ve modellerle uyumlu tek yazılım.'],['Kurulumda üretim duruyor','Uyumlu yapı sayesinde hızlı devreye alma, uzun duruş yok.'],['Ayar denemeleri profil harcıyor','İşlemler profil üzerinde önceden görülür, deneme israfı biter.']],
  stack:[['cnc','Profil ve işleme merkezi yazılımı'],['pdwin','PVC çizimden işlem verisi'],['alm-win','Alüminyum çizimden işlem verisi']],
  brands:'cnc', installs:true},
{ slug:'panjur-ureticileri', name:'Panjur Üreticileri', line:'Panjur Çizim Yazılımı', icon:'blinds',
  title:'Panjuru doğramayla birlikte çizin, üretin ve fiyatlayın.',
  text:'Mono blok veya dışa takılan panjurlar için çizim, kesim listesi, maliyet, teklif ve stok yönetimi tek yazılımda.',
  pains:[['Panjur ayrı bir programda çiziliyor','PdWin ile çizdiğiniz doğramaya panjuru kolayca ekleyin.'],['Stok takibi elle yapılıyor','Stok hareketlerini anlık izleyin, eksik malzemeyle üretime girmeyin.'],['Ödeme takibi dağınık','Müşteri ve tedarikçi ödemeleri için detaylı tablolar.']],
  stack:[['panjur','Panjur çizim ve üretim'],['pdwin','Doğrama ile birlikte çizim'],['pd-ekstra','Klasik üretim otomasyonu']],
  brands:'panjur'},
{ slug:'bayiler', name:'Bayiler & Satış Ekipleri', line:'PenCep mobil', icon:'phone',
  title:'Teklifi müşterinin yanında verin, siparişi fabrikaya hatasız iletin.',
  text:'PenCep ile sahada ölçü, 3D çizim ve logolu PDF teklif; onaylanan sipariş PdWin\'e tek dokunuşla.',
  pains:[['Ölçü defterde, teklif günler sonra','PenCep ile sahada ölçü, çizim ve PDF teklif aynı ziyarette.'],['Her temsilci farklı fiyat veriyor','Tüm ekip aynı marka verisi ve fiyat kurallarıyla teklif verir.'],['Sipariş fabrikada yeniden giriliyor','Onaylanan sipariş PdWin\'e yeniden giriş olmadan aktarılır.']],
  stack:[['pencep','Sahada ölçü, çizim ve teklif'],['pdwin','Fabrikada sipariş ve üretim']]},
{ slug:'ihracat', name:'İhracat Yapan Üreticiler', line:'CE Yönetim · 9 dil', icon:'globe',
  title:'Avrupa standartlarında belgeleyin, dünyaya kendi dilinde satın.',
  text:'CE Yönetim ile TS EN 14351-1 dokümantasyonu; 9 dile çevrilmiş yazılımlar ve 80+ yerli ve yabancı profil sistemi.',
  pains:[['CE belgeleri ek iş yükü yaratıyor','CE Yönetim, zorunlu bilgi ve formları pratik biçimde tek yerde toplar.'],['Yabancı ekip ve müşterilerle dil engeli','Yazılımlarımız 9 dilde; PenCep Türkçe, İngilizce, Arapça ve Rusça.'],['Farklı ülkelerin profil sistemleri','80\'den fazla yerli ve yabancı profil markasının verisi hazır.']],
  stack:[['ce-yonetim','CE dokümantasyonu'],['pdwin','Çok dilli üretim yazılımı'],['alm-win','Alüminyum sistemler'],['pencep','4 dilde mobil teklif']]},
{ slug:'dis-cephe', name:'Dış Cephe Firmaları', line:'Alm Win · Firmaya özel', icon:'building',
  title:'Cephe projelerinde alüminyum doğramayı tek platformda yönetin.',
  text:'Parametrik alüminyum çizimden işleme merkezine, proje bazlı üretim ve montaj takibine kadar; büyük projeler için firmaya özel çözümler.',
  pains:[['Büyük projelerde yüzlerce poz','Parametrik çizim, şablonlar ve toplu çoğaltma ile hızlı proje hazırlığı.'],['Proje ve montaj takibi dağınık','Siparişten montaja her aşamanın izlendiği firmaya özel takip sistemleri.'],['Yoğun profil işleme','CNC yazılımıyla işleme merkezine hatasız ve hızlı aktarım.']],
  stack:[['alm-win','Alüminyum cephe doğraması'],['cnc','İşleme merkezine aktarım'],['cam-kesim','Cam optimizasyonu'],['custom','Firmaya özel üretim ve montaj takibi']]}
];

module.exports={BR,INSTALLS,PRODUCTS,SECTORS};
