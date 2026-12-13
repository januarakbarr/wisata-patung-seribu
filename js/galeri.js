// JavaScript khusus halaman galeri (dimuat setelah script.js)

const semuaFoto = document.querySelectorAll('.foto');

// ---------- Filter kategori ----------
const tombolTab = document.querySelectorAll('.tab button');

tombolTab.forEach(tombol => {
  tombol.addEventListener('click', () => {
    const kategori = tombol.dataset.kategori;
    tombolTab.forEach(t => t.setAttribute('aria-pressed', t === tombol));

    semuaFoto.forEach(foto => {
      const tampil = kategori === 'semua' || foto.dataset.kategori === kategori;
      const tadinyaTersembunyi = foto.hidden;
      foto.hidden = !tampil;
      // foto yang baru muncul kembali diberi efek pudar singkat
      if (tampil && tadinyaTersembunyi) {
        foto.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }],
                     { duration: 350, easing: 'ease' });
      }
    });
  });
});

// ---------- Popup foto besar ----------
const lightbox = document.getElementById('lightbox');
const gambarBesar = lightbox.querySelector('img');
const labelBesar = lightbox.querySelector('.label');
const judulBesar = lightbox.querySelector('h2');

semuaFoto.forEach(foto => {
  foto.addEventListener('click', () => {
    const gambar = foto.querySelector('img');
    // data-besar opsional: isi dengan foto beresolusi tinggi jika ada
    gambarBesar.src = foto.dataset.besar || gambar.src;
    gambarBesar.alt = gambar.alt;
    labelBesar.textContent = foto.querySelector('small').textContent;
    judulBesar.textContent = foto.querySelector('strong').textContent;
    lightbox.showModal();
    document.body.classList.add('kunci-gulir');
  });
});

function tutupLightbox() {
  const selesai = () => {
    lightbox.classList.remove('menutup');
    lightbox.close();
    document.body.classList.remove('kunci-gulir');
  };
  lightbox.classList.add('menutup');
  // tunggu animasi tutup selesai; jika animasi dimatikan, langsung tutup
  if (lightbox.getAnimations().length) lightbox.addEventListener('animationend', selesai, { once: true });
  else selesai();
}

lightbox.querySelector('.tutup').addEventListener('click', tutupLightbox);
// klik di area gelap di luar foto
lightbox.addEventListener('click', e => { if (e.target === lightbox) tutupLightbox(); });
// tombol Esc
lightbox.addEventListener('cancel', e => { e.preventDefault(); tutupLightbox(); });
