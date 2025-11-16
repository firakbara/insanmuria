-- YIMBP Landing Page Seed Data
-- Generated: November 16, 2025

-- Insert site settings
INSERT INTO site_settings (
  site_name,
  description,
  whatsapp_1,
  whatsapp_2,
  phone,
  email,
  address,
  bank_name,
  bank_account_name,
  bank_account_number
) VALUES (
  'Yayasan Insan Muria Bakti Pertiwi',
  'Yayasan sosial, pendidikan, dan kemanusiaan yang fokus pada pemberdayaan anak yatim, piatu, dan dhuafa di Kudus, Jawa Tengah',
  '081328588004',
  '085228109222',
  '02912918473',
  'insanmuria@gmail.com',
  'Jl. Raya Besito, Grogol RT 02 RW 04 No. 483, Bakalankrapyak, Kec. Kaliwungu, Kab. Kudus, Jawa Tengah, 59332',
  'BRI',
  'Yayasan Insan Muria Bakti Pertiwi',
  '1234567890123456'
);

-- Insert programs
INSERT INTO programs (title, description, category, image_url, impact, display_order) VALUES
(
  'Program Pendidikan',
  'Bantuan biaya sekolah, buku, dan perlengkapan belajar untuk anak-anak kurang mampu',
  'pendidikan',
  '/images/program-pendidikan.jpg',
  '39 anak mendapat akses pendidikan layak',
  1
),
(
  'Program Sosial',
  'Kegiatan pembinaan karakter, mentoring, dan pengembangan soft skills',
  'sosial',
  '/images/program-sosial.jpg',
  'Kegiatan rutin setiap bulan',
  2
),
(
  'Program Kemanusiaan',
  'Bantuan sembako, kesehatan, dan kebutuhan dasar untuk keluarga dhuafa',
  'kemanusiaan',
  '/images/program-kemanusiaan.jpg',
  'Menjangkau puluhan keluarga di sekitar yayasan',
  3
),
(
  'Kegiatan Ramadan',
  'Buka puasa bersama, santunan yatim, dan bagi-bagi paket sembako',
  'ramadan',
  '/images/program-ramadan.jpg',
  'Program tahunan saat bulan Ramadan',
  4
),
(
  'Kegiatan Sosial Lainnya',
  'Bakti sosial, donor darah, dan kegiatan peduli lingkungan',
  'lainnya',
  '/images/program-lainnya.jpg',
  'Kegiatan berkala sesuai kebutuhan masyarakat',
  5
);

-- Insert testimonials
INSERT INTO testimonials (author_name, author_title, testimonial_text, display_order) VALUES
(
  'Dinas Sosial Kabupaten Kudus',
  'Instansi Pemerintah',
  'YIMBP adalah mitra terpercaya dalam program pemberdayaan masyarakat',
  1
),
(
  'Bapak Susanto',
  'Petinggi Desa Bakalankrapyak',
  'Kehadiran YIMBP sangat membantu anak-anak kurang mampu di desa kami',
  2
),
(
  'Tokoh Masyarakat',
  'Ulama Setempat',
  'Program pendidikan YIMBP memberikan harapan baru bagi generasi muda',
  3
);

-- Insert gallery images (placeholder data)
INSERT INTO gallery_images (title, image_url, category, display_order) VALUES
('Kegiatan Belajar Bersama', '/images/kegiatan1.jpg', 'pendidikan', 1),
('Pembagian Sembako', '/images/kegiatan2.jpg', 'sosial', 2),
('Donor Darah', '/images/kegiatan3.jpg', 'kemanusiaan', 3),
('Buka Puasa Bersama', '/images/kegiatan4.jpg', 'ramadan', 4),
('Bakti Sosial', '/images/kegiatan5.jpg', 'sosial', 5),
('Peresmian Yayasan', '/images/kegiatan6.jpg', 'dokumentasi', 6);

-- Success message
SELECT 'Seed data inserted successfully!' AS message;
