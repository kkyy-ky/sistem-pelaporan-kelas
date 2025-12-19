// ===== LAPORAN =====
let laporan = JSON.parse(localStorage.getItem("laporan")) || [];

const form = document.getElementById("laporanForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      nama: document.getElementById("nama").value,
      deskripsi: document.getElementById("deskripsi").value,
      kategori: document.getElementById("kategori").value,
      status: "Diterima"
    };

    laporan.push(data);
    localStorage.setItem("laporan", JSON.stringify(laporan));

    alert("Laporan berhasil dikirim");
    form.reset();
  });
}

const tabelLaporan = document.getElementById("tabelLaporan");
if (tabelLaporan) {
  laporan.forEach(l => {
    const row = tabelLaporan.insertRow();
    row.innerHTML = `
      <td>${l.nama}</td>
      <td>${l.deskripsi}</td>
      <td>${l.kategori}</td>
      <td>${l.status}</td>
    `;
  });
}

// ===== DEADLINE =====
let deadlines = JSON.parse(localStorage.getItem("deadlines")) || [];

const deadlineForm = document.getElementById("deadlineForm");
if (deadlineForm) {
  deadlineForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      matkul: document.getElementById("matkul").value,
      tugas: document.getElementById("tugas").value,
      tanggal: document.getElementById("tanggal").value
    };

    deadlines.push(data);
    localStorage.setItem("deadlines", JSON.stringify(deadlines));

    alert("Deadline berhasil ditambahkan");
    deadlineForm.reset();
    location.reload();
  });
}

const tabelDeadline = document.getElementById("tabelDeadline");
if (tabelDeadline) {
  deadlines.forEach(d => {
    const row = tabelDeadline.insertRow();
    row.innerHTML = `
      <td>${d.matkul}</td>
      <td>${d.tugas}</td>
      <td>${d.tanggal}</td>
    `;
  });
}
