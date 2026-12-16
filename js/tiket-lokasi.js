// JavaScript khusus halaman tiket & lokasi (dimuat setelah script.js)

// ---------- Kalkulator tiket ----------
const formKalkulator = document.getElementById('kalkulator');
const inputJumlah = formKalkulator.querySelectorAll('input[type="number"]');
const teksTotal = document.getElementById('total-tiket');
const teksRincian = document.getElementById('rincian-tiket');
const errorKalkulator = document.getElementById('error-kalkulator');
const MAKS_ORANG = 200;

// 5000 -> "Rp5.000"
const rupiah = angka => 'Rp' + angka.toLocaleString('id-ID');

// Kembalikan pesan error, atau '' jika isian valid
function cekJumlah(input) {
    const nilai = input.value.trim();
    if (nilai === '') return 'Jumlah wisatawan tidak boleh kosong.';
    const angka = Number(nilai);
    if (!Number.isInteger(angka)) return 'Jumlah wisatawan harus bilangan bulat.';
    if (angka < 0) return 'Jumlah wisatawan tidak boleh kurang dari 0.';
    if (angka > MAKS_ORANG) return 'Untuk rombongan lebih dari ' + MAKS_ORANG + ' orang, tanyakan langsung ke petugas loket.';
    return '';
}

function hitungTotal() {
    let total = 0;
    const rincian = [];
    let pesanError = '';

    inputJumlah.forEach(input => {
        const pesan = cekJumlah(input);
        input.setAttribute('aria-invalid', pesan ? 'true' : 'false');
        if (pesan) { pesanError = pesanError || pesan; return; }

        const jumlah = Number(input.value);
        const harga = Number(input.dataset.harga);
        total += jumlah * harga;
        if (jumlah > 0) rincian.push(jumlah + ' ' + input.dataset.nama + ' × ' + rupiah(harga));
    });

    errorKalkulator.textContent = pesanError;
    errorKalkulator.hidden = !pesanError;

    if (pesanError) {
        teksTotal.textContent = '—';
        teksRincian.textContent = 'Perbaiki isian terlebih dahulu.';
    } else {
        teksTotal.textContent = rupiah(total);
        teksRincian.textContent = rincian.length ? rincian.join(' + ') : 'Masukkan jumlah wisatawan.';
    }
}

// Hitung ulang setiap kali angka diketik
formKalkulator.addEventListener('input', hitungTotal);

// Tombol − / + di samping input
formKalkulator.querySelectorAll('[data-ubah]').forEach(tombol => {
    tombol.addEventListener('click', () => {
        const input = tombol.parentElement.querySelector('input');
        const sekarang = Number.isInteger(Number(input.value)) ? Number(input.value) : 0;
        const baru = Math.min(MAKS_ORANG, Math.max(0, sekarang + Number(tombol.dataset.ubah)));
        input.value = baru;
        hitungTotal();
    });
});

// Enter di dalam input tidak memuat ulang halaman
formKalkulator.addEventListener('submit', e => e.preventDefault());

hitungTotal();

// ---------- Rencanakan rute ----------
const formRute = document.getElementById('form-rute');
const inputAsal = document.getElementById('asal');
const pilihanAsal = formRute.querySelectorAll('.pilihan');
const errorRute = document.getElementById('error-rute');
const diHP = window.matchMedia('(pointer: coarse)').matches;   // layar sentuh = HP

function tampilkanErrorRute(pesan) {
    errorRute.textContent = pesan;
    errorRute.hidden = !pesan;
    inputAsal.setAttribute('aria-invalid', pesan ? 'true' : 'false');
}

// Pilihan cepat mengisi kolom titik awal
pilihanAsal.forEach(pilihan => {
    pilihan.addEventListener('click', () => {
        inputAsal.value = pilihan.dataset.asal;
        pilihanAsal.forEach(p => p.setAttribute('aria-pressed', p === pilihan));
        tampilkanErrorRute('');
    });
});

// Mengetik sendiri menghapus tanda pilihan cepat
inputAsal.addEventListener('input', () => {
    pilihanAsal.forEach(p => p.setAttribute('aria-pressed', p.dataset.asal === inputAsal.value));
    tampilkanErrorRute('');
});

formRute.addEventListener('submit', e => {
    e.preventDefault();
    const asal = inputAsal.value.trim();

    // Validasi: di laptop titik awal wajib; di HP boleh kosong (Google Maps memakai GPS)
    if (!asal && !diHP) {
        tampilkanErrorRute('Isi titik awal atau pilih salah satu pilihan cepat. Di laptop, lokasi otomatis sering meleset.');
        inputAsal.focus();
        return;
    }
    if (asal && asal.length < 3) {
        tampilkanErrorRute('Titik awal terlalu pendek. Tulis nama tempat atau alamat yang lebih lengkap.');
        inputAsal.focus();
        return;
    }

    // Susun tautan Google Maps (origin dilewati jika kosong)
    const parameter = new URLSearchParams({ api: '1' });
    if (asal) parameter.set('origin', asal);
    parameter.set('destination', formRute.elements.destination.value);
    parameter.set('travelmode', formRute.elements.travelmode.value);
    const url = formRute.action + '?' + parameter.toString();

    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.href = url;
});

// ---------- Plus Code: klik untuk menyalin ----------
const plusCode = document.getElementById('plus-code');

plusCode.addEventListener('click', () => {
    const kode = 'WG3R+R2P';
    navigator.clipboard.writeText(kode).then(() => {
        plusCode.textContent = kode + ' (tersalin)';
        setTimeout(() => { plusCode.textContent = kode; }, 2000);
    });
});
