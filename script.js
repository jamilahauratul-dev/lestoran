
document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const wa = document.getElementById("wa").value;
    const alamat = document.getElementById("alamat").value;
    const menu = document.getElementById("menuPilihan").value;
    const jumlah = document.getElementById("jumlah").value;
    const pembayaran = document.getElementById("pembayaran").value;
    const catatan = document.getElementById("catatan").value;

    const pesan = `DETAIL PEMESANAN FOODIE HOUSE

Nama: ${nama}
Nomor WhatsApp: ${wa}
Alamat: ${alamat}
Menu: ${menu}
Jumlah: ${jumlah}
Pembayaran: ${pembayaran}
Catatan: ${catatan}`;

    alert(pesan);
});
