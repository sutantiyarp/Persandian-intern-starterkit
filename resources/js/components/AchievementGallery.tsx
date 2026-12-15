import { AchievementImage } from '@/components/AchievementImage';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';

export function AchievementGallery({ images, date }: { images: string[]; date: string }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const trackRef = useRef<HTMLDivElement>(null);
    const previousIndexRef = useRef(0);
    const previousOffsetRef = useRef<number | null>(null);
    const currentIndex = Math.min(activeIndex, images.length - 1);
    const previewImages = [images[images.length - 1], ...images, images[0]];

    useLayoutEffect(() => {
        const track = trackRef.current;
        const windowElement = track?.parentElement;
        if (!track || !windowElement) return;

        const centerPhoto = (animate = false) => {
            const activeSlide = track.children[currentIndex + 1] as HTMLElement | undefined;
            if (!activeSlide) return;
            const offset = windowElement.clientWidth / 2 - activeSlide.offsetLeft - activeSlide.offsetWidth / 2;
            if (previousOffsetRef.current === offset) return;
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            track.style.transition = animate && !reduceMotion ? 'transform 350ms ease' : 'none';
            track.style.transform = `translateX(${offset}px)`;
            previousOffsetRef.current = offset;
        };

        centerPhoto(previousIndexRef.current !== currentIndex);
        previousIndexRef.current = currentIndex;

        const observer = new ResizeObserver(() => centerPhoto());
        observer.observe(windowElement);
        for (const slide of track.children) observer.observe(slide);

        return () => observer.disconnect();
    }, [currentIndex, images]);

    return (
        <div className="issuu-gallery" role="region" aria-label={`Galeri postingan ${date}`}>
            <div className="issuu-gallery-window">
                <div ref={trackRef} className="issuu-gallery-track">
                    {previewImages.map((image, index) => (
                        <div key={`${index}-${image}`} className="issuu-gallery-slide" aria-hidden={index !== currentIndex + 1}>
                            <AchievementImage
                                src={image}
                                alt={`Foto ${index === 0 ? images.length : index > images.length ? 1 : index} dari ${images.length}, ${date}`}
                                className="issuu-gallery-image"
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="issuu-gallery-controls">
                <button type="button" aria-label="Foto sebelumnya" disabled={currentIndex === 0} onClick={() => setActiveIndex(currentIndex - 1)}>
                    <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span aria-live="polite">
                    {currentIndex + 1} / {images.length} foto
                </span>
                <button
                    type="button"
                    aria-label="Foto berikutnya"
                    disabled={currentIndex === images.length - 1}
                    onClick={() => setActiveIndex(currentIndex + 1)}
                >
                    <ChevronRight className="h-3.5 w-3.5" />
                </button>
            </div>
        </div>
    );
}
