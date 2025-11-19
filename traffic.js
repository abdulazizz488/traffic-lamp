// Pilih elemen
const lampuMerah = document.getElementById("lampu-merah");
const lampuKuning = document.getElementById("lampu-kuning");
const lampuHijau = document.getElementById("lampu-hijau");
const tombolMulai = document.getElementById("mulai");
const tombolBerhenti = document.getElementById("berhenti");
const btnMerah = document.getElementById("btn-merah");
const btnKuning = document.getElementById("btn-kuning");
const btnHijau = document.getElementById("btn-hijau");
const textStatus = document.getElementById("status");

let intervalOtomatis; // interval, ms = mili second 1000ms = 1s
let indexLampu = 0;
const urutan = ["merah", "kuning", "hijau"];

// fungsi mode otomatis
function jalanOtomatis() {
    const warna = urutan[indexLampu]
    console.log(warna)
    nyalakanLampu(warna);
    indexLampu++;
    if (indexLampu >= urutan.length) {
        indexLampu = 0;
    }
}

// event tombol mulai
tombolMulai.addEventListener("click", function () {
    clearInterval(intervalOtomatis); // membersihkan interval yang sebelum nya
    indexLampu = 0;
    // jalan otomatis
    jalanOtomatis();

    // jalan kan fungsi jalanOtomatis() setiap 2 detik
    intervalOtomatis = setInterval(jalanOtomatis, 2000);  // ganti setiap 2 detik
    

})



// fungsi matikan semua lampu
function matikanSemua() {
    lampuMerah.classList.remove("nyala");
    lampuKuning.classList.remove("nyala");
    lampuHijau.classList.remove("nyala");
}

// fungsi nyalakan lampu sesuai warna
function nyalakanLampu(warna) {
    matikanSemua();

    // switch / pilih ketika {warna}
    switch (warna) {
        case "merah":
        // lakukan seperti ini
            lampuMerah.classList.add("nyala");
            textStatus.textContent = "Status: Merah - BERHENTI";
            break;
        case "kuning":
            lampuKuning.classList.add("nyala");
            textStatus.textContent = "Status: Kuning - HATI-HATI";
            break;
        case "hijau":
            lampuHijau.classList.add("nyala");
            textStatus.textContent = "Status: Hijau - JALAN";    
            break;
        }
    }

    // event tombol berhenti
    tombolBerhenti.addEventListener("click", function () {
        matikanSemua();
        textStatus.textContent = "Status: Mati";
    });

    // event tombol manual
    btnMerah.addEventListener("click", function () {
        nyalakanLampu("merah");
    });

    btnKuning.addEventListener("click", function () {
        nyalakanLampu("kuning");
    });

    btnHijau.addEventListener("click", function () {
        nyalakanLampu("hijau");
    });
