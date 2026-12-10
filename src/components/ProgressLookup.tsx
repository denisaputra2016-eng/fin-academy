"use client";

import { useState } from "react";
import {
  Award,
  CheckCircle,
  FileText,
  Loader2,
  Search,
  Trophy,
  Zap,
} from "lucide-react";
import { SAMPLE_PROGRESS, StudentProgressItem } from "@/lib/data";
import { fetchStudentProgress } from "@/lib/supabase";
import { StudentReportModal } from "./StudentReportModal";

export function ProgressLookup() {
  const [code, setCode] = useState("FIN-2026-001");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<StudentProgressItem | null>(
    SAMPLE_PROGRESS[0]
  );
  const [notFound, setNotFound] = useState(false);
  const [openReport, setOpenReport] = useState(false);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNotFound(false);
    try {
      const data = await fetchStudentProgress(code);
      if (data) {
        setProgress(data);
      } else {
        setProgress(null);
        setNotFound(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-xl sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <Trophy className="h-3.5 w-3.5" />
            Portal Laporan Orang Tua
          </span>
          <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
            Cek Laporan Perkembangan &amp; Karya Anak
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Coba masukkan kode siswa demo:{" "}
            <button
              type="button"
              onClick={() => setCode("FIN-2026-001")}
              className="font-mono font-bold text-blue-600 underline"
            >
              FIN-2026-001
            </button>
            ,{" "}
            <button
              type="button"
              onClick={() => setCode("FIN-2026-002")}
              className="font-mono font-bold text-blue-600 underline"
            >
              FIN-2026-002
            </button>
            , atau{" "}
            <button
              type="button"
              onClick={() => setCode("FIN-2026-003")}
              className="font-mono font-bold text-blue-600 underline"
            >
              FIN-2026-003
            </button>
          </p>
        </div>

        <form onSubmit={handleLookup} className="flex w-full gap-2 md:w-auto">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Kode Siswa (FIN-2026-001)"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 font-mono text-sm font-semibold uppercase focus:border-blue-500 focus:outline-none md:w-56"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Cek
          </button>
        </form>
      </div>

      {notFound && (
        <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm font-medium text-amber-800">
          Kode siswa tidak ditemukan. Gunakan salah satu kode demo di atas.
        </div>
      )}

      {progress && (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-blue-200">
                {progress.studentCode}
              </span>
              <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
                Level {progress.currentLevel}
              </span>
            </div>
            <h4 className="mt-3 text-xl font-extrabold">
              {progress.studentName}
            </h4>
            <p className="text-sm text-blue-100">{progress.programName}</p>
            <p className="mt-1 text-xs text-blue-200">{progress.learningMode}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-white/10 p-3">
              <div>
                <div className="flex items-center gap-1 text-xs text-blue-200">
                  <Zap className="h-3.5 w-3.5 text-amber-300" />
                  Total XP
                </div>
                <div className="text-lg font-extrabold">
                  {progress.xpPoints} XP
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-xs text-blue-200">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-300" />
                  Kehadiran
                </div>
                <div className="text-lg font-extrabold">
                  {progress.attendanceRate}%
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50 p-5 lg:col-span-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Proyek {progress.monthLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {progress.badges.map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800"
                    >
                      <Award className="h-3 w-3" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
              <h5 className="mt-2 text-lg font-extrabold text-slate-900">
                {progress.projectTitle}
              </h5>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {progress.projectSummary}
              </p>
              <div className="mt-4 rounded-xl border border-blue-100 bg-white p-3.5">
                <span className="text-xs font-bold text-slate-500">
                  Catatan Mentor:
                </span>
                <p className="mt-0.5 text-sm italic text-slate-700">
                  &ldquo;{progress.mentorNote}&rdquo;
                </p>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setOpenReport(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110"
              >
                <FileText className="h-4 w-4" />
                Lihat Rapor Lengkap (Popup &amp; Cetak PDF)
              </button>
            </div>
          </div>
        </div>
      )}

      <StudentReportModal
        student={openReport ? progress : null}
        onClose={() => setOpenReport(false)}
      />
    </div>
  );
}
