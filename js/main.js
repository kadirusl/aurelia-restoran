document.addEventListener("DOMContentLoaded", () => {
    const menuContainer = document.getElementById("menu-container");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const modal = document.getElementById("yemekModal");
    const closeModalBtn = document.getElementById("closeModal");

    // Yemekleri Ekrana Yazdırma Fonksiyonu
    function yemekleriGoster(kategori = "tumu") {
        if (!menuContainer || typeof yemekListesi === "undefined") return;
        menuContainer.innerHTML = "";

        const filtrelenmis = kategori === "tumu"
            ? yemekListesi
            : yemekListesi.filter(yemek => yemek.kategori === kategori);

        filtrelenmis.forEach(yemek => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <img src="${yemek.resim}" alt="${yemek.ad}">
                <h3>${yemek.ad}</h3>
                <p style="color: var(--text-muted); font-size: 14px;">${yemek.kisaAciklama}</p>
                <span class="price">${yemek.fiyat}</span>
                <p style="color: var(--gold); font-size: 12px; margin-top: 10px;">İçindekiler ve Detaylar için Tıklayın →</p>
            `;

            card.addEventListener("click", () => detayPenceresiAc(yemek));
            menuContainer.appendChild(card);
        });
    }

    // Yemek Detay Penceresini (Modal) Doldurma ve Açma
    function detayPenceresiAc(yemek) {
        if (!modal) return;
        document.getElementById("modalImg").src = yemek.resim;
        document.getElementById("modalTitle").textContent = yemek.ad;
        document.getElementById("modalKalori").textContent = yemek.kalori;
        document.getElementById("modalDesc").textContent = yemek.detayliBilgi;
        document.getElementById("modalPrice").textContent = yemek.fiyat;

        const malzemeListesi = document.getElementById("modalIngredients");
        malzemeListesi.innerHTML = "";
        yemek.malzemeler.forEach(malzeme => {
            const li = document.createElement("li");
            li.textContent = malzeme;
            malzemeListesi.appendChild(li);
        });

        modal.style.display = "flex";
    }

    // Pencereyi Kapatma İşlemleri
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", (e) => {
        if (modal && e.target === modal) {
            modal.style.display = "none";
        }
    });

    // Kategori Filtre Butonları
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const secilenKategori = btn.getAttribute("data-category");
            yemekleriGoster(secilenKategori);
        });
    });

    yemekleriGoster("tumu");

    // Rezervasyon ve Ödeme Etkileşimi
    const rezervasyonForm = document.getElementById("rezervasyonForm");
    const rezSonuc = document.getElementById("rezSonuc");
    const rezKisiSelect = document.getElementById("rezKisi");
    const kaporaTutarEl = document.getElementById("kaporaTutar");
    const odemeYontemiSelect = document.getElementById("odemeYontemi");
    const kartAlanlari = document.getElementById("kartAlanlari");
    const kartNoInput = document.getElementById("kartNo");
    const kartSkInput = document.getElementById("kartSk");
    const rezSubmitBtn = document.getElementById("rezSubmitBtn");

    const KISI_BASI_KAPORA = 500;

    function kaporaGuncelle() {
        if (!rezKisiSelect || !kaporaTutarEl) return;
        const kisiSayisi = parseInt(rezKisiSelect.value, 10) || 2;
        const toplam = kisiSayisi * KISI_BASI_KAPORA;
        kaporaTutarEl.textContent = `₺${toplam.toLocaleString("tr-TR")}`;
    }

    function odemeAlaniniGuncelle() {
        if (!odemeYontemiSelect || !kartAlanlari || !rezSubmitBtn) return;
        const kartSecili = odemeYontemiSelect.value === "kart";

        kartAlanlari.classList.toggle("active", kartSecili);
        rezSubmitBtn.textContent = kartSecili
            ? "Ödemeyi Tamamla ve Rezervasyon Yap"
            : "Rezervasyon Talebi Gönder";

        ["kartSahibi", "kartNo", "kartSk", "kartCvv"].forEach((id) => {
            const alan = document.getElementById(id);
            if (alan) alan.required = kartSecili;
        });
    }

    if (rezKisiSelect) {
        rezKisiSelect.addEventListener("change", kaporaGuncelle);
        kaporaGuncelle();
    }

    if (odemeYontemiSelect) {
        odemeYontemiSelect.addEventListener("change", odemeAlaniniGuncelle);
        odemeAlaniniGuncelle();
    }

    if (kartNoInput) {
        kartNoInput.addEventListener("input", () => {
            const rakamlar = kartNoInput.value.replace(/\D/g, "").slice(0, 16);
            kartNoInput.value = rakamlar.replace(/(.{4})/g, "$1 ").trim();
        });
    }

    if (kartSkInput) {
        kartSkInput.addEventListener("input", () => {
            const rakamlar = kartSkInput.value.replace(/\D/g, "").slice(0, 4);
            if (rakamlar.length >= 3) {
                kartSkInput.value = `${rakamlar.slice(0, 2)}/${rakamlar.slice(2)}`;
            } else {
                kartSkInput.value = rakamlar;
            }
        });
    }

    if (rezervasyonForm && rezSonuc) {
        rezervasyonForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const ad = document.getElementById("rezAd").value.trim();
            const tarih = document.getElementById("rezTarih").value;
            const saat = document.getElementById("rezSaat").value;
            const seciliKisiOption = rezKisiSelect.options[rezKisiSelect.selectedIndex];
            const kisiEtiket = seciliKisiOption.getAttribute("data-label") || `${rezKisiSelect.value} Kişi`;
            const kisiSayisi = parseInt(rezKisiSelect.value, 10) || 2;
            const toplamTutar = `₺${(kisiSayisi * KISI_BASI_KAPORA).toLocaleString("tr-TR")}`;
            const kartSecili = odemeYontemiSelect.value === "kart";

            let odemeBilgisi = "Ödeme restoranda hesap sırasında alınacaktır.";
            if (kartSecili) {
                const sonDort = kartNoInput.value.replace(/\s+/g, "").slice(-4) || "0000";
                odemeBilgisi = `<strong>${toplamTutar}</strong> tutarındaki demo ön ödeme (Kart sonu: <strong>•••• ${sonDort}</strong>) onaylandı.`;
            }

            rezSonuc.style.display = "block";
            rezSonuc.innerHTML = `
                <strong style="color: var(--gold);">Rezervasyon ve Ödeme Kaydedildi</strong><br>
                Sayın <strong>${ad}</strong>, <strong>${tarih}</strong> tarihinde saat <strong>${saat}</strong> için <strong>${kisiEtiket}</strong> rezervasyonunuz oluşturuldu.<br>
                ${odemeBilgisi}
            `;

            rezervasyonForm.reset();
            kaporaGuncelle();
            odemeAlaniniGuncelle();
        });
    }

    // İletişim Formu Etkileşimi
    const iletisimForm = document.getElementById("iletisimForm");
    const iletisimSonuc = document.getElementById("iletisimSonuc");

    if (iletisimForm && iletisimSonuc) {
        iletisimForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const ad = document.getElementById("iletisimAd").value.trim();
            const konu = document.getElementById("iletisimKonu").value;

            iletisimSonuc.style.display = "block";
            iletisimSonuc.innerHTML = `
                <strong style="color: var(--gold);">Mesajınız İletildi</strong><br>
                Teşekkürler <strong>${ad}</strong>, "<strong>${konu}</strong>" başlıklı mesajınız ekibimize ulaşmıştır. En kısa sürede dönüş yapılacaktır.
            `;

            iletisimForm.reset();
        });
    }
});