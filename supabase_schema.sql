-- ==============================================================================
-- DDL Script untuk Supabase (PostgreSQL) - Persandian Portal Jatim
-- Jalankan skrip ini di SQL Editor dashboard Supabase Anda
-- ==============================================================================

-- 1. Tabel Arsip Bedah Ruang Siber (Webinar Episodes)
CREATE TABLE IF NOT EXISTS public.webinar_episodes (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    edition_roman VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    date VARCHAR(100) NOT NULL,
    theme TEXT NOT NULL,
    speaker VARCHAR(255) NOT NULL,
    mc VARCHAR(255),
    moderator VARCHAR(255),
    core_note TEXT NOT NULL,
    thumbnail_url TEXT NOT NULL,
    recording_url TEXT,
    materials_url TEXT,
    certificate_url TEXT,
    topics JSONB DEFAULT '[]'::jsonb,
    "order" INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabel Berita & Prestasi Bidang Persandian
CREATE TABLE IF NOT EXISTS public.achievements (
    id BIGSERIAL PRIMARY KEY,
    image_url TEXT NOT NULL,
    image_urls JSONB,
    description TEXT NOT NULL,
    posted_at DATE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexing untuk pencarian cepat
CREATE INDEX IF NOT EXISTS idx_webinar_title ON public.webinar_episodes(title);
CREATE INDEX IF NOT EXISTS idx_webinar_date ON public.webinar_episodes(date);
CREATE INDEX IF NOT EXISTS achievements_posted_at_id_index ON public.achievements(posted_at, id);

-- Aktifkan Row Level Security (RLS) jika diinginkan, atau beri akses public read
ALTER TABLE public.webinar_episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- Policy read untuk publik (siapa pun bisa membaca konten publik)
CREATE POLICY "Allow public read webinar_episodes" ON public.webinar_episodes
    FOR SELECT USING (true);

CREATE POLICY "Allow public read achievements" ON public.achievements
    FOR SELECT USING (true);

-- Policy write untuk authenticated user / service role
CREATE POLICY "Allow auth all webinar_episodes" ON public.webinar_episodes
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Allow auth all achievements" ON public.achievements
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- 3. Tabel Regulasi SOTK & Kebijakan Keamanan Siber
CREATE TABLE IF NOT EXISTS public.regulations (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    badge VARCHAR(255) NOT NULL,
    file_meta VARCHAR(255),
    key_points_title VARCHAR(255),
    key_points JSON NOT NULL,
    file_url TEXT NOT NULL,
    download_label VARCHAR(255) NOT NULL,
    is_regional BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

ALTER TABLE public.regulations ENABLE ROW LEVEL SECURITY;
CREATE POLICY regulations_public_read ON public.regulations
    FOR SELECT USING (true);
