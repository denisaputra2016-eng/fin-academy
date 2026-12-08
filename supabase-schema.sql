-- ==========================================================
-- FIN ACADEMY — SUPABASE DATABASE SCHEMA & SEED DATA
-- Jalankan script ini di Supabase SQL Editor
-- ==========================================================

-- 1. Tabel Program Kursus
CREATE TABLE IF NOT EXISTS public.programs (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  age_range TEXT NOT NULL,
  grade_level TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  topics TEXT[] NOT NULL DEFAULT '{}',
  monthly_price INTEGER NOT NULL,
  term_price INTEGER NOT NULL,
  sessions_per_month INTEGER NOT NULL DEFAULT 4,
  duration_minutes INTEGER NOT NULL DEFAULT 90,
  badge_color TEXT NOT NULL DEFAULT 'blue',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabel Orders / Pendaftaran Paket Kursus (Checkout)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_code TEXT UNIQUE NOT NULL,
  program_id TEXT NOT NULL REFERENCES public.programs(id),
  program_name TEXT NOT NULL,
  package_type TEXT NOT NULL CHECK (package_type IN ('monthly', 'term')),
  learning_mode TEXT NOT NULL CHECK (learning_mode IN ('offline', 'online')),
  schedule_pref TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT,
  student_name TEXT NOT NULL,
  student_age INTEGER NOT NULL,
  student_grade TEXT NOT NULL,
  notes TEXT,
  total_amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_payment',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabel Booking Free Trial Class
CREATE TABLE IF NOT EXISTS public.trial_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_code TEXT UNIQUE NOT NULL,
  parent_name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  student_name TEXT NOT NULL,
  student_grade TEXT NOT NULL,
  program_interest TEXT NOT NULL,
  learning_mode TEXT NOT NULL CHECK (learning_mode IN ('offline', 'online')),
  preferred_day TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Tabel Laporan Perkembangan Siswa (Portal Orang Tua)
CREATE TABLE IF NOT EXISTS public.student_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_code TEXT UNIQUE NOT NULL,
  student_name TEXT NOT NULL,
  program_name TEXT NOT NULL,
  learning_mode TEXT NOT NULL,
  current_level INTEGER NOT NULL DEFAULT 1,
  xp_points INTEGER NOT NULL DEFAULT 0,
  badges TEXT[] NOT NULL DEFAULT '{}',
  month_label TEXT NOT NULL,
  project_title TEXT NOT NULL,
  project_summary TEXT NOT NULL,
  mentor_note TEXT NOT NULL,
  attendance_rate INTEGER NOT NULL DEFAULT 100,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Aktifkan Row Level Security (RLS)
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trial_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_progress ENABLE ROW LEVEL SECURITY;

-- Kebijakan RLS untuk akses publik Landing Page (Baca katalog & progress, Tambah order & trial)
DROP POLICY IF EXISTS "Public read programs" ON public.programs;
CREATE POLICY "Public read programs" ON public.programs FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert orders" ON public.orders;
CREATE POLICY "Public insert orders" ON public.orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public read own order by invoice" ON public.orders;
CREATE POLICY "Public read own order by invoice" ON public.orders FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert trial bookings" ON public.trial_bookings;
CREATE POLICY "Public insert trial bookings" ON public.trial_bookings FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public read student progress" ON public.student_progress;
CREATE POLICY "Public read student progress" ON public.student_progress FOR SELECT USING (true);

-- Seed Data 3 Program Utama FIN Academy
INSERT INTO public.programs (id, slug, name, age_range, grade_level, tagline, description, topics, monthly_price, term_price, sessions_per_month, duration_minutes, badge_color)
VALUES
  (
    'little-coder',
    'little-coder',
    'Little Coder',
    '5 – 7 Tahun',
    'TK – SD Kelas 1',
    'Computational Thinking & Visual Block Coding',
    'Mengenalkan logika berpikir komputasional melalui permainan interaktif, puzzle logika, dan visual block coding ramah anak tanpa membaca teks rumit.',
    ARRAY['Computational Thinking', 'Unplugged Logic Games', 'ScratchJr Visual Coding', 'Interactive Storytelling'],
    250000,
    690000,
    4,
    90,
    'amber'
  ),
  (
    'junior-coder',
    'junior-coder',
    'Junior Coder',
    '8 – 11 Tahun',
    'SD Kelas 2 – 6',
    'Game Creation, Web HTML & Dasar IoT',
    'Anak belajar membangun game sendiri dengan Scratch, merancang halaman web pertama dengan HTML/CSS, dan merakit proyek sensor IoT sederhana.',
    ARRAY['Scratch Game Design', 'HTML & CSS Dasar', 'Dasar IoT & Micro:bit/Arduino', 'Logic & Debugging'],
    300000,
    825000,
    4,
    90,
    'blue'
  ),
  (
    'teen-developer',
    'teen-developer',
    'Teen Developer',
    '12 – 15 Tahun',
    'SMP Kelas 7 – 9',
    'Python, C++, Java & Smart IoT Project',
    'Pemrograman berbasis teks standar industri untuk remaja SMP: membangun aplikasi logika dengan Python/C++/Java, website interaktif, dan proyek Smart IoT.',
    ARRAY['Python Programming', 'C++ & Java Fundamentals', 'HTML/CSS/JS Web Dev', 'Smart IoT & Sensor Project'],
    350000,
    950000,
    4,
    90,
    'indigo'
  )
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  monthly_price = EXCLUDED.monthly_price,
  term_price = EXCLUDED.term_price,
  topics = EXCLUDED.topics;

-- Seed Data Contoh Laporan Progress Anak (untuk Demo Portal Orang Tua)
INSERT INTO public.student_progress (student_code, student_name, program_name, learning_mode, current_level, xp_points, badges, month_label, project_title, project_summary, mentor_note, attendance_rate)
VALUES
  (
    'FIN-2026-001',
    'Rafa Pratama',
    'Junior Coder (SD 2–6)',
    'Offline - Taman Krakatau',
    3,
    1250,
    ARRAY['Logic Explorer', 'Game Creator', 'IoT Starter'],
    'Bulan 2 (4 Pertemuan)',
    'Game Tangkap Buah & Lampu Lalu Lintas Mini',
    'Rafa berhasil membuat game 2D di Scratch dengan sistem skor dan merangkai LED lalu lintas otomatis menggunakan sensor tombol.',
    'Rafa sangat antusias saat sesi praktik IoT dan mulai terbiasa melakukan debugging mandiri tanpa takut salah.',
    100
  ),
  (
    'FIN-2026-002',
    'Aisyah Putri',
    'Teen Developer (SMP)',
    'Online - Zoom Interactive',
    4,
    1840,
    ARRAY['Python Ninja', 'Web Builder', 'Clean Code'],
    'Bulan 3 (12 Pertemuan)',
    'Kalkulator Pintar Python & Web Profil Pribadi',
    'Aisyah menyelesaikan skrip Python dengan perulangan & fungsi serta mempublikasikan halaman web HTML pertamanya.',
    'Pemahaman algoritma percabangan dan struktur kode Aisyah sangat baik. Siap lanjut ke modul C++ & Smart IoT.',
    100
  ),
  (
    'FIN-2026-003',
    'Kenzo Wijaya',
    'Little Coder (TK–SD 1)',
    'Offline - Taman Krakatau',
    2,
    780,
    ARRAY['Pattern Master', 'Storyteller'],
    'Bulan 1 (4 Pertemuan)',
    'Animasi Petualangan Robot Ramah',
    'Kenzo menyusun urutan blok gerak dan suara di ScratchJr untuk menceritakan robot yang membantu membersihkan taman.',
    'Fokus dan kemampuan menyusun urutan langkah (sequencing) Kenzo meningkat pesat.',
    100
  )
ON CONFLICT (student_code) DO NOTHING;
