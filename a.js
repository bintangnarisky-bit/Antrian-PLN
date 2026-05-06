let nomor = localStorage.getItem("nomor") ? parseInt(localStorage.getItem("nomor")) : 0;
let panggilNomor = localStorage.getItem("panggilNomor") ? parseInt(localStorage.getItem("panggilNomor")) : 0;

// Update tampilan awal
updateUI();

function format(n) {
    return "A" + n.toString().padStart(3, '0');
}

function updateUI() {
    document.getElementById("nomor").innerText = format(nomor);
    document.getElementById("panggil").innerText = format(panggilNomor);
}

// 🔢 Ambil nomor (pelanggan)
function ambilNomor() {
    nomor++;
    localStorage.setItem("nomor", nomor);
    updateUI();
    window.location.href = "print.html";
}

// ▶️ Panggil nomor berikutnya (klik tombol)
function panggil() {
    if (panggilNomor < nomor) {
        panggilNomor++;
        
        localStorage.setItem("panggilNomor", panggilNomor);
        localStorage.setItem("panggil", format(panggilNomor));

        // 🔊 Suara
        let suara = new SpeechSynthesisUtterance("Nomor antrian " + format(panggilNomor));
suara.lang = "id-ID"; // Bahasa Indonesia
speechSynthesis.speak(suara);

        updateUI();
    } else {
        alert("Tidak ada antrian!");
    }
}

// 🔁 Reset
function reset() {
    nomor = 0;
    panggilNomor = 0;

    localStorage.clear();
    updateUI();
}

function printStrukPopup() {
    let win = window.open("", "_blank", "width=300,height=400");

    if (!win) {
        alert("Popup diblokir! Aktifkan popup di browser.");
        return;
    }

    win.location.href = "print.html";
}