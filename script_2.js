const NOMOR_WA_ADMIN = "628871511715";

function deteksiPerangkat() {
    const ua = navigator.userAgent || "";
    if (/android/i.test(ua)) return "Android";
    if (/iPad|iPhone|iPod/i.test(ua)) return "iOS";
    return "PC Web";
}

function bukaQuickOrder(nama, harga) {
    if (typeof jedaAutoSementara === "function") jedaAutoSementara(true);

    let namaClient = "Pengunjung";
    try {
        namaClient = localStorage.getItem("rdxy_client_name") || "Pengunjung";
    } catch (e) {}

    const modalNama = document.getElementById("modal-nama-produk");
    const modalDetail = document.getElementById("modal-detail-produk");
    const modalWa = document.getElementById("modal-wa-link");
    const modal = document.getElementById("order-modal");

    if (modalNama) modalNama.innerText = nama;
    if (modalDetail) modalDetail.innerText = harga;

    const pesan = `Halo Admin RDXY.store, saya *${namaClient}* mau pesan:\n• Produk: *${nama}*\n• Harga: *${harga}*\n• Via: *${deteksiPerangkat()}*`;
    if (modalWa) {
        modalWa.href = `https://wa.me/${NOMOR_WA_ADMIN}?text=${encodeURIComponent(pesan)}`;
    }
    if (modal) modal.classList.add("open");
}

function tutupQuickOrder() {
    const modal = document.getElementById("order-modal");
    if (modal) modal.classList.remove("open");
    if (typeof jedaAutoSementara === "function") jedaAutoSementara(false);
}

document.addEventListener("DOMContentLoaded", () => {
    const plat = document.getElementById("platform-text");
    if (plat) plat.innerText = deteksiPerangkat();

    // Tutup modal jika klik di luar (sudah di HTML, tapi safety)
    const orderModal = document.getElementById("order-modal");
    if (orderModal) {
        orderModal.addEventListener("click", (e) => {
            if (e.target === orderModal) tutupQuickOrder();
        });
    }

    if (window.lucide) lucide.createIcons();
});

// Escape key untuk tutup order modal
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        tutupQuickOrder();
        if (typeof tutupPreviewGambar === "function") tutupPreviewGambar();
    }
});
