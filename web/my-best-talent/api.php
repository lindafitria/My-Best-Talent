<?php
require 'koneksi.php';
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$hasil = mysqli_query($koneksi,
    'SELECT ekskul.id, ekskul.nama, kategori.nama AS kategori,
            ekskul.jadwal, ekskul.pembina, ekskul.kuota, ekskul.deskripsi
     FROM ekskul JOIN kategori ON ekskul.kategori_id = kategori.id
     ORDER BY ekskul.id');

$data = [];
while ($e = mysqli_fetch_assoc($hasil)) {
    $e['id'] = (int)$e['id'];
    $e['kuota'] = (int)$e['kuota'];
    $e['deskripsi'] = $e['deskripsi'] ?? '';
    $data[] = $e;
}
echo json_encode($data);
