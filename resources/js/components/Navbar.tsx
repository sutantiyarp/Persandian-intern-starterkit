import { type PortalLayoutContent } from '@/types';
import { Menu, X } from 'lucide-react';
import React, { useState } from 'react';

interface NavbarProps {
    content: PortalLayoutContent;
    preview?: boolean;
    logoUrl?: string | null;
    onOpenLaravelGuide?: () => void;
    onOpenGuide?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ content, logoUrl, onOpenGuide, preview = false }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const displayLogo = content.use_logo ? content.logo_url || logoUrl : null;

    return (
        <nav className="sticky top-0 z-40 w-full border-b border-[#38bdf8]/15 bg-[#0a122a]/90 px-4 py-3.5 backdrop-blur-md transition-all sm:px-8">
            <div className={`mx-auto flex max-w-7xl items-center justify-between gap-3 ${preview ? 'flex-wrap' : ''}`}>
                {/* Left Side: Logo + Navigation Links */}
                <div className={`flex min-w-0 flex-1 items-center ${preview ? 'flex-wrap gap-4' : 'gap-8 lg:gap-10'}`}>
                    {/* Brand Logo */}
                    <a href="#" className="group flex min-w-0 items-center">
                        {displayLogo ? (
                            <img
                                src={displayLogo}
                                alt={`${content.brand} ${content.badge}`}
                                className="h-5 w-auto max-w-[min(48vw,220px)] object-contain transition-transform group-hover:scale-105 sm:h-6"
                            />
                        ) : (
                            <div className="flex min-w-0 flex-wrap items-center gap-2 [overflow-wrap:anywhere]">
                                <span className="font-sans text-base font-bold tracking-tight text-white">{content.brand}</span>
                                <span className="rounded border border-slate-700 bg-slate-900/60 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-slate-300 uppercase">
                                    {content.badge}
                                </span>
                            </div>
                        )}
                    </a>

                    {/* Desktop Navigation Links (Di sisi kiri dekat logo) */}
                    <div
                        className={`flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-300 ${preview ? 'flex w-full' : 'hidden md:flex lg:gap-8'}`}
                    >
                        {content.header_links.map((link, index) => (
                            <a
                                key={index}
                                href={link.url}
                                target={link.url.startsWith('https://') ? '_blank' : undefined}
                                rel={link.url.startsWith('https://') ? 'noopener noreferrer' : undefined}
                                className="transition-colors hover:text-cyan-400 focus:text-cyan-400"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Side: Panduan button (desktop) */}
                <button
                    id="btn-open-guide"
                    type="button"
                    onClick={onOpenGuide}
                    className={`${preview ? 'block' : 'hidden md:block'} min-h-11 shrink-0 cursor-pointer rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-4 py-1.5 text-sm font-medium text-cyan-300 transition-colors hover:bg-cyan-400/20 focus:outline-none`}
                >
                    {content.guide_label}
                </button>

                {/* Mobile menu trigger */}
                <div className={preview ? 'hidden' : 'flex items-center md:hidden'}>
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="flex size-11 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                        aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="portal-mobile-menu"
                    >
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            {mobileMenuOpen && (
                <div
                    id="portal-mobile-menu"
                    className="mt-3 flex max-h-[calc(100dvh-5rem)] flex-col gap-2 overflow-y-auto border-t border-slate-800 pt-3 pb-2 text-sm text-slate-300 md:hidden"
                >
                    {content.header_links.map((link, index) => (
                        <a
                            key={index}
                            href={link.url}
                            target={link.url.startsWith('https://') ? '_blank' : undefined}
                            rel={link.url.startsWith('https://') ? 'noopener noreferrer' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                            className="px-2 py-1.5 transition-colors hover:text-cyan-400"
                        >
                            {link.label}
                        </a>
                    ))}
                    <button
                        type="button"
                        onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenGuide?.();
                        }}
                        className="cursor-pointer px-2 py-1.5 text-left font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                        {content.guide_label}
                    </button>
                </div>
            )}
        </nav>
    );
};
