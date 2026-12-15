import { GuideIcon } from '@/components/GuideIcon';
import { type InternshipSchedule as Schedule } from '@/types';
import { Home } from 'lucide-react';

export function InternshipSchedule({ schedule }: { schedule: Schedule }) {
    const todayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(
        new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jakarta', weekday: 'short' }).format(new Date()),
    );
    return (
        <section className="@container">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-white sm:text-base">
                <GuideIcon name={schedule.icon} />
                {schedule.schedule_title}
            </h3>
            <div className="grid grid-cols-1 gap-3 @min-[300px]:grid-cols-2 @min-[500px]:grid-cols-3 @min-[740px]:grid-cols-5">
                {schedule.days.map(({ day, dayIndex, time, isWfh }) => (
                    <div
                        key={dayIndex}
                        className={`min-w-0 rounded-xl border p-3.5 ${dayIndex === todayIndex ? 'border-amber-500/40 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.15)]' : 'border-slate-800 bg-slate-900/80'}`}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-mono text-[11px] font-bold tracking-wider text-slate-400 uppercase">{day}</p>
                            {dayIndex === todayIndex && (
                                <span className="rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[9px] font-bold text-slate-950 uppercase">
                                    {schedule.today_label}
                                </span>
                            )}
                        </div>
                        <p
                            className={`mt-1.5 flex items-start gap-1.5 text-sm font-bold ${dayIndex === todayIndex ? 'text-amber-300' : 'text-white'}`}
                        >
                            {isWfh && <Home className="mt-0.5 size-4 shrink-0" />}
                            <span className="[overflow-wrap:anywhere]">{time}</span>
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
