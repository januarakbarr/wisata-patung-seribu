// JavaScript khusus halaman profil (dimuat setelah script.js)

// ---------- Angka statistik menghitung naik saat terlihat ----------
// <strong data-hitung="500" data-akhiran="+">500+</strong>
const angkaHitung = document.querySelectorAll('[data-hitung]');
const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hitungNaik(el) {
    const target = Number(el.dataset.hitung);
    const awalan = el.dataset.awalan || '';
    const akhiran = el.dataset.akhiran || '';
    const durasi = 1200;
    const mulai = performance.now();

    function langkah(sekarang) {
        const p = Math.min((sekarang - mulai) / durasi, 1);
        const halus = 1 - Math.pow(1 - p, 3);          // melambat di akhir
        el.textContent = awalan + Math.round(target * halus) + akhiran;
        if (p < 1) requestAnimationFrame(langkah);
    }
    requestAnimationFrame(langkah);
}

if (!kurangiGerak && 'IntersectionObserver' in window) {
    const pengamatAngka = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                hitungNaik(entry.target);
                pengamatAngka.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });
    angkaHitung.forEach(el => pengamatAngka.observe(el));
}
