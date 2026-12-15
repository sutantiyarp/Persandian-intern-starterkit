import bidangBg from '../../images/diskominfo/bidang.png';
import pengertianBg from '../../images/diskominfo/pengertian.png';
import strukturBg from '../../images/diskominfo/struktur.png';
import tugasBg from '../../images/diskominfo/tugas.png';
import { StatMetric, SubTabContent, WebinarEpisode } from '../types';

export const HERO_STATS: StatMetric[] = [
    {
        id: 'teams',
        value: '3 Tim',
        label: 'Bidang Kerja Teknis',
    },
    {
        id: 'monitoring',
        value: '6 Ekosistem',
        label: 'Siklus Keamanan Siber',
    },
    {
        id: 'edisi',
        value: '16 Edisi',
        label: 'Bedah Ruang Siber',
    },
];

export const DISKOMINFO_TABS: SubTabContent[] = [
    {
        id: 'pengertian',
        label: 'Pengertian',
        badge: 'MENGENAL INSTANSI',
        title: 'Diskominfo Jatim',
        description:
            'Dinas Komunikasi dan Informatika Provinsi Jawa Timur (Diskominfo Jatim) merupakan perangkat daerah di lingkungan Pemerintah Provinsi Jawa Timur yang menyelenggarakan urusan pemerintahan di bidang komunikasi, informatika, statistik, serta persandian dan keamanan informasi.',
        highlights: [
            'Merupakan unsur pelaksana urusan pemerintahan yang dipimpin oleh Kepala Dinas yang berkedudukan di bawah dan bertanggung jawab kepada Gubernur melalui Sekretaris Daerah Provinsi.',
            'Menaungi Bidang Persandian dan Keamanan Informasi dalam penerapan manajemen keamanan informasi SPBE, pengamanan sistem elektronik dan non-elektronik, serta penyelenggaraan pola hubungan komunikasi sandi perangkat daerah Provinsi.',
            'Menyelenggarakan Tim Tanggap Insiden Siber Provinsi Jawa Timur (JatimProv-CSIRT) untuk penanggulangan dan pemulihan insiden siber pada Perangkat Daerah di lingkungan Provinsi Jawa Timur berdomain jatimprov.go.id.',
        ],
        graphicTitle: 'PENGERTIAN',
        backgroundImage: pengertianBg,
    },
    {
        id: 'tugas',
        label: 'Tugas',
        badge: 'TUGAS POKOK PEMPROV JATIM',
        title: 'Uraian Tugas Pokok',
        description:
            'Uraian Tugas Pokok Membantu Gubernur dalam melaksanakan urusan pemerintahan yang menjadi kewenangan Pemerintah Provinsi di bidang komunikasi dan informatika, statistik, dan persandian.',
        highlights: [
            'Perumusan dan pelaksanaan kebijakan di bidang informasi dan komunikasi publik, aplikasi informatika, persandian dan keamanan informasi, data dan statistik.',
            'Pelaksanaan evaluasi serta pelaporan dan pelaksanaan administrasi Dinas di bidang informasi dan komunikasi publik, aplikasi informatika, persandian dan keamanan informasi, data dan statistik.',
            'Merumuskan dan melaksanakan kebijakan di bidang keamanan informasi serta penetapan pola hubungan komunikasi sandi antar perangkat daerah provinsi.',
        ],
        graphicTitle: 'TUGAS',
        backgroundImage: tugasBg,
    },
    {
        id: 'struktur',
        label: 'Struktur',
        badge: 'BAGAN ORGANISASI',
        title: 'Struktur Organisasi',
        description:
            'Diskominfo Jatim dipimpin oleh Kepala Dinas dibantu Sekretariat dan 4 Bidang Teknis, dengan Bidang Persandian & Keamanan Informasi memegang peranan krusial dalam pertahanan ruang digital Jawa Timur.',
        highlights: [
            'Kepala Dinas Komunikasi dan Informatika Prov. Jatim',
            'Sekretariat (Subbag Umum dan Kepegawaian dan Tim Kerja Penyusunan Program & Anggaran)',
            'Bidang Informasi Publik & Komunikasi Publik (IKP)',
            'Bidang Aplikasi & Informatika (Aptika)',
            'Bidang Persandian & Keamanan Informasi (Jatim-CSIRT)',
            'Bidang Statistik dan Pengelolaan Data (DASTIK)',
        ],
        graphicTitle: 'STRUKTUR',
        backgroundImage: strukturBg,
    },
    {
        id: 'bidang',
        label: 'Bidang',
        badge: 'BIDANG PERSANDIAN',
        title: 'Bidang Persandian & Keamanan Informasi',
        description:
            'Bidang Persandian & Keamanan Informasi Mempunyai tugas merumuskan dan melaksanakan kebijakan di bidang keamanan informasi dan penetapan pola hubungan komunikasi sandi antar perangkat daerah provinsi.',
        highlights: [
            'Tim Kerja Tata Kelola Persandian dan Keamanan Informasi',
            'Tim Kerja Layanan Persandian dan Keamanan Informasi',
            'Tim Kerja Monitoring, Evaluasi, dan Keamanan Informasi',
        ],
        graphicTitle: 'BIDANG',
        backgroundImage: bidangBg,
    },
];

export const WEBINAR_EPISODES: WebinarEpisode[] = [
    {
        id: 'edisi-16',
        editionRoman: 'XVI',
        title: 'Kemerdekaan Digital',
        date: '18 Aug 2026',
        theme: 'Berdaulat atas Data Pribadi, Bijak Menghadapi AI',
        speaker: 'AFM Asst. Prof. Dr. Ir. Arwin D.W. Sumari, S.T., M.T., IPU, ASEAN Eng., ACPE, APEC Eng., GCMC AAU.',
        mc: 'Lina Zulfikar',
        moderator: 'Harits Mustya Pratama',
        coreNote:
            'Kemerdekaan digital adalah kontrol penuh atas data, keputusan, dan dampaknya. Sesuai UU PDP dan prinsip KENDALI, dilarang keras mengunggah data sensitif instansi (NIK, berkas kepegawaian) ke platform AI publik.',
        thumbnailUrl: '/images/webinar/poster-beruang-siber.png',
        recordingUrl: 'https://youtube.com',
        materialsUrl: '#',
        certificateUrl: '#',
        topics: ['Data Pribadi & PDP', 'Kecerdasan Artifisial (AI)', 'Regulasi Siber'],
    },
    {
        id: 'edisi-15',
        editionRoman: 'XV',
        title: 'Waspada Rekayasa Digital: dari Pejabat Palsu sampai Cinta Palsu',
        date: '22 Jul 2026',
        theme: 'Social Engineering, Deepfake Audio/Video, dan Verifikasi Identitas ASN',
        speaker: 'Dr. Pratama Persadha, CISA, CISM (Chairman CISSReC)',
        mc: 'Dewi Anjani',
        moderator: 'Rizki Bayu Aditama',
        coreNote:
            'Verifikasi berlapis dua arah (2FA & Out-of-band call) wajib diterapkan sebelum menindaklanjuti instruksi transfer atau pembukaan berkas dari akun pimpinan yang mencurigakan.',
        thumbnailUrl: '/images/webinar/poster-beruang-siber.png',
        recordingUrl: 'https://youtube.com',
        materialsUrl: '#',
        certificateUrl: '#',
        topics: ['Social Engineering', 'Kecerdasan Artifisial (AI)'],
    },
    {
        id: 'edisi-14',
        editionRoman: 'XIV',
        title: 'Malam Satu Suro: Waspada Manipulasi dan Gendam di Dunia Digital',
        date: '18 Jun 2026',
        theme: 'Phishing APK Android, Skimming SIM Card, dan Proteksi Akun Email Jatimprov',
        speaker: 'Alfons Tanujaya (Pakar Forensik Digital & Cybersecurity Vaksincom)',
        mc: 'Rina Sasmita',
        moderator: 'Budi Santoso, S.Kom',
        coreNote:
            'Jangan pernah menginstall file berformat .APK yang dikirim via WhatsApp kurir atau undangan palsu. Aktifkan proteksi Play Protect dan hubungi tim Jatim-CSIRT.',
        thumbnailUrl: '/images/webinar/poster-beruang-siber.png',
        recordingUrl: 'https://youtube.com',
        materialsUrl: '#',
        certificateUrl: '#',
        topics: ['Insiden & Forensik Digital', 'Keamanan Jaringan', 'Social Engineering'],
    },
    {
        id: 'edisi-13',
        editionRoman: 'XIII',
        title: 'Pertahanan Perimeter & Audit Keamanan Jaringan Instansi',
        date: '20 Mei 2026',
        theme: 'Firewall, Segmentasi Server OPD, dan Kesiapsiagaan Menghadapi DDoS',
        speaker: 'Onno W. Purbo, Ph.D (Pakar Teknologi Informasi & Jaringan)',
        mc: 'Dimas Prasetyo',
        moderator: 'Harits Mustya Pratama',
        coreNote: 'Tutup port servis yang tidak digunakan pada server instansi dan lakukan audit hardening secara berkala bersama tim Jatim-CSIRT.',
        thumbnailUrl: '/images/webinar/poster-beruang-siber.png',
        recordingUrl: 'https://youtube.com',
        materialsUrl: '#',
        certificateUrl: '#',
        topics: ['Keamanan Jaringan', 'Insiden & Forensik Digital'],
    },
    {
        id: 'edisi-12',
        editionRoman: 'XII',
        title: 'Implementasi UU PDP dan Standarisasi Manajemen Keamanan SPBE',
        date: '24 Apr 2026',
        theme: 'Peraturan BSSN No. 4/2021, DPO Lembaga Publik, dan Kewajiban Notifikasi Insiden',
        speaker: 'Teguh Arifiyadi, S.H., M.H. (Kemenkominfo RI)',
        mc: 'Lina Zulfikar',
        moderator: 'Rizki Bayu Aditama',
        coreNote:
            'Penyelenggara Sistem Elektronik (PSE) instansi pemerintah wajib melaporkan dugaan kegagalan perlindungan data pribadi paling lambat 3 x 24 jam.',
        thumbnailUrl: '/images/webinar/poster-beruang-siber.png',
        recordingUrl: 'https://youtube.com',
        materialsUrl: '#',
        certificateUrl: '#',
        topics: ['Regulasi Siber', 'Data Pribadi & PDP'],
    },
    {
        id: 'edisi-11',
        editionRoman: 'XI',
        title: 'Mitigasi Ransomware dan Tata Kelola Digital Forensics',
        date: '19 Mar 2026',
        theme: 'Pola Serangan LockBit, Isolasi Endpoint, dan Forensik Bukti Digital',
        speaker: 'Josua Sinambela, M.Eng (Praktisi Digital Forensics & Siber)',
        mc: 'Dewi Anjani',
        moderator: 'Budi Santoso, S.Kom',
        coreNote:
            'Terapkan aturan backup data 3-2-1 dengan setidaknya satu salinan offline (air-gapped) untuk mencegah infeksi menyeluruh oleh ransomware.',
        thumbnailUrl: '/images/webinar/poster-beruang-siber.png',
        recordingUrl: 'https://youtube.com',
        materialsUrl: '#',
        certificateUrl: '#',
        topics: ['Insiden & Forensik Digital', 'Keamanan Jaringan'],
    },
];
