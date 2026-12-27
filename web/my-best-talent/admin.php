<?php
require 'koneksi.php';

$cari = trim($_GET['cari'] ?? '');
$stmt = mysqli_prepare($koneksi,
    'SELECT ekskul.id, ekskul.nama, kategori.nama AS kategori, ekskul.jadwal,
            ekskul.pembina, ekskul.kuota
     FROM ekskul JOIN kategori ON ekskul.kategori_id = kategori.id
     WHERE ekskul.nama LIKE ?
     ORDER BY kategori.id, ekskul.nama');
$pola = '%' . $cari . '%';
mysqli_stmt_bind_param($stmt, 's', $pola);
mysqli_stmt_execute($stmt);
$hasil = mysqli_stmt_get_result($stmt);
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin - My Best Talent</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="wrap">
<header class="top"><div class="logo">My <b>Best</b> Talent - Admin</div></header>
<section class="card">
  <h2>Daftar Ekstrakurikuler</h2>
  <?php if (isset($_GET['pesan'])): ?>
    <p class="info"><?= aman($_GET['pesan']) ?></p>
  <?php endif; ?>
  <form class="bar" method="get">
    <input type="text" name="cari" placeholder="Cari ekstrakurikuler"
           value="<?= aman($cari) ?>">
    <button class="btn">Cari</button>
  </form>
  <div class="scroll"><table>
    <tr><th>Nama</th><th>Kategori</th><th>Jadwal</th><th>Pembina</th><th>Kuota</th><th></th></tr>
    <?php while ($e = mysqli_fetch_assoc($hasil)): ?>
    <tr>
      <td><?= aman($e['nama']) ?></td>
      <td><?= aman($e['kategori']) ?></td>
      <td><?= aman($e['jadwal']) ?></td>
      <td><?= aman($e['pembina']) ?></td>
      <td><?= (int)$e['kuota'] ?></td>
      <td><a href="ubah.php?id=<?= (int)$e['id'] ?>">Ubah</a></td>
    </tr>
    <?php endwhile; ?>
    <?php if (mysqli_num_rows($hasil) === 0): ?>
    <tr><td colspan="6">Tidak ada ekstrakurikuler yang cocok.</td></tr>
    <?php endif; ?>
  </table></div>
  <p><a href="tambah.php" class="btn primary">Tambah Ekstrakurikuler</a></p>
</section>
</main>
</body>
</html>
