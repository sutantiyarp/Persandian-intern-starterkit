import { AchievementBookPage } from '@/components/AchievementBookPage';
import { useAchievementBookLayout } from '@/hooks/use-achievement-book-layout';
import { useIsMobile } from '@/hooks/use-mobile';
import { type Achievement } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface AchievementSectionProps {
    achievements?: Achievement[];
}

interface FlipState {
    targetSpread: number;
    direction: 'next' | 'prev';
}

export const AchievementSection: React.FC<AchievementSectionProps> = ({ achievements = [] }) => {
    const isMobile = useIsMobile();
    const [firstPostIndex, setFirstPostIndex] = useState(0);
    const [flipState, setFlipState] = useState<FlipState | null>(null);
    const flipTimeoutRef = useRef<number | null>(null);
    const bookRef = useRef<HTMLDivElement>(null);

    const postsPerSpread = isMobile ? 1 : 2;
    const spreadCount = Math.max(1, Math.ceil(achievements.length / postsPerSpread));
    const spreadIndex = Math.min(Math.floor(firstPostIndex / postsPerSpread), spreadCount - 1);

    useAchievementBookLayout(bookRef, JSON.stringify([achievements.map((post) => post.id), isMobile, spreadIndex, flipState]));

    useEffect(() => {
        return () => {
            if (flipTimeoutRef.current !== null) {
                window.clearTimeout(flipTimeoutRef.current);
            }
        };
    }, []);

    const canGoPrev = spreadIndex > 0 && flipState === null;
    const canGoNext = spreadIndex < spreadCount - 1 && flipState === null;

    const triggerFlip = (targetSpread: number) => {
        if (flipState !== null || targetSpread === spreadIndex || targetSpread < 0 || targetSpread >= spreadCount) {
            return;
        }

        const direction: 'next' | 'prev' = targetSpread > spreadIndex ? 'next' : 'prev';
        setFlipState({ targetSpread, direction });

        const duration = isMobile ? 510 : 590;
        flipTimeoutRef.current = window.setTimeout(() => {
            setFirstPostIndex(targetSpread * postsPerSpread);
            setFlipState(null);
            flipTimeoutRef.current = null;
        }, duration);
    };

    const renderPageContent = (post: Achievement | undefined, pageNumber: number, side: 'left' | 'right' | 'single', isEmptyFirstPage = false) => {
        const numberAlignment = side === 'left' ? 'text-left' : side === 'right' ? 'text-right' : 'text-center';

        if (post) {
            return <AchievementBookPage post={post} pageNumber={pageNumber} side={side} />;
        }

        if (isEmptyFirstPage) {
            return (
                <p className="flex h-full min-h-72 items-center justify-center text-center font-sans text-sm text-slate-400">Belum ada postingan.</p>
            );
        }

        return (
            <div aria-hidden="true" className="flex h-full min-h-72 flex-col">
                <span className={`issuu-page-number mt-auto pt-6 font-mono text-[10px] ${numberAlignment}`}>{pageNumber}</span>
            </div>
        );
    };

    const currLeftIdx = spreadIndex * 2;
    const currRightIdx = spreadIndex * 2 + 1;
    const targetLeftIdx = flipState ? flipState.targetSpread * 2 : currLeftIdx;
    const targetRightIdx = flipState ? flipState.targetSpread * 2 + 1 : currRightIdx;

    const baseLeftIdx = flipState?.direction === 'prev' ? targetLeftIdx : currLeftIdx;
    const baseRightIdx = flipState?.direction === 'next' ? targetRightIdx : currRightIdx;

    const activeDisplaySpread = flipState ? flipState.targetSpread : spreadIndex;
    const activeDisplayStart = activeDisplaySpread * postsPerSpread;

    return (
        <section id="prestasi" aria-labelledby="prestasi-title" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto mb-6 max-w-3xl text-center">
                <div className="mb-3 inline-flex items-center rounded-full border border-amber-500/30 bg-amber-950/40 px-3 py-1 text-xs font-medium text-amber-300">
                    <span>Pencapaian & Rekognisi Resmi</span>
                </div>
                <h2 id="prestasi-title" className="mb-2.5 font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Rekapitulasi Bidang Persandian
                </h2>
                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                    Dedikasi dan rekognisi nasional dalam penguatan kedaulatan informasi digital, ketahanan insiden siber, serta standarisasi keamanan
                    SPBE Pemerintah Provinsi Jawa Timur.
                </p>
            </div>

            <div ref={bookRef} className="mx-auto w-full max-w-[480px] md:max-w-[960px]">
                <div className="issuu-stage">
                    {isMobile ? (
                        <div id="achievement-book-pages" className="issuu-spread">
                            <div className="issuu-page">
                                {renderPageContent(
                                    achievements[flipState?.direction === 'prev' ? flipState.targetSpread : spreadIndex],
                                    (flipState?.direction === 'prev' ? flipState.targetSpread : spreadIndex) + 1,
                                    'single',
                                    achievements.length === 0,
                                )}
                            </div>

                            {/* Left Edge Hit-Zone (Prev) */}
                            {achievements.length > 0 && (
                                <button
                                    type="button"
                                    aria-label="Slide ke halaman sebelumnya"
                                    aria-controls="achievement-book-pages"
                                    disabled={!canGoPrev}
                                    onClick={() => triggerFlip(spreadIndex - 1)}
                                    className="issuu-edge issuu-edge-prev"
                                />
                            )}

                            {/* Right Edge Hit-Zone (Next) */}
                            {achievements.length > 0 && (
                                <button
                                    type="button"
                                    aria-label="Slide ke halaman berikutnya"
                                    aria-controls="achievement-book-pages"
                                    disabled={!canGoNext}
                                    onClick={() => triggerFlip(spreadIndex + 1)}
                                    className="issuu-edge issuu-edge-next"
                                />
                            )}

                            {flipState && (
                                <div className={flipState.direction === 'next' ? 'issuu-flip-leaf-single-next' : 'issuu-flip-leaf-single-prev'}>
                                    <div className="issuu-leaf-face issuu-page">
                                        {renderPageContent(
                                            achievements[flipState.direction === 'next' ? spreadIndex : flipState.targetSpread],
                                            (flipState.direction === 'next' ? spreadIndex : flipState.targetSpread) + 1,
                                            'single',
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div id="achievement-book-pages" className="issuu-spread">
                            {/* Left Side */}
                            <div className="issuu-page issuu-page-left">
                                {renderPageContent(achievements[baseLeftIdx], baseLeftIdx + 1, 'left', achievements.length === 0)}
                            </div>

                            {/* Right Side */}
                            <div className="issuu-page issuu-page-right">
                                {renderPageContent(achievements[baseRightIdx], baseRightIdx + 1, 'right')}
                            </div>

                            {/* Left Edge Rectangular Hit-Zone (Prev) */}
                            {achievements.length > 0 && (
                                <button
                                    type="button"
                                    aria-label="Slide ke halaman sebelumnya"
                                    aria-controls="achievement-book-pages"
                                    disabled={!canGoPrev}
                                    onClick={() => triggerFlip(spreadIndex - 1)}
                                    className="issuu-edge issuu-edge-prev"
                                />
                            )}

                            {/* Right Edge Rectangular Hit-Zone (Next) */}
                            {achievements.length > 0 && (
                                <button
                                    type="button"
                                    aria-label="Slide ke halaman berikutnya"
                                    aria-controls="achievement-book-pages"
                                    disabled={!canGoNext}
                                    onClick={() => triggerFlip(spreadIndex + 1)}
                                    className="issuu-edge issuu-edge-next"
                                />
                            )}

                            {/* Animated Flip Sheet */}
                            {flipState && flipState.direction === 'next' && (
                                <div className="issuu-flip-leaf-next">
                                    <div className="issuu-leaf-face issuu-page issuu-page-right">
                                        {renderPageContent(achievements[currRightIdx], currRightIdx + 1, 'right')}
                                    </div>
                                    <div className="issuu-leaf-face issuu-leaf-back issuu-page issuu-page-left">
                                        {renderPageContent(achievements[targetLeftIdx], targetLeftIdx + 1, 'left')}
                                    </div>
                                </div>
                            )}

                            {flipState && flipState.direction === 'prev' && (
                                <div className="issuu-flip-leaf-prev">
                                    <div className="issuu-leaf-face issuu-page issuu-page-left">
                                        {renderPageContent(achievements[currLeftIdx], currLeftIdx + 1, 'left')}
                                    </div>
                                    <div className="issuu-leaf-face issuu-leaf-back issuu-page issuu-page-right">
                                        {renderPageContent(achievements[targetRightIdx], targetRightIdx + 1, 'right')}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {achievements.length > 0 && (
                    <nav aria-label="Navigasi buku berita dan prestasi" className="mt-6 flex items-center justify-center gap-5">
                        <button
                            type="button"
                            aria-label="Halaman sebelumnya"
                            aria-controls="achievement-book-pages"
                            disabled={!canGoPrev}
                            onClick={() => triggerFlip(spreadIndex - 1)}
                            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-amber-500/30 text-amber-300 transition-colors hover:bg-amber-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 disabled:cursor-not-allowed disabled:opacity-25"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <p aria-live="polite" aria-atomic="true" className="min-w-32 text-center text-xs text-slate-400">
                            {activeDisplayStart + 1}
                            {postsPerSpread > 1 && activeDisplayStart + 1 < achievements.length
                                ? `–${Math.min(activeDisplayStart + postsPerSpread, achievements.length)}`
                                : ''}{' '}
                            dari {achievements.length} postingan
                        </p>
                        <button
                            type="button"
                            aria-label="Halaman berikutnya"
                            aria-controls="achievement-book-pages"
                            disabled={!canGoNext}
                            onClick={() => triggerFlip(spreadIndex + 1)}
                            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-amber-500/30 text-amber-300 transition-colors hover:bg-amber-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 disabled:cursor-not-allowed disabled:opacity-25"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </nav>
                )}
            </div>
        </section>
    );
};
