import { type RefObject, useLayoutEffect } from 'react';

export function useAchievementBookLayout(bookRef: RefObject<HTMLDivElement | null>, contentKey: string) {
    useLayoutEffect(() => {
        const book = bookRef.current;
        if (!book) return;
        const contents = [...book.querySelectorAll<HTMLElement>('.issuu-editorial')];
        const fitSpread = () => {
            const availableHeights = contents.map((content) => {
                const description = content.querySelector<HTMLElement>('.issuu-description');
                return content.clientHeight - (description?.offsetHeight ?? 0) - 96;
            });
            book.style.setProperty('--issuu-photo-height', `${Math.max(64, Math.min(280, ...availableHeights))}px`);
        };
        const observer = new ResizeObserver(fitSpread);
        for (const content of contents) {
            observer.observe(content);
            const description = content.querySelector('.issuu-description');
            if (description) observer.observe(description);
        }
        fitSpread();
        let active = true;
        document.fonts.ready.then(() => {
            if (active) fitSpread();
        });
        return () => {
            active = false;
            observer.disconnect();
        };
    }, [bookRef, contentKey]);
}
