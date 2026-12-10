"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  FileText,
  Loader2,
  LogIn,
  LogOut,
  MessageCircle,
  Receipt,
  Star,
  Target,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import {
  BRAND,
  formatRupiah,
  OrderHistoryItem,
  StudentProgressItem,
} from "@/lib/data";
import {
  fetchOrdersByWhatsappOrStudent,
  fetchStudentProgress,
} from "@/lib/supabase";
import { StudentReportModal } from "@/components/StudentReportModal";
import {
  buildInvoiceWhatsappUrl,
  InvoiceModal,
} from "@/components/InvoiceModal";

export default function PortalPage() {
  const [loginInput, setLoginInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loggedInKey, setLoggedInKey] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentProgressItem | null>(null);
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<"rapor" | "pembayaran">("rapor");
  const [openReport, setOpenReport] = useState(false);
  const [selectedInvoice, setSelectedInvoice] =
    useState<OrderHistoryItem | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const performLogin = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const [progData, orderData] = await Promise.all([
        fetchStudentProgress(trimmed),
        fetchOrdersByWhatsappOrStudent(trimmed),
      ]);

      if (!progData && orderData.length === 0) {
        setErrorMsg(
          "Data tidak ditemukan. Gunakan Nomor WhatsApp yang dipakai saat Checkout atau Kode Siswa demo (FIN-2026-001)."
        );
        return;
      }

      setStudent(progData);
      setOrders(orderData);
      setLoggedInKey(trimmed);
      setActiveTab(progData ? "rapor" : "pembayaran");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await performLogin(loginInput);
  };

  const handleLogout = () => {
    setLoggedInKey(null);
    setStudent(null);
    setOrders([]);
    setLoginInput("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Beranda
            </Link>
            <div className="flex items-center gap-2">
              <img
                src="/images/logo-fin-asli.jpg"
                alt="Logo FIN Academy"
                className="h-9 w-9 rounded-xl border border-blue-100 object-contain p-0.5"
              />
              <div>
                <h1 className="text-sm font-extrabold text-slate-900 sm:text-base">
                  Portal Orang Tua — {BRAND.name}
                </h1>
                <p className="text-[11px] text-slate-500">
                  Cek Rapor Perkembangan Anak &amp; Riwayat Pembayaran Personal
                </p>
              </div>
            </div>
          </div>

          {loggedInKey && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {!loggedInKey ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-blue-100 bg-white p-6 shadow-xl sm:p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <UserCheck className="h-7 w-7" />
            </div>
            <h2 className="text-center text-2xl font-extrabold text-slate-900">
              Masuk ke Portal Orang Tua
            </h2>
            <p className="mt-2 text-center text-sm text-slate-600">
              Masukkan <strong>Nomor WhatsApp</strong> yang digunakan saat
              pendaftaran/checkout atau <strong>Kode Siswa</strong> Anda.
            </p>

            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  No. WhatsApp atau Kode Siswa
                </label>
                <input
                  required
                  type="text"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="Contoh: 081234567890 atau FIN-2026-001"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold focus:border-blue-500 focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 hover:brightness-110 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Memuat Data Personal...
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" />
                    Masuk ke Portal
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="text-center text-xs font-bold text-slate-500">
                Atau coba akun demo sekali klik:
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {["FIN-2026-001", "FIN-2026-002", "FIN-2026-003"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setLoginInput(c);
                      performLogin(c);
                    }}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700 hover:bg-blue-100"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Switch Tabs */}
            <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("rapor")}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                    activeTab === "rapor"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  Perkembangan &amp; Rapor Anak
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("pembayaran")}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                    activeTab === "pembayaran"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Receipt className="h-4 w-4" />
                  Riwayat Pembayaran ({orders.length})
                </button>
              </div>

              {student && activeTab === "rapor" && (
                <button
                  type="button"
                  onClick={() => setOpenReport(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm hover:brightness-105"
                >
                  <FileText className="h-4 w-4" />
                  Buka Popup Rapor &amp; Cetak PDF
                </button>
              )}
            </div>

            {/* TAB 1: RAPOR PERKEMBANGAN ANAK */}
            {activeTab === "rapor" && (
              <div>
                {!student ? (
                  <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center text-sm text-amber-900">
                    Belum ada laporan perkembangan kelas untuk nomor WhatsApp
                    ini. Anda tetap dapat melihat{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("pembayaran")}
                      className="font-bold underline"
                    >
                      Riwayat Pembayaran &amp; Invoice
                    </button>{" "}
                    di tab sebelah.
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-12">
                      <div className="md:col-span-4">
                        <img
                          src={student.photoUrl}
                          alt={student.studentName}
                          className="aspect-[4/3] w-full rounded-2xl object-cover shadow"
                        />
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {student.badges.map((b) => (
                            <span
                              key={b}
                              className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800"
                            >
                              <Award className="h-3 w-3" />
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 md:col-span-8">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs font-bold text-blue-600">
                              {student.studentCode}
                            </span>
                            <h2 className="text-2xl font-extrabold text-slate-900">
                              {student.studentName}
                            </h2>
                            <p className="text-xs text-slate-500">
                              {student.studentAge} Tahun ({student.studentGrade}
                              ) • {student.programName} • {student.learningMode}
                            </p>
                          </div>
                          <span className="rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-extrabold text-white">
                            Level {student.currentLevel} • {student.xpPoints} XP
                          </span>
                        </div>

                        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-800">
                            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                            Karya Fenomenal: {student.projectTitle}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-700">
                            {student.phenomenalWork}
                          </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                            <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                              <CheckCircle2 className="h-4 w-4" />
                              Kelebihan Anak
                            </div>
                            <ul className="mt-2 space-y-1 text-xs text-slate-700">
                              {student.strengths.map((st) => (
                                <li key={st}>• {st}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                            <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800">
                              <Target className="h-4 w-4" />
                              Area Improvement
                            </div>
                            <ul className="mt-2 space-y-1 text-xs text-slate-700">
                              {student.improvements.map((imp) => (
                                <li key={imp}>• {imp}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Progres Setiap Bulannya */}
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="mb-4 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-blue-700">
                        <TrendingUp className="h-4 w-4" />
                        Progres Setiap Bulannya
                      </h3>
                      <div className="overflow-x-auto rounded-2xl border border-slate-200">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-900 text-white">
                            <tr>
                              <th className="p-3">Bulan</th>
                              <th className="p-3">Topik Pembelajaran</th>
                              <th className="p-3">Capaian Karya</th>
                              <th className="p-3">Nilai</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {student.monthlyHistory.map((m) => (
                              <tr key={m.month}>
                                <td className="p-3 font-extrabold text-blue-700">
                                  {m.month}
                                </td>
                                <td className="p-3 font-bold text-slate-800">
                                  {m.topic}
                                </td>
                                <td className="p-3 text-slate-600">
                                  {m.achievement}
                                </td>
                                <td className="p-3 font-bold text-emerald-700">
                                  {m.score}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: RIWAYAT PEMBAYARAN & INVOICE */}
            {activeTab === "pembayaran" && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Riwayat Pembayaran &amp; Invoice
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Klik &ldquo;Lihat &amp; Cetak Invoice&rdquo; untuk mencetak
                  PDF atau mengirim format invoice ke WhatsApp Admin.
                </p>

                {orders.length === 0 ? (
                  <div className="mt-6 rounded-2xl bg-slate-50 p-6 text-center text-sm text-slate-500">
                    Belum ada riwayat transaksi untuk akun ini.
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {orders.map((ord) => (
                      <div
                        key={ord.invoiceCode}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-extrabold text-blue-700">
                              {ord.invoiceCode}
                            </span>
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                              {ord.status}
                            </span>
                          </div>
                          <div className="mt-1 text-sm font-bold text-slate-900">
                            {ord.programName} —{" "}
                            {ord.packageType === "term"
                              ? "Paket Term 3 Bulan"
                              : "Paket Bulanan"}{" "}
                            ({ord.learningMode})
                          </div>
                          <div className="text-xs text-slate-500">
                            Siswa: {ord.studentName} ({ord.studentGrade}) •{" "}
                            {new Date(ord.createdAt).toLocaleDateString(
                              "id-ID"
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <div className="text-right">
                            <div className="text-[10px] text-slate-400">
                              Total
                            </div>
                            <div className="text-base font-extrabold text-slate-900">
                              {formatRupiah(ord.totalAmount)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedInvoice(ord)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                          >
                            <Receipt className="h-4 w-4" />
                            Lihat &amp; Cetak Invoice
                          </button>
                          <a
                            href={buildInvoiceWhatsappUrl(ord)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Kirim WA
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <StudentReportModal
        student={openReport ? student : null}
        onClose={() => setOpenReport(false)}
      />

      <InvoiceModal
        order={selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
      />
    </div>
  );
}
