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

export interface MonthlyProgressEntry {
  month: string;
  topic: string;
  achievement: string;
  score: string;
}

export interface StudentProgressItem {
  studentCode: string;
  studentName: string;
  photoUrl: string;
  studentAge: number;
  studentGrade: string;
  parentName: string;
  whatsapp: string;
  programName: string;
  learningMode: string;
  currentLevel: number;
  xpPoints: number;
  badges: string[];
  monthLabel: string;
  projectTitle: string;
  phenomenalWork: string;
  projectSummary: string;
  strengths: string[];
  improvements: string[];
  mentorNote: string;
  attendanceRate: number;
  monthlyHistory: MonthlyProgressEntry[];
}

export interface OrderHistoryItem {
  invoiceCode: string;
  programName: string;
  packageType: "monthly" | "term";
  learningMode: "offline" | "online";
  schedulePref: string;
  parentName: string;
  whatsapp: string;
  studentName: string;
  studentGrade: string;
  totalAmount: number;
  status: string;
  createdAt: string;
}

export const BRAND = {
  name: "FIN Academy",
  fullName: "Fun & Innovative Coding",
  tagline: "Belajar Coding Seru Sejak Dini",
  location: "Perumahan Jl. Taman Krakatau No. C8, Kec. Waringinkurung, Kab. Serang, Banten 42453",
  shortLocation: "Taman Krakatau No. C8, Kab. Serang, Banten",
  instagram: "@finacademy.id",
  facebook: "FIN Academy Indonesia",
  tiktok: "@finacademy.id",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6287764324486",
  whatsappDisplay: "0877-6432-4486",
  email: "halo@finacademy.id",
  bankInfo: "BCA 2450-8899-11 a.n. FIN Academy Indonesia",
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
    photoUrl: "/images/real-showcase.jpg",
    studentAge: 10,
    studentGrade: "SD Kelas 4",
    parentName: "Ibu Rina",
    whatsapp: "081234567890",
    programName: "Junior Coder (SD 2–6)",
    learningMode: "Offline - Taman Krakatau",
    currentLevel: 3,
    xpPoints: 1250,
    badges: ["Logic Explorer", "Game Creator", "IoT Starter"],
    monthLabel: "Bulan 3 (12 Pertemuan)",
    projectTitle: "Game Tangkap Buah & Lampu Lalu Lintas Mini IoT",
    phenomenalWork:
      "Berhasil menggabungkan logika Scratch dengan rangkaian LED Lalu Lintas Otomatis menggunakan sensor tombol & timer akurat.",
    projectSummary:
      "Rafa berhasil membuat game 2D di Scratch dengan sistem skor/nyawa dan merangkai LED lalu lintas otomatis menggunakan sensor tombol.",
    strengths: [
      "Cepat memahami logika percabangan (if-else) dan perulangan.",
      "Sangat antusias saat praktik merakit hardware & sensor IoT.",
      "Berani mempresentasikan karya di depan mentor dan orang tua.",
    ],
    improvements: [
      "Perlu lebih teliti mengecek penamaan variabel agar kode lebih rapi.",
      "Membiasakan membaca pesan error sebelum meminta bantuan mentor.",
    ],
    mentorNote:
      "Rafa sangat antusias saat sesi praktik IoT dan mulai terbiasa melakukan debugging mandiri tanpa takut salah.",
    attendanceRate: 100,
    monthlyHistory: [
      {
        month: "Bulan 1",
        topic: "Logika Dasar & Animasi Scratch",
        achievement: "Membuat cerita interaktif dengan 3 karakter bergerak.",
        score: "90 / 100 (Sangat Baik)",
      },
      {
        month: "Bulan 2",
        topic: "Scratch Game Design (Variabel & Skor)",
        achievement: "Game Tangkap Buah dengan timer & level kecepatan.",
        score: "92 / 100 (Sangat Baik)",
      },
      {
        month: "Bulan 3",
        topic: "Dasar IoT & Sensor LED",
        achievement: "Rangkaian Lampu Lalu Lintas Mini otomatis.",
        score: "95 / 100 (Istimewa)",
      },
    ],
  },
  {
    studentCode: "FIN-2026-002",
    studentName: "Aisyah Putri",
    photoUrl: "/images/real-classroom.jpg",
    studentAge: 13,
    studentGrade: "SMP Kelas 8",
    parentName: "Bapak Hendra",
    whatsapp: "081298765432",
    programName: "Teen Developer (SMP)",
    learningMode: "Online - Zoom Interactive",
    currentLevel: 4,
    xpPoints: 1840,
    badges: ["Python Ninja", "Web Builder", "Clean Code"],
    monthLabel: "Bulan 3 (12 Pertemuan)",
    projectTitle: "Kalkulator Pintar Python & Web Profil Pribadi",
    phenomenalWork:
      "Membangun Web Portofolio HTML/CSS responsif dan skrip Python konversi nilai otomatis dengan struktur fungsi modular.",
    projectSummary:
      "Aisyah menyelesaikan skrip Python dengan perulangan & fungsi serta mempublikasikan halaman web HTML pertamanya.",
    strengths: [
      "Penulisan sintaks Python & HTML sangat rapi dan terstruktur.",
      "Mandiri dalam mencari solusi saat sesi live coding Zoom.",
      "Mampu menjelaskan alur algoritma dengan bahasa yang jelas.",
    ],
    improvements: [
      "Meningkatkan kecepatan mengetik tanda baca kode (kurung kurawal & titik koma untuk persiapan C++).",
    ],
    mentorNote:
      "Pemahaman algoritma percabangan dan struktur kode Aisyah sangat baik. Siap lanjut ke modul C++ & Smart IoT.",
    attendanceRate: 100,
    monthlyHistory: [
      {
        month: "Bulan 1",
        topic: "Web Development Dasar (HTML & CSS)",
        achievement: "Website Profil Pribadi 2 halaman dengan styling modern.",
        score: "93 / 100 (Sangat Baik)",
      },
      {
        month: "Bulan 2",
        topic: "Python Fundamentals (Loop & Function)",
        achievement: "Kalkulator Pintar & Mini Quiz CLI di Python.",
        score: "94 / 100 (Sangat Baik)",
      },
      {
        month: "Bulan 3",
        topic: "Algoritma Lanjutan & Persiapan C++",
        achievement: "Program pengelolaan data nilai siswa berbasis array.",
        score: "96 / 100 (Istimewa)",
      },
    ],
  },
  {
    studentCode: "FIN-2026-003",
    studentName: "Kenzo Wijaya",
    photoUrl: "/images/real-coding-iot.jpg",
    studentAge: 6,
    studentGrade: "TK B",
    parentName: "Ibu Dewi",
    whatsapp: "081311223344",
    programName: "Little Coder (TK–SD 1)",
    learningMode: "Offline - Taman Krakatau",
    currentLevel: 2,
    xpPoints: 780,
    badges: ["Pattern Master", "Storyteller"],
    monthLabel: "Bulan 2 (8 Pertemuan)",
    projectTitle: "Animasi Petualangan Robot Ramah",
    phenomenalWork:
      "Menyusun 18 blok perintah berurutan di ScratchJr dengan suara rekaman sendiri untuk misi Robot Penjaga Taman.",
    projectSummary:
      "Kenzo menyusun urutan blok gerak dan suara di ScratchJr untuk menceritakan robot yang membantu membersihkan taman.",
    strengths: [
      "Imajinasi bercerita (storytelling) dan pengenalan pola warna sangat kuat.",
      "Fokus mengikuti instruksi langkah demi langkah.",
    ],
    improvements: [
      "Melatih kesabaran saat menyusun blok arah kiri/kanan agar tidak tertukar.",
    ],
    mentorNote:
      "Fokus dan kemampuan menyusun urutan langkah (sequencing) Kenzo meningkat pesat.",
    attendanceRate: 100,
    monthlyHistory: [
      {
        month: "Bulan 1",
        topic: "Computational Thinking & Unplugged Pattern",
        achievement: "Menyelesaikan 10 tantangan puzzle logika urutan langkah.",
        score: "89 / 100 (Sangat Baik)",
      },
      {
        month: "Bulan 2",
        topic: "ScratchJr Visual Block & Audio",
        achievement: "Animasi Petualangan Robot Ramah 3 adegan.",
        score: "91 / 100 (Sangat Baik)",
      },
    ],
  },
];

export const SAMPLE_ORDERS: OrderHistoryItem[] = [
  {
    invoiceCode: "FIN-INV-260101",
    programName: "Junior Coder",
    packageType: "term",
    learningMode: "offline",
    schedulePref: "Sabtu Pagi (09.30 WIB)",
    parentName: "Ibu Rina",
    whatsapp: "081234567890",
    studentName: "Rafa Pratama",
    studentGrade: "SD Kelas 4",
    totalAmount: 825000,
    status: "Lunas (Terverifikasi)",
    createdAt: "2026-10-05T09:00:00Z",
  },
  {
    invoiceCode: "FIN-INV-260205",
    programName: "Teen Developer",
    packageType: "term",
    learningMode: "online",
    schedulePref: "Sabtu Siang (13.30 WIB)",
    parentName: "Bapak Hendra",
    whatsapp: "081298765432",
    studentName: "Aisyah Putri",
    studentGrade: "SMP Kelas 8",
    totalAmount: 950000,
    status: "Lunas (Terverifikasi)",
    createdAt: "2026-10-12T10:30:00Z",
  },
  {
    invoiceCode: "FIN-INV-260309",
    programName: "Little Coder",
    packageType: "monthly",
    learningMode: "offline",
    schedulePref: "Minggu Pagi (09.30 WIB)",
    parentName: "Ibu Dewi",
    whatsapp: "081311223344",
    studentName: "Kenzo Wijaya",
    studentGrade: "TK B",
    totalAmount: 250000,
    status: "Lunas (Terverifikasi)",
    createdAt: "2026-11-02T08:45:00Z",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
