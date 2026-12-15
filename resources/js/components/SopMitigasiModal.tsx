import { AlertTriangle, CheckCircle, ShieldCheck, X } from 'lucide-react';
import React from 'react';

interface SopMitigasiModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const SopMitigasiModal: React.FC<SopMitigasiModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const steps = [
        {
            num: '01',
            title: 'Deteksi & Pelaporan Awal',
            desc: 'Pengawas OPD atau sistem monitoring Jaguar Siber mendeteksi anomali trafik, defacement, atau brute force.',
            action: 'Hubungi Hotline Jatim-CSIRT (031) 829-4608 atau email csirt@jatimprov.go.id dalam < 15 menit.',
        },
        {
            num: '02',
            title: 'Triage & Penahanan (Containment)',
            desc: 'Isolasi server OPD yang terinfeksi dari jaringan lokal Pemprov Jatim untuk mencegah pergerakan lateral malware.',
            action: 'Putuskan koneksi VLAN, backup snapshot memory & storage forensik sebelum mematikan mesin.',
        },
        {
            num: '03',
            title: 'Eradikasi & Pemulihan (Eradication & Recovery)',
            desc: 'Pembersihan script jahat (web shell), penambalan celah CVE pada CMS/framework, dan restore dari backup bersih terverifikasi.',
            action: 'Ubah seluruh kredensial database, root password, dan API keys.',
        },
        {
            num: '04',
            title: 'Pelaporan Resmi & Post-Mortem',
            desc: 'Penyusunan Berita Acara Insiden Siber untuk disampaikan kepada Kepala Dinas dan ditembuskan ke BSSN RI sesuai UU PDP.',
            action: 'Diselesaikan maksimal 3 x 24 jam dengan audit kepatuhan ISO 27001.',
        },
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-md sm:p-5">
            <div className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0b132b] shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 bg-[#0f172a] px-6 py-4">
                    <div className="flex items-center gap-2.5">
                        <div className="rounded-lg border border-amber-500/30 bg-amber-950/60 p-2 text-amber-400">
                            <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                            <h3 className="font-sans text-base font-bold text-white sm:text-lg">
                                Standar Operasional Prosedur (SOP) Mitigasi Insiden
                            </h3>
                            <p className="text-xs text-slate-400">Alur Kerja Tanggap Darurat Jatim-CSIRT & Seksi Keamanan Siber Diskominfo Jatim</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="max-h-[75vh] space-y-4 overflow-y-auto p-6">
                    <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 text-xs text-amber-200">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <div>
                            <strong className="mb-0.5 block text-amber-300">Mandat Kepatuhan Cepat:</strong>
                            Setiap ASN dan Pengelola Web OPD wajib mengikuti eskalasi berjenjang dan dilarang mempublikasikan rincian kebocoran
                            sebelum investigasi forensik selesai.
                        </div>
                    </div>

                    <div className="mt-4 space-y-3">
                        {steps.map((step) => (
                            <div
                                key={step.num}
                                className="flex flex-col items-start gap-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 sm:flex-row"
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-950 font-mono text-sm font-bold text-cyan-300">
                                    {step.num}
                                </div>
                                <div className="space-y-1 text-xs">
                                    <h4 className="font-sans text-sm font-bold text-white">{step.title}</h4>
                                    <p className="leading-relaxed text-slate-300">{step.desc}</p>
                                    <div className="flex items-start gap-1.5 pt-1.5 text-[11px] font-medium text-cyan-300">
                                        <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                                        <span>Langkah: {step.action}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 bg-[#0f172a] px-6 py-3.5">
                    <span className="font-mono text-[11px] text-slate-400">Dokumen Rahasia Internal - Diskominfo Prov. Jatim</span>
                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg bg-cyan-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cyan-500"
                    >
                        Selesai Membaca
                    </button>
                </div>
            </div>
        </div>
    );
};
