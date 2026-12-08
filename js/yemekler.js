const yemekListesi = [
    {
        id: 1,
        ad: "Trüf Mantarlı Dana Bonfile",
        kategori: "ana-yemek",
        fiyat: "₺1.450",
        kalori: "680 kcal | Pişirme: 25 Dk",
        resim: "images/bonfile.jpg",
        kisaAciklama: "28 gün dinlendirilmiş dana bonfile, siyah trüf sosu ve ızgara kuşkonmaz eşliğinde.",
        detayliBilgi: "Özel dry-aged dolaplarımızda 28 gün dinlendirilen yerli dana bonfile, döküm tavada mühürlenerek içi sulu kalacak şekilde pişirilir. Siyah trüf mantarı özü ve kemik iliği sosu ile servis edilir.",
        malzemeler: [
            "240 gr Dry-Aged Dana Bonfile",
            "Siyah Trüf Mantarı Püresi",
            "Izgara Bebek Kuşkonmaz",
            "Taze Biberiye ve Dağ Kekiği",
            "Demi-Glace Sos",
            "Alerjen Uyarısı: Süt ürünü (tereyağı) içerir"
        ]
    },
    {
        id: 2,
        ad: "Safranlı Deniz Tarağı",
        kategori: "baslangic",
        fiyat: "₺1.180",
        kalori: "340 kcal | Pişirme: 12 Dk",
        resim: "images/deniz-taragi.jpg",
        kisaAciklama: "Taze mühürlenmiş deniz tarağı, safran emülsiyonu ve karnabahar kreması.",
        detayliBilgi: "Soğuk sulardan günlük temin edilen iri deniz tarakları, yüksek ateşte dışı karamelize olacak şekilde mühürlenir. Altında kadifemsi karnabahar püresi ve safranlı sos ile sunulur.",
        malzemeler: [
            "4 Adet İri Deniz Tarağı (Scallop)",
            "Hakiki Safran Sosu",
            "Közlenmiş Karnabahar Kreması",
            "Mikro Turp Filizleri",
            "Soğuk Sıkım Erken Hasat Zeytinyağı",
            "Alerjen Uyarısı: Kabuklu deniz ürünü içerir"
        ]
    },
    {
        id: 3,
        ad: "24 Ayar Altın Varaklı Sufle",
        kategori: "tatli",
        fiyat: "₺620",
        kalori: "510 kcal | Pişirme: 14 Dk",
        resim: "images/sufle.jpg",
        kisaAciklama: "Belçika bitter çikolatası, yenilebilir altın yaprağı ve Madagaskar vanilyası.",
        detayliBilgi: "%72 kakao oranına sahip Belçika bitter çikolatası ile sipariş üzerine taze pişirilir. Üzeri yenilebilir altın yaprağı ile süslenerek el yapımı vanilyalı dondurma ile sunulur.",
        malzemeler: [
            "%72 Belçika Bitter Kuvertür Çikolata",
            "Yenilebilir Saf Altın Varak",
            "Madagaskar Çubuk Vanilyalı Dondurma",
            "Organik Gezen Tavuk Yumurtası",
            "Alerjen Uyarısı: Gluten, yumurta ve süt ürünü içerir"
        ]
    },
    {
        id: 4,
        ad: "Füme Ördek Göğsü Carpaccio",
        kategori: "baslangic",
        fiyat: "₺890",
        kalori: "390 kcal | Soğuk Sunum",
        resim: "images/ordek.jpg",
        kisaAciklama: "Meşe odununda tütsülenmiş ince dilim ördek göğsü, taze incir ve balzamik.",
        detayliBilgi: "12 saat boyunca meşe odunu talaşında soğuk tütsülenen ördek göğsü, yaprak inceliğinde dilimlenir. Siyah incir ve yıllandırılmış Modena balzamik sirkesiyle dengelenir.",
        malzemeler: [
            "Tütsülenmiş Ördek Göğsü Dilimleri",
            "Yıllandırılmış Modena Balzamik Sirkesi",
            "Taze Siyah İncir ve Bebek Roka",
            "Kavrulmuş Fındık Kırıkları",
            "Alerjen Uyarısı: Sert kabuklu yemiş içerir"
        ]
    },
    {
        id: 5,
        ad: "Ağır Ateşte Kuzu İncik",
        kategori: "ana-yemek",
        fiyat: "₺1.320",
        kalori: "740 kcal | Pişirme: 6 Saat",
        resim: "images/kuzu-incik.jpg",
        kisaAciklama: "6 saat fırınlanmış kuzu incik, köz patlıcan beğendi ve nar ekşisi glazür.",
        detayliBilgi: "Balıkesir kıvırcık kuzu inciği, kök sebzeler ve aromatik otlarla 6 saat boyunca düşük ısıda kemikten ayrılacak kıvama gelene kadar pişirilir.",
        malzemeler: [
            "350 gr Balıkesir Kıvırcık Kuzu İncik",
            "Közlenmiş Patlıcan Beğendi",
            "Arpacık Soğan ve Bebek Havuç",
            "Odun Ateşi Nar Ekşisi Sosu",
            "Alerjen Uyarısı: Süt ürünü içerir"
        ]
    },
    {
        id: 6,
        ad: "Antep Fıstıklı Baklava Mille-Feuille",
        kategori: "tatli",
        fiyat: "₺540",
        kalori: "460 kcal | Taze Sunum",
        resim: "images/baklava.jpg",
        kisaAciklama: "Çıtır el açması yufka katları, boz Antep fıstığı kreması ve manda kaymağı.",
        detayliBilgi: "Geleneksel Gaziantep baklavasının Fransız milföy tekniğiyle modern yorumu. Katlar arasında hafif şekerli pastacı kreması ve kavrulmuş boz fıstık bulunur.",
        malzemeler: [
            "İnce El Açması Baklava Yufkası",
            "Birinci Sınıf Boz Antep Fıstığı",
            "Afyon Manda Kaymağı",
            "Hafif Portakal Çiçeği Şerbeti",
            "Alerjen Uyarısı: Gluten, süt ürünü ve fıstık içerir"
        ]
    },
    {
        id: 7,
        ad: "Sarımsaklı Tereyağlı Kral Karides",
        kategori: "baslangic",
        fiyat: "₺960",
        kalori: "410 kcal | Pişirme: 10 Dk",
        resim: "images/karides.jpg",
        kisaAciklama: "Izgara jumbo karidesler, konfi sarımsak, limon kabuğu ve ekşi mayalı kıtır ekmek.",
        detayliBilgi: "İskenderun körfezinden gelen iri karidesler, taze kekik ve sarımsakla aromalandırılmış tereyağında sotelenir; yanında kızarmış ekşi mayalı brioche ile servis edilir.",
        malzemeler: [
            "5 Adet Jumbo Kral Karides",
            "Konfi Sarımsak ve Taze Kekik",
            "Limon Kabuğu ve Kapari",
            "Kızarmış Ekşi Mayalı Ekmek",
            "Alerjen Uyarısı: Kabuklu deniz ürünü, gluten ve süt ürünü içerir"
        ]
    },
    {
        id: 8,
        ad: "Izgara Deniz Levreği & Enginar",
        kategori: "ana-yemek",
        fiyat: "₺1.240",
        kalori: "530 kcal | Pişirme: 18 Dk",
        resim: "images/levrek.jpg",
        kisaAciklama: "Çıtır derili olta levreği, zeytinyağlı bebek enginar ve rezene sosu.",
        detayliBilgi: "Ege'den günlük gelen olta levreğinin derisi çıtır kalacak şekilde tavada pişirilir. Altında rezene çektirmesi ve körpe Urla enginarı kalpleri yer alır.",
        malzemeler: [
            "220 gr Olta Deniz Levreği Fileto",
            "Urla Bebek Enginar Kalbi",
            "Rezene ve Beyaz Sos Emülsiyonu",
            "Dereotu Yağı",
            "Alerjen Uyarısı: Balık içerir"
        ]
    },
    {
        id: 9,
        ad: "Espresso & Mascarpone Tiramisu",
        kategori: "tatli",
        fiyat: "₺490",
        kalori: "430 kcal | Soğuk Sunum",
        resim: "images/tiramisu.jpg",
        kisaAciklama: "Taze çekilmiş espresso ile ıslatılmış savoiardi, İtalyan mascarpone kreması ve kakao.",
        detayliBilgi: "Özel kavrum espresso ile hazırlanan klasik tarif, hafif dokulu mascarpone kreması ve %100 Hollanda kakaosu ile modern kup sunumunda servis edilir.",
        malzemeler: [
            "İtalyan Mascarpone Peyniri",
            "Taze Çekilmiş Arabica Espresso",
            "El Yapımı Savoiardi Bisküvi",
            "Saf Kakao Tozu",
            "Alerjen Uyarısı: Gluten, yumurta ve süt ürünü içerir"
        ]
    }
];