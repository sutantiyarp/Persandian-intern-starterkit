import React from 'react';
import { HERO_STATS } from '../data/portalData';

interface HeroSectionProps {
    webinarEditionCount?: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ webinarEditionCount }) => {
    return (
        <section className="relative overflow-hidden px-4 pt-12 pb-14 text-center sm:px-6 lg:px-8">
            {/* Subtle background ambient lights */}
            <div className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[280px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
            <div className="pointer-events-none absolute top-1/2 left-1/3 -z-10 h-[200px] w-[350px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[90px]" />

            <div className="mx-auto flex max-w-4xl flex-col items-center">
                {/* Top Pill Badge */}
                <div className="mb-6 inline-flex items-center rounded-full border border-cyan-500/30 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-300 shadow-[0_0_15px_rgba(56,189,248,0.1)]">
                    <span className="font-medium tracking-wide text-cyan-200">Portal Orientasi • Prov. Jawa Timur</span>
                </div>

                {/* Main Title */}
                <h1 className="mb-5 font-sans text-3xl leading-[1.18] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                    SELAMAT DATANG DI PORTAL
                    <br />
                    ORIENTASI
                    <br />
                    <span className="bg-gradient-to-r from-[#7bd0ff] via-[#38bdf8] to-[#60a5fa] bg-clip-text text-xl text-transparent drop-shadow-[0_0_24px_rgba(56,189,248,0.35)] sm:text-3xl lg:text-[2.25rem]">
                        PERSANDIAN & KEAMANAN INFORMASI
                    </span>
                </h1>

                {/* Subtitle description */}
                <p className="mb-10 max-w-2xl text-sm leading-relaxed font-normal text-slate-300 sm:text-base">
                    Pusat informasi resmi dan repositori pengetahuan keamanan siber bagi Mahasiswa Magang di lingkungan Dinas Komunikasi dan
                    Informatika Provinsi Jawa Timur.
                </p>

                {/* Stat Metrics Grid */}
                <div className="grid w-full max-w-3xl grid-cols-4 gap-3.5 sm:grid-cols-3 sm:gap-4">
                    {HERO_STATS.map((stat) => {
                        const displayValue = stat.id === 'edisi' && webinarEditionCount !== undefined ? `${webinarEditionCount} Edisi` : stat.value;

                        return (
                            <div
                                key={stat.id}
                                className="group relative col-span-2 flex min-w-0 flex-col items-center justify-center rounded-lg border border-[#38bdf8]/20 bg-[#0f172a]/70 p-3 backdrop-blur-md transition-all duration-300 last:col-start-2 hover:-translate-y-0.5 hover:border-[#38bdf8]/50 hover:shadow-[0_0_20px_rgba(56,189,248,0.15)] sm:col-span-1 sm:p-5 sm:last:col-start-auto"
                            >
                                <span className="font-sans text-xl font-extrabold tracking-tight text-cyan-400 transition-colors group-hover:text-cyan-300 max-[359px]:text-base sm:text-3xl">
                                    {displayValue}
                                </span>
                                <span className="mt-1.5 text-[11px] font-medium tracking-tight text-slate-300 sm:text-xs">{stat.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
