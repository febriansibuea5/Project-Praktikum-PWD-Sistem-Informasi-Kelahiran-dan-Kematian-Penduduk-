// Menyimpan dan mengambil data dari LocalStorage
function getData() {
    let kelahiran = JSON.parse(localStorage.getItem('kelahiran')) || [];
    let kematian = JSON.parse(localStorage.getItem('kematian')) || [];
    return { kelahiran, kematian };
}

function saveData(kelahiran, kematian) {
    localStorage.setItem('kelahiran', JSON.stringify(kelahiran));
    localStorage.setItem('kematian', JSON.stringify(kematian));
}

// Menambah data kelahiran
function tambahKelahiran(nama, tanggalLahir, alamat) {
    let { kelahiran, kematian } = getData();
    const id = kelahiran.length + 1; // ID otomatis berdasarkan jumlah data
    kelahiran.push({ id, nama, tanggalLahir, alamat });
    saveData(kelahiran, kematian);
    tampilkanKelahiran(); // Update tampilan
}

// Menambah data kematian
function tambahKematian(nama, tanggalMeninggal, alamat) {
    let { kelahiran, kematian } = getData();
    const id = kematian.length + 1; // ID otomatis berdasarkan jumlah data
    kematian.push({ id, nama, tanggalMeninggal, alamat });
    saveData(kelahiran, kematian);
    tampilkanKematian(); // Update tampilan
}

// Menampilkan data kelahiran di tabel
function tampilkanKelahiran() {
    let { kelahiran } = getData();
    const tabel = document.getElementById('kelahiran-table').getElementsByTagName('tbody')[0];
    tabel.innerHTML = ''; // Kosongkan tabel sebelum menambah data baru

    kelahiran.forEach(data => {
        const row = tabel.insertRow();
        row.insertCell(0).textContent = data.id;
        row.insertCell(1).textContent = data.nama;
        row.insertCell(2).textContent = data.tanggalLahir;
        row.insertCell(3).textContent = data.alamat;
    });
}

// Menampilkan data kematian di tabel
function tampilkanKematian() {
    let { kematian } = getData();
    const tabel = document.getElementById('kematian-table').getElementsByTagName('tbody')[0];
    tabel.innerHTML = ''; // Kosongkan tabel sebelum menambah data baru

    kematian.forEach(data => {
        const row = tabel.insertRow();
        row.insertCell(0).textContent = data.id;
        row.insertCell(1).textContent = data.nama;
        row.insertCell(2).textContent = data.tanggalMeninggal;
        row.insertCell(3).textContent = data.alamat;
    });
}

// Event listener untuk form kelahiran
document.getElementById('kelahiran-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const nama = document.getElementById('nama-lahir').value;
    const tanggalLahir = document.getElementById('tanggal-lahir').value;
    const alamat = document.getElementById('alamat-lahir').value;

    tambahKelahiran(nama, tanggalLahir, alamat);

    // Reset form setelah data ditambah
    this.reset();
});

// Event listener untuk form kematian
document.getElementById('kematian-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const nama = document.getElementById('nama-meninggal').value;
    const tanggalMeninggal = document.getElementById('tanggal-meninggal').value;
    const alamat = document.getElementById('alamat-meninggal').value;

    tambahKematian(nama, tanggalMeninggal, alamat);

    // Reset form setelah data ditambah
    this.reset();
});

// Menampilkan data kelahiran dan kematian saat pertama kali program dimuat
window.onload = function() {
    tampilkanKelahiran();
    tampilkanKematian();
};