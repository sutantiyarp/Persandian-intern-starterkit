import { AchievementPageContent } from '@/components/AchievementPageContent';
import { formatPostingDate } from '@/lib/achievements';
import { type Achievement } from '@/types';

export function AchievementBookPage({
    post,
    pageNumber,
    side = 'left',
}: {
    post: Achievement;
    pageNumber: number;
    side?: 'left' | 'right' | 'single';
}) {
    const pageSide = side === 'single' ? (pageNumber % 2 === 0 ? 'right' : 'left') : side;

    return (
        <article aria-label={`Postingan ${formatPostingDate(post.posted_at)}`} data-page-side={pageSide} className="flex h-full flex-col">
            <AchievementPageContent key={`${post.id}-${pageNumber}`} post={post} />
            <footer
                className={`issuu-page-footer mt-auto flex shrink-0 items-center justify-between gap-3 pt-6 ${pageSide === 'right' ? '' : 'flex-row-reverse'}`}
            >
                <time dateTime={post.posted_at || undefined} className="issuu-page-date">
                    {formatPostingDate(post.posted_at)}
                </time>
                <span aria-hidden="true" className="issuu-page-number font-mono text-xs font-medium">
                    {pageNumber}
                </span>
            </footer>
        </article>
    );
}
