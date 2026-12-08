export interface ProgramItem {
  id: string;
  slug: string;
  name: string;
  ageRange: string;
  gradeLevel: string;
  tagline: string;
  description: string;
  topics: string[];
  monthlyPrice: number;
  termPrice: number;
  sessionsPerMonth: number;
  durationMinutes: number;
  badgeColor: "amber" | "blue" | "indigo";
  sampleProject: string;
}

export interface StudentProgressItem {
  studentCode: string;
  studentName: string;
  programName: string;
  learningMode: string;
  currentLevel: number;
  xpPoints: number;
  badges: string[];
  monthLabel: string;
  projectTitle: string;
  projectSummary: string;
  mentorNote: string;
  attendanceRate: number;
}

export const BRAND = {
  name: "FIN Academy",
  fullName: "Fun & Innovative Coding",
  tagline: "Belajar Coding Seru Sejak Dini",
  location: "Perumahan Taman Krakatau, Kec. Waringinkurung, Kab. Serang, Banten",
  shortLocation: "Taman Krakatau, Kab. Serang, Banten",
  instagram: "@finacademy.id",
  facebook: "FIN Academy Indonesia",
  tiktok: "@finacademy.id",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  email: "halo@finacademy.id",
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: "little-coder",
    slug: "little-coder",
    name: "Little Coder",
    ageRange: "5 – 7 Tahun",
    gradeLevel: "TK – SD Kelas 1",
    tagline: "Computational Thinking & Visual Block Coding",
    description:
      "Mengenalkan logika berpikir komputasional lewat permainan interaktif, pengenalan pola, dan visual block coding ramah anak (ScratchJr) dengan pendekatan bilingual & gamifikasi.",
    topics: [
      "Computational Thinking",
      "Unplugged Logic Games",
      "ScratchJr Visual Coding",
      "Interactive Storytelling",
    ],
    monthlyPrice: 250000,
    termPrice: 690000,
    sessionsPerMonth: 4,
    durationMinutes: 90,
    badgeColor: "amber",
    sampleProject: "Animasi Cerita Interaktif & Puzzle Robot",
  },
  {
    id: "junior-coder",
    slug: "junior-coder",
    name: "Junior Coder",
    ageRange: "8 – 11 Tahun",
    gradeLevel: "SD Kelas 2 – 6",
    tagline: "Game Creation, Web HTML & Dasar IoT",
    description:
      "Anak belajar merancang game 2D sendiri dengan Scratch, membuat halaman website pertama menggunakan HTML/CSS, serta merakit proyek dasar IoT dengan sensor & LED.",
    topics: [
      "Scratch Game Design",
      "HTML & CSS Dasar",
      "Dasar IoT & Sensor",
      "Algorithm & Debugging",
    ],
    monthlyPrice: 300000,
    termPrice: 825000,
    sessionsPerMonth: 4,
    durationMinutes: 90,
    badgeColor: "blue",
    sampleProject: "Game 2D Berbasis Skor & Lampu Pintar IoT",
  },
  {
    id: "teen-developer",
    slug: "teen-developer",
    name: "Teen Developer",
    ageRange: "12 – 15 Tahun",
    gradeLevel: "SMP Kelas 7 – 9",
    tagline: "Python, C++, Java & Smart IoT Project",
    description:
      "Pemrograman berbasis teks standar industri untuk remaja SMP: membangun aplikasi logika dengan Python, C++, dan Java, website modern, hingga proyek Smart IoT.",
    topics: [
      "Python Programming",
      "C++ & Java Fundamentals",
      "HTML/CSS/JS Web Dev",
      "Smart IoT & Otomasi",
    ],
    monthlyPrice: 350000,
    termPrice: 950000,
    sessionsPerMonth: 4,
    durationMinutes: 90,
    badgeColor: "indigo",
    sampleProject: "Aplikasi Python, Web Portfolio & Smart Room IoT",
  },
];

export const SAMPLE_PROGRESS: StudentProgressItem[] = [
  {
    studentCode: "FIN-2026-001",
    studentName: "Rafa Pratama",
    programName: "Junior Coder (SD 2–6)",
    learningMode: "Offline - Taman Krakatau",
    currentLevel: 3,
    xpPoints: 1250,
    badges: ["Logic Explorer", "Game Creator", "IoT Starter"],
    monthLabel: "Bulan 2 (4 Pertemuan)",
    projectTitle: "Game Tangkap Buah & Lampu Lalu Lintas Mini",
    projectSummary:
      "Rafa berhasil membuat game 2D di Scratch dengan sistem skor dan merangkai LED lalu lintas otomatis menggunakan sensor tombol.",
    mentorNote:
      "Rafa sangat antusias saat sesi praktik IoT dan mulai terbiasa melakukan debugging mandiri tanpa takut salah.",
    attendanceRate: 100,
  },
  {
    studentCode: "FIN-2026-002",
    studentName: "Aisyah Putri",
    programName: "Teen Developer (SMP)",
    learningMode: "Online - Zoom Interactive",
    currentLevel: 4,
    xpPoints: 1840,
    badges: ["Python Ninja", "Web Builder", "Clean Code"],
    monthLabel: "Bulan 3 (12 Pertemuan)",
    projectTitle: "Kalkulator Pintar Python & Web Profil Pribadi",
    projectSummary:
      "Aisyah menyelesaikan skrip Python dengan perulangan & fungsi serta mempublikasikan halaman web HTML pertamanya.",
    mentorNote:
      "Pemahaman algoritma percabangan dan struktur kode Aisyah sangat baik. Siap lanjut ke modul C++ & Smart IoT.",
    attendanceRate: 100,
  },
  {
    studentCode: "FIN-2026-003",
    studentName: "Kenzo Wijaya",
    programName: "Little Coder (TK–SD 1)",
    learningMode: "Offline - Taman Krakatau",
    currentLevel: 2,
    xpPoints: 780,
    badges: ["Pattern Master", "Storyteller"],
    monthLabel: "Bulan 1 (4 Pertemuan)",
    projectTitle: "Animasi Petualangan Robot Ramah",
    projectSummary:
      "Kenzo menyusun urutan blok gerak dan suara di ScratchJr untuk menceritakan robot yang membantu membersihkan taman.",
    mentorNote:
      "Fokus dan kemampuan menyusun urutan langkah (sequencing) Kenzo meningkat pesat.",
    attendanceRate: 100,
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
