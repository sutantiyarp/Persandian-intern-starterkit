import { type PortalLayoutContent, type PortalLink } from '@/types';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';

function FooterLinks({ title, links, reference = false }: { title: string; links: PortalLink[]; reference?: boolean }) {
    return (
        <div className={`min-w-0 @min-[640px]:col-span-6 ${reference ? '@min-[1000px]:col-span-3' : '@min-[1000px]:col-span-2'}`}>
            <h4 className="mb-4 font-mono text-xs font-bold tracking-widest text-slate-200 uppercase">{title}</h4>
            <ul className="space-y-3 text-xs">
                {links.map((link, index) => (
                    <li key={index}>
                        <a
                            href={link.url}
                            target={link.url.startsWith('https://') ? '_blank' : undefined}
                            rel={link.url.startsWith('https://') ? 'noopener noreferrer' : undefined}
                            className="flex items-start gap-1.5 [overflow-wrap:anywhere] text-slate-300 transition-colors hover:text-cyan-300"
                        >
                            <span>
                                {link.label}
                                {reference && link.url.startsWith('https://') && (
                                    <span className="mt-0.5 block font-mono text-[10.5px] text-slate-500">{link.url.slice(8).split('/')[0]}</span>
                                )}
                            </span>
                            {link.url.startsWith('https://') && <ExternalLink className="mt-0.5 size-3 shrink-0" />}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function Footer({ logoUrl, content }: { logoUrl?: string | null; content: PortalLayoutContent }) {
    const displayLogo = content.use_logo ? content.logo_url || logoUrl : null;
    return (
        <footer className="@container mt-16 border-t border-slate-800/80 bg-[#080d1f] px-4 py-12 [overflow-wrap:anywhere] text-slate-400 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 @min-[640px]:grid-cols-12 @min-[1000px]:gap-10">
                <div className="min-w-0 @min-[640px]:col-span-6 @min-[1000px]:col-span-4">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        {displayLogo ? (
                            <img src={displayLogo} alt={`${content.brand} ${content.badge}`} className="h-6 w-auto max-w-full object-contain" />
                        ) : (
                            <>
                                <span className="text-base font-bold text-white">{content.brand}</span>
                                <span className="rounded border border-slate-700 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
                                    {content.badge}
                                </span>
                            </>
                        )}
                    </div>
                    <p className="max-w-sm text-xs leading-relaxed whitespace-pre-line">{content.description}</p>
                    <p className="mt-6 text-[11px] text-slate-500">
                        &copy; {new Date().getFullYear()} {content.copyright}
                    </p>
                </div>
                <FooterLinks title={content.quick_title} links={content.quick_links} />
                <FooterLinks title={content.references_title} links={content.reference_links} reference />
                <div className="min-w-0 @min-[640px]:col-span-6 @min-[1000px]:col-span-3">
                    <h4 className="mb-4 font-mono text-xs font-bold tracking-widest text-slate-200 uppercase">{content.contact_title}</h4>
                    <div className="space-y-3 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                            <Mail className="size-3.5 shrink-0 text-cyan-400" />
                            <span>{content.email_label}:</span>
                            <a href={`mailto:${content.email}`} className="text-cyan-300 hover:underline">
                                {content.email}
                            </a>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Phone className="size-3.5 shrink-0 text-cyan-400" />
                            <span>{content.phone_label}:</span>
                            <span className="text-white">{content.phone}</span>
                        </div>
                        <div className="flex items-start gap-2 text-[11px] leading-relaxed">
                            <MapPin className="mt-0.5 size-3.5 shrink-0" />
                            <span>{content.address}</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
