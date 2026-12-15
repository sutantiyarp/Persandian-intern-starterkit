import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

type RegisterForm = {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
};

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout title="Daftar Akun" description="Buat akun untuk mengakses panel administrator">
            <Head title="Daftar - Portal Persandian" />
            <form className="flex flex-col gap-5" onSubmit={submit}>
                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name" className="sr-only">
                            Nama lengkap
                        </Label>
                        <div className="relative">
                            <UserRound className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-blue-100/80" />
                            <Input
                                id="name"
                                type="text"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                disabled={processing}
                                placeholder="NAMA LENGKAP"
                                className="h-12 border-blue-100/75 bg-transparent pl-11 text-white placeholder:text-blue-100/70 focus-visible:border-white focus-visible:ring-1 focus-visible:ring-white"
                            />
                        </div>
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email" className="sr-only">
                            Email
                        </Label>
                        <div className="relative">
                            <Mail className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-blue-100/80" />
                            <Input
                                id="email"
                                type="email"
                                required
                                tabIndex={2}
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                disabled={processing}
                                placeholder="EMAIL"
                                className="h-12 border-blue-100/75 bg-transparent pl-11 text-white placeholder:text-blue-100/70 focus-visible:border-white focus-visible:ring-1 focus-visible:ring-white"
                            />
                        </div>
                        <InputError message={errors.email} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password" className="sr-only">
                            Kata sandi
                        </Label>
                        <div className="relative">
                            <LockKeyhole className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-blue-100/80" />
                            <Input
                                id="password"
                                type="password"
                                required
                                tabIndex={3}
                                autoComplete="new-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                disabled={processing}
                                placeholder="KATA SANDI"
                                className="h-12 border-blue-100/75 bg-transparent pl-11 text-white placeholder:text-blue-100/70 focus-visible:border-white focus-visible:ring-1 focus-visible:ring-white"
                            />
                        </div>
                        <InputError message={errors.password} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password_confirmation" className="sr-only">
                            Konfirmasi kata sandi
                        </Label>
                        <div className="relative">
                            <LockKeyhole className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-blue-100/80" />
                            <Input
                                id="password_confirmation"
                                type="password"
                                required
                                tabIndex={4}
                                autoComplete="new-password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                disabled={processing}
                                placeholder="KONFIRMASI KATA SANDI"
                                className="h-12 border-blue-100/75 bg-transparent pl-11 text-white placeholder:text-blue-100/70 focus-visible:border-white focus-visible:ring-1 focus-visible:ring-white"
                            />
                        </div>
                        <InputError message={errors.password_confirmation} />
                    </div>

                    <Button
                        type="submit"
                        className="mt-3 h-12 w-full bg-white font-bold tracking-wide text-[#244bc8] hover:bg-blue-50"
                        tabIndex={5}
                        disabled={processing}
                    >
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        DAFTAR
                    </Button>
                </div>

                <div className="text-center text-sm text-blue-100">
                    Sudah memiliki akun?{' '}
                    <TextLink href={route('login')} tabIndex={6} className="font-semibold text-white decoration-blue-100/70">
                        Masuk
                    </TextLink>
                </div>
            </form>
        </AuthLayout>
    );
}
