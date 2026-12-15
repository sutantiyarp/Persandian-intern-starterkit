type UploadDirectory = 'achievements' | 'webinars';

interface SignedUploadResponse {
    signed_url: string;
    public_url: string;
}

const supportedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
const supportedExtensions = ['jpg', 'jpeg', 'png', 'webp'];
const maximumImageSize = 5 * 1024 * 1024;

function csrfToken(): string | undefined {
    const cookie = document.cookie.split('; ').find((item) => item.startsWith('XSRF-TOKEN='));

    return cookie ? decodeURIComponent(cookie.split('=').slice(1).join('=')) : undefined;
}

async function jsonResponse(response: Response): Promise<Record<string, unknown> | null> {
    try {
        return (await response.json()) as Record<string, unknown>;
    } catch {
        return null;
    }
}

export async function uploadImageToSupabase(file: File, directory: UploadDirectory): Promise<string> {
    const extension = file.name.split('.').pop()?.toLowerCase();

    if (!extension || !supportedExtensions.includes(extension) || !supportedMimeTypes.includes(file.type)) {
        throw new Error('Gunakan file gambar berformat JPG, PNG, atau WebP.');
    }

    if (file.size > maximumImageSize) {
        throw new Error('Ukuran gambar maksimal 5 MB.');
    }

    const token = csrfToken();
    const signedUploadResponse = await fetch('/admin/storage/signed-upload', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            ...(token ? { 'X-XSRF-TOKEN': token } : {}),
        },
        body: JSON.stringify({
            directory,
            extension,
            mime_type: file.type,
            size: file.size,
        }),
    });
    const signedUpload = await jsonResponse(signedUploadResponse);

    if (!signedUploadResponse.ok || !signedUpload) {
        throw new Error(typeof signedUpload?.message === 'string' ? signedUpload.message : 'Tidak dapat menyiapkan unggahan gambar.');
    }

    const { signed_url: signedUrl, public_url: publicUrl } = signedUpload as unknown as SignedUploadResponse;
    if (typeof signedUrl !== 'string' || typeof publicUrl !== 'string') {
        throw new Error('URL unggahan gambar tidak valid.');
    }

    const uploadResponse = await fetch(signedUrl, {
        method: 'PUT',
        headers: {
            'Content-Type': file.type,
            'x-upsert': 'false',
        },
        body: file,
    });

    if (!uploadResponse.ok) {
        throw new Error('Gambar gagal diunggah ke Supabase Storage. Periksa koneksi lalu coba lagi.');
    }

    return publicUrl;
}
