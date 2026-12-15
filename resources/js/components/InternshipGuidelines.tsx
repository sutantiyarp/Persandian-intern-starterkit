import { GuideIcon } from '@/components/GuideIcon';
import { type InternshipGuideItem, type InternshipGuideSection } from '@/types';

function GuideItemContent({ item }: { item: InternshipGuideItem }) {
    return (
        <>
            {item.title && <strong className="mb-1 block font-semibold text-white">{item.title}</strong>}
            <span className="whitespace-pre-line">{item.text}</span>
            {item.link_url && item.link_label && (
                <>
                    {' '}
                    <a
                        href={item.link_url}
                        download={item.link_url.startsWith('/documents/') || undefined}
                        target={item.link_url.startsWith('https://') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="font-medium text-cyan-400 underline underline-offset-4 hover:text-cyan-300 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                    >
                        {item.link_label}
                    </a>
                    .
                </>
            )}
        </>
    );
}

export function InternshipGuidelines({ sections }: { sections: InternshipGuideSection[] }) {
    return (
        <section className="space-y-6 text-sm leading-relaxed [overflow-wrap:anywhere] text-slate-300">
            {sections.map((section, index) => (
                <div key={section.id} className={`@container ${index === 0 ? '' : 'border-t border-slate-800 pt-5'}`}>
                    <h3 className={`mb-3 flex items-center gap-2 font-sans font-bold text-white ${index === 0 ? 'text-sm sm:text-base' : 'text-sm'}`}>
                        <GuideIcon name={section.icon} />
                        {section.title}
                    </h3>
                    {section.layout === 'boxes' ? (
                        <ul className="grid list-none grid-cols-1 gap-3 @min-[400px]:grid-cols-2 @min-[700px]:grid-cols-3">
                            {section.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="min-w-0 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                                    <GuideItemContent item={item} />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <ol className="list-decimal space-y-2 pl-5 marker:text-slate-500">
                            {section.items.map((item, itemIndex) => (
                                <li key={itemIndex}>
                                    <GuideItemContent item={item} />
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            ))}
        </section>
    );
}
