import { cn } from '@/lib/utils';
import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface AchievementImageProps {
    src: string;
    alt: string;
    className?: string;
}

export function AchievementImage({ src, alt, className }: AchievementImageProps) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null);

    if (!src || failedUrl === src) {
        return (
            <div role="img" aria-label={alt} className={cn('flex items-center justify-center gap-2 bg-black/5 p-3 text-center text-xs', className)}>
                <ImageOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Gambar tidak tersedia</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailedUrl(src)}
            className={className}
        />
    );
}
