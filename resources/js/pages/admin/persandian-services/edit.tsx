import { PersandianServicesSection } from '@/components/PersandianServicesSection';
import InputError from '@/components/input-error';
import AppLayout from '@/layouts/app-layout';
import { serviceColorOptions as colorOptions, serviceIconOptions as iconOptions } from '@/lib/service-appearance';
import { type BreadcrumbItem, type PersandianCard, type PersandianServicesContent } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Loader2, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Tugas, Fungsi & Layanan', href: '/admin/persandian-services' },
];
const inputClass =
    'min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none';

function EditorField({
    path,
    label,
    value,
    onChange,
    errors,
    maxLength,
    required = false,
    multiline = false,
}: {
    path: string;
    label: string;
    value?: string | null;
    onChange: (value: string) => void;
    errors: Record<string, string | undefined>;
    maxLength: number;
    required?: boolean;
    multiline?: boolean;
}) {
    const id = path.replaceAll('.', '-');
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-medium text-slate-200">
                {label}
            </label>
            {multiline ? (
                <textarea
                    id={id}
                    value={value ?? ''}
                    onChange={(event) => onChange(event.target.value)}
                    rows={3}
                    maxLength={maxLength}
                    required={required}
                    className={`${inputClass} resize-y leading-relaxed`}
                />
            ) : (
                <input
                    id={id}
                    value={value ?? ''}
                    onChange={(event) => onChange(event.target.value)}
                    maxLength={maxLength}
                    required={required}
                    className={inputClass}
                />
            )}
            <InputError message={errors[path]} />
        </div>
    );
}

export default function PersandianServicesEdit({ content }: { content: PersandianServicesContent }) {
    const { data, setData, put, processing, errors, reset, clearErrors, setDefaults } = useForm({ content });
    const fieldErrors = errors as Record<string, string | undefined>;
    const [notice, setNotice] = useState('');
    const noticeTimer = useRef<number | null>(null);
    const clearNotice = () => {
        if (noticeTimer.current !== null) {
            window.clearTimeout(noticeTimer.current);
            noticeTimer.current = null;
        }
        setNotice('');
    };
    useEffect(
        () => () => {
            if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
        },
        [],
    );
    const update = (changes: Partial<PersandianServicesContent>) => {
        clearNotice();
        setData('content', { ...data.content, ...changes });
    };
    const updateCard = (index: number, changes: Partial<PersandianCard>) =>
        update({ cards: data.content.cards.map((card, i) => (i === index ? { ...card, ...changes } : card)) });
    const addCard = () =>
        update({
            cards: [
                ...data.content.cards,
                {
                    id: crypto.randomUUID(),
                    category: '',
                    subtitle: '',
                    iconName: 'Shield',
                    accentColor: 'cyan',
                    items: [{ description: '' }],
                    footerRef: '',
                },
            ],
        });
    const restoreSaved = () => {
        clearNotice();
        reset();
        clearErrors();
        setNotice('Perubahan dikembalikan ke versi terakhir yang tersimpan.');
        noticeTimer.current = window.setTimeout(() => {
            setNotice('');
            noticeTimer.current = null;
        }, 4000);
    };
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        put(route('admin.persandian-services.update'), {
            preserveScroll: true,
            onSuccess: () => {
                clearNotice();
                setDefaults();
                setNotice('Tugas, fungsi, dan layanan berhasil disimpan dan tampil di portal pengguna.');
            },
        });
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Tugas, Fungsi & Layanan" />
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-400 uppercase">Konten Portal</p>
                        <h1 className="text-2xl font-extrabold text-white">Tugas, Fungsi & Layanan</h1>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                            Edit judul section, tambahkan box, atau ubah dan hapus box yang sudah ada.
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                        <button
                            type="button"
                            disabled={processing}
                            onClick={restoreSaved}
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 text-sm text-slate-200 hover:bg-slate-800 disabled:opacity-50"
                        >
                            <RotateCcw className="size-4" />
                            Kembalikan Semula
                        </button>
                        <button
                            type="submit"
                            form="persandian-services-form"
                            disabled={processing}
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
                        >
                            {processing ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}Simpan Perubahan
                        </button>
                    </div>
                </div>
                {notice && (
                    <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3 py-3 text-sm text-emerald-300">
                        {notice}
                    </p>
                )}
                {Object.keys(errors).length > 0 && (
                    <p role="alert" className="rounded-xl border border-red-500/30 p-3 text-sm text-red-300">
                        Periksa kolom yang ditandai sebelum menyimpan.
                    </p>
                )}
                <div className="grid items-start gap-6 xl:grid-cols-2">
                    <form id="persandian-services-form" onSubmit={submit} className="min-w-0">
                        <fieldset disabled={processing} className="space-y-6 disabled:opacity-60">
                            <section className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
                                <h2 className="font-bold text-white">Judul & Deskripsi Section</h2>
                                {(
                                    [
                                        ['badge', 'Label di Atas Judul', 100],
                                        ['title', 'Judul Section', 255],
                                        ['description', 'Deskripsi Section', 2000],
                                    ] as const
                                ).map(([key, label, max]) => (
                                    <EditorField
                                        key={key}
                                        path={`content.${key}`}
                                        label={label}
                                        value={data.content[key]}
                                        onChange={(value) => update({ [key]: value })}
                                        errors={fieldErrors}
                                        maxLength={max}
                                        required
                                        multiline={key === 'description'}
                                    />
                                ))}
                            </section>
                            <div className="flex items-center justify-between gap-3">
                                <h2 className="font-bold text-white">
                                    Daftar Box <span className="text-sm font-normal text-slate-400">({data.content.cards.length}/12)</span>
                                </h2>
                                <button
                                    type="button"
                                    onClick={addCard}
                                    disabled={data.content.cards.length >= 12}
                                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-500/40 px-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10 disabled:opacity-40"
                                >
                                    <Plus className="size-4" />
                                    Tambah Box
                                </button>
                            </div>
                            <InputError message={fieldErrors['content.cards']} />
                            <p className="text-xs leading-relaxed text-slate-400">
                                Penambahan, perubahan, dan penghapusan box diterapkan setelah klik Simpan Perubahan.
                            </p>
                            {data.content.cards.length === 0 && (
                                <div className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-sm text-slate-400">
                                    Belum ada box. Klik Tambah Box untuk menambahkan.
                                </div>
                            )}
                            {data.content.cards.map((card, cardIndex) => {
                                const path = `content.cards.${cardIndex}`;
                                return (
                                    <section
                                        key={card.id}
                                        className="min-w-0 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <h3 className="font-bold text-white">Box {cardIndex + 1}</h3>
                                            <button
                                                type="button"
                                                onClick={() => update({ cards: data.content.cards.filter((_, index) => index !== cardIndex) })}
                                                aria-label={`Hapus box ${cardIndex + 1}`}
                                                className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-red-300 hover:bg-red-500/10"
                                            >
                                                <Trash2 className="size-4" />
                                                Hapus Box
                                            </button>
                                        </div>
                                        <InputError message={fieldErrors[path]} />
                                        <EditorField
                                            path={`${path}.category`}
                                            label="Judul Box"
                                            value={card.category}
                                            onChange={(value) => updateCard(cardIndex, { category: value })}
                                            errors={fieldErrors}
                                            maxLength={255}
                                            required
                                        />
                                        <EditorField
                                            path={`${path}.subtitle`}
                                            label="Subjudul (Opsional)"
                                            value={card.subtitle}
                                            onChange={(value) => updateCard(cardIndex, { subtitle: value })}
                                            errors={fieldErrors}
                                            maxLength={500}
                                        />
                                        <fieldset>
                                            <legend className="mb-2 text-sm font-medium text-slate-200">Ikon Box</legend>
                                            <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4">
                                                {iconOptions.map(({ value, label, icon: Icon }) => (
                                                    <button
                                                        key={value}
                                                        type="button"
                                                        aria-pressed={card.iconName === value}
                                                        onClick={() => updateCard(cardIndex, { iconName: value })}
                                                        className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border px-2 text-xs ${card.iconName === value ? 'border-cyan-400 bg-cyan-400/10 text-cyan-200' : 'border-slate-700 text-slate-400 hover:border-cyan-500'}`}
                                                    >
                                                        <Icon className="size-5" />
                                                        {label}
                                                    </button>
                                                ))}
                                            </div>
                                            <InputError message={fieldErrors[`${path}.iconName`]} />
                                        </fieldset>
                                        <fieldset>
                                            <legend className="mb-2 text-sm font-medium text-slate-200">Warna Aksen</legend>
                                            <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4">
                                                {colorOptions.map(({ value, label, dot }) => (
                                                    <button
                                                        key={value}
                                                        type="button"
                                                        aria-pressed={card.accentColor === value}
                                                        onClick={() => updateCard(cardIndex, { accentColor: value })}
                                                        className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border text-xs ${card.accentColor === value ? 'border-cyan-400 text-white' : 'border-slate-700 text-slate-400 hover:border-cyan-500'}`}
                                                    >
                                                        <span className={`size-3 shrink-0 rounded-full ${dot}`} />
                                                        {label}
                                                    </button>
                                                ))}
                                            </div>
                                            <InputError message={fieldErrors[`${path}.accentColor`]} />
                                        </fieldset>
                                        <div className="space-y-3">
                                            <h4 className="text-sm font-semibold text-white">Isi Box</h4>
                                            <InputError message={fieldErrors[`${path}.items`]} />
                                            {card.items.map((item, itemIndex) => {
                                                const itemPath = `${path}.items.${itemIndex}`;
                                                const updateItem = (changes: Partial<PersandianCard['items'][number]>) =>
                                                    updateCard(cardIndex, {
                                                        items: card.items.map((entry, i) => (i === itemIndex ? { ...entry, ...changes } : entry)),
                                                    });
                                                return (
                                                    <div key={itemIndex} className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/40 p-3">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-xs font-semibold text-slate-400">Butir {itemIndex + 1}</span>
                                                            <button
                                                                type="button"
                                                                aria-label={`Hapus butir ${itemIndex + 1} box ${cardIndex + 1}`}
                                                                disabled={card.items.length <= 1}
                                                                onClick={() =>
                                                                    updateCard(cardIndex, { items: card.items.filter((_, i) => i !== itemIndex) })
                                                                }
                                                                className="flex size-9 items-center justify-center rounded-lg text-red-300 hover:bg-red-500/10 disabled:opacity-30"
                                                            >
                                                                <Trash2 className="size-4" />
                                                            </button>
                                                        </div>
                                                        <EditorField
                                                            path={`${itemPath}.title`}
                                                            label="Teks Tebal / Judul Butir (Opsional)"
                                                            value={item.title}
                                                            onChange={(value) => updateItem({ title: value })}
                                                            errors={fieldErrors}
                                                            maxLength={255}
                                                        />
                                                        <EditorField
                                                            path={`${itemPath}.description`}
                                                            label="Deskripsi Butir"
                                                            value={item.description}
                                                            onChange={(value) => updateItem({ description: value })}
                                                            errors={fieldErrors}
                                                            maxLength={2000}
                                                            required
                                                            multiline
                                                        />
                                                    </div>
                                                );
                                            })}
                                            <button
                                                type="button"
                                                disabled={card.items.length >= 30}
                                                onClick={() => updateCard(cardIndex, { items: [...card.items, { description: '' }] })}
                                                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-500/40 px-3 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10 disabled:opacity-40"
                                            >
                                                <Plus className="size-4" />
                                                Tambah Butir
                                            </button>
                                        </div>
                                        <EditorField
                                            path={`${path}.footerRef`}
                                            label="Catatan Sumber / Dasar Hukum (Opsional)"
                                            value={card.footerRef}
                                            onChange={(value) => updateCard(cardIndex, { footerRef: value })}
                                            errors={fieldErrors}
                                            maxLength={500}
                                        />
                                    </section>
                                );
                            })}
                        </fieldset>
                    </form>
                    <aside className="min-w-0 space-y-3 xl:sticky xl:top-6">
                        <h2 className="font-semibold text-white">Pratinjau Halaman Pengguna</h2>
                        <p className="text-xs leading-relaxed text-slate-400">Pratinjau mengikuti lebar area ini dan berubah saat Anda mengedit.</p>
                        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0a122a]">
                            <PersandianServicesSection content={data.content} />
                        </div>
                    </aside>
                </div>
            </div>
        </AppLayout>
    );
}
