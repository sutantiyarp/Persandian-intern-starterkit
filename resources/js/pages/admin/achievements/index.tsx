import { AchievementImage } from '@/components/AchievementImage';
import { AchievementPostPreview } from '@/components/AchievementPostPreview';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { formatPostingDate } from '@/lib/achievements';
import { type Achievement, type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { type FormEvent, useState } from 'react';

interface IndexProps {
    achievements: Achievement[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Berita & Prestasi', href: '/admin/achievements' },
];

function getXsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : '';
}

export default function AchievementsIndex({ achievements = [] }: IndexProps) {
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Achievement | null>(null);
    const [deleteConfirmItem, setDeleteConfirmItem] = useState<Achievement | null>(null);
    const [instagramPostUrl, setInstagramPostUrl] = useState('');
    const [fetchingInstagram, setFetchingInstagram] = useState(false);
    const [instagramMessage, setInstagramMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const { data, setData, post, put, reset, processing, errors, clearErrors, transform } = useForm({
        image_url: '',
        image_urls: '',
        description: '',
        posted_at: '',
    });
    const { delete: destroy, processing: deleting } = useForm({});

    const openCreateModal = () => {
        setEditingItem(null);
        setInstagramPostUrl('');
        setInstagramMessage(null);
        clearErrors();
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (item: Achievement) => {
        setEditingItem(item);
        setInstagramPostUrl('');
        setInstagramMessage(null);
        clearErrors();
        setData({
            image_url: item.image_url,
            image_urls: (item.image_urls ?? []).join('\n'),
            description: item.description,
            posted_at: item.posted_at,
        });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        setInstagramPostUrl('');
        setInstagramMessage(null);
        reset();
        clearErrors();
    };

    const handleFetchInstagram = async () => {
        const trimmedUrl = instagramPostUrl.trim();
        if (!trimmedUrl) {
            setInstagramMessage({ type: 'error', text: 'Masukkan tautan postingan Instagram terlebih dahulu.' });
            return;
        }

        setFetchingInstagram(true);
        setInstagramMessage(null);

        try {
            const response = await fetch(route('admin.achievements.instagram-preview'), {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
                body: JSON.stringify({ post_url: trimmedUrl }),
            });

            const payload = await response.json();

            if (!response.ok) {
                setInstagramMessage({
                    type: 'error',
                    text: payload?.message || 'Gagal mengambil data dari tautan Instagram.',
                });
                return;
            }

            const importedImages: string[] = payload.image_urls?.length ? payload.image_urls : [payload.image_url];
            setData({
                image_url: payload.image_url ?? data.image_url,
                image_urls: importedImages.filter(Boolean).join('\n'),
                posted_at: payload.posted_at ?? data.posted_at,
                description: payload.description ?? data.description,
            });
            clearErrors();
            setInstagramMessage({
                type: 'success',
                text: `${importedImages.length} foto berhasil diambil. Pratinjau memakai ${importedImages.length > 1 ? 'galeri beberapa slide' : 'tata letak foto tunggal'}.`,
            });
        } catch {
            setInstagramMessage({
                type: 'error',
                text: 'Terjadi kesalahan jaringan saat menghubungi Instagram.',
            });
        } finally {
            setFetchingInstagram(false);
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        transform((values) => ({
            ...values,
            image_urls: values.image_urls
                .split('\n')
                .map((url) => url.trim())
                .filter(Boolean),
        }));
        const options = { preserveScroll: true, onSuccess: closeModal };

        if (editingItem) {
            put(route('admin.achievements.update', editingItem.id), options);
        } else {
            post(route('admin.achievements.store'), options);
        }
    };

    const handleDelete = () => {
        if (!deleteConfirmItem) return;

        destroy(route('admin.achievements.destroy', deleteConfirmItem.id), {
            preserveScroll: true,
            onSuccess: () => setDeleteConfirmItem(null),
        });
    };

    const slideUrls = data.image_urls
        .split('\n')
        .map((url) => url.trim())
        .filter(Boolean);
    const previewImages = (slideUrls.length > 0 ? slideUrls : [data.image_url]).filter((url) => url.startsWith('https://'));
    const previewPost: Achievement = {
        id: editingItem?.id ?? 0,
        image_url: data.image_url,
        image_urls: previewImages,
        posted_at: data.posted_at,
        description: data.description || 'Deskripsi postingan akan tampil di sini.',
    };

    const query = search.trim().toLocaleLowerCase('id-ID');
    const filteredAchievements = achievements.filter((item) =>
        `${item.description} ${item.posted_at} ${formatPostingDate(item.posted_at)}`.toLocaleLowerCase('id-ID').includes(query),
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Berita & Prestasi Bidang Persandian" />

            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-1 text-xs font-bold tracking-widest text-amber-400 uppercase">
                            <span>Berita & Prestasi</span>
                        </div>
                        <h1 className="font-sans text-2xl font-extrabold text-white">Buku Berita & Prestasi</h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Kelola foto dan slide Instagram, deskripsi, serta tanggal postingan yang tampil di majalah.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                        <Plus className="h-4 w-4" />
                        Tambah Postingan
                    </button>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:flex-row sm:items-center">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            aria-label="Cari postingan"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Cari deskripsi atau tanggal postingan..."
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pr-4 pl-10 text-sm text-slate-200 focus:border-amber-400 focus:outline-none"
                        />
                    </div>
                    <p className="text-xs text-slate-400">{filteredAchievements.length} postingan · Terbaru lebih dahulu</p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-300">
                            <thead className="border-b border-slate-800 bg-slate-950/80 text-xs text-slate-400">
                                <tr>
                                    <th scope="col" className="px-4 py-3.5">
                                        Gambar
                                    </th>
                                    <th scope="col" className="px-4 py-3.5">
                                        Deskripsi
                                    </th>
                                    <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                                        Tanggal Postingan
                                    </th>
                                    <th scope="col" className="px-4 py-3.5 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {filteredAchievements.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-12 text-center text-slate-400">
                                            {search
                                                ? 'Tidak ada postingan yang sesuai pencarian.'
                                                : 'Belum ada postingan. Tambahkan postingan pertama untuk mengisi buku.'}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredAchievements.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-800/30">
                                            <td className="px-4 py-3">
                                                <AchievementImage
                                                    src={item.image_url}
                                                    alt={`Postingan ${formatPostingDate(item.posted_at)}`}
                                                    className="h-28 w-24 rounded-lg bg-slate-950 object-contain text-slate-400"
                                                />
                                                <p className="mt-2 text-[11px] text-amber-300">
                                                    {item.image_urls?.length || 1} foto{' '}
                                                    {item.image_urls && item.image_urls.length > 1 ? '/ Galeri' : '/ Tunggal'}
                                                </p>
                                            </td>
                                            <td className="min-w-60 px-4 py-3">
                                                <p className="line-clamp-3 max-w-xl text-xs leading-relaxed break-words whitespace-pre-line">
                                                    {item.description}
                                                </p>
                                            </td>
                                            <td className="px-4 py-3 text-xs whitespace-nowrap text-amber-300">
                                                <time dateTime={item.posted_at}>{formatPostingDate(item.posted_at)}</time>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEditModal(item)}
                                                        aria-label={`Edit postingan ${formatPostingDate(item.posted_at)}`}
                                                        className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-700"
                                                    >
                                                        <Edit2 className="h-4 w-4" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setDeleteConfirmItem(item)}
                                                        aria-label={`Hapus postingan ${formatPostingDate(item.posted_at)}`}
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
            </div>

            <Dialog
                open={isModalOpen}
                onOpenChange={(open) => {
                    if (!open && !processing) closeModal();
                }}
            >
                <DialogContent className="left-[50vw] max-h-[90dvh] w-[calc(100vw_-_2rem)] overflow-y-auto rounded-2xl border-amber-500/30 bg-[#0b132b] text-slate-200 sm:max-w-xl lg:max-w-6xl">
                    <DialogHeader>
                        <DialogTitle>{editingItem ? 'Edit Postingan' : 'Tambah Postingan'}</DialogTitle>
                        <DialogDescription className="text-slate-400">
                            Setiap postingan mengisi satu halaman buku berita & prestasi. Anda dapat menempel tautan postingan Instagram untuk mengisi
                            otomatis atau mengisi kolom di bawah secara manual.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="rounded-xl border border-amber-500/25 bg-slate-900/70 p-3.5">
                            <label htmlFor="instagram-post-url" className="mb-1.5 block text-xs font-semibold text-amber-300">
                                Ambil Otomatis dari Link Postingan Instagram
                            </label>
                            <div className="flex flex-col gap-2 sm:flex-row">
                                <input
                                    id="instagram-post-url"
                                    type="url"
                                    value={instagramPostUrl}
                                    onChange={(event) => setInstagramPostUrl(event.target.value)}
                                    placeholder="https://www.instagram.com/p/..."
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    disabled={fetchingInstagram}
                                    onClick={handleFetchInstagram}
                                    className="inline-flex shrink-0 items-center justify-center rounded-lg bg-amber-500/20 px-3.5 py-2 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-500/30 disabled:opacity-50"
                                >
                                    {fetchingInstagram ? 'Mengambil...' : 'Ambil Data IG'}
                                </button>
                            </div>
                            {instagramMessage && (
                                <p
                                    role="status"
                                    className={`mt-2 text-xs ${instagramMessage.type === 'success' ? 'text-emerald-400' : 'text-red-400'}`}
                                >
                                    {instagramMessage.text}
                                </p>
                            )}
                        </div>

                        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)]">
                            <div className="min-w-0 space-y-5">
                                <div>
                                    <label htmlFor="achievement-image" className="mb-2 block text-sm font-medium">
                                        URL Gambar Utama Instagram
                                    </label>
                                    <input
                                        id="achievement-image"
                                        type="url"
                                        required
                                        maxLength={8192}
                                        value={data.image_url}
                                        onChange={(event) => setData('image_url', event.target.value)}
                                        placeholder="https://..."
                                        aria-invalid={!!errors.image_url}
                                        aria-describedby="achievement-image-help achievement-image-error"
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                                    />
                                    <p id="achievement-image-help" className="mt-2 text-xs leading-relaxed text-slate-400">
                                        Tempel URL HTTPS gambar utama atau gunakan Ambil Data IG. Foto ditampilkan sesuai proporsi aslinya. Jika
                                        daftar slide diisi, buku memakai foto-foto dari daftar tersebut.
                                    </p>
                                    <p id="achievement-image-error" role="alert" className="mt-1 text-xs text-red-400">
                                        {errors.image_url}
                                    </p>
                                </div>
                                <div>
                                    <label htmlFor="achievement-slides" className="mb-2 block text-sm font-medium">
                                        URL Foto / Slide Postingan
                                    </label>
                                    <textarea
                                        id="achievement-slides"
                                        rows={4}
                                        value={data.image_urls}
                                        onChange={(event) => setData('image_urls', event.target.value)}
                                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                        placeholder="Satu URL HTTPS per baris, sesuai urutan slide Instagram."
                                    />
                                    <p className="mt-2 text-xs text-slate-400">
                                        Maksimal 20 foto. Kosongkan untuk memakai gambar utama saja. Beberapa foto otomatis memakai tata letak galeri.
                                    </p>
                                    <p role="alert" className="mt-1 text-xs text-red-400">
                                        {errors.image_urls ?? Object.entries(errors).find(([key]) => key.startsWith('image_urls.'))?.[1]}
                                    </p>
                                </div>
                                <div>
                                    <label htmlFor="achievement-date" className="mb-2 block text-sm font-medium">
                                        Tanggal Postingan
                                    </label>
                                    <input
                                        id="achievement-date"
                                        type="date"
                                        required
                                        value={data.posted_at}
                                        onChange={(event) => setData('posted_at', event.target.value)}
                                        aria-invalid={!!errors.posted_at}
                                        aria-describedby="achievement-date-error"
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm scheme-dark focus:border-amber-400 focus:outline-none"
                                    />
                                    <p id="achievement-date-error" role="alert" className="mt-1 text-xs text-red-400">
                                        {errors.posted_at}
                                    </p>
                                </div>
                                <div>
                                    <label htmlFor="achievement-description" className="mb-2 block text-sm font-medium">
                                        Deskripsi
                                    </label>
                                    <textarea
                                        id="achievement-description"
                                        rows={5}
                                        required
                                        maxLength={10000}
                                        value={data.description}
                                        onChange={(event) => setData('description', event.target.value)}
                                        placeholder="Tulis deskripsi atau ringkasan caption postingan..."
                                        aria-invalid={!!errors.description}
                                        aria-describedby="achievement-description-error"
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                                    />
                                    <p id="achievement-description-error" role="alert" className="mt-1 text-xs text-red-400">
                                        {errors.description}
                                    </p>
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
                                        className="rounded-xl bg-amber-500 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-50"
                                    >
                                        {processing ? 'Menyimpan...' : 'Simpan Postingan'}
                                    </button>
                                </div>
                            </div>
                            <aside aria-label="Pratinjau majalah" className="min-w-0 space-y-3 lg:sticky lg:top-0">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="text-sm font-semibold text-white">Pratinjau Halaman Majalah</h3>
                                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] text-amber-300">
                                        {previewImages.length} foto / {previewImages.length > 1 ? 'Galeri' : 'Foto tunggal'}
                                    </span>
                                </div>
                                <p className="text-xs leading-relaxed text-slate-400">
                                    Mengikuti tampilan portal publik. Gunakan tombol foto untuk memeriksa setiap slide.
                                </p>
                                {previewImages.length > 0 ? (
                                    <AchievementPostPreview
                                        key={previewImages.join('\n')}
                                        post={previewPost}
                                        pageNumber={editingItem ? achievements.findIndex((item) => item.id === editingItem.id) + 1 : 1}
                                    />
                                ) : (
                                    <div className="flex min-h-72 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/50 px-6 text-center text-sm text-slate-400">
                                        Ambil data Instagram atau isi URL foto untuk melihat pratinjau majalah.
                                    </div>
                                )}
                            </aside>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog
                open={!!deleteConfirmItem}
                onOpenChange={(open) => {
                    if (!open && !deleting) setDeleteConfirmItem(null);
                }}
            >
                <DialogContent className="rounded-2xl border-red-500/30 bg-slate-900 text-slate-200">
                    <DialogHeader>
                        <DialogTitle>Hapus postingan ini?</DialogTitle>
                        <DialogDescription className="text-slate-400">
                            Postingan akan dihapus dari buku berita & prestasi. Tindakan ini tidak dapat dibatalkan.
                        </DialogDescription>
                    </DialogHeader>
                    {deleteConfirmItem && (
                        <div className="rounded-xl bg-slate-950 p-4">
                            <p className="mb-2 text-xs text-amber-300">{formatPostingDate(deleteConfirmItem.posted_at)}</p>
                            <p className="line-clamp-3 text-sm break-words">{deleteConfirmItem.description}</p>
                        </div>
                    )}
                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            disabled={deleting}
                            onClick={() => setDeleteConfirmItem(null)}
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
                            {deleting ? 'Menghapus...' : 'Hapus Postingan'}
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
