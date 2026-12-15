import { CheckCircle2, Maximize2, Play, Volume2, X } from 'lucide-react';
import React from 'react';

interface VideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    speaker: string;
    summary?: string;
    videoUrl?: string;
}

const getYouTubeEmbedUrl = (url?: string): string | null => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}?autoplay=1` : null;
};

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, title, speaker, summary, videoUrl }) => {
    if (!isOpen) return null;

    const embedUrl = getYouTubeEmbedUrl(videoUrl);

    return (
        <div className="animate-fadeIn fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-5">
            <div className="relative my-auto flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0b132b] shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 bg-[#0f172a] px-6 py-4">
                    <div className="flex min-w-0 items-center pr-4">
                        <h3 className="truncate font-sans text-sm font-bold text-white sm:text-base">{title}</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="shrink-0 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Scrollable Content (Video + Summary) */}
                <div className="flex-1 overflow-y-auto">
                    {/* Video Player or Embed */}
                    <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-slate-950">
                        {embedUrl ? (
                            <iframe
                                src={embedUrl}
                                title={title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="h-full w-full border-0"
                            />
                        ) : (
                            <div className="group relative flex h-full w-full flex-col justify-between p-4">
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

                                {/* Center Play Graphic */}
                                <div className="relative z-10 my-auto text-center">
                                    <div className="mx-auto flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-cyan-500/90 text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.7)] transition-transform hover:scale-110">
                                        <Play className="ml-1 h-8 w-8 fill-current" />
                                    </div>
                                    <p className="mt-3 text-xs font-semibold text-white drop-shadow sm:text-sm">
                                        Kanal YouTube Resmi Diskominfo Jatim
                                    </p>
                                    <p className="mt-0.5 text-xs font-medium text-slate-400">{speaker}</p>
                                </div>

                                {/* Bottom Video Controls Bar */}
                                <div className="relative z-10 flex items-center justify-between rounded-lg border-t border-slate-800/80 bg-slate-950/80 px-3 py-2 pt-2 text-xs text-slate-300">
                                    <div className="flex items-center gap-3">
                                        <Play className="h-4 w-4 cursor-pointer fill-current text-cyan-400" />
                                        <Volume2 className="h-4 w-4 cursor-pointer" />
                                        <span className="font-mono text-[11px] text-slate-400">14:28 / 1:45:00</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">1080p HD</span>
                                        <Maximize2 className="h-4 w-4 cursor-pointer hover:text-white" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Rangkuman Materi Singkat di Bawah Video */}
                    {summary && (
                        <div className="border-t border-slate-800/80 bg-[#091124] p-4 sm:p-5">
                            <div className="mb-2">
                                <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">Rangkuman Materi Singkat</h4>
                            </div>
                            <p className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-left text-xs leading-relaxed text-slate-300 sm:text-sm">
                                "{summary}"
                            </p>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 bg-[#0f172a] p-4 text-xs sm:p-5">
                    <div className="flex items-center gap-2 text-slate-400">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        <span>Tersedia Materi Paparan PDF</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg bg-slate-800 px-4 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
};
