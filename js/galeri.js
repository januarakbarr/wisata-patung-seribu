// JavaScript khusus halaman galeri (dimuat setelah script.js)

const semuaFoto = document.querySelectorAll(".foto");

// ---------- Filter kategori ----------
const tombolTab = document.querySelectorAll(".tab button");

tombolTab.forEach((tombol) => {
    tombol.addEventListener("click", () => {
        const kategori = tombol.dataset.kategori;
        tombolTab.forEach((t) => t.setAttribute("aria-pressed", t === tombol));

        semuaFoto.forEach((foto) => {
            const tampil = kategori === "semua" || foto.dataset.kategori === kategori;
            const tadinyaTersembunyi = foto.hidden;
            foto.hidden = !tampil;
            // foto yang baru muncul kembali diberi efek pudar singkat
            if (tampil && tadinyaTersembunyi) {
                foto.animate(
                    [
                        { opacity: 0, transform: "scale(.96)" },
                        { opacity: 1, transform: "none" },
                    ],
                    { duration: 350, easing: "ease" },
                );
            }
        });
    });
});

// ---------- Popup foto besar ----------
const lightbox = document.getElementById("lightbox");
const gambarBesar = lightbox.querySelector("img");
const labelBesar = lightbox.querySelector(".label");
const judulBesar = lightbox.querySelector("h2");

semuaFoto.forEach((foto) => {
    foto.addEventListener("click", () => {
        const gambar = foto.querySelector("img");

        gambarBesar.src = foto.dataset.besar || gambar.src;
        gambarBesar.alt = gambar.alt;
        labelBesar.textContent = foto.querySelector("small").textContent;
        judulBesar.textContent = foto.querySelector("strong").textContent;
        bukaPopup(lightbox); // fungsi dari script.js
    });
});
