import { AchievementGallery } from '@/components/AchievementGallery';
import { AchievementImage } from '@/components/AchievementImage';
import { formatPostingDate } from '@/lib/achievements';
import { type Achievement } from '@/types';

export function AchievementPageContent({ post }: { post: Achievement }) {
    const images = post.image_urls?.length ? post.image_urls : [post.image_url];
    const hasMultipleImages = images.length > 1;

    return (
        <div className={hasMultipleImages ? 'issuu-editorial issuu-editorial-gallery' : 'issuu-editorial issuu-editorial-single'}>
            {hasMultipleImages ? (
                <AchievementGallery images={images} date={formatPostingDate(post.posted_at)} />
            ) : (
                <div className="issuu-single-media">
                    <div className="issuu-single-window">
                        <AchievementImage
                            src={images[0]}
                            alt={`Dokumentasi berita dan prestasi, ${formatPostingDate(post.posted_at)}`}
                            className="issuu-single-image"
                        />
                    </div>
                    <div className="issuu-single-controls-space" aria-hidden="true" />
                </div>
            )}
            <p className="issuu-description font-sans text-[11px] leading-[1.68] break-words text-slate-200">
                {post.description.replace(/\s*\n+\s*/g, ' ')}
            </p>
        </div>
    );
}
