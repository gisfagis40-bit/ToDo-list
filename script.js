// Variabel untuk elemen-elemen halaman
const form = document.getElementById("form-tugas");
const input = document.getElementById("input-tugas");
const pesan = document.getElementById("pesan");
const daftar = document.getElementById("daftar-tugas");
const ringkasan = document.getElementById("ringkasan");
const tombolFilter = document.querySelectorAll(".filter button");

let filterAktif = "semua";

// Fitur 1: tambah tugas (klik tombol atau tekan Enter)
form.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman dimuat ulang

  const teks = input.value.trim(); // buang spasi di awal dan akhir
  if (teks === "") {
    pesan.textContent = "Tugas tidak boleh kosong.";
    input.focus();
    return;
  }

  tambahTugas(teks);
  pesan.textContent = "";
  input.value = ""; // kosongkan input
  input.focus();
});

// Fitur 2: tampilkan tugas dengan createElement dan appendChild
function tambahTugas(teks) {
  const item = document.createElement("li");
  item.classList.add("item");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", "Tandai selesai: " + teks);

  const label = document.createElement("span");
  label.classList.add("teks");
  label.textContent = teks;

  const hapus = document.createElement("button");
  hapus.type = "button";
  hapus.classList.add("hapus");
  hapus.textContent = "Hapus";

  // Fitur 3: tandai selesai lewat checkbox atau klik teks
  function ubahStatus() {
    item.classList.toggle("selesai");
    checkbox.checked = item.classList.contains("selesai");
    perbarui();
  }
  checkbox.addEventListener("change", ubahStatus);
  label.addEventListener("click", ubahStatus);

  // Fitur 4: hapus tugas
  hapus.addEventListener("click", function () {
    item.remove();
    perbarui();
  });

  item.appendChild(checkbox);
  item.appendChild(label);
  item.appendChild(hapus);
  daftar.appendChild(item);
  perbarui();
}

// Fitur ekstra: filter dan hitung tugas tersisa
function perbarui() {
  const semuaItem = daftar.querySelectorAll(".item");
  let sisa = 0;

  semuaItem.forEach(function (item) {
    const selesai = item.classList.contains("selesai");
    if (!selesai) sisa++;

    item.hidden =
      (filterAktif === "belum" && selesai) ||
      (filterAktif === "selesai" && !selesai);
  });

  if (semuaItem.length === 0) {
    ringkasan.textContent = "Belum ada tugas. Tambahkan tugas pertama Anda.";
  } else {
    ringkasan.textContent = sisa + " dari " + semuaItem.length + " tugas belum selesai.";
  }
}

tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    filterAktif = tombol.dataset.filter;
    tombolFilter.forEach(function (t) {
      t.classList.toggle("aktif", t === tombol);
    });
    perbarui();
  });
});

perbarui();
