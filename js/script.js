// (kelas 'js' sudah dipasang di <head> index.html)
document.documentElement.classList.add('js');

// ---------- Navbar: berganti warna saat halaman digulir ----------
const navbar = document.querySelector('.navbar');
function cekGulir() {
    navbar.classList.toggle('tergulung', window.scrollY > 20);
}

cekGulir();
window.addEventListener('scroll', cekGulir, { passive: true });

// ---------- Menu di layar kecil ----------
const tombolMenu = document.querySelector('.tombol-menu');
const menu = document.getElementById('menu');

function aturMenu(buka) {
    menu.classList.toggle('buka', buka);
    tombolMenu.setAttribute('aria-expanded', buka);
    document.body.classList.toggle('kunci-gulir', buka);
}

tombolMenu.addEventListener('click', () => aturMenu(!menu.classList.contains('buka')));
menu.querySelectorAll('a').forEach((link, i) => {
    link.style.setProperty('--i', i);   // urutan untuk jeda animasi item menu (lihat CSS)
    link.addEventListener('click', () => aturMenu(false));
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') aturMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 1000) aturMenu(false); });

// ---------- Kartu muncul berurutan per baris ----------
const semuaMuncul = document.querySelectorAll('.muncul');

if ('IntersectionObserver' in window) {
    semuaMuncul.forEach(el => {
        // jeda bergantian sesuai posisi kolom: kolom 1 = 0ms, kolom 2 = 80ms, kolom 3 = 160ms
        const induk = el.parentElement;
        const saudara = Array.from(induk.children).filter(a => a.classList.contains('muncul'));
        const kolomGrid = getComputedStyle(induk).gridTemplateColumns;
        const jumlahKolom = kolomGrid && kolomGrid !== 'none' ? kolomGrid.split(' ').length : 1;
        const urutan = saudara.indexOf(el);
        el.style.transitionDelay = (jumlahKolom > 1 ? urutan % jumlahKolom : urutan) * 80 + 'ms';

        // setelah muncul, hapus jeda agar efek hover tetap cepat
        el.addEventListener('transitionend', function selesai(e) {
            if (e.target !== el || e.propertyName !== 'opacity') return;
            el.style.transitionDelay = '';
            el.classList.add('selesai');
            el.removeEventListener('transitionend', selesai);
        });
    });

    const pengamat = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('terlihat');
                pengamat.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    semuaMuncul.forEach(el => pengamat.observe(el));
} else {
    semuaMuncul.forEach(el => el.classList.add('terlihat'));
}

// ---------- Popup (<dialog class="popup">) ----------
// Buka: bukaPopup(elemen). Tutup: tombol [data-tutup], tombol Esc, atau klik di luar kotak.
function bukaPopup(popup) {
    popup.showModal();
    document.body.classList.add('kunci-gulir');
}

function tutupPopup(popup) {
    const selesai = () => {
        popup.classList.remove('menutup');
        popup.close();
        document.body.classList.remove('kunci-gulir');
    };
    popup.classList.add('menutup');
    // tunggu animasi tutup selesai; jika animasi dimatikan, langsung tutup
    if (popup.getAnimations().length) popup.addEventListener('animationend', selesai, { once: true });
    else selesai();
}

document.querySelectorAll('.popup').forEach(popup => {
    popup.addEventListener('click', e => { if (e.target === popup) tutupPopup(popup); });
    popup.addEventListener('cancel', e => { e.preventDefault(); tutupPopup(popup); });
    popup.querySelectorAll('[data-tutup]').forEach(tombol => tombol.addEventListener('click', () => tutupPopup(popup)));
});
