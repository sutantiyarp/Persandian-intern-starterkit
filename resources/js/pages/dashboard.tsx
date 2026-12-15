import AppLayout from '@/layouts/app-layout';
import { formatPostingDate } from '@/lib/achievements';
import { type Achievement, type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Award, Check, ChevronDown, ChevronRight, ChevronUp, FolderArchive, Plus, ShieldCheck } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface DashboardProps {
    webinarEditionCount?: number;
    totalAchievements: number;
    latestAchievements: Achievement[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Admin',
        href: '/admin/dashboard',
    },
];

export default function Dashboard({ webinarEditionCount = 16, totalAchievements = 0, latestAchievements = [] }: DashboardProps) {
    const [editionCount, setEditionCount] = useState<number>(webinarEditionCount);
    const [isSaving, setIsSaving] = useState(false);
    const [savedRecently, setSavedRecently] = useState(false);

    useEffect(() => {
        setEditionCount(webinarEditionCount);
    }, [webinarEditionCount]);

    const saveEditionCount = (nextCount: number) => {
        const sanitized = Math.max(0, Math.min(9999, nextCount));
        setEditionCount(sanitized);
        setIsSaving(true);

        router.patch(
            '/admin/dashboard/webinar-editions',
            { webinar_edition_count: sanitized },
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setSavedRecently(true);
                    setTimeout(() => setSavedRecently(false), 2000);
                },
                onFinish: () => setIsSaving(false),
            },
        );
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        saveEditionCount(editionCount);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard Admin - Portal Persandian" />
            <div className="mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
                {/* Welcome Banner */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950 p-6 shadow-xl sm:p-8">
                    <div className="relative z-10">
                        <h1 className="font-sans text-xl font-bold text-white sm:text-2xl">
                            Selamat Datang di Dashboard Pengelola Portal
                        </h1>
                        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-400 sm:text-sm">
                            Kelola jumlah edisi bulanan 'Bedah Ruang Siber' dan portofolio prestasi bidang persandian yang terhubung langsung
                            dengan Supabase.
                        </p>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Card 1: Webinar Edition Count Adjuster */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg transition-all hover:border-cyan-500/40">
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                                <FolderArchive className="h-5 w-5" />
                            </div>

                            <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                                <div className="flex items-center overflow-hidden rounded-xl border border-slate-700 bg-slate-950/90 focus-within:border-cyan-400">
                                    <input
                                        type="number"
                                        min={0}
                                        max={9999}
                                        value={editionCount}
                                        onChange={(e) => setEditionCount(Math.max(0, parseInt(e.target.value || '0', 10)))}
                                        onBlur={() => {
                                            if (editionCount !== webinarEditionCount) {
                                                saveEditionCount(editionCount);
                                            }
                                        }}
                                        aria-label="Jumlah Edisi Bedah Ruang Siber"
                                        className="w-16 bg-transparent px-2.5 py-1.5 text-center font-mono text-xl font-extrabold text-cyan-400 focus:outline-none sm:w-20 sm:text-2xl"
                                    />
                                    <div className="flex flex-col border-l border-slate-800">
                                        <button
                                            type="button"
                                            disabled={isSaving}
                                            onClick={() => saveEditionCount(editionCount + 1)}
                                            aria-label="Tambah edisi"
                                            className="flex cursor-pointer items-center justify-center px-2 py-1 text-slate-400 transition-colors hover:bg-cyan-500/20 hover:text-cyan-300 disabled:opacity-50"
                                        >
                                            <ChevronUp className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                            type="button"
                                            disabled={isSaving || editionCount <= 0}
                                            onClick={() => saveEditionCount(Math.max(0, editionCount - 1))}
                                            aria-label="Kurangi edisi"
                                            className="flex cursor-pointer items-center justify-center border-t border-slate-800 px-2 py-1 text-slate-400 transition-colors hover:bg-cyan-500/20 hover:text-cyan-300 disabled:opacity-50"
                                        >
                                            <ChevronDown className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </div>
                                <span className="font-sans text-sm font-bold text-slate-300">Edisi</span>
                            </form>
                        </div>
                        <div>
                            <h3 className="font-sans text-sm font-bold text-white">Bedah Ruang Siber</h3>
                            <p className="mt-0.5 text-xs text-slate-400">Atur angka jumlah edisi yang tampil pada kotak beranda portal.</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                            <span className="font-mono text-[11px] text-slate-400">
                                Tampilan publik: <strong className="text-cyan-300">{editionCount} Edisi</strong>
                            </span>
                            {savedRecently ? (
                                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400">
                                    <Check className="h-3.5 w-3.5" />
                                    Tersimpan
                                </span>
                            ) : (
                                <button
                                    type="button"
                                    disabled={isSaving}
                                    onClick={() => saveEditionCount(editionCount)}
                                    className="cursor-pointer rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-sm transition-colors hover:bg-cyan-300 disabled:cursor-default disabled:opacity-50"
                                >
                                    {isSaving ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Card 2: Achievements */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg transition-all hover:border-amber-500/40">
                        <div className="mb-3 flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                                <Award className="h-5 w-5" />
                            </div>
                            <span className="font-mono text-2xl font-extrabold text-white sm:text-3xl">{totalAchievements}</span>
                        </div>
                        <div>
                            <h3 className="font-sans text-sm font-bold text-white">Berita & Prestasi Persandian</h3>
                            <p className="mt-0.5 text-xs text-slate-400">Penghargaan dan rekognisi resmi BSSN & ISO.</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                            <Link
                                href="/admin/achievements"
                                prefetch
                                className="flex items-center gap-1 text-xs font-semibold text-amber-400 transition-colors hover:text-amber-300"
                            >
                                <span>Kelola Prestasi</span>
                                <ChevronRight className="h-3.5 w-3.5" />
                            </Link>
                            <Link
                                href="/admin/achievements"
                                prefetch
                                className="rounded-lg bg-amber-500/15 p-1 text-amber-300 transition-colors hover:bg-amber-500/25"
                                title="Tambah Prestasi"
                            >
                                <Plus className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </div>

                    {/* Card 3: Database Status */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg transition-all hover:border-emerald-500/40">
                        <div className="mb-3 flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                                <ShieldCheck className="h-5 w-5" />
                            </div>
                            <span className="rounded border border-emerald-500/30 bg-emerald-950/70 px-2 py-1 font-mono text-xs font-bold text-emerald-300">
                                TERHUBUNG
                            </span>
                        </div>
                        <div>
                            <h3 className="font-sans text-sm font-bold text-white">Penyimpanan Database</h3>
                            <p className="mt-0.5 text-xs text-slate-400">Menggunakan skema Supabase PostgreSQL & Storage.</p>
                        </div>
                        <div className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-500">
                            Skema siap: <span className="text-slate-300">supabase_schema.sql</span>
                        </div>
                    </div>
                </div>

                {/* Recent Achievements Quick Table */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Award className="h-4 w-4 text-amber-400" />
                            <h3 className="font-sans text-sm font-bold text-white">Berita & Prestasi Terbaru</h3>
                        </div>
                        <Link href="/admin/achievements" prefetch className="text-xs font-medium text-amber-400 hover:underline">
                            Lihat Semua
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {latestAchievements.length === 0 ? (
                            <p className="py-4 text-center text-xs text-slate-500">Belum ada data prestasi.</p>
                        ) : (
                            latestAchievements.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-800/40 p-3 hover:border-slate-700"
                                >
                                    <div className="min-w-0">
                                        <p className="line-clamp-2 text-xs leading-relaxed font-semibold break-words text-white">
                                            {item.description}
                                        </p>
                                        <time dateTime={item.posted_at} className="mt-1 block text-[10px] text-amber-400">
                                            {formatPostingDate(item.posted_at)}
                                        </time>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
