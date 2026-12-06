// Pemeriksaan isi PAKAT terhadap berkas fakta aplikasi.
// Berkas fakta tidak ikut di repo. Lokasinya dari env PAKAT_FAKTA, atau dicari otomatis: berkas .md di
// folder proyek (satu tingkat) yang memuat judul "## 0. Berubah sejak versi lama" dan "## 1. Umum".
// Bila tidak ditemukan, pemeriksaan dilewati dengan kode keluar 0.
// 1. Setiap <Ui>...</Ui> di src/content harus ada kata per kata di fakta, di luar bagian 0.
// 2. Setiap pesan di src/data/pesan.ts harus ada di fakta, di luar bagian 0.
// 3. Setiap <Galat pesan=...> harus cocok dengan salah satu pesan di src/data/pesan.ts.
// 4. Kata dan tanda terlarang tidak boleh ada di teks situs.
// 5. Alamat aplikasi hanya ditulis di src/config.ts.
// 6. Setiap artikel punya frontmatter `fakta`.
// 7. Bila dist/ ada: semua tautan internal di HTML menunjuk halaman yang ada.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.relative(root, p).replaceAll('\\', '/');
const gagal = [];
const catat = (berkas, pesan) => gagal.push(`${berkas}: ${pesan}`);

function semuaBerkas(dir, cocok) {
	if (!fs.existsSync(dir)) return [];
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		const p = path.join(dir, e.name);
		if (e.isDirectory()) return semuaBerkas(p, cocok);
		return cocok(p) ? [p] : [];
	});
}

// Cari berkas fakta
const PENANDA_0 = '## 0. Berubah sejak versi lama';
const PENANDA_1 = '\n## 1. Umum';
function cariFakta() {
	if (process.env.PAKAT_FAKTA) {
		const p = path.resolve(root, process.env.PAKAT_FAKTA);
		return fs.existsSync(p) ? p : null;
	}
	const lewati = new Set(['node_modules', 'dist', 'src', 'public', 'scripts', '.git', '.astro']);
	const kandidat = fs
		.readdirSync(root, { withFileTypes: true })
		.filter((e) => e.isDirectory() && !lewati.has(e.name))
		.flatMap((e) => fs.readdirSync(path.join(root, e.name)).map((n) => path.join(root, e.name, n)))
		.filter((p) => p.endsWith('.md') && fs.statSync(p).isFile());
	return kandidat.find((p) => {
		const isi = fs.readFileSync(p, 'utf8');
		return isi.includes(PENANDA_0) && isi.includes(PENANDA_1);
	}) ?? null;
}
const berkasFakta = cariFakta();
if (!berkasFakta) {
	console.log('Lewati cek-ui: berkas fakta tidak ada');
	process.exit(0);
}

// Fakta tanpa bagian 0
const faktaMentah = fs.readFileSync(berkasFakta, 'utf8');
const awal0 = faktaMentah.indexOf(PENANDA_0);
const awal1 = faktaMentah.indexOf(PENANDA_1);
if (awal0 < 0 || awal1 < 0) throw new Error('Penanda bagian 0 atau 1 tidak ditemukan di fakta.');
const fakta = (faktaMentah.slice(0, awal0) + faktaMentah.slice(awal1)).replaceAll('\\"', '"');

const docs = semuaBerkas(path.join(root, 'src/content/docs'), (p) => /\.mdx?$/.test(p));

// 1. <Ui>
let jumlahUi = 0;
for (const berkas of docs) {
	const isi = fs.readFileSync(berkas, 'utf8');
	for (const m of isi.matchAll(/<Ui>([\s\S]*?)<\/Ui>/g)) {
		jumlahUi++;
		const teks = m[1].replace(/\s+/g, ' ').trim();
		if (!fakta.includes(teks)) catat(rel(berkas), `<Ui>${teks}</Ui> tidak ada di fakta (di luar bagian 0).`);
	}
}

// 2. pesan.ts
const { daftarPesan } = await import(pathToFileURL(path.join(root, 'src/data/pesan.ts')).href);
for (const p of daftarPesan) {
	for (const teks of [p.pesan, p.judul, p.akhiran?.trim()].filter(Boolean)) {
		if (!fakta.includes(teks)) catat('src/data/pesan.ts', `"${teks}" tidak ada di fakta.`);
	}
}

// 3. <Galat>
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const polaPesan = daftarPesan.map(
	(p) => new RegExp('^' + (p.pesan + (p.akhiran ?? '')).split(/<[^>]+>/).map(escapeRe).join('.+') + '$'),
);
const polaJudul = new Set(daftarPesan.map((p) => p.judul).filter(Boolean));
let jumlahGalat = 0;
for (const berkas of docs) {
	const isi = fs.readFileSync(berkas, 'utf8');
	for (const m of isi.matchAll(/<Galat\b([^>]*)>/g)) {
		jumlahGalat++;
		const attr = m[1];
		const pesan = attr.match(/pesan=(?:"([^"]*)"|'([^']*)')/);
		const judul = attr.match(/judul=(?:"([^"]*)"|'([^']*)')/);
		const teks = pesan && (pesan[1] ?? pesan[2]);
		if (!teks) {
			catat(rel(berkas), 'Galat tanpa atribut pesan.');
			continue;
		}
		if (!polaPesan.some((re) => re.test(teks))) catat(rel(berkas), `Galat "${teks}" tidak cocok dengan pesan mana pun.`);
		const j = judul && (judul[1] ?? judul[2]);
		if (j && !polaJudul.has(j) && !fakta.includes(j)) catat(rel(berkas), `Judul galat "${j}" tidak ada di fakta.`);
	}
}

// 4. Kata dan tanda terlarang (teks yang ditulis untuk situs, bukan kutipan pesan aplikasi)
const terlarang = [
	[/tenggat/i, 'kata "tenggat"'],
	[/→/, 'panah →'],
	[/—/, 'tanda pisah panjang'],
	[/\bmudah\b/i, '"mudah"'],
	[/\bcukup\b/i, '"cukup"'],
	[/hanya perlu/i, '"hanya perlu"'],
	[/dengan cepat/i, '"dengan cepat"'],
	[/seamless/i, '"seamless"'],
	[/tidak perlu khawatir/i, '"tidak perlu khawatir"'],
	[/\b[A-Z][A-Z0-9_-]*\.md\b/, 'nama berkas dokumen proyek'],
	[/\.env\b|SESSION_|PIKAT_SHOW/, 'variabel .env'],
	[/isOperator|\.php\b|\.blade\b/, 'nama fungsi atau berkas kode'],
	[/\b(?=[0-9a-f]*[a-f])(?=[0-9a-f]*[0-9])[0-9a-f]{7,40}\b/, 'nomor commit'],
	[/\p{Extended_Pictographic}/u, 'emoji'],
];
function bersihkanKutipan(teks) {
	return teks
		.replace(/^import .*$/gm, '')
		.replace(/<Ui>[\s\S]*?<\/Ui>/g, '')
		.replace(/(pesan|judul)=(?:"[^"]*"|'[^']*')/g, '');
}
for (const berkas of docs) {
	const isi = bersihkanKutipan(fs.readFileSync(berkas, 'utf8'));
	for (const [re, nama] of terlarang) if (re.test(isi)) catat(rel(berkas), `memuat ${nama}.`);
	const tanpaKode = isi.replace(/`[^`]*`/g, '').replace(/^---[\s\S]*?---/, '');
	if (/!(?!\[)/.test(tanpaKode.replace(/<[^>]+>/g, ''))) catat(rel(berkas), 'memuat tanda seru.');
}
for (const p of daftarPesan) {
	for (const teks of [p.penyebab, p.langkah, p.kelompok]) {
		for (const [re, nama] of terlarang) if (re.test(teks)) catat('src/data/pesan.ts', `"${teks}" memuat ${nama}.`);
		if (teks.includes('!')) catat('src/data/pesan.ts', `"${teks}" memuat tanda seru.`);
	}
}
for (const berkas of semuaBerkas(path.join(root, 'src'), (p) => /\.(astro|ts|mdx?|css|mjs)$/.test(p))) {
	if (/tenggat/i.test(fs.readFileSync(berkas, 'utf8'))) catat(rel(berkas), 'memuat kata "tenggat".');
}

// 5. Alamat aplikasi (dibaca dari src/config.ts)
const appHost = fs.readFileSync(path.join(root, 'src/config.ts'), 'utf8').match(/APP_URL = "https?:\/\/([^"/]+)/)?.[1];
if (!appHost) catat('src/config.ts', 'APP_URL tidak ditemukan.');
for (const berkas of semuaBerkas(path.join(root, 'src'), (p) => /\.(astro|ts|mdx?|mjs)$/.test(p))) {
	if (!appHost || rel(berkas) === 'src/config.ts') continue;
	if (fs.readFileSync(berkas, 'utf8').includes(appHost)) catat(rel(berkas), 'menulis alamat aplikasi. Pakai APP_URL dari src/config.ts.');
}

// 6. Frontmatter fakta
for (const berkas of docs) {
	const r = rel(berkas);
	if (r.endsWith('docs/index.mdx') || r.endsWith('docs/404.md')) continue;
	const fm = fs.readFileSync(berkas, 'utf8').match(/^---([\s\S]*?)---/);
	if (!fm || !/^fakta:/m.test(fm[1])) catat(r, 'frontmatter tidak punya `fakta`.');
	if (!fm || !/^peran:/m.test(fm[1])) catat(r, 'frontmatter tidak punya `peran`.');
}

// 7. Tautan internal di dist/
const dist = path.join(root, 'dist');
let jumlahTautan = 0;
if (fs.existsSync(dist)) {
	const halaman = semuaBerkas(dist, (p) => p.endsWith('.html'));
	for (const berkas of halaman) {
		const html = fs.readFileSync(berkas, 'utf8');
		for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
			const href = decodeURI(m[1]);
			if (href.startsWith('//')) continue;
			jumlahTautan++;
			const target = path.join(dist, href);
			const ada =
				(fs.existsSync(target) && fs.statSync(target).isFile()) ||
				fs.existsSync(path.join(target, 'index.html'));
			if (!ada) catat(rel(berkas), `tautan rusak ${href}`);
		}
	}
} else {
	console.log('dist/ belum ada, pemeriksaan tautan dilewati. Jalankan npm run build dulu.');
}

const unik = [...new Set(gagal)];
console.log(
	`Diperiksa: ${docs.length} halaman, ${jumlahUi} <Ui>, ${daftarPesan.length} pesan, ${jumlahGalat} <Galat>, ${jumlahTautan} tautan internal.`,
);
if (unik.length) {
	console.log(`\nGAGAL (${unik.length}):`);
	for (const g of unik) console.log('  - ' + g);
	process.exit(1);
}
console.log('Semua pemeriksaan lulus.');
