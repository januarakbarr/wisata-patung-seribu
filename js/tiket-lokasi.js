// JavaScript khusus halaman tiket & lokasi (dimuat setelah script.js)

// ---------- Petunjuk arah ----------
// HP (layar sentuh): biarkan Google Maps memakai GPS sebagai titik awal.
// Laptop: lokasi dari Wi-Fi/IP sering meleset, jadi titik awal diganti ke fallback.
const TUJUAN = '0.9044827,104.5400738';                                   // Patung Seribu
const ASAL_CADANGAN = 'Fakultas Teknik dan Teknologi Kemaritiman UMRAH, Tanjungpinang';   // fallback laptop

const tombolPetunjuk = document.getElementById('petunjuk-arah');
const diHP = window.matchMedia('(pointer: coarse)').matches;

if (!diHP) {
    tombolPetunjuk.href = 'https://www.google.com/maps/dir/?api=1'
        + '&origin=' + encodeURIComponent(ASAL_CADANGAN)
        + '&destination=' + TUJUAN;
}

// ---------- Plus Code: klik untuk menyalin ----------
const plusCode = document.getElementById('plus-code');

plusCode.addEventListener('click', () => {
    const kode = 'WG3R+R2P';
    navigator.clipboard.writeText(kode).then(() => {
        plusCode.textContent = kode + ' (tersalin)';
        setTimeout(() => { plusCode.textContent = kode; }, 2000);
    });
});
