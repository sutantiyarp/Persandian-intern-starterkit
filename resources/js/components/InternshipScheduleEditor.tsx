import { GuideIcon } from '@/components/GuideIcon';
import InputError from '@/components/input-error';
import { type InternshipSchedule } from '@/types';
import { Plus, Trash2, X } from 'lucide-react';

const inputClass =
    'min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none';
const week = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export function InternshipScheduleEditor({
    value,
    onChange,
    icons,
    errors,
}: {
    value: InternshipSchedule;
    onChange: (value: InternshipSchedule) => void;
    icons: { value: string; label: string }[];
    errors: Record<string, string | undefined>;
}) {
    return (
        <section className="min-w-0 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
            <h2 className="flex items-center gap-2 font-bold text-white">
                <GuideIcon name={value.icon} /> Bagian 1 — Jadwal Masuk
            </h2>
            {(
                [
                    ['schedule_title', 'Judul Jadwal'],
                    ['today_label', 'Teks Penanda Hari Ini'],
                ] as const
            ).map(([key, label]) => (
                <div key={key} className="space-y-2">
                    <label htmlFor={`schedule-${key}`} className="text-sm font-medium text-slate-200">
                        {label}
                    </label>
                    <input
                        id={`schedule-${key}`}
                        value={value[key]}
                        onChange={(event) => onChange({ ...value, [key]: event.target.value })}
                        required
                        maxLength={key === 'today_label' ? 30 : 255}
                        className={inputClass}
                    />
                    <InputError message={errors[`schedule.${key}`]} />
                </div>
            ))}
            <fieldset>
                <legend className="mb-2 text-sm font-medium text-slate-200">Ikon Jadwal</legend>
                <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4">
                    {icons.map((icon) => (
                        <button
                            type="button"
                            key={icon.value}
                            aria-pressed={value.icon === icon.value}
                            onClick={() => onChange({ ...value, icon: icon.value })}
                            className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border p-2 text-center text-[11px] ${value.icon === icon.value ? 'border-cyan-400 bg-cyan-400/10 text-cyan-200' : 'border-slate-700 text-slate-400 hover:border-cyan-500'}`}
                        >
                            {icon.value === 'none' ? <X className="size-5" /> : <GuideIcon name={icon.value} className="size-5" />}
                            {icon.label}
                        </button>
                    ))}
                </div>
                <InputError message={errors['schedule.icon']} />
            </fieldset>
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-white">Hari & Jam Masuk</h3>
                <InputError message={errors['schedule.days']} />
                {value.days.map((day, index) => (
                    <div key={index} className="space-y-3 rounded-xl border border-slate-800 p-3">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-400">Jadwal {index + 1}</span>
                            <button
                                type="button"
                                aria-label={`Hapus jadwal ${index + 1}`}
                                disabled={value.days.length <= 1}
                                onClick={() => onChange({ ...value, days: value.days.filter((_, i) => i !== index) })}
                                className="flex size-9 items-center justify-center rounded-lg text-red-300 hover:bg-red-500/10 disabled:opacity-30"
                            >
                                <Trash2 className="size-4" />
                            </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="space-y-1">
                                <label htmlFor={`schedule-day-${index}`} className="text-xs text-slate-300">
                                    Hari Kalender
                                </label>
                                <select
                                    id={`schedule-day-${index}`}
                                    value={day.dayIndex}
                                    onChange={(event) =>
                                        onChange({
                                            ...value,
                                            days: value.days.map((item, i) =>
                                                i === index ? { ...item, dayIndex: Number(event.target.value) } : item,
                                            ),
                                        })
                                    }
                                    className={inputClass}
                                >
                                    {week.map((label, dayIndex) => (
                                        <option
                                            key={label}
                                            value={dayIndex}
                                            disabled={value.days.some((item, i) => i !== index && item.dayIndex === dayIndex)}
                                        >
                                            {label}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors[`schedule.days.${index}.dayIndex`]} />
                            </div>
                            <div className="space-y-1">
                                <label htmlFor={`schedule-name-${index}`} className="text-xs text-slate-300">
                                    Nama Hari yang Ditampilkan
                                </label>
                                <input
                                    id={`schedule-name-${index}`}
                                    value={day.day}
                                    maxLength={40}
                                    required
                                    onChange={(event) =>
                                        onChange({
                                            ...value,
                                            days: value.days.map((item, i) => (i === index ? { ...item, day: event.target.value } : item)),
                                        })
                                    }
                                    className={inputClass}
                                />
                                <InputError message={errors[`schedule.days.${index}.day`]} />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label htmlFor={`schedule-time-${index}`} className="text-xs text-slate-300">
                                Jam atau Keterangan
                            </label>
                            <input
                                id={`schedule-time-${index}`}
                                value={day.time}
                                maxLength={100}
                                required
                                onChange={(event) =>
                                    onChange({
                                        ...value,
                                        days: value.days.map((item, i) => (i === index ? { ...item, time: event.target.value } : item)),
                                    })
                                }
                                className={inputClass}
                            />
                            <InputError message={errors[`schedule.days.${index}.time`]} />
                        </div>
                        <label className="flex min-h-9 items-center gap-2 text-sm text-slate-300">
                            <input
                                type="checkbox"
                                checked={day.isWfh}
                                onChange={(event) =>
                                    onChange({
                                        ...value,
                                        days: value.days.map((item, i) => (i === index ? { ...item, isWfh: event.target.checked } : item)),
                                    })
                                }
                                className="size-4 accent-cyan-400"
                            />
                            Tampilkan ikon WFH
                        </label>
                    </div>
                ))}
                <button
                    type="button"
                    disabled={value.days.length >= 7}
                    onClick={() => {
                        const dayIndex = week.findIndex((_, i) => !value.days.some((day) => day.dayIndex === i));
                        if (dayIndex >= 0) onChange({ ...value, days: [...value.days, { day: week[dayIndex], dayIndex, time: '', isWfh: false }] });
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-500/40 px-3 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10 disabled:opacity-40"
                >
                    <Plus className="size-4" />
                    Tambah Hari
                </button>
            </div>
        </section>
    );
}
