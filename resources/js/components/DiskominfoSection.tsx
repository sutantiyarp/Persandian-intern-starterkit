import React, { useEffect, useState } from 'react';
import { DISKOMINFO_TABS } from '../data/portalData';

const AUTO_SLIDE_INTERVAL = 3500;

export const DiskominfoSection: React.FC = () => {
    const [activeTabId, setActiveTabId] = useState<string>('pengertian');
    const [pauseState, setPauseState] = useState<{ delay: number; tick: number }>({ delay: AUTO_SLIDE_INTERVAL, tick: 0 });

    const pauseForTenSeconds = () => {
        setPauseState((prev) => ({ delay: 10000, tick: prev.tick + 1 }));
    };

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setActiveTabId((prevId) => {
                const currentIndex = DISKOMINFO_TABS.findIndex((t) => t.id === prevId);
                const nextIndex = (currentIndex + 1) % DISKOMINFO_TABS.length;
                return DISKOMINFO_TABS[nextIndex].id;
            });
            setPauseState((prev) => ({ delay: AUTO_SLIDE_INTERVAL, tick: prev.tick }));
        }, pauseState.delay);

        return () => window.clearTimeout(timer);
    }, [activeTabId, pauseState]);

    const activeTab = DISKOMINFO_TABS.find((t) => t.id === activeTabId) || DISKOMINFO_TABS[0];

    return (
        <section id="profil" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            {/* Header with Title and Segmented Tabs */}
            <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
                {/* Title */}
                <div className="relative inline-block">
                    <h2 className="font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">DISKOMINFO JATIM</h2>
                    <div className="mt-1.5 h-1 w-24 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                </div>

                {/* Tab Buttons */}
                <div className="grid w-full grid-cols-4 gap-1 rounded-lg border border-slate-800 bg-[#0f172a] p-1 md:w-auto">
                    {DISKOMINFO_TABS.map((tab) => {
                        const isActive = tab.id === activeTabId;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => {
                                    setActiveTabId(tab.id);
                                    pauseForTenSeconds();
                                }}
                                className={`min-h-11 min-w-0 cursor-pointer rounded-md px-1.5 py-2 text-[11px] font-semibold transition-all sm:px-4 sm:text-xs ${
                                    isActive
                                        ? 'bg-[#2563eb] text-white shadow-[0_0_14px_rgba(37,99,235,0.4)]'
                                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Content Card */}
            <div
                onClick={pauseForTenSeconds}
                className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#091124] shadow-2xl transition-all duration-300"
            >
                {/* Dynamic Background Image for active tab */}
                <div
                    className="pointer-events-none absolute inset-0 bg-cover bg-right bg-no-repeat transition-all duration-500 md:bg-right-bottom"
                    style={{
                        backgroundImage: `url(${activeTab.backgroundImage || `/images/diskominfo/${activeTab.id}.png`})`,
                    }}
                />

                {/* Gradient Overlay to ensure text readability on the left while letting right graphic glow */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091124] via-[#091124]/95 to-transparent md:via-[#091124]/80 lg:via-[#091124]/65" />

                {/* Subtle cyber grid matrix overlay */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-5" />

                {/* Stacked Grid so all 4 tabs share the exact same height and prevent vertical layout shift */}
                <div className="relative z-10 grid grid-cols-1 grid-rows-1">
                    {DISKOMINFO_TABS.map((tab) => {
                        const isActive = tab.id === activeTab.id;
                        return (
                            <div
                                key={tab.id}
                                aria-hidden={!isActive}
                                className={`col-start-1 row-start-1 grid min-h-[260px] grid-cols-1 items-center gap-8 p-6 transition-opacity duration-300 sm:p-9 lg:grid-cols-12 ${
                                    isActive ? 'z-10 opacity-100' : 'pointer-events-none invisible opacity-0'
                                }`}
                            >
                                {/* Left Column: Descriptive Content */}
                                <div className="flex flex-col justify-center lg:col-span-7">
                                    <span className="mb-3 font-mono text-[11px] font-bold tracking-widest text-cyan-400 uppercase">{tab.badge}</span>

                                    <p className="mb-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                                        {tab.description.includes(tab.title) ? (
                                            <>
                                                {tab.description.slice(0, tab.description.indexOf(tab.title))}
                                                <strong className="font-semibold text-white">{tab.title}</strong>
                                                {tab.description.slice(tab.description.indexOf(tab.title) + tab.title.length)}
                                            </>
                                        ) : (
                                            <>
                                                <strong className="font-semibold text-white">{tab.title}</strong> {tab.description}
                                            </>
                                        )}
                                    </p>

                                    <div className="mt-2 space-y-2 border-t border-slate-800/80 pt-4">
                                        {tab.highlights.map((item, idx) => (
                                            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 sm:text-sm">
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Column: Breathing room showcasing the background graphic title */}
                                <div className="pointer-events-none hidden h-full min-h-[190px] flex-col items-end justify-start p-2 lg:col-span-5 lg:flex">
                                    <div className="flex w-full justify-end">
                                        <span className="rounded border border-slate-700/60 bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-cyan-400/90 uppercase shadow-sm backdrop-blur-sm">
                                            {tab.label}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
