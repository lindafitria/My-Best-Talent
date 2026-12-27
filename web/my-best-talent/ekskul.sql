CREATE DATABASE IF NOT EXISTS pbmp_talent;
USE pbmp_talent;

CREATE TABLE kategori (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(50) NOT NULL
);

CREATE TABLE ekskul (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  kategori_id INT NOT NULL,
  jadwal VARCHAR(60) NOT NULL,
  pembina VARCHAR(60) NOT NULL,
  kuota INT NOT NULL DEFAULT 0,
  deskripsi TEXT,
  FOREIGN KEY (kategori_id) REFERENCES kategori(id)
);

INSERT INTO kategori (nama) VALUES
('Olahraga'), ('Seni'), ('Akademik'), ('Kepemimpinan');

INSERT INTO ekskul (nama, kategori_id, jadwal, pembina, kuota, deskripsi) VALUES
('Basket', 1, 'Senin, 15.30', 'Pak Hendra', 20,
 'Latihan dasar, strategi, dan pertandingan antar kelas.'),
('Paduan Suara', 2, 'Selasa, 15.00', 'Bu Sari', 30,
 'Belajar vokal dan harmoni untuk tampil di acara sekolah.'),
('Robotika', 3, 'Rabu, 15.30', 'Pak Dimas', 15,
 'Merakit dan memprogram robot sederhana.'),
('Pramuka', 4, 'Jumat, 14.30', 'Bu Wati', 40,
 'Kepanduan, kemah, dan latihan kepemimpinan.'),
('Fotografi', 2, 'Kamis, 15.00', 'Pak Rudi', 12,
 'Teknik memotret dan mengedit foto.');
