// ==========================================
// PENGATURAN DATA (UBAH BAGIAN INI SESUAI KAMU)
// ==========================================

// 1. Tanggal mulai kenal / jadian (Format: "YYYY-MM-DDTHH:MM:SS")
const tanggalMulai = new Date("2026-01-15T20:00:00");

// 2. Nomor WhatsApp kamu (Awali dengan 62, tanpa tanda + atau 0)
const nomorWaKamu = "6282332582634";
const pesanBalasanWa = "Aku udah baca web biru langit dari kamu! Makasih ya 💙✨";

// 3. Isi surat panjang (Gunakan \n untuk baris baru)
const isiSurat =
    "Makasih ya udah hadir dan selalu nemenin hari-hariku, walaupun sekarang semuanya masih serba virtual lewat layar HP.\n\n" +
    "Kadang memang ada rasa kangen yang cuma bisa ditahan lewat chat, voice note, atau call sampai ketiduran. Tapi percayalah, jarak cuma angka—perasaanku ke kamu tetap sama nyatanya.\n\n" +
    "Jaga kesehatan terus di sana, jangan telat makan, dan semangat terus ngejalanin hari-harinya. Suatu saat nanti, semua hal virtual ini pasti bakal kita rayain bareng secara langsung di bawah langit yang sama. 💙☁️";

// ==========================================
// LOGIKA TIMER, MUSIK & ANIMASI
// ==========================================
function updateTimer() {
    const sekarang = new Date();
    const selisih = sekarang - tanggalMulai;

    if (selisih > 0) {
        const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));
        const jam = Math.floor((selisih / (1000 * 60 * 60)) % 24);
        const menit = Math.floor((selisih / 1000 / 60) % 60);
        const detik = Math.floor((selisih / 1000) % 60);

        document.getElementById("days").innerText = hari;
        document.getElementById("hours").innerText = jam;
        document.getElementById("minutes").innerText = menit;
        document.getElementById("seconds").innerText = detik;
    }
}
setInterval(updateTimer, 1000);
updateTimer();

let indexHuruf = 0;
function ketikSurat() {
    if (indexHuruf < isiSurat.length) {
        document.getElementById("typed-text").textContent += isiSurat.charAt(indexHuruf);
        indexHuruf++;
        setTimeout(ketikSurat, 38);
    }
}

function buatPartikel() {
    const simbol = ["💙", "☁️", "✨", "🩵"];
    const el = document.createElement("div");
    el.className = "floating-heart";
    el.innerText = simbol[Math.floor(Math.random() * simbol.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = (Math.random() * 3 + 3) + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
}

const musik = document.getElementById("bg-music");
const tombolMusik = document.getElementById("music-toggle");

function toggleMusik() {
    if (musik.paused) {
        musik.play();
        tombolMusik.innerText = "🎵";
    } else {
        musik.pause();
        tombolMusik.innerText = "🔇";
    }
}

function bukaKejutan() {
    musik.play().then(() => {
        tombolMusik.style.display = "flex";
    }).catch(() => {
        tombolMusik.style.display = "flex";
        tombolMusik.innerText = "🔇";
    });

    document.getElementById("opening-screen").classList.add("hidden");
    document.getElementById("main-content").classList.add("visible");

    const linkWa = "https://wa.me/" + "6282332583634" + "?text=" + encodeURIComponent(pesanBalasanWa);
    document.getElementById("btn-wa").href = linkWa;

    setTimeout(ketikSurat, 500);
    setInterval(buatPartikel, 650);
}
