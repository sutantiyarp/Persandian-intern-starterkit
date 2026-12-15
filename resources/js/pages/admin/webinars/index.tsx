import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { AlertTriangle, Check, Edit2, FolderArchive, Play, Plus, Search, Tag, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';

interface WebinarItem {
    id: number;
    slug: string;
    edition_roman: string;
    title: string;
    date: string;
    theme: string;
    speaker: string;
    mc: string | null;
    moderator: string | null;
    core_note: string;
    thumbnail_url: string;
    recording_url: string | null;
    materials_url: string | null;
    topics: string[] | null;
    order: number;
}

interface IndexProps {
    episodes: WebinarItem[];
    taxonomyTopics: string[];
}

const toRomanNumeral = (number: number): string => {
    const numerals: Array<[number, string]> = [
        [1000, 'M'],
        [900, 'CM'],
        [500, 'D'],
        [400, 'CD'],
        [100, 'C'],
        [90, 'XC'],
        [50, 'L'],
        [40, 'XL'],
        [10, 'X'],
        [9, 'IX'],
        [5, 'V'],
        [4, 'IV'],
        [1, 'I'],
    ];

    return numerals.reduce((romanNumeral, [value, symbol]) => {
        const repetitions = Math.floor(number / value);

        number %= value;

        return romanNumeral + symbol.repeat(repetitions);
    }, '');
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Arsip Bedah Ruang Siber',
        href: '/admin/webinars',
    },
];

export default function WebinarsIndex({ episodes = [], taxonomyTopics = [] }: IndexProps) {
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isTaxonomyOpen, setIsTaxonomyOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<WebinarItem | null>(null);
    const [deleteConfirmItem, setDeleteConfirmItem] = useState<WebinarItem | null>(null);
    const [newTopic, setNewTopic] = useState('');
    const nextEditionRoman = toRomanNumeral(episodes.length + 1);

    // Form handling with Inertia useForm
    const { data, setData, post, reset, processing, errors, clearErrors } = useForm<{
        edition_roman: string;
        title: string;
        date: string;
        theme: string;
        speaker: string;
        mc: string;
        moderator: string;
        core_note: string;
        thumbnail_url: string;
        poster_file: File | null;
        recording_url: string;
        materials_url: string;
        topics: string[];
    }>({
        edition_roman: '',
        title: '',
        date: '',
        theme: '',
        speaker: '',
        mc: '',
        moderator: '',
        core_note: '',
        thumbnail_url: '',
        poster_file: null,
        recording_url: '',
        materials_url: '',
        topics: [],
    });

    const openCreateModal = () => {
        setEditingItem(null);
        clearErrors();
        reset();
        setData({
            edition_roman: nextEditionRoman,
            title: '',
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            theme: '',
            speaker: '',
            mc: '',
            moderator: '',
            core_note: '',
            thumbnail_url: '',
            poster_file: null,
            recording_url: '',
            materials_url: '',
            topics: taxonomyTopics.length > 0 ? [taxonomyTopics[0]] : [],
        });
        setIsModalOpen(true);
    };

    const openEditModal = (item: WebinarItem) => {
        setEditingItem(item);
        clearErrors();
        setData({
            edition_roman: item.edition_roman,
            title: item.title,
            date: item.date,
            theme: item.theme,
            speaker: item.speaker,
            mc: item.mc || '',
            moderator: item.moderator || '',
            core_note: item.core_note,
            thumbnail_url: item.thumbnail_url,
            poster_file: null,
            recording_url: item.recording_url || '',
            materials_url: item.materials_url || '',
            topics: item.topics || [],
        });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingItem) {
            post(`/admin/webinars/${editingItem.id}?_method=PUT`, {
                onSuccess: () => closeModal(),
            });
        } else {
            post('/admin/webinars', {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = () => {
        if (!deleteConfirmItem) return;
        router.delete(`/admin/webinars/${deleteConfirmItem.id}`, {
            onSuccess: () => setDeleteConfirmItem(null),
        });
    };

    const toggleTopic = (topic: string) => {
        const current = data.topics || [];
        if (current.includes(topic)) {
            setData(
                'topics',
                current.filter((t) => t !== topic),
            );
        } else {
            setData('topics', [...current, topic]);
        }
    };

    const addTopic = () => {
        const topic = newTopic.trim();

        if (!topic) {
            return;
        }

        router.post(
            '/admin/webinar-topics',
            { topic },
            {
                preserveScroll: true,
                onSuccess: () => setNewTopic(''),
            },
        );
    };

    const filteredEpisodes = episodes.filter((ep) => {
        const query = search.toLowerCase();
        return (
            ep.title.toLowerCase().includes(query) ||
            ep.speaker.toLowerCase().includes(query) ||
            ep.theme.toLowerCase().includes(query) ||
            ep.edition_roman.toLowerCase().includes(query)
        );
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Arsip Bedah Ruang Siber" />

            <div className="mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
                {/* Header Title & Actions */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-1 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
                            <FolderArchive className="h-4 w-4" />
                            <span>JATIM-CSIRT & LITERASI SIBER</span>
                        </div>
                        <h1 className="font-sans text-2xl font-extrabold text-white">Kelola Arsip Bedah Ruang Siber</h1>
                        <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                            Tambah, ubah materi webinar, unggah poster, tautkan video YouTube, dan kelola tag taksonomi materi.
                        </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setIsTaxonomyOpen((isOpen) => !isOpen)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-bold text-cyan-300 transition-all hover:bg-cyan-500/25 sm:text-sm"
                        >
                            <Tag className="h-4 w-4" />
                            <span>Kelola Tag</span>
                        </button>
                        <button
                            type="button"
                            onClick={openCreateModal}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:bg-cyan-400 sm:text-sm"
                        >
                            <Plus className="h-4 w-4" />
                            <span>Tambah Materi Baru</span>
                        </button>
                    </div>
                </div>

                {/* Search & Stats Bar */}
                <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-md sm:flex-row">
                    <div className="relative w-full flex-1 sm:max-w-md">
                        <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari edisi, judul, pemateri, tema..."
                            className="w-full rounded-xl border border-slate-700/80 bg-slate-950 py-2 pr-4 pl-10 text-xs text-slate-200 placeholder-slate-500 transition-all focus:border-cyan-400 focus:outline-none sm:text-sm"
                        />
                    </div>
                    <div className="font-mono text-xs text-slate-400">
                        Total: <span className="font-bold text-cyan-400">{filteredEpisodes.length}</span> materi webinar
                    </div>
                </div>

                {isTaxonomyOpen && (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-md sm:p-5">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                <h2 className="font-sans text-sm font-bold text-white">Kelola Tag Taksonomi</h2>
                                <p className="mt-1 text-xs text-slate-400">
                                    Tag ini tersedia untuk dipilih saat menambah atau mengubah materi webinar.
                                </p>
                            </div>
                            <div className="flex w-full gap-2 lg:max-w-md">
                                <input
                                    type="text"
                                    value={newTopic}
                                    onChange={(event) => setNewTopic(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter') {
                                            event.preventDefault();
                                            addTopic();
                                        }
                                    }}
                                    placeholder="Tambahkan tag baru"
                                    className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={addTopic}
                                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/25"
                                >
                                    <Plus className="h-3.5 w-3.5" />
                                    Tambah Tag
                                </button>
                            </div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {taxonomyTopics.map((topic) => (
                                <span
                                    key={topic}
                                    className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-300"
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Table List */}
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs text-slate-300 sm:text-sm">
                            <thead className="border-b border-slate-800 bg-slate-950/80 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                                <tr>
                                    <th className="w-16 px-4 py-3.5">Poster</th>
                                    <th className="w-20 px-4 py-3.5">Edisi</th>
                                    <th className="px-4 py-3.5">Judul & Tema</th>
                                    <th className="px-4 py-3.5">Narasumber</th>
                                    <th className="px-4 py-3.5">Topik Tag</th>
                                    <th className="w-28 px-4 py-3.5 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                                {filteredEpisodes.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
                                            Tidak ada materi webinar yang ditemukan.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredEpisodes.map((item) => (
                                        <tr key={item.id} className="transition-colors hover:bg-slate-800/30">
                                            {/* Poster Thumbnail */}
                                            <td className="px-4 py-3">
                                                <div className="h-16 w-12 shrink-0 overflow-hidden rounded-lg border border-slate-700 bg-slate-950">
                                                    <img src={item.thumbnail_url} alt={item.title} className="h-full w-full object-cover" />
                                                </div>
                                            </td>

                                            {/* Edition Roman */}
                                            <td className="px-4 py-3">
                                                <span className="rounded border border-amber-500/30 bg-amber-500/20 px-2 py-1 font-mono text-xs font-bold text-amber-400">
                                                    {item.edition_roman}
                                                </span>
                                                <div className="mt-1 font-mono text-[10px] text-slate-500">{item.date}</div>
                                            </td>

                                            {/* Title & Theme */}
                                            <td className="min-w-[220px] px-4 py-3">
                                                <div className="text-xs font-bold text-white sm:text-sm">{item.title}</div>
                                                <div className="mt-0.5 line-clamp-1 text-xs text-slate-400">{item.theme}</div>
                                                {item.recording_url && (
                                                    <div className="mt-1 inline-flex items-center gap-1 font-mono text-[10.5px] text-cyan-400 hover:underline">
                                                        <Play className="h-3 w-3 fill-current" />
                                                        <span>Link Video</span>
                                                    </div>
                                                )}
                                            </td>

                                            {/* Speaker */}
                                            <td className="min-w-[150px] px-4 py-3 text-xs text-slate-300">
                                                <div className="font-medium">{item.speaker}</div>
                                                {(item.mc || item.moderator) && (
                                                    <div className="mt-0.5 text-[10.5px] text-slate-500">
                                                        MC: {item.mc || '-'} • Mod: {item.moderator || '-'}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Topics Chips */}
                                            <td className="px-4 py-3">
                                                <div className="flex max-w-xs flex-wrap gap-1">
                                                    {item.topics && item.topics.length > 0 ? (
                                                        item.topics.map((t) => (
                                                            <span
                                                                key={t}
                                                                className="rounded border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] text-cyan-300"
                                                            >
                                                                {t}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-[10.5px] text-slate-600 italic">-</span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-4 py-3 text-right">
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEditModal(item)}
                                                        className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
                                                        title="Edit Materi"
                                                    >
                                                        <Edit2 className="h-3.5 w-3.5" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setDeleteConfirmItem(item)}
                                                        className="rounded-lg border border-red-500/30 bg-red-950/40 p-1.5 text-red-400 transition-colors hover:bg-red-900/50 hover:text-red-300"
                                                        title="Hapus Materi"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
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

            {/* Modal Form: Create / Edit Webinar */}
            {isModalOpen && (
                <div className="animate-fadeIn fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5">
                    <div className="relative my-auto flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0b132b] shadow-2xl">
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-slate-800 bg-[#0f172a] px-6 py-4">
                            <div className="flex items-center gap-2">
                                <FolderArchive className="h-5 w-5 text-cyan-400" />
                                <h3 className="font-sans text-base font-bold text-white">
                                    {editingItem ? 'Edit Materi Bedah Ruang Siber' : 'Tambah Materi Bedah Ruang Siber Baru'}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Form Content */}
                        <form onSubmit={handleSubmit} className="flex-1 space-y-4 overflow-y-auto p-6 text-xs text-slate-300 sm:text-sm">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Edisi Romawi</label>
                                    <input
                                        type="text"
                                        value={data.edition_roman}
                                        readOnly
                                        className="w-full cursor-not-allowed rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 font-mono text-slate-300"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Tanggal Pelaksanaan *</label>
                                    <input
                                        type="text"
                                        value={data.date}
                                        onChange={(e) => setData('date', e.target.value)}
                                        placeholder="16 Sep 2026"
                                        required
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                    {errors.date && <span className="mt-1 text-xs text-red-400">{errors.date}</span>}
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Judul Materi Webinar *</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Contoh: Kemerdekaan Digital"
                                    required
                                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                />
                                {errors.title && <span className="mt-1 text-xs text-red-400">{errors.title}</span>}
                            </div>

                            <div>
                                <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Tema Webinar *</label>
                                <textarea
                                    rows={2}
                                    value={data.theme}
                                    onChange={(e) => setData('theme', e.target.value)}
                                    placeholder="Rumah Aman, Dunia Maya Nyaman: Gaya Hidup Siber Sehat dimulai dari Lingkungan Terdekat"
                                    required
                                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                />
                                {errors.theme && <span className="mt-1 text-xs text-red-400">{errors.theme}</span>}
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="sm:col-span-1">
                                    <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Narasumber *</label>
                                    <input
                                        type="text"
                                        value={data.speaker}
                                        onChange={(e) => setData('speaker', e.target.value)}
                                        placeholder="Alfons Tanujaya, MBA."
                                        required
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                    {errors.speaker && <span className="mt-1 text-xs text-red-400">{errors.speaker}</span>}
                                </div>

                                <div>
                                    <label className="mb-1 block font-mono text-xs font-medium text-slate-300">MC</label>
                                    <input
                                        type="text"
                                        value={data.mc}
                                        onChange={(e) => setData('mc', e.target.value)}
                                        placeholder="Nama MC (opsional)"
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Moderator</label>
                                    <input
                                        type="text"
                                        value={data.moderator}
                                        onChange={(e) => setData('moderator', e.target.value)}
                                        placeholder="Nama Moderator (opsional)"
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* Core Note / Summary */}
                            <div>
                                <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Rangkuman Materi Singkat *</label>
                                <textarea
                                    rows={3}
                                    value={data.core_note}
                                    onChange={(e) => setData('core_note', e.target.value)}
                                    placeholder="Tuliskan poin-poin inti ringkasan materi yang akan ditampilkan di bawah pemutar video..."
                                    required
                                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                />
                                {errors.core_note && <span className="mt-1 text-xs text-red-400">{errors.core_note}</span>}
                            </div>

                            {/* Poster / Thumbnail Options */}
                            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                                <label className="block font-mono text-xs font-bold text-cyan-300">Poster Acara (Thumbnail)</label>

                                <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-[11px] text-slate-400">
                                            Unggah File Poster (Disimpan ke Storage Supabase / Publik):
                                        </label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                if (e.target.files && e.target.files[0]) {
                                                    setData('poster_file', e.target.files[0]);
                                                }
                                            }}
                                            className="w-full cursor-pointer text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-500/20 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-cyan-300 hover:file:bg-cyan-500/30"
                                        />
                                        {errors.poster_file && <span className="mt-1 block text-xs text-red-400">{errors.poster_file}</span>}
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-[11px] text-slate-400">Atau Masukkan URL Gambar / Supabase Storage:</label>
                                        <input
                                            type="text"
                                            value={data.thumbnail_url}
                                            onChange={(e) => setData('thumbnail_url', e.target.value)}
                                            placeholder="/images/webinar/poster-beruang-siber.png"
                                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white focus:border-cyan-400 focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Links: YouTube & Materials */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block font-mono text-xs font-medium text-slate-300">
                                        Link Video YouTube (Tonton Rekaman)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.recording_url}
                                        onChange={(e) => setData('recording_url', e.target.value)}
                                        placeholder="https://youtube.com/watch?v=..."
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block font-mono text-xs font-medium text-slate-300">Link Materi Paparan PDF</label>
                                    <input
                                        type="text"
                                        value={data.materials_url}
                                        onChange={(e) => setData('materials_url', e.target.value)}
                                        placeholder="https://... atau #"
                                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* Taxonomy Topics Selection */}
                            <div>
                                <label className="mb-2 block font-mono text-xs font-medium text-slate-300">Pilih Tag Taksonomi Kategori:</label>
                                <div className="flex flex-wrap gap-2">
                                    {taxonomyTopics.map((topic) => {
                                        const isSelected = (data.topics || []).includes(topic);
                                        return (
                                            <button
                                                key={topic}
                                                type="button"
                                                onClick={() => toggleTopic(topic)}
                                                className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                                    isSelected
                                                        ? 'bg-cyan-400 font-bold text-slate-950 shadow-md shadow-cyan-400/20'
                                                        : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50 hover:text-white'
                                                }`}
                                            >
                                                {isSelected && <Check className="h-3.5 w-3.5" />}
                                                <span>{topic}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="cursor-pointer rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-700"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="cursor-pointer rounded-xl bg-cyan-500 px-5 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:bg-cyan-400 disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan...' : editingItem ? 'Simpan Perubahan' : 'Tambah Materi'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Confirm Delete */}
            {deleteConfirmItem && (
                <div className="animate-fadeIn fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
                    <div className="relative w-full max-w-md space-y-4 rounded-2xl border border-red-500/30 bg-slate-900 p-6 shadow-2xl">
                        <div className="flex items-center gap-3 text-red-400">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/40 bg-red-950/60">
                                <AlertTriangle className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-white">Hapus Materi Webinar?</h3>
                                <p className="text-xs text-slate-400">Tindakan ini tidak dapat dibatalkan.</p>
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-300">
                            <span className="mr-1.5 font-mono font-bold text-amber-400">[{deleteConfirmItem.edition_roman}]</span>
                            <span className="font-semibold text-white">{deleteConfirmItem.title}</span>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setDeleteConfirmItem(null)}
                                className="cursor-pointer rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={handleDelete}
                                className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-red-600/30 hover:bg-red-500"
                            >
                                Ya, Hapus Sekarang
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
