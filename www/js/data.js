const LECTURERS = {
  'DSN-A': 'Dosen A',
  'DSN-B': 'Dosen B',
  'DSN-C': 'Dosen C',
  'DSN-D': 'Dosen D',
};

const INITIAL_ROOMS = [
  { id: '601', floor: 6, status: 'menunggu', lecturerId: 'DSN-A', course: 'Pemrograman Web', time: '08:00–09:40' },
  { id: '602', floor: 6, status: 'kosong', lecturerId: null, course: null, time: null },
  { id: '603', floor: 6, status: 'dosen_masuk', lecturerId: 'DSN-B', course: 'Basis Data', time: '10:00–11:40' },
  { id: '604', floor: 6, status: 'tidak_masuk', lecturerId: 'DSN-C', course: 'Jaringan Komputer', time: '13:00–14:40' },
  { id: '701', floor: 7, status: 'menunggu', lecturerId: 'DSN-D', course: 'Algoritma', time: '08:00–09:40' },
  { id: '702', floor: 7, status: 'dosen_masuk', lecturerId: 'DSN-A', course: 'Mobile Programming', time: '10:00–11:40' },
  { id: '703', floor: 7, status: 'kosong', lecturerId: null, course: null, time: null },
  { id: '704', floor: 7, status: 'kosong', lecturerId: null, course: null, time: null },
  { id: '705', floor: 7, status: 'menunggu', lecturerId: 'DSN-B', course: 'Kecerdasan Buatan', time: '13:00–14:40' },
  { id: '706', floor: 7, status: 'tidak_masuk', lecturerId: 'DSN-C', course: 'Rekayasa Perangkat Lunak', time: '08:00–09:40' },
  { id: '707', floor: 7, status: 'kosong', lecturerId: null, course: null, time: null },
  { id: '708', floor: 7, status: 'dosen_masuk', lecturerId: 'DSN-D', course: 'Sistem Operasi', time: '10:00–11:40' },
];

const STATUS_CONFIG = {
  dosen_masuk: { label: 'Dosen Masuk', color: '#22C55E' },
  menunggu: { label: 'Menunggu', color: '#EAB308' },
  tidak_masuk: { label: 'Dosen Tidak Masuk', color: '#EF4444' },
  kosong: { label: 'Kosong', color: '#9CA3AF' },
};
