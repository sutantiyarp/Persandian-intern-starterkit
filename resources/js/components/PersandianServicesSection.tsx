import { serviceColorOptions, serviceIconOptions } from '@/lib/service-appearance';
import { type PersandianServicesContent } from '@/types';
import React from 'react';

export const PersandianServicesSection: React.FC<{ content: PersandianServicesContent }> = ({ content }) => {
    return (
        <section className="@container mx-auto max-w-7xl px-4 py-12 [overflow-wrap:anywhere] sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mx-auto mb-10 max-w-3xl text-center">
                <div className="mb-3 inline-block rounded-full border border-blue-500/30 bg-[#1e293b]/70 px-3 py-1 text-xs font-medium text-blue-300">
                    {content.badge}
                </div>
                <h2 className="mb-2.5 font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{content.title}</h2>
                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">{content.description}</p>
            </div>

            {/* Cards adapt to the available space and number of entries. */}
            <div
                className={`grid grid-cols-1 gap-4 @min-[980px]:gap-6 ${content.cards.length > 1 ? '@min-[600px]:grid-cols-2' : ''} ${content.cards.length > 2 ? '@min-[980px]:grid-cols-3' : ''}`}
            >
                {content.cards.map((card) => {
                    const Icon = serviceIconOptions.find((option) => option.value === card.iconName)?.icon ?? serviceIconOptions[0].icon;
                    const accent = serviceColorOptions.find((option) => option.value === card.accentColor) ?? serviceColorOptions[0];
                    return (
                        <div
                            key={card.id}
                            className={`group flex min-w-0 flex-col justify-between rounded-xl border border-slate-800 bg-[#0f172a]/90 p-5 backdrop-blur-md transition-all duration-300 hover:border-slate-700 hover:shadow-[0_0_24px_rgba(15,23,42,0.8)] sm:p-6 ${content.cards.length > 1 && content.cards.length % 2 === 1 ? '@min-[600px]:last:col-span-2 @min-[980px]:last:col-span-1' : ''}`}
                        >
                            <div>
                                <div className={`mb-4 flex size-10 items-center justify-center rounded-lg border ${accent.icon}`}>
                                    <Icon className="size-5" />
                                </div>

                                <h3 className={`${card.subtitle ? 'mb-1' : 'mb-4'} font-sans text-lg font-bold text-white`}>{card.category}</h3>
                                {card.subtitle && <p className="mb-4 text-xs font-medium text-slate-400">{card.subtitle}</p>}

                                <div className="space-y-3">
                                    {card.items.map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500 transition-colors group-hover:bg-cyan-400" />
                                            <div>
                                                {item.title && (
                                                    <strong className="mr-1 block font-semibold text-white sm:inline">{item.title}</strong>
                                                )}
                                                <span>{item.description}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Footer reference note */}
                            {card.footerRef && (
                                <div className="mt-8 border-t border-slate-800/80 pt-3.5">
                                    <span className={`font-mono text-[11px] font-medium ${accent.footer} cursor-default`}>{card.footerRef}</span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
