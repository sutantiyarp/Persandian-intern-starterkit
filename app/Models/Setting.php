<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Once;

class Setting extends Model
{
    private const CacheKey = 'portal.settings';

    public const WebinarTopicsKey = 'webinar_topics';

    public const InternshipGuideKey = 'internship_guidelines';

    public const InternshipScheduleKey = 'internship_schedule';

    public const PortalLayoutKey = 'portal_layout';

    public const PersandianServicesKey = 'persandian_services';

    public const PersandianServiceIcons = ['Shield', 'Lock', 'Zap', 'FileText', 'Users', 'Globe', 'Server', 'Network', 'BookOpen', 'Settings', 'Bell', 'Headphones'];

    public const PersandianServiceColors = ['cyan', 'blue', 'amber', 'emerald', 'violet', 'rose', 'orange', 'slate'];

    /** @return array{badge: string, title: string, description: string, cards: list<array<string, mixed>>} */
    public static function persandianServices(): array
    {
        $saved = json_decode(static::get(self::PersandianServicesKey, '{}') ?? '{}', true);

        return array_replace(self::defaultPersandianServices(), is_array($saved) ? $saved : []);
    }

    /** @return array{badge: string, title: string, description: string, cards: list<array<string, mixed>>} */
    public static function defaultPersandianServices(): array
    {
        return [
            'badge' => 'Dasar Hukum Penugasan',
            'title' => 'Tugas, Fungsi & Layanan Bidang Persandian',
            'description' => 'Berdasarkan Peraturan Gubernur Jawa Timur Nomor 72 Tahun 2023 (Pasal 154), Dokumen RFC 2350 JatimProv-CSIRT, serta Keputusan Gubernur Jawa Timur Nomor 100.3.3.1/197-114/013/2026 tentang Tim Tanggap Insiden Siber (TTIS).',
            'cards' => [
                [
                    'id' => 'fungsi-utama', 'category' => 'Fungsi Utama', 'subtitle' => '', 'iconName' => 'Shield', 'accentColor' => 'cyan',
                    'items' => [
                        ['description' => 'Penerapan manajemen keamanan informasi SPBE serta literasi keamanan SPBE Pemerintah daerah dan publik.'],
                        ['description' => 'Pengelolaan sumber daya persandian dan keamanan SPBE serta penyelenggaraan layanan keamanan SPBE.'],
                        ['description' => 'Penyelenggaraan pola hubungan komunikasi sandi perangkat daerah Provinsi.'],
                        ['description' => 'Pengelolaan pengamanan sistem elektronik dan non-elektronik serta pelaksanaan monitoring dan evaluasi di bidang keamanan SPBE.'],
                    ],
                    'footerRef' => 'Pasal 154 ayat (2) Pergub Jatim No. 72/2023',
                ],
                [
                    'id' => 'tugas-pokok', 'category' => 'Tugas Pokok', 'subtitle' => '', 'iconName' => 'Lock', 'accentColor' => 'blue',
                    'items' => [
                        ['description' => 'Merumuskan dan melaksanakan kebijakan di bidang keamanan informasi dan penetapan pola hubungan komunikasi sandi antar perangkat daerah provinsi.'],
                        ['description' => 'Menetapkan ruang lingkup keamanan SPBE, menyusun dan mengoordinasikan perencanaan program kerja, proses risiko, serta dukungan operasional keamanan informasi SPBE.'],
                        ['description' => 'Melakukan penilaian keamanan dan pengujian kerentanan secara berkala terhadap aset sistem elektronik serta perbaikan celah keamanan (hardening).'],
                        ['description' => 'Menilai kebutuhan kompetensi SDM, memberikan edukasi dan pelatihan teknis keamanan siber, evaluasi kinerja, serta perbaikan berkelanjutan keamanan informasi SPBE.'],
                    ],
                    'footerRef' => 'Pasal 154 ayat (1) Pergub 72/2023 & SK TTIS 2026',
                ],
                [
                    'id' => 'layanan-digital', 'category' => 'Layanan Digital', 'subtitle' => '', 'iconName' => 'Zap', 'accentColor' => 'amber',
                    'items' => [
                        ['title' => 'Peringatan & Petunjuk Teknis:', 'description' => 'Melakukan pemberian peringatan terkait Keamanan Siber serta perumusan petunjuk/panduan teknis penanganan Insiden Siber.'],
                        ['title' => 'Aduan, Triase & Koordinasi Insiden:', 'description' => 'Pencatatan laporan aduan, rekomendasi langkah penanganan awal, pemilahan (triase) prioritas insiden, dan koordinasi penanganan Insiden Siber.'],
                        ['title' => 'Analisis Celah, Hardening & Diseminasi:', 'description' => 'Melakukan analisis celah keamanan penyebab insiden, rekomendasi tindakan korektif (hardening), serta diseminasi informasi pencegahan dampak insiden.'],
                        ['title' => 'Jaring Sandi & Sertifikat Elektronik:', 'description' => 'Mengelola penyelenggaraan jaring komunikasi sandi, mendistribusikan berita melalui jaring komunikasi sandi, serta memverifikasi dan memvalidasi berita bersertifikat elektronik.'],
                    ],
                    'footerRef' => 'RFC 2350 JatimProv-CSIRT Bagian 5.1 & SK TTIS',
                ],
            ],
        ];
    }

    /** @return array<string, mixed> */
    public static function internshipSchedule(): array
    {
        $saved = json_decode(static::get(self::InternshipScheduleKey, '{}') ?? '{}', true);

        return array_replace(self::defaultInternshipSchedule(), is_array($saved) ? $saved : []);
    }

    /** @return array<string, mixed> */
    public static function defaultInternshipSchedule(): array
    {
        return [
            'eyebrow' => 'PANDUAN SELAMA DI DISKOMINFO',
            'title' => 'Jadwal Masuk & Ketentuan',
            'schedule_title' => 'Jadwal Masuk Diskominfo',
            'icon' => 'clock',
            'today_label' => 'Hari ini',
            'days' => [
                ['day' => 'Senin', 'dayIndex' => 1, 'time' => '06:30 – 16:00', 'isWfh' => false],
                ['day' => 'Selasa', 'dayIndex' => 2, 'time' => '07:00 – 16:00', 'isWfh' => false],
                ['day' => 'Rabu', 'dayIndex' => 3, 'time' => '07:00 – 16:00', 'isWfh' => false],
                ['day' => 'Kamis', 'dayIndex' => 4, 'time' => '07:00 – 16:00', 'isWfh' => false],
                ['day' => "Jum'at", 'dayIndex' => 5, 'time' => 'WFH (Work From Home)', 'isWfh' => true],
            ],
        ];
    }

    /** @return array<string, mixed> */
    public static function portalLayout(): array
    {
        $saved = json_decode(static::get(self::PortalLayoutKey, '{}') ?? '{}', true);

        return array_replace(self::defaultPortalLayout(), is_array($saved) ? $saved : []);
    }

    /** @return array<string, mixed> */
    public static function defaultPortalLayout(): array
    {
        return [
            'brand' => 'Persandian', 'badge' => 'STARTER-KIT', 'guide_label' => 'Panduan',
            'use_logo' => true, 'logo_url' => null,
            'header_links' => [
                ['label' => 'Profil', 'url' => '#profil'], ['label' => 'CSIRT', 'url' => '#csirt'],
                ['label' => 'Regulasi', 'url' => '#regulasi'], ['label' => 'Prestasi', 'url' => '#prestasi'],
            ],
            'description' => 'Bidang Persandian dan Keamanan Informasi, Dinas Komunikasi dan Informatika Provinsi Jawa Timur. Bertugas merumuskan dan melaksanakan kebijakan keamanan informasi SPBE, penanggulangan insiden siber (Jatim-CSIRT), serta penetapan pola hubungan komunikasi sandi antar perangkat daerah provinsi.',
            'copyright' => 'Pemerintah Provinsi Jawa Timur. Hak Cipta Dilindungi.',
            'quick_title' => 'TAUTAN CEPAT',
            'quick_links' => [
                ['label' => 'Beranda Orientasi', 'url' => '#'], ['label' => 'Profil & Tugas Bidang', 'url' => '#profil'],
                ['label' => 'Portal Jatim-CSIRT', 'url' => '#csirt'], ['label' => 'Regulasi & Kepatuhan', 'url' => '#regulasi'],
                ['label' => 'Rekapitulasi Bidang', 'url' => '#prestasi'],
            ],
            'references_title' => 'REFERENSI WEB',
            'reference_links' => [
                ['label' => 'Diskominfo Prov. Jatim', 'url' => 'https://kominfo.jatimprov.go.id'],
                ['label' => 'Klinik HOAKS Jatim', 'url' => 'https://klinikhoaks.jatimprov.go.id'],
                ['label' => 'CSIRT', 'url' => 'https://csirt.jatimprov.go.id/ekosistem/beruang-siber'],
            ],
            'contact_title' => 'LAYANAN DARURAT SIBER', 'email_label' => 'CSIRT', 'email' => 'csirt@jatimprov.go.id',
            'phone_label' => 'Telp', 'phone' => '(031) 829-4608',
            'address' => 'Jl. Ahmad Yani No. 242-244, Gayungan, Kota Surabaya, Jawa Timur 60235',
        ];
    }

    public const InternshipGuideIcons = [
        'none' => 'Tanpa ikon', 'clipboard-list' => 'Daftar Ketentuan',
        'book-open' => 'Buku Panduan', 'file-text' => 'Dokumen',
        'list-checks' => 'Daftar Periksa', 'graduation-cap' => 'Pendidikan',
        'shield-check' => 'Keamanan', 'clock' => 'Waktu',
        'info' => 'Informasi', 'users' => 'Pengguna',
        'pen-line' => 'Penulisan', 'file-check' => 'Dokumen Terverifikasi',
    ];

    public const WebinarEditionCountKey = 'webinar_edition_count';

    public const DefaultWebinarEditionCount = 16;

    /**
     * @var array<int, string>
     */
    public const DefaultWebinarTopics = [
        'Data Pribadi & PDP',
        'Kecerdasan Artifisial (AI)',
        'Social Engineering',
        'Keamanan Jaringan',
        'Insiden & Forensik Digital',
        'Regulasi Siber',
    ];

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'key',
        'value',
    ];

    protected static function booted(): void
    {
        static::saved(function (): void {
            Cache::forget(self::CacheKey);
            Once::flush();
        });
        static::deleted(function (): void {
            Cache::forget(self::CacheKey);
            Once::flush();
        });
    }

    /**
     * Retrieve a setting value by key.
     */
    public static function get(string $key, ?string $default = null): ?string
    {
        /** @var array<string, string|null> $settings */
        $settings = once(fn (): array => Cache::remember(self::CacheKey, 300,
            fn (): array => static::query()->pluck('value', 'key')->all()));

        return $settings[$key] ?? $default;
    }

    /**
     * @return array<int, string>
     */
    public static function webinarTopics(): array
    {
        $topics = json_decode(static::get(self::WebinarTopicsKey, '[]') ?? '[]', true);

        return is_array($topics) && $topics !== [] ? $topics : self::DefaultWebinarTopics;
    }

    /**
     * @param  array<int, string>  $topics
     */
    public static function setWebinarTopics(array $topics): void
    {
        static::updateOrCreate(
            ['key' => self::WebinarTopicsKey],
            ['value' => json_encode(array_values($topics), JSON_THROW_ON_ERROR)],
        );
    }

    /**
     * Retrieve the current Bedah Ruang Siber edition count.
     */
    public static function webinarEditionCount(): int
    {
        $value = static::get(self::WebinarEditionCountKey);

        return $value !== null && is_numeric($value)
            ? max(0, (int) $value)
            : self::DefaultWebinarEditionCount;
    }

    /**
     * Persist the Bedah Ruang Siber edition count.
     */
    public static function setWebinarEditionCount(int $count): void
    {
        static::updateOrCreate(
            ['key' => self::WebinarEditionCountKey],
            ['value' => (string) max(0, $count)],
        );
    }

    /** @return list<array{id: string, title: string, icon: string, layout?: string, items: list<array{text: string, title?: string|null, link_label?: string|null, link_url?: string|null}>}> */
    public static function internshipGuidelines(): array
    {
        $sections = json_decode(static::get(self::InternshipGuideKey, 'null') ?? 'null', true);

        return is_array($sections) && array_is_list($sections) ? $sections : self::defaultInternshipGuidelines();
    }

    /** @return list<array{id: string, title: string, icon: string, items: list<array{text: string, link_label?: string, link_url?: string}>}> */
    public static function defaultInternshipGuidelines(): array
    {
        return [
            [
                'id' => 'rules', 'title' => 'Ketentuan', 'icon' => 'clipboard-list',
                'items' => [
                    ['text' => 'Berpakaian rapi, berkerah, dan menggunakan identitas kampus (jas almamater).'],
                    ['text' => 'Berbicara sopan saat berada di lingkungan magang.'],
                ],
            ],
            [
                'id' => 'documents', 'title' => 'Panduan Pembuatan Dokumen Selama Magang', 'icon' => 'none',
                'items' => [
                    ['text' => 'Margin 3 cm dari tepi kiri dan 2,5 cm dari tepi atas, kanan, dan bawah.'],
                    ['text' => 'Naskah ditulis menggunakan font Times New Roman, ukuran 12 pt.'],
                    ['text' => 'Judul naskah ditulis menggunakan font Times New Roman, ukuran 18 pt.'],
                    ['text' => 'Pernyataan jenis naskah ditulis menggunakan font Times New Roman, ukuran 14 pt.'],
                    ['text' => 'Untuk file acuan, silakan unduh melalui', 'link_label' => 'link download', 'link_url' => '/documents/file-acuan.docx'],
                ],
            ],
        ];
    }
}
