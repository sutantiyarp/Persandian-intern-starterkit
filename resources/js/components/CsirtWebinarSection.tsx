import { Activity, ArrowUpRight, ShieldAlert, ShieldCheck } from 'lucide-react';
import React from 'react';

const JATIM_CSIRT_URL = 'https://csirt.jatimprov.go.id';

const HIGHLIGHTS = [
    {
        icon: ShieldAlert,
        label: 'Tanggap & Penanganan Insiden',
        description: 'Koordinasi cepat mitigasi, analisis forensik, dan pemulihan insiden siber instansi daerah.',
    },
    {
        icon: Activity,
        label: '6 Ekosistem Keamanan Siber',
        description: 'Mengawal siklus terpadu dari edukasi, patroli, proteksi, deteksi, diseminasi, hingga evaluasi.',
    },
    {
        icon: ShieldCheck,
        label: 'Peringatan & Panduan Teknis',
        description: 'Publikasi informasi kerentanan terkini serta panduan pengamanan sistem elektronik.',
    },
];

export const CsirtWebinarSection: React.FC = () => {
    return (
        <section id="csirt" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0f172a]/95 p-6 shadow-xl sm:p-8 lg:p-10">
                {/* Decorative glow */}
                <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

                <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0 flex-1 lg:max-w-2xl">
                        <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-cyan-400 uppercase">
                            <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-400" />
                            <span>TIM TANGGAP INSIDEN SIBER PROVINSI JAWA TIMUR</span>
                        </div>
                        <h2 className="font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Jatim-CSIRT</h2>
                        <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                            Computer Security Incident Response Team (CSIRT) Pemerintah Provinsi Jawa Timur bertugas mengawal ketahanan ruang siber
                            daerah melalui siklus pengamanan terpadu, koordinasi penanganan insiden siber, serta penguatan ekosistem keamanan
                            informasi pada seluruh perangkat daerah.
                        </p>

                        <a
                            id="btn-jatim-csirt"
                            href={JATIM_CSIRT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-6 inline-flex max-w-full items-center justify-center gap-2 rounded-xl border border-cyan-400 bg-cyan-400 px-4 py-3 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-400/25 transition-all hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-cyan-300/40 sm:px-5 sm:text-sm"
                        >
                            <span>Kunjungi Portal Jatim-CSIRT</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    </div>

                    <div className="grid w-full min-w-0 gap-3 lg:w-80 lg:shrink-0 xl:w-96">
                        {HIGHLIGHTS.map(({ icon: Icon, label, description }) => (
                            <div key={label} className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10">
                                    <Icon className="h-4 w-4 text-cyan-400" />
                                </div>
                                <div>
                                    <p className="font-sans text-sm font-bold text-white">{label}</p>
                                    <p className="mt-0.5 text-xs text-slate-400">{description}</p>
                                </div>
                            </div>
                        ))}

                        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-red-500/30 bg-slate-950/60 p-3.5 shadow-[0_0_20px_rgba(239,68,68,0.12)] sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
                            <span className="font-mono text-[10px] font-bold tracking-wider text-red-400 uppercase">Hotline Insiden Siber</span>
                            <div className="font-mono text-xs font-bold sm:text-right lg:text-left xl:text-right">
                                <div className="text-cyan-300">csirt@jatimprov.go.id</div>
                                <div className="text-white">(031) 829-4608</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
