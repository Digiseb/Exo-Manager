# Exo-Manager – Oyun Rehberi ve Belgeler

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · **Türkçe** · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Bu rehber Exo-Manager'ı nasıl oynayacağını, hangi kuralların geçerli olduğunu ve arayüzün nasıl düzenlendiğini anlatır.

![Başlık görseli: Kepler-442 b üzerinde bir gece kolonisi](../images/titelbild.jpg)

## 1. Oyunun amacı

Yabancı bir gezegende bir koloni yönetirsin. Açlık, su kıtlığı, oksijen kıtlığı, enerji kıtlığı, hastalıklar ve yabani hayvanlarla mücadele ederken yerleşimin turdan tura büyür.

- **Kampanya:** sırayla açılan üç görev.
  - **İniş** (öğretici): hedef 60 sakin, arazi, yataklar ve bağlantılara kısa bir giriş.
  - **Çıkış:** hedef 75 sakin, hazır binalar ve bir çitle başlar.
  - **Dayanıklılık:** hedef 90 sakin, zor koşullarda büyük bir koloni.
- **Serbest oyun:** görev hedefi olmayan kum havuzu. 100 sakinden itibaren hedefe ulaşılmış sayılır, ama inşa etmeye devam edebilirsin.
- **Çok oyunculu:** ortak bir gezegende 2–4 oyuncu. Tur sayısı oyun modundan gelir (Hızlı 8, Standart 16, Zor 24) Ardından birlikte oynarsınız ve tek bir kazanan yoktur.

Bir görev, hedef nüfusa ulaşıldığında kazanılır. Hiç sakin kalmadığında kaybedilir.

## 2. Başlangıç ekranı

Başlangıç ​​ekranı küçük bir "Hoş Geldiniz" ile açılır. Daha sonra dil butonları (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Arapça ve İbranice ile arayüz sağdan sola doğru çalışır. Tarayıcı desteklenen bir dil bildirmiyorsa varsayılan olarak İngilizce seçilir.

Ardından üç seçenekten birini seç:

- **Yeni tek oyunculu oyun:** yeni bir koloni kurulumunu açar. Orada adını ve koloni adını belirler, serbest oyun için bir gezegen ve oyun modu seçer, kampanyayı ya da serbest oyunu başlatırsın. Hesap yoksa önce giriş veya hesap oluşturma görünür.
- **Tek oyunculu devam et:** otomatik kayıt ve hesap başına en fazla 10 kendi kayıt yeriyle kayıtlı oyunlarını açar. Oyun neredeyse her işlemden sonra otomatik kaydedilir. „Kaydet“ ile kendi yerini oluşturursun. Hesap yoksa önce giriş görünür.
- **Çok oyunculu mod:** çok oyunculu sayfayı açar. Orada bir oda oluşturur veya oda koduyla katılırsın. Oda oluştururken oyun modunu ev sahibi seçer. Yayımlanan web sitesinde çok oyunculu mod kendi sunucun olmadan çalışır; yerelde `node server.js` gerekir.

Daha fazla bilgi:

- **Hesaplar:** hesap oluştur ya da kullanıcı adı ve kodla giriş yap. Kod bir kez gösterilir ve şifre olarak çalışır. Onu güvende tut. Hesaplar ve kayıtlar yalnızca tarayıcıda (localStorage) bulunur. Tarayıcı verilerini silersen onlar da gider. Çok oyunculu mod hesap gerektirmez.
- **Kampanya:** ilerlemeyle birlikte görev listesi. Bir görev ancak öncekisi kazanıldıktan sonra açılır.
- **Oyun modu:** serbest oyunda ve çok oyunculu modda Hızlı, Standart veya Zor seçersin. Mod başlangıç kaynaklarını ve tüketimi, çok oyunculu modda ayrıca tur sayısını belirler; kampanyanın sabit değerleri vardır.
- **Başlangıç sayfasında rehber:** dil seçimi ile üç oyun seçeneği arasındaki „Oyun rehberini oku“ düğmesi rehberi seçilen dilde açar ve bir oyun başlatmaz.
- **Oyunda rehber:** üst çubuktaki „Rehber“ düğmesi oyun rehberini seçilen dilde açar ve oyundan çıkmaz. „Kapat“, `Esc` veya yanına tıklayarak kapat.
- **Dil:** başlangıç ekranı 44 dil düğmesi gösterir; Arapça ve İbranice ile arayüz sağdan sola doğru çalışır. Oyunda dili sağ üstte değiştirirsin. "Geri" herhangi bir alt pencereden başlangıç ekranına döner.

## 3. Gezegenler

Her gezegenin kendi arazisi, kendi yatakları ve kendi su kaynağı vardır.

| Gezegen | Atmosfer | Su | Hayvanlar | Özellikler |
| --- | --- | --- | --- | --- |
| Kepler-442 b | ince, oksijenli | buz | evet | rüzgar türbinleri çalışır, çit gerekir, dengeli yataklar |
| Gaia-7 | solunabilir | göletler | evet | gölet karelerinde gölet pompaları, biraz daha zengin yataklar, daha az krater |
| Erebus-9 | yoğun, oksijensiz | derin kuyular | hayır | derin kuyu pompaları, çok krater, zengin cevher yatakları, çit gerekmez |
| Nyx-4 | yok | buz | hayır | rüzgar türbinleri kilitli, enerji yalnızca üsten ve güneş panellerinden gelir, zengin silikon yatakları, çit gerekmez |

Arazi türleri: **kaya**, **regolit**, **kum**, **krater** ve Gaia-7'de **gölet**. Kraterler her zaman kilitlidir. Yataklar **cevher**, **silikon** ve **buz**dur (yalnızca buz gezegenlerinde). Her yatağın üzerine yalnızca bir kez inşa edilebilir; haritadaki yatak sayısı sınırlıdır.

## 4. Kontroller

- **Fare veya parmak:** inşa çubuğunda bir kategori seç, ardından bir inşa kartına tıkla, sonra haritada bir kareye tıkla. Mevcut bir binaya tıklamak bina bilgisini açar.
- **İptal:** `Esc` veya aynı inşa kartına bir kez daha tıklamak.
- **Kısayol tuşları:** `1` ile `6` açık kategorinin inşa kartlarını seçer. `N` sonraki turu başlatır.
- **Klavyeyle harita:** haritayı odaklamak için `Tab` tuşuna bas, imleci taşımak için ok tuşlarını, kareye inşa etmek veya kareyi seçmek için `Enter` ya da `Space` tuşlarını kullan. Haritaya her yerden dönmek için `M` tuşuna bas veya „Haritaya git“ düğmesini kullan.
- **Ekran okuyucu ve odak:** `Tab` tüm düğmelere, alanlara ve haritaya ulaşır; ilk odak „Ana içeriğe geç“tir. Görünür odak çerçeveleri mevcut konumu gösterir. İlerleme çubukları, durum iletileri ve harita imlecinin altındaki kare ekran okuyucular için etiketlenmiştir. Harita odak aldığında ve her imleç hareketinde kare ayrı bir duyuruyla okunur. Gezegen ve bina kategorileri ok tuşlarıyla değiştirilebilir.
- **Mobil:** dar ekranlarda inşa çubuğu doğrudan haritanın altında durur; denge ve kenar çubuğu onun altında gelir. Metinler ve düğmeler daha iyi okunabilirlik ve dokunmatik kullanım için daha büyüktür. Öğreticide (İniş görevi) öğretici asistanı dar ekranlarda doğrudan haritanın altında, harita ile inşa çubuğu arasında yer alır; geniş ekranlarda kenar çubuğunda kalır.
- Kısayol tuşları yalnızca süren bir oyunda çalışır ve bir giriş alanına yazarken çalışmaz.
- **Harita yakınlaştırma ve kaydırma:** Harita 22 × 18 karedir; 100 %'de 16 × 12 kare görürsün ve haritada gezinmen gerekir. Fare tekerleği, iki parmak hareketi veya `+` ve `−` tuşlarıyla haritaya yakınlaşıp uzaklaşabilirsin (300 %'e kadar). Görünümü taşımak için farenin sol, sağ veya orta tuşunu (ya da bir parmağını) basılı tutarak sürükle; bu 100 %'de de çalışır. Haritanın üst, alt, sol ve sağ kenarındaki saydam ok düğmeleri haritayı birer kare kaydırır. Haritanın sağ alt köşesindeki düğmeler yakınlaştırmayı gösterir ve bir tıklamayla 100 %'e döndürür (`0` tuşu).

## 5. Bir turun sırası

Bir tur, „Sonraki tur“a bastığında veya `N` yazdığında sabit bir sırayla işler:

1. Binalar hammadde, enerji ve su üretir ve tüketir.
2. Yiyecek ve oksijen tüketilir; kıtlıklar memnuniyeti ve sağlığı düşürür. İlaç yalnızca enfeksiyonlarda tüketilir.
3. Olaylar olabilir (hayvan saldırıları, enfeksiyonlar, beklenmedik kazançlar).
4. Doğumlar ve yetişkinliğe erişme: çocuklar 3 tur sonra yetişkin olur ve ardından aile kurar.
5. Bakım: her bina iki turda bir 1 metal öder, dönüşümlü olarak: binaların yarısı bu turda, diğer yarısı sonraki turda öder. Metal olmadan bina yıpranır ve % 0'da harabe olur.
6. Tur bir artar.

Sağdaki **tahmin** ve **denge**, turdan önce ne olacağını gösterir. Haritanın altındaki ipucu satırı hataları ve sonuçlarını açıklar.

## 6. Hammaddeler ve göstergeler

**Oyun modları (serbest oyun ve çok oyunculu):** mod, başlangıç kaynaklarını ve kişi başına tüketimi ölçekler. Tur sayısı yalnızca çok oyunculu modda geçerlidir; serbest oyunda tur sınırı yoktur. Kampanya sabit değerler kullanır.

| Mod | Turlar (çok oyunculu) | Başlangıç kaynakları | Kişi başına tüketim |
| --- | --- | --- | --- |
| Hızlı | 8 | ×1.5 (270 O₂, 390 yiyecek, 360 su, 120 enerji, 90 metal, 12 yarı iletken) | ×1.0 |
| Standart | 16 | ×1.0 (180 O₂, 260 yiyecek, 240 su, 80 enerji, 60 metal, 8 yarı iletken) | ×0.6 |
| Zor | 24 | ×0.8 (144 O₂, 208 yiyecek, 192 su, 64 enerji, 48 metal, 6 yarı iletken) | ×0.6 |

Başlangıç kaynak katsayısı ilaç, cevher, silikon ve buz için de geçerlidir (Standart: 4 / 2 / 2 / 2). Kişi başına tüketim yiyecek, su ve oksijen için geçerlidir ve yukarı yuvarlanır; bina bakımı ve yaşam modüllerinin tüketimi değişmez. Kampanya ×1.0 kullanır.

- **O₂ (oksijen):** her sakin tur başına 1 O₂ solur (mod katsayısıyla çarpılır) ve her yaşam modülü fazladan 1 O₂ ister. Stok 0'a düşerse bir sakin ölür.
- **Yiyecek:** yetişkinler tur başına 2, çocuklar 1 yiyecek yer (mod katsayısıyla çarpılır). Kıtlık memnuniyeti ve sağlığı düşürür.
- **Su:** yetişkinler tur başına 2, çocuklar 1 su ister (mod katsayısıyla çarpılır). Su yalnızca üsteki ve bağlı yaşam modüllerindeki sakinlere ulaşır. Her yaşam modülü 1 su ister; seralar ve klinikler de su tüketir. Su yetmezse önce insanlara, sonra konutlara, sonra seralara ve kliniklere verilir.
- **Enerji:** üs tur başına 20 enerji sağlar. Enerji kıtlığında tesisler yarım güçle çalışır.
- **İlaç ve sağlık:** klinik ilaç üretir ve sağlığı yükseltir. İlaç enfeksiyonlara karşı korur.
- **Cevher, silikon, buz:** madenlerde ve buz çıkarıcıda çıkarılır; izabe fırınında, yarı iletken fabrikasında ve su tesisinde işlenir.
- **Metal ve yarı iletkenler:** neredeyse tüm binalar ve onarımlar için yapı malzemesidir.
- **Atık su ve atık:** atık su insanlardan ve konutlardan, atık insanlardan ve çalışan tesislerden gelir. Çok fazla atık su enfeksiyon riskini, çok fazla atık hijyenin düşmesini sağlar.

## 7. Binalar

Binalar oynayarak açılır: başlangıçta yalnızca oksijen habitatı açıktır (artı bağlantı karoları). İlk inşa sonraki binaları açar; bir harabe kilidi geri kapatmaz. Oksijen Modülü → Yaşam Modülü, Sera, Güvenlik Çiti, Güneş Paneli, Su Tesisi, Buz Çıkarıcı/Derin Kuyu Pompası/Gölet Pompası; Güneş Paneli → Rüzgar Türbini; Yaşam Modülü → Cevher Madeni; Cevher Madeni → Silikon Ocağı, İzabe Fırını; Silikon Ocağı + İzabe Fırını → Yarı İletken Fabrikası; Yaşam Modülü + Sera → Klinik ve Laboratuvar; Su Tesisi + Yaşam Modülü → Atık Su Tesisi; Sera + Su Tesisi → Geri Dönüşüm İstasyonu; Yarı İletken Fabrikası + Klinik ve Laboratuvar → Research Lab.

Üs dışındaki tüm binalar üsse bağlantı ister. Üssün veya bağlı bir binanın hemen yanındaki binalar otomatik olarak bağlanır. Boşluklar için **bağlantı kareleri** (2 metal) döşersin. Bir bağlantı karesi yol, elektrik kablosu ve su borusunu birlikte taşır. Binalar bağlantıyı iletir. Binalar asla yıkılmaz; % 0 durumda harabe olur ve onarılabilir.

Değerler tur başına geçerlidir. „Kıtlık“ enerji kıtlığı anlamına gelir (yarım güç).

| Bina | Maliyet | İşçiler | Etki | Tüketim | Arazi |
| --- | --- | --- | --- | --- | --- |
| Yaşam Modülü | 6 metal, 1 yarı iletken | 0 | +15 enerji, +10 konut, +2 memnuniyet | 1 O₂, 1 su | kaya, regolit |
| Oksijen Modülü | 6 metal, 2 yarı iletken | 2 | +40 O₂ (kıtlık: +20) | 6 enerji | kaya |
| Sera | 5 metal, 1 yarı iletken | 2 | +40 yiyecek, +3 O₂ (kıtlık: +20, +0) | 10 su, 6 enerji | regolit, kum |
| Klinik ve Laboratuvar | 8 metal, 2 yarı iletken | 2 | +2 ilaç, +3 sağlık (kıtlık: +0) | 4 su, 4 enerji | kaya, regolit |
| Güneş Paneli | 4 metal, 2 yarı iletken | 1 | +25 enerji | – | kum, regolit |
| Rüzgar Türbini | 5 metal, 1 yarı iletken | 1 | +20 enerji (yalnızca atmosferle) | – | kaya, regolit |
| Cevher Madeni | 6 metal | 2 | +8 cevher (kıtlık: +4) | 6 enerji | cevherli kaya, regolit |
| Silikon Ocağı | 6 metal | 2 | +3 silikon (kıtlık: +2) | 6 enerji | silikonlu kum, regolit |
| Buz Çıkarıcı | 5 metal | 2 | +4 buz (kıtlık: +2) | 6 enerji | buzlu kaya, regolit |
| İzabe Fırını | 6 metal | 2 | en fazla 5 çalıştırma: 4 cevher → 6 metal (kıtlık: 2 cevher → 3 metal) | 6 enerji | kaya, regolit |
| Yarı İletken Fabrikası | 8 metal | 2 | en fazla 5 çalıştırma: 4 silikon → 1 yarı iletken | 6 enerji | kaya, regolit |
| Su Tesisi | 6 metal, 1 yarı iletken | 2 | en fazla 5 çalıştırma: çalıştırma başına +20 su (kıtlık: +10); buz: çalıştırma başına 2 buz; sıvı su gezegenleri: pompa başına 1 çalıştırma | 6 enerji | kaya, regolit |
| Derin Kuyu Pompası | 5 metal | 2 | bir Su Tesisi için 1 çalıştırma ham su sağlar | 6 enerji | kaya, regolit, kum (Erebus-9) |
| Gölet Pompası | 5 metal | 2 | bir Su Tesisi için 1 çalıştırma ham su sağlar | 6 enerji | yalnızca gölet karesi (Gaia-7) |
| Atık Su Tesisi | 8 metal, 1 yarı iletken | 2 | 120 atık suyu temizler → 80 su (kıtlık: 60 → 40) | 6 enerji | kaya |
| Geri Dönüşüm İstasyonu | 8 metal, 1 yarı iletken | 2 | 60 atığı temizler → 2 metal (kıtlık: 30 atık → 0 metal) | 6 enerji | kaya, regolit |
| Bağlantı | 2 metal | 0 | tek karede yol, kablo ve boru | – | krater değil, gölet değil |
| Güvenlik Çiti | 4 metal | 0 | kolonyayı çit kareleri, binalar ve alan kenarıyla kapatır | – | boş kare (krater değil, gölet değil) veya bina (gölette de) |

Bakım: çalışan her bina iki turda bir 1 metal öder. Metal olmadan yıpranma artar. Onarım, eksik durumun başlayan her %20'si için 1 metal tutar, en fazla 5 metal.

### Çit kuralları

- Çit kareleri komşu çit karelerine ve binalara bağlanır.
- Bir binada çit ve bir çit karesinde bina izinlidir. İkisi de duvar sayılır.
- Alan kenarında biten çit orada kapalıdır.
- Üs ve tüm binalar kapalı bir alanın içindeyse ve dışarıda hâlâ boş arazi varsa koloni güvendedir. Bir köşedeki tek bir çit hiçbir şeyi kapatmaz.
- Hayvan olmayan gezegenlerde (Erebus-9, Nyx-4) çit gerekmez.

## 8. Nüfus ve işçiler

- **Konut:** üs 50 yer sunar, her yaşam modülü +10. Gösterge doluluğu ve hijyeni gösterir. Beslenen kapasitenin %80–100'ü optimal sayılır ve memnuniyet verir. Bunun üzeri aşırı kalabalıktır ve memnuniyeti, sağlığı ve hijyeni düşürür.
- **Su ve konut:** bağlı olmayan bir yaşam modülü beslenmiş sayılmaz. Sakinlerin su ihtiyacı beslenen kişi sayısına bağlıdır.
- **Çocuklar, yaş ve doğumlar:** yetişkinler her turda 1 yaşlanır ve 30 tur sonra yaşlılıktan ölür (başlangıç nüfusu eşit dağılmıştır). Doğumlar boş konut olmasa da sürer ve aşırı kalabalığa yol açar: bu memnuniyet, sağlık ve hijyene mal olur. Aşırı nüfusa karşı Doğum Kontrolü gibi bir politika yardımcı olur. Çocuklar 3 tur sonra yetişkin olur.
- **İşçiler:** her bina işçi ister (tabloya bak). Yetişkinler tüm işlere yetmezse tüm tesisler orantılı olarak daha zayıf çalışır (verim = yetişkin ÷ iş). Bina bilgisi gerçek verimi ve yüzdeyi gösterir.
- **Atık ve hijyen:** insanlar ve çalışan tesisler atık üretir. Geri dönüşüm istasyonu onu temizler. 100 atığın üzerinde hijyen düşer; çok fazla atıkta sağlık da düşer.

## 9. Politika

İstediğin zaman bir politika seçersin. Sonraki tur için hemen geçerli olur.

| Politika | Etki |
| --- | --- |
| Dengeli | Avantaj veya dezavantaj yok |
| İkmal | Tur başına +2 yiyecek, +2 su, +1 O₂ |
| Genişleme | +%25 cevher, silikon, buz, metal ve yarı iletken (yukarı yuvarlanır) |
| Güvenlik | +2 sağlık, hayvan saldırıları 2 seviye zayıflar, enfeksiyonlar 1 ilaç daha az ister (en az 1) |
| Aile | +%50 doğum ilerlemesi, tur başına +1 memnuniyet |
| Cinsiyet Ayrımı | −%50 doğum ilerlemesi, tur başına −2 memnuniyet (Aile'nin karşıtı) |
| Doğum Kontrolü | −%75 doğum · −3 memnuniyet |
| Karantina | −55 % üretim, −4 memnuniyet; pandemileri yavaşlatır ve salgınları kısaltır |

## 10. Olaylar

Hayvan olan gezegenlerde hayvanlar saldırabilir. Kapalı bir çit onları uzak tutar. Enfeksiyonlar ilaç ve sağlığa mal olur; klinikler ve hijyen yardımcı olur. Görevlerin belirli turlarda sabit olayları vardır; tahmin mevcut turda neyin tehdit ettiğini gösterir.

Küçük hikâyeler kolonyayı her an vurabilir: bir iş kazası, tehlikeli bir oyun, bir katil, patlayan bir bina ya da oksijen sızıntısı. Bazıları sakinlerin hayatına mal olur. Güvenlik politikası olay riskini düşürür ve muhafızlar bir katili yakalar. Bir pandemi aşı olmadan patlak verir ve birkaç tur sürer. İzolasyon olmadan her tur sakinler ölür. Karantina politikası yayılımı yavaşlatır, salgını kısaltır ve ölümleri küçük bir kısmına indirir – ancak tüm tesisler o zaman yalnızca %45 kapasiteyle çalışır (−55 % verimlilik) ve memnuniyet her turda 4 düşer. Pandemi sırasında doğumlar durur.

Bir kuyruklu yıldız çarpması gökyüzünü 3 tur boyunca karartır: güneş panelleri elektrik üretmez, koloniye yalnızca rüzgar türbinleri ve yaşam modülleri enerji verir (atmosferi olmayan gezegenlerde yalnızca üs ve yaşam modülleri). Bir deprem aynı anda birçok binaya hasar verir; bazıları harabeye dönüşür ve onarılmalıdır. Güvenlik politikası her ikisinin de riskini düşürür.

İyi şans, olayların olumlu karşılığıdır. Bir turda en fazla bir iyi şans olur ve asla bir olay, hayvan saldırısı, enfeksiyon ya da pandemiyle aynı turda gelmez. Dünya'dan bir kargo gemisi yiyecek, su ve tatlı getirir – memnuniyet artar. Hasat bereketi daha fazla yiyecek getirir. Meteor yağmuru metal ve yarı iletken verir. Düğün patlaması memnuniyeti ve doğum ilerlemesini yükseltir. Kendiliğinden şenlik memnuniyeti artırır ve biraz yiyecek harcar. Dünya'dan gelen sağlık ekibi ilaç getirir ve sağlığı iyileştirir. Tehdit paneli şansı ayrı bir satırda gösterir; eğitimde iyi şans yoktur.

## 11. Çok oyunculu

1. Yayımlanan web sitesini aç <https://exo-manager.freebuff.site>. Çok oyunculu sunucu orada zaten dahildir. Yerelde `node server.js` ile başlat ve oyunu sunucu adresi üzerinden aç (örn. `http://localhost:3000`).
2. Başlangıç ekranında „Çok Oyunculu“ altında adını gir, gezegeni, oyuncu sayısını (2–4) ve oyun modunu seç ve „Oda oluştur“a bas. 5 karakterli bir oda kodu alırsın.
3. Diğer oyuncular oda koduyla katılır.
4. Oyunu ev sahibi başlatır.

Çok oyunculu moddaki kurallar:

- Herkes aynı gezegende oynar. Her kare ve her yatak yalnızca bir oyuncu tarafından kullanılabilir. Yatakların ortak stoğu vardır ve tüm oyuncular tarafından birlikte çıkarılır.
- Her oyuncunun kendi üssü ve oyun durumu vardır. Kendi alanında inşa edersin; sunucu her işlemi denetler.
- **Takas:** hammadde teklif et veya bir teklifi kabul et. Oyuncu başına en fazla 5 açık teklif olabilir. Adil takaslar iki tarafa da +3 memnuniyet verir; tek taraflı teklifler gönderene 5 memnuniyet kaybettirir.
- **Turlar:** bitirdiğinde „Sonraki tura hazır“a bas. Tur, herkes hazır olur olmaz başlar. 15 saniyeden uzun süre yaşam belirtisi göndermeyen oyuncu (örn. tarayıcı kapalı olduğu için) hazır sayılır ve turu engellemez. Tüm oyuncular uzaktaysa hiçbir tur devam etmez.
- Tur sayısı oyun modundan gelir: Hızlı 8, Standart 16, Zor 24. Son turdan sonra koloniler birlikte değerlendirilir; tek bir kazanan yoktur.
- Hesap gerekmez: çok oyunculu mod oturumunu tarayıcıda hatırlar. Yeniden yüklemeden (F5) sonra oyun sürdüğü sürece otomatik olarak aynı odaya ve kendi yerine dönersin.
- **Oturum bağlantısı:** lobide ve oyun sırasında „Oturum bağlantısını kopyala“, oda kodunu ve kişisel erişimini içeren bir bağlantı kopyalar. Aynı oyuncu olarak devam etmek için onu aynı veya başka bir tarayıcıda (örn. başka bir sekme ya da cihaz) aç. Erişim, adresin `#` sonrasındaki URL parçasında bulunur ve adresin parçası olarak sunucuya gönderilmez; oyun onu yalnızca `Authorization` başlığında veya istek gövdesinde gönderir. Bağlantıyı diğer oyuncularla paylaşma, yoksa senin yerini alırlar.

## 12. Kaydetme ve hesaplar

- Oyun her işlemden sonra tarayıcıda otomatik kaydedilir.
- „Kaydet“ ile ayrıca kendi kaydını da oluşturursun (en fazla 10).
- Hesaplar yerel olarak tarayıcıya bağlıdır: kullanıcı adı ve 8 karakterli kod (biçim `XXXX-XXXX`). Kod şifre olarak işlenir ve yalnızca bir kez gösterilir.
- Çok oyunculu odalar ve oyun durumları sunucuda saklanır (yerelde `data/` klasöründe, web sitesinde D1 veritabanında); tarayıcı yalnızca oturumunu ve yerini hatırlar.

## 13. Başlangıç için ipuçları

1. Önce daha fazla konut ve memnuniyet için bir yaşam modülü inşa et.
2. Enerji (güneş paneli veya rüzgar türbini) ve bir su tesisiyle su kaynağı sağla.
3. Stoklar azalmadan önce yiyecek için bir sera ve bir oksijen modülü inşa et.
4. Binaları bir zincirle bağla veya doğrudan yan yana yerleştir.
5. Bakım ve onarımlar için metal ayır.
6. Hayvan olan gezegenlerde ilk hayvan saldırıları gelmeden önce üssün ve tüm binaların etrafına kapalı bir çit inşa et.
7. Her turdan önce tahmini ve ipucu satırını kontrol et.

## 14. Teknik yapı (geliştiriciler için)

- `js/logic.js` kuralları ve hesaplamaları içerir ve Node'da da çalışır (sunucu ve testler için).
- `js/render.js` haritayı çizer. Yavaş animasyonlar her karede değil bir zamanlayıcıyla çalışır.
- `js/main.js` arayüzü, girişi, oyun durumunu ve çok oyunculu modu birbirine bağlar.
- `server.js` yalnızca Node'un yerleşik modüllerini (`http`, `fs`, `path`, `crypto`, `zlib`) kullanır ve Content Security Policy dahil güvenlik başlıkları gönderir. Yerel oyun ve testler için tasarlanmıştır.
- `worker.js` aynı oyunu ve aynı çok oyunculu API'yi Freebuff Sites'a (Cloudflare Worker) taşır. Odalar orada `DB` D1 veritabanında saklanır.
- Çok oyunculu uç noktaları: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Canlı güncelleme iletileri Server-Sent Events (akış) ile çalışır, token `Authorization` başlığında gider.
- Yerel çok oyunculu verilerin saklama yeri: `data/multiplayer.json` (`EXO_DATA_DIR` ile değiştirilebilir).
- `scripts/build.js` betikleri `js/` klasöründen bağımlılık olmadan `js/app.bundle.js` içinde birleştirir. `js/lang/` içindeki dil paketleri birleştirilmez; başlangıçta ve dil değiştiğinde tek tek yüklenir. Betik veya metin değişikliklerinden sonra `node scripts/build.js` çalıştır.
- Oyundaki rehber ve başlangıç sayfasındaki „Oyun rehberini oku“ düğmesi (dil seçimi ile oyun seçenekleri arasında) Markdown dosyalarını `docs/` klasöründen yükler (web sitesinde `/docs/` altında); `js/main.js` içindeki küçük bir işleyici onları güvenli HTML'e çevirir.
- Sürümleme: `VERSION`, `CHANGELOG.md` ve Git etiketleri `vMAJOR.MINOR.PATCH` (README'ye bak).

## 15. Lisans

Exo-Manager – Telif hakkı © 2026 Digiseb. GNU Genel Kamu Lisansı sürüm 3 (`GPL-3.0-only`) altında özgür yazılım. Bkz. [`LICENSE`](../LICENSE).
