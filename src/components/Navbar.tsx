"use client";

import Link from "next/link";
import { Code2, Menu, Presentation, Sparkles, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-600/20">
            <Code2 className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              FIN <span className="text-blue-600">Academy</span>
            </span>
            <span className="block text-[11px] font-medium text-amber-600">
              Fun &amp; Innovative Coding
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          <a href="#program" className="transition hover:text-blue-600">
            Program
          </a>
          <a href="#keunggulan" className="transition hover:text-blue-600">
            Keunggulan
          </a>
          <a href="#progress" className="transition hover:text-blue-600">
            Cek Progress
          </a>
          <a href="#trial" className="transition hover:text-blue-600">
            Free Trial
          </a>
          <Link
            href="/studio-konten"
            className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-amber-700 transition hover:bg-amber-100"
          >
            <Sparkles className="h-4 w-4" />
            Studio Konten
          </Link>
          <Link
            href="/presentasi"
            className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-blue-700 transition hover:bg-blue-100"
          >
            <Presentation className="h-4 w-4" />
            Slide Portofolio
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#trial"
            className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-sm shadow-orange-500/20 transition hover:brightness-105"
          >
            Daftar Free Trial
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-semibold text-slate-700">
            <a href="#program" onClick={() => setOpen(false)}>
              Program Kursus
            </a>
            <a href="#keunggulan" onClick={() => setOpen(false)}>
              Keunggulan
            </a>
            <a href="#progress" onClick={() => setOpen(false)}>
              Cek Progress Anak
            </a>
            <a href="#trial" onClick={() => setOpen(false)}>
              Daftar Free Trial
            </a>
            <Link
              href="/studio-konten"
              onClick={() => setOpen(false)}
              className="text-amber-700"
            >
              Studio Konten &amp; Meta Ads
            </Link>
            <Link
              href="/presentasi"
              onClick={() => setOpen(false)}
              className="text-blue-700"
            >
              Slide Portofolio Uji Kompetensi
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
