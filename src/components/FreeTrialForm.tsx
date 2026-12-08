"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Sparkles } from "lucide-react";
import { BRAND, PROGRAMS } from "@/lib/data";
import { createTrialBooking, TrialResult } from "@/lib/supabase";

export function FreeTrialForm() {
  const [parentName, setParentName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentGrade, setStudentGrade] = useState("SD Kelas 3");
  const [programInterest, setProgramInterest] = useState("Junior Coder");
  const [learningMode, setLearningMode] = useState<"offline" | "online">(
    "offline"
  );
  const [preferredDay, setPreferredDay] = useState("Sabtu Pagi (09.30 WIB)");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TrialResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await createTrialBooking({
        parentName,
        whatsapp,
        studentName,
        studentGrade,
        programInterest,
        learningMode,
        preferredDay,
      });
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    const waText = encodeURIComponent(
      `Halo FIN Academy! Saya baru booking Free Trial Class:\n` +
        `Kode Booking: ${result.bookingCode}\n` +
        `Anak: ${studentName} (${studentGrade})\n` +
        `Program: ${programInterest} (${learningMode})\n` +
        `Jadwal: ${preferredDay}`
    );
    return (
      <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-xl">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">
          Slot Free Trial Terjadwal!
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Kode Booking:{" "}
          <span className="font-mono font-bold text-blue-700">
            {result.bookingCode}
          </span>
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={`https://wa.me/${BRAND.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Konfirmasi ke WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            Booking Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-blue-100 bg-white p-6 shadow-xl sm:p-8"
    >
      <div className="mb-5 flex items-center gap-2 text-sm font-bold text-amber-600">
        <Sparkles className="h-4 w-4" />
        GRATIS 1x Sesi Coba (Rp 0) — Kuota Terbatas per Minggu
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Nama Orang Tua *
          </label>
          <input
            required
            type="text"
            placeholder="Nama Ayah/Bunda"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Nomor WhatsApp *
          </label>
          <input
            required
            type="tel"
            placeholder="0812xxxxxxxx"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Nama Anak *
          </label>
          <input
            required
            type="text"
            placeholder="Nama panggilan/lengkap anak"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Kelas / Jenjang Sekolah *
          </label>
          <input
            required
            type="text"
            placeholder="Contoh: TK B / SD 4 / SMP 7"
            value={studentGrade}
            onChange={(e) => setStudentGrade(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Minat Program
          </label>
          <select
            value={programInterest}
            onChange={(e) => setProgramInterest(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          >
            {PROGRAMS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} ({p.gradeLevel})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Mode Belajar
          </label>
          <select
            value={learningMode}
            onChange={(e) =>
              setLearningMode(e.target.value as "offline" | "online")
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="offline">Offline — Taman Krakatau, Serang</option>
            <option value="online">Online — Live Zoom</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-xs font-bold text-slate-700">
          Pilihan Hari Trial
        </label>
        <select
          value={preferredDay}
          onChange={(e) => setPreferredDay(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="Sabtu Pagi (09.30 WIB)">Sabtu Pagi (09.30 WIB)</option>
          <option value="Sabtu Siang (13.30 WIB)">
            Sabtu Siang (13.30 WIB)
          </option>
          <option value="Minggu Pagi (09.30 WIB)">
            Minggu Pagi (09.30 WIB)
          </option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:brightness-110 disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Menyimpan Jadwal...
          </>
        ) : (
          "Amankan Kursi Free Trial Gratis"
        )}
      </button>
    </form>
  );
}
