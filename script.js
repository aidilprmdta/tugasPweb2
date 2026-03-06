let mahasiswa = [
    {
        nama : "Aidil Pramadita Putra",
        nim : 12450112800,
        jurusan : "Teknik Informatika",
        IPK : 4.00
    },
    {
        nama : "Andika Pratama Lupi",
        nim : 12450112801,
        jurusan : "Teknik Informatika",
        IPK : 3.75
    },
    {
        nama : "Fajry Hafy Wirani",
        nim : 12450112802,
        jurusan : "Teknik Informatika",
        IPK : 3.50
    },
    {
        nama : "Rifqi Julian",
        nim : 12450112803,
        jurusan : "Teknik Informatika",
        IPK : 3.40
    },
]

function tampilkanData(data) {
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    data.forEach(mhs => {
        let row = `
        <tr>
            <td>${mhs.nama}</td>
            <td>${mhs.nim}</td>
            <td>${mhs.jurusan}</td>
            <td>${mhs.IPK}</td>
        </tr>
        `;
        tbody.innerHTML += row;
    });
}

tampilkanData(mahasiswa);

function tambahData() {
    let nama = document.getElementById("nama").value;
    let nim = document.getElementById("nim").value;
    let jurusan = document.getElementById("jurusan").value;
    let ipk = document.getElementById("ipk").value;

    mahasiswa.sort((a, b) => {
    if (nama == "" || nim == "" || jurusan == "" || IPK == "") {
        alert("Data tidak boleh kosong ya!")
    } 
    return;
    });

    mahasiswa.push(dataBaru);
    tampilkanData(mahasiswa);
}

document.getElementById("search").addEventListener("keyup", cariData);

function cariData() {
    let search = document.getElementById("search").value.toLowerCase();
    let hasil = mahasiswa.filter(mhs =>
        mhs.nama.toLowerCase().includes(search) ||
        mhs.nim.toString().includes(search)
    );

    tampilkanData(hasil);
}

function sortTable(index){
    let key = ["nama","nim","jurusan","IPK"][index];

    mahasiswa.sort((a,b)=>{
        if(a[key] > b[key]) return 1;
        if(a[key] < b[key]) return -1;
        return 0;
    });

    tampilkanData(mahasiswa);
}

document.getElementById("tambah").onclick = function() {
    tambahData();
}