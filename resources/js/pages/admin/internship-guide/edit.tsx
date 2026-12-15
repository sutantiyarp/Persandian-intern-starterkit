import { GuideIcon } from '@/components/GuideIcon';
import { InternshipGuidelines } from '@/components/InternshipGuidelines';
import { InternshipSchedule } from '@/components/InternshipSchedule';
import { InternshipScheduleEditor } from '@/components/InternshipScheduleEditor';
import InputError from '@/components/input-error';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type InternshipGuideItem, type InternshipGuideSection, type InternshipSchedule as Schedule } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { AlignLeft, LayoutGrid, Loader2, Plus, RotateCcw, Save, Trash2, X } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';

interface GuideProps {
    sections: InternshipGuideSection[];
    schedule: Schedule;
    iconOptions: { value: string; label: string }[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Panduan Magang', href: '/admin/internship-guide' },
];
const inputClass =
    'min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none';

export default function InternshipGuideEdit({ sections, schedule, iconOptions }: GuideProps) {
    const [showSectionTypes, setShowSectionTypes] = useState(false);
    const sectionSequence = useRef(0);
    const [notice, setNotice] = useState('');
    const noticeTimer = useRef<number | null>(null);
    const clearNoticeTimer = () => {
        if (noticeTimer.current !== null) {
            window.clearTimeout(noticeTimer.current);
            noticeTimer.current = null;
        }
    };
    useEffect(
        () => () => {
            if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
        },
        [],
    );
    const { data, setData, put, processing, errors, reset, clearErrors, setDefaults } = useForm({ sections, schedule });
    const fieldErrors = errors as Record<string, string | undefined>;
    const addSection = (layout: 'text' | 'boxes') => {
        clearNoticeTimer();
        setNotice('');
        setData('sections', [
            ...data.sections,
            {
                id: `section-${Date.now()}-${sectionSequence.current++}`,
                title: '',
                icon: 'none',
                layout,
                items: [{ text: '' }],
            },
        ]);
        setShowSectionTypes(false);
    };
    const updateSection = (index: number, changes: Partial<InternshipGuideSection>) => {
        clearNoticeTimer();
        setNotice('');
        setData(
            'sections',
            data.sections.map((section, sectionIndex) => (sectionIndex === index ? { ...section, ...changes } : section)),
        );
    };
    const updateItem = (sectionIndex: number, itemIndex: number, changes: Partial<InternshipGuideItem>) =>
        updateSection(sectionIndex, {
            items: data.sections[sectionIndex].items.map((item, index) => (index === itemIndex ? { ...item, ...changes } : item)),
        });
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        put(route('admin.internship-guide.update'), {
            preserveScroll: true,
            onSuccess: () => {
                clearNoticeTimer();
                setDefaults();
                setNotice('Panduan magang berhasil disimpan dan tampil di portal pengguna.');
            },
        });
    };
    const restoreSaved = () => {
        clearNoticeTimer();
        reset();
        clearErrors();
        setShowSectionTypes(false);
        setNotice('Perubahan dikembalikan ke versi terakhir yang tersimpan.');
        noticeTimer.current = window.setTimeout(() => {
            setNotice('');
            noticeTimer.current = null;
        }, 4000);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Panduan Magang" />
            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-400 uppercase">Panduan Pengguna</div>
                        <h1 className="text-2xl font-extrabold text-white">Panduan Magang</h1>
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">
                            Edit judul pop-up dan jadwal, lalu kelola bagian panduan dengan bentuk tulisan atau box-box.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                        <button
                            type="button"
                            onClick={restoreSaved}
                            disabled={processing}
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400 hover:bg-cyan-400/5 hover:text-cyan-200 disabled:opacity-50"
                        >
                            <RotateCcw className="size-4" />
                            Kembalikan Semula
                        </button>
                        <button
                            type="submit"
                            form="internship-guide-form"
                            disabled={processing}
                            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
                        >
                            {processing ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}Simpan Perubahan
                        </button>
                    </div>
                </div>
                {notice && (
                    <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-sm text-emerald-300">
                        {notice}
                    </p>
                )}
                <InputError message={errors.sections} />
                <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                    <form id="internship-guide-form" onSubmit={submit} className="min-w-0 space-y-6">
                        <fieldset disabled={processing} className="space-y-6 disabled:opacity-70">
                            <section className="min-w-0 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
                                <h2 className="text-base font-bold text-white">Teks Judul & Judul Pop-up</h2>
                                {(
                                    [
                                        ['eyebrow', 'Teks di Atas Judul'],
                                        ['title', 'Judul Pop-up'],
                                    ] as const
                                ).map(([key, label]) => (
                                    <div key={key} className="space-y-2">
                                        <label htmlFor={`schedule-${key}`} className="text-sm font-medium text-slate-200">
                                            {label}
                                        </label>
                                        <input
                                            id={`schedule-${key}`}
                                            value={data.schedule[key]}
                                            onChange={(event) => {
                                                clearNoticeTimer();
                                                setNotice('');
                                                setData('schedule', { ...data.schedule, [key]: event.target.value });
                                            }}
                                            required
                                            maxLength={key === 'eyebrow' ? 100 : 255}
                                            className={inputClass}
                                        />
                                        <InputError message={fieldErrors[`schedule.${key}`]} />
                                    </div>
                                ))}
                            </section>
                            <InternshipScheduleEditor
                                value={data.schedule}
                                icons={iconOptions}
                                errors={fieldErrors}
                                onChange={(value) => {
                                    clearNoticeTimer();
                                    setNotice('');
                                    setData('schedule', value);
                                }}
                            />
                            {data.sections.map((section, sectionIndex) => (
                                <section
                                    key={section.id}
                                    className="min-w-0 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <h2 className="flex items-center gap-2 text-base font-bold text-white">
                                            <GuideIcon name={section.icon} />
                                            Bagian {sectionIndex + 2}
                                        </h2>
                                        <button
                                            type="button"
                                            aria-label={`Hapus bagian ${sectionIndex + 2}`}
                                            onClick={() => {
                                                clearNoticeTimer();
                                                setNotice('');
                                                clearErrors();
                                                setData(
                                                    'sections',
                                                    data.sections.filter((_, index) => index !== sectionIndex),
                                                );
                                            }}
                                            className="inline-flex min-h-10 items-center gap-2 rounded-lg px-2 text-xs font-semibold text-red-300 hover:bg-red-500/10"
                                        >
                                            <Trash2 className="size-4" />
                                            Hapus Bagian
                                        </button>
                                    </div>
                                    <fieldset className="space-y-2">
                                        <legend className="mb-2 text-sm font-medium text-slate-200">Bentuk Isi Bagian</legend>
                                        <div className="grid grid-cols-2 gap-2">
                                            {(
                                                [
                                                    { value: 'text', label: 'Tulisan Saja', icon: AlignLeft },
                                                    { value: 'boxes', label: 'Box-box', icon: LayoutGrid },
                                                ] as const
                                            ).map(({ value, label, icon: Icon }) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    aria-pressed={(section.layout ?? 'text') === value}
                                                    onClick={() => updateSection(sectionIndex, { layout: value })}
                                                    className={`flex min-h-16 items-center justify-center gap-2 rounded-xl border p-2 text-sm ${(section.layout ?? 'text') === value ? 'border-cyan-400 bg-cyan-400/10 text-cyan-200' : 'border-slate-700 text-slate-400 hover:border-cyan-500'}`}
                                                >
                                                    <Icon className="size-4 shrink-0" />
                                                    {label}
                                                </button>
                                            ))}
                                        </div>
                                        <InputError message={fieldErrors[`sections.${sectionIndex}.layout`]} />
                                    </fieldset>
                                    <div className="space-y-2">
                                        <label htmlFor={`guide-title-${section.id}`} className="text-sm font-medium text-slate-200">
                                            Judul Bagian
                                        </label>
                                        <input
                                            id={`guide-title-${section.id}`}
                                            value={section.title}
                                            onChange={(event) => updateSection(sectionIndex, { title: event.target.value })}
                                            required
                                            maxLength={255}
                                            className={inputClass}
                                        />
                                        <InputError message={fieldErrors[`sections.${sectionIndex}.title`]} />
                                    </div>
                                    <fieldset className="space-y-2">
                                        <legend className="mb-2 text-sm font-medium text-slate-200">Pilih Ikon</legend>
                                        <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4">
                                            {iconOptions.map((option) => (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    aria-label={option.label}
                                                    aria-pressed={section.icon === option.value}
                                                    onClick={() => updateSection(sectionIndex, { icon: option.value })}
                                                    className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border p-2 text-center text-[11px] transition-colors ${section.icon === option.value ? 'border-cyan-400 bg-cyan-400/10 text-cyan-200' : 'border-slate-700 text-slate-400 hover:border-cyan-500/60 hover:bg-cyan-400/5 hover:text-cyan-200'}`}
                                                >
                                                    {option.value === 'none' ? (
                                                        <X aria-hidden="true" className="size-5" />
                                                    ) : (
                                                        <GuideIcon name={option.value} className="size-5 shrink-0" />
                                                    )}
                                                    {option.label}
                                                </button>
                                            ))}
                                        </div>
                                        <InputError message={fieldErrors[`sections.${sectionIndex}.icon`]} />
                                    </fieldset>
                                    <div className="space-y-3">
                                        <h3 className="text-sm font-semibold text-slate-200">
                                            {section.layout === 'boxes' ? 'Isi Box-box' : 'Isi Tulisan'}
                                        </h3>
                                        <InputError message={fieldErrors[`sections.${sectionIndex}.items`]} />
                                        {section.items.map((item, itemIndex) => (
                                            <div key={itemIndex} className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/40 p-3">
                                                <div className="flex items-center justify-between gap-3">
                                                    <label
                                                        htmlFor={`guide-item-${section.id}-${itemIndex}`}
                                                        className="text-xs font-semibold text-slate-400"
                                                    >
                                                        Butir {itemIndex + 1}
                                                    </label>
                                                    <button
                                                        type="button"
                                                        aria-label={`Hapus butir ${itemIndex + 1} bagian ${sectionIndex + 2}`}
                                                        disabled={section.items.length <= 1}
                                                        onClick={() =>
                                                            updateSection(sectionIndex, {
                                                                items: section.items.filter((_, index) => index !== itemIndex),
                                                            })
                                                        }
                                                        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-red-300 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </button>
                                                </div>
                                                <div className="space-y-1.5">
                                                    <label htmlFor={`guide-item-title-${section.id}-${itemIndex}`} className="text-xs text-slate-300">
                                                        {section.layout === 'boxes' ? 'Judul Box (Opsional)' : 'Judul Butir (Opsional)'}
                                                    </label>
                                                    <input
                                                        id={`guide-item-title-${section.id}-${itemIndex}`}
                                                        value={item.title ?? ''}
                                                        onChange={(event) => updateItem(sectionIndex, itemIndex, { title: event.target.value })}
                                                        maxLength={255}
                                                        className={inputClass}
                                                    />
                                                    <InputError message={fieldErrors[`sections.${sectionIndex}.items.${itemIndex}.title`]} />
                                                </div>
                                                <textarea
                                                    id={`guide-item-${section.id}-${itemIndex}`}
                                                    value={item.text}
                                                    onChange={(event) => updateItem(sectionIndex, itemIndex, { text: event.target.value })}
                                                    required
                                                    maxLength={2000}
                                                    rows={3}
                                                    className={`${inputClass} resize-y leading-relaxed`}
                                                />
                                                <InputError message={fieldErrors[`sections.${sectionIndex}.items.${itemIndex}.text`]} />
                                                <details className="text-xs text-slate-400">
                                                    <summary className="cursor-pointer py-1 font-medium text-cyan-300">
                                                        {item.link_url ? 'Edit tautan unduhan' : 'Tambahkan tautan (opsional)'}
                                                    </summary>
                                                    <div className="mt-3 space-y-3">
                                                        <div className="space-y-1.5">
                                                            <label htmlFor={`guide-link-label-${section.id}-${itemIndex}`}>Teks Tautan</label>
                                                            <input
                                                                id={`guide-link-label-${section.id}-${itemIndex}`}
                                                                value={item.link_label ?? ''}
                                                                onChange={(event) =>
                                                                    updateItem(sectionIndex, itemIndex, { link_label: event.target.value })
                                                                }
                                                                maxLength={100}
                                                                placeholder="Contoh: Unduh file acuan"
                                                                className={inputClass}
                                                            />
                                                            <InputError
                                                                message={fieldErrors[`sections.${sectionIndex}.items.${itemIndex}.link_label`]}
                                                            />
                                                        </div>
                                                        <div className="space-y-1.5">
                                                            <label htmlFor={`guide-link-url-${section.id}-${itemIndex}`}>URL atau Path Dokumen</label>
                                                            <input
                                                                id={`guide-link-url-${section.id}-${itemIndex}`}
                                                                value={item.link_url ?? ''}
                                                                onChange={(event) =>
                                                                    updateItem(sectionIndex, itemIndex, { link_url: event.target.value })
                                                                }
                                                                maxLength={2048}
                                                                placeholder="https://... atau /documents/file-acuan.docx"
                                                                className={inputClass}
                                                            />
                                                            <InputError
                                                                message={fieldErrors[`sections.${sectionIndex}.items.${itemIndex}.link_url`]}
                                                            />
                                                        </div>
                                                        <p>Kosongkan kedua kolom untuk menghapus tautan.</p>
                                                    </div>
                                                </details>
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            disabled={section.items.length >= 30}
                                            onClick={() => updateSection(sectionIndex, { items: [...section.items, { text: '' }] })}
                                            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-500/40 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10 disabled:opacity-40"
                                        >
                                            <Plus className="size-4" />
                                            {section.layout === 'boxes' ? 'Tambah Box' : 'Tambah Butir'}
                                        </button>
                                    </div>
                                </section>
                            ))}
                            <section className="space-y-4 rounded-2xl border border-dashed border-slate-700 p-4 sm:p-6">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <h2 className="font-semibold text-white">
                                        Bagian Tambahan <span className="text-xs font-normal text-slate-400">({data.sections.length}/12)</span>
                                    </h2>
                                    <button
                                        type="button"
                                        disabled={data.sections.length >= 12}
                                        aria-expanded={showSectionTypes}
                                        aria-controls="guide-section-types"
                                        onClick={() => setShowSectionTypes((open) => !open)}
                                        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-500/40 px-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10 disabled:opacity-40"
                                    >
                                        <Plus className="size-4" />
                                        Tambah Bagian
                                    </button>
                                </div>
                                <p className="text-xs leading-relaxed text-slate-400">
                                    Pilih bentuk isi untuk bagian baru. Bentuknya dapat diganti saat mengedit, dan diterapkan setelah Simpan
                                    Perubahan.
                                </p>
                                {showSectionTypes && (
                                    <div id="guide-section-types" className="grid gap-3 sm:grid-cols-2">
                                        <button
                                            type="button"
                                            onClick={() => addSection('boxes')}
                                            className="space-y-2 rounded-xl border border-slate-700 p-4 text-left hover:border-cyan-400 hover:bg-cyan-400/5"
                                        >
                                            <span className="flex items-center gap-2 font-semibold text-cyan-200">
                                                <LayoutGrid className="size-4" />
                                                Box-box
                                            </span>
                                            <span className="block text-xs leading-relaxed text-slate-400">
                                                Kartu terpisah untuk setiap isi, dengan judul opsional.
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => addSection('text')}
                                            className="space-y-2 rounded-xl border border-slate-700 p-4 text-left hover:border-cyan-400 hover:bg-cyan-400/5"
                                        >
                                            <span className="flex items-center gap-2 font-semibold text-cyan-200">
                                                <AlignLeft className="size-4" />
                                                Tulisan Saja
                                            </span>
                                            <span className="block text-xs leading-relaxed text-slate-400">
                                                Daftar tulisan tanpa box, seperti ketentuan dan panduan dokumen.
                                            </span>
                                        </button>
                                    </div>
                                )}
                            </section>
                        </fieldset>
                    </form>
                    <aside aria-label="Pratinjau panduan" className="min-w-0 space-y-3 xl:sticky xl:top-6">
                        <h2 className="font-semibold text-white">Pratinjau Panduan Pengguna</h2>
                        <p className="text-xs leading-relaxed text-slate-400">
                            Perubahan tampil di pratinjau saat Anda mengetik. Klik Simpan Perubahan untuk menerapkannya di portal.
                        </p>
                        <div className="rounded-2xl border border-slate-800 bg-[#05080f] p-4 sm:p-6">
                            <div className="mb-6 border-b border-slate-800 pb-4">
                                <p className="mb-1 font-mono text-[11px] tracking-widest text-cyan-400 uppercase">{data.schedule.eyebrow}</p>
                                <h2 className="text-xl font-bold text-white">{data.schedule.title}</h2>
                            </div>
                            <div className="mb-8">
                                <InternshipSchedule schedule={data.schedule} />
                            </div>
                            <InternshipGuidelines sections={data.sections} />
                        </div>
                    </aside>
                </div>
            </div>
        </AppLayout>
    );
}
