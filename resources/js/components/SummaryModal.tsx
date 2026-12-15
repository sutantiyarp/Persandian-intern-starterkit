import { BookOpen, CheckCircle, X } from 'lucide-react';
import React from 'react';

interface SummaryModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
}

export const SummaryModal: React.FC<SummaryModalProps> = ({ isOpen, onClose, title }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5">
            <div className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0b132b] shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 bg-[#0f172a] px-6 py-4">
                    <div className="flex items-center gap-2.5">
                        <div className="rounded-lg border border-blue-500/30 bg-blue-950/60 p-2 text-blue-400">
                            <BookOpen className="h-5 w-5" />
                        </div>
                        <div>
                            <h3 className="font-sans text-base font-bold text-white">Ringkasan Regulasi & Kepatuhan</h3>
                            <p className="max-w-sm truncate text-xs text-slate-400">{title}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="max-h-[70vh] space-y-4 overflow-y-auto p-6 text-xs text-slate-300">
                    <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                        <h4 className="font-sans text-sm font-bold text-cyan-300">
                            Intisari Pasal 18 (Bidang Persandian & Keamanan Informasi):
                        </h4>
                        <p className="leading-relaxed text-slate-300">
                            Bidang Persandian dan Keamanan Informasi mempunyai tugas merumuskan dan melaksanakan kebijakan di bidang tata kelola
                            persandian, penapisan konten, dan tanggap darurat insiden siber di lingkungan Pemerintah Daerah Provinsi Jawa Timur.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <h5 className="font-semibold text-white">Ketentuan Kunci untuk Mahasiswa Magang & ASN:</h5>
                        <div className="space-y-2">
                            <div className="flex items-start gap-2 rounded border border-slate-800 bg-slate-950 p-2.5">
                                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                <span>
                                    <strong>Kerahasiaan Kriptografi:</strong> Seluruh kunci enkripsi (private key) TTE dan sertifikat elektronik
                                    dilarang disalin atau diekspor ke perangkat non-dinas.
                                </span>
                            </div>
                            <div className="flex items-start gap-2 rounded border border-slate-800 bg-slate-950 p-2.5">
                                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                <span>
                                    <strong>Jalur Komunikasi CSIRT:</strong> Eskalasi insiden dari unit/OPD wajib melalui ticketing resmi Jatim-CSIRT
                                    dan tercatat pada sistem log terpusat.
                                </span>
                            </div>
                            <div className="flex items-start gap-2 rounded border border-slate-800 bg-slate-950 p-2.5">
                                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                <span>
                                    <strong>UU PDP No. 27/2022:</strong> Setiap kebocoran data pribadi pada server OPD wajib dilaporkan maksimal 72
                                    jam kepada BSSN dan publik terdampak.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 bg-[#0f172a] px-6 py-3.5">
                    <span className="font-mono text-[11px] text-slate-400">Diskominfo Prov. Jawa Timur</span>
                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
};
