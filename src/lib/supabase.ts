import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  PROGRAMS,
  ProgramItem,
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
      fallbackReason: "Env NEXT_PUBLIC_SUPABASE_URL / ANON_KEY belum terbaca saat build Vercel",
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
  studentCode: string
): Promise<StudentProgressItem | null> {
  const normalized = studentCode.trim().toUpperCase();
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("student_progress")
      .select("*")
      .eq("student_code", normalized)
      .maybeSingle();

    if (!error && data) {
      return {
        studentCode: data.student_code,
        studentName: data.student_name,
        programName: data.program_name,
        learningMode: data.learning_mode,
        currentLevel: data.current_level,
        xpPoints: data.xp_points,
        badges: data.badges || [],
        monthLabel: data.month_label,
        projectTitle: data.project_title,
        projectSummary: data.project_summary,
        mentorNote: data.mentor_note,
        attendanceRate: data.attendance_rate,
      };
    }
  }

  return (
    SAMPLE_PROGRESS.find((item) => item.studentCode === normalized) || null
  );
}
