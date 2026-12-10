"use client";

import {
  Award,
  Calendar,
  CheckCircle2,
  Printer,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import { BRAND, StudentProgressItem } from "@/lib/data";

interface StudentReportModalProps {
  student: StudentProgressItem | null;
  onClose: () => void;
}

export function StudentReportModal({
  student,
  onClose,
}: StudentReportModalProps) {
  if (!student) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        {/* Top Action Bar (Hidden on Print) */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-extrabold text-slate-900">
              Rapor Perkembangan &amp; Karya Siswa
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-blue-700"
            >
              <Printer className="h-4 w-4" />
              Cetak / Simpan PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              aria-label="Tutup Rapor"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Body */}
        <div className="space-y-6 p-6 sm:p-8">
          {/* Header Kop Rapor */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-blue-600 pb-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/logo-fin-asli.jpg"
                alt="Logo FIN Academy"
                className="h-14 w-14 rounded-2xl border border-blue-100 object-contain p-1"
              />
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {BRAND.name} — {BRAND.fullName}
                </h2>
                <p className="text-xs text-slate-500">{BRAND.location}</p>
                <p className="text-xs font-semibold text-blue-600">
                  IG: {BRAND.instagram} • WA: {BRAND.whatsappDisplay}
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-blue-50 px-4 py-2.5 text-right">
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                Laporan Resmi Siswa
              </div>
              <div className="font-mono text-sm font-extrabold text-slate-900">
                {student.studentCode}
              </div>
              <div className="text-xs font-semibold text-slate-600">
                Periode: {student.monthLabel}
              </div>
            </div>
          </div>

          {/* Foto Anak + Biodata Anak */}
          <div className="grid gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-md">
                <img
                  src={student.photoUrl}
                  alt={student.studentName}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {student.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-extrabold text-amber-800"
                  >
                    <Award className="h-3 w-3" />
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {student.studentName}
                  </h3>
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-extrabold text-white">
                    Level {student.currentLevel} • {student.xpPoints} XP
                  </span>
                </div>

                <div className="mt-4 grid gap-2.5 text-xs sm:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-xl bg-white p-2.5">
                    <User className="h-4 w-4 text-blue-600" />
                    <span>
                      <strong>Usia / Kelas:</strong> {student.studentAge} Tahun (
                      {student.studentGrade})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white p-2.5">
                    <Sparkles className="h-4 w-4 text-amber-600" />
                    <span>
                      <strong>Program:</strong> {student.programName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white p-2.5">
                    <Calendar className="h-4 w-4 text-emerald-600" />
                    <span>
                      <strong>Mode Belajar:</strong> {student.learningMode}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white p-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>
                      <strong>Orang Tua:</strong> {student.parentName} (Hadir{" "}
                      {student.attendanceRate}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Karya Fenomenal */}
              <div className="mt-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  Karya Fenomenal: {student.projectTitle}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {student.phenomenalWork}
                </p>
              </div>
            </div>
          </div>

          {/* Progres Setiap Bulannya */}
          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-blue-700">
              <TrendingUp className="h-4 w-4" />
              Progres Pembelajaran Setiap Bulan
            </h4>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="p-3">Periode</th>
                    <th className="p-3">Materi &amp; Topik</th>
                    <th className="p-3">Capaian &amp; Karya</th>
                    <th className="p-3">Evaluasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {student.monthlyHistory.map((m) => (
                    <tr key={m.month}>
                      <td className="p-3 font-extrabold text-blue-700">
                        {m.month}
                      </td>
                      <td className="p-3 font-bold text-slate-800">
                        {m.topic}
                      </td>
                      <td className="p-3 text-slate-600">{m.achievement}</td>
                      <td className="p-3">
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                          {m.score}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Kelebihan Anak & Area Improvement */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
              <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                Kelebihan Anak (Strengths)
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                {student.strengths.map((st) => (
                  <li key={st} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
              <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                <Target className="h-4 w-4" />
                Area Improvement (Pengembangan)
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                {student.improvements.map((imp) => (
                  <li key={imp} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Catatan Mentor */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
            <div className="text-xs font-extrabold text-blue-800">
              Catatan Personal Mentor:
            </div>
            <p className="mt-1 text-sm italic text-slate-700">
              &ldquo;{student.mentorNote}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
