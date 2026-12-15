// Components
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <AuthLayout title="Lupa Kata Sandi" description="Masukkan email akun Anda untuk meminta bantuan penggantian kata sandi kepada admin lain.">
            <Head title="Lupa Kata Sandi - Admin Persandian Starter-Kit" />

            {status && <div className="mb-4 text-center text-sm font-medium text-green-600">{status}</div>}

            <div className="space-y-6">
                <form onSubmit={submit}>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Alamat Email</Label>
                        <Input
                            id="email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            required
                            value={data.email}
                            autoFocus
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="email@example.com"
                        />

                        <InputError message={errors.email} />
                    </div>

                    <div className="my-6 flex items-center justify-start">
                        <Button className="h-auto min-h-11 w-full px-3 py-3 text-center whitespace-normal" disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            Kirim Permintaan Ganti Kata Sandi
                        </Button>
                    </div>
                </form>

                <p className="text-center text-sm leading-relaxed text-blue-100">
                    Permintaan akan muncul di Kelola Pengguna. Hubungi admin lain untuk mendapatkan kata sandi baru setelah akun Anda diperbarui.
                </p>

                <div className="text-muted-foreground space-x-1 text-center text-sm">
                    <span>Kembali ke</span>
                    <TextLink href={route('login')}>halaman login</TextLink>
                </div>
            </div>
        </AuthLayout>
    );
}
