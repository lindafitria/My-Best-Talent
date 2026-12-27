<?php
$koneksi = mysqli_connect('localhost', 'root', '', 'pbmp_talent');
mysqli_set_charset($koneksi, 'utf8mb4');

function aman($teks) {
    return htmlspecialchars($teks, ENT_QUOTES, 'UTF-8');
}
