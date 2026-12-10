"use client";

import { useState } from "react";
import { Loader2, MapPin, MonitorPlay, ShoppingBag, X } from "lucide-react";
import { formatRupiah, OrderHistoryItem, ProgramItem } from "@/lib/data";
import { createOrder, OrderResult } from "@/lib/supabase";
import { InvoiceModal } from "./InvoiceModal";

interface CheckoutModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function CheckoutModal({ program, onClose }: CheckoutModalProps) {
  const [packageType, setPackageType] = useState<"monthly" | "term">("term");
  const [learningMode, setLearningMode] = useState<"offline" | "online">(
    "offline"
  );
  const [schedulePref, setSchedulePref] = useState("Sabtu Pagi (09.30 WIB)");
  const [parentName, setParentName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentAge, setStudentAge] = useState("9");
  const [studentGrade, setStudentGrade] = useState("SD Kelas 4");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OrderResult | null>(null);

  if (!program) return null;

  const totalAmount =
    packageType === "monthly" ? program.monthlyPrice : program.termPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderRes = await createOrder({
        programId: program.id,
        programName: program.name,
        packageType,
        learningMode,
        schedulePref,
        parentName,
        whatsapp,
        email,
        studentName,
        studentAge: Number(studentAge) || 8,
        studentGrade,
        notes,
        totalAmount,
      });
      setResult(orderRes);
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    const invoiceOrder: OrderHistoryItem = {
      invoiceCode: result.invoiceCode,
      programName: program.name,
      packageType,
      learningMode,
      schedulePref,
      parentName,
      whatsapp,
      studentName,
      studentGrade,
      totalAmount,
      status: "Menunggu Pembayaran",
      createdAt: result.createdAt,
    };

    const persistedMsg =
      result.persistedTo === "supabase"
        ? "Invoice & pendaftaran berhasil tersimpan ke Database Supabase."
        : `Tersimpan di Mode Demo Lokal.${
            result.fallbackReason ? ` (${result.fallbackReason})` : ""
          }`;

    return (
      <InvoiceModal
        order={invoiceOrder}
        persistedInfo={persistedMsg}
        onClose={onClose}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
          aria-label="Tutup"
        >
          <X className="h-5 w-5" />
        </button>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Checkout Program {program.name}
              </h3>
              <p className="text-xs font-medium text-slate-500">
                {program.gradeLevel} • {program.tagline}
              </p>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
              1. Pilih Paket Belajar
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPackageType("monthly")}
                className={`rounded-2xl border-2 p-4 text-left transition ${
                  packageType === "monthly"
                    ? "border-blue-600 bg-blue-50/70"
                    : "border-slate-200 hover:border-blue-200"
                }`}
              >
                <div className="text-xs font-bold text-slate-500">
                  Paket Bulanan (4x Sesi)
                </div>
                <div className="mt-1 text-lg font-extrabold text-slate-900">
                  {formatRupiah(program.monthlyPrice)}
                  <span className="text-xs font-normal text-slate-500">
                    /bln
                  </span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setPackageType("term")}
                className={`relative rounded-2xl border-2 p-4 text-left transition ${
                  packageType === "term"
                    ? "border-blue-600 bg-blue-50/70"
                    : "border-slate-200 hover:border-blue-200"
                }`}
              >
                <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                  HEMAT
                </span>
                <div className="text-xs font-bold text-slate-500">
                  Paket Term 3 Bulan (12x Sesi)
                </div>
                <div className="mt-1 text-lg font-extrabold text-blue-700">
                  {formatRupiah(program.termPrice)}
                  <span className="text-xs font-normal text-slate-500">
                    /3 bln
                  </span>
                </div>
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
              2. Pilih Mode &amp; Jadwal
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setLearningMode("offline")}
                className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left text-sm transition ${
                  learningMode === "offline"
                    ? "border-blue-600 bg-blue-50/70 font-bold text-blue-900"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                <MapPin className="h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <div>Offline Taman Krakatau</div>
                  <div className="text-[11px] font-normal text-slate-500">
                    Kab. Serang, Banten
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setLearningMode("online")}
                className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left text-sm transition ${
                  learningMode === "online"
                    ? "border-blue-600 bg-blue-50/70 font-bold text-blue-900"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                <MonitorPlay className="h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <div>Online Interaktif</div>
                  <div className="text-[11px] font-normal text-slate-500">
                    Live via Zoom + Mentor
                  </div>
                </div>
              </button>
            </div>

            <select
              value={schedulePref}
              onChange={(e) => setSchedulePref(e.target.value)}
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:outline-none"
            >
              <option value="Sabtu Pagi (09.30 WIB)">
                Sabtu Pagi (09.30 – 11.00 WIB)
              </option>
              <option value="Sabtu Siang (13.30 WIB)">
                Sabtu Siang (13.30 – 15.00 WIB)
              </option>
              <option value="Minggu Pagi (09.30 WIB)">
                Minggu Pagi (09.30 – 11.00 WIB)
              </option>
              <option value="Selasa/Kamis Sore (16.00 WIB)">
                Weekday Sore — Selasa/Kamis (16.00 – 17.30 WIB)
              </option>
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Nama Orang Tua / Wali *
              </label>
              <input
                required
                type="text"
                placeholder="Contoh: Ibu Rina"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                No. WhatsApp Aktif *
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
                Nama Lengkap Anak *
              </label>
              <input
                required
                type="text"
                placeholder="Contoh: Rafa Pratama"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Usia *
                </label>
                <input
                  required
                  type="number"
                  min={4}
                  max={16}
                  value={studentAge}
                  onChange={(e) => setStudentAge(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Jenjang *
                </label>
                <input
                  required
                  type="text"
                  placeholder="SD Kelas 4"
                  value={studentGrade}
                  onChange={(e) => setStudentGrade(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Email (untuk e-invoice &amp; laporan)
              </label>
              <input
                type="email"
                placeholder="ortu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Catatan Khusus (opsional)
              </label>
              <input
                type="text"
                placeholder="Minat game / IoT / belum pernah coding"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-900 p-4 text-white sm:flex-row">
            <div>
              <span className="text-xs text-slate-400">Total Tagihan</span>
              <div className="text-2xl font-extrabold text-amber-400">
                {formatRupiah(totalAmount)}
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:brightness-105 disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Memproses...
                </>
              ) : (
                "Buat Invoice & Daftar Sekarang"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
