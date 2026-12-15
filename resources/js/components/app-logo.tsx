import { type SharedData } from '@/types';
import { usePage } from '@inertiajs/react';

const defaultLogoUrl = '/images/persandian%20starter%20kit%20white.png';

export default function AppLogo() {
    const { logoUrl } = usePage<SharedData>().props;
    const sidebarLogoUrl = logoUrl || defaultLogoUrl;

    return <img src={sidebarLogoUrl} alt="Persandian Starter Kit" className="h-7 w-auto max-w-[190px] object-contain object-left" />;
}
