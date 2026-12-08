"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Cpu,
  Gamepad2,
  Globe,
  Laptop,
  MapPin,
  MessageCircle,
  MonitorPlay,
  Presentation,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Users,
} from "lucide-react";
import { BRAND, formatRupiah, ProgramItem } from "@/lib/data";
import { Navbar } from "./Navbar";
import { CheckoutModal } from "./CheckoutModal";
import { FreeTrialForm } from "./FreeTrialForm";
import { ProgressLookup } from "./ProgressLookup";

export function LandingClient({ programs }: { programs: ProgramItem[] }) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null
  );

  const badgeStyles: Record<ProgramItem["badgeColor"], string> = {
    amber: "from-amber-400 to-orange-500 text-slate-950",
    blue: "from-blue-600 to-indigo-700 text-white",
    indigo: "from-indigo-700 to-slate-900 text-white",
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/15 px-3.5 py-1.5 text-xs font-bold text-amber-300">
              <MapPin className="h-3.5 w-3.5" />
              Taman Krakatau, Kab. Serang (Offline &amp; Online)
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
              Belajar Coding &amp; IoT{" "}
              <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Seru Sejak Dini
              </span>{" "}
              untuk Anak TK–SMP
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100 sm:text-lg">
              <strong>FIN Academy (Fun &amp; Innovative Coding)</strong>{" "}
              membimbing anak menguasai <em>Computational Thinking</em>,{" "}
              <em>Scratch</em>, <em>HTML</em>, <em>Python</em>, <em>C++</em>,{" "}
              <em>Java</em>, dan <em>IoT</em> lewat proyek nyata setiap bulan.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#program"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-orange-500/25 transition hover:brightness-105"
              >
                <ShoppingCart className="h-4 w-4" />
                Pilih Program &amp; Daftar
              </a>
              <a
                href="#trial"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Coba Free Trial Rp 0
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs sm:text-sm">
              <div>
                <div className="text-xl font-extrabold text-amber-300">
                  1 Bulan = 1 Karya
                </div>
                <div className="text-blue-200">Project-Based Learning</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-amber-300">
                  Bilingual &amp; Seru
                </div>
                <div className="text-blue-200">Gamifikasi Badge &amp; XP</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-amber-300">
                  Laporan Web
                </div>
                <div className="text-blue-200">Pantau Progress Anak</div>
              </div>
            </div>
          </div>

          {/* Visual Card Mockup */}
          <div className="relative">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-rose-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-xs text-blue-200">
                  fin-academy.id/kurikulum
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-950/60 p-4">
                  <Gamepad2 className="h-7 w-7 text-amber-400" />
                  <h3 className="mt-2 font-bold text-white">
                    TK – SD Kelas 1
                  </h3>
                  <p className="mt-1 text-xs text-blue-200">
                    Computational Thinking, Logika &amp; Visual Block ScratchJr
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-950/60 p-4">
                  <Globe className="h-7 w-7 text-cyan-400" />
                  <h3 className="mt-2 font-bold text-white">SD Kelas 2 – 6</h3>
                  <p className="mt-1 text-xs text-blue-200">
                    Game Scratch, Web HTML/CSS &amp; Dasar IoT Sensor
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-950/60 p-4">
                  <Code2 className="h-7 w-7 text-emerald-400" />
                  <h3 className="mt-2 font-bold text-white">SMP (7 – 9)</h3>
                  <p className="mt-1 text-xs text-blue-200">
                    Python, C++, Java, Web Modern &amp; Smart IoT
                  </p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-4 text-slate-950">
                  <Cpu className="h-7 w-7" />
                  <h3 className="mt-2 font-extrabold">Paperless &amp; Modular</h3>
                  <p className="mt-1 text-xs font-semibold">
                    E-Module Digital &amp; Kit IoT Reusable Ramah Lingkungan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section id="keunggulan" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Kenapa Memilih FIN Academy?
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Bukan Sekadar Teori, Anak Berkarya Setiap Bulan
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Rocket,
              title: "Project-Based Learning",
              desc: "Setiap bulan anak menghasilkan 1 karya nyata (game, website, atau alat IoT) yang dipresentasikan ke orang tua.",
              color: "bg-blue-50 text-blue-600",
            },
            {
              icon: Award,
              title: "Gamifikasi & Bilingual",
              desc: "Sistem XP, Level, dan Badge seperti game dengan pengantar bilingual agar anak TK–SMP aktif dan percaya diri.",
              color: "bg-amber-50 text-amber-600",
            },
            {
              icon: Laptop,
              title: "Laporan Progress di Web",
              desc: "Orang tua dapat memantau perkembangan level, kehadiran, karya bulanan, dan catatan mentor langsung di website.",
              color: "bg-indigo-50 text-indigo-600",
            },
            {
              icon: ShieldCheck,
              title: "Ramah Lingkungan & Terukur",
              desc: "Menggunakan 100% e-module tanpa kertas (paperless) serta kit IoT modular yang dapat dipakai ulang.",
              color: "bg-emerald-50 text-emerald-600",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}
              >
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* KATALOG PROGRAM & BELANJA */}
      <section
        id="program"
        className="border-y border-blue-100 bg-gradient-to-b from-blue-50/60 to-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Pilih Jenjang &amp; Daftar Online
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Program Kursus Coding &amp; IoT FIN Academy
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Tersedia kelas <strong>Offline di Taman Krakatau, Serang</strong>{" "}
              maupun <strong>Online Live Zoom</strong>. 4x pertemuan/bulan
              (@90 menit).
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {programs.map((prog) => (
              <div
                key={prog.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-lg transition hover:border-blue-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full bg-gradient-to-r px-3.5 py-1 text-xs font-extrabold ${
                        badgeStyles[prog.badgeColor]
                      }`}
                    >
                      {prog.gradeLevel}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Usia {prog.ageRange}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-extrabold text-slate-900">
                    {prog.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-blue-600">
                    {prog.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {prog.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {prog.topics.map((t) => (
                      <div
                        key={t}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl bg-slate-50 p-3.5 text-xs text-slate-600">
                    <span className="font-bold text-slate-800">
                      Contoh Karya Bulanan:
                    </span>{" "}
                    {prog.sampleProject}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-slate-500">
                        Paket Bulanan (4x)
                      </span>
                      <div className="text-2xl font-extrabold text-slate-900">
                        {formatRupiah(prog.monthlyPrice)}
                        <span className="text-xs font-normal text-slate-500">
                          /bln
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                        TERM 3 BULAN
                      </span>
                      <div className="mt-0.5 text-sm font-extrabold text-blue-700">
                        {formatRupiah(prog.termPrice)}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProgram(prog)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Pilih &amp; Checkout Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYBRID LEARNING: OFFLINE VS ONLINE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Kelas Offline — Taman Krakatau
                </h3>
                <p className="text-xs font-semibold text-blue-600">
                  Kec. Waringinkurung, Kab. Serang, Banten
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" />
                Kelas kecil maksimal 6 anak per mentor (lebih fokus)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" />
                Kit IoT, sensor, dan alat praktik disediakan di kelas
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" />
                Presentasi karya langsung di hadapan orang tua tiap bulan
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-amber-100 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <MonitorPlay className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Kelas Online — Live Interactive Zoom
                </h3>
                <p className="text-xs font-semibold text-amber-600">
                  Belajar dari rumah se-Indonesia (Hemat waktu &amp; emisi)
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" />
                Live coding interaktif 2 arah bersama mentor (bukan rekaman)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" />
                E-Module digital &amp; simulator IoT online (Wokwi/Tinkercad)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" />
                Jadwal fleksibel sepulang sekolah atau akhir pekan
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* PORTAL CEK PROGRESS ANAK */}
      <section id="progress" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <ProgressLookup />
      </section>

      {/* BOOKING FREE TRIAL */}
      <section
        id="trial"
        className="bg-gradient-to-br from-blue-700 to-indigo-900 py-16 text-white"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-slate-950">
              <BookOpen className="h-3.5 w-3.5" />
              FREE TRIAL CLASS
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Masih Ragu? Coba Gratis 1x Pertemuan Dulu!
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100 sm:text-base">
              Biarkan anak merasakan serunya membuat animasi, game, atau
              rangkaian coding pertama mereka bersama mentor FIN Academy sebelum
              memilih paket berbayar.
            </p>
            <div className="mt-6 space-y-3 text-sm text-blue-100">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-5 w-5 text-amber-300" />
                <span>{BRAND.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-5 w-5 text-emerald-300" />
                <span>WhatsApp Admin: {BRAND.whatsappDisplay}</span>
              </div>
            </div>
          </div>

          <div className="text-slate-900">
            <FreeTrialForm />
          </div>
        </div>
      </section>

      {/* FOOTER & AKSES PORTOFOLIO UJI KOMPETENSI */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <div className="text-lg font-extrabold text-slate-900">
              FIN <span className="text-blue-600">Academy</span>
            </div>
            <p className="text-xs text-slate-500">
              {BRAND.fullName} — {BRAND.tagline} • {BRAND.shortLocation}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              IG: {BRAND.instagram} • FB: {BRAND.facebook} • TikTok:{" "}
              {BRAND.tiktok}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/studio-konten"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-4 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200"
            >
              <Sparkles className="h-4 w-4" />
              3 Konten Medsos &amp; 1 Iklan Meta Ads
            </Link>
            <Link
              href="/presentasi"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
            >
              <Presentation className="h-4 w-4" />
              Buka Slide Portofolio Uji Kompetensi
            </Link>
          </div>
        </div>
      </footer>

      <CheckoutModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </div>
  );
}
