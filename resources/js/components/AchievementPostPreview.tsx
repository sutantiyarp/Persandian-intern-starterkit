import { AchievementBookPage } from '@/components/AchievementBookPage';
import { useAchievementBookLayout } from '@/hooks/use-achievement-book-layout';
import { type Achievement } from '@/types';
import { useRef } from 'react';

export function AchievementPostPreview({ post, pageNumber = 1 }: { post: Achievement; pageNumber?: number }) {
    const pageRef = useRef<HTMLDivElement>(null);
    const side = pageNumber % 2 === 0 ? 'right' : 'left';
    useAchievementBookLayout(pageRef, JSON.stringify([post.id, post.image_url, post.image_urls]));

    return (
        <div ref={pageRef} className="mx-auto w-full max-w-[480px] overflow-hidden border border-slate-700 bg-[#09033c] shadow-xl">
            <div className="issuu-page font-sans">
                <AchievementBookPage post={post} pageNumber={pageNumber} side={side} />
            </div>
        </div>
    );
}
