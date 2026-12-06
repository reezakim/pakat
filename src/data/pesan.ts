/**
 * Semua pesan galat dan peringatan untuk Siswa dan Toolman, disalin kata per kata dari aplikasi.
 * `pesan` dan `judul` wajib sama persis dengan fakta. `<...>` diisi data saat tampil.
 * `akhiran` dipakai untuk pesan yang diberi tambahan kalimat oleh aplikasi.
 */
export interface Pesan {
	pesan: string;
	judul?: string;
	akhiran?: string;
	peran: 'siswa' | 'toolman';
	kelompok: string;
	penyebab: string;
	langkah: string;
	tautan?: { href: string; teks: string };
}

const S = 'siswa' as const;
const T = 'toolman' as const;

const kSandi = 'Masuk dan kata sandi';
const kTekan = 'Menekan Pinjam atau Minta di Katalog';
const kPinjam = 'Mengajukan Pinjam';
const kMinta = 'Mengajukan Minta';
const kTambah = 'Mengajukan tambah waktu';
const kProfil = 'Profil dan foto';

const tUbah = 'Data sudah diproses petugas lain';
const tTinjau = 'Meninjau pengajuan';
const tSerah = 'Serah terima';
const tTerima = 'Terima kembali dan periksa';
const tTambah = 'Tambah waktu dan sanksi';
const tAset = 'Verifikasi dan aset';
const tStok = 'Stok';
const tPengguna = 'Pengguna';
const tUnit = 'Alasan unit tidak bisa dipinjam';

const lMasuk = { href: '/mulai/masuk/', teks: 'Masuk ke PIKAT' };
const lSandi = { href: '/mulai/kata-sandi/', teks: 'Kata sandi' };
const lPinjam = { href: '/siswa/pinjam/', teks: 'Mengajukan pinjaman' };
const lMinta = { href: '/siswa/minta/', teks: 'Meminta bahan habis pakai' };
const lTambah = { href: '/siswa/tambah-waktu/', teks: 'Mengajukan tambah waktu' };
const lSanksi = { href: '/siswa/terlambat-dan-sanksi/', teks: 'Terlambat dan sanksi 24 jam' };
const lProfil = { href: '/siswa/profil/', teks: 'Mengubah profil' };
const lTidakBisa = { href: '/siswa/tidak-bisa-meminjam/', teks: 'Kenapa saya tidak bisa meminjam?' };

export const daftarPesan: Pesan[] = [
	// 5.1.1 Login dan kata sandi
	{
		pesan: 'Nama pengguna atau kata sandi salah, atau akun ini tidak bisa masuk lewat halaman ini.',
		peran: S,
		kelompok: kSandi,
		penyebab:
			'Kata sandi salah, nama pengguna tidak ada, atau akun sudah diarsipkan. Ketiganya memakai pesan yang sama. Halaman login yang dipakai tidak berpengaruh, karena kedua halaman login menerima semua akun aktif.',
		langkah:
			'Ketik ulang nama pengguna dan kata sandi persis seperti di kartu login. Bila tetap gagal, minta Toolman atau Admin memeriksa akunmu.',
		tautan: lMasuk,
	},
	{
		judul: 'Terlalu banyak permintaan',
		pesan: 'Silakan coba lagi dalam <detik> detik.',
		peran: S,
		kelompok: kSandi,
		penyebab:
			'Sudah 5 kali mencoba masuk dalam 1 menit dengan nama pengguna yang sama, atau ada 60 percobaan dalam 1 menit dari jaringan yang sama.',
		langkah:
			'Tunggu sampai hitungan detiknya habis, lalu coba lagi pelan-pelan. Pindah ke halaman login yang lain tidak menambah jatah percobaan.',
		tautan: lMasuk,
	},
	{
		pesan: 'Kata sandi baru tidak sama.',
		peran: S,
		kelompok: kSandi,
		penyebab: 'Isi kolom "Ulangi kata sandi baru" berbeda dengan kolom "Kata sandi baru".',
		langkah: 'Ketik ulang kata sandi baru yang sama persis di kedua kolom.',
		tautan: lSandi,
	},
	{
		pesan: 'Kata sandi lama salah.',
		peran: S,
		kelompok: kSandi,
		penyebab:
			'Isi kolom "Kata sandi lama" tidak cocok. Pada akun baru, kata sandi lama adalah kata sandi dari petugas yang kamu pakai untuk masuk.',
		langkah: 'Isi kolom "Kata sandi lama" dengan kata sandi yang tadi kamu pakai untuk masuk.',
		tautan: lSandi,
	},
	{
		pesan: 'Kata sandi baru minimal 10 dan maksimal 72 karakter.',
		peran: S,
		kelompok: kSandi,
		penyebab: 'Kata sandi baru terlalu pendek atau terlalu panjang.',
		langkah: 'Buat kata sandi baru dengan panjang 10 sampai 72 karakter.',
		tautan: lSandi,
	},
	{
		pesan: 'Kata sandi baru harus berbeda dari kata sandi lama.',
		peran: S,
		kelompok: kSandi,
		penyebab: 'Kata sandi baru sama dengan kata sandi lama.',
		langkah: 'Pilih kata sandi baru yang belum pernah kamu pakai di akun ini.',
		tautan: lSandi,
	},

	// 5.1.2 Menekan Pinjam atau Minta
	{
		judul: 'Belum bisa meminjam',
		pesan: 'Kembalikan <nama barang> dulu, sudah terlambat.',
		peran: S,
		kelompok: kTekan,
		penyebab:
			'Kamu masih memegang barang Pinjam yang waktu kembalinya sudah lewat. Judul notifikasinya "Belum bisa meminta" bila kamu menekan Minta.',
		langkah:
			'Bawa barangnya ke Toolman sekarang. Setelah Toolman menekan Terima kembali, blokir ini lepas, tetapi sanksi 24 jam tercatat dan menunggu dimulai.',
		tautan: lSanksi,
	},
	{
		judul: 'Belum bisa meminjam',
		pesan:
			'Kamu tidak bisa meminjam karena pernah terlambat mengembalikan <barang> (<nomor transaksi>). Tunggu <JJ:MM:DD> lagi, sampai <waktu lengkap>. Hanya Toolman yang bisa mencabutnya.',
		peran: S,
		kelompok: kTekan,
		penyebab:
			'Sanksi 24 jam sedang berjalan karena kamu pernah terlambat mengembalikan barang.',
		langkah:
			'Tunggu sampai waktu yang tertulis di pesan. Sanksi bisa dicabut lebih awal oleh Toolman atau Admin, dengan alasan yang dicatat.',
		tautan: lSanksi,
	},
	{
		judul: 'Keranjang penuh',
		pesan: 'Paling banyak 20 barang sekali ajukan. Ajukan dulu, lalu pilih lagi.',
		peran: S,
		kelompok: kTekan,
		penyebab: 'Keranjang sudah berisi 20 barang. Batasnya 20 barang per pengajuan.',
		langkah: 'Kirim dulu pengajuan untuk barang yang sudah di keranjang, lalu pilih barang berikutnya.',
		tautan: lPinjam,
	},
	{
		pesan:
			'Sanksi menunggu karena terlambat mengembalikan <barang> (<nomor transaksi>). Mulai berlaku 24 jam saat kamu menekan Pinjam atau Minta.',
		peran: S,
		kelompok: kTekan,
		penyebab:
			'Toolman menerima barangmu setelah waktu kembali yang disetujui. Sanksinya sudah tercatat, tetapi belum berjalan.',
		langkah:
			'Hitungan 24 jam dimulai saat kamu menekan Pinjam atau Minta, atau saat mengirim pengajuan. Selama 24 jam itu kamu tidak bisa meminjam atau meminta.',
		tautan: lSanksi,
	},

	// 5.1.3 Mengajukan Pinjam
	{
		pesan: 'Tulis untuk apa barang ini dipinjam.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Kolom "Tujuan" masih kosong.',
		langkah: 'Isi "Tujuan", misalnya: praktik konfigurasi jaringan.',
		tautan: lPinjam,
	},
	{
		pesan: 'Isi kapan barang akan dikembalikan.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Kolom "Waktu kembali" atau "Waktu kembali baru" masih kosong.',
		langkah:
			'Saat mengajukan pinjaman, tekan Sekarang lalu +30 menit atau +1 jam. Saat mengajukan tambah waktu, tekan +30 menit atau +1 jam.',
		tautan: lPinjam,
	},
	{
		pesan: 'Waktu kembali harus setelah waktu sekarang.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Waktu yang kamu isi sudah lewat.',
		langkah: 'Tekan Sekarang, lalu +30 menit atau +1 jam sampai waktunya sesuai.',
		tautan: lPinjam,
	},
	{
		pesan: 'Centang "Ajukan tetap" bila tetap ingin mengajukan.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Ada barang di keranjang yang sudah lewat batas jam pinjamnya.',
		langkah:
			'Centang "Ajukan tetap" bila kamu tetap butuh barangnya. Pengajuan tetap terkirim, tetapi Toolman bisa menolaknya.',
		tautan: lPinjam,
	},
	{
		pesan: 'Tujuan peminjaman wajib diisi.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Kolom "Tujuan" kosong saat pengajuan dikirim.',
		langkah: 'Isi "Tujuan", lalu tekan Ajukan lagi.',
		tautan: lPinjam,
	},
	{
		pesan: 'Keranjang masih kosong. Pilih minimal satu barang.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Belum ada barang di keranjang.',
		langkah: 'Tekan Pinjam pada kartu barang di Katalog, lalu ajukan lagi.',
		tautan: lPinjam,
	},
	{
		pesan: 'Ada barang yang sudah tidak dapat dipinjam. Muat ulang katalog.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Salah satu barang di keranjang sudah tidak bisa dipinjam saat pengajuan dikirim.',
		langkah: 'Muat ulang halaman Katalog, periksa isi keranjang, lalu ajukan lagi.',
		tautan: lPinjam,
	},
	{
		pesan: 'Jumlah <nama barang> minimal 1.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Jumlah barang itu di pengajuan kurang dari 1.',
		langkah: 'Untuk Minta, isi jumlah mulai dari 1. Untuk Pinjam, hapus barang dari keranjang lalu pilih lagi.',
	},
	{
		pesan: 'Maksimal 1 <nama barang> per siswa. Hapus dari keranjang, lalu pilih lagi.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Satu siswa hanya boleh memegang 1 unit untuk setiap jenis barang Pinjam.',
		langkah: 'Hapus barang itu dari keranjang, lalu pilih lagi satu unit saja.',
		tautan: lPinjam,
	},
	{
		pesan: 'Kamu masih meminjam <nama barang> (<nomor transaksi>). Kembalikan dulu sebelum meminjam lagi.',
		peran: S,
		kelompok: kPinjam,
		penyebab:
			'Kamu masih memegang barang jenis yang sama: pengajuannya menunggu persetujuan, sudah disetujui, atau barangnya sedang kamu pinjam.',
		langkah:
			'Kembalikan barangnya ke Toolman. Begitu Toolman menekan Terima kembali, jenis barang itu bisa kamu pinjam lagi.',
		tautan: lTidakBisa,
	},
	{
		pesan: 'Barang ini baru saja kamu ajukan. Maksimal 1 unit per barang.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Pengajuan untuk barang yang sama baru saja terkirim, misalnya karena tombol ditekan dua kali.',
		langkah: 'Buka Pinjaman saya dan periksa pengajuan yang sudah terkirim.',
		tautan: lPinjam,
	},
	{
		pesan: '<nama barang> hanya tersedia <n> unit.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Unit yang tersedia berkurang sejak kamu memasukkan barang ke keranjang.',
		langkah: 'Muat ulang Katalog dan pilih barang yang masih tersedia.',
		tautan: lPinjam,
	},
	{
		pesan:
			'<nama barang> biasanya tidak dipinjamkan setelah <HH.MM> WIB supaya tidak terlambat dikembalikan. Centang "Ajukan tetap" bila tetap ingin mengajukan.',
		peran: S,
		kelompok: kPinjam,
		penyebab: 'Barang itu punya batas jam pinjam, dan jamnya sudah lewat.',
		langkah: 'Centang "Ajukan tetap" bila kamu tetap butuh. Toolman yang memutuskan.',
		tautan: lPinjam,
	},

	// 5.1.4 Mengajukan Minta
	{
		pesan: 'Isi jumlahnya.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Kolom jumlah untuk salah satu barang masih kosong.',
		langkah: 'Isi jumlah yang kamu butuhkan, mulai dari 1.',
		tautan: lMinta,
	},
	{
		pesan: 'Jumlah minimal 1.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Jumlah yang diisi kurang dari 1.',
		langkah: 'Isi jumlah mulai dari 1. Bila tidak jadi meminta barang itu, tekan Batal minta pada kartunya.',
		tautan: lMinta,
	},
	{
		pesan: 'Paling banyak <jumlah>.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Jumlah melebihi stok tersedia atau batas per permintaan.',
		langkah: 'Isi jumlah yang sama dengan atau di bawah angka di pesan.',
		tautan: lMinta,
	},
	{
		pesan: 'Tulis untuk apa barang ini diminta.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Kolom "Tujuan" masih kosong.',
		langkah: 'Isi "Tujuan", misalnya untuk praktik membuat kabel LAN.',
		tautan: lMinta,
	},
	{
		pesan: 'Tujuan permintaan wajib diisi.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Kolom "Tujuan" kosong saat permintaan dikirim.',
		langkah: 'Isi "Tujuan", lalu tekan Ajukan lagi.',
		tautan: lMinta,
	},
	{
		pesan: 'Belum ada barang yang diminta. Pilih minimal satu barang.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Belum ada barang yang ditandai untuk diminta.',
		langkah: 'Di tab Minta, tekan Minta pada kartu barang, lalu ajukan lagi.',
		tautan: lMinta,
	},
	{
		pesan: 'Ada barang yang sudah tidak dapat diminta. Muat ulang katalog.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Salah satu barang sudah tidak bisa diminta saat permintaan dikirim.',
		langkah: 'Muat ulang halaman Katalog, periksa barang yang diminta, lalu ajukan lagi.',
		tautan: lMinta,
	},
	{
		pesan: '<nama barang> maksimal <jumlah> per permintaan.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Barang itu punya batas jumlah per permintaan.',
		langkah: 'Kurangi jumlahnya sampai sama dengan atau di bawah batas.',
		tautan: lMinta,
	},
	{
		pesan: '<nama barang> habis.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Stok barang itu sudah habis saat permintaan dikirim.',
		langkah: 'Tekan Batal minta pada barang itu, lalu ajukan barang yang lain. Tanyakan ke Toolman kapan stoknya ditambah.',
		tautan: lMinta,
	},
	{
		pesan: '<nama barang> hanya tersedia <jumlah>.',
		peran: S,
		kelompok: kMinta,
		penyebab: 'Jumlah yang diminta lebih besar dari stok tersedia.',
		langkah: 'Kurangi jumlahnya sampai sama dengan atau di bawah stok tersedia.',
		tautan: lMinta,
	},

	// 5.1.5 Tambah waktu
	{
		pesan: 'Waktu kembali baru harus setelah waktu kembali sekarang, <waktu>.',
		peran: S,
		kelompok: kTambah,
		penyebab: 'Waktu yang kamu isi tidak lebih lambat dari waktu kembali yang sedang berlaku.',
		langkah: 'Tekan +30 menit atau +1 jam sampai waktunya setelah waktu kembali sekarang.',
		tautan: lTambah,
	},
	{
		pesan: 'Waktu kembali baru harus setelah waktu sekarang.',
		peran: S,
		kelompok: kTambah,
		penyebab: 'Waktu yang kamu isi sudah lewat.',
		langkah: 'Tekan +30 menit atau +1 jam sampai waktunya setelah waktu sekarang.',
		tautan: lTambah,
	},
	{
		pesan: 'Alasan tambah waktu wajib diisi.',
		peran: S,
		kelompok: kTambah,
		penyebab: 'Kolom "Alasan" masih kosong.',
		langkah: 'Tulis kenapa kamu butuh waktu lebih, lalu tekan Ajukan.',
		tautan: lTambah,
	},
	{
		pesan: 'Tambah waktu hanya untuk barang yang sedang dipinjam.',
		peran: S,
		kelompok: kTambah,
		penyebab: 'Status transaksinya bukan "Sedang dipinjam". Contohnya, barang belum diserahkan atau sudah dikembalikan.',
		langkah: 'Periksa status transaksi di Pinjaman saya.',
		tautan: lTambah,
	},
	{
		pesan: 'Sudah terlambat, jadi tambah waktu tidak bisa diajukan lagi.',
		peran: S,
		kelompok: kTambah,
		penyebab: 'Waktu kembali sudah lewat.',
		langkah: 'Kembalikan barangnya ke Toolman secepatnya.',
		tautan: lSanksi,
	},
	{
		pesan: 'Masih ada permintaan tambah waktu yang menunggu keputusan.',
		peran: S,
		kelompok: kTambah,
		penyebab: 'Permintaan tambah waktu sebelumnya belum diputuskan Toolman.',
		langkah: 'Tunggu keputusan Toolman. Selama belum disetujui, waktu kembali lama tetap berlaku.',
		tautan: lTambah,
	},
	{
		pesan: 'Permintaan tambah waktu sebelumnya ditolak, jadi waktu kembali tetap.',
		peran: S,
		kelompok: kTambah,
		penyebab: 'Toolman pernah menolak tambah waktu untuk transaksi ini. Setelah ditolak, transaksi itu tidak bisa mengajukan lagi.',
		langkah: 'Kembalikan barang sesuai waktu kembali yang berlaku.',
		tautan: lTambah,
	},

	// 5.1.6 Profil
	{
		pesan: 'Nama wajib diisi, maksimal 255 karakter.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Kolom "Nama lengkap" kosong atau terlalu panjang.',
		langkah: 'Isi nama lengkapmu, paling banyak 255 karakter.',
		tautan: lProfil,
	},
	{
		pesan: 'NIS hanya boleh berisi angka, maksimal 20 digit.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Kolom "NIS" berisi huruf, spasi, atau lebih dari 20 digit.',
		langkah: 'Isi NIS dengan angka saja.',
		tautan: lProfil,
	},
	{
		pesan: 'NIS ini sudah dipakai akun lain, hubungi Toolman.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'NIS yang sama sudah tercatat di akun lain.',
		langkah: 'Periksa lagi NIS-mu. Bila sudah benar, sampaikan ke Toolman.',
		tautan: lProfil,
	},
	{
		pesan: 'Berkas bukan foto. Gunakan JPG, PNG, atau WebP.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Berkas yang dipilih bukan JPG, PNG, atau WebP.',
		langkah: 'Pilih foto berformat JPG, PNG, atau WebP.',
		tautan: lProfil,
	},
	{
		pesan: 'Ukuran foto maksimal 5 MB.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Ukuran foto lebih dari 5 MB.',
		langkah: 'Perkecil fotonya atau pilih foto lain.',
		tautan: lProfil,
	},
	{
		pesan: 'Berkas foto gagal diunggah. Coba lagi.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Unggahan terputus atau gagal. Unggahan juga dibatasi 10 kali per menit.',
		langkah: 'Tunggu sebentar, lalu unggah lagi.',
		tautan: lProfil,
	},
	{
		pesan: 'Foto tidak bisa dibaca. Coba foto lain.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Berkas foto rusak atau tidak bisa dibuka.',
		langkah: 'Pilih foto yang lain.',
		tautan: lProfil,
	},
	{
		pesan: 'Resolusi foto terlalu besar. Perkecil dulu, lalu unggah lagi.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Ukuran gambar dalam piksel terlalu besar.',
		langkah: 'Perkecil ukuran fotonya, lalu unggah lagi.',
		tautan: lProfil,
	},
	{
		pesan: 'Foto gagal diolah. Coba foto lain.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Foto tidak bisa diolah ulang oleh aplikasi.',
		langkah: 'Pilih foto yang lain.',
		tautan: lProfil,
	},
	{
		pesan: 'Foto gagal disimpan. Coba lagi.',
		peran: S,
		kelompok: kProfil,
		penyebab: 'Foto sudah diolah, tetapi gagal disimpan.',
		langkah: 'Coba simpan lagi. Bila terus gagal, sampaikan ke Toolman.',
		tautan: lProfil,
	},

	// 5.2.1 Data sudah berubah
	...[
		'Pengajuan ini sudah diproses.',
		'Permintaan ini sudah diproses.',
		'Transaksi ini tidak sedang menunggu diambil.',
		'Permintaan ini tidak sedang menunggu diambil.',
		'Laporan ini sudah diteruskan atau sudah selesai.',
		'Kasus ini tidak sedang ditangani Kaprog.',
	].map(
		(pesan): Pesan => ({
			pesan,
			akhiran: ' Status saat ini: <status>.',
			peran: T,
			kelompok: tUbah,
			penyebab: 'Transaksi atau kasus ini sudah diproses petugas lain, jadi statusnya berubah.',
			langkah: 'Muat ulang halaman dan lihat status di pesan. Lanjutkan dari status itu.',
		}),
	),

	// 5.2.2 Meninjau
	{
		pesan: 'Pilih satu unit.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Ada barang yang unitnya belum dipilih.',
		langkah: 'Pilih satu unit di setiap kolom "Pilih unit".',
	},
	{
		pesan: 'Waktu kembali harus setelah waktu sekarang.',
		peran: T,
		kelompok: tTinjau,
		penyebab: '"Waktu kembali yang disetujui" sudah lewat.',
		langkah: 'Isi waktu kembali setelah waktu sekarang.',
	},
	{
		pesan: 'Paling banyak <jumlah>.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Jumlah yang diberikan melebihi batas: jumlah diminta, stok tersedia, atau batas per permintaan.',
		langkah: 'Isi jumlah sama dengan atau di bawah angka di pesan.',
	},
	{
		pesan: 'Paling sedikit 0.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Jumlah yang diberikan kurang dari 0.',
		langkah: 'Isi 0 bila barang itu tidak diberikan.',
	},
	{
		pesan: 'Alasan penolakan wajib diisi supaya siswa tahu langkah berikutnya.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Kolom "Alasan penolakan" kosong.',
		langkah: 'Tulis alasan yang bisa dipahami siswa. Siswa akan membacanya.',
	},
	{
		pesan: 'Waktu kembali yang disetujui harus setelah waktu sekarang.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Waktu kembali yang diminta siswa sudah lewat saat ditinjau.',
		langkah: 'Ubah "Waktu kembali yang disetujui" menjadi setelah waktu sekarang.',
	},
	{
		pesan: 'Pilih unit untuk setiap barang sebelum menyetujui.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Ada barang yang unitnya belum dipilih.',
		langkah: 'Pilih unit di setiap kolom "Pilih unit", lalu tekan Setujui.',
	},
	{
		pesan: 'Satu unit tidak boleh dipilih dua kali.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Unit yang sama dipilih di dua kolom.',
		langkah: 'Pilih unit yang berbeda untuk setiap kolom.',
	},
	{
		pesan: 'Unit yang dipilih tidak sesuai dengan barang yang diminta.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Unit yang dipilih bukan dari jenis barang yang diajukan siswa.',
		langkah: 'Muat ulang halaman, lalu pilih unit dari barang yang sama.',
	},
	{
		pesan: '<nomor inventaris>: <alasan unit tidak layak>',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Unit yang dipilih tidak layak dipinjam saat disetujui atau diserahkan. Alasannya tertulis setelah nomor inventaris.',
		langkah: 'Pilih unit lain. Daftar alasan ada di kelompok "Alasan unit tidak bisa dipinjam".',
	},
	{
		pesan: 'Unit ini baru saja dialokasikan ke pengajuan lain. Pilih unit lain.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Unit itu dipilih untuk pengajuan lain pada saat yang hampir bersamaan.',
		langkah: 'Pilih unit lain.',
	},
	{
		pesan: 'Isi jumlah <nama barang> yang diberikan.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Kolom jumlah yang diberikan kosong.',
		langkah: 'Isi jumlahnya. Isi 0 bila barang itu tidak diberikan.',
	},
	{
		pesan: 'Jumlah <nama barang> tidak boleh kurang dari 0.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Jumlah yang diberikan bernilai negatif.',
		langkah: 'Isi 0 atau lebih.',
	},
	{
		pesan: 'Jumlah <nama barang> tidak boleh melebihi yang diminta, <jumlah>.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Jumlah yang diberikan lebih besar dari permintaan siswa.',
		langkah: 'Isi jumlah sama dengan atau di bawah jumlah yang diminta.',
	},
	{
		pesan: '<nama barang> hanya tersedia <jumlah>.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Stok tersedia lebih kecil dari jumlah yang akan diberikan.',
		langkah: 'Kurangi jumlahnya, atau tambah stok lebih dulu.',
	},
	{
		pesan: 'Semua jumlah 0. Gunakan Tolak dan tulis alasannya.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Semua barang diberi jumlah 0, jadi tidak ada yang disetujui.',
		langkah: 'Tekan Tolak dan tulis alasan penolakannya.',
	},
	{
		pesan: 'Transaksi ini peminjaman, bukan permintaan barang habis pakai.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Transaksi Pinjam diproses dengan cara Minta.',
		langkah: 'Muat ulang halaman, lalu tinjau lagi.',
	},
	{
		pesan: 'Permintaan barang habis pakai diproses tanpa unit dan waktu kembali.',
		peran: T,
		kelompok: tTinjau,
		penyebab: 'Transaksi Minta diproses dengan cara Pinjam.',
		langkah: 'Muat ulang halaman, lalu tinjau lagi.',
	},

	// 5.2.3 Serah terima
	{
		pesan: 'Stok <nama barang> tidak cukup, sisa <jumlah>.',
		peran: T,
		kelompok: tSerah,
		penyebab: 'Saldo stok lebih kecil dari jumlah yang disetujui.',
		langkah: 'Tambah stok bila barangnya ada, atau periksa saldo dengan Koreksi.',
	},
	{
		pesan: 'Stok barang ini belum tercatat.',
		peran: T,
		kelompok: tSerah,
		penyebab: 'Barang habis pakai ini belum punya catatan stok.',
		langkah: 'Catat stoknya di menu Stok lebih dulu.',
	},

	// 5.2.4 Terima kembali dan periksa
	{
		pesan: 'Pilih minimal satu unit yang diterima.',
		peran: T,
		kelompok: tTerima,
		penyebab: 'Semua centang di "Unit yang diterima sekarang" dihapus.',
		langkah: 'Centang unit yang benar-benar dikembalikan.',
	},
	{
		pesan: 'Ada permintaan tambah waktu yang belum diputuskan. Putuskan dulu.',
		peran: T,
		kelompok: tTerima,
		penyebab: 'Siswa mengajukan tambah waktu yang belum disetujui atau ditolak.',
		langkah: 'Putuskan permintaan di antrean "Tambah waktu menunggu", lalu terima kembali.',
	},
	{
		pesan: 'Ada unit yang tidak sedang dipinjam pada transaksi ini. Muat ulang halaman.',
		peran: T,
		kelompok: tTerima,
		penyebab: 'Salah satu unit sudah diterima, mungkin oleh petugas lain.',
		langkah: 'Muat ulang halaman dan periksa unit yang tersisa.',
	},
	{
		pesan: 'Unit ini tidak sedang menunggu pemeriksaan.',
		peran: T,
		kelompok: tTerima,
		penyebab: 'Unit ini sudah diperiksa, atau belum diterima kembali.',
		langkah: 'Muat ulang Meja Toolman.',
	},
	{
		pesan: 'Hasil layak hanya untuk kondisi Baik atau Kurang baik.',
		peran: T,
		kelompok: tTerima,
		penyebab: 'Hasil "Layak, kembali tersedia" dipasangkan dengan kondisi selain Baik atau Kurang baik.',
		langkah: 'Pilih kondisi Baik atau Kurang baik, atau ganti hasilnya menjadi rusak.',
	},
	{
		pesan: 'Hasil rusak harus dicatat dengan kondisi Rusak berat.',
		peran: T,
		kelompok: tTerima,
		penyebab: 'Hasil "Rusak, perlu tindak lanjut" dipasangkan dengan kondisi selain Rusak berat.',
		langkah: 'Pilih kondisi Rusak berat.',
	},
	{
		pesan: 'Catatan kerusakan wajib diisi supaya bisa ditindaklanjuti.',
		peran: T,
		kelompok: tTerima,
		penyebab: 'Kolom "Catatan kerusakan" kosong untuk hasil rusak.',
		langkah: 'Tulis kerusakan yang terlihat. Catatan ini dibaca Kaprog.',
	},

	// 5.2.5 Tambah waktu dan sanksi
	{
		pesan: 'Waktu kembali baru harus setelah waktu sekarang.',
		peran: T,
		kelompok: tTambah,
		penyebab: '"Waktu kembali baru" yang diisi sudah lewat.',
		langkah: 'Isi waktu setelah waktu sekarang.',
	},
	{
		pesan: 'Waktu kembali baru harus setelah waktu kembali sekarang, <waktu>.',
		peran: T,
		kelompok: tTambah,
		penyebab: '"Waktu kembali baru" tidak lebih lambat dari waktu kembali yang berlaku.',
		langkah: 'Isi waktu setelah waktu kembali sekarang.',
	},
	{
		pesan: 'Alasan penolakan wajib diisi supaya siswa tahu langkah berikutnya.',
		peran: T,
		kelompok: tTambah,
		penyebab: 'Kolom "Alasan penolakan" kosong saat menolak tambah waktu.',
		langkah: 'Tulis alasannya. Siswa akan membacanya.',
	},
	{
		pesan: 'Permintaan ini sudah diputuskan: <status>.',
		peran: T,
		kelompok: tTambah,
		penyebab: 'Permintaan tambah waktu ini sudah disetujui atau ditolak, mungkin oleh petugas lain.',
		langkah: 'Muat ulang Meja Toolman.',
	},
	{
		pesan: 'Alasan pencabutan wajib diisi.',
		peran: T,
		kelompok: tTambah,
		penyebab: 'Kolom "Alasan pencabutan" kosong.',
		langkah: 'Tulis alasannya. Alasan tercatat di riwayat siswa dan audit log.',
	},
	{
		pesan: 'Siswa ini tidak sedang kena sanksi.',
		peran: T,
		kelompok: tTambah,
		penyebab: 'Siswa tidak punya sanksi yang menunggu atau berjalan.',
		langkah: 'Muat ulang halaman. Tidak ada yang perlu dicabut.',
	},
	{
		pesan: 'Sanksi ini sudah selesai atau sudah dicabut.',
		peran: T,
		kelompok: tTambah,
		penyebab: '24 jam sanksi sudah habis, atau sanksi sudah dicabut petugas lain.',
		langkah: 'Muat ulang halaman.',
	},

	// 5.2.6 Verifikasi dan aset
	{
		pesan: 'Pilih kondisi.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Kolom "Kondisi fisik sekarang" belum dipilih.',
		langkah: 'Pilih kondisi sesuai pemeriksaan fisik.',
	},
	{
		pesan: 'Aset ini sudah diverifikasi.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Aset ini sudah diverifikasi, mungkin oleh petugas lain.',
		langkah: 'Muat ulang halaman.',
	},
	{
		pesan: 'Pilih kondisi Baik, Kurang baik, atau Rusak berat.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Kondisi yang dipilih bukan salah satu dari tiga pilihan itu.',
		langkah: 'Pilih Baik, Kurang baik, atau Rusak berat.',
	},
	{
		pesan: 'Unit ini sedang terikat peminjaman. Kondisi, status, barang, dan arsip diubah lewat alur peminjaman.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Unit ini sedang ada di transaksi peminjaman.',
		langkah: 'Ubah lewat Meja Toolman: serahkan, terima kembali, lalu periksa.',
	},
	{
		pesan: 'Unit "Tersedia" harus berkondisi Baik atau Kurang baik.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Status Tersedia dipasangkan dengan kondisi yang tidak bisa dipinjam.',
		langkah: 'Ganti kondisinya, atau pilih status lain.',
	},
	{
		pesan: 'Status "<status>" hanya diatur lewat alur peminjaman.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Status itu hanya bisa berubah lewat Meja Toolman.',
		langkah: 'Pilih status lain, atau proses lewat Meja Toolman.',
	},
	{
		pesan: 'Barang habis pakai dicatat di menu Stok, bukan sebagai aset.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Barang yang dipilih adalah barang habis pakai.',
		langkah: 'Catat barang ini di menu Stok.',
	},
	{
		pesan: 'Pilih satu foto.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Foto model belum dipilih.',
		langkah: 'Pilih satu foto model.',
	},
	{
		pesan: 'Aset terpilih berasal dari <n> barang berbeda. Pilih aset dari satu barang saja.',
		peran: T,
		kelompok: tAset,
		penyebab: '"Pasang foto model" hanya untuk aset dari satu barang.',
		langkah: 'Centang aset dari satu barang saja.',
	},
	{
		pesan: 'Foto ini bukan foto model dari aset yang dipilih.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Foto yang dipilih milik barang lain.',
		langkah: 'Pilih foto dari barang yang sama.',
	},
	{
		pesan: 'Foto ini bukan foto model dari aset tersebut.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Foto yang dipilih milik barang lain.',
		langkah: 'Pilih foto dari barang yang sama.',
	},
	{
		pesan: 'Dipakai <n> aset. Lepas dulu fotonya dari aset tersebut.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Foto yang akan dihapus masih dipakai aset.',
		langkah: 'Lepas foto itu dari asetnya lebih dulu, lalu hapus.',
	},
	{
		pesan: 'Foto sudah tidak ada. Muat ulang halaman.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Foto sudah dihapus, mungkin oleh petugas lain.',
		langkah: 'Muat ulang halaman.',
	},
	{
		pesan: 'Ada aset yang tidak ditemukan. Muat ulang halaman.',
		peran: T,
		kelompok: tAset,
		penyebab: 'Salah satu aset terpilih sudah tidak ada.',
		langkah: 'Muat ulang halaman, lalu pilih lagi.',
	},

	// 5.2.7 Stok
	{
		pesan: 'Catatan koreksi wajib diisi.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Kolom "Catatan" kosong saat koreksi.',
		langkah: 'Tulis alasan koreksi, misalnya hasil hitung fisik.',
	},
	{
		pesan: 'Jumlahnya sama dengan saldo, tidak ada yang dikoreksi.',
		peran: T,
		kelompok: tStok,
		penyebab: '"Jumlah sebenarnya" sama dengan saldo sekarang.',
		langkah: 'Tidak perlu koreksi. Tutup jendelanya.',
	},
	{
		pesan: 'Saldo baru saja berubah menjadi <jumlah>. Hitung ulang, lalu coba lagi.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Saldo berubah saat jendela koreksi terbuka, misalnya karena ada barang diserahkan.',
		langkah: 'Hitung ulang stok fisik, lalu koreksi lagi.',
	},
	{
		pesan: 'Jumlah tambahan harus bilangan bulat mulai dari 1.',
		peran: T,
		kelompok: tStok,
		penyebab: '"Jumlah yang ditambahkan" kosong, nol, atau pecahan.',
		langkah: 'Isi bilangan bulat mulai dari 1.',
	},
	{
		pesan: 'Jumlah sebenarnya harus bilangan bulat mulai dari 0.',
		peran: T,
		kelompok: tStok,
		penyebab: '"Jumlah sebenarnya" negatif atau pecahan.',
		langkah: 'Isi bilangan bulat mulai dari 0.',
	},
	{
		pesan: 'Saldo melebihi batas yang bisa dicatat.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Saldo setelah ditambah terlalu besar.',
		langkah: 'Periksa lagi jumlah yang diisi.',
	},
	{
		pesan: 'Jenis dengan nama, merek, dan spesifikasi ini sudah ada di Katalog.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Jenis bahan yang sama sudah ada.',
		langkah: 'Pakai jenis yang sudah ada, lalu tambah stoknya.',
	},
	{
		pesan: 'Nama wajib diisi.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Kolom "Nama" kosong.',
		langkah: 'Isi nama jenis bahan.',
	},
	{
		pesan: 'Satuan wajib diisi.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Kolom "Satuan" kosong.',
		langkah: 'Isi satuan, misalnya roll, bungkus, atau pcs.',
	},
	{
		pesan: 'Stok awal wajib diisi, boleh 0.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Kolom "Stok awal" kosong.',
		langkah: 'Isi stok awal. Boleh 0.',
	},
	{
		pesan: 'Pilih kategori yang masih aktif.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Kategori kosong atau sudah dinonaktifkan.',
		langkah: 'Pilih kategori yang aktif.',
	},
	{
		pesan: 'Merek tidak ditemukan.',
		peran: T,
		kelompok: tStok,
		penyebab: 'Merek yang dipilih sudah tidak ada.',
		langkah: 'Muat ulang halaman, lalu pilih merek lagi atau kosongkan.',
	},
	{
		pesan: 'Keterangan kemasan maksimal 255 karakter.',
		peran: T,
		kelompok: tStok,
		penyebab: '"Keterangan kemasan" terlalu panjang.',
		langkah: 'Persingkat keterangannya.',
	},

	// 5.2.9 Pengguna
	{
		pesan: 'Kelas wajib diisi untuk akun siswa.',
		peran: T,
		kelompok: tPengguna,
		penyebab: 'Kolom "Kelas" kosong pada akun siswa.',
		langkah: 'Isi kelas seperti XI TKJ 1.',
	},
	{
		pesan: 'NIS hanya boleh berisi angka, maksimal 20 digit.',
		peran: T,
		kelompok: tPengguna,
		penyebab: 'Kolom "NIS" berisi selain angka, atau lebih dari 20 digit.',
		langkah: 'Isi NIS dengan angka saja.',
	},
	{
		pesan: 'NIS ini sudah dipakai akun lain, hubungi Toolman.',
		peran: T,
		kelompok: tPengguna,
		penyebab: 'NIS yang sama sudah tercatat di akun lain.',
		langkah: 'Cari akun yang memakai NIS itu di menu Pengguna dan periksa mana yang benar.',
	},
	{
		pesan: 'Nama wajib diisi, maksimal 255 karakter.',
		peran: T,
		kelompok: tPengguna,
		penyebab: 'Kolom "Nama" kosong atau terlalu panjang.',
		langkah: 'Isi nama, paling banyak 255 karakter.',
	},
	{
		pesan: 'Kata sandi akun sendiri diganti lewat Profil saya, dengan kata sandi lama.',
		peran: T,
		kelompok: tPengguna,
		penyebab: 'Admin mencoba mengganti kata sandinya sendiri di menu Pengguna.',
		langkah: 'Buka Profil saya, lalu tekan Ganti kata sandi.',
	},
	{
		pesan: 'Anda tidak bisa menurunkan peran akun sendiri.',
		peran: T,
		kelompok: tPengguna,
		penyebab: 'Admin mencoba mengubah peran akunnya sendiri menjadi bukan Admin.',
		langkah: 'Minta Admin lain mengubahnya bila memang perlu.',
	},

	// 5.3 Alasan unit tidak bisa dipinjam
	{
		pesan: 'Unit ini sudah diarsipkan.',
		peran: T,
		kelompok: tUnit,
		penyebab: 'Unit sudah dinonaktifkan.',
		langkah: 'Pilih unit lain.',
	},
	{
		pesan: 'Unit ini perlu diverifikasi Toolman dulu sebelum bisa dipinjam.',
		peran: T,
		kelompok: tUnit,
		penyebab: 'Unit masih bertanda "Perlu verifikasi".',
		langkah: 'Verifikasi unit itu, atau pilih unit lain.',
	},
	{
		pesan: 'Unit ini terpasang tetap di <lokasi>.',
		peran: T,
		kelompok: tUnit,
		penyebab: 'Unit berstatus "Terpasang tetap, tidak dipinjamkan".',
		langkah: 'Pilih unit lain.',
	},
	{
		pesan: 'Unit ini tidak bisa dipinjam: kondisinya rusak berat.',
		peran: T,
		kelompok: tUnit,
		penyebab: 'Hanya kondisi Baik dan Kurang baik yang bisa dipinjam.',
		langkah: 'Pilih unit lain.',
	},
	{
		pesan: 'Unit ini tidak bisa dipinjam: kondisinya belum diperiksa.',
		peran: T,
		kelompok: tUnit,
		penyebab: 'Kondisi unit masih "Belum diperiksa".',
		langkah: 'Periksa dan ubah kondisi unit, atau pilih unit lain.',
	},
	{
		pesan: 'Unit ini tidak bisa dipinjam: <status operasional, huruf kecil>.',
		peran: T,
		kelompok: tUnit,
		penyebab: 'Status unit bukan "Tersedia", misalnya "Dalam perbaikan" atau "Menunggu pemeriksaan".',
		langkah: 'Pilih unit lain.',
	},
];
