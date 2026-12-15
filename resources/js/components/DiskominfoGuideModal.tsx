import { InternshipGuidelines } from '@/components/InternshipGuidelines';
import { InternshipSchedule } from '@/components/InternshipSchedule';
import { type InternshipGuideSection, type InternshipSchedule as Schedule } from '@/types';
import { X } from 'lucide-react';
import React, { useEffect } from 'react';

interface DiskominfoGuideModalProps {
    isOpen: boolean;
    onClose: () => void;
    schedule: Schedule;
    guidelines?: InternshipGuideSection[];
}

export const DiskominfoGuideModal: React.FC<DiskominfoGuideModalProps> = ({ isOpen, onClose, schedule, guidelines = [] }) => {
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-md sm:p-6"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-modal-title"
        >
            <div
                className="relative my-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#05080f] shadow-2xl sm:max-h-[calc(100dvh-3rem)]"
                onClick={(event) => event.stopPropagation()}
            >
                {/* Header */}
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-800/80 px-4 py-4 sm:px-8 sm:py-5">
                    <div>
                        <span className="mb-1 block font-mono text-[11px] font-bold tracking-widest text-cyan-400 uppercase">{schedule.eyebrow}</span>
                        <h2 id="guide-modal-title" className="font-sans text-xl font-extrabold text-white sm:text-2xl">
                            {schedule.title}
                        </h2>
                    </div>
                    <button
                        id="btn-close-guide"
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup panduan"
                        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="min-h-0 space-y-8 overflow-y-auto overscroll-contain px-4 py-5 sm:px-8 sm:py-6">
                    <InternshipSchedule schedule={schedule} />

                    <InternshipGuidelines sections={guidelines} />
                </div>
            </div>
        </div>
    );
};
