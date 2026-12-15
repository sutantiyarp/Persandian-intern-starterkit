import InputError from '@/components/input-error';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData, type User } from '@/types';
import { Head, useForm, usePage, usePoll } from '@inertiajs/react';
import { Edit2, Loader2, Plus, Search, ShieldCheck, Trash2 } from 'lucide-react';
import { type FormEvent, useState } from 'react';

type ManagedUser = Pick<User, 'id' | 'name' | 'email' | 'role' | 'created_at' | 'password_reset_requested_at'>;

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Kelola Pengguna', href: '/admin/users' },
];
const inputClass =
    'min-h-11 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none';

export default function UsersIndex({ users }: { users: ManagedUser[] }) {
    usePoll(30000, { only: ['users'] });
    const { auth } = usePage<SharedData>().props;
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<ManagedUser | null>(null);
    const [notice, setNotice] = useState('');
    const [confirmation, setConfirmation] = useState(false);
    const { delete: destroy, processing: deleting, errors: deleteErrors, clearErrors: clearDeleteErrors } = useForm({ user: '' });
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const closeModal = () => {
        if (processing || deleting) return;
        if (confirmation) {
            setConfirmation(false);
            clearDeleteErrors();
            return;
        }
        setIsModalOpen(false);
        setEditingUser(null);
        reset();
        clearErrors();
        clearDeleteErrors();
    };
    const openCreate = () => {
        setEditingUser(null);
        setConfirmation(false);
        reset();
        clearErrors();
        setIsModalOpen(true);
    };
    const openEdit = (user: ManagedUser) => {
        if (user.id === auth.user.id) return;
        setEditingUser(user);
        setConfirmation(false);
        clearDeleteErrors();
        clearErrors();
        setData({ name: user.name, email: user.email, password: '', password_confirmation: '' });
        setIsModalOpen(true);
    };
    const saveUser = () => {
        if (processing || deleting) return;
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setIsModalOpen(false);
                setConfirmation(false);
                setEditingUser(null);
                reset();
                setNotice(
                    editingUser
                        ? 'Informasi pengguna berhasil diperbarui.'
                        : 'Pengguna berhasil ditambahkan. Akun sudah dapat digunakan untuk masuk.',
                );
            },
            onError: () => {
                setConfirmation(false);
                reset('password', 'password_confirmation');
            },
        };
        if (editingUser) {
            put(route('admin.users.update', editingUser.id), options);
        } else {
            post(route('admin.users.store'), options);
        }
    };
    const query = search.trim().toLocaleLowerCase('id-ID');
    const filtered = users.filter((user) => `${user.name} ${user.email} ${user.role}`.toLocaleLowerCase('id-ID').includes(query));
    const pendingRequests = users.filter((user) => user.password_reset_requested_at && user.id !== auth.user.id).length;
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (processing || deleting) return;
        saveUser();
    };
    const deleteUser = () => {
        if (!editingUser || editingUser.id === auth.user.id || processing || deleting) return;
        destroy(route('admin.users.destroy', editingUser.id), {
            preserveScroll: true,
            onSuccess: () => {
                setConfirmation(false);
                setIsModalOpen(false);
                setEditingUser(null);
                reset();
                setNotice('Pengguna berhasil dihapus.');
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Pengguna" />
            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-400 uppercase">
                            Akses Administrator
                        </div>
                        <h1 className="text-2xl font-extrabold text-white">Kelola Pengguna</h1>
                        <p className="mt-1 text-sm text-slate-400">Tambah dan edit informasi akun admin portal.</p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-300"
                    >
                        <Plus className="size-4" /> Tambah Pengguna
                    </button>
                </div>
                {notice && (
                    <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-sm text-emerald-300">
                        {notice}
                    </p>
                )}
                {pendingRequests > 0 && (
                    <p
                        role="status"
                        className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-relaxed text-red-200"
                    >
                        <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-red-500" />
                        {pendingRequests} pengguna meminta bantuan ganti kata sandi. Buka Edit pada akun bertanda merah, lalu isi kata sandi baru.
                    </p>
                )}
                <div className="flex items-start gap-3 rounded-xl border border-cyan-500/20 bg-cyan-950/20 p-4 text-sm text-slate-300">
                    <ShieldCheck className="mt-0.5 size-5 shrink-0 text-cyan-400" />
                    <p>
                        Semua akun memiliki role <strong className="text-white">Admin</strong> dan dapat mengelola konten serta akun admin lainnya.
                        Untuk mengubah akun sendiri, buka Pengaturan Profil pada dropdown pengguna.
                    </p>
                </div>
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:flex-row sm:items-center">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            aria-label="Cari pengguna"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Cari nama, email, atau role..."
                            className={`${inputClass} pl-10`}
                        />
                    </div>
                    <p className="text-xs text-slate-400">{filtered.length} pengguna</p>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="border-b border-slate-800 bg-slate-950/40 text-xs text-slate-400 uppercase">
                            <tr>
                                <th scope="col" className="px-5 py-4">
                                    Nama
                                </th>
                                <th scope="col" className="px-5 py-4">
                                    Email
                                </th>
                                <th scope="col" className="px-5 py-4">
                                    Role
                                </th>
                                <th scope="col" className="px-5 py-4">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filtered.map((user) => (
                                <tr key={user.id} className={user.password_reset_requested_at ? 'bg-red-500/5' : undefined}>
                                    <td className="px-5 py-4 font-semibold text-white">
                                        {user.password_reset_requested_at && (
                                            <span
                                                className="mr-2 inline-block size-2 rounded-full bg-red-500"
                                                role="img"
                                                aria-label="Meminta ganti kata sandi"
                                                title="Meminta ganti kata sandi"
                                            />
                                        )}
                                        {user.name}
                                        {user.id === auth.user.id && <span className="ml-2 text-xs font-normal text-slate-400">(Anda)</span>}
                                        {user.password_reset_requested_at && (
                                            <span className="mt-1 block text-xs font-normal text-red-300">Meminta ganti kata sandi</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-4 break-all">{user.email}</td>
                                    <td className="px-5 py-4">
                                        <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                                            Admin
                                        </span>
                                    </td>
                                    <td className="px-5 py-4">
                                        {user.id === auth.user.id ? (
                                            <span className="text-xs text-slate-400">Edit melalui Pengaturan Profil</span>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => openEdit(user)}
                                                aria-label={`Edit pengguna ${user.name}`}
                                                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-cyan-300 hover:border-cyan-400 hover:bg-cyan-400/10"
                                            >
                                                <Edit2 className="size-3.5" /> Edit
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-5 py-10 text-center text-slate-400">
                                        Tidak ada pengguna yang sesuai pencarian.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <Dialog
                open={isModalOpen}
                onOpenChange={(open) => {
                    if (!open) closeModal();
                }}
            >
                <DialogContent className="left-[50vw] max-h-[90dvh] w-[calc(100vw_-_2rem)] overflow-y-auto rounded-2xl border-slate-700 bg-[#0a122a] text-white sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>{confirmation ? 'Hapus Pengguna?' : editingUser ? 'Edit Pengguna' : 'Tambah Pengguna'}</DialogTitle>
                        <DialogDescription className="text-slate-400">
                            {confirmation
                                ? 'Penghapusan akun tidak dapat dibatalkan.'
                                : editingUser
                                  ? 'Perbarui informasi akun admin.'
                                  : 'Buat akun admin baru.'}
                        </DialogDescription>
                    </DialogHeader>
                    {confirmation && (
                        <div className="space-y-5">
                            <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-200">
                                Akun admin <strong>{editingUser?.name}</strong> ({editingUser?.email}) akan dihapus dan tidak bisa masuk lagi. Tetap
                                ingin melanjutkan?
                            </p>
                            <InputError message={deleteErrors.user} />
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    autoFocus
                                    disabled={processing || deleting}
                                    onClick={closeModal}
                                    className="min-h-11 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 disabled:opacity-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    disabled={processing || deleting}
                                    onClick={deleteUser}
                                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-red-600 px-5 py-2 text-sm font-bold text-white hover:bg-red-500 disabled:opacity-50"
                                >
                                    {(processing || deleting) && <Loader2 className="size-4 animate-spin" />}Ok
                                </button>
                            </div>
                        </div>
                    )}
                    <form onSubmit={submit} hidden={confirmation} className="space-y-4">
                        {editingUser?.password_reset_requested_at && (
                            <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
                                Pengguna ini meminta bantuan ganti kata sandi. Isi kata sandi baru dan konfirmasinya. Notifikasi akan hilang setelah
                                kata sandi berhasil diganti.
                            </p>
                        )}
                        <div className="space-y-2">
                            <label htmlFor="user-name" className="text-sm font-medium">
                                Nama
                            </label>
                            <input
                                id="user-name"
                                name="name"
                                autoComplete="name"
                                value={data.name}
                                onChange={(event) => setData('name', event.target.value)}
                                required
                                maxLength={255}
                                className={inputClass}
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="user-email" className="text-sm font-medium">
                                Email
                            </label>
                            <input
                                id="user-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={data.email}
                                onChange={(event) => setData('email', event.target.value)}
                                required
                                maxLength={255}
                                className={inputClass}
                            />
                            <InputError message={errors.email} />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="user-password" className="text-sm font-medium">
                                Kata Sandi
                            </label>
                            <input
                                id="user-password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                value={data.password}
                                onChange={(event) => setData('password', event.target.value)}
                                required={!editingUser}
                                minLength={8}
                                maxLength={72}
                                aria-describedby="user-password-help"
                                className={inputClass}
                            />
                            <p id="user-password-help" className="text-xs text-slate-400">
                                {editingUser
                                    ? 'Kosongkan jika tidak ingin mengganti kata sandi. Minimal 8 karakter untuk kata sandi baru.'
                                    : 'Minimal 8 karakter.'}
                            </p>
                            <InputError message={errors.password} />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="user-password-confirmation" className="text-sm font-medium">
                                Konfirmasi Kata Sandi
                            </label>
                            <input
                                id="user-password-confirmation"
                                name="password_confirmation"
                                type="password"
                                autoComplete="new-password"
                                value={data.password_confirmation}
                                onChange={(event) => setData('password_confirmation', event.target.value)}
                                required={!editingUser || data.password.length > 0}
                                minLength={8}
                                maxLength={72}
                                className={inputClass}
                            />
                            <InputError message={errors.password_confirmation} />
                        </div>
                        {editingUser && editingUser.id !== auth.user.id && (
                            <div className="border-t border-slate-800 pt-4">
                                <button
                                    type="button"
                                    disabled={processing || deleting}
                                    onClick={() => {
                                        clearDeleteErrors();
                                        setConfirmation(true);
                                    }}
                                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-red-500/40 px-4 py-2 text-sm font-semibold text-red-300 hover:bg-red-500/10 disabled:opacity-50"
                                >
                                    <Trash2 className="size-4" /> Hapus Pengguna
                                </button>
                            </div>
                        )}
                        <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
                            <button
                                type="button"
                                disabled={processing}
                                onClick={closeModal}
                                className="min-h-11 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 disabled:opacity-50"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
                            >
                                {processing && <Loader2 className="size-4 animate-spin" />}Simpan Pengguna
                            </button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
