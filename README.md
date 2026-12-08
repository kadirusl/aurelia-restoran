# AURELIA — Fine Dining & Gastronomi Web Sitesi

> **Canlı Site (GitHub Pages):** https://kadirusl.github.io/aurelia-restoran/  
> **GitHub Deposu:** https://github.com/kadirusl/aurelia-restoran  
> **Geliştirici:** Kadir Uslu (`24070701045`) — İstanbul Arel Üniversitesi | Bilgisayar Programcılığı  
> **Ders:** Web Programlama (`MBLP213`) — Öğr. Gör. Betül IŞIK

---

## Proje Künyesi

| Alan | Bilgi |
| :--- | :--- |
| **Proje Adı** | AURELIA — Fine Dining & Gastronomi Web Sitesi |
| **Geliştirici (Ad Soyad)** | Kadir Uslu |
| **Öğrenci Numarası** | 24070701045 |
| **Üniversite / Bölüm** | İstanbul Arel Üniversitesi — Meslek Yüksekokulu / Bilgisayar Programcılığı |
| **Ders / Kod** | Web Programlama (`MBLP213`) |
| **Öğretim Görevlisi** | Öğr. Gör. Betül IŞIK |
| **Akademik Dönem** | 2026–2027 Güz |
| **Canlı Yayın Adresi** | https://kadirusl.github.io/aurelia-restoran/ |
| **Kaynak Kod Deposu** | https://github.com/kadirusl/aurelia-restoran |

---

## Amaç

**AURELIA**, modern gastronomi ve fine-dining deneyimini sade, hızlı ve etkileşimli bir web arayüzüyle dijital ortama taşımak amacıyla **Kadir Uslu** tarafından geliştirilmiş çok sayfalı bir restoran web uygulamasıdır. Geleneksel statik restoran sayfalarının aksine kullanıcıların;

- Menüdeki tabakları kategorilere (*Tümü, Başlangıçlar, Ana Yemekler, Tatlılar*) göre anlık filtreleyebilmesini,
- Her tabağın içerik, gramaj ve hazırlanış hikâyesini açılır detay penceresinde (modal) inceleyebilmesini,
- Şef kadrosunu, restoran felsefesini ve mekan atmosferini keşfedebilmesini,
- Misafir sayısına göre kişi başı **₺500** ön ödeme (kapora) tutarını şeffaf biçimde hesaplayarak çevrimiçi masa rezervasyonu oluşturabilmesini sağlar.

---

## Görsel Vitrin

| Bölüm | Önizleme | Açıklama |
| :--- | :---: | :--- |
| **Ana Sayfa & İmza Tabak** (`index.html`) | <img src="images/bonfile.jpg" width="260" alt="Trüf Mantarlı Dana Bonfile"> | Tam ekran karşılama alanı (*Lezzetin Sanatla Buluştuğu Nokta*), menü ve rezervasyon yönlendirme butonları. |
| **Gastronomi Menüsü** (`menu.html`) | <img src="images/deniz-taragi.jpg" width="260" alt="Safranlı Deniz Tarağı"> | Kategori filtreleri ve malzeme/hikâye detay modalına açılan 9 özel tabak kartı. |
| **Günün Spesiyali** (`yemek-detay.html`) | <img src="images/gunun-spesiyali.jpg" width="260" alt="Günün Spesiyali"> | Sınırlı stoklu özel tadım tabağı (*Dry-Aged Bonfile & Siyah Trüf Glazür*), malzeme listesi ve masa ayırma aksiyonu. |
| **Şeflerimiz** (`seflerimiz.html`) | <img src="images/sef-1.jpg" width="260" alt="Mutfak Sanatçılarımız"> | *Mutfak Sanatçılarımız* altında şef portreleri, unvanları ve uzmanlık alanları. |
| **Mekan & Atmosfer Galerisi** (`galeri.html`) | <img src="images/galeri-salon.jpg" width="260" alt="Ana Yemek Salonu"> | Ana yemek salonu, açık mutfak, lounge bar, VIP salon ve özel mahzen seçkisi. |

---

## Sayfalar ve Özellikler

| Sayfa | Dosya | Ne İşe Yarar? |
| :--- | :--- | :--- |
| **Ana Sayfa** | `index.html` | Tam ekran karşılama alanı, menü ve rezervasyon yönlendirme butonları ile imza tabakları sunar. |
| **Menü** | `menu.html` | 9 gastronomi tabağını kategoriye göre anlık filtreler ve tıklanınca malzeme/hikâye detay modalını açar. |
| **Günün Spesiyali** | `yemek-detay.html` | Günlük sınırlı stoklu özel tadım tabağını, gramaj ve eşlikçi malzemeleriyle vitrinler. |
| **Şeflerimiz** | `seflerimiz.html` | Şef kadrosunu (*Chef Somer Sivrioğlu*, *Chef Danilo Zanna*, *Chef Yusuf Akkaş*) ve uzmanlıklarını tanıtır. |
| **Hakkımızda** | `hakkimizda.html` | Restoranın kuruluş vizyonunu, mutfak felsefesini ve *28 Gün Dry-Aged*, *%100 Mevsimsel Tedarik*, *45 Masa* ilkelerini aktarır. |
| **Galeri** | `galeri.html` | Ana yemek salonu, açık mutfak, imza kokteyl barı, VIP oda ve şarap mahzeni fotoğraflarını sergiler. |
| **Rezervasyon** | `rezervasyon.html` | Tarih, saat, misafir sayısı seçimi ile kişi başı ₺500 kapora hesabını ve ön ödeme formunu yönetir. |
| **Mutfak Sırları** | `blog.html` | Dry-aged dinlendirme, deniz tarağı mühürleme ve pastacılık tekniklerine dair gastronomi notları sunar. |
| **İletişim** | `iletisim.html` | Nişantaşı/Şişli adres bilgisi, çalışma saatleri, konum haritası ve mesaj gönderme formunu barındırır. |

---

## Gastronomi Menü Kataloğu (`js/yemekler.js`)

| ID | Tabak Adı | Kategori | Görsel Dosyası | Fiyat |
| :---: | :--- | :--- | :--- | :---: |
| `1` | Trüf Mantarlı Dana Bonfile | Ana Yemekler | `images/bonfile.jpg` | ₺1.450 |
| `2` | Safranlı Deniz Tarağı | Başlangıçlar | `images/deniz-taragi.jpg` | ₺1.180 |
| `3` | 24 Ayar Altın Varaklı Sufle | Tatlılar | `images/sufle.jpg` | ₺620 |
| `4` | Füme Ördek Göğsü Carpaccio | Başlangıçlar | `images/ordek.jpg` | ₺890 |
| `5` | Ağır Ateşte Kuzu İncik | Ana Yemekler | `images/kuzu-incik.jpg` | ₺1.320 |
| `6` | Antep Fıstıklı Baklava Mille-Feuille | Tatlılar | `images/baklava.jpg` | ₺540 |
| `7` | Sarımsaklı Tereyağlı Kral Karides | Başlangıçlar | `images/karides.jpg` | ₺960 |
| `8` | Izgara Deniz Levreği & Enginar | Ana Yemekler | `images/levrek.jpg` | ₺1.240 |
| `9` | Espresso & Mascarpone Tiramisu | Tatlılar | `images/tiramisu.jpg` | ₺480 |

---

## Kullanılan Teknolojiler

- **HTML5:** Tüm sayfalarda semantik yapı (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **CSS3:** Koyu-altın tema paleti (`:root` CSS değişkenleri), CSS Grid & Flexbox düzenleri, `object-fit: cover` görsel kadraj optimizasyonu ve `@media (max-width: 768px)` mobil uyumluluk.
- **JavaScript (ES6+):** Harici kütüphane kullanılmadan (`Vanilla JS`) dinamik menü kartı oluşturma, kategori filtreleme, açılır detay modalı ve kişi sayısına bağlı canlı kapora hesaplama.
- **Tipografi:** Google Fonts — *Playfair Display* (başlıklar) ve *Poppins* (gövde metinleri).
- **Sürüm Kontrolü & Yayın:** Git, GitHub ve GitHub Pages.

---

## Klasör Yapısı

```text
aurelia-restoran/
├── index.html              # Ana sayfa
├── menu.html               # Dinamik menü ve kategori filtreleri
├── yemek-detay.html        # Günün spesiyali
├── seflerimiz.html         # Şef kadrosu tanıtımı
├── hakkimizda.html         # Restoran hikayesi ve felsefesi
├── galeri.html             # Mekan ve atmosfer galerisi
├── rezervasyon.html        # Masa rezervasyonu ve kapora hesabı
├── blog.html               # Mutfak sırları & gastronomi notları
├── iletisim.html           # Adres, harita ve iletişim formu
├── css/
│   └── style.css           # Tema, düzen ve responsive stil kuralları
├── js/
│   ├── yemekler.js         # Menü veri yapısı ve filtreleme mantığı
│   └── main.js             # Modal, kapora hesaplama ve form doğrulama
└── images/                 # Tüm yemek, şef, mekan ve logo görselleri
