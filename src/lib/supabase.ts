import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  OrderHistoryItem,
  PROGRAMS,
  ProgramItem,
  SAMPLE_ORDERS,
  SAMPLE_PROGRESS,
  StudentProgressItem,
} from "./data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes("your-project-id") &&
    !supabaseAnonKey.includes("your-supabase-anon-key")
);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}

export interface CreateOrderPayload {
  programId: string;
  programName: string;
  packageType: "monthly" | "term";
  learningMode: "offline" | "online";
  schedulePref: string;
  parentName: string;
  whatsapp: string;
  email?: string;
  studentName: string;
  studentAge: number;
  studentGrade: string;
  notes?: string;
  totalAmount: number;
}

export interface OrderResult {
  invoiceCode: string;
  persistedTo: "supabase" | "local";
  createdAt: string;
  fallbackReason?: string;
}

export async function createOrder(
  payload: CreateOrderPayload
): Promise<OrderResult> {
  const invoiceCode = `FIN-INV-${Date.now().toString().slice(-6)}`;
  const createdAt = new Date().toISOString();
  const supabase = getSupabaseClient();

  if (!supabase) {
    return {
      invoiceCode,
      persistedTo: "local",
      createdAt,
      fallbackReason:
        "Env NEXT_PUBLIC_SUPABASE_URL / ANON_KEY belum terbaca saat build Vercel",
    };
  }

  const { error } = await supabase.from("orders").insert({
    invoice_code: invoiceCode,
    program_id: payload.programId,
    program_name: payload.programName,
    package_type: payload.packageType,
    learning_mode: payload.learningMode,
    schedule_pref: payload.schedulePref,
    parent_name: payload.parentName,
    whatsapp: payload.whatsapp,
    email: payload.email || null,
    student_name: payload.studentName,
    student_age: payload.studentAge,
    student_grade: payload.studentGrade,
    notes: payload.notes || null,
    total_amount: payload.totalAmount,
    status: "pending_payment",
  });

  if (!error) {
    return { invoiceCode, persistedTo: "supabase", createdAt };
  }
  console.warn("Supabase insert order fallback:", error.message);

  return {
    invoiceCode,
    persistedTo: "local",
    createdAt,
    fallbackReason: error.message,
  };
}

export interface CreateTrialPayload {
  parentName: string;
  whatsapp: string;
  studentName: string;
  studentGrade: string;
  programInterest: string;
  learningMode: "offline" | "online";
  preferredDay: string;
}

export interface TrialResult {
  bookingCode: string;
  persistedTo: "supabase" | "local";
}

export async function createTrialBooking(
  payload: CreateTrialPayload
): Promise<TrialResult> {
  const bookingCode = `FIN-TRIAL-${Date.now().toString().slice(-5)}`;
  const supabase = getSupabaseClient();

  if (supabase) {
    const { error } = await supabase.from("trial_bookings").insert({
      booking_code: bookingCode,
      parent_name: payload.parentName,
      whatsapp: payload.whatsapp,
      student_name: payload.studentName,
      student_grade: payload.studentGrade,
      program_interest: payload.programInterest,
      learning_mode: payload.learningMode,
      preferred_day: payload.preferredDay,
      status: "scheduled",
    });

    if (!error) {
      return { bookingCode, persistedTo: "supabase" };
    }
    console.warn("Supabase insert trial fallback:", error.message);
  }

  return { bookingCode, persistedTo: "local" };
}

export async function fetchPrograms(): Promise<ProgramItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return PROGRAMS;

  const { data, error } = await supabase
    .from("programs")
    .select("*")
    .eq("is_active", true)
    .order("monthly_price", { ascending: true });

  if (error || !data || data.length === 0) {
    return PROGRAMS;
  }

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    ageRange: row.age_range,
    gradeLevel: row.grade_level,
    tagline: row.tagline,
    description: row.description,
    topics: row.topics || [],
    monthlyPrice: row.monthly_price,
    termPrice: row.term_price,
    sessionsPerMonth: row.sessions_per_month,
    durationMinutes: row.duration_minutes,
    badgeColor: (row.badge_color as "amber" | "blue" | "indigo") || "blue",
    sampleProject:
      PROGRAMS.find((p) => p.id === row.id)?.sampleProject ||
      "Proyek Coding & IoT Bulanan",
  }));
}

export async function fetchStudentProgress(
  query: string
): Promise<StudentProgressItem | null> {
  const normalized = query.trim().toUpperCase();
  const cleanPhone = query.replace(/\D/g, "");
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("student_progress")
      .select("*")
      .eq("student_code", normalized)
      .maybeSingle();

    if (!error && data) {
      const sampleMatch = SAMPLE_PROGRESS.find(
        (s) => s.studentCode === data.student_code
      );
      return {
        studentCode: data.student_code,
        studentName: data.student_name,
        photoUrl: sampleMatch?.photoUrl || "/images/real-showcase.jpg",
        studentAge: sampleMatch?.studentAge || 9,
        studentGrade: sampleMatch?.studentGrade || "SD",
        parentName: sampleMatch?.parentName || "Orang Tua Siswa",
        whatsapp: sampleMatch?.whatsapp || "081234567890",
        programName: data.program_name,
        learningMode: data.learning_mode,
        currentLevel: data.current_level,
        xpPoints: data.xp_points,
        badges: data.badges || [],
        monthLabel: data.month_label,
        projectTitle: data.project_title,
        phenomenalWork:
          sampleMatch?.phenomenalWork || data.project_summary,
        projectSummary: data.project_summary,
        strengths: sampleMatch?.strengths || [
          "Antusias dan aktif bertanya saat praktik coding.",
        ],
        improvements: sampleMatch?.improvements || [
          "Terus berlatih debugging mandiri setiap pekan.",
        ],
        mentorNote: data.mentor_note,
        attendanceRate: data.attendance_rate,
        monthlyHistory: sampleMatch?.monthlyHistory || [
          {
            month: data.month_label,
            topic: data.project_title,
            achievement: data.project_summary,
            score: "92 / 100 (Sangat Baik)",
          },
        ],
      };
    }
  }

  return (
    SAMPLE_PROGRESS.find(
      (item) =>
        item.studentCode === normalized ||
        (cleanPhone.length >= 6 &&
          item.whatsapp.replace(/\D/g, "").endsWith(cleanPhone.slice(-8)))
    ) || null
  );
}

export async function fetchOrdersByWhatsappOrStudent(
  whatsappOrCode: string
): Promise<OrderHistoryItem[]> {
  const cleanPhone = whatsappOrCode.replace(/\D/g, "");
  const normalizedCode = whatsappOrCode.trim().toUpperCase();

  // Cari nomor WA dari sample student jika user login pakai kode siswa
  const matchedStudent = SAMPLE_PROGRESS.find(
    (s) => s.studentCode === normalizedCode
  );
  const targetPhone = matchedStudent
    ? matchedStudent.whatsapp.replace(/\D/g, "")
    : cleanPhone;

  const supabase = getSupabaseClient();
  const results: OrderHistoryItem[] = [];

  if (supabase && targetPhone.length >= 6) {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .ilike("whatsapp", `%${targetPhone.slice(-8)}%`)
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      for (const row of data) {
        results.push({
          invoiceCode: row.invoice_code,
          programName: row.program_name,
          packageType: row.package_type,
          learningMode: row.learning_mode,
          schedulePref: row.schedule_pref,
          parentName: row.parent_name,
          whatsapp: row.whatsapp,
          studentName: row.student_name,
          studentGrade: row.student_grade,
          totalAmount: row.total_amount,
          status:
            row.status === "pending_payment"
              ? "Menunggu Pembayaran"
              : row.status,
          createdAt: row.created_at,
        });
      }
    }
  }

  // Gabungkan dengan sample orders bila cocok dengan akun demo
  const sampleMatches = SAMPLE_ORDERS.filter(
    (o) =>
      targetPhone.length >= 6 &&
      o.whatsapp.replace(/\D/g, "").endsWith(targetPhone.slice(-8))
  );

  return [...results, ...sampleMatches];
}
