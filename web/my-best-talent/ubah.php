<?php
require 'koneksi.php';

$id = (int)($_GET['id'] ?? 0);
$stmt = mysqli_prepare($koneksi, 'SELECT * FROM ekskul WHERE id = ?');
mysqli_stmt_bind_param($stmt, 'i', $id);
mysqli_stmt_execute($stmt);
$e = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
if (!$e) { header('Location: admin.php'); exit; }

$galat = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $jadwal  = trim($_POST['jadwal'] ?? '');
    $pembina = trim($_POST['pembina'] ?? '');
    $kuota   = filter_var($_POST['kuota'] ?? '', FILTER_VALIDATE_INT,
        ['options' => ['min_range' => 0, 'max_range' => 1000]]);
    if ($jadwal === '' || $pembina === '' || $kuota === false) {
        $galat = 'Jadwal dan pembina wajib diisi; kuota 0 sampai 1000.';
    } else {
        $stmt = mysqli_prepare($koneksi,
            'UPDATE ekskul SET jadwal = ?, pembina = ?, kuota = ? WHERE id = ?');
        mysqli_stmt_bind_param($stmt, 'ssii', $jadwal, $pembina, $kuota, $id);
        mysqli_stmt_execute($stmt);
        header('Location: admin.php?pesan=' . urlencode('Data diperbarui.'));
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ubah Ekstrakurikuler</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="wrap"><section class="card">
  <h2>Ubah <?= aman($e['nama']) ?></h2>
  <?php if ($galat): ?><p class="galat"><?= aman($galat) ?></p><?php endif; ?>
  <form method="post">
    <label>Jadwal<input name="jadwal" maxlength="60" value="<?= aman($e['jadwal']) ?>"></label>
    <label>Pembina<input name="pembina" maxlength="60" value="<?= aman($e['pembina']) ?>"></label>
    <label>Kuota<input name="kuota" type="number" value="<?= (int)$e['kuota'] ?>"></label>
    <button class="btn primary">Simpan</button>
    <a href="admin.php">Kembali</a>
  </form>
</section></main>
</body>
</html>
