import { type Regulation } from '@/types';
import { ChevronDown, Download, FileCheck } from 'lucide-react';
import React, { useState } from 'react';

export const RegulationSection: React.FC<{ regulations?: Regulation[] }> = ({ regulations = [] }) => {
    const [openId, setOpenId] = useState<number | null>(null);

    const toggleCard = (id: number) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section id="regulasi" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mx-auto mb-10 max-w-3xl text-center">
                <span className="mb-2 block font-mono text-[11px] font-bold tracking-widest text-cyan-400 uppercase">REPOSITORI KEPATUHAN HUKUM</span>
                <h2 className="mb-2.5 font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Regulasi SOTK & Kebijakan Keamanan Siber
                </h2>
                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                    Acuan operasional wajib bagi ASN dan Mahasiswa Magang di lingkungan Bidang Persandian & Keamanan Informasi Dinas Komunikasi dan
                    Informatika Provinsi Jawa Timur.
                </p>
            </div>

            {/* Stacked Accordion List */}
            <div className="flex flex-col gap-3.5">
                {regulations.length === 0 && <p className="py-8 text-center text-sm text-slate-400">Belum ada regulasi yang dipublikasikan.</p>}
                {regulations.map((card) => {
                    const isRegional = card.is_regional;
                    const isOpen = openId === card.id;

                    return (
                        <div
                            key={card.id}
                            className={`overflow-hidden rounded-xl border bg-[#0d182e]/90 shadow-lg backdrop-blur-md transition-all duration-300 ${
                                isOpen ? 'border-cyan-500/40' : 'border-slate-800/90 hover:border-slate-700'
                            }`}
                        >
                            <button
                                type="button"
                                onClick={() => toggleCard(card.id)}
                                aria-expanded={isOpen}
                                aria-controls={`regulation-${card.id}`}
                                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-800/25 sm:px-6 sm:py-5"
                            >
                                <div className="min-w-0">
                                    <h3 className="font-sans text-base font-bold text-white sm:text-lg">{card.title}</h3>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">{card.description}</p>
                                </div>
                                <ChevronDown
                                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                                        isOpen ? 'rotate-180 text-cyan-400' : ''
                                    }`}
                                />
                            </button>

                            {isOpen && (
                                <div id={`regulation-${card.id}`} className="border-t border-slate-800/80 px-5 pt-4 pb-5 sm:px-6">
                                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                        <span
                                            className={`rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                                                isRegional
                                                    ? 'border border-teal-500/40 bg-teal-950/70 text-teal-300'
                                                    : 'border border-blue-500/40 bg-blue-950/70 text-blue-300'
                                            }`}
                                        >
                                            {card.badge}
                                        </span>
                                        <span className="font-mono text-[11px] text-slate-400">{card.file_meta}</span>
                                    </div>

                                    {card.key_points.length > 0 && (
                                        <div className="mb-4 rounded-lg border border-slate-800 bg-[#091124] p-4">
                                            <h4 className="mb-2 flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-200">
                                                <FileCheck className="h-3.5 w-3.5 text-cyan-400" />
                                                <span>{card.key_points_title || 'Poin Kunci:'}</span>
                                            </h4>
                                            <ul className="space-y-2 text-xs text-slate-400">
                                                {card.key_points.map((point, pIdx) => (
                                                    <li key={pIdx} className="flex items-start gap-2">
                                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    <div className="flex flex-wrap items-center gap-3">
                                        <a
                                            href={card.file_url}
                                            download={card.file_url.startsWith('/documents/') ? true : undefined}
                                            target={card.file_url.startsWith('https://') ? '_blank' : undefined}
                                            rel="noopener noreferrer"
                                            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-md transition-all ${
                                                isRegional
                                                    ? 'bg-teal-600 shadow-teal-900/30 hover:bg-teal-500'
                                                    : 'bg-blue-600 shadow-blue-900/30 hover:bg-blue-500'
                                            }`}
                                        >
                                            <Download className="h-3.5 w-3.5" />
                                            <span>{card.download_label}</span>
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
