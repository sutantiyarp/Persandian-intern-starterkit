<?php

namespace Database\Seeders;

use App\Models\Achievement;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RegulationSeeder::class);

        User::firstOrCreate(
            ['email' => 'test@example.com'],
            ['name' => 'Test User', 'password' => bcrypt('password')],
        );

        Achievement::query()->delete();

        $posts = [
            [
                // https://www.instagram.com/p/DdFztpLvTE5/
                'posted_at' => '2026-09-09',
                'image_url' => 'https://instagram.fsub8-2.fna.fbcdn.net/v/t51.82787-15/802244568_18204555862372391_6355140147204017505_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4MjgxNjg4MjQ0Nzk1NDIzMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTM1MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=QWf7Xw2cEDwQ7kNvwE9TTmR&_nc_oc=Adrrcck2EX3x2wJ-MrhOXtuoNd74coGJRXGbHjpHImN6Vgayh3vRXWpgGnR47foXQFg&_nc_zt=23&_nc_ht=instagram.fsub8-2.fna&_nc_gid=9eA10WXaFofE_1y7HlKU6A&_nc_ss=7fa02&oh=00_AQRJalS3rcwk-LlChXa6LkJxpJQkPBnIucLJVklMXz_D0A&oe=6AEF42BC',
                'description' => 'Kepala Dinas Komunikasi dan Informatika Provinsi Jawa Timur Sherlita Ratna Dewi Agustin meraih penghargaan Pelopor Keamanan Siber dan Pelindungan Data Pribadi dalam 9.9 Awarding Ketik.com di Surabaya. Penghargaan ini menjadi apresiasi atas komitmen dalam memperkuat keamanan siber dan ruang digital yang aman di Jawa Timur.',
            ],
            [
                // https://www.instagram.com/p/DdGJP_mD7mL/
                'posted_at' => '2026-09-09',
                'image_url' => 'https://instagram.fsub8-2.fna.fbcdn.net/v/t51.82787-15/802223778_18204567685372391_4151757298738812627_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4MjkxMTQ3NTcwNTI1ODYwOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTA4MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=AiIB8r4lUJkQ7kNvwGehtUs&_nc_oc=AdqnAbXVa__ob6BqO6QDWd3Fnw909440VnM4P8Zlk2zZHMIQ46IGD0GevkfI-sVppu8&_nc_zt=23&_nc_ht=instagram.fsub8-2.fna&_nc_gid=Uxgxitw0jVmJNiwJyj56zg&_nc_ss=7fa02&oh=00_AQR08NE21gClg2TIlBurHS6LUdY2PsFQFZW6HIxeIdEhsA&oe=6AEF25ED',
                'description' => 'Di Anniversary ke-4 Ketik.com, Gubernur Jawa Timur Khofifah Indar Parawansa meraih penghargaan The Best Woman Leader of The Year, sementara Kadis Kominfo Jatim Sherlita Ratna Dewi Agustin menerima penghargaan Pelopor Keamanan Siber dan Pelindungan Data Pribadi.',
            ],
            [
                // https://www.instagram.com/p/DdqKVmoDzLR/ (Slide Pertama)
                'posted_at' => '2026-09-23',
                'image_url' => 'https://instagram.fsub32-2.fna.fbcdn.net/v/t51.82787-15/821405252_18206086936372391_5851932280481863841_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ig_cache_key=Mzk5MzA0OTM5NTU3NDUxMzgyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTA4MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=ZRbdoSbbMZMQ7kNvwFUaUF8&_nc_oc=AdrJjhEhb0etZx7QGzqVDiFH_TilXQATZkr_DMwbwcRk-o-eF8yV5zsVrMPxc52FBQA&_nc_zt=23&_nc_ht=instagram.fsub32-2.fna&_nc_gid=gh2hK3ZJugy9wTGb0kFudw&_nc_ss=7fa02&oh=00_AQR_7SnCgLPxHx0s9c_eFGG74xeRNmbG_mS6ELgtDOZedA&oe=6AEF529C',
                'description' => 'Dua talenta Kominfo Jatim menorehkan prestasi dalam Pelatihan dan Sertifikasi Junior Penetration Tester Angkatan ke-17 BSSN T.A. 2026, yaitu Sabila Jamal, S.Tr.Kom. sebagai Terbaik Pertama dan Hilmy Bahy Hakim, S.Kom. sebagai Terbaik Ketiga.',
            ],
            [
                // https://www.instagram.com/p/Ddq1zxkD3GN/
                'posted_at' => '2026-09-24',
                'image_url' => 'https://instagram.fsub8-2.fna.fbcdn.net/v/t51.82787-15/821638678_18206115163372391_5045009775871996921_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ig_cache_key=Mzk5MzI0MDUwNzg5NDM0NzUyNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTA4MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=LFatt1RXfSEQ7kNvwEfwu9Y&_nc_oc=AdrqiITHYfETuWOjU2QYA0TaMxmO8eWKDYsrerdIvB-HY1WBAJ-w1lBgaI_fTTWQ3Hg&_nc_zt=23&_nc_ht=instagram.fsub8-2.fna&_nc_gid=gzgeViUSF7UIAhTEnITGQw&_nc_ss=7fa02&oh=00_AQSF_uLUL4nD5MaCZkWiDdUfR-L2gSBsab7VDmvwCx7t3Q&oe=6AEF1DDF',
                'description' => 'Grand Final JCC 2026 menjadi wadah bagi pelajar SMA dan SMK se-Jawa Timur untuk mengasah keterampilan dan memecahkan tantangan keamanan siber. Sebanyak 40 tim dari 29 sekolah melaju ke babak final guna mendorong talenta digital muda Jatim.',
            ],
            [
                // https://www.instagram.com/p/DfGwukZE2Of/
                'posted_at' => '2026-10-29',
                'image_url' => 'https://instagram.fsub8-1.fna.fbcdn.net/v/t51.82787-15/876451483_18210400129372391_332291205633257494_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=NDAxOTExMzc5OTAzNDE1MjI5Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTI4MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=eFB-qoLhhn4Q7kNvwHC6P6g&_nc_oc=Adp0WT0DFMvgF-0ytpDnYIUAHIIlMCXxnLhc8wib0vhroLOPuxMKzWkz1TCeBJQY13Y&_nc_zt=23&_nc_ht=instagram.fsub8-1.fna&_nc_gid=yFRYaiMK4nvvlbiysoEMFg&_nc_ss=7fa02&oh=00_AQRrI9tnaVZpcVX_7c1WCqwGxPZvC5etY3CcU4SApWgyTA&oe=6AEF25CF',
                'description' => 'Gubernur Jawa Timur, Khofifah Indar Parawansa menghadiri puncak malam penganugerahan AMSI Awards 2026 di Gedung Negara Grahadi, Surabaya. Dalam kesempatan tersebut, Gubernur Khofifah menerima penghargaan Apresiasi Jaga Nyala Jurnalisme dan Kuatkan Masa Depan Media Siber di Indonesia. Penghargaan ini menjadi momentum untuk memperkuat kolaborasi dalam menjaga kualitas jurnalisme.',
            ],
            [
                // https://www.instagram.com/p/DfHBn7szm8a/
                'posted_at' => '2026-10-30',
                'image_url' => 'https://instagram.fsub32-2.fna.fbcdn.net/v/t51.82787-15/876216510_18210410332372391_7538577344528172315_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ig_cache_key=NDAxOTE4ODMzNDY2MDA1NDgxMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTA4OC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=zZ8V7FEcg6UQ7kNvwHOvIEN&_nc_oc=AdpSOChOBo8DhCJzo_YlV3U14SBFXdp0BDEbSE0DJRWGWx_yr_8pM9pdSk9rnqgP6LY&_nc_zt=23&_nc_ht=instagram.fsub32-2.fna&_nc_gid=HQfrF222Hjxu1O-txQlmvw&_nc_ss=7fa02&oh=00_AQSPCSAp-By1FAiMq5sBBemEks_i5YCzsUr0T-VYzU0pig&oe=6AEF4AFD',
                'description' => 'Gubernur Jawa Timur, Khofifah Indar Parawansa meraih Apresiasi Jaga Nyala Jurnalisme dan Kuatkan Masa Depan Media Siber di Indonesia dari Asosiasi Media Siber Indonesia (AMSI). Penghargaan ini menjadi semangat untuk terus memperkuat kolaborasi dalam menjaga ekosistem pers yang sehat, berkualitas, dan berintegritas.',
            ],
        ];

        foreach ($posts as $post) {
            Achievement::create($post);
        }
    }
}
