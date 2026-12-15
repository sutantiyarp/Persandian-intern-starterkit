import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import InputError from '@/components/input-error';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type PortalLayoutContent, type PortalLink } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Loader2, Plus, RotateCcw, Save, Trash2, Upload } from 'lucide-react';
import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Header & Footer', href: '/admin/portal-layout' },
];
const inputClass =
    'min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none';
type TextField = Exclude<keyof PortalLayoutContent, 'header_links' | 'quick_links' | 'reference_links' | 'use_logo' | 'logo_url'>;
type LinkField = 'header_links' | 'quick_links' | 'reference_links';

export default function PortalLayoutEdit({ content, logoUrl }: { content: PortalLayoutContent; logoUrl?: string | null }) {
    const { data, setData, post, transform, processing, progress, errors, reset, clearErrors, setError, setDefaults } = useForm({
        content,
        logo_file: null as File | null,
    });
    const logoInput = useRef<HTMLInputElement>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    useEffect(() => {
        if (!data.logo_file) {
            setLogoPreview(null);
            return;
        }
        const url = URL.createObjectURL(data.logo_file);
        setLogoPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [data.logo_file]);
    const previewContent = logoPreview ? { ...data.content, logo_url: logoPreview } : data.content;
    const [notice, setNotice] = useState('');
    const timer = useRef<number | null>(null);
    const clearNotice = () => {
        if (timer.current !== null) {
            window.clearTimeout(timer.current);
            timer.current = null;
        }
        setNotice('');
    };
    useEffect(
        () => () => {
            if (timer.current !== null) window.clearTimeout(timer.current);
        },
        [],
    );
    const update = (changes: Partial<PortalLayoutContent>) => {
        clearNotice();
        setData('content', { ...data.content, ...changes });
    };
    const fieldErrors = errors as Record<string, string | undefined>;
    const clearLogoFile = () => {
        setData('logo_file', null);
        clearErrors('logo_file');
        if (logoInput.current) logoInput.current.value = '';
    };
    const chooseLogo = (event: ChangeEvent<HTMLInputElement>) => {
        clearNotice();
        clearErrors('logo_file');
        const file = event.target.files?.[0];
        if (!file) {
            clearLogoFile();
            return;
        }
        if (!/\.(jpe?g|png)$/i.test(file.name) || !['image/jpeg', 'image/png'].includes(file.type)) {
            clearLogoFile();
            setError('logo_file', 'Gunakan file logo berformat JPG atau PNG.');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            clearLogoFile();
            setError('logo_file', 'Ukuran logo maksimal 5 MB.');
            return;
        }
        setData((current) => ({ ...current, logo_file: file, content: { ...current.content, use_logo: true } }));
    };
    const restoreSaved = () => {
        clearNotice();
        reset();
        if (logoInput.current) logoInput.current.value = '';
        clearErrors();
        setNotice('Perubahan dikembalikan ke versi terakhir yang tersimpan.');
        timer.current = window.setTimeout(() => {
            setNotice('');
            timer.current = null;
        }, 4000);
    };
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        transform((values) => ({
            ...values,
            content: JSON.stringify({ ...values.content, logo_url: values.logo_file ? null : values.content.logo_url }),
            _method: 'put',
        }));
        post(route('admin.portal-layout.update'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: (page) => {
                clearNotice();
                const saved = { content: page.props.content as PortalLayoutContent, logo_file: null };
                setData(saved);
                setDefaults(saved);
                if (logoInput.current) logoInput.current.value = '';
                setNotice('Header dan footer berhasil disimpan dan tampil di portal pengguna.');
            },
        });
    };
    const field = (key: TextField, label: string, multiline = false) => (
        <div key={key} className="space-y-2">
            <label htmlFor={`portal-${key}`} className="text-sm font-medium text-slate-200">
                {label}
            </label>
            {multiline ? (
                <textarea
                    id={`portal-${key}`}
                    rows={4}
                    required
                    maxLength={key === 'description' ? 2000 : 500}
                    value={data.content[key]}
                    onChange={(event) => update({ [key]: event.target.value })}
                    className={`${inputClass} resize-y leading-relaxed`}
                />
            ) : (
                <input
                    id={`portal-${key}`}
                    required
                    type={key === 'email' ? 'email' : 'text'}
                    maxLength={key === 'copyright' || key === 'email' ? 255 : key === 'phone' ? 60 : 100}
                    value={data.content[key]}
                    onChange={(event) => update({ [key]: event.target.value })}
                    className={inputClass}
                />
            )}
            <InputError message={fieldErrors[`content.${key}`]} />
        </div>
    );
    const linkEditor = (key: LinkField, title: string) => {
        const links = data.content[key];
        const updateLink = (index: number, changes: Partial<PortalLink>) =>
            update({ [key]: links.map((link, i) => (i === index ? { ...link, ...changes } : link)) });
        return (
            <fieldset className="space-y-3">
                <legend className="mb-2 text-sm font-semibold text-white">{title}</legend>
                <p className="text-xs leading-relaxed text-slate-400">
                    Gunakan #profil, #csirt, #regulasi, #prestasi, atau URL HTTPS. Tautan HTTPS dibuka di tab baru. Maksimal 12 tautan.
                </p>
                <InputError message={fieldErrors[`content.${key}`]} />
                {links.map((link, index) => (
                    <div key={index} className="space-y-3 rounded-xl border border-slate-800 p-3">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-400">Tautan {index + 1}</span>
                            <button
                                type="button"
                                onClick={() => update({ [key]: links.filter((_, i) => i !== index) })}
                                aria-label={`Hapus ${title} ${index + 1}`}
                                className="flex size-9 items-center justify-center rounded-lg text-red-300 hover:bg-red-500/10"
                            >
                                <Trash2 className="size-4" />
                            </button>
                        </div>
                        <div className="space-y-1">
                            <label htmlFor={`${key}-label-${index}`} className="text-xs text-slate-300">
                                Nama Tautan
                            </label>
                            <input
                                id={`${key}-label-${index}`}
                                value={link.label}
                                required
                                maxLength={100}
                                onChange={(event) => updateLink(index, { label: event.target.value })}
                                className={inputClass}
                            />
                            <InputError message={fieldErrors[`content.${key}.${index}.label`]} />
                        </div>
                        <div className="space-y-1">
                            <label htmlFor={`${key}-url-${index}`} className="text-xs text-slate-300">
                                Tujuan Tautan
                            </label>
                            <input
                                id={`${key}-url-${index}`}
                                value={link.url}
                                required
                                maxLength={2048}
                                onChange={(event) => updateLink(index, { url: event.target.value })}
                                className={inputClass}
                                placeholder="#profil atau https://..."
                            />
                            <InputError message={fieldErrors[`content.${key}.${index}.url`]} />
                        </div>
                    </div>
                ))}
                <button
                    type="button"
                    disabled={links.length >= 12}
                    onClick={() => update({ [key]: [...links, { label: '', url: '' }] })}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-500/40 px-3 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10 disabled:opacity-40"
                >
                    <Plus className="size-4" />
                    Tambah Tautan
                </button>
            </fieldset>
        );
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Header & Footer" />
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0">
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-400 uppercase">Tampilan Portal</p>
                        <h1 className="text-2xl font-extrabold text-white">Header & Footer</h1>
                        <p className="mt-1 text-sm text-slate-400">Edit identitas, menu navigasi, informasi, dan tautan pada halaman pengguna.</p>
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
                            form="portal-layout-form"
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
                        Periksa kembali kolom yang ditandai sebelum menyimpan.
                    </p>
                )}
                <div className="grid items-start gap-6 xl:grid-cols-2">
                    <form id="portal-layout-form" onSubmit={submit} className="min-w-0">
                        <fieldset disabled={processing} className="space-y-6 disabled:opacity-60">
                            <section className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
                                <h2 className="font-bold text-white">Header / Navigasi Atas</h2>
                                {field('brand', 'Nama Portal')}
                                {field('badge', 'Label di Samping Nama')}
                                {field('guide_label', 'Nama Tombol Panduan')}
                                <label className="flex min-h-9 items-center gap-2 text-sm text-slate-300">
                                    <input
                                        type="checkbox"
                                        checked={data.content.use_logo}
                                        onChange={(event) => {
                                            if (!event.target.checked) clearLogoFile();
                                            update({ use_logo: event.target.checked });
                                        }}
                                        className="size-4 accent-cyan-400"
                                    />
                                    Gunakan logo gambar pada header dan footer
                                </label>
                                <InputError message={fieldErrors['content.use_logo']} />
                                <div className="space-y-3 rounded-xl border border-slate-700 bg-slate-950/40 p-4">
                                    <label htmlFor="portal-logo-file" className="flex items-center gap-2 text-sm font-medium text-slate-200">
                                        <Upload className="size-4 text-cyan-400" />
                                        Upload Logo Gambar
                                    </label>
                                    <input
                                        ref={logoInput}
                                        id="portal-logo-file"
                                        type="file"
                                        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                                        onChange={chooseLogo}
                                        className="block w-full min-w-0 text-xs text-slate-300 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-cyan-400/10 file:px-3 file:py-3 file:text-xs file:font-semibold file:text-cyan-300 hover:file:bg-cyan-400/20"
                                    />
                                    <p className="text-xs leading-relaxed text-slate-400">
                                        Format JPG/PNG, maksimal 5 MB. Logo tampil di pratinjau dan diunggah setelah klik Simpan Perubahan.
                                    </p>
                                    {data.logo_file && (
                                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                            <span className="min-w-0 break-all text-cyan-200">{data.logo_file.name}</span>
                                            <button
                                                type="button"
                                                onClick={clearLogoFile}
                                                className="min-h-9 rounded-lg px-2 text-red-300 hover:bg-red-500/10"
                                            >
                                                Batalkan Pilihan File
                                            </button>
                                        </div>
                                    )}
                                    <InputError message={errors.logo_file} />
                                    {processing && data.logo_file && (
                                        <p role="status" className="text-xs text-cyan-300">
                                            Mengunggah dan menyimpan logo{progress ? ` (${progress.percentage ?? 0}%)` : ''}…
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="portal-logo-url" className="text-sm font-medium text-slate-200">
                                        URL Logo Gambar (Opsional)
                                    </label>
                                    <input
                                        id="portal-logo-url"
                                        value={data.content.logo_url ?? ''}
                                        type="url"
                                        disabled={data.logo_file !== null}
                                        maxLength={2048}
                                        onChange={(event) => update({ logo_url: event.target.value })}
                                        placeholder="https://..."
                                        className={`${inputClass} disabled:opacity-50`}
                                    />
                                    <InputError message={fieldErrors['content.logo_url']} />
                                    <p className="text-xs leading-relaxed text-slate-400">
                                        Upload file atau masukkan URL gambar. File yang dipilih akan menggantikan URL saat disimpan. Kosongkan URL
                                        tanpa memilih file untuk memakai logo yang sudah ada. Nonaktifkan logo gambar untuk menampilkan nama portal
                                        dan label sebagai teks.
                                    </p>
                                </div>
                                {linkEditor('header_links', 'Menu Header')}
                            </section>
                            <section className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
                                <h2 className="font-bold text-white">Footer / Informasi Bawah</h2>
                                {field('description', 'Deskripsi Portal', true)}
                                {field('copyright', 'Teks Hak Cipta (Tahun Otomatis)')}
                                {field('quick_title', 'Judul Tautan Cepat')}
                                {linkEditor('quick_links', 'Tautan Cepat')}
                                {field('references_title', 'Judul Referensi Web')}
                                {linkEditor('reference_links', 'Referensi Web')}
                            </section>
                            <section className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
                                <h2 className="font-bold text-white">Kontak Footer</h2>
                                {field('contact_title', 'Judul Kontak')}
                                {field('email_label', 'Label Email')}
                                {field('email', 'Alamat Email')}
                                {field('phone_label', 'Label Telepon')}
                                {field('phone', 'Nomor Telepon')}
                                {field('address', 'Alamat', true)}
                            </section>
                        </fieldset>
                    </form>
                    <aside className="min-w-0 space-y-3 xl:sticky xl:top-6">
                        <h2 className="font-semibold text-white">Pratinjau Header & Footer</h2>
                        <p className="text-xs leading-relaxed text-slate-400">
                            Pratinjau mengikuti lebar area ini. Klik Simpan Perubahan untuk menerapkan ke portal.
                        </p>
                        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0a122a] [overflow-wrap:anywhere]">
                            <div className="pointer-events-none" inert>
                                <Navbar content={previewContent} logoUrl={logoUrl} preview />
                                <div className="px-6 py-12 text-center text-sm text-slate-500">Area isi halaman pengguna</div>
                                <Footer content={previewContent} logoUrl={logoUrl} />
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </AppLayout>
    );
}
