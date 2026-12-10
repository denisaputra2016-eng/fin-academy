import PptxGenJS from "pptxgenjs";

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in (16:9)
pptx.author = "FIN Academy";
pptx.company = "FIN Academy - Fun and Innovative Coding";
pptx.title = "Portofolio Uji Kompetensi Spesialis Pemasaran Digital - FIN Academy";

const C = {
  blue: "1D4ED8",
  blueDark: "1E1B4B",
  blueLight: "EFF6FF",
  teal: "0D9488",
  amber: "F59E0B",
  amberLight: "FEF3C7",
  emerald: "059669",
  emeraldLight: "D1FAE5",
  rose: "E11D48",
  roseLight: "FFE4E6",
  slate900: "0F172A",
  slate600: "475569",
  slate200: "E2E8F0",
  slate50: "F8FAFC",
  white: "FFFFFF",
};

const IMG = {
  logo: "public/images/logo-fin-asli.jpg",
  banner: "public/images/banner-fin-asli.jpg",
  realClass: "public/images/real-classroom.jpg",
  realShowcase: "public/images/real-showcase.jpg",
  realIoT: "public/images/real-coding-iot.jpg",
  chartGForm1: "public/images/pptx_assets/image5.png",
  chartGForm2: "public/images/pptx_assets/image7.png",
  ssLanding: "public/images/pptx_assets/image8.png",
  ig1: "public/images/pptx_assets/image9.png",
  ig2: "public/images/pptx_assets/image10.png",
  ig3: "public/images/pptx_assets/image11.png",
  ssGMB: "public/images/pptx_assets/image12.jpg",
  ssInsightIG: "public/images/pptx_assets/image13.png",
  ssInsightFB1: "public/images/pptx_assets/image14.png",
  ssInsightFB2: "public/images/pptx_assets/image15.png",
  ssMetaAds: "public/images/pptx_assets/image16.png",
};

const LINKS = {
  gform1: "https://docs.google.com/forms/d/e/1FAIpQLSeBscHidsH54PuG_AzJAR9SmipTU4way-Kj3YxqcLrDYugTTA/viewform",
  gform2: "https://docs.google.com/forms/d/e/1FAIpQLSfdRiEnW50m8SjFMz93-dmKhGknfFdi45Ilm-v3Ln74xNfONg/viewform",
  sheet: "https://docs.google.com/spreadsheets/d/1vJsXI1fjx_ZTZhsEHSMCVBf9-NM6Z8C5_tC_YGiISlQ/edit?usp=sharing",
  ig: "https://www.instagram.com/finacademy.id/",
  metaAds: "https://adsmanager.facebook.com/adsmanager/manage/ads?act=1859568088519566&attribution_windows=default&columns=name%2Cdelivery%2Crecommendations_guidance%2Cattribution_setting%2Cresults%2Ccost_per_result%2Cbudget%2Cspend%2Cimpressions%2Creach%2Cschedule%2Cend_time%2Cbid%2Clast_significant_edit%2Cquality_score_organic%2Cquality_score_ectr%2Cquality_score_ecvr%2Ccampaign_name&date=2026-11-08_2026-12-07%2Clast_30d&insights_date=2026-11-08_2026-12-07%2Clast_30d&nav_source=no_referrer&selected_ad_ids=120252822199190675&selected_adset_ids=120252822199200675&selected_campaign_ids=120252822199170675&treenav=true",
  gmb: "https://share.google/ZtEBXCtau4S0G05eS",
  vercel: "https://fin-academy-psi.vercel.app/",
};

function addLinkButton(slide, { x, y, w, h, label, url, bg = C.blue, color = C.white }) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.12,
    fill: { color: bg },
    line: { color: bg === C.white ? C.blue : bg, width: 1 },
  });
  slide.addText(
    [{ text: label, options: { hyperlink: { url }, color, bold: true, fontSize: 10 } }],
    { x, y: y + 0.03, w, h: h - 0.06, align: "center", valign: "middle", fontFace: "Calibri" }
  );
}

function addHeader(slide, tag, title, slideNo) {
  slide.background = { color: C.white };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.09, fill: { color: C.blue } });
  slide.addShape(pptx.ShapeType.rect, { x: 9.5, y: 0, w: 3.833, h: 0.09, fill: { color: C.teal } });

  slide.addText(tag.toUpperCase(), {
    x: 0.55, y: 0.2, w: 9.0, h: 0.25,
    fontSize: 9.5, bold: true, color: C.blue, fontFace: "Calibri",
  });
  slide.addText(title, {
    x: 0.55, y: 0.45, w: 10.6, h: 0.5,
    fontSize: 22, bold: true, color: C.slate900, fontFace: "Calibri",
  });

  // Official Logo Top Right
  slide.addImage({ path: IMG.logo, x: 12.1, y: 0.18, w: 0.72, h: 0.72 });

  slide.addShape(pptx.ShapeType.line, {
    x: 0.55, y: 1.02, w: 12.23, h: 0,
    line: { color: C.slate200, width: 1 },
  });

  slide.addText("FIN Academy — Fun & Innovative Coding | Taman Krakatau No C8, Kab. Serang | @finacademy.id", {
    x: 0.55, y: 7.1, w: 9.5, h: 0.28,
    fontSize: 8.5, color: C.slate600, fontFace: "Calibri",
  });
  slide.addText(`Slide ${String(slideNo).padStart(2, "0")} / 15`, {
    x: 11.2, y: 7.1, w: 1.58, h: 0.28, align: "right",
    fontSize: 8.5, bold: true, color: C.slate600, fontFace: "Calibri",
  });
}

// ============================================================================
// SLIDE 1: COVER
// ============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.blueDark };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.12, fill: { color: C.amber } });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 0.45, w: 5.9, h: 0.38, rectRadius: 0.2,
    fill: { color: "2E2A6E" }, line: { color: C.amber, width: 1 },
  });
  s.addText("PORTOFOLIO UJI KOMPETENSI SPESIALIS PEMASARAN DIGITAL", {
    x: 0.65, y: 0.48, w: 5.7, h: 0.32,
    fontSize: 10, bold: true, color: C.amber, align: "center",
  });

  // Official Logo + Brand
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.15, w: 1.25, h: 1.25, rectRadius: 0.18, fill: { color: C.white },
  });
  s.addImage({ path: IMG.logo, x: 0.62, y: 1.22, w: 1.1, h: 1.1 });
  s.addText("FIN Academy", {
    x: 1.95, y: 1.18, w: 4.5, h: 0.65, fontSize: 36, bold: true, color: C.white,
  });
  s.addText("Fun & Innovative Coding", {
    x: 1.95, y: 1.82, w: 4.5, h: 0.35, fontSize: 14, bold: true, color: C.amber,
  });

  s.addText('“Belajar Coding Seru Sejak Dini”', {
    x: 0.55, y: 2.65, w: 5.8, h: 0.55, fontSize: 23, bold: true, color: C.amber,
  });
  s.addText(
    "Kursus Coding, Computational Thinking, & IoT untuk Anak TK–SMP berbasis Project-Based Learning (Offline Taman Krakatau, Kab. Serang & Online Live Zoom).",
    { x: 0.55, y: 3.3, w: 5.7, h: 1.1, fontSize: 13, color: "DBEAFE" }
  );

  ["Little Coder (TK–SD 1)", "Junior Coder (SD 2–6)", "Teen Developer (SMP)"].forEach((b, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.55 + i * 1.95, y: 4.65, w: 1.85, h: 0.42, rectRadius: 0.1, fill: { color: C.blue },
    });
    s.addText(b, {
      x: 0.55 + i * 1.95, y: 4.68, w: 1.85, h: 0.36, fontSize: 9.5, bold: true, color: C.white, align: "center",
    });
  });

  addLinkButton(s, {
    x: 0.55, y: 5.45, w: 3.1, h: 0.48,
    label: "Buka Website FIN Academy ↗",
    url: LINKS.vercel,
    bg: C.amber,
    color: C.slate900,
  });

  // Real Classroom Photo Frame
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.55, y: 1.05, w: 6.2, h: 4.65, rectRadius: 0.2, fill: { color: C.white },
  });
  s.addImage({ path: IMG.realClass, x: 6.67, y: 1.17, w: 5.96, h: 4.41, sizing: { type: "cover", w: 5.96, h: 4.41 } });

  s.addText("Riset Pasar • Rancangan Produk • Uji Produk • Medsos • Meta Ads • Landing Page Vercel + Supabase", {
    x: 0.55, y: 6.95, w: 10.5, h: 0.3, fontSize: 10, color: "93C5FD",
  });
  s.addText("Slide 01 / 15", {
    x: 11.2, y: 6.95, w: 1.58, h: 0.3, align: "right", fontSize: 10, bold: true, color: C.amber,
  });
}

// ============================================================================
// SLIDE 2: TENTANG KAMI (REAL PHOTO + BANNER)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Profil Bisnis", "Tentang FIN Academy", 2);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.25, w: 5.0, h: 5.55, rectRadius: 0.15,
    fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
  });
  s.addImage({ path: IMG.realShowcase, x: 0.7, y: 1.4, w: 4.7, h: 3.6, sizing: { type: "cover", w: 4.7, h: 3.6 } });
  s.addImage({ path: IMG.banner, x: 0.7, y: 5.15, w: 4.7, h: 1.5, sizing: { type: "contain", w: 4.7, h: 1.5 } });

  s.addText(
    "FIN Academy adalah lembaga kursus teknologi & pemrograman khusus anak TK hingga SMP (5–15 tahun) di Perumahan Taman Krakatau No C8, Kec. Waringinkurung, Kab. Serang, Banten, serta melayani kelas Online Interaktif via Zoom.",
    { x: 5.85, y: 1.25, w: 6.9, h: 1.05, fontSize: 12.5, color: C.slate900 }
  );

  const metrics = [
    { val: "TK – SMP", lbl: "3 Jenjang Usia", col: C.blueLight, txt: C.blue },
    { val: "Hybrid", lbl: "Offline & Online", col: C.amberLight, txt: "B45309" },
    { val: "1 Bln/Karya", lbl: "Project-Based", col: C.emeraldLight, txt: C.emerald },
  ];
  metrics.forEach((m, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.85 + i * 2.34, y: 2.45, w: 2.2, h: 1.0, rectRadius: 0.12, fill: { color: m.col },
    });
    s.addText(m.val, { x: 5.85 + i * 2.34, y: 2.55, w: 2.2, h: 0.45, fontSize: 16, bold: true, color: m.txt, align: "center" });
    s.addText(m.lbl, { x: 5.85 + i * 2.34, y: 3.05, w: 2.2, h: 0.3, fontSize: 10, color: C.slate600, align: "center" });
  });

  const pillars = [
    "01. Project-Based Learning — Anak membangun game, web, hingga alat IoT nyata tiap bulan.",
    "02. Portal Laporan Web — Orang tua memantau Level, XP, Badge & catatan mentor online.",
    "03. Bilingual & Gamifikasi — Suasana belajar seru tanpa membuat anak bosan.",
    "04. Harga Terjangkau — Mulai Rp250.000/bulan + Gratis Free Trial Class Rp 0.",
  ];
  s.addShape(pptx.ShapeType.roundRect, {
    x: 5.85, y: 3.7, w: 6.9, h: 3.1, rectRadius: 0.12,
    fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
  });
  s.addText("4 Pilar Nilai Utama FIN Academy", {
    x: 6.1, y: 3.9, w: 6.4, h: 0.35, fontSize: 13.5, bold: true, color: C.blue,
  });
  s.addText(pillars.join("\n\n"), {
    x: 6.1, y: 4.35, w: 6.4, h: 2.25, fontSize: 11.5, color: C.slate900,
  });
}

// ============================================================================
// SLIDE 3: SURVEI PASAR & PENGOLAHAN DATA RISET (GFORM 1 - DATA REAL)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.702090.001.01 & M.70MKT00.010.2", "Survei Pasar & Pengolahan Data Riset (n = 10 Responden)", 3);

  // Tombol Link GForm 1 & Spreadsheet
  addLinkButton(s, { x: 6.7, y: 0.38, w: 2.55, h: 0.42, label: "Buka GForm 1 (Survei Pasar) ↗", url: LINKS.gform1, bg: C.blue });
  addLinkButton(s, { x: 9.38, y: 0.38, w: 2.55, h: 0.42, label: "Buka Google Spreadsheet ↗", url: LINKS.sheet, bg: C.emerald });

  // Chart Real dari PPT User
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.18, w: 12.23, h: 4.35, rectRadius: 0.12,
    fill: { color: C.white }, line: { color: C.slate200, width: 1 },
  });
  s.addImage({ path: IMG.chartGForm1, x: 0.7, y: 1.25, w: 11.93, h: 4.2, sizing: { type: "contain", w: 11.93, h: 4.2 } });

  const notes = [
    { t: "Domisili & Segmen", d: "50% Taman Krakatau, 20% Serang, 20% Cilegon, 10% Online." },
    { t: "Kendala Utama", d: "40% pasif gadget; 20% belum ada kursus dekat; 20% bingung mulai; 20% mahal." },
    { t: "Harga & Jadwal", d: "90% pilih Rp250–350rb/bln; 60% pilih Akhir Pekan Pagi (09.30 WIB)." },
    { t: "Fitur Meyakinkan", d: "50% 1 bln=1 karya + web report; 20% Free Trial; 20% kelas kecil." },
  ];
  notes.forEach((n, i) => {
    const x = 0.55 + i * 3.1;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y: 5.68, w: 2.93, h: 1.25, rectRadius: 0.1, fill: { color: i % 2 === 0 ? C.blueLight : C.amberLight },
    });
    s.addText(n.t, { x: x + 0.14, y: 5.78, w: 2.65, h: 0.28, fontSize: 10.5, bold: true, color: C.slate900 });
    s.addText(n.d, { x: x + 0.14, y: 6.1, w: 2.65, h: 0.75, fontSize: 9.5, color: C.slate600 });
  });
}

// ============================================================================
// SLIDE 4: ANALISIS KOMPETITOR (DATA REAL USER)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Survei Pasar & Pemetaan Pesaing", "Analisis Kompetitor FIN Academy", 4);

  const rows = [
    [
      { text: "Kriteria", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "FIN Academy", options: { bold: true, fill: C.blue, color: C.amber } },
      { text: "Timedoor Academy", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "Koding Next", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "Bimbel Lokal Serang", options: { bold: true, fill: C.slate900, color: C.white } },
    ],
    ["Fokus Materi", { text: "Coding, CT & IoT (TK–SMP)", options: { bold: true, fill: C.blueLight, color: C.blueDark } }, "Coding & Digital", "Coding & Math/Python", "Calistung & Mapel Sekolah"],
    ["Mode Belajar", { text: "Offline Taman Krakatau & Online", options: { bold: true, fill: C.blueLight, color: C.blueDark } }, "Online / Cabang Kota Besar", "Offline", "Offline Lokal"],
    ["Harga / Bulan", { text: "Rp250rb – Rp350rb", options: { bold: true, fill: C.emeraldLight, color: C.emerald } }, "Rp450rb – Rp800rb+", "Rp500rb – Rp900rb+", "Rp150rb – Rp300rb"],
    ["Keunggulan Khas", { text: "1 Bln = 1 Karya, Gamifikasi, Web Report", options: { bold: true, fill: C.blueLight, color: C.blueDark } }, "Brand Nasional", "Kurikulum Internasional", "Dekat Rumah"],
    ["Metode Layanan", { text: "Gamifikasi, web report", options: { bold: true, fill: C.blueLight, color: C.blueDark } }, "Laporan Tertulis", "Laporan Tertulis", "Laporan Tertulis"],
  ];

  s.addTable(rows, {
    x: 0.55, y: 1.3, w: 12.23, h: 4.15,
    fontSize: 11.5, border: { pt: 1, color: C.slate200 }, valign: "middle",
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 5.7, w: 12.23, h: 1.1, rectRadius: 0.12, fill: { color: C.blueLight }, line: { color: C.blue, width: 1 },
  });
  s.addText(
    "Peluang Diferensiasi (Blue Ocean): Belum ada kursus coding & IoT anak bertatap muka langsung di kawasan Taman Krakatau, Kab. Serang dengan harga ramah keluarga (Rp250rb–Rp350rb/bln) dan Portal Laporan Perkembangan Siswa di Website.",
    { x: 0.8, y: 5.85, w: 11.73, h: 0.8, fontSize: 12, bold: true, color: C.blueDark }
  );
}

// ============================================================================
// SLIDE 5: ANALISIS PASAR & SWOT (DATA REAL USER)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Segmentasi & Strategi", "Analisis Pasar & SWOT FIN Academy", 5);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.28, w: 4.0, h: 5.45, rectRadius: 0.15, fill: { color: C.blueDark },
  });
  s.addText("Segmentasi Pasar Utama", { x: 0.8, y: 1.55, w: 3.5, h: 0.4, fontSize: 15, bold: true, color: C.amber });
  s.addText(
    "• Geografis:\nTaman Krakatau, Waringinkurung, Kab. Serang & Cilegon (Offline) serta Nasional (Online).\n\n" +
    "• Demografis:\nOrang tua usia 27–45 tahun dengan anak TK–SMP (5–15 tahun).\n\n" +
    "• Psikografis:\nPeduli literasi digital, ingin anak produktif & siap menghadapi era teknologi/AI.",
    { x: 0.8, y: 2.1, w: 3.5, h: 4.3, fontSize: 11.5, color: C.white }
  );

  const swot = [
    { title: "STRENGTH (Kekuatan)", body: "• Hybrid (Taman Krakatau + Online)\n• Harga kompetitif Rp250rb–Rp350rb\n• Project-Based + Portal Web Progress", col: C.emeraldLight, hdr: C.emerald, x: 4.8, y: 1.28 },
    { title: "WEAKNESS (Kelemahan)", body: "• Brand baru di area Kab. Serang\n• Kapasitas kelas kecil (maks 10 anak)\n• Perlu edukasi manfaat coding TK–SD", col: C.amberLight, hdr: "B45309", x: 8.9, y: 1.28 },
    { title: "OPPORTUNITY (Peluang)", body: "• Minim pesaing coding offline di Serang & Cilegon\n• Kurikulum Merdeka dukung koding/AI\n• Potensi ekstrakurikuler sekolah", col: C.blueLight, hdr: C.blue, x: 4.8, y: 4.15 },
    { title: "THREAT (Ancaman)", body: "• Kursus online nasional beriklan masif\n• Anggapan coding itu sulit bagi anak\n• Solusi: Free Trial Class Rp 0!", col: C.roseLight, hdr: C.rose, x: 8.9, y: 4.15 },
  ];
  swot.forEach((q) => {
    s.addShape(pptx.ShapeType.roundRect, { x: q.x, y: q.y, w: 3.88, h: 2.58, rectRadius: 0.12, fill: { color: q.col } });
    s.addText(q.title, { x: q.x + 0.2, y: q.y + 0.18, w: 3.48, h: 0.35, fontSize: 12.5, bold: true, color: q.hdr });
    s.addText(q.body, { x: q.x + 0.2, y: q.y + 0.6, w: 3.48, h: 1.8, fontSize: 11, color: C.slate900, lineSpacing: 18 });
  });
}

// ============================================================================
// SLIDE 6: BUSINESS MODEL CANVAS (DATA REAL USER)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Model Bisnis", "Business Model Canvas (BMC) — FIN Academy", 6);

  const blocks = [
    { t: "1. Key Partners", b: "• Sekolah TK–SMP Cilegon & Serang\n• Komunitas Parenting\n• Supplier Kit IoT\n• Meta Ads\n• Aplikasi-aplikasi coding", x: 0.55, y: 1.22, w: 2.3, h: 3.8, col: C.slate50, hc: C.blue },
    { t: "2. Key Activities", b: "• Mengajar Offline & Online\n• Update e-module & proyek\n• Konten medsos & Meta Ads", x: 2.95, y: 1.22, w: 2.3, h: 1.82, col: C.slate50, hc: C.blue },
    { t: "6. Key Resources", b: "• Mentor IT & Kurikulum\n• Ruang Belajar\n• Kit IoT & Web\n• LMS & Games Scratch", x: 2.95, y: 3.18, w: 2.3, h: 1.84, col: C.slate50, hc: C.blue },
    { t: "3. Value Propositions", b: "• 1 Bulan = 1 Karya Nyata\n• Bilingual & Gamifikasi\n• Laporan Progress Web\n• Hybrid (Offline/Online)\n• Harga ramah keluarga", x: 5.35, y: 1.22, w: 2.5, h: 3.8, col: C.blueLight, hc: C.blueDark },
    { t: "4. Customer Rel.", b: "• Free Trial Class Rp 0\n• Portal Progress Ortu\n• Konsultasi WA Admin", x: 7.95, y: 1.22, w: 2.3, h: 1.82, col: C.slate50, hc: C.blue },
    { t: "7. Channels", b: "• Landing Page\n• IG, FB, TikTok\n• Meta Ads & Google Maps\n• Promosi di Sekolah-sekolah", x: 7.95, y: 3.18, w: 2.3, h: 1.84, col: C.slate50, hc: C.blue },
    { t: "5. Customer Segments", b: "• Anak TK–SD 1 (5–7 thn)\n• Anak SD 2–6 (8–11 thn)\n• Anak SMP (12–15 thn)\nWilayah Cilegon & Kab. Serang (terutama Waringinkurung)", x: 10.35, y: 1.22, w: 2.43, h: 3.8, col: C.amberLight, hc: "B45309" },
    { t: "8. Cost Structure", b: "Honor mentor, operasional ruang belajar, pengadaan kit IoT modular, biaya iklan Meta Ads, & internet.", x: 0.55, y: 5.18, w: 5.95, h: 1.65, col: C.roseLight, hc: C.rose },
    { t: "9. Revenue Streams", b: "Paket Bulanan (Rp250rb–Rp350rb), Paket Term 3 Bulan (Rp690rb–Rp950rb), Workshop Liburan, & Ekskul Sekolah.", x: 6.65, y: 5.18, w: 6.13, h: 1.65, col: C.emeraldLight, hc: C.emerald },
  ];

  blocks.forEach((bl) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: bl.x, y: bl.y, w: bl.w, h: bl.h, rectRadius: 0.1,
      fill: { color: bl.col }, line: { color: C.slate200, width: 1 },
    });
    s.addText(bl.t, { x: bl.x + 0.12, y: bl.y + 0.1, w: bl.w - 0.24, h: 0.3, fontSize: 10.5, bold: true, color: bl.hc });
    s.addText(bl.b, { x: bl.x + 0.12, y: bl.y + 0.42, w: bl.w - 0.24, h: bl.h - 0.5, fontSize: 9.5, color: C.slate900 });
  });
}

// ============================================================================
// SLIDE 7: RANCANGAN PRODUK & HARGA
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.702090.004.01 — Menyusun Rancangan Produk", "Rancangan Produk & Paket Harga FIN Academy", 7);

  const progs = [
    {
      name: "Little Coder", age: "TK – SD 1 (5–7 Thn)", tag: "Computational Thinking & Visual Block",
      topics: "• Computational Thinking\n• Unplugged Logic Games\n• ScratchJr Visual Coding\n• Interactive Storytelling",
      price: "Rp250.000 / bln", term: "Term 3 Bln: Rp690.000", bg: C.slate50, bd: C.slate200,
    },
    {
      name: "Junior Coder", age: "SD 2 – 6 (8–11 Thn)", tag: "Game Creation, Web HTML & Dasar IoT",
      topics: "• Scratch Game Design\n• HTML & CSS Dasar\n• Dasar IoT & Sensor LED\n• Algorithm & Debugging",
      price: "Rp300.000 / bln", term: "Term 3 Bln: Rp825.000", bg: C.blueLight, bd: C.blue, fav: true,
    },
    {
      name: "Teen Developer", age: "SMP 7 – 9 (12–15 Thn)", tag: "Python, C++, Java & Smart IoT",
      topics: "• Python Programming\n• C++ & Java Fundamentals\n• HTML/CSS/JS Web Dev\n• Smart IoT & Otomasi",
      price: "Rp350.000 / bln", term: "Term 3 Bln: Rp950.000", bg: C.slate50, bd: C.slate200,
    },
  ];

  progs.forEach((p, i) => {
    const x = 0.55 + i * 4.14;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y: 1.45, w: 3.95, h: 5.2, rectRadius: 0.15,
      fill: { color: p.bg }, line: { color: p.bd, width: p.fav ? 2 : 1 },
    });
    if (p.fav) {
      s.addShape(pptx.ShapeType.roundRect, { x: x + 2.15, y: 1.28, w: 1.6, h: 0.3, rectRadius: 0.1, fill: { color: C.amber } });
      s.addText("PALING DIMINATI", { x: x + 2.15, y: 1.3, w: 1.6, h: 0.25, fontSize: 8.5, bold: true, color: C.slate900, align: "center" });
    }
    s.addText(p.age, { x: x + 0.22, y: 1.68, w: 3.5, h: 0.3, fontSize: 10.5, bold: true, color: C.blue });
    s.addText(p.name, { x: x + 0.22, y: 2.0, w: 3.5, h: 0.45, fontSize: 21, bold: true, color: C.slate900 });
    s.addText(p.tag, { x: x + 0.22, y: 2.48, w: 3.5, h: 0.45, fontSize: 10.5, bold: true, color: C.slate600 });
    s.addText(p.topics, { x: x + 0.22, y: 3.05, w: 3.5, h: 1.9, fontSize: 11.5, color: C.slate900, lineSpacing: 20 });
    s.addShape(pptx.ShapeType.line, { x: x + 0.22, y: 5.25, w: 3.5, h: 0, line: { color: C.slate200, width: 1 } });
    s.addText(p.price, { x: x + 0.22, y: 5.4, w: 3.5, h: 0.45, fontSize: 18, bold: true, color: C.slate900 });
    s.addText(p.term, { x: x + 0.22, y: 5.88, w: 3.5, h: 0.35, fontSize: 11, bold: true, color: C.blue });
  });
}

// ============================================================================
// SLIDE 8: DETAIL KURIKULUM (FOTO REAL KODING + IOT)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Roadmap Pembelajaran Bertahap", "Detail Kurikulum: Computational Thinking hingga IoT", 8);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.25, w: 4.45, h: 5.45, rectRadius: 0.15, fill: { color: C.blueLight },
  });
  s.addImage({ path: IMG.realIoT, x: 0.7, y: 1.4, w: 4.15, h: 4.2, sizing: { type: "cover", w: 4.15, h: 4.2 } });
  s.addText("Output Nyata Bulanan:\nAnimasi Cerita, Game 2D, Web HTML/CSS,\nAplikasi Python, & Proyek Smart IoT.", {
    x: 0.7, y: 5.72, w: 4.15, h: 0.85, fontSize: 10.5, bold: true, color: C.blueDark, align: "center",
  });

  const levels = [
    {
      t: "1. Little Coder (TK – SD 1) — Logika & Visual Block",
      d: "Computational Thinking (unplugged games), pola & urutan langkah, ScratchJr → Output: 1 Animasi Cerita / Puzzle Robot.",
      bg: C.amberLight, bar: C.amber,
    },
    {
      t: "2. Junior Coder (SD 2 – 6) — Game, HTML & Dasar IoT",
      d: "Scratch Game Design (skor & logika if-else), Web HTML & CSS dasar, serta rangkaian LED & sensor IoT (Micro:bit / Arduino).",
      bg: C.blueLight, bar: C.blue,
    },
    {
      t: "3. Teen Developer (SMP 7 – 9) — Python, C++, Java & Smart IoT",
      d: "Pemrograman teks Python, C++, Java, Web HTML/CSS/JS modern, dan proyek Smart IoT otomatis → siap lomba & portofolio.",
      bg: C.slate50, bar: C.blueDark,
    },
  ];
  levels.forEach((lv, i) => {
    const y = 1.25 + i * 1.85;
    s.addShape(pptx.ShapeType.roundRect, { x: 5.25, y, w: 7.53, h: 1.68, rectRadius: 0.12, fill: { color: lv.bg } });
    s.addShape(pptx.ShapeType.rect, { x: 5.25, y, w: 0.14, h: 1.68, fill: { color: lv.bar } });
    s.addText(lv.t, { x: 5.55, y: y + 0.22, w: 7.0, h: 0.35, fontSize: 13.5, bold: true, color: C.slate900 });
    s.addText(lv.d, { x: 5.55, y: y + 0.68, w: 7.0, h: 0.8, fontSize: 11.5, color: C.slate600 });
  });
}

// ============================================================================
// SLIDE 9: LAPORAN UJI RANCANGAN PRODUK (GFORM 2 - DATA REAL 89,4%)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.702090.005.01 — Pengujian Rancangan Produk", "Laporan Hasil Uji Rancangan Produk (Skala Likert 1–5, n = 10)", 9);

  addLinkButton(s, { x: 6.7, y: 0.38, w: 2.55, h: 0.42, label: "Buka GForm 2 (Uji Produk) ↗", url: LINKS.gform2, bg: C.blue });
  addLinkButton(s, { x: 9.38, y: 0.38, w: 2.55, h: 0.42, label: "Buka Spreadsheet Analisis ↗", url: LINKS.sheet, bg: C.emerald });

  // Chart Real dari PPT User
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.18, w: 7.75, h: 4.45, rectRadius: 0.12,
    fill: { color: C.white }, line: { color: C.slate200, width: 1 },
  });
  s.addImage({ path: IMG.chartGForm2, x: 0.65, y: 1.25, w: 7.55, h: 4.3, sizing: { type: "contain", w: 7.55, h: 4.3 } });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 8.5, y: 1.18, w: 4.28, h: 2.05, rectRadius: 0.15, fill: { color: C.emerald },
  });
  s.addText("TOTAL RATA-RATA KESELURUHAN", { x: 8.7, y: 1.35, w: 3.88, h: 0.3, fontSize: 10, bold: true, color: C.emeraldLight });
  s.addText("89,4%  (4,47 / 5)", { x: 8.7, y: 1.7, w: 3.88, h: 0.7, fontSize: 28, bold: true, color: C.white });
  s.addText("SANGAT BAIK & LAYAK DIPASARKAN", { x: 8.7, y: 2.55, w: 3.88, h: 0.35, fontSize: 11.5, bold: true, color: C.amberLight });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 8.5, y: 3.4, w: 4.28, h: 3.45, rectRadius: 0.15,
    fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
  });
  s.addText("Tindakan Perbaikan (Action Plan)", { x: 8.7, y: 3.6, w: 3.88, h: 0.35, fontSize: 12.5, bold: true, color: C.slate900 });
  s.addText(
    "1. Tampilkan jadwal weekend secara jelas di Landing Page & IG (masukan 50% responden).\n\n" +
    "2. Sediakan Portal Cek Progress Anak di Web (dinilai sangat positif oleh 50% responden).\n\n" +
    "3. Tonjolkan Paket Term 3 Bln (dipilih 60% di Uji A/B) & Free Trial Rp 0 (dipilih 40%).",
    { x: 8.7, y: 4.05, w: 3.88, h: 2.6, fontSize: 10.5, color: C.slate600 }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 5.8, w: 7.75, h: 1.05, rectRadius: 0.12, fill: { color: C.blueLight },
  });
  s.addText(
    "Sumber Data Real: Uji Rancangan Produk Kursus Coding Anak & Analisis Uji Produk (n = 10 Responden: Serang, Cilegon, Taman Krakatau, Online).",
    { x: 0.75, y: 5.98, w: 7.35, h: 0.68, fontSize: 11, bold: true, color: C.blueDark }
  );
}

// ============================================================================
// SLIDE 10: LANDING PAGE & SISTEM BELANJA (SCREENSHOT REAL VERCEL)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Media Bisnis Digital (Vercel + Supabase)", "Landing Page & Sistem Checkout Online", 10);

  addLinkButton(s, { x: 9.15, y: 0.38, w: 2.75, h: 0.42, label: "Buka Landing Page Live ↗", url: LINKS.vercel, bg: C.amber, color: C.slate900 });

  // Browser Frame dengan Screenshot Real fin-academy-psi.vercel.app
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.2, w: 7.65, h: 4.65, rectRadius: 0.15, fill: { color: C.slate900 },
  });
  s.addText("● ● ●   https://fin-academy-psi.vercel.app/ (Live Production)", {
    x: 0.75, y: 1.28, w: 7.25, h: 0.3, fontSize: 9.5, color: "94A3B8",
  });
  s.addImage({ path: IMG.ssLanding, x: 0.68, y: 1.62, w: 7.39, h: 4.1, sizing: { type: "contain", w: 7.39, h: 4.1 } });

  const feats = [
    { t: "1. Katalog 3 Jenjang", d: "Little, Junior, & Teen Coder lengkap dengan harga Bulanan & Paket Term 3 Bulan." },
    { t: "2. Checkout & Invoice", d: "Pilih paket & mode (Offline/Online) → tersimpan real-time ke tabel orders Supabase." },
    { t: "3. Booking Free Trial", d: "Form pendaftaran Free Trial Rp 0 tersimpan ke trial_bookings + konfirmasi WA." },
    { t: "4. Portal Progress Anak", d: "Orang tua cek Level, XP, Badge, proyek bulanan, & catatan mentor via Web." },
  ];
  feats.forEach((f, i) => {
    const y = 1.2 + i * 1.18;
    s.addShape(pptx.ShapeType.roundRect, { x: 8.4, y, w: 4.38, h: 1.06, rectRadius: 0.1, fill: { color: C.blueLight } });
    s.addText(f.t, { x: 8.58, y: y + 0.1, w: 4.0, h: 0.28, fontSize: 11, bold: true, color: C.blueDark });
    s.addText(f.d, { x: 8.58, y: y + 0.4, w: 4.0, h: 0.58, fontSize: 9.5, color: C.slate600 });
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 6.02, w: 12.23, h: 0.8, rectRadius: 0.1, fill: { color: C.slate900 },
  });
  s.addText("Arsitektur: Next.js + Tailwind CSS (Deploy Vercel) terhubung PostgreSQL & RLS Policies (Supabase)", {
    x: 0.8, y: 6.2, w: 11.7, h: 0.4, fontSize: 11.5, bold: true, color: C.amber,
  });
}

// ============================================================================
// SLIDE 11: KONTEN MARKETING MEDIA SOSIAL (3 POSTINGAN + LINK IG)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.70MKT00.012.1 & M.73ADV00.024.1", "Konten Marketing Media Sosial (@finacademy.id)", 11);

  addLinkButton(s, { x: 9.35, y: 0.38, w: 2.55, h: 0.42, label: "Buka Instagram @finacademy.id ↗", url: LINKS.ig, bg: "E1306C" });

  const igPosts = [
    { img: IMG.ig1, label: "Pilar 1: Edukasi", desc: "Kenapa Anak TK–SMP Perlu Belajar Coding & Computational Thinking" },
    { img: IMG.ig2, label: "Pilar 2: Showcase / BTS", desc: "1 Bulan = 1 Karya Nyata Siswa (Scratch, Web HTML & IoT)" },
    { img: IMG.ig3, label: "Pilar 3: Promosi", desc: "3 Jenjang Program + Promo Free Trial Class Rp 0" },
  ];

  igPosts.forEach((p, i) => {
    const x = 0.55 + i * 4.14;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y: 1.2, w: 3.95, h: 5.65, rectRadius: 0.14,
      fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
    });
    s.addImage({ path: p.img, x: x + 0.15, y: 1.32, w: 3.65, h: 4.45, sizing: { type: "contain", w: 3.65, h: 4.45 } });
    s.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.15, y: 5.88, w: 1.8, h: 0.3, rectRadius: 0.08, fill: { color: C.blue },
    });
    s.addText(p.label, { x: x + 0.15, y: 5.9, w: 1.8, h: 0.25, fontSize: 9, bold: true, color: C.white, align: "center" });
    s.addText(p.desc, { x: x + 0.15, y: 6.24, w: 3.65, h: 0.5, fontSize: 9.5, bold: true, color: C.slate900 });
  });
}

// ============================================================================
// SLIDE 12: GOOGLE PROFIL BISNIS (SCREENSHOT REAL + LINK)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Optimasi Pencarian Lokal", "Google Profil Bisnis (Google Maps)", 12);

  addLinkButton(s, { x: 9.15, y: 0.38, w: 2.75, h: 0.42, label: "Buka Google Profil Bisnis ↗", url: LINKS.gmb, bg: C.blue });

  // Screenshot Real Google Search / Maps
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.2, w: 7.75, h: 4.75, rectRadius: 0.14,
    fill: { color: C.white }, line: { color: C.slate200, width: 1.5 },
  });
  s.addImage({ path: IMG.ssGMB, x: 0.65, y: 1.3, w: 7.55, h: 4.55, sizing: { type: "contain", w: 7.55, h: 4.55 } });

  s.addText("Manfaat Google Profil Bisnis FIN Academy", {
    x: 8.55, y: 1.25, w: 4.2, h: 0.4, fontSize: 13.5, bold: true, color: C.slate900,
  });

  const gmbCards = [
    { t: "Visibilitas Pencarian Lokal", d: "Muncul di Google Search & Maps untuk kata kunci kursus coding Taman Krakatau, Serang & Cilegon." },
    { t: "Navigasi Rute Mudah", d: "Memudahkan orang tua menavigasi rute langsung ke lokasi kelas offline Taman Krakatau No C8." },
    { t: "Kredibilitas & Kepercayaan", d: "Terintegrasi peta Gerbang Utama Taman Krakatau, nomor telepon aktif (0877-6432-4486), & situs web." },
  ];
  gmbCards.forEach((c, i) => {
    const y = 1.8 + i * 1.4;
    s.addShape(pptx.ShapeType.roundRect, { x: 8.55, y, w: 4.23, h: 1.25, rectRadius: 0.12, fill: { color: C.blueLight } });
    s.addText(c.t, { x: 8.75, y: y + 0.12, w: 3.85, h: 0.3, fontSize: 11, bold: true, color: C.blueDark });
    s.addText(c.d, { x: 8.75, y: y + 0.45, w: 3.85, h: 0.7, fontSize: 10, color: C.slate600 });
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 6.1, w: 12.23, h: 0.75, rectRadius: 0.1, fill: { color: C.slate900 },
  });
  s.addText(
    "Alamat Real: Perumahan Jl. Taman Krakatau No. C8, Waringinkurung, Kab. Serang 42453  |  Telp: 0877-6432-4486",
    { x: 0.8, y: 6.26, w: 11.7, h: 0.4, fontSize: 11.5, bold: true, color: C.amber }
  );
}

// ============================================================================
// SLIDE 13: ANALISIS MEDIA SOSIAL (3 SCREENSHOT INSIGHT REAL DISUSUN RAPI)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Evaluasi Performa Digital", "Analisis Media Sosial & Dokumentasi Insight Real", 13);

  addLinkButton(s, { x: 9.35, y: 0.38, w: 2.55, h: 0.42, label: "Buka Instagram @finacademy.id ↗", url: LINKS.ig, bg: "E1306C" });

  // Kolom Kiri Atas: Screenshot 1 Facebook Views (63 Views)
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.15, w: 5.3, h: 2.95, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.slate200, width: 1 },
  });
  s.addText("1. Insight Facebook (30 Hari: 63 Views, Photo 85.2%)", {
    x: 0.7, y: 1.22, w: 5.0, h: 0.25, fontSize: 9, bold: true, color: C.blue,
  });
  s.addImage({ path: IMG.ssInsightFB1, x: 0.65, y: 1.48, w: 5.1, h: 2.55, sizing: { type: "contain", w: 5.1, h: 2.55 } });

  // Kolom Kiri Bawah: Screenshot 2 Instagram Post Insight (21 Views)
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 4.22, w: 5.3, h: 2.75, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.slate200, width: 1 },
  });
  s.addText("2. Insight Postingan Instagram (21 Views, 33.3% Non-Followers)", {
    x: 0.7, y: 4.28, w: 5.0, h: 0.25, fontSize: 9, bold: true, color: "E1306C",
  });
  s.addImage({ path: IMG.ssInsightIG, x: 0.65, y: 4.54, w: 5.1, h: 2.35, sizing: { type: "contain", w: 5.1, h: 2.35 } });

  // Kolom Tengah: Screenshot 3 Facebook Overview Grid
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.0, y: 1.15, w: 3.85, h: 5.82, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.slate200, width: 1 },
  });
  s.addText("3. Ringkasan Metrik Facebook Business", {
    x: 6.15, y: 1.22, w: 3.55, h: 0.25, fontSize: 9, bold: true, color: C.blue,
  });
  s.addImage({ path: IMG.ssInsightFB2, x: 6.1, y: 1.5, w: 3.65, h: 5.35, sizing: { type: "contain", w: 3.65, h: 5.35 } });

  // Kolom Kanan: Insight & Rekomendasi
  s.addShape(pptx.ShapeType.roundRect, {
    x: 10.0, y: 1.15, w: 2.78, h: 2.8, rectRadius: 0.12, fill: { color: C.blueLight },
  });
  s.addText("INSIGHT UTAMA", { x: 10.15, y: 1.3, w: 2.48, h: 0.3, fontSize: 11, bold: true, color: C.blueDark });
  s.addText(
    "• Konten foto & carousel awal mencatat 63 views FB & 21 views IG.\n\n• 33.3% penonton IG berasal dari Non-Followers (potensi jangkauan baru).",
    { x: 10.15, y: 1.65, w: 2.48, h: 2.15, fontSize: 9.5, color: C.slate900 }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 10.0, y: 4.1, w: 2.78, h: 2.87, rectRadius: 0.12, fill: { color: C.amberLight },
  });
  s.addText("REKOMENDASI", { x: 10.15, y: 4.25, w: 2.48, h: 0.3, fontSize: 11, bold: true, color: "B45309" });
  s.addText(
    "• Jadwalkan rutin 18 konten pilar via Meta Business Suite.\n\n• Tingkatkan Reels demo karya siswa & arahkan CTA ke Landing Page Vercel.",
    { x: 10.15, y: 4.6, w: 2.48, h: 2.2, fontSize: 9.5, color: C.slate900 }
  );
}

// ============================================================================
// SLIDE 14: ALUR PROSES BISNIS, KUALITAS & LINGKUNGAN
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Rancangan Proses, Kualitas & Lingkungan", "Alur Proses Bisnis, SOP Kualitas & Ramah Lingkungan", 14);

  const steps = [
    "01\nPromosi &\nMeta Ads",
    "02\nFree Trial /\nCheckout Web",
    "03\nPlacement\nJenjang",
    "04\nBelajar Hybrid\n(4x / Bln)",
    "05\nQC Proyek &\nDemo Karya",
    "06\nLaporan Web\n& Sertifikat",
  ];
  steps.forEach((st, i) => {
    const x = 0.55 + i * 2.06;
    s.addShape(pptx.ShapeType.roundRect, { x, y: 1.35, w: 1.9, h: 1.45, rectRadius: 0.12, fill: { color: C.blue } });
    s.addText(st, { x, y: 1.48, w: 1.9, h: 1.2, fontSize: 11, bold: true, color: C.white, align: "center" });
  });

  s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 3.15, w: 5.95, h: 3.55, rectRadius: 0.15, fill: { color: C.blueLight } });
  s.addText("Standar Kualitas (Quality Control)", { x: 0.8, y: 3.4, w: 5.45, h: 0.35, fontSize: 14, bold: true, color: C.blueDark });
  s.addText(
    "• Rasio kelas kecil maksimal 6–10 siswa per mentor agar bimbingan optimal.\n\n" +
    "• Kurikulum berjenjang & evaluasi proyek nyata setiap akhir bulan.\n\n" +
    "• Transparansi laporan perkembangan siswa melalui Web Portal Orang Tua.",
    { x: 0.8, y: 3.9, w: 5.45, h: 2.5, fontSize: 11.5, color: C.slate900 }
  );

  s.addShape(pptx.ShapeType.roundRect, { x: 6.83, y: 3.15, w: 5.95, h: 3.55, rectRadius: 0.15, fill: { color: C.emeraldLight } });
  s.addText("Komitmen Lingkungan (Green EdTech)", { x: 7.08, y: 3.4, w: 5.45, h: 0.35, fontSize: 14, bold: true, color: C.emerald });
  s.addText(
    "• 100% Modul Digital (Paperless / tanpa cetak modul kertas).\n\n" +
    "• Komponen & sensor IoT bersifat modular dan reusable (pakai ulang).\n\n" +
    "• Opsi kelas Online Zoom membantu mengurangi emisi transportasi harian.",
    { x: 7.08, y: 3.9, w: 5.45, h: 2.5, fontSize: 11.5, color: C.slate900 }
  );
}

// ============================================================================
// SLIDE 15: META ADS (SCREENSHOT REAL + LINK) & PENUTUP
// ============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.blueDark };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.12, fill: { color: C.amber } });

  s.addText("STRATEGI KAMPANYE, KONTEN IKLAN & SALURAN META ADS", {
    x: 0.55, y: 0.25, w: 8.5, h: 0.25, fontSize: 9.5, bold: true, color: C.amber,
  });
  s.addText("Rancangan Meta Ads & Terima Kasih", {
    x: 0.55, y: 0.52, w: 8.5, h: 0.5, fontSize: 24, bold: true, color: C.white,
  });

  addLinkButton(s, { x: 9.85, y: 0.38, w: 2.93, h: 0.44, label: "Buka Meta Ads Manager ↗", url: LINKS.metaAds, bg: C.amber, color: C.slate900 });

  // Screenshot Real Meta Ads Manager (dibesarkan agar jelas terbaca)
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 1.18, w: 7.85, h: 2.6, rectRadius: 0.12, fill: { color: C.white },
  });
  s.addImage({ path: IMG.ssMetaAds, x: 0.65, y: 1.26, w: 7.65, h: 2.44, sizing: { type: "contain", w: 7.65, h: 2.44 } });

  // Strategi Meta Ads
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55, y: 3.95, w: 7.85, h: 2.75, rectRadius: 0.15, fill: { color: "2E2A6E" },
  });
  s.addText("Strategi Kampanye Meta Ads FIN Academy (2 Kampanye In Draft)", {
    x: 0.8, y: 4.12, w: 7.35, h: 0.35, fontSize: 13, bold: true, color: C.amber,
  });
  s.addText(
    "• Objective: New Traffic Campaign & Leads menuju Landing Page Vercel (/#trial & /#program)\n" +
    "• Audiens: Orang Tua usia 27–45 thn, radius 15 km dari Taman Krakatau, Serang (+ Cilegon)\n" +
    "• Saluran: Instagram Feed/Reels & Facebook Feed\n" +
    "• Penawaran Iklan: Gratis 1x Trial Class Coding & IoT Anak (Rp 0)",
    { x: 0.8, y: 4.55, w: 7.35, h: 2.0, fontSize: 11, color: C.white, lineSpacing: 18 }
  );

  // Closing Thank You Card with Official Logo
  s.addShape(pptx.ShapeType.roundRect, { x: 8.65, y: 1.18, w: 4.13, h: 5.52, rectRadius: 0.2, fill: { color: C.white } });
  s.addImage({ path: IMG.logo, x: 9.76, y: 1.45, w: 1.9, h: 1.9 });
  s.addText("TERIMA KASIH", { x: 8.8, y: 3.55, w: 3.83, h: 0.45, fontSize: 22, bold: true, color: C.blue, align: "center" });
  s.addText("FIN Academy", { x: 8.8, y: 4.02, w: 3.83, h: 0.4, fontSize: 17, bold: true, color: C.slate900, align: "center" });
  s.addText(
    "Fun & Innovative Coding\n“Belajar Coding Seru Sejak Dini”\n\nTaman Krakatau No C8, Kab. Serang, Banten\nIG: @finacademy.id  |  WA: 0877-6432-4486",
    { x: 8.8, y: 4.5, w: 3.83, h: 1.35, fontSize: 10.5, color: C.slate600, align: "center" }
  );
  addLinkButton(s, { x: 9.15, y: 5.95, w: 3.13, h: 0.44, label: "Kunjungi Website FIN Academy ↗", url: LINKS.vercel, bg: C.blue });

  s.addText("Portofolio Uji Kompetensi Spesialis Pemasaran Digital", { x: 0.55, y: 6.95, w: 9.0, h: 0.3, fontSize: 9.5, color: "93C5FD" });
  s.addText("Slide 15 / 15", { x: 11.2, y: 6.95, w: 1.58, h: 0.3, align: "right", fontSize: 9.5, bold: true, color: C.amber });
}

await pptx.writeFile({ fileName: "FIN_Academy_Portofolio_Uji_Kompetensi.pptx" });
console.log("PPTX generated successfully!");
