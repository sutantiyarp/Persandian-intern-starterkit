import { Minus, Plus, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface PosterModalProps {
    isOpen: boolean;
    onClose: () => void;
    posterUrl: string;
    title: string;
    editionRoman?: string;
}

export const PosterModal: React.FC<PosterModalProps> = ({ isOpen, onClose, posterUrl, title }) => {
    const [zoom, setZoom] = useState<number>(1);
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Reset zoom and lock body scroll when modal opens
    useEffect(() => {
        if (isOpen) {
            setZoom(1);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Handle keyboard ESC
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen || !mounted) return null;

    const handleZoomIn = (e: React.MouseEvent) => {
        e.stopPropagation();
        setZoom((prev) => Math.min(prev + 0.25, 2.5));
    };

    const handleZoomOut = (e: React.MouseEvent) => {
        e.stopPropagation();
        setZoom((prev) => Math.max(prev - 0.25, 0.6));
    };

    const modalElement = (
        <div
            onClick={onClose}
            className="animate-fadeIn fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md transition-all duration-300 sm:p-6"
        >
            {/* Outline Container as shown in reference */}
            <div className="relative flex h-[90vh] w-full max-w-5xl cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/20 p-4 shadow-2xl select-none sm:p-6">
                {/* Circular Close Button (Top Right) */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}
                    className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-700/90 bg-slate-900/90 text-slate-300 shadow-lg transition-all hover:scale-105 hover:border-slate-500 hover:text-white"
                    title="Tutup poster (Esc)"
                    aria-label="Tutup"
                >
                    <X className="h-5 w-5" />
                </button>

                {/* Center: Poster Image with Zoom */}
                <div className="flex w-full flex-1 items-center justify-center overflow-auto p-2">
                    <img
                        onClick={(e) => e.stopPropagation()}
                        src={posterUrl}
                        alt={title}
                        className="max-h-[72vh] w-auto max-w-full cursor-default rounded-lg object-contain shadow-2xl transition-transform duration-200"
                        style={{ transform: `scale(${zoom})` }}
                    />
                </div>

                {/* Bottom Center: Zoom Out (-) and Zoom In (+) Circular Buttons */}
                <div onClick={(e) => e.stopPropagation()} className="relative z-20 flex cursor-default items-center gap-3 pt-2">
                    <button
                        onClick={handleZoomOut}
                        disabled={zoom <= 0.6}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-700/90 bg-slate-900/90 text-cyan-400 shadow-lg transition-all hover:scale-105 hover:border-cyan-500/50 hover:text-cyan-300 disabled:pointer-events-none disabled:opacity-40"
                        title="Perkecil (-)"
                        aria-label="Perkecil"
                    >
                        <Minus className="h-4 w-4" />
                    </button>

                    <button
                        onClick={handleZoomIn}
                        disabled={zoom >= 2.5}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-700/90 bg-slate-900/90 text-cyan-400 shadow-lg transition-all hover:scale-105 hover:border-cyan-500/50 hover:text-cyan-300 disabled:pointer-events-none disabled:opacity-40"
                        title="Perbesar (+)"
                        aria-label="Perbesar"
                    >
                        <Plus className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );

    return createPortal(modalElement, document.body);
};
