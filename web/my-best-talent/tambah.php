<?php
require 'koneksi.php';

$daftar_kategori = mysqli_fetch_all(
    mysqli_query($koneksi, 'SELECT id, nama FROM kategori ORDER BY id'),
    MYSQLI_ASSOC);
$nama = $kategori_id = $jadwal = $pembina = $kuota = $deskripsi = '';
$galat = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nama        = trim($_POST['nama'] ?? '');
    $kategori_id = $_POST['kategori_id'] ?? '';
    $jadwal      = trim($_POST['jadwal'] ?? '');
    $pembina     = trim($_POST['pembina'] ?? '');
    $kuota       = trim($_POST['kuota'] ?? '');
    $deskripsi   = trim($_POST['deskripsi'] ?? '');

    if ($nama === '') $galat[] = 'Nama ekstrakurikuler wajib diisi.';
    if (!in_array($kategori_id, array_column($daftar_kategori, 'id')))
        $galat[] = 'Kategori wajib dipilih.';
    if ($jadwal === '') $galat[] = 'Jadwal wajib diisi.';
    if ($pembina === '') $galat[] = 'Pembina wajib diisi.';
    if (filter_var($kuota, FILTER_VALIDATE_INT,
            ['options' => ['min_range' => 1, 'max_range' => 1000]]) === false)
        $galat[] = 'Kuota harus bilangan bulat 1 sampai 1000.';

    if (count($galat) === 0) {
        $stmt = mysqli_prepare($koneksi,
            'INSERT INTO ekskul
             (nama, kategori_id, jadwal, pembina, kuota, deskripsi)
             VALUES (?, ?, ?, ?, ?, ?)');
        mysqli_stmt_bind_param($stmt, 'sissis',
            $nama, $kategori_id, $jadwal, $pembina, $kuota, $deskripsi);
        mysqli_stmt_execute($stmt);
        header('Location: admin.php?pesan=' .
            urlencode("Ekstrakurikuler $nama ditambahkan."));
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tambah Ekstrakurikuler</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="wrap">
<section class="card">
  <h2>Tambah Ekstrakurikuler</h2>
  <?php foreach ($galat as $g): ?>
    <p class="galat"><?= aman($g) ?></p>
  <?php endforeach; ?>
  <form method="post">
    <label>Nama
      <input type="text" name="nama" maxlength="100" value="<?= aman($nama) ?>"></label>
    <label>Kategori
      <select name="kategori_id">
        <option value="">- pilih -</option>
        <?php foreach ($daftar_kategori as $k): ?>
        <option value="<?= (int)$k['id'] ?>"
          <?= $k['id'] == $kategori_id ? 'selected' : '' ?>><?= aman($k['nama']) ?></option>
        <?php endforeach; ?>
      </select></label>
    <label>Jadwal
      <input type="text" name="jadwal" maxlength="60" value="<?= aman($jadwal) ?>"></label>
    <label>Pembina
      <input type="text" name="pembina" maxlength="60" value="<?= aman($pembina) ?>"></label>
    <label>Kuota
      <input type="number" name="kuota" value="<?= aman($kuota) ?>"></label>
    <label>Deskripsi
      <textarea name="deskripsi" rows="3"><?= aman($deskripsi) ?></textarea></label>
    <button class="btn primary">Simpan</button>
    <a href="admin.php">Kembali ke daftar</a>
  </form>
</section>
</main>
</body>
</html>
