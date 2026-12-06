// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
	site: 'https://pakat.reezakim.my.id',
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: 'PAKAT',
			favicon: '/favicon.png',
			logo: { src: './src/assets/brand/logo-tjkt.png', alt: 'Logo TJKT' },
			description: 'Pusat bantuan PIKAT, aplikasi peminjaman inventaris bengkel TKJ.',
			disable404Route: true,
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			customCss: [
				'@fontsource-variable/atkinson-hyperlegible-next/index.css',
				'@fontsource/atkinson-hyperlegible-mono/400.css',
				'./src/styles/pakat.css',
			],
			components: {
				Header: './src/components/overrides/Header.astro',
				PageTitle: './src/components/overrides/PageTitle.astro',
				MarkdownContent: './src/components/overrides/MarkdownContent.astro',
			},
			plugins: [starlightLinksValidator({ errorOnLocalLinks: false })],
			sidebar: [
				{
					label: 'Mulai di sini',
					items: [
						{ slug: 'mulai', label: 'Ringkasan' },
						'mulai/masuk',
						'mulai/kata-sandi',
						'mulai/pinjam-dan-minta',
					],
				},
				{
					label: 'Siswa',
					items: [
						{ slug: 'siswa', label: 'Halaman awal Siswa' },
						'siswa/cari-barang',
						'siswa/pinjam',
						'siswa/minta',
						'siswa/pinjaman-saya',
						'siswa/tambah-waktu',
						'siswa/terlambat-dan-sanksi',
						'siswa/pesan',
						'siswa/profil',
						'siswa/tidak-bisa-meminjam',
					],
				},
				{
					label: 'Toolman',
					collapsed: true,
					items: [
						{ slug: 'toolman', label: 'Halaman awal Toolman' },
						'toolman/meja-toolman',
						'toolman/meninjau',
						'toolman/serah-terima',
						'toolman/terima-dan-periksa',
						'toolman/kerusakan',
						'toolman/tambah-waktu',
						'toolman/sanksi',
						'toolman/verifikasi-aset',
						'toolman/stok',
						'toolman/akun-siswa',
						'toolman/pengajuan',
					],
				},
				{
					label: 'Kaprog',
					collapsed: true,
					items: [
						{ slug: 'kaprog', label: 'Halaman awal Kaprog' },
						'kaprog/ringkasan',
						'kaprog/tindak-lanjut',
						'kaprog/profil-siswa',
					],
				},
				{
					label: 'Admin',
					collapsed: true,
					items: [
						{ slug: 'admin', label: 'Halaman awal Admin' },
						'admin/akun',
						'admin/arsip-dan-hapus',
						'admin/data-master',
						'admin/hapus-massal',
					],
				},
				{
					label: 'Rujukan',
					items: ['rujukan/pesan', 'rujukan/istilah', 'rujukan/status'],
				},
			],
		}),
	],
});
