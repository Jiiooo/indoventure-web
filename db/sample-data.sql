-- Sample data for db_indoventure.destination_detail
--
-- The six destinations shown on the website (frontend/src/data/destinasi.js).
-- They are public tourist places; addresses are general and the coordinates are
-- approximate (good enough for a map pin, not for navigation).
--
-- The image columns are LONGBLOB NOT NULL in the original schema; this sample stores
-- empty blobs. Load real images with LOAD_FILE() or from the backend if you need them.
--
-- Run after db/db_indoventure.sql. This script empties the table first.

USE `db_indoventure`;

DELETE FROM `destination_detail`;

INSERT INTO `destination_detail`
  (`id_destination`, `destination_name`, `destination_description`, `destination_address`,
   `destination_image_1`, `destination_image_2`, `destination_image_3`, `latitude`, `longitude`)
VALUES
  (1, 'Heha Sky View',
      'Dek pandang di perbukitan Patuk. Datang menjelang senja untuk melihat lampu kota Yogyakarta menyala satu per satu.',
      'Patuk, Gunungkidul, DI Yogyakarta', '', '', '', -7.8497, 110.4783),
  (2, 'Desa Wisata Kalibiru',
      'Gardu pandang kayu di Perbukitan Menoreh, sekitar 450 mdpl, menghadap langsung ke Waduk Sermo.',
      'Kokap, Kulon Progo, DI Yogyakarta', '', '', '', -7.8058, 110.1294),
  (3, 'Kali Oyo',
      'Susur sungai dengan ban di antara tebing batu. Airnya paling jernih pada musim kemarau.',
      'Gunungkidul, DI Yogyakarta', '', '', '', -7.9230, 110.5810),
  (4, 'Candi Borobudur',
      'Candi Buddha Mahayana dari abad ke-9. Stupa-stupanya paling berkesan saat matahari baru terbit.',
      'Borobudur, Magelang, Jawa Tengah', '', '', '', -7.6079, 110.2038),
  (5, 'Jalan Malioboro',
      'Jantung kota untuk berjalan kaki, belanja batik, dan menikmati kuliner kaki lima sampai malam.',
      'Kota Yogyakarta, DI Yogyakarta', '', '', '', -7.7926, 110.3658),
  (6, 'Studio Alam Gamplong',
      'Kompleks set film dengan bangunan dan trem bergaya tempo dulu yang kini dibuka untuk wisatawan.',
      'Moyudan, Sleman, DI Yogyakarta', '', '', '', -7.7967, 110.2457);

SELECT `id_destination`, `destination_name`, `latitude`, `longitude` FROM `destination_detail`;
