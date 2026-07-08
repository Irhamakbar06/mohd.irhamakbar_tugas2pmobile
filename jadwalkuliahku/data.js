// data.js
// Data statis mata kuliah untuk aplikasi JadwalKuliahKu

export const dataKuliah = [
  {
    id: '1',
    kode: 'IF301',
    nama: 'Pemrograman Mobile',
    sks: 3,
    dosen: 'Dr. Andi Wijaya, M.Kom',
    jadwal: {
      hari: 'Senin',
      ruang: 'Lab RPL 1',
      jamMulai: '08:00',
      jamSelesai: '10:30',
    },
    pertemuan: [
      {
        id: '1-1',
        pertemuanKe: 1,
        topik: 'Pengenalan React Native & Expo',
        tanggal: '2026-08-03',
        status: 'Selesai',
      },
      {
        id: '1-2',
        pertemuanKe: 2,
        topik: 'Navigasi dengan React Navigation',
        tanggal: '2026-08-10',
        status: 'Selesai',
      },
    ],
  },
  {
    id: '2',
    kode: 'IF302',
    nama: 'Basis Data',
    sks: 3,
    dosen: 'Dr. Siti Rahmawati, M.T.',
    jadwal: {
      hari: 'Senin',
      ruang: 'Ruang 2.3',
      jamMulai: '13:00',
      jamSelesai: '15:30',
    },
    pertemuan: [
      {
        id: '2-1',
        pertemuanKe: 1,
        topik: 'Konsep Dasar Basis Data Relasional',
        tanggal: '2026-08-03',
        status: 'Selesai',
      },
      {
        id: '2-2',
        pertemuanKe: 2,
        topik: 'Normalisasi Data',
        tanggal: '2026-08-10',
        status: 'Berlangsung',
      },
    ],
  },
  {
    id: '3',
    kode: 'IF303',
    nama: 'Jaringan Komputer',
    sks: 2,
    dosen: 'Ir. Budi Santoso, M.Kom',
    jadwal: {
      hari: 'Rabu',
      ruang: 'Lab Jaringan',
      jamMulai: '10:00',
      jamSelesai: '11:40',
    },
    pertemuan: [
      {
        id: '3-1',
        pertemuanKe: 1,
        topik: 'Model OSI & TCP/IP',
        tanggal: '2026-08-05',
        status: 'Selesai',
      },
      {
        id: '3-2',
        pertemuanKe: 2,
        topik: 'Subnetting & IP Addressing',
        tanggal: '2026-08-12',
        status: 'Belum Mulai',
      },
    ],
  },
  {
    id: '4',
    kode: 'IF304',
    nama: 'Kecerdasan Buatan',
    sks: 3,
    dosen: 'Prof. Dr. Rina Kartika',
    jadwal: {
      hari: 'Senin',
      ruang: 'Ruang 3.1',
      jamMulai: '15:45',
      jamSelesai: '18:15',
    },
    pertemuan: [
      {
        id: '4-1',
        pertemuanKe: 1,
        topik: 'Pengantar Kecerdasan Buatan',
        tanggal: '2026-08-03',
        status: 'Selesai',
      },
      {
        id: '4-2',
        pertemuanKe: 2,
        topik: 'Algoritma Pencarian (Search)',
        tanggal: '2026-08-10',
        status: 'Belum Mulai',
      },
    ],
  },
  {
    id: '5',
    kode: 'IF305',
    nama: 'Pengembangan Web',
    sks: 2,
    dosen: 'Denny Prasetyo, M.T.',
    jadwal: {
      hari: 'Jumat',
      ruang: 'Lab RPL 2',
      jamMulai: '08:00',
      jamSelesai: '09:40',
    },
    pertemuan: [
      {
        id: '5-1',
        pertemuanKe: 1,
        topik: 'HTML, CSS, dan Struktur Web',
        tanggal: '2026-08-07',
        status: 'Selesai',
      },
      {
        id: '5-2',
        pertemuanKe: 2,
        topik: 'JavaScript Dasar & DOM',
        tanggal: '2026-08-14',
        status: 'Belum Mulai',
      },
    ],
  },
];

export const totalSKS = dataKuliah.reduce((total, matkul) => total + matkul.sks, 0);