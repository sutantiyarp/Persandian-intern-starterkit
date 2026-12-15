import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, LockKeyhole, Mail } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout title="Masuk ke Portal" description="Gunakan akun administrator Anda untuk melanjutkan">
            <Head title="Masuk - Admin Persandian Starter-Kit" />

            <form className="flex flex-col gap-5" onSubmit={submit}>
                <div className="grid gap-4">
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
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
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
                                tabIndex={2}
                                autoComplete="current-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="KATA SANDI"
                                className="h-12 border-blue-100/75 bg-transparent pl-11 text-white placeholder:text-blue-100/70 focus-visible:border-white focus-visible:ring-1 focus-visible:ring-white"
                            />
                        </div>
                        <InputError message={errors.password} />
                    </div>

                    <div className="flex items-center justify-between gap-4 text-sm">
                        <div className="flex items-center gap-2.5">
                            <Checkbox
                                id="remember"
                                name="remember"
                                tabIndex={3}
                                checked={data.remember}
                                onCheckedChange={(checked) => setData('remember', checked === true)}
                                className="size-4 border-blue-100/75 bg-transparent text-[#2048c6] data-[state=checked]:border-white data-[state=checked]:bg-white"
                            />
                            <Label htmlFor="remember" className="text-blue-50">
                                Ingat saya
                            </Label>
                        </div>
                        {canResetPassword && (
                            <TextLink href={route('password.request')} className="text-blue-50 decoration-blue-100/70 hover:text-white" tabIndex={5}>
                                Lupa kata sandi?
                            </TextLink>
                        )}
                    </div>

                    <Button
                        type="submit"
                        className="mt-3 h-12 w-full bg-white font-bold tracking-wide text-[#244bc8] hover:bg-blue-50"
                        tabIndex={4}
                        disabled={processing}
                    >
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        MASUK
                    </Button>
                </div>

                <div className="text-center text-sm text-blue-100">Untuk membuat akun, hubungi admin.</div>
            </form>

            {status && <div className="mt-5 text-center text-sm font-medium text-emerald-100">{status}</div>}
        </AuthLayout>
    );
}
