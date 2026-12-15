import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { type BreadcrumbItem } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, useForm } from '@inertiajs/react';
import { type FormEventHandler } from 'react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Pengaturan Kata Sandi', href: '/settings/password' }];

export default function Password() {
    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({ password: '', password_confirmation: '' });
    const updatePassword: FormEventHandler = (event) => {
        event.preventDefault();
        put(route('password.update'), { preserveScroll: true, onSuccess: () => reset(), onError: () => reset() });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pengaturan Kata Sandi" />
            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall title="Ubah Kata Sandi" description="Masukkan kata sandi baru beserta konfirmasinya." />
                    <form onSubmit={updatePassword} className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="password">Kata Sandi Baru</Label>
                            <Input
                                id="password"
                                value={data.password}
                                onChange={(event) => setData('password', event.target.value)}
                                type="password"
                                autoComplete="new-password"
                                placeholder="Minimal 8 karakter"
                                required
                                minLength={8}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.password} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password_confirmation">Konfirmasi Kata Sandi</Label>
                            <Input
                                id="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(event) => setData('password_confirmation', event.target.value)}
                                type="password"
                                autoComplete="new-password"
                                placeholder="Ulangi kata sandi baru"
                                required
                                minLength={8}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.password_confirmation} />
                        </div>
                        <div className="flex items-center gap-4">
                            <Button disabled={processing}>Simpan Kata Sandi</Button>
                            <Transition
                                show={recentlySuccessful}
                                enter="transition ease-in-out"
                                enterFrom="opacity-0"
                                leave="transition ease-in-out"
                                leaveTo="opacity-0"
                            >
                                <p role="status" className="text-sm text-emerald-600 dark:text-emerald-400">
                                    Kata sandi tersimpan.
                                </p>
                            </Transition>
                        </div>
                    </form>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
