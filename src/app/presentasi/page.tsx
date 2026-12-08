"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  FileSpreadsheet,
  Gamepad2,
  Globe,
  Share2,
  Layers,
  Leaf,
  Link2,
  MapPin,
  Megaphone,
  MonitorPlay,
  Printer,
  Rocket,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { BRAND, formatRupiah, PROGRAMS } from "@/lib/data";

interface PortfolioLinks {
  gform1: string;
  gform2: string;
  spreadsheet: string;
  instagram: string;
  facebook: string;
  metaAds: string;
  googleBusiness: string;
  landingPage: string;
}

const DEFAULT_LINKS: PortfolioLinks = {
  gform1: "https://forms.gle/fin-academy-survei-pasar",
  gform2: "https://forms.gle/fin-academy-uji-produk",
  spreadsheet: "https://docs.google.com/spreadsheets/d/fin-academy-riset",
  instagram: "https://instagram.com/finacademy.id",
  facebook: "https://facebook.com/finacademy.id",
  metaAds: "https://adsmanager.facebook.com",
  googleBusiness: "https://maps.google.com/?q=Taman+Krakatau+Serang+Banten",
  landingPage: "/",
};

const SLIDE_TITLES = [
  "1. Cover",
  "2. Tentang Kami",
  "3. Makna Brand & Logo",
  "4. Survei Pasar (GForm 1)",
  "5. Analisis Kompetitor",
  "6. Analisis Pasar & SWOT",
  "7. Business Model Canvas",
  "8. Rancangan Produk",
  "9. Detail Kurikulum",
  "10. Uji Produk (GForm 2)",
  "11. Landing Page & Checkout",
  "12. Konten Marketing",
  "13. Google Profil Bisnis",
  "14. Analisis Media Sosial",
  "15. Alur Proses & Lingkungan",
  "16. Meta Ads & Penutup",
];

export default function PresentasiPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [showLinkConfig, setShowLinkConfig] = useState(false);
  const [links, setLinks] = useState<PortfolioLinks>(DEFAULT_LINKS);

  useEffect(() => {
    const saved = localStorage.getItem("fin_academy_portfolio_links");
    if (saved) {
      try {
        setLinks({ ...DEFAULT_LINKS, ...JSON.parse(saved) });
      } catch {
        // ignore invalid json
      }
    }
  }, []);

  const updateLink = (key: keyof PortfolioLinks, value: string) => {
    const next = { ...links, [key]: value };
    setLinks(next);
    localStorage.setItem("fin_academy_portfolio_links", JSON.stringify(next));
  };

  const handlePrintPdf = () => {
    setShowAll(true);
    setTimeout(() => {
      window.print();
    }, 200);
  };

  const slides = [
    // SLIDE 1: COVER
    <div
      key="s1"
      className="print-slide relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-10 text-white shadow-2xl"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-400/25 blur-3xl" />
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-amber-300/40 bg-amber-400/20 px-4 py-1.5 text-xs font-extrabold tracking-wider text-amber-300">
          PORTOFOLIO UJI KOMPETENSI SPESIALIS PEMASARAN DIGITAL
        </span>
        <span className="font-mono text-xs text-blue-200">
          {BRAND.instagram} • {BRAND.shortLocation}
        </span>
      </div>

      <div className="my-auto grid items-center gap-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <div className="flex items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-xl">
              <Code2 className="h-9 w-9" />
            </div>
            <div>
              <h1 className="text-5xl font-extrabold tracking-tight">
                FIN <span className="text-amber-300">Academy</span>
              </h1>
              <p className="text-sm font-bold tracking-wide text-blue-200">
                {BRAND.fullName}
              </p>
            </div>
          </div>

          <p className="mt-6 text-3xl font-extrabold leading-snug text-amber-300">
            &ldquo;{BRAND.tagline}&rdquo;
          </p>
          <p className="mt-3 max-w-xl text-base text-blue-100">
            Kursus Coding, Computational Thinking, &amp; IoT untuk Anak TK–SMP
            berbasis Project-Based Learning (Offline Taman Krakatau, Kab. Serang
            &amp; Online Live Zoom).
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          {[
            { icon: Gamepad2, label: "Little Coder", sub: "TK – SD 1" },
            { icon: Globe, label: "Junior Coder", sub: "SD 2 – 6" },
            { icon: Code2, label: "Teen Developer", sub: "SMP 7 – 9" },
            { icon: Cpu, label: "IoT & Web", sub: "1 Bln = 1 Karya" },
          ].map((b) => (
            <div
              key={b.label}
              className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
            >
              <b.icon className="h-6 w-6 text-amber-300" />
              <div className="mt-2 text-sm font-extrabold">{b.label}</div>
              <div className="text-xs text-blue-200">{b.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-blue-200">
        <span>Riset Pasar • Produk • Uji Produk • Medsos • Meta Ads • Web</span>
        <span>Slide 01 / 16</span>
      </div>
    </div>,

    // SLIDE 2: TENTANG KAMI
    <div
      key="s2"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Profil Bisnis
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Tentang FIN Academy
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          Fun &amp; Innovative Coding
        </span>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-base leading-relaxed text-slate-700">
            <strong>FIN Academy</strong> adalah lembaga kursus teknologi dan
            pemrograman khusus anak usia <strong>TK hingga SMP (5–15 tahun)</strong>{" "}
            yang berlokasi di <strong>{BRAND.location}</strong>, serta melayani
            kelas <strong>Online Interaktif</strong> ke seluruh Indonesia.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Kami hadir untuk mengubah kebiasaan anak dari sekadar{" "}
            <em>konsumen gadget</em> menjadi <em>pencipta karya digital</em>{" "}
            melalui kurikulum terstruktur: Computational Thinking, Scratch,
            HTML, Python, C++, Java, dan Internet of Things (IoT).
          </p>
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="rounded-2xl bg-blue-50 p-3 text-center">
              <div className="text-lg font-extrabold text-blue-700">TK–SMP</div>
              <div className="text-[11px] font-semibold text-slate-600">
                3 Jenjang Usia
              </div>
            </div>
            <div className="rounded-2xl bg-amber-50 p-3 text-center">
              <div className="text-lg font-extrabold text-amber-700">
                Hybrid
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                Offline &amp; Online
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3 text-center">
              <div className="text-lg font-extrabold text-emerald-700">
                1 Bln/Karya
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                Project-Based
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 p-6 text-white">
          <h3 className="text-lg font-extrabold text-amber-300">
            4 Pilar Nilai Utama FIN Academy
          </h3>
          {[
            "Project-Based Learning: Setiap bulan anak membuat 1 karya nyata & dipresentasikan.",
            "Laporan Perkembangan Web: Orang tua memantau Level, XP, & catatan mentor online.",
            "Bilingual & Gamifikasi: Belajar coding terasa seperti bermain game berlevel.",
            "Harga Terjangkau: Mulai Rp250rb/bulan dengan kualitas kurikulum EdTech modern.",
          ].map((pt) => (
            <div
              key={pt}
              className="flex items-start gap-2.5 rounded-xl bg-white/10 p-3 text-xs leading-relaxed"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • {BRAND.shortLocation}</span>
        <span>Slide 02 / 16</span>
      </div>
    </div>,

    // SLIDE 3: MAKNA BRAND & LOGO
    <div
      key="s3"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Identitas Visual
          </span>
          <h2 className="text-3xl font-extrabold">Makna Brand &amp; Logo</h2>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          Tagline: &ldquo;{BRAND.tagline}&rdquo;
        </span>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-3">
        <div className="flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-900 p-8 text-center text-white">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-xl">
            <Code2 className="h-14 w-14" />
          </div>
          <div className="mt-4 text-3xl font-extrabold">
            FIN <span className="text-amber-300">Academy</span>
          </div>
          <div className="mt-1 text-xs font-semibold text-blue-200">
            {BRAND.fullName}
          </div>
        </div>

        <div className="space-y-4 md:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
              <div className="text-xs font-extrabold text-blue-700">
                MAKNA NAMA &ldquo;FIN&rdquo;
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                <strong>Fun &amp; Innovative Coding</strong> — Menggabungkan
                suasana belajar yang menyenangkan (<em>Fun</em>) dengan inovasi
                teknologi masa depan (<em>Innovative</em>).
              </p>
            </div>
            <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4">
              <div className="text-xs font-extrabold text-amber-700">
                IKON KURUNG KODE (&lt;/&gt;)
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                Melambangkan bahasa pemrograman universal dan pola pikir
                logis/struktural yang dibangun sejak usia dini.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-4">
            <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Filosofi Palet Warna
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 shrink-0 rounded-lg bg-blue-600" />
                <div className="text-xs">
                  <div className="font-bold">Biru Tech</div>
                  <div className="text-slate-500">Logika, Cerdas, Terpercaya</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 shrink-0 rounded-lg bg-amber-400" />
                <div className="text-xs">
                  <div className="font-bold">Kuning / Oranye</div>
                  <div className="text-slate-500">Kreatif, Ceria, Ramah Anak</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 shrink-0 rounded-lg bg-indigo-900" />
                <div className="text-xs">
                  <div className="font-bold">Indigo Gelap</div>
                  <div className="text-slate-500">Profesional &amp; Masa Depan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Identitas Brand</span>
        <span>Slide 03 / 16</span>
      </div>
    </div>,

    // SLIDE 4: SURVEI PASAR & PENGOLAHAN DATA RISET (GFORM 1)
    <div
      key="s4"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            M.702090.001.01 &amp; M.70MKT00.010.2
          </span>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Survei Pasar &amp; Pengolahan Data Riset (n = 10 Responden)
          </h2>
        </div>
        <div className="flex gap-2">
          <a
            href={links.gform1}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            GForm 1 Survei Pasar
          </a>
          <a
            href={links.spreadsheet}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Spreadsheet Data
          </a>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            label: "Minat Materi Utama",
            top: "80% Memilih Coding Game, Web & IoT",
            detail:
              "Orang tua ingin anak tidak hanya main game, tapi membuat game/web & mengenal teknologi IoT.",
            pct: 80,
          },
          {
            label: "Preferensi Mode Belajar",
            top: "70% Hybrid / Offline Taman Krakatau",
            detail:
              "Mayoritas orang tua di Serang menyukai kelas offline dekat rumah dengan opsi online saat sibuk.",
            pct: 70,
          },
          {
            label: "Kesediaan Harga / Bulan",
            top: "80% Memilih Rp250rb – Rp350rb/bln",
            detail:
              "Rentang harga terjangkau-menengah dinilai paling pas untuk 4x pertemuan @90 menit.",
            pct: 80,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4"
          >
            <div className="text-xs font-bold text-blue-600">{stat.label}</div>
            <div className="mt-1 text-base font-extrabold text-slate-900">
              {stat.top}
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-blue-100">
              <div
                className="h-full rounded-full bg-blue-600"
                style={{ width: `${stat.pct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-600">{stat.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 rounded-2xl bg-slate-900 p-5 text-white md:grid-cols-3">
        <div>
          <div className="text-xs font-bold text-amber-300">
            KENDALA ANAK SAAT INI
          </div>
          <p className="mt-1 text-xs text-slate-300">
            70% orang tua mengeluhkan anak terlalu pasif bermain gadget/game
            tanpa arah edukatif.
          </p>
        </div>
        <div>
          <div className="text-xs font-bold text-amber-300">
            JAM BELAJAR IDEAL
          </div>
          <p className="mt-1 text-xs text-slate-300">
            80% memilih akhir pekan (Sabtu/Minggu pagi) atau sepulang sekolah
            (16.00 WIB).
          </p>
        </div>
        <div>
          <div className="text-xs font-bold text-amber-300">
            KANAL MEDSOS ORANG TUA
          </div>
          <p className="mt-1 text-xs text-slate-300">
            90% aktif di Instagram &amp; WhatsApp, 60% aktif di Facebook/TikTok.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Sumber: Kuesioner Penentuan Produk (GForm 1 • 10 Responden)</span>
        <span>Slide 04 / 16</span>
      </div>
    </div>,

    // SLIDE 5: ANALISIS KOMPETITOR
    <div
      key="s5"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Survei Pasar &amp; Pemetaan Pesaing
          </span>
          <h2 className="text-3xl font-extrabold">Analisis Kompetitor</h2>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          Keunggulan: Kurikulum EdTech + Harga Lokal Serang
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="p-3">Kriteria</th>
              <th className="bg-blue-700 p-3 text-amber-300">FIN Academy</th>
              <th className="p-3">Timedoor Academy</th>
              <th className="p-3">Koding Next / Algoritmika</th>
              <th className="p-3">Bimbel Lokal Serang</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-3 font-bold">Fokus Materi</td>
              <td className="bg-blue-50/70 p-3 font-bold text-blue-900">
                Coding, CT &amp; IoT (TK–SMP)
              </td>
              <td className="p-3">Coding &amp; Digital</td>
              <td className="p-3">Coding &amp; Math/Python</td>
              <td className="p-3">Calistung &amp; Mapel Sekolah</td>
            </tr>
            <tr>
              <td className="p-3 font-bold">Mode Belajar</td>
              <td className="bg-blue-50/70 p-3 font-bold text-blue-900">
                Offline Taman Krakatau &amp; Online
              </td>
              <td className="p-3">Online / Cabang Kota Besar</td>
              <td className="p-3">Dominan Online / Jakarta</td>
              <td className="p-3">Offline Lokal</td>
            </tr>
            <tr>
              <td className="p-3 font-bold">Harga / Bulan</td>
              <td className="bg-blue-50/70 p-3 font-bold text-emerald-700">
                Rp250rb – Rp350rb
              </td>
              <td className="p-3">Rp450rb – Rp800rb+</td>
              <td className="p-3">Rp500rb – Rp900rb+</td>
              <td className="p-3">Rp150rb – Rp300rb</td>
            </tr>
            <tr>
              <td className="p-3 font-bold">Keunggulan Khas</td>
              <td className="bg-blue-50/70 p-3 font-bold text-blue-900">
                1 Bln = 1 Karya, Gamifikasi, Laporan Web
              </td>
              <td className="p-3">Brand Nasional</td>
              <td className="p-3">Kurikulum Internasional</td>
              <td className="p-3">Dekat Rumah</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl bg-blue-50 p-4 text-xs text-blue-900">
        <strong>Celah Pasar (Blue Ocean):</strong> Belum ada kursus coding
        &amp; IoT anak bertatap muka langsung di area{" "}
        <strong>Taman Krakatau, Kab. Serang</strong> dengan harga terjangkau
        (Rp250rb–Rp350rb) dan portal laporan perkembangan siswa di website.
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Analisis Kompetitor</span>
        <span>Slide 05 / 16</span>
      </div>
    </div>,

    // SLIDE 6: ANALISIS PASAR & SWOT
    <div
      key="s6"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Segmentasi &amp; Strategi
          </span>
          <h2 className="text-3xl font-extrabold">Analisis Pasar &amp; SWOT</h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          Target: Taman Krakatau, Serang &amp; Cilegon
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-3 rounded-2xl bg-slate-900 p-5 text-white">
          <div className="flex items-center gap-2 text-sm font-extrabold text-amber-300">
            <TrendingUp className="h-4 w-4" />
            Segmentasi Pasar
          </div>
          <ul className="space-y-2 text-xs text-slate-200">
            <li>
              <strong>Geografis:</strong> Perumahan Taman Krakatau, Waringinkurung,
              Kab. Serang &amp; Cilegon (Offline) + Nasional (Online).
            </li>
            <li>
              <strong>Demografis:</strong> Orang tua usia 27–45 thn dengan anak
              TK–SMP (5–15 thn).
            </li>
            <li>
              <strong>Psikografis:</strong> Peduli literasi digital, ingin anak
              kreatif &amp; siap menghadapi era AI/teknologi.
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="text-xs font-extrabold text-emerald-800">
              STRENGTH (Kekuatan)
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
              <li>• Hybrid (Offline Taman Krakatau + Online)</li>
              <li>• Harga kompetitif Rp250rb–Rp350rb/bln</li>
              <li>• Project-Based + Portal Web Progress</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="text-xs font-extrabold text-amber-800">
              WEAKNESS (Kelemahan)
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
              <li>• Brand baru di area Kab. Serang</li>
              <li>• Kapasitas kelas offline terbatas (6 anak/sesi)</li>
              <li>• Perlu edukasi pasar soal coding TK–SD</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
            <div className="text-xs font-extrabold text-blue-800">
              OPPORTUNITY (Peluang)
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
              <li>• Minim pesaing coding offline di Taman Krakatau</li>
              <li>• Kurikulum Merdeka mendukung koding &amp; AI</li>
              <li>• Potensi kerjasama ekstrakurikuler sekolah</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
            <div className="text-xs font-extrabold text-rose-800">
              THREAT (Ancaman)
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
              <li>• Kursus coding online nasional beriklan masif</li>
              <li>• Orang tua menganggap coding terlalu sulit</li>
              <li>• Solusi: Free Trial Class Rp 0!</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Analisis Pasar &amp; SWOT</span>
        <span>Slide 06 / 16</span>
      </div>
    </div>,

    // SLIDE 7: BUSINESS MODEL CANVAS (BMC)
    <div
      key="s7"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Model Bisnis
          </span>
          <h2 className="text-2xl font-extrabold">
            Business Model Canvas (BMC) — FIN Academy
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          9 Blok Strategis
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2.5 text-[11px]">
        <div className="row-span-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="font-extrabold text-blue-700">1. Key Partners</div>
          <ul className="mt-1.5 space-y-1 text-slate-600">
            <li>• Sekolah TK–SMP sekitar Serang</li>
            <li>• Komunitas Parenting</li>
            <li>• Supplier kit IoT &amp; mikrokontroler</li>
            <li>• Platform Meta Ads, Vercel, Supabase</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="font-extrabold text-blue-700">2. Key Activities</div>
          <ul className="mt-1 space-y-1 text-slate-600">
            <li>• Mengajar kelas Offline &amp; Online</li>
            <li>• Update e-module &amp; proyek</li>
            <li>• Konten medsos &amp; Meta Ads</li>
          </ul>
        </div>
        <div className="row-span-2 rounded-xl border border-blue-200 bg-blue-50 p-3">
          <div className="font-extrabold text-blue-800">
            3. Value Propositions
          </div>
          <ul className="mt-1.5 space-y-1 text-slate-700">
            <li>• 1 Bulan = 1 Karya Nyata</li>
            <li>• Bilingual &amp; Gamifikasi</li>
            <li>• Laporan Progress di Website</li>
            <li>• Hybrid (Taman Krakatau / Zoom)</li>
            <li>• Harga ramah keluarga</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="font-extrabold text-blue-700">
            4. Customer Relationships
          </div>
          <ul className="mt-1 space-y-1 text-slate-600">
            <li>• Free Trial Class Rp 0</li>
            <li>• Portal Progress Orang Tua</li>
            <li>• Konsultasi WhatsApp Admin</li>
          </ul>
        </div>
        <div className="row-span-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
          <div className="font-extrabold text-amber-800">
            5. Customer Segments
          </div>
          <ul className="mt-1.5 space-y-1 text-slate-700">
            <li>• Orang tua anak TK–SD 1 (5–7 thn)</li>
            <li>• Orang tua anak SD 2–6 (8–11 thn)</li>
            <li>• Orang tua anak SMP (12–15 thn)</li>
            <li>• Warga Taman Krakatau, Serang &amp; Online</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="font-extrabold text-blue-700">6. Key Resources</div>
          <ul className="mt-1 space-y-1 text-slate-600">
            <li>• Mentor IT &amp; Kurikulum</li>
            <li>• Ruang belajar Taman Krakatau</li>
            <li>• Kit IoT &amp; Website Vercel/Supabase</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="font-extrabold text-blue-700">7. Channels</div>
          <ul className="mt-1 space-y-1 text-slate-600">
            <li>• Landing Page (Vercel)</li>
            <li>• Instagram, Facebook, TikTok</li>
            <li>• Meta Ads &amp; Google Maps</li>
          </ul>
        </div>
        <div className="col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="font-extrabold text-rose-700">8. Cost Structure</div>
          <p className="mt-1 text-slate-600">
            Honor mentor, operasional ruang Taman Krakatau, pengadaan kit IoT
            modular, biaya iklan Meta Ads, dan internet/hosting.
          </p>
        </div>
        <div className="col-span-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <div className="font-extrabold text-emerald-800">
            9. Revenue Streams
          </div>
          <p className="mt-1 text-slate-700">
            Paket Bulanan (Rp250rb–Rp350rb), Paket Term 3 Bulan
            (Rp690rb–Rp950rb), Workshop Liburan Sekolah, &amp; Ekskul Sekolah.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Business Model Canvas</span>
        <span>Slide 07 / 16</span>
      </div>
    </div>,

    // SLIDE 8: RANCANGAN PRODUK
    <div
      key="s8"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            M.702090.004.01 — Menyusun Rancangan Produk
          </span>
          <h2 className="text-3xl font-extrabold">
            Rancangan Produk &amp; Paket Harga
          </h2>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          4x Sesi/Bulan @90 Menit (Offline / Online)
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {PROGRAMS.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-blue-600 px-3 py-0.5 text-[11px] font-bold text-white">
                  {p.gradeLevel}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {p.ageRange}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                {p.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-blue-600">
                {p.tagline}
              </p>
              <ul className="mt-3 space-y-1 text-xs text-slate-600">
                {p.topics.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>
            <div className="mt-4 border-t border-slate-200 pt-3">
              <div className="text-lg font-extrabold text-slate-900">
                {formatRupiah(p.monthlyPrice)}
                <span className="text-xs font-normal text-slate-500">/bln</span>
              </div>
              <div className="text-xs font-bold text-blue-700">
                Term 3 Bulan: {formatRupiah(p.termPrice)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Rancangan Produk</span>
        <span>Slide 08 / 16</span>
      </div>
    </div>,

    // SLIDE 9: DETAIL KURIKULUM PER JENJANG
    <div
      key="s9"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Roadmap Pembelajaran Bertahap
          </span>
          <h2 className="text-3xl font-extrabold">
            Detail Kurikulum: Computational Thinking hingga IoT
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          Project-Based + Bilingual + Gamifikasi
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-amber-800">
            <Gamepad2 className="h-5 w-5" />
            1. Little Coder (TK – SD 1)
          </div>
          <ul className="mt-3 space-y-2 text-xs text-slate-700">
            <li>
              • <strong>Computational Thinking:</strong> Dekomposisi, pola,
              urutan langkah (unplugged games).
            </li>
            <li>
              • <strong>Visual Block (ScratchJr):</strong> Menggerakkan karakter,
              suara, dan cerita interaktif.
            </li>
            <li>
              • <strong>Output Bulanan:</strong> 1 Animasi Cerita / Puzzle
              Logika.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-blue-400 bg-blue-50/50 p-5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-blue-800">
            <Globe className="h-5 w-5" />
            2. Junior Coder (SD 2 – 6)
          </div>
          <ul className="mt-3 space-y-2 text-xs text-slate-700">
            <li>
              • <strong>Scratch Game Dev:</strong> Variabel skor, kondisi
              if-else, dan animasi game 2D.
            </li>
            <li>
              • <strong>Web HTML &amp; CSS:</strong> Membuat halaman web profil
              &amp; hobi pribadi.
            </li>
            <li>
              • <strong>Dasar IoT:</strong> Merangkai LED, buzzer, &amp; sensor
              cahaya/tombol (Micro:bit / Arduino).
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-indigo-500 bg-indigo-50/50 p-5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-800">
            <Code2 className="h-5 w-5" />
            3. Teen Developer (SMP 7 – 9)
          </div>
          <ul className="mt-3 space-y-2 text-xs text-slate-700">
            <li>
              • <strong>Python, C++ &amp; Java:</strong> Sintaks teks, fungsi,
              array, OOP dasar, dan algoritma lomba/OSN.
            </li>
            <li>
              • <strong>Web Development:</strong> HTML, CSS, JavaScript dasar.
            </li>
            <li>
              • <strong>Smart IoT:</strong> Sensor suhu/ultrasonik &amp; otomasi
              mini berbasis mikrokontroler.
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900 p-4 text-center text-xs text-blue-100">
        Setiap jenjang dilengkapi <strong>XP &amp; Badge Gamifikasi</strong>{" "}
        serta <strong>Laporan Progress Bulanan di Website</strong> yang dapat
        diakses orang tua kapan saja.
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Detail Kurikulum</span>
        <span>Slide 09 / 16</span>
      </div>
    </div>,

    // SLIDE 10: LAPORAN HASIL UJI RANCANGAN PRODUK (GFORM 2)
    <div
      key="s10"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            M.702090.005.01 — Pengujian Rancangan Produk
          </span>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Laporan Hasil Uji Rancangan Produk (Skala Likert 1–5, n = 10)
          </h2>
        </div>
        <a
          href={links.gform2}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          GForm 2 Uji Produk
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Kejelasan Kurikulum", score: "90,0%", ket: "Sangat Baik" },
          { label: "Desain Brosur & Web", score: "88,0%", ket: "Sangat Baik" },
          { label: "Kesesuaian Harga", score: "84,0%", ket: "Sangat Baik" },
          { label: "Minat Daftar / Rekom", score: "92,0%", ket: "Sangat Baik" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-center"
          >
            <div className="text-xs font-bold text-slate-600">{item.label}</div>
            <div className="mt-2 text-3xl font-extrabold text-blue-700">
              {item.score}
            </div>
            <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
              {item.ket}
            </span>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-emerald-600 p-5 text-white">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">
            Skor Rata-Rata Keseluruhan
          </div>
          <div className="mt-1 text-4xl font-extrabold">
            88,5% — LAYAK DIPASARKAN
          </div>
          <p className="mt-2 text-xs text-emerald-50">
            Sesuai ketentuan penilaian (&gt;80% = Sangat Baik). Mayoritas
            responden menyukai konsep 1 Bulan = 1 Karya &amp; Free Trial Rp 0.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs font-extrabold text-slate-800">
            TINDAKAN PERBAIKAN (ACTION PLAN)
          </div>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
            <li>
              • Menambahkan fitur <strong>Cek Progress Anak</strong> langsung di
              Landing Page agar orang tua makin yakin.
            </li>
            <li>
              • Menyediakan paket <strong>Term 3 Bulan lebih hemat</strong>{" "}
              berdasarkan masukan sensitivitas harga.
            </li>
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Sumber: Survei Uji Rancangan Produk (GForm 2 • 10 Responden)</span>
        <span>Slide 10 / 16</span>
      </div>
    </div>,

    // SLIDE 11: LANDING PAGE & SISTEM BELANJA (VERCEL + SUPABASE)
    <div
      key="s11"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Media Bisnis Digital (Vercel + Supabase)
          </span>
          <h2 className="text-3xl font-extrabold">
            Landing Page &amp; Sistem Checkout Online
          </h2>
        </div>
        <Link
          href={links.landingPage}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:brightness-105"
        >
          <ShoppingCart className="h-4 w-4" />
          Buka Landing Page Live
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-4">
        {[
          {
            icon: BookOpen,
            title: "1. Katalog 3 Jenjang",
            desc: "Menampilkan program Little, Junior, & Teen Coder lengkap dengan harga Bulanan & Term.",
          },
          {
            icon: ShoppingCart,
            title: "2. Checkout & Invoice",
            desc: "Orang tua pilih paket, mode Offline/Online, isi data anak -> tersimpan ke Supabase (`orders`) + Invoice otomatis.",
          },
          {
            icon: Sparkles,
            title: "3. Booking Free Trial",
            desc: "Form pendaftaran Free Trial Rp 0 tersimpan ke tabel `trial_bookings` & terhubung ke WhatsApp Admin.",
          },
          {
            icon: Award,
            title: "4. Portal Progress Anak",
            desc: "Cek Level, XP, Badge, karya bulanan, & catatan mentor dari tabel `student_progress`.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5"
          >
            <f.icon className="h-7 w-7 text-blue-600" />
            <h3 className="mt-3 text-sm font-extrabold text-slate-900">
              {f.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {f.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-slate-900 p-4 text-xs text-slate-200">
        <strong>Arsitektur Teknologi:</strong> Frontend Next.js (App Router) +
        Tailwind CSS di-deploy di <strong>Vercel</strong>, terhubung real-time ke
        database PostgreSQL <strong>Supabase</strong>.
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Landing Page &amp; E-Commerce</span>
        <span>Slide 11 / 16</span>
      </div>
    </div>,

    // SLIDE 12: KONTEN MARKETING MEDIA SOSIAL
    <div
      key="s12"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            M.70MKT00.012.1 &amp; M.73ADV00.024.1
          </span>
          <h2 className="text-3xl font-extrabold">
            Konten Marketing ({BRAND.instagram})
          </h2>
        </div>
        <div className="flex gap-2">
          <Link
            href="/studio-konten"
            className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Lihat 3 Konten &amp; Copy
          </Link>
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl bg-pink-600 px-3 py-1.5 text-xs font-bold text-white"
          >
            <Share2 className="h-3.5 w-3.5" />
            Akun IG
          </a>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            pilar: "Pilar 1: Edukasi",
            title: "Kenapa Anak Perlu Coding?",
            desc: "Membahas manfaat Computational Thinking & mengubah anak dari pengguna gadget menjadi kreator.",
            color: "from-blue-600 to-indigo-800",
          },
          {
            pilar: "Pilar 2: Showcase / BTS",
            title: "1 Bulan = 1 Karya Nyata",
            desc: "Menampilkan hasil game Scratch, web HTML, & proyek sensor IoT siswa beserta suasana kelas.",
            color: "from-slate-800 to-blue-950",
          },
          {
            pilar: "Pilar 3: Promosi / Soft Selling",
            title: "3 Jenjang + Free Trial Rp 0",
            desc: "Mengajak orang tua mencoba 1x sesi Trial Class gratis sebelum memilih paket Bulanan/Term.",
            color: "from-amber-400 to-orange-500",
          },
        ].map((c) => (
          <div
            key={c.pilar}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div
              className={`bg-gradient-to-br ${c.color} p-5 text-white`}
            >
              <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-85">
                {c.pilar}
              </span>
              <h3 className="mt-1 text-lg font-extrabold">{c.title}</h3>
            </div>
            <p className="p-4 text-xs leading-relaxed text-slate-600">
              {c.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Kanal Aktif: Instagram, Facebook Page &amp; TikTok {BRAND.instagram}</span>
        <span>Slide 12 / 16</span>
      </div>
    </div>,

    // SLIDE 13: GOOGLE PROFIL BISNIS
    <div
      key="s13"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Optimasi Pencarian Lokal
          </span>
          <h2 className="text-3xl font-extrabold">Google Profil Bisnis</h2>
        </div>
        <a
          href={links.googleBusiness}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white"
        >
          <MapPin className="h-4 w-4" />
          Lihat Peta Lokasi
        </a>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                FIN Academy — Kursus Coding &amp; IoT Anak
              </h3>
              <p className="text-xs text-amber-600 font-bold">
                ★★★★★ 5.0 • Lembaga Pendidikan Komputer
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-xs text-slate-700">
            <p>
              <strong>Alamat:</strong> {BRAND.location}
            </p>
            <p>
              <strong>Jam Operasional:</strong> Selasa – Minggu (09.00 – 17.30
              WIB)
            </p>
            <p>
              <strong>Website:</strong> Landing Page Vercel FIN Academy
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-base font-extrabold text-slate-900">
            Manfaat Google Profil Bisnis untuk FIN Academy
          </h4>
          {[
            "Muncul saat orang tua mencari 'kursus coding anak Serang' atau 'les komputer Taman Krakatau'.",
            "Memudahkan orang tua menemukan rute langsung ke lokasi kelas offline.",
            "Membangun kepercayaan lewat foto kegiatan kelas, katalog program, dan ulasan orang tua.",
          ].map((m) => (
            <div
              key={m}
              className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-xs text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <span>{m}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Google Profil Bisnis</span>
        <span>Slide 13 / 16</span>
      </div>
    </div>,

    // SLIDE 14: ANALISIS MEDIA SOSIAL
    <div
      key="s14"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Evaluasi Performa Digital
          </span>
          <h2 className="text-3xl font-extrabold">
            Analisis Media Sosial (30 Hari Terakhir)
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          Instagram &amp; Facebook {BRAND.instagram}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Jangkauan (Reach)", val: "1.450", sub: "+42% dari bulan lalu" },
          { label: "Tayangan (Views)", val: "2.380", sub: "Reels mendominasi 64%" },
          { label: "Interaksi (ER)", val: "5,4%", sub: "Save & Share tertinggi" },
          { label: "Klik Link Bio", val: "86", sub: "Menuju Landing Page" },
        ].map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <BarChart3 className="h-3.5 w-3.5 text-blue-600" />
              {m.label}
            </div>
            <div className="mt-2 text-2xl font-extrabold text-slate-900">
              {m.val}
            </div>
            <div className="mt-1 text-[11px] font-semibold text-emerald-600">
              {m.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
          <div className="text-xs font-extrabold text-blue-800">
            INSIGHT UTAMA AUDIENS
          </div>
          <ul className="mt-2 space-y-1 text-xs text-slate-700">
            <li>• 78% audiens berada di Serang &amp; Cilegon, usia 25–44 thn.</li>
            <li>
              • Konten <em>Showcase Karya Anak (Reels)</em> menghasilkan
              interaksi &amp; klik profil tertinggi dibanding poster statis.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4">
          <div className="text-xs font-extrabold text-amber-800">
            REKOMENDASI OPTIMALISASI
          </div>
          <ul className="mt-2 space-y-1 text-xs text-slate-700">
            <li>• Tingkatkan porsi Reels video pendek proyek anak (2x/minggu).</li>
            <li>
              • Gunakan CTA langsung ke halaman <code>/#trial</code> untuk
              konversi leads yang lebih terukur.
            </li>
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Analisis Media Sosial</span>
        <span>Slide 14 / 16</span>
      </div>
    </div>,

    // SLIDE 15: ALUR PROSES BISNIS, KUALITAS & LINGKUNGAN
    <div
      key="s15"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Rancangan Proses, Kualitas &amp; Lingkungan
          </span>
          <h2 className="text-3xl font-extrabold">
            Alur Proses Bisnis, SOP Kualitas &amp; Ramah Lingkungan
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {[
          "1. Promosi & Meta Ads",
          "2. Free Trial / Checkout Web",
          "3. Placement Jenjang Usia",
          "4. Belajar Hybrid (4x/Bln)",
          "5. QC Proyek & Demo Karya",
          "6. Laporan Web & E-Sertifikat",
        ].map((step) => (
          <div
            key={step}
            className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-3 text-center text-xs font-extrabold text-white shadow-sm"
          >
            {step}
          </div>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-blue-800">
            <ShieldCheck className="h-5 w-5" />
            Standar Kualitas (Quality Control)
          </div>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
            <li>• Rasio kelas kecil maksimal 6 siswa per mentor.</li>
            <li>• Kurikulum berjenjang &amp; evaluasi proyek setiap akhir bulan.</li>
            <li>• Transparansi laporan perkembangan siswa via Web Portal.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-800">
            <Leaf className="h-5 w-5" />
            Komitmen Lingkungan (Green EdTech)
          </div>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
            <li>• 100% Modul Digital (Paperless / tanpa cetak modul kertas).</li>
            <li>• Komponen &amp; sensor IoT bersifat modular dan reusable.</li>
            <li>• Opsi kelas Online Zoom mengurangi emisi transportasi harian.</li>
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>FIN Academy • Alur Proses Bisnis &amp; Lingkungan</span>
        <span>Slide 15 / 16</span>
      </div>
    </div>,

    // SLIDE 16: META ADS & PENUTUP
    <div
      key="s16"
      className="print-slide flex aspect-video w-full flex-col justify-between rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-10 text-white shadow-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
            Strategi Kampanye, Konten Iklan &amp; Saluran Meta Ads
          </span>
          <h2 className="text-3xl font-extrabold">
            Rancangan Meta Ads &amp; Terima Kasih
          </h2>
        </div>
        <div className="flex gap-2">
          <a
            href={links.metaAds}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white"
          >
            <Megaphone className="h-3.5 w-3.5" />
            Meta Ads Manager
          </a>
          <Link
            href="/studio-konten"
            className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950"
          >
            Lihat Preview Iklan
          </Link>
        </div>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-sm font-extrabold text-amber-300">
            <Target className="h-4 w-4" />
            Strategi Kampanye Meta Ads FIN Academy
          </div>
          <ul className="space-y-1.5 text-xs text-blue-100">
            <li>
              • <strong>Objective:</strong> Traffic / Leads ke Landing Page
              Vercel (<code>/#trial</code> &amp; <code>/#program</code>)
            </li>
            <li>
              • <strong>Audiens:</strong> Orang Tua usia 27–45 thn, radius 15 km
              dari Taman Krakatau, Serang (+ Cilegon)
            </li>
            <li>
              • <strong>Saluran:</strong> Instagram Feed/Reels &amp; Facebook
              Feed
            </li>
            <li>
              • <strong>Penawaran Iklan:</strong> Gratis 1x Trial Class Coding
              &amp; IoT Anak (Rp 0)
            </li>
          </ul>
        </div>

        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold text-slate-950">
            <Rocket className="h-3.5 w-3.5" />
            TERIMA KASIH
          </div>
          <h3 className="mt-3 text-3xl font-extrabold">
            FIN <span className="text-amber-300">Academy</span>
          </h3>
          <p className="mt-1 text-sm font-semibold text-blue-200">
            {BRAND.fullName} — &ldquo;{BRAND.tagline}&rdquo;
          </p>
          <p className="mt-3 text-xs text-blue-200">
            {BRAND.location}
            <br />
            Instagram: {BRAND.instagram} • WhatsApp: {BRAND.whatsappDisplay}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-blue-200">
        <span>Portofolio Uji Kompetensi Spesialis Pemasaran Digital</span>
        <span>Slide 16 / 16</span>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* TOOLBAR (TIDAK IKUT TERCETAK SAAT PRINT PDF) */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Landing Page
            </Link>
            <button
              type="button"
              onClick={() => setShowLinkConfig(!showLinkConfig)}
              className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
            >
              <Settings className="h-4 w-4" />
              Atur Link Data Dukung
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Layers className="h-4 w-4" />
              {showAll ? "Mode 1 Slide" : "Lihat Semua (16 Slide)"}
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-1.5 text-xs font-extrabold text-white shadow-sm hover:brightness-110"
            >
              <Printer className="h-4 w-4" />
              Export / Print PDF (16:9)
            </button>
          </div>
        </div>

        {/* PANEL EDIT LINK DATA DUKUNG */}
        {showLinkConfig && (
          <div className="border-t border-slate-200 bg-slate-50 px-4 py-4 sm:px-6">
            <div className="mx-auto max-w-7xl">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
                <Link2 className="h-4 w-4 text-blue-600" />
                Tempelkan URL Asli Anda (Tersimpan Otomatis di Browser):
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {(
                  [
                    ["gform1", "Link GForm 1 (Survei Pasar)"],
                    ["gform2", "Link GForm 2 (Uji Produk)"],
                    ["spreadsheet", "Link Google Spreadsheet"],
                    ["instagram", "Link Instagram"],
                    ["metaAds", "Link Meta Ads Manager"],
                    ["googleBusiness", "Link Google Profil Bisnis"],
                    ["landingPage", "Link Landing Page Vercel"],
                  ] as [keyof PortfolioLinks, string][]
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-[10px] font-bold text-slate-500">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={links[key]}
                      onChange={(e) => updateLink(key, e.target.value)}
                      className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* AREA SLIDE */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {!showAll && (
          <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeSlide === 0}
                onClick={() => setActiveSlide((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <select
                value={activeSlide}
                onChange={(e) => setActiveSlide(Number(e.target.value))}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800"
              >
                {SLIDE_TITLES.map((t, idx) => (
                  <option key={t} value={idx}>
                    {t}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={activeSlide === slides.length - 1}
                onClick={() =>
                  setActiveSlide((s) => Math.min(slides.length - 1, s + 1))
                }
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <span className="text-xs font-bold text-slate-500">
              Slide {activeSlide + 1} dari {slides.length}
            </span>
          </div>
        )}

        {showAll ? (
          <div className="space-y-8">{slides}</div>
        ) : (
          <div>{slides[activeSlide]}</div>
        )}

        {!showAll && (
          <div className="no-print mt-4 flex flex-wrap justify-center gap-1.5">
            {SLIDE_TITLES.map((t, idx) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  idx === activeSlide
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-200"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
