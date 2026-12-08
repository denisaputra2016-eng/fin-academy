"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Cpu,
  Gamepad2,
  MapPin,
  Megaphone,
  Presentation,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import { BRAND } from "@/lib/data";

interface ContentCard {
  id: string;
  pilar: string;
  title: string;
  badge: string;
  headline: string;
  subline: string;
  points: string[];
  cta: string;
  gradient: string;
  caption: string;
}

const SOCIAL_CONTENTS: ContentCard[] = [
  {
    id: "konten-1",
    pilar: "Pilar 1: Edukasi",
    title: "Kenapa Anak TK–SMP Perlu Coding?",
    badge: "EDUKASI ORANG TUA",
    headline: "Coding Bukan Cuma Soal Jadi Programmer!",
    subline:
      "3 Manfaat Computational Thinking untuk Anak Sejak Dini:",
    points: [
      "1. Melatih logika & pemecahan masalah terstruktur",
      "2. Mengubah anak dari penikmat gadget jadi pencipta karya",
      "3. Menumbuhkan kreativitas & mental pantang menyerah (debugging)",
    ],
    cta: "Simpan & Bagikan ke Ayah/Bunda Lainnya!",
    gradient: "from-blue-600 via-blue-700 to-indigo-900",
    caption: `Tahukah Ayah & Bunda? Belajar coding sejak TK–SMP bukan berarti memaksa anak langsung bekerja di depan layar, melainkan melatih Computational Thinking: cara berpikir logis, runtut, dan kreatif dalam memecahkan masalah.\n\nDi FIN Academy (Taman Krakatau, Serang & Online), anak belajar lewat permainan, proyek game, website, hingga IoT yang seru!\n\nYuk coba GRATIS 1x Trial Class via link di bio.\n\n#FINAcademy #CodingAnak #KursusCodingSerang #TamanKrakatau #ComputationalThinking #ParentingDigital`,
  },
  {
    id: "konten-2",
    pilar: "Pilar 2: Showcase / Di Balik Layar",
    title: "1 Bulan = 1 Karya Nyata Siswa",
    badge: "PROJECT SHOWCASE",
    headline: "Dari Bermain Logika Jadi Karya Nyata!",
    subline:
      "Intip proyek bulanan siswa FIN Academy (Offline Taman Krakatau & Online):",
    points: [
      "Little Coder (TK–SD 1): Animasi Cerita Robot di ScratchJr",
      "Junior Coder (SD 2–6): Game Tangkap Buah & LED IoT Otomatis",
      "Teen Developer (SMP): Aplikasi Python & Smart Room IoT",
    ],
    cta: "Pantau Progress & Karya Anak Langsung di Web Portal!",
    gradient: "from-slate-900 via-blue-950 to-indigo-950",
    caption: `Bukan sekadar teori di kertas! Di FIN Academy, setiap bulan siswa menghasilkan 1 karya nyata — mulai dari animasi interaktif, game 2D, halaman web HTML, skrip Python/C++/Java, hingga rangkaian sensor IoT.\n\nOrang tua juga bisa memantau Level, XP, Badge, dan catatan mentor langsung lewat Portal Progress di website kami.\n\n#ProjectBasedLearning #CodingForKids #KursusIoTSerang #FINAcademy #SerangBanten`,
  },
  {
    id: "konten-3",
    pilar: "Pilar 3: Promosi / Soft Selling",
    title: "3 Jenjang Program + Free Trial Rp 0",
    badge: "PENDAFTARAN DIBUKA",
    headline: "Pilih Kelas Coding Sesuai Usia Anak!",
    subline: "Tersedia Offline Taman Krakatau & Online Live Zoom:",
    points: [
      "Little Coder (TK–SD 1) — Mulai Rp250rb/bln",
      "Junior Coder (SD 2–6) — Mulai Rp300rb/bln",
      "Teen Developer (SMP) — Mulai Rp350rb/bln",
    ],
    cta: "Daftar Free Trial Gratis Rp 0 Sekarang!",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    caption: `Masih bingung pilih kelas coding yang pas untuk si kecil? Coba GRATIS 1x sesi Trial Class dulu di FIN Academy!\n\nTersedia 3 jenjang usia (TK–SMP), kelas kecil maks 6 anak, bilingual & gamifikasi, serta bebas pilih Offline di Taman Krakatau (Kab. Serang) atau Online Live Zoom.\n\nDaftar langsung di website kami atau klik link di bio @finacademy.id!\n\n#LesCodingSerang #KursusAnakSerang #Cilegon #TamanKrakatau #FINAcademy`,
  },
];

export default function StudioKontenPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const adCopyText = `PRIMARY TEXT:\nAyah & Bunda di sekitar Taman Krakatau, Serang, & Cilegon!\nIngin anak lebih produktif saat pegang gadget? Yuk arahkan minatnya ke Coding, Computational Thinking, & IoT di FIN Academy!\n\n✅ 3 Jenjang: TK–SD 1, SD 2–6, dan SMP (Scratch, HTML, Python, C++, Java, IoT)\n✅ 1 Bulan = 1 Karya Nyata + Laporan Progress di Website\n✅ Bisa Offline (Taman Krakatau) atau Online Live Zoom\n✅ GRATIS 1x Sesi Trial Class (Rp 0)!\n\nKlik "Daftar Sekarang" untuk amankan slot minggu ini!\n\nHEADLINE: Gratis Trial Class Coding & IoT Anak TK–SMP\nDESCRIPTION: Offline Taman Krakatau, Serang & Online Live Zoom`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Landing Page
            </Link>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">
                Studio Konten Media Sosial &amp; Meta Ads
              </h1>
              <p className="text-xs text-slate-500">
                Deliverable Unit: Membuat Materi Konten Iklan (3 Konten Medsos
                + 1 Konten Iklan Meta Ads)
              </p>
            </div>
          </div>
          <Link
            href="/presentasi"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            <Presentation className="h-4 w-4" />
            Buka Slide Portofolio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
        {/* BAGIAN 1: 3 KONTEN MEDIA SOSIAL */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-extrabold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                3 PILAR KONTEN INSTAGRAM &amp; FACEBOOK ({BRAND.instagram})
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                Contoh Konten Media Sosial FIN Academy
              </h2>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {SOCIAL_CONTENTS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg"
              >
                {/* Visual Feed 4:5 Mockup */}
                <div
                  className={`relative flex aspect-[4/5] flex-col justify-between bg-gradient-to-br ${item.gradient} p-6 text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-extrabold tracking-wider backdrop-blur-sm">
                      {item.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-white/90">
                      {BRAND.instagram}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-extrabold leading-snug">
                      {item.headline}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-white/90">
                      {item.subline}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="rounded-xl bg-black/25 px-3 py-2 text-xs font-semibold backdrop-blur-sm"
                        >
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white px-4 py-2.5 text-center text-xs font-extrabold text-slate-900 shadow-md">
                    {item.cta}
                  </div>
                </div>

                {/* Caption & Copy */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {item.pilar}
                    </div>
                    <h4 className="mt-1 font-extrabold text-slate-900">
                      {item.title}
                    </h4>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 font-sans text-xs leading-relaxed text-slate-600">
                      {item.caption}
                    </pre>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.caption)}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        Caption Tersalin!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Salin Caption &amp; Hashtag
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BAGIAN 2: 1 KONTEN IKLAN META ADS & STRATEGI */}
        <section className="rounded-3xl border border-blue-200 bg-white p-6 shadow-xl sm:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
                <Megaphone className="h-3.5 w-3.5" />
                1 KONTEN IKLAN &amp; STRATEGI KAMPANYE META ADS
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                Kampanye: Free Trial Coding Anak Taman Krakatau &amp; Online
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("meta-ad", adCopyText)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              {copiedId === "meta-ad" ? (
                <>
                  <Check className="h-4 w-4" />
                  Teks Iklan Tersalin!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Salin Copywriting Meta Ads
                </>
              )}
            </button>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Mockup Ad Creative */}
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <div className="flex items-center gap-3 p-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-900">
                    FIN Academy Indonesia
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Bersponsor • Taman Krakatau, Serang
                  </div>
                </div>
              </div>

              <div className="px-4 pb-3 text-xs leading-relaxed text-slate-700">
                Ayah &amp; Bunda di Taman Krakatau, Serang &amp; Cilegon! Anak
                sering main HP? Yuk arahkan jadi pencipta Game, Web &amp; IoT
                lewat <strong>Free Trial Coding Rp 0</strong> di FIN Academy!
              </div>

              <div className="relative bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 p-6 text-white">
                <span className="inline-block rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold text-slate-950">
                  KUOTA TERBATAS MINGGU INI
                </span>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight">
                  GRATIS 1x Trial Class Coding &amp; IoT Anak (TK–SMP)
                </h3>
                <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] font-bold">
                  <div className="rounded-xl bg-white/10 p-2 text-center">
                    <Gamepad2 className="mx-auto mb-1 h-4 w-4 text-amber-300" />
                    Scratch &amp; Game
                  </div>
                  <div className="rounded-xl bg-white/10 p-2 text-center">
                    <Code2 className="mx-auto mb-1 h-4 w-4 text-cyan-300" />
                    Python / HTML
                  </div>
                  <div className="rounded-xl bg-white/10 p-2 text-center">
                    <Cpu className="mx-auto mb-1 h-4 w-4 text-emerald-300" />
                    Sensor IoT
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-4">
                <div>
                  <div className="text-[10px] font-semibold uppercase text-slate-400">
                    FINACADEMY.VERCEL.APP
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">
                    Daftar Free Trial Coding Anak Rp 0
                  </div>
                </div>
                <Link
                  href="/#trial"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-extrabold text-white"
                >
                  Daftar Sekarang
                </Link>
              </div>
            </div>

            {/* Rincian Strategi Meta Ads */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-blue-700">
                  <Target className="h-4 w-4" />
                  1. Strategi Kampanye Periklanan
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  <li>
                    • <strong>Objective:</strong> Traffic / Leads (Conversions)
                    mengarah ke Landing Page <code>/#trial</code> &amp;{" "}
                    <code>/#program</code>
                  </li>
                  <li>
                    • <strong>Anggaran Uji Coba:</strong> Rp30.000 – Rp50.000 /
                    hari (7 hari = Rp210rb–Rp350rb)
                  </li>
                  <li>
                    • <strong>KPI Utama:</strong> CTR &ge; 1,5%, CPC &le;
                    Rp2.000, Cost per Trial Lead &le; Rp25.000
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-amber-700">
                  <MapPin className="h-4 w-4" />
                  2. Strategi Pemilihan Media, Saluran &amp; Audiens
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  <li>
                    • <strong>Lokasi:</strong> Taman Krakatau, Kec.
                    Waringinkurung, Kab. Serang (+ radius 15 km mencakup
                    Cilegon &amp; Kota Serang)
                  </li>
                  <li>
                    • <strong>Demografi:</strong> Orang Tua usia 27–45 tahun
                    (memiliki anak usia 5–15 tahun)
                  </li>
                  <li>
                    • <strong>Interest:</strong> Parenting, Pendidikan Anak,
                    Sekolah Swasta/IT, Teknologi &amp; Robotika
                  </li>
                  <li>
                    • <strong>Placement:</strong> Instagram Feed, Instagram
                    Reels/Stories, dan Facebook Feed
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-700">
                  <Rocket className="h-4 w-4" />
                  3. Strategi Konten Iklan (Hook – Value – CTA)
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  <li>
                    • <strong>Hook:</strong> Masalah umum orang tua (&ldquo;Anak
                    sering main HP? Arahkan jadi pencipta game &amp; IoT&rdquo;)
                  </li>
                  <li>
                    • <strong>Value:</strong> 1 Bulan = 1 Karya, Offline Taman
                    Krakatau / Online Zoom, Laporan Web
                  </li>
                  <li>
                    • <strong>CTA:</strong> Low-friction offer (&ldquo;Gratis 1x
                    Trial Class Rp 0&rdquo;)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
