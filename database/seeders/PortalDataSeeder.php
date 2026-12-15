<?php

namespace Database\Seeders;

use App\Models\WebinarEpisode;
use Illuminate\Database\Seeder;

class PortalDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $episodes = [
            [
                'slug' => 'edisi-16',
                'edition_roman' => 'XVI',
                'title' => 'Kemerdekaan Digital',
                'date' => '18 Aug 2026',
                'theme' => 'Berdaulat atas Data Pribadi, Bijak Menghadapi AI',
                'speaker' => 'AFM Asst. Prof. Dr. Ir. Arwin D.W. Sumari, S.T., M.T., IPU, ASEAN Eng., ACPE, APEC Eng., GCMC AAU.',
                'mc' => 'Lina Zulfikar',
                'moderator' => 'Harits Mustya Pratama',
                'core_note' => 'Kemerdekaan digital adalah kontrol penuh atas data, keputusan, dan dampaknya. Sesuai UU PDP dan prinsip KENDALI, dilarang keras mengunggah data sensitif instansi (NIK, berkas kepegawaian) ke platform AI publik.',
                'thumbnail_url' => '/images/webinar/poster-beruang-siber.png',
                'recording_url' => 'https://youtube.com',
                'materials_url' => '#',
                'certificate_url' => '#',
                'topics' => ['Data Pribadi & PDP', 'Kecerdasan Artifisial (AI)', 'Regulasi Siber'],
                'order' => 1,
            ],
            [
                'slug' => 'edisi-15',
                'edition_roman' => 'XV',
                'title' => 'Waspada Rekayasa Digital: dari Pejabat Palsu sampai Cinta Palsu',
                'date' => '22 Jul 2026',
                'theme' => 'Social Engineering, Deepfake Audio/Video, dan Verifikasi Identitas ASN',
                'speaker' => 'Dr. Pratama Persadha, CISA, CISM (Chairman CISSReC)',
                'mc' => 'Dewi Anjani',
                'moderator' => 'Rizki Bayu Aditama',
                'core_note' => 'Verifikasi berlapis dua arah (2FA & Out-of-band call) wajib diterapkan sebelum menindaklanjuti instruksi transfer atau pembukaan berkas dari akun pimpinan yang mencurigakan.',
                'thumbnail_url' => '/images/webinar/poster-beruang-siber.png',
                'recording_url' => 'https://youtube.com',
                'materials_url' => '#',
                'certificate_url' => '#',
                'topics' => ['Social Engineering', 'Kecerdasan Artifisial (AI)'],
                'order' => 2,
            ],
            [
                'slug' => 'edisi-14',
                'edition_roman' => 'XIV',
                'title' => 'Malam Satu Suro: Waspada Manipulasi dan Gendam di Dunia Digital',
                'date' => '18 Jun 2026',
                'theme' => 'Phishing APK Android, Skimming SIM Card, dan Proteksi Akun Email Jatimprov',
                'speaker' => 'Alfons Tanujaya (Pakar Forensik Digital & Cybersecurity Vaksincom)',
                'mc' => 'Rina Sasmita',
                'moderator' => 'Budi Santoso, S.Kom',
                'core_note' => 'Jangan pernah menginstall file berformat .APK yang dikirim via WhatsApp kurir atau undangan palsu. Aktifkan proteksi Play Protect dan hubungi tim Jatim-CSIRT.',
                'thumbnail_url' => '/images/webinar/poster-beruang-siber.png',
                'recording_url' => 'https://youtube.com',
                'materials_url' => '#',
                'certificate_url' => '#',
                'topics' => ['Insiden & Forensik Digital', 'Keamanan Jaringan', 'Social Engineering'],
                'order' => 3,
            ],
            [
                'slug' => 'edisi-13',
                'edition_roman' => 'XIII',
                'title' => 'Pertahanan Perimeter & Audit Keamanan Jaringan Instansi',
                'date' => '20 Mei 2026',
                'theme' => 'Firewall, Segmentasi Server OPD, dan Kesiapsiagaan Menghadapi DDoS',
                'speaker' => 'Onno W. Purbo, Ph.D (Pakar Teknologi Informasi & Jaringan)',
                'mc' => 'Dimas Prasetyo',
                'moderator' => 'Harits Mustya Pratama',
                'core_note' => 'Tutup port servis yang tidak digunakan pada server instansi dan lakukan audit hardening secara berkala bersama tim Jatim-CSIRT.',
                'thumbnail_url' => '/images/webinar/poster-beruang-siber.png',
                'recording_url' => 'https://youtube.com',
                'materials_url' => '#',
                'certificate_url' => '#',
                'topics' => ['Keamanan Jaringan', 'Insiden & Forensik Digital'],
                'order' => 4,
            ],
            [
                'slug' => 'edisi-12',
                'edition_roman' => 'XII',
                'title' => 'Implementasi UU PDP dan Standarisasi Manajemen Keamanan SPBE',
                'date' => '24 Apr 2026',
                'theme' => 'Peraturan BSSN No. 4/2021, DPO Lembaga Publik, dan Kewajiban Notifikasi Insiden',
                'speaker' => 'Teguh Arifiyadi, S.H., M.H. (Kemenkominfo RI)',
                'mc' => 'Lina Zulfikar',
                'moderator' => 'Rizki Bayu Aditama',
                'core_note' => 'Penyelenggara Sistem Elektronik (PSE) instansi pemerintah wajib melaporkan dugaan kegagalan perlindungan data pribadi paling lambat 3 x 24 jam.',
                'thumbnail_url' => '/images/webinar/poster-beruang-siber.png',
                'recording_url' => 'https://youtube.com',
                'materials_url' => '#',
                'certificate_url' => '#',
                'topics' => ['Regulasi Siber', 'Data Pribadi & PDP'],
                'order' => 5,
            ],
            [
                'slug' => 'edisi-11',
                'edition_roman' => 'XI',
                'title' => 'Mitigasi Ransomware dan Tata Kelola Digital Forensics',
                'date' => '19 Mar 2026',
                'theme' => 'Pola Serangan LockBit, Isolasi Endpoint, dan Forensik Bukti Digital',
                'speaker' => 'Josua Sinambela, M.Eng (Praktisi Digital Forensics & Siber)',
                'mc' => 'Dewi Anjani',
                'moderator' => 'Budi Santoso, S.Kom',
                'core_note' => 'Terapkan aturan backup data 3-2-1 dengan setidaknya satu salinan offline (air-gapped) untuk mencegah infeksi menyeluruh oleh ransomware.',
                'thumbnail_url' => '/images/webinar/poster-beruang-siber.png',
                'recording_url' => 'https://youtube.com',
                'materials_url' => '#',
                'certificate_url' => '#',
                'topics' => ['Insiden & Forensik Digital', 'Keamanan Jaringan'],
                'order' => 6,
            ],
        ];

        foreach ($episodes as $data) {
            WebinarEpisode::updateOrCreate(['slug' => $data['slug']], $data);
        }

    }
}
