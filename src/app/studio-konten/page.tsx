"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Cpu,
  Gamepad2,
  MapPin,
  Megaphone,
  Presentation,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import { BRAND } from "@/lib/data";

type PillarType = "Edukasi" | "Showcase" | "Promosi";

interface ContentCard {
  id: string;
  no: number;
  pillarType: PillarType;
  pilar: string;
  title: string;
  badge: string;
  headline: string;
  subline: string;
  points: string[];
  cta: string;
  gradient: string;
  caption: string;
}

const SOCIAL_CONTENTS: ContentCard[] = [
  // ================= PILAR 1: EDUKASI (6 POSTINGAN) =================
  {
    id: "konten-1",
    no: 1,
    pillarType: "Edukasi",
    pilar: "Pilar 1: Edukasi",
    title: "Kenapa Anak TK–SMP Perlu Coding?",
    badge: "EDUKASI ORANG TUA",
    headline: "Coding Bukan Cuma Soal Jadi Programmer!",
    subline: "3 Manfaat Computational Thinking untuk Anak Sejak Dini:",
    points: [
      "1. Melatih logika & pemecahan masalah terstruktur",
      "2. Mengubah anak dari penikmat gadget jadi pencipta karya",
      "3. Menumbuhkan kreativitas & mental pantang menyerah (debugging)",
    ],
    cta: "Simpan & Bagikan ke Ayah/Bunda Lainnya!",
    gradient: "from-blue-600 via-blue-700 to-indigo-900",
    caption: `Tahukah Ayah & Bunda? Belajar coding sejak TK–SMP bukan berarti memaksa anak langsung bekerja di depan layar, melainkan melatih Computational Thinking: cara berpikir logis, runtut, dan kreatif dalam memecahkan masalah.\n\nDi FIN Academy (Taman Krakatau, Serang & Online), anak belajar lewat permainan, proyek game, website, hingga IoT yang seru!\n\nYuk coba GRATIS 1x Trial Class via link di bio.\n\n#FINAcademy #CodingAnak #KursusCodingSerang #TamanKrakatau #ComputationalThinking #ParentingDigital`,
  },
  {
    id: "konten-2",
    no: 2,
    pillarType: "Edukasi",
    pilar: "Pilar 1: Edukasi",
    title: "4 Pilar Computational Thinking Anak",
    badge: "MATERI CT",
    headline: "4 Skill Berpikir yang Dilatih di FIN Academy!",
    subline: "Pondasi penting sebelum anak menulis kode:",
    points: [
      "Decomposition: Memecah masalah besar jadi langkah kecil",
      "Pattern Recognition: Mengenali pola & kesamaan",
      "Algorithm: Menyusun langkah solusi yang runtut & tepat",
    ],
    cta: "Pelajari di Kelas Little Coder (TK–SD 1)!",
    gradient: "from-sky-600 via-blue-700 to-indigo-900",
    caption: `Sebelum anak mengetik kode Python atau C++, mereka perlu menguasai Computational Thinking!\n\nDi FIN Academy, anak TK–SD belajar memecah masalah (Decomposition), mencari pola (Pattern), dan menyusun urutan langkah (Algorithm) lewat permainan interaktif.\n\n#ComputationalThinking #LittleCoder #FINAcademy #PendidikanAnakSerang #TamanKrakatau`,
  },
  {
    id: "konten-3",
    no: 3,
    pillarType: "Edukasi",
    pilar: "Pilar 1: Edukasi",
    title: "Screen Time Pasif vs Produktif",
    badge: "TIPS PARENTING",
    headline: "Jangan Cuma Larang Gadget, Arahkan Jadi Karya!",
    subline: "Beda Screen Time Pasif vs Screen Time Produktif:",
    points: [
      "Pasif: Scroll video & main game tanpa arah berjam-jam",
      "Produktif: Bikin game sendiri, desain web HTML, & rakit IoT",
      "Hasil: Anak lebih kritis, kreatif, & percaya diri!",
    ],
    cta: "Ubah Gadget Jadi Alat Belajar di FIN Academy!",
    gradient: "from-indigo-700 via-blue-800 to-slate-900",
    caption: `Melarang anak pegang gadget total di era digital sering kali sulit. Solusinya? Ubah Screen Time Pasif menjadi Screen Time Produktif!\n\nDi FIN Academy, anak belajar membuat game sendiri, membangun website, dan merakit sensor IoT.\n\n#ParentingEraDigital #ScreenTimeProduktif #FINAcademy #KursusCodingAnak`,
  },
  {
    id: "konten-4",
    no: 4,
    pillarType: "Edukasi",
    pilar: "Pilar 1: Edukasi",
    title: "Mengenal Scratch & Visual Block Coding",
    badge: "BELAJAR SCRATCH",
    headline: "Anak Belum Jago Ngetik? Bisa Coding Pakai Blok!",
    subline: "Kenapa ScratchJr & Scratch cocok untuk TK–SD:",
    points: [
      "Susun blok warna seperti puzzle — bebas typo sintaks",
      "Langsung melatih logika percabangan (if-else) & loop",
      "Anak bisa bikin animasi cerita & game 2D sendiri!",
    ],
    cta: "Coba Serunya Bikin Game di Free Trial FIN Academy!",
    gradient: "from-cyan-600 via-blue-700 to-indigo-900",
    caption: `Masih mengira coding harus menghafal kode rumit? Untuk anak TK–SD, FIN Academy menggunakan Visual Block Coding (ScratchJr & Scratch) yang tampil seperti puzzle warna-warni!\n\nAnak langsung paham logika pemrograman sambil membuat animasi & game.\n\n#ScratchCoding #CodingUntukAnak #FINAcademy #KursusAnakSerang`,
  },
  {
    id: "konten-5",
    no: 5,
    pillarType: "Edukasi",
    pilar: "Pilar 1: Edukasi",
    title: "Kenapa Siswa SMP Perlu Python, C++, Java & HTML?",
    badge: "MATERI TEEN DEV",
    headline: "Bekal Skill Nyata Anak SMP di Era AI & Teknologi!",
    subline: "Bahasa pemrograman yang dipelajari di Teen Developer:",
    points: [
      "Python: Bahasa AI, Data Science & otomasi modern",
      "C++ & Java: Pondasi logika kuat untuk OSN Informatika",
      "HTML/CSS/JS: Bangun website portofolio pribadi!",
    ],
    cta: "Siapkan Anak SMP Jadi Talenta Digital Unggul!",
    gradient: "from-blue-800 via-indigo-900 to-slate-950",
    caption: `Di jenjang SMP (12–15 tahun), anak sudah siap naik level ke pemrograman berbasis teks standar industri!\n\nProgram Teen Developer FIN Academy mengajarkan Python, C++, Java, hingga Web Development (HTML/CSS/JS) dengan proyek nyata setiap bulan.\n\n#PythonAnak #BelajarCodingSMP #FINAcademy #Serang #Cilegon`,
  },
  {
    id: "konten-6",
    no: 6,
    pillarType: "Edukasi",
    pilar: "Pilar 1: Edukasi",
    title: "Mengenal IoT (Internet of Things) untuk Anak",
    badge: "EDUKASI IOT",
    headline: "Bagaimana Lampu Bisa Menyala Otomatis Saat Gelap?",
    subline: "Anak belajar cara kerja teknologi pintar di kelas IoT:",
    points: [
      "Mengenal mikrokontroler, LED, buzzer & sensor cahaya/suhu",
      "Menulis logika kode agar sensor merespons lingkungan",
      "Melihat langsung kode berubah jadi benda nyata yang bekerja!",
    ],
    cta: "Kit IoT Disediakan di Kelas Offline Taman Krakatau!",
    gradient: "from-teal-600 via-emerald-700 to-blue-900",
    caption: `Pernah lihat lampu taman menyala otomatis saat malam atau tempat sampah membuka sendiri? Itulah Internet of Things (IoT)!\n\nDi FIN Academy, siswa SD & SMP belajar merakit rangkaian sensor & mikrokontroler hingga berfungsi nyata.\n\n#IoTAnak #RobotikaSerang #FINAcademy #TamanKrakatau #STEMIndonesia`,
  },

  // ================= PILAR 2: SHOWCASE / DI BALIK LAYAR (6 POSTINGAN) =================
  {
    id: "konten-7",
    no: 7,
    pillarType: "Showcase",
    pilar: "Pilar 2: Showcase / Di Balik Layar",
    title: "1 Bulan = 1 Karya Nyata Siswa",
    badge: "PROJECT SHOWCASE",
    headline: "Dari Bermain Logika Jadi Karya Nyata!",
    subline: "Intip proyek bulanan siswa FIN Academy (Offline & Online):",
    points: [
      "Little Coder (TK–SD 1): Animasi Cerita Robot di ScratchJr",
      "Junior Coder (SD 2–6): Game Tangkap Buah & LED IoT Otomatis",
      "Teen Developer (SMP): Aplikasi Python & Smart Room IoT",
    ],
    cta: "Pantau Progress & Karya Anak Langsung di Web Portal!",
    gradient: "from-slate-900 via-blue-950 to-indigo-950",
    caption: `Bukan sekadar teori di kertas! Di FIN Academy, setiap bulan siswa menghasilkan 1 karya nyata — mulai dari animasi interaktif, game 2D, halaman web HTML, skrip Python/C++/Java, hingga rangkaian sensor IoT.\n\nOrang tua juga bisa memantau Level, XP, Badge, dan catatan mentor langsung lewat Portal Progress di website kami.\n\n#ProjectBasedLearning #CodingForKids #KursusIoTSerang #FINAcademy #SerangBanten`,
  },
  {
    id: "konten-8",
    no: 8,
    pillarType: "Showcase",
    pilar: "Pilar 2: Showcase / Di Balik Layar",
    title: "Suasana Kelas Kecil Taman Krakatau",
    badge: "DI BALIK LAYAR",
    headline: "Maksimal 6 Anak per Mentor — Lebih Fokus & Interaktif!",
    subline: "Kenapa orang tua nyaman menitipkan anak di kelas offline:",
    points: [
      "Pendampingan personal 1 mentor maks 6 siswa",
      "Pengantar bilingual (Indonesia–Inggris) yang ramah anak",
      "Lingkungan belajar aman di Taman Krakatau, Kab. Serang",
    ],
    cta: "Yuk Kunjungi & Coba Free Trial di Taman Krakatau!",
    gradient: "from-blue-900 via-slate-900 to-indigo-950",
    caption: `Di balik layar kelas offline FIN Academy di Perumahan Taman Krakatau, Kab. Serang! Dengan rasio kelas kecil maksimal 6 anak per mentor, setiap siswa dibimbing langkah demi langkah sesuai kecepatannya masing-masing.\n\n#KelasOfflineSerang #TamanKrakatau #FINAcademy #KursusCodingSerang`,
  },
  {
    id: "konten-9",
    no: 9,
    pillarType: "Showcase",
    pilar: "Pilar 2: Showcase / Di Balik Layar",
    title: "Karya Siswa: Game 2D di Scratch",
    badge: "KARYA JUNIOR CODER",
    headline: "Bukan Cuma Main, Siswa SD Bikin Game Sendiri!",
    subline: "Proyek Bulan ke-2 Siswa Junior Coder (SD 2–6):",
    points: [
      "Merancang karakter, latar, dan aturan skor game 2D",
      "Menerapkan logika tumbukan, timer & level kesulitan",
      "Berani presentasi demo game di depan orang tua!",
    ],
    cta: "Lihat Portfolio Siswa di Website FIN Academy!",
    gradient: "from-indigo-900 via-blue-900 to-slate-900",
    caption: `Bangga banget lihat siswa kelas 4 SD berhasil merancang Game Tangkap Buah lengkap dengan sistem skor dan nyawa menggunakan Scratch! Di akhir bulan, anak juga belajar mempresentasikan karyanya.\n\n#KaryaSiswa #ScratchGame #JuniorCoder #FINAcademy #SerangBanten`,
  },
  {
    id: "konten-10",
    no: 10,
    pillarType: "Showcase",
    pilar: "Pilar 2: Showcase / Di Balik Layar",
    title: "Karya Siswa: Lampu Lalu Lintas Mini IoT",
    badge: "KARYA IOT",
    headline: "Kode Python/Blok Menghidupkan Lampu IoT!",
    subline: "Keseruan praktik hardware di kelas FIN Academy:",
    points: [
      "Menyusun kabel jumper, resistor & LED merah-kuning-hijau",
      "Memprogram jeda waktu otomatis & tombol penyeberangan",
      "Belajar troubleshooting langsung bersama mentor",
    ],
    cta: "Alat Praktik IoT Sudah Disediakan di Kelas!",
    gradient: "from-emerald-800 via-teal-900 to-slate-950",
    caption: `Momen paling seru di kelas IoT FIN Academy: saat anak melihat kode yang mereka tulis berhasil menyalakan rangkaian Lampu Lalu Lintas Mini secara otomatis!\n\n#ProyekIoT #ArduinoAnak #Microbit #FINAcademy #TamanKrakatau`,
  },
  {
    id: "konten-11",
    no: 11,
    pillarType: "Showcase",
    pilar: "Pilar 2: Showcase / Di Balik Layar",
    title: "Portal Laporan Progress Orang Tua di Website",
    badge: "FITUR UNGGULAN",
    headline: "Pantau Perkembangan Anak Kapan Saja di Website!",
    subline: "Transparansi belajar bulanan di Portal FIN Academy:",
    points: [
      "Cek Level, Total XP & Badge Gamifikasi yang diraih anak",
      "Lihat judul proyek bulanan & persentase kehadiran",
      "Baca catatan evaluasi personal langsung dari mentor",
    ],
    cta: "Coba Demo Portal Cek Progress di Website Kami!",
    gradient: "from-blue-700 via-indigo-800 to-slate-900",
    caption: `Ayah & Bunda tidak perlu menebak-nebak apa yang dipelajari anak di tempat kursus. Lewat Portal Progress di website FIN Academy, orang tua bisa langsung cek Level, XP, Badge, ringkasan proyek bulanan, dan catatan mentor!\n\n#PortalOrangTua #Gamifikasi #FINAcademy #TransparansiBelajar`,
  },
  {
    id: "konten-12",
    no: 12,
    pillarType: "Showcase",
    pilar: "Pilar 2: Showcase / Di Balik Layar",
    title: "Green EdTech: Paperless & Kit IoT Reusable",
    badge: "RAMAH LINGKUNGAN",
    headline: "Belajar Teknologi Modern yang Peduli Lingkungan!",
    subline: "Komitmen operasional hijau di FIN Academy:",
    points: [
      "100% E-Module Digital — bebas limbah cetak kertas",
      "Komponen & sensor IoT modular yang dipakai ulang",
      "Opsi kelas Online Zoom bantu kurangi emisi harian",
    ],
    cta: "Belajar Coding Cerdas & Ramah Bumi Bersama Kami!",
    gradient: "from-teal-700 via-emerald-800 to-slate-900",
    caption: `Di FIN Academy, kami menerapkan konsep Green EdTech: modul belajar 100% digital (paperless), perangkat IoT modular yang reusable, serta opsi kelas Online Zoom untuk efisiensi energi.\n\n#GreenEdTech #Paperless #FINAcademy #KursusCodingSerang`,
  },

  // ================= PILAR 3: PROMOSI / SOFT SELLING (6 POSTINGAN) =================
  {
    id: "konten-13",
    no: 13,
    pillarType: "Promosi",
    pilar: "Pilar 3: Promosi / Soft Selling",
    title: "3 Jenjang Program + Free Trial Rp 0",
    badge: "PENDAFTARAN DIBUKA",
    headline: "Pilih Kelas Coding Sesuai Usia Anak!",
    subline: "Tersedia Offline Taman Krakatau & Online Live Zoom:",
    points: [
      "Little Coder (TK–SD 1) — Mulai Rp250rb/bln",
      "Junior Coder (SD 2–6) — Mulai Rp300rb/bln",
      "Teen Developer (SMP) — Mulai Rp350rb/bln",
    ],
    cta: "Daftar Free Trial Gratis Rp 0 Sekarang!",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    caption: `Masih bingung pilih kelas coding yang pas untuk si kecil? Coba GRATIS 1x sesi Trial Class dulu di FIN Academy!\n\nTersedia 3 jenjang usia (TK–SMP), kelas kecil maks 6 anak, bilingual & gamifikasi, serta bebas pilih Offline di Taman Krakatau (Kab. Serang) atau Online Live Zoom.\n\nDaftar langsung di website kami atau klik link di bio @finacademy.id!\n\n#LesCodingSerang #KursusAnakSerang #Cilegon #TamanKrakatau #FINAcademy`,
  },
  {
    id: "konten-14",
    no: 14,
    pillarType: "Promosi",
    pilar: "Pilar 3: Promosi / Soft Selling",
    title: "Promo Paket Term 3 Bulan Lebih Hemat",
    badge: "PAKET HEMAT",
    headline: "Belajar Lebih Konsisten dengan Paket Term 3 Bulan!",
    subline: "12x Pertemuan (@90 Menit) + 3 Proyek Karya Nyata:",
    points: [
      "Little Coder: Rp690.000 / 3 bln (Hemat Rp60rb!)",
      "Junior Coder: Rp825.000 / 3 bln (Hemat Rp75rb!)",
      "Teen Developer: Rp950.000 / 3 bln (Hemat Rp100rb!)",
    ],
    cta: "Checkout Langsung di Website FIN Academy!",
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    caption: `Ingin anak menguasai coding & IoT secara tuntas? Pilih Paket Term 3 Bulan (12x sesi) dan hemat hingga Rp100.000!\n\nAnak akan menghasilkan 3 karya nyata bertahap dan mendapat e-sertifikat resmi. Daftar & checkout mudah lewat website kami!\n\n#PromoKursus #PaketTerm #FINAcademy #Serang #Cilegon`,
  },
  {
    id: "konten-15",
    no: 15,
    pillarType: "Promosi",
    pilar: "Pilar 3: Promosi / Soft Selling",
    title: "Kelas Online Live Zoom Se-Indonesia",
    badge: "KELAS ONLINE",
    headline: "Rumah Jauh dari Taman Krakatau? Ikut Kelas Online!",
    subline: "Belajar live 2 arah bersama mentor dari mana saja:",
    points: [
      "Bukan video rekaman — bimbingan interaktif via Zoom",
      "Pakai simulator IoT online (Tinkercad/Wokwi) & e-module",
      "Hemat waktu antar-jemput, jadwal fleksibel!",
    ],
    cta: "Booking Free Trial Online Rp 0 di Website!",
    gradient: "from-blue-600 via-cyan-600 to-teal-700",
    caption: `Tinggal di luar Serang/Cilegon atau jadwal orang tua padat? Tenang, FIN Academy menyediakan Kelas Online Live Interactive via Zoom!\n\nAnak tetap dibimbing langsung 2 arah oleh mentor berpengalaman dengan kurikulum & laporan progress yang sama lengkapnya.\n\n#KursusCodingOnline #BelajarDariRumah #FINAcademy #CodingForKids`,
  },
  {
    id: "konten-16",
    no: 16,
    pillarType: "Promosi",
    pilar: "Pilar 3: Promosi / Soft Selling",
    title: "Kelas Little Coder Khusus TK – SD 1",
    badge: "LITTLE CODER",
    headline: "Usia 5–7 Tahun Sudah Bisa Belajar Logika Coding!",
    subline: "Program Little Coder (Rp250.000/bulan):",
    points: [
      "Fokus Computational Thinking & permainan pola seru",
      "Visual block coding ScratchJr — tidak perlu jago mengetik",
      "Melatih fokus, daya ingat & kepercayaan diri anak",
    ],
    cta: "Ajak Si Kecil Coba Gratis 1x Sesi Akhir Pekan Ini!",
    gradient: "from-amber-500 via-orange-500 to-pink-500",
    caption: `Usia emas anak (5–7 tahun) paling tepat untuk melatih logika berpikir terstruktur sejak dini! Program Little Coder dirancang khusus agar anak TK–SD 1 belajar sambil bermain.\n\n#LittleCoder #KursusTKSerang #FINAcademy #TamanKrakatau`,
  },
  {
    id: "konten-17",
    no: 17,
    pillarType: "Promosi",
    pilar: "Pilar 3: Promosi / Soft Selling",
    title: "Kelas Teen Developer SMP (Python, C++, Java)",
    badge: "TEEN DEVELOPER",
    headline: "Persiapkan Skill Coding & OSN Informatika Anak SMP!",
    subline: "Program Teen Developer (Rp350.000/bulan):",
    points: [
      "Belajar Python, C++, Java, HTML/CSS/JS & Smart IoT",
      "Membangun portofolio proyek digital sejak bangku SMP",
      "Bimbingan intensif maks 6 siswa per mentor",
    ],
    cta: "Daftar Sekarang & Dapatkan Free Trial Class!",
    gradient: "from-indigo-600 via-blue-700 to-cyan-700",
    caption: `Untuk siswa SMP (12–15 tahun) yang ingin serius mendalami Python, C++, Java, Web Development, hingga Smart IoT — kelas Teen Developer siap membimbing dari dasar hingga mahir!\n\n#TeenDeveloper #OSNInformatika #KursusPythonSerang #FINAcademy`,
  },
  {
    id: "konten-18",
    no: 18,
    pillarType: "Promosi",
    pilar: "Pilar 3: Promosi / Soft Selling",
    title: "Jadwal Akhir Pekan & Sore — Slot Terbatas!",
    badge: "OPEN BATCH",
    headline: "Amankan Jadwal Belajar Anak Minggu Ini!",
    subline: "Pilihan jadwal fleksibel (4x pertemuan/bulan @90 mnt):",
    points: [
      "Sabtu Pagi (09.30 WIB) & Sabtu Siang (13.30 WIB)",
      "Minggu Pagi (09.30 WIB) — Favorit Keluarga!",
      "Weekday Sore: Selasa / Kamis (16.00 WIB)",
    ],
    cta: "Klik Website Kami untuk Pilih Jadwal & Free Trial!",
    gradient: "from-rose-500 via-orange-500 to-amber-500",
    caption: `Batch baru FIN Academy bulan ini sudah dibuka! Karena kuota dibatasi maksimal 6 anak per kelas agar bimbingan tetap fokus, segera amankan slot Free Trial atau daftar langsung di website kami!\n\n#OpenBatch #KursusWeekend #TamanKrakatau #Serang #FINAcademy`,
  },
];

export default function StudioKontenPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterPillar, setFilterPillar] = useState<"Semua" | PillarType>("Semua");

  const filteredContents =
    filterPillar === "Semua"
      ? SOCIAL_CONTENTS
      : SOCIAL_CONTENTS.filter((item) => item.pillarType === filterPillar);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const adCopyText = `PRIMARY TEXT:\nAyah & Bunda di sekitar Taman Krakatau, Serang, & Cilegon!\nIngin anak lebih produktif saat pegang gadget? Yuk arahkan minatnya ke Coding, Computational Thinking, & IoT di FIN Academy!\n\n✅ 3 Jenjang: TK–SD 1, SD 2–6, dan SMP (Scratch, HTML, Python, C++, Java, IoT)\n✅ 1 Bulan = 1 Karya Nyata + Laporan Progress di Website\n✅ Bisa Offline (Taman Krakatau) atau Online Live Zoom\n✅ GRATIS 1x Sesi Trial Class (Rp 0)!\n\nKlik "Daftar Sekarang" untuk amankan slot minggu ini!\n\nHEADLINE: Gratis Trial Class Coding & IoT Anak TK–SMP\nDESCRIPTION: Offline Taman Krakatau, Serang & Online Live Zoom`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Landing Page
            </Link>
            <img
              src="/images/logo-fin-asli.jpg"
              alt="Logo Fin Academy"
              className="h-10 w-10 rounded-xl border border-slate-200 object-contain"
            />
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">
                Studio Konten Media Sosial &amp; Meta Ads (18 Konten + 1 Iklan)
              </h1>
              <p className="text-xs text-slate-500">
                3 Pilar Pembelajaran: Edukasi (6), Showcase/BTS (6), &amp; Promosi (6) — Lengkap dengan Logo Resmi Fin Academy
              </p>
            </div>
          </div>
          <Link
            href="/presentasi"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            <Presentation className="h-4 w-4" />
            Buka Slide Portofolio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
        {/* BAGIAN 1: 18 KONTEN MEDIA SOSIAL BERDASARKAN 3 PILAR */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-extrabold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                18 KONTEN INSTAGRAM &amp; FACEBOOK ({BRAND.instagram})
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                Galeri 18 Konten Media Sosial (Sesuai 3 Pilar Materi)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["Semua", "Semua (18)"],
                  ["Edukasi", "Pilar 1: Edukasi (6)"],
                  ["Showcase", "Pilar 2: Showcase/BTS (6)"],
                  ["Promosi", "Pilar 3: Promosi (6)"],
                ] as ["Semua" | PillarType, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterPillar(key)}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                    filterPillar === key
                      ? "bg-blue-600 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {filteredContents.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg"
              >
                {/* Visual Feed 4:5 Mockup dengan Logo Resmi Fin Academy */}
                <div
                  className={`relative flex aspect-[4/5] flex-col justify-between bg-gradient-to-br ${item.gradient} p-6 text-white`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 rounded-full bg-white/95 py-1 pl-1.5 pr-3 shadow-sm">
                      <img
                        src="/images/logo-fin-asli.jpg"
                        alt="Logo Fin Academy"
                        className="h-6 w-6 rounded-full object-contain"
                      />
                      <span className="text-[10px] font-extrabold tracking-wide text-slate-900">
                        FIN ACADEMY
                      </span>
                    </div>
                    <span className="rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-extrabold tracking-wider backdrop-blur-sm">
                      #{item.no} • {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-extrabold leading-snug">
                      {item.headline}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-white/90">
                      {item.subline}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="rounded-xl bg-black/25 px-3 py-2 text-xs font-semibold backdrop-blur-sm"
                        >
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-2.5 text-xs font-extrabold text-slate-900 shadow-md">
                    <span>{item.cta}</span>
                    <span className="font-mono text-[10px] text-blue-600">
                      {BRAND.instagram}
                    </span>
                  </div>
                </div>

                {/* Caption & Copy */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Postingan #{item.no} • {item.pilar}
                    </div>
                    <h4 className="mt-1 font-extrabold text-slate-900">
                      {item.title}
                    </h4>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 font-sans text-xs leading-relaxed text-slate-600">
                      {item.caption}
                    </pre>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.caption)}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        Caption Tersalin!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Salin Caption &amp; Hashtag
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BAGIAN 2: 1 KONTEN IKLAN META ADS & STRATEGI */}
        <section className="rounded-3xl border border-blue-200 bg-white p-6 shadow-xl sm:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
                <Megaphone className="h-3.5 w-3.5" />
                1 KONTEN IKLAN &amp; STRATEGI KAMPANYE META ADS
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                Kampanye: Free Trial Coding Anak Taman Krakatau &amp; Online
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("meta-ad", adCopyText)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              {copiedId === "meta-ad" ? (
                <>
                  <Check className="h-4 w-4" />
                  Teks Iklan Tersalin!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Salin Copywriting Meta Ads
                </>
              )}
            </button>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Mockup Ad Creative */}
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <div className="flex items-center gap-3 p-3.5">
                <img
                  src="/images/logo-fin-asli.jpg"
                  alt="Fin Academy"
                  className="h-9 w-9 rounded-full border border-slate-200 object-contain"
                />
                <div>
                  <div className="text-xs font-extrabold text-slate-900">
                    FIN Academy Indonesia
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Bersponsor • Taman Krakatau, Serang
                  </div>
                </div>
              </div>

              <div className="px-4 pb-3 text-xs leading-relaxed text-slate-700">
                Ayah &amp; Bunda di Taman Krakatau, Serang &amp; Cilegon! Anak
                sering main HP? Yuk arahkan jadi pencipta Game, Web &amp; IoT
                lewat <strong>Free Trial Coding Rp 0</strong> di FIN Academy!
              </div>

              <img
                src="/images/banner-fin-asli.jpg"
                alt="Banner Resmi Fin Academy"
                className="w-full border-y border-slate-100 object-cover"
              />

              <div className="relative bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 p-5 text-white">
                <span className="inline-block rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold text-slate-950">
                  KUOTA TERBATAS MINGGU INI
                </span>
                <h3 className="mt-2.5 text-xl font-extrabold leading-tight">
                  GRATIS 1x Trial Class Coding &amp; IoT Anak (TK–SMP)
                </h3>
                <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] font-bold">
                  <div className="rounded-xl bg-white/10 p-2 text-center">
                    <Gamepad2 className="mx-auto mb-1 h-4 w-4 text-amber-300" />
                    Scratch &amp; Game
                  </div>
                  <div className="rounded-xl bg-white/10 p-2 text-center">
                    <Code2 className="mx-auto mb-1 h-4 w-4 text-cyan-300" />
                    Python / HTML
                  </div>
                  <div className="rounded-xl bg-white/10 p-2 text-center">
                    <Cpu className="mx-auto mb-1 h-4 w-4 text-emerald-300" />
                    Sensor IoT
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-4">
                <div>
                  <div className="text-[10px] font-semibold uppercase text-slate-400">
                    FINACADEMY.VERCEL.APP
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">
                    Daftar Free Trial Coding Anak Rp 0
                  </div>
                </div>
                <Link
                  href="/#trial"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-extrabold text-white"
                >
                  Daftar Sekarang
                </Link>
              </div>
            </div>

            {/* Rincian Strategi Meta Ads */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-blue-700">
                  <Target className="h-4 w-4" />
                  1. Strategi Kampanye Periklanan
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  <li>
                    • <strong>Objective:</strong> Traffic / Leads (Conversions)
                    mengarah ke Landing Page <code>/#trial</code> &amp;{" "}
                    <code>/#program</code>
                  </li>
                  <li>
                    • <strong>Anggaran Uji Coba:</strong> Rp30.000 – Rp50.000 /
                    hari (7 hari = Rp210rb–Rp350rb)
                  </li>
                  <li>
                    • <strong>KPI Utama:</strong> CTR &ge; 1,5%, CPC &le;
                    Rp2.000, Cost per Trial Lead &le; Rp25.000
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-amber-700">
                  <MapPin className="h-4 w-4" />
                  2. Strategi Pemilihan Media, Saluran &amp; Audiens
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  <li>
                    • <strong>Lokasi:</strong> Taman Krakatau, Kec.
                    Waringinkurung, Kab. Serang (+ radius 15 km mencakup
                    Cilegon &amp; Kota Serang)
                  </li>
                  <li>
                    • <strong>Demografi:</strong> Orang Tua usia 27–45 tahun
                    (memiliki anak usia 5–15 tahun)
                  </li>
                  <li>
                    • <strong>Interest:</strong> Parenting, Pendidikan Anak,
                    Sekolah Swasta/IT, Teknologi &amp; Robotika
                  </li>
                  <li>
                    • <strong>Placement:</strong> Instagram Feed, Instagram
                    Reels/Stories, dan Facebook Feed
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-700">
                  <Rocket className="h-4 w-4" />
                  3. Strategi Konten Iklan (Hook – Value – CTA)
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  <li>
                    • <strong>Hook:</strong> Masalah umum orang tua (&ldquo;Anak
                    sering main HP? Arahkan jadi pencipta game &amp; IoT&rdquo;)
                  </li>
                  <li>
                    • <strong>Value:</strong> 1 Bulan = 1 Karya, Offline Taman
                    Krakatau / Online Zoom, Laporan Web
                  </li>
                  <li>
                    • <strong>CTA:</strong> Low-friction offer (&ldquo;Gratis 1x
                    Trial Class Rp 0&rdquo;)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
