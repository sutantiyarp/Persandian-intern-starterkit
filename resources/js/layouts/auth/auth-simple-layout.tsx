import { Link } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <div className="relative flex h-svh items-center justify-center overflow-hidden bg-[#6687e8] px-3 py-3 sm:px-6">
            <div className="pointer-events-none absolute top-1/4 -left-32 h-[28rem] w-[48rem] rounded-full border-[5rem] border-[#89a3f3]/35" />
            <div className="pointer-events-none absolute -top-40 -right-20 h-[42rem] w-[42rem] rounded-full border-[5rem] border-[#8fa9f7]/35" />
            <div className="pointer-events-none absolute right-[-8rem] -bottom-72 h-[44rem] w-[64rem] rounded-full border-[5rem] border-[#8fa9f7]/35" />

            <main className="relative z-10 w-full max-w-5xl overflow-hidden rounded-2xl border border-blue-300/20 bg-[#2048c6]/95 px-6 py-7 shadow-[0_20px_32px_rgba(30,64,175,0.35)] sm:px-10 sm:py-8">
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-r-[50%] bg-[#173bb7]/45" />
                <div className="relative mx-auto flex w-full max-w-sm flex-col items-center">
                    <Link href={route('home')} className="mb-4 text-white transition-opacity hover:opacity-80" aria-label="Kembali ke portal">
                        <ShieldCheck className="size-12 stroke-[1.4]" />
                    </Link>
                    <div className="mb-5 text-center">
                        <h1 className="text-xl font-semibold tracking-wide text-white">{title}</h1>
                        <p className="mt-2 text-sm text-blue-100/90">{description}</p>
                    </div>
                    <div className="w-full">{children}</div>
                </div>
            </main>
        </div>
    );
}
