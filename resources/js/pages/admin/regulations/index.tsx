import InputError from '@/components/input-error';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Regulation } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Download, Edit2, Loader2, Plus, Search, Trash2 } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Regulasi', href: '/admin/regulations' },
];
const emptyForm = {
    title: '',
    description: '',
    badge: '',
    file_meta: '',
    key_points_title: 'Poin Kunci:',
    key_points: '',
    file_url: '',
    download_label: 'Unduh PDF',
    is_regional: false,
    sort_order: 1,
};
const detailFields = [
    { name: 'badge', label: 'Kategori', required: true, readOnly: false, placeholder: 'Contoh: Undang-Undang' },
    { name: 'file_meta', label: 'Informasi Dokumen', required: false, readOnly: true, placeholder: 'Otomatis dari ukuran dokumen' },
    { name: 'key_points_title', label: 'Judul Poin Penting', required: false, readOnly: false, placeholder: 'Poin Kunci:' },
    { name: 'download_label', label: 'Label Tombol Unduh', required: true, readOnly: false, placeholder: 'Unduh PDF' },
] as const;
const inputClass = 'w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none';

function getXsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/);

    return match ? decodeURIComponent(match[1]) : '';
}

export default function RegulationsIndex({ regulations = [] }: { regulations: Regulation[] }) {
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Regulation | null>(null);
    const [deleteItem, setDeleteItem] = useState<Regulation | null>(null);
    const [notice, setNotice] = useState('');
    const [detectingMeta, setDetectingMeta] = useState(false);
    const { data, setData, post, put, transform, processing, errors, reset, clearErrors } = useForm(emptyForm);
    const { delete: destroy, processing: deleting } = useForm({});

    useEffect(() => {
        if (!isModalOpen) {
            setDetectingMeta(false);
            return;
        }

        const trimmedUrl = data.file_url.trim();
        if (!trimmedUrl) {
            setDetectingMeta(false);
            setData((prev) => (prev.file_meta === '' ? prev : { ...prev, file_meta: '' }));
            return;
        }

        const isValidTarget = /^\/documents\/[A-Za-z0-9_-][A-Za-z0-9_.-]*\.pdf$/i.test(trimmedUrl) || /^https:\/\/\S+/i.test(trimmedUrl);
        if (!isValidTarget) {
            setDetectingMeta(false);
            return;
        }

        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
            setDetectingMeta(true);
            try {
                const response = await fetch(route('admin.regulations.document-meta'), {
                    method: 'POST',
                    credentials: 'same-origin',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        'X-XSRF-TOKEN': getXsrfToken(),
                    },
                    body: JSON.stringify({ file_url: trimmedUrl }),
                });

                if (!response.ok) {
                    return;
                }

                const payload = (await response.json()) as { file_meta?: string };
                if (typeof payload.file_meta === 'string' && payload.file_meta.trim() !== '') {
                    setData((prev) => (prev.file_url.trim() === trimmedUrl ? { ...prev, file_meta: payload.file_meta! } : prev));
                }
            } catch {
                // Ignore aborted or failed detection; backend will still resolve on save
            } finally {
                if (!controller.signal.aborted) {
                    setDetectingMeta(false);
                }
            }
        }, 300);

        return () => {
            controller.abort();
            window.clearTimeout(timer);
        };
    }, [data.file_url, isModalOpen, setData]);

    const maxSortOrder = regulations.length + 1;

    const openCreate = () => {
        setEditingItem(null);
        clearErrors();
        setData({ ...emptyForm, sort_order: maxSortOrder });
        setIsModalOpen(true);
    };
    const openEdit = (item: Regulation) => {
        setEditingItem(item);
        clearErrors();
        setData({
            title: item.title,
            description: item.description,
            badge: item.badge,
            file_meta: item.file_meta ?? '',
            key_points_title: item.key_points_title ?? '',
            key_points: item.key_points.join('\n'),
            file_url: item.file_url,
            download_label: item.download_label,
            is_regional: item.is_regional,
            sort_order: item.sort_order,
        });
        setIsModalOpen(true);
    };
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        reset();
        clearErrors();
    };
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        transform((values) => ({
            ...values,
            key_points: values.key_points
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean),
        }));
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setNotice(editingItem ? 'Regulasi berhasil diperbarui.' : 'Regulasi berhasil ditambahkan.');
                closeModal();
            },
        };
        if (editingItem) {
            put(route('admin.regulations.update', editingItem.id), options);
        } else {
            post(route('admin.regulations.store'), options);
        }
    };
    const handleDelete = () => {
        if (!deleteItem) return;
        destroy(route('admin.regulations.destroy', deleteItem.id), {
            preserveScroll: true,
            onSuccess: () => {
                setDeleteItem(null);
                setNotice('Regulasi berhasil dihapus.');
            },
        });
    };
    const query = search.trim().toLocaleLowerCase('id-ID');
    const filtered = regulations.filter((item) => `${item.title} ${item.description} ${item.badge}`.toLocaleLowerCase('id-ID').includes(query));
    const keyPointsError = errors.key_points ?? Object.entries(errors).find(([key]) => key.startsWith('key_points.'))?.[1];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Regulasi" />
            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-400 uppercase">
                            Repositori Kepatuhan Hukum
                        </div>
                        <h1 className="text-2xl font-extrabold text-white">Kelola Regulasi</h1>
                        <p className="mt-1 text-sm text-slate-400">Atur isi Regulasi SOTK & Kebijakan Keamanan Siber pada portal publik.</p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-300"
                    >
                        <Plus className="h-4 w-4" /> Tambah Regulasi
                    </button>
                </div>
                {notice && (
                    <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-sm text-emerald-300">
                        {notice}
                    </p>
                )}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:flex-row sm:items-center">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            aria-label="Cari regulasi"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Cari judul, deskripsi, atau kategori..."
                            className={`${inputClass} pl-10`}
                        />
                    </div>
                    <p className="text-xs text-slate-400">{filtered.length} regulasi · Urutan kecil tampil lebih dahulu</p>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="border-b border-slate-800 bg-slate-950/80 text-xs text-slate-400">
                            <tr>
                                <th scope="col" className="px-4 py-3.5">
                                    Urutan
                                </th>
                                <th scope="col" className="px-4 py-3.5">
                                    Regulasi
                                </th>
                                <th scope="col" className="px-4 py-3.5">
                                    Kategori
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-right">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-4 py-12 text-center text-slate-400">
                                        {query ? 'Tidak ada regulasi yang sesuai pencarian.' : 'Belum ada regulasi. Tambahkan regulasi pertama.'}
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-800/30">
                                        <td className="px-4 py-4 font-mono text-cyan-300">{item.sort_order}</td>
                                        <td className="min-w-64 px-4 py-4">
                                            <p className="font-semibold text-white">{item.title}</p>
                                            <p className="mt-1 line-clamp-2 max-w-xl text-xs leading-relaxed text-slate-400">{item.description}</p>
                                        </td>
                                        <td className="min-w-40 px-4 py-4 text-xs">
                                            <p className="text-cyan-300">{item.badge}</p>
                                            <p className="mt-1 text-slate-500">
                                                {item.is_regional ? 'Daerah' : 'Nasional'}
                                                {item.file_meta ? ` · ${item.file_meta}` : ''}
                                            </p>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex justify-end gap-2">
                                                <a
                                                    href={item.file_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Lihat dokumen ${item.title}`}
                                                    className="rounded-lg border border-cyan-500/30 p-2 text-cyan-300 hover:bg-cyan-950"
                                                >
                                                    <Download className="h-4 w-4" />
                                                </a>
                                                <button
                                                    type="button"
                                                    onClick={() => openEdit(item)}
                                                    aria-label={`Edit ${item.title}`}
                                                    className="rounded-lg border border-slate-700 p-2 hover:bg-slate-700"
                                                >
                                                    <Edit2 className="h-4 w-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setDeleteItem(item)}
                                                    aria-label={`Hapus ${item.title}`}
                                                    className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-950"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <Dialog
                open={isModalOpen}
                onOpenChange={(open) => {
                    if (!open && !processing) closeModal();
                }}
            >
                <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-cyan-500/30 bg-[#0b132b] text-slate-200 sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{editingItem ? 'Edit Regulasi' : 'Tambah Regulasi'}</DialogTitle>
                        <DialogDescription className="text-slate-400">
                            Perubahan yang disimpan langsung ditampilkan pada portal publik.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="regulation-title" className="mb-2 block text-sm font-medium">
                                Judul Regulasi *
                            </label>
                            <input
                                id="regulation-title"
                                required
                                maxLength={255}
                                value={data.title}
                                onChange={(event) => setData('title', event.target.value)}
                                className={inputClass}
                                aria-invalid={!!errors.title}
                            />
                            <InputError message={errors.title} className="mt-1" />
                        </div>
                        <div>
                            <label htmlFor="regulation-description" className="mb-2 block text-sm font-medium">
                                Deskripsi *
                            </label>
                            <textarea
                                id="regulation-description"
                                required
                                rows={3}
                                maxLength={10000}
                                value={data.description}
                                onChange={(event) => setData('description', event.target.value)}
                                className={inputClass}
                                aria-invalid={!!errors.description}
                            />
                            <InputError message={errors.description} className="mt-1" />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {detailFields.map((field) => (
                                <div key={field.name}>
                                    <label
                                        htmlFor={`regulation-${field.name}`}
                                        className="mb-2 flex items-center justify-between text-sm font-medium"
                                    >
                                        <span>
                                            {field.label}
                                            {field.required ? ' *' : ''}
                                        </span>
                                        {field.name === 'file_meta' && detectingMeta && (
                                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-normal text-cyan-400">
                                                <Loader2 className="h-3 w-3 animate-spin" />
                                                Membaca ukuran...
                                            </span>
                                        )}
                                    </label>
                                    <input
                                        id={`regulation-${field.name}`}
                                        required={field.required}
                                        readOnly={field.readOnly}
                                        maxLength={255}
                                        placeholder={field.name === 'file_meta' && detectingMeta ? 'Membaca ukuran dokumen...' : field.placeholder}
                                        value={data[field.name]}
                                        onChange={(event) => {
                                            if (!field.readOnly) {
                                                setData(field.name, event.target.value);
                                            }
                                        }}
                                        className={`${inputClass} ${field.readOnly ? 'cursor-default text-slate-300' : ''}`}
                                        aria-invalid={!!errors[field.name]}
                                    />
                                    <InputError message={errors[field.name]} className="mt-1" />
                                </div>
                            ))}
                        </div>
                        <div>
                            <label htmlFor="regulation-points" className="mb-2 block text-sm font-medium">
                                Poin Penting
                            </label>
                            <textarea
                                id="regulation-points"
                                rows={5}
                                value={data.key_points}
                                onChange={(event) => setData('key_points', event.target.value)}
                                placeholder="Tulis satu poin pada setiap baris."
                                className={inputClass}
                                aria-invalid={!!keyPointsError}
                            />
                            <p className="mt-1 text-xs text-slate-400">Satu poin per baris, maksimal 20 poin. Boleh dikosongkan.</p>
                            <InputError message={keyPointsError} className="mt-1" />
                        </div>
                        <div>
                            <label htmlFor="regulation-url" className="mb-2 block text-sm font-medium">
                                Tautan Dokumen *
                            </label>
                            <input
                                id="regulation-url"
                                required
                                maxLength={2048}
                                value={data.file_url}
                                onChange={(event) => setData('file_url', event.target.value)}
                                placeholder="https://... atau /documents/nama-file.pdf"
                                className={inputClass}
                                aria-invalid={!!errors.file_url}
                            />
                            <p className="mt-1 text-xs text-slate-400">Gunakan URL HTTPS dokumen atau path file PDF yang sudah tersedia di portal.</p>
                            <InputError message={errors.file_url} className="mt-1" />
                        </div>
                        <div className="grid items-center gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="regulation-order" className="mb-2 block text-sm font-medium">
                                    Urutan Tampil *
                                </label>
                                <input
                                    id="regulation-order"
                                    type="number"
                                    required
                                    min={1}
                                    max={maxSortOrder}
                                    step={1}
                                    value={data.sort_order}
                                    onChange={(event) => {
                                        const parsed = Number(event.target.value);
                                        setData('sort_order', Number.isNaN(parsed) ? 1 : Math.min(maxSortOrder, Math.max(1, parsed)));
                                    }}
                                    className={inputClass}
                                    aria-invalid={!!errors.sort_order}
                                />
                                <InputError message={errors.sort_order} className="mt-1" />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={data.is_regional}
                                        onChange={(event) => setData('is_regional', event.target.checked)}
                                        className="h-4 w-4 accent-cyan-400"
                                    />
                                    Regulasi daerah
                                </label>
                                <InputError message={errors.is_regional} className="mt-1" />
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
                            <button
                                type="button"
                                disabled={processing}
                                onClick={closeModal}
                                className="rounded-xl bg-slate-800 px-4 py-2 text-sm disabled:opacity-50"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-xl bg-cyan-400 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Regulasi'}
                            </button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
            <Dialog
                open={!!deleteItem}
                onOpenChange={(open) => {
                    if (!open && !deleting) setDeleteItem(null);
                }}
            >
                <DialogContent className="rounded-2xl border-red-500/30 bg-slate-900 text-slate-200">
                    <DialogHeader>
                        <DialogTitle>Hapus regulasi ini?</DialogTitle>
                        <DialogDescription className="text-slate-400">
                            Regulasi akan dihapus dari daftar dan portal publik. Tindakan ini tidak dapat dibatalkan.
                        </DialogDescription>
                    </DialogHeader>
                    <p className="rounded-xl bg-slate-950 p-4 text-sm font-semibold">{deleteItem?.title}</p>
                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            disabled={deleting}
                            onClick={() => setDeleteItem(null)}
                            className="rounded-xl bg-slate-800 px-4 py-2 text-sm disabled:opacity-50"
                        >
                            Batal
                        </button>
                        <button
                            type="button"
                            disabled={deleting}
                            onClick={handleDelete}
                            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-500 disabled:opacity-50"
                        >
                            {deleting ? 'Menghapus...' : 'Hapus Regulasi'}
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
