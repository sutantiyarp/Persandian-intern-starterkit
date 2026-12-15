import { BookOpen, Check, Code2, Copy, Image as ImageIcon, Layers, Sparkles, Terminal, X } from 'lucide-react';
import React, { useState } from 'react';

interface LaravelSetupGuideModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const LaravelSetupGuideModal: React.FC<LaravelSetupGuideModalProps> = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState<'install' | 'tailwind' | 'blade' | 'code'>('install');
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    if (!isOpen) return null;

    const handleCopy = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-md sm:p-5">
            <div className="relative my-auto flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0b132b] shadow-2xl">
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-800 bg-[#0f172a] px-6 py-4">
                    <div className="flex items-center gap-2.5">
                        <div className="rounded-lg border border-red-500/30 bg-red-950/60 p-2 text-red-400">
                            <Code2 className="h-5 w-5" />
                        </div>
                        <div>
                            <h3 className="flex items-center gap-2 font-sans text-base font-bold text-white sm:text-lg">
                                <span>Panduan Instalasi Laravel + Blade + Tailwind CSS</span>
                                <span className="rounded border border-cyan-500/30 bg-cyan-950 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                                    Resmi untuk Pemula
                                </span>
                            </h3>
                            <p className="text-xs text-slate-400">Langkah memasang framework Laravel dari nol dan cara hotlink gambar di Blade</p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Tab Navigation */}
                <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-800 bg-[#080e22] px-6 py-2.5">
                    <button
                        onClick={() => setActiveTab('install')}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                            activeTab === 'install'
                                ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                                : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        <Terminal className="h-3.5 w-3.5" />
                        <span>1. Install Laravel dari Nol</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('tailwind')}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                            activeTab === 'tailwind'
                                ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                                : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        <Layers className="h-3.5 w-3.5" />
                        <span>2. Setup Tailwind CSS</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('blade')}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                            activeTab === 'blade'
                                ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                                : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>3. Hotlink Gambar di Blade</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('code')}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                            activeTab === 'code'
                                ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                                : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>4. Template Blade Lengkap</span>
                    </button>
                </div>

                {/* Modal Scrollable Body */}
                <div className="space-y-6 overflow-y-auto p-6 text-xs text-slate-300 sm:text-sm">
                    {/* TAB 1: INSTALL LARAVEL */}
                    {activeTab === 'install' && (
                        <div className="space-y-5">
                            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                                <h4 className="flex items-center gap-2 font-sans text-sm font-bold text-white">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs text-cyan-400">
                                        A
                                    </span>
                                    Prasyarat Sistem (Prerequisites)
                                </h4>
                                <p className="leading-relaxed text-slate-400">Sebelum memasang Laravel, pastikan komputer Anda sudah terpasang:</p>
                                <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-3">
                                    <div className="rounded border border-slate-800 bg-slate-950 p-2.5">
                                        <div className="font-bold text-cyan-400">1. PHP ≥ 8.2</div>
                                        <div className="mt-1 text-[11px] text-slate-400">
                                            Cek: <code className="text-white">php -v</code>
                                        </div>
                                    </div>
                                    <div className="rounded border border-slate-800 bg-slate-950 p-2.5">
                                        <div className="font-bold text-cyan-400">2. Composer</div>
                                        <div className="mt-1 text-[11px] text-slate-400">
                                            Cek: <code className="text-white">composer -V</code>
                                        </div>
                                    </div>
                                    <div className="rounded border border-slate-800 bg-slate-950 p-2.5">
                                        <div className="font-bold text-cyan-400">3. Node.js & NPM</div>
                                        <div className="mt-1 text-[11px] text-slate-400">
                                            Cek: <code className="text-white">node -v</code>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="flex items-center gap-2 font-sans text-sm font-bold text-white">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs text-cyan-400">
                                        B
                                    </span>
                                    Membuat Proyek Baru Laravel via Composer
                                </h4>
                                <p className="leading-relaxed text-slate-400">
                                    Buka terminal (Command Prompt / PowerShell / Bash), arahkan ke folder workspace Anda, lalu jalankan perintah:
                                </p>

                                <div className="group relative rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-cyan-300">
                                    <pre>composer create-project laravel/laravel persandian-portal</pre>
                                    <button
                                        onClick={() => handleCopy('composer create-project laravel/laravel persandian-portal', 1)}
                                        className="absolute top-3 right-3 rounded bg-slate-800 p-1 text-slate-300 transition-colors hover:bg-slate-700"
                                        title="Salin"
                                    >
                                        {copiedIndex === 1 ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                                    </button>
                                </div>

                                <p className="leading-relaxed text-slate-400">Masuk ke direktori proyek yang baru dibuat:</p>

                                <div className="group relative rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-cyan-300">
                                    <pre>cd persandian-portal</pre>
                                    <button
                                        onClick={() => handleCopy('cd persandian-portal', 2)}
                                        className="absolute top-3 right-3 rounded bg-slate-800 p-1 text-slate-300 transition-colors hover:bg-slate-700"
                                    >
                                        {copiedIndex === 2 ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="flex items-center gap-2 font-sans text-sm font-bold text-white">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs text-cyan-400">
                                        C
                                    </span>
                                    Menjalankan Development Server
                                </h4>
                                <p className="leading-relaxed text-slate-400">
                                    Jalankan server lokal bawaan Laravel untuk memastikan instalasi berhasil:
                                </p>

                                <div className="group relative rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-emerald-400">
                                    <pre>php artisan serve</pre>
                                    <button
                                        onClick={() => handleCopy('php artisan serve', 3)}
                                        className="absolute top-3 right-3 rounded bg-slate-800 p-1 text-slate-300 transition-colors hover:bg-slate-700"
                                    >
                                        {copiedIndex === 3 ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                                    </button>
                                </div>
                                <p className="text-xs text-slate-400">
                                    Buka browser di alamat: <code className="text-cyan-300">http://127.0.0.1:8000</code>. Anda akan melihat halaman
                                    selamat datang resmi Laravel!
                                </p>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: TAILWIND CSS SETUP */}
                    {activeTab === 'tailwind' && (
                        <div className="space-y-5">
                            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                                <h4 className="font-sans text-sm font-bold text-white">
                                    Instalasi Tailwind CSS pada Laravel via Vite
                                </h4>
                                <p className="leading-relaxed text-slate-400">
                                    Laravel menggunakan <strong>Vite</strong> sebagai asset bundler modern secara default. Instal Tailwind CSS dengan
                                    perintah berikut:
                                </p>

                                <div className="group relative rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-cyan-300">
                                    <pre>npm install -D tailwindcss @tailwindcss/vite</pre>
                                    <button
                                        onClick={() => handleCopy('npm install -D tailwindcss @tailwindcss/vite', 4)}
                                        className="absolute top-3 right-3 rounded bg-slate-800 p-1 text-slate-300 transition-colors hover:bg-slate-700"
                                    >
                                        {copiedIndex === 4 ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h5 className="font-semibold text-white">1. Konfigurasi `vite.config.js`</h5>
                                <p className="text-xs text-slate-400">
                                    Tambahkan plugin Tailwind pada file <code className="text-cyan-300">vite.config.js</code> di root folder proyek:
                                </p>
                                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-slate-200">
                                    <pre>{`import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        tailwindcss(),
    ],
});`}</pre>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h5 className="font-semibold text-white">2. Import Tailwind di `resources/css/app.css`</h5>
                                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-cyan-300">
                                    <pre>@import "tailwindcss";</pre>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h5 className="font-semibold text-white">3. Menjalankan Vite Dev Server</h5>
                                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-emerald-400">
                                    <pre>npm run dev</pre>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: HOTLINK GAMBAR DI BLADE */}
                    {activeTab === 'blade' && (
                        <div className="space-y-5">
                            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                                <h4 className="flex items-center gap-2 font-sans text-sm font-bold text-white">
                                    <ImageIcon className="h-4 w-4 text-cyan-400" />
                                    Teknik Hotlinking & Asset Management di Laravel Blade
                                </h4>
                                <p className="leading-relaxed text-slate-400">
                                    Dalam Laravel Blade, ada 3 metode utama untuk menampilkan gambar dengan benar dan aman dari layout:
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-950 p-4">
                                    <div className="font-mono text-xs font-bold text-cyan-400">
                                        Metode 1: Hotlink URL Eksternal Langsung (Unsplash / CDN / S3)
                                    </div>
                                    <p className="text-xs text-slate-400">
                                        Jika gambar berada di server eksternal, gunakan tag <code className="text-white">&lt;img&gt;</code> standar
                                        dengan atribut <code className="text-cyan-300">referrerpolicy="no-referrer"</code> agar tidak diblokir:
                                    </p>
                                    <div className="overflow-x-auto rounded bg-slate-900 p-3 font-mono text-xs text-slate-200">
                                        <pre>{`<img 
  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80" 
  alt="Bedah Ruang Siber Jatim"
  class="w-full h-full object-cover rounded-lg"
  referrerpolicy="no-referrer"
/>`}</pre>
                                    </div>
                                </div>

                                <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-950 p-4">
                                    <div className="font-mono text-xs font-bold text-cyan-400">
                                        Metode 2: Menggunakan Helper Blade `asset()` (Folder Public)
                                    </div>
                                    <p className="text-xs text-slate-400">
                                        Simpan gambar di <code className="text-cyan-300">public/images/logo.png</code> lalu panggil dengan helper
                                        Blade:
                                    </p>
                                    <div className="overflow-x-auto rounded bg-slate-900 p-3 font-mono text-xs text-slate-200">
                                        <pre>{`<img 
  src="{{ asset('images/logo-diskominfo.png') }}" 
  alt="Logo Diskominfo Jawa Timur" 
  class="h-10 w-auto"
/>`}</pre>
                                    </div>
                                </div>

                                <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-950 p-4">
                                    <div className="font-mono text-xs font-bold text-cyan-400">
                                        Metode 3: Menggunakan Storage Link (Storage Public)
                                    </div>
                                    <p className="text-xs text-slate-400">Untuk gambar dinamis yang diunggah oleh admin/pengguna:</p>
                                    <div className="mb-2 rounded bg-slate-900 p-2.5 font-mono text-xs text-emerald-400">php artisan storage:link</div>
                                    <div className="overflow-x-auto rounded bg-slate-900 p-3 font-mono text-xs text-slate-200">
                                        <pre>{`<img 
  src="{{ asset('storage/berita/' . $item->image) }}" 
  alt="{{ $item->title }}"
  class="w-full h-48 object-cover rounded-lg"
/>`}</pre>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: TEMPLATE BLADE LENGKAP */}
                    {activeTab === 'code' && (
                        <div className="space-y-4">
                            <div className="flex flex-col justify-between gap-3 rounded-xl border border-cyan-500/20 bg-slate-900/90 p-4 sm:flex-row sm:items-center">
                                <div>
                                    <h4 className="flex items-center gap-2 font-sans text-sm font-bold text-white">
                                        <span>File Target: resources/views/onboarding.blade.php</span>
                                        <span className="rounded border border-emerald-500/30 bg-emerald-950 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                                            100% Siap Pakai
                                        </span>
                                    </h4>
                                    <p className="mt-0.5 text-xs text-slate-400">
                                        Template Blade mandiri lengkap dengan Tailwind CSS, ikon Lucide, SVG grafik, tabs, dan modal interaktif.
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <a
                                        href="/onboarding.blade.php"
                                        download="onboarding.blade.php"
                                        className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
                                    >
                                        <BookOpen className="h-3.5 w-3.5" />
                                        <span>Unduh File .blade.php</span>
                                    </a>
                                    <button
                                        onClick={() => {
                                            fetch('/onboarding.blade.php')
                                                .then((res) => res.text())
                                                .then((txt) => handleCopy(txt, 5))
                                                .catch(() => handleCopy('resources/views/onboarding.blade.php', 5));
                                        }}
                                        className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cyan-500"
                                    >
                                        {copiedIndex === 5 ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                                        <span>Salin Semua Kode</span>
                                    </button>
                                </div>
                            </div>

                            {/* Step instructions */}
                            <div className="grid grid-cols-1 gap-3 text-xs md:grid-cols-3">
                                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                                    <div className="font-mono font-bold text-cyan-400">Langkah 1</div>
                                    <div className="mt-1 text-slate-300">Buat file baru di proyek Laravel Anda:</div>
                                    <code className="mt-1 block rounded bg-slate-900 px-1 py-0.5 font-mono text-[11px] text-white">
                                        resources/views/onboarding.blade.php
                                    </code>
                                </div>

                                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                                    <div className="font-mono font-bold text-cyan-400">Langkah 2</div>
                                    <div className="mt-1 text-slate-300">Tempelkan seluruh kode atau unduh file di atas ke lokasi tersebut.</div>
                                </div>

                                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                                    <div className="font-mono font-bold text-cyan-400">Langkah 3</div>
                                    <div className="mt-1 text-slate-300">
                                        Buka <code className="font-mono text-white">routes/web.php</code> lalu tambahkan route:
                                    </div>
                                    <code className="mt-1 block rounded bg-slate-900 px-1 py-0.5 font-mono text-[11px] text-cyan-300">
                                        Route::get('/', fn() =&gt; view('onboarding'));
                                    </code>
                                </div>
                            </div>

                            <div className="max-h-[340px] overflow-y-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300">
                                <pre>{`{{-- File: resources/views/onboarding.blade.php --}}
<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portal Onboarding Persandian & Keamanan Informasi - Diskominfo Prov. Jatim</title>
    
    {{-- Google Fonts --}}
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
    
    {{-- Tailwind CSS via Vite atau CDN fallback --}}
    @if(file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @else
        <script src="https://cdn.tailwindcss.com"></script>
    @endif

    {{-- Lucide Icons Library --}}
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="min-h-screen bg-[#0a122a] text-[#dbe1ff]">
    {{-- Kode lengkap tersedia melalui tombol "Unduh File .blade.php" atau "Salin Semua Kode" di atas --}}
</body>
</html>`}</pre>
                            </div>

                            <div className="rounded-lg border border-blue-500/30 bg-blue-950/40 p-3.5 text-xs text-blue-200">
                                <strong>Opsi Jika Laravel Anda Memakai React + Inertia.js:</strong>
                                <p className="mt-1 text-slate-300">
                                    Jika proyek Laravel Anda menggunakan stack <strong>Inertia.js + React (Breeze/Jetstream)</strong>, Anda cukup
                                    menyalin folder komponen <code className="text-cyan-300">src/components/</code> dan{' '}
                                    <code className="text-cyan-300">src/data/</code> ke dalam folder{' '}
                                    <code className="text-white">resources/js/Components/</code> dan{' '}
                                    <code className="text-white">resources/js/Pages/Onboarding.tsx</code> di proyek Laravel Anda!
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Modal Footer */}
                <div className="flex items-center justify-between border-t border-slate-800 bg-[#0f172a] px-6 py-3.5">
                    <span className="text-[11px] text-slate-400">Dinas Komunikasi dan Informatika Provinsi Jawa Timur</span>
                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg bg-slate-800 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-700"
                    >
                        Tutup Panduan
                    </button>
                </div>
            </div>
        </div>
    );
};
