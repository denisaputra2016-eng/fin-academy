import PptxGenJS from "pptxgenjs";

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in (16:9)
pptx.author = "FIN Academy";
pptx.company = "FIN Academy - Fun & Innovative Coding";
pptx.title = "Portofolio Uji Kompetensi Spesialis Pemasaran Digital - FIN Academy";

const C = {
  blue: "1D4ED8",
  blueDark: "1E1B4B",
  blueLight: "EFF6FF",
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
  hero: "public/images/hero-kids-coding.jpg",
  logo: "public/images/logo-fin-academy.jpg",
  kurikulum: "public/images/kurikulum-iot-coding.jpg",
  showcase: "public/images/showcase-project-anak.jpg",
};

function addHeader(slide, tag, title, slideNo) {
  slide.background = { color: C.white };
  // Top accent bar
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.1, fill: { color: C.blue } });
  slide.addShape(pptx.ShapeType.rect, { x: 9.5, y: 0, w: 3.833, h: 0.1, fill: { color: C.amber } });

  slide.addText(tag.toUpperCase(), {
    x: 0.6, y: 0.25, w: 9.0, h: 0.3,
    fontSize: 10, bold: true, color: C.blue, fontFace: "Calibri",
  });
  slide.addText(title, {
    x: 0.6, y: 0.52, w: 10.5, h: 0.55,
    fontSize: 24, bold: true, color: C.slate900, fontFace: "Calibri",
  });

  // Logo mini top right
  slide.addImage({ path: IMG.logo, x: 12.15, y: 0.25, w: 0.6, h: 0.6 });

  // Divider line
  slide.addShape(pptx.ShapeType.line, {
    x: 0.6, y: 1.15, w: 12.133, h: 0,
    line: { color: C.slate200, width: 1 },
  });

  // Footer
  slide.addText("FIN Academy — Fun & Innovative Coding | Taman Krakatau, Kab. Serang", {
    x: 0.6, y: 7.05, w: 9.0, h: 0.3,
    fontSize: 9, color: C.slate600, fontFace: "Calibri",
  });
  slide.addText(`Slide ${String(slideNo).padStart(2, "0")} / 16`, {
    x: 11.2, y: 7.05, w: 1.533, h: 0.3, align: "right",
    fontSize: 9, bold: true, color: C.slate600, fontFace: "Calibri",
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
    x: 0.6, y: 0.45, w: 5.8, h: 0.38, rectRadius: 0.2,
    fill: { color: "2E2A6E" }, line: { color: C.amber, width: 1 },
  });
  s.addText("PORTOFOLIO UJI KOMPETENSI SPESIALIS PEMASARAN DIGITAL", {
    x: 0.7, y: 0.48, w: 5.6, h: 0.32,
    fontSize: 10, bold: true, color: C.amber, align: "center",
  });

  s.addImage({ path: IMG.logo, x: 0.6, y: 1.25, w: 1.05, h: 1.05 });
  s.addText("FIN Academy", {
    x: 1.8, y: 1.25, w: 4.5, h: 0.65,
    fontSize: 36, bold: true, color: C.white,
  });
  s.addText("Fun & Innovative Coding", {
    x: 1.8, y: 1.85, w: 4.5, h: 0.35,
    fontSize: 14, bold: true, color: C.amber,
  });

  s.addText('“Belajar Coding Seru Sejak Dini”', {
    x: 0.6, y: 2.65, w: 5.8, h: 0.6,
    fontSize: 24, bold: true, color: C.amber,
  });
  s.addText(
    "Kursus Coding, Computational Thinking, & IoT untuk Anak TK–SMP berbasis Project-Based Learning (Offline Taman Krakatau, Kab. Serang & Online Live Zoom).",
    { x: 0.6, y: 3.35, w: 5.6, h: 1.2, fontSize: 13, color: "DBEAFE" }
  );

  // Badges
  ["Little Coder (TK–SD 1)", "Junior Coder (SD 2–6)", "Teen Developer (SMP)"].forEach((b, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6 + i * 1.9, y: 4.85, w: 1.8, h: 0.42, rectRadius: 0.1,
      fill: { color: C.blue },
    });
    s.addText(b, {
      x: 0.6 + i * 1.9, y: 4.88, w: 1.8, h: 0.36,
      fontSize: 9.5, bold: true, color: C.white, align: "center",
    });
  });

  // Hero Image Frame
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.65, y: 1.15, w: 6.1, h: 4.3, rectRadius: 0.2,
    fill: { color: C.white },
  });
  s.addImage({ path: IMG.hero, x: 6.75, y: 1.25, w: 5.9, h: 4.1 });

  s.addText("Riset Pasar • Rancangan Produk • Uji Produk • Medsos • Meta Ads • Landing Page Vercel + Supabase", {
    x: 0.6, y: 6.85, w: 10.5, h: 0.35, fontSize: 10, color: "93C5FD",
  });
  s.addText("Slide 01 / 16", {
    x: 11.2, y: 6.85, w: 1.533, h: 0.35, align: "right", fontSize: 10, bold: true, color: C.amber,
  });
}

// ============================================================================
// SLIDE 2: TENTANG KAMI
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Profil Bisnis", "Tentang FIN Academy", 2);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.45, w: 4.9, h: 4.8, rectRadius: 0.15,
    fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
  });
  s.addImage({ path: IMG.showcase, x: 0.75, y: 1.6, w: 4.6, h: 3.6 });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.75, y: 5.35, w: 4.6, h: 0.7, rectRadius: 0.1, fill: { color: C.blue },
  });
  s.addText("1 Bulan = 1 Karya Nyata Siswa\nDipresentasikan ke Orang Tua", {
    x: 0.75, y: 5.38, w: 4.6, h: 0.65, fontSize: 11, bold: true, color: C.white, align: "center",
  });

  s.addText(
    "FIN Academy adalah lembaga kursus teknologi & pemrograman khusus anak TK hingga SMP (5–15 tahun) di Perumahan Taman Krakatau, Kec. Waringinkurung, Kab. Serang, Banten, serta melayani kelas Online Interaktif via Zoom.",
    { x: 5.85, y: 1.45, w: 6.85, h: 1.1, fontSize: 13, color: C.slate900 }
  );

  const metrics = [
    { val: "TK – SMP", lbl: "3 Jenjang Usia", col: C.blueLight, txt: C.blue },
    { val: "Hybrid", lbl: "Offline & Online", col: C.amberLight, txt: "B45309" },
    { val: "1 Bln/Karya", lbl: "Project-Based", col: C.emeraldLight, txt: C.emerald },
  ];
  metrics.forEach((m, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.85 + i * 2.32, y: 2.75, w: 2.15, h: 1.05, rectRadius: 0.12, fill: { color: m.col },
    });
    s.addText(m.val, {
      x: 5.85 + i * 2.32, y: 2.85, w: 2.15, h: 0.45, fontSize: 16, bold: true, color: m.txt, align: "center",
    });
    s.addText(m.lbl, {
      x: 5.85 + i * 2.32, y: 3.35, w: 2.15, h: 0.3, fontSize: 10.5, color: C.slate600, align: "center",
    });
  });

  const pillars = [
    "• Project-Based Learning: Anak membangun game, web, hingga alat IoT nyata tiap bulan.",
    "• Portal Laporan Web: Orang tua memantau Level, XP, Badge & catatan mentor online.",
    "• Bilingual & Gamifikasi: Suasana belajar seru tanpa membuat anak bosan.",
    "• Harga Terjangkau: Mulai Rp250.000/bulan + Gratis Free Trial Class Rp 0.",
  ];
  s.addShape(pptx.ShapeType.roundRect, {
    x: 5.85, y: 4.05, w: 6.85, h: 2.2, rectRadius: 0.12,
    fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
  });
  s.addText("4 Pilar Nilai Utama FIN Academy", {
    x: 6.1, y: 4.2, w: 6.3, h: 0.35, fontSize: 13, bold: true, color: C.blue,
  });
  s.addText(pillars.join("\n"), {
    x: 6.1, y: 4.6, w: 6.3, h: 1.5, fontSize: 11.5, color: C.slate900, lineSpacing: 20,
  });
}

// ============================================================================
// SLIDE 3: MAKNA BRAND & LOGO
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Identitas Visual", "Makna Brand & Logo FIN Academy", 3);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.45, w: 4.1, h: 5.1, rectRadius: 0.2, fill: { color: C.blueDark },
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 1.35, y: 1.95, w: 2.6, h: 2.6, rectRadius: 0.2, fill: { color: C.white },
  });
  s.addImage({ path: IMG.logo, x: 1.5, y: 2.1, w: 2.3, h: 2.3 });
  s.addText("FIN Academy", {
    x: 0.8, y: 4.8, w: 3.7, h: 0.5, fontSize: 24, bold: true, color: C.white, align: "center",
  });
  s.addText("Fun & Innovative Coding\n“Belajar Coding Seru Sejak Dini”", {
    x: 0.8, y: 5.35, w: 3.7, h: 0.7, fontSize: 11.5, bold: true, color: C.amber, align: "center",
  });

  // Meaning cards
  s.addShape(pptx.ShapeType.roundRect, {
    x: 5.0, y: 1.45, w: 3.7, h: 2.2, rectRadius: 0.15, fill: { color: C.blueLight },
  });
  s.addText('NAMA "FIN ACADEMY"', { x: 5.2, y: 1.65, w: 3.3, h: 0.3, fontSize: 11, bold: true, color: C.blue });
  s.addText(
    "Fun & Innovative Coding — Menggabungkan suasana belajar yang ceria (Fun) dengan inovasi teknologi masa depan (Innovative).",
    { x: 5.2, y: 2.0, w: 3.3, h: 1.4, fontSize: 11.5, color: C.slate900 }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 8.95, y: 1.45, w: 3.75, h: 2.2, rectRadius: 0.15, fill: { color: C.amberLight },
  });
  s.addText("IKON PERISAI, </> & BOHLAM", { x: 9.15, y: 1.65, w: 3.35, h: 0.3, fontSize: 11, bold: true, color: "B45309" });
  s.addText(
    "Perisai melambangkan pondasi logika yang kuat, kurung kode (</>) simbol pemrograman, dan bohlam menggambarkan kreativitas ide anak.",
    { x: 9.15, y: 2.0, w: 3.35, h: 1.4, fontSize: 11.5, color: C.slate900 }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 5.0, y: 3.9, w: 7.7, h: 2.65, rectRadius: 0.15,
    fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
  });
  s.addText("Filosofi Palet Warna Brand", { x: 5.25, y: 4.1, w: 6.0, h: 0.35, fontSize: 13, bold: true, color: C.slate900 });

  const colors = [
    { name: "Biru Tech (#1D4ED8)", desc: "Logika, Cerdas, & Terpercaya", hex: C.blue },
    { name: "Kuning / Oranye (#F59E0B)", desc: "Kreatif, Energik, & Ramah Anak", hex: C.amber },
    { name: "Indigo Gelap (#1E1B4B)", desc: "Teknologi Masa Depan & Profesional", hex: C.blueDark },
  ];
  colors.forEach((col, i) => {
    const y = 4.6 + i * 0.6;
    s.addShape(pptx.ShapeType.roundRect, { x: 5.25, y, w: 0.45, h: 0.45, rectRadius: 0.08, fill: { color: col.hex } });
    s.addText(`${col.name} — ${col.desc}`, { x: 5.85, y: y + 0.05, w: 6.5, h: 0.35, fontSize: 11.5, bold: true, color: C.slate900 });
  });
}

// ============================================================================
// SLIDE 4: SURVEI PASAR & PENGOLAHAN DATA RISET (GFORM 1)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.702090.001.01 & M.70MKT00.010.2", "Survei Pasar & Pengolahan Data Riset (n = 10 Responden)", 4);

  s.addChart(
    pptx.ChartType.bar,
    [
      {
        name: "Persentase Responden (%)",
        labels: [
          "Minat Coding Game, Web & IoT",
          "Pilih Offline/Hybrid Taman Krakatau",
          "Setuju Harga Rp250rb–Rp350rb/bln",
          "Ingin Jam Belajar Weekend / Sore",
          "Aktif di Instagram & WhatsApp",
        ],
        values: [80, 70, 80, 80, 90],
      },
    ],
    {
      x: 0.6, y: 1.45, w: 7.4, h: 4.1,
      barDir: "bar",
      chartColors: [C.blue],
      showValue: true,
      valAxisMaxVal: 100,
      showLegend: false,
      title: "Ringkasan Hasil Kuesioner Penentuan Produk (GForm 1)",
      showTitle: true,
    }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 8.25, y: 1.45, w: 4.45, h: 4.1, rectRadius: 0.15, fill: { color: C.blueLight },
  });
  s.addText("Insight Utama Riset Pasar", { x: 8.5, y: 1.65, w: 4.0, h: 0.35, fontSize: 14, bold: true, color: C.blue });
  s.addText(
    "• 70% orang tua mengeluhkan anak terlalu pasif main gadget tanpa arah edukatif.\n\n" +
    "• 80% tertarik kurikulum bertahap dari Computational Thinking hingga Python & IoT.\n\n" +
    "• 80% memilih rentang harga Rp250rb–Rp350rb/bln dan jadwal akhir pekan / sepulang sekolah.\n\n" +
    "• Instagram & WhatsApp menjadi kanal utama orang tua mencari info kursus.",
    { x: 8.5, y: 2.1, w: 4.0, h: 3.2, fontSize: 11, color: C.slate900 }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 5.75, w: 12.1, h: 0.95, rectRadius: 0.12, fill: { color: C.slate900 },
  });
  s.addText(
    "Data Dukung Terhubung: Kuesioner Google Form 1 (11 Pertanyaan) + Google Spreadsheet Terpadu (Analisis Otomatis)",
    { x: 0.85, y: 5.95, w: 11.6, h: 0.5, fontSize: 12, bold: true, color: C.amber }
  );
}

// ============================================================================
// SLIDE 5: ANALISIS KOMPETITOR
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Survei Pasar & Pemetaan Pesaing", "Analisis Kompetitor FIN Academy", 5);

  const rows = [
    [
      { text: "Kriteria", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "FIN Academy", options: { bold: true, fill: C.blue, color: C.amber } },
      { text: "Timedoor Academy", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "Koding Next / Algoritmika", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "Bimbel Lokal Serang", options: { bold: true, fill: C.slate900, color: C.white } },
    ],
    ["Fokus Materi", { text: "Coding, CT & IoT (TK–SMP)", options: { bold: true, fill: C.blueLight, color: C.blueDark } }, "Coding & Digital", "Coding & Math/Python", "Calistung & Mapel Sekolah"],
    ["Mode Belajar", { text: "Offline Taman Krakatau & Online", options: { bold: true, fill: C.blueLight, color: C.blueDark } }, "Online / Cabang Kota Besar", "Dominan Online / Jakarta", "Offline Lokal"],
    ["Harga / Bulan", { text: "Rp250rb – Rp350rb", options: { bold: true, fill: C.emeraldLight, color: C.emerald } }, "Rp450rb – Rp800rb+", "Rp500rb – Rp900rb+", "Rp150rb – Rp300rb"],
    ["Keunggulan Khas", { text: "1 Bln = 1 Karya, Gamifikasi, Web Report", options: { bold: true, fill: C.blueLight, color: C.blueDark } }, "Brand Nasional", "Kurikulum Internasional", "Dekat Rumah"],
  ];

  s.addTable(rows, {
    x: 0.6, y: 1.5, w: 12.1, h: 3.7,
    fontSize: 11.5,
    border: { pt: 1, color: C.slate200 },
    valign: "middle",
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 5.5, w: 12.1, h: 1.1, rectRadius: 0.12, fill: { color: C.blueLight }, line: { color: C.blue, width: 1 },
  });
  s.addText(
    "Peluang Diferensiasi (Blue Ocean): Belum ada kursus coding & IoT anak bertatap muka langsung di kawasan Taman Krakatau, Kab. Serang dengan harga ramah keluarga (Rp250rb–Rp350rb/bln) dan Portal Laporan Perkembangan Siswa di Website.",
    { x: 0.85, y: 5.65, w: 11.6, h: 0.8, fontSize: 12, bold: true, color: C.blueDark }
  );
}

// ============================================================================
// SLIDE 6: ANALISIS PASAR & SWOT
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Segmentasi & Strategi", "Analisis Pasar & SWOT FIN Academy", 6);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.45, w: 4.0, h: 5.15, rectRadius: 0.15, fill: { color: C.blueDark },
  });
  s.addText("Segmentasi Pasar Utama", { x: 0.85, y: 1.7, w: 3.5, h: 0.4, fontSize: 15, bold: true, color: C.amber });
  s.addText(
    "• Geografis:\nTaman Krakatau, Waringinkurung, Kab. Serang & Cilegon (Offline) serta Nasional (Online).\n\n" +
    "• Demografis:\nOrang tua usia 27–45 tahun dengan anak TK–SMP (5–15 tahun).\n\n" +
    "• Psikografis:\nPeduli literasi digital, ingin anak produktif & siap menghadapi era teknologi/AI.",
    { x: 0.85, y: 2.25, w: 3.5, h: 4.0, fontSize: 11.5, color: C.white }
  );

  const swot = [
    { title: "STRENGTH (Kekuatan)", body: "• Hybrid (Taman Krakatau + Online)\n• Harga kompetitif Rp250rb–Rp350rb\n• Project-Based + Portal Web Progress", col: C.emeraldLight, hdr: C.emerald, x: 4.85, y: 1.45 },
    { title: "WEAKNESS (Kelemahan)", body: "• Brand baru di area Kab. Serang\n• Kapasitas kelas kecil (maks 6 anak)\n• Perlu edukasi manfaat coding TK–SD", col: C.amberLight, hdr: "B45309", x: 8.85, y: 1.45 },
    { title: "OPPORTUNITY (Peluang)", body: "• Minim pesaing coding offline di Serang\n• Kurikulum Merdeka dukung koding/AI\n• Potensi ekstrakurikuler sekolah", col: C.blueLight, hdr: C.blue, x: 4.85, y: 4.15 },
    { title: "THREAT (Ancaman)", body: "• Kursus online nasional beriklan masif\n• Anggapan coding itu sulit bagi anak\n• Solusi: Free Trial Class Rp 0!", col: C.roseLight, hdr: C.rose, x: 8.85, y: 4.15 },
  ];
  swot.forEach((q) => {
    s.addShape(pptx.ShapeType.roundRect, { x: q.x, y: q.y, w: 3.85, h: 2.45, rectRadius: 0.12, fill: { color: q.col } });
    s.addText(q.title, { x: q.x + 0.2, y: q.y + 0.18, w: 3.45, h: 0.35, fontSize: 12, bold: true, color: q.hdr });
    s.addText(q.body, { x: q.x + 0.2, y: q.y + 0.6, w: 3.45, h: 1.65, fontSize: 11, color: C.slate900, lineSpacing: 18 });
  });
}

// ============================================================================
// SLIDE 7: BUSINESS MODEL CANVAS (BMC)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Model Bisnis", "Business Model Canvas (BMC) — FIN Academy", 7);

  const blocks = [
    { t: "1. Key Partners", b: "• Sekolah TK–SMP Serang\n• Komunitas Parenting\n• Supplier Kit IoT\n• Meta Ads, Vercel, Supabase", x: 0.6, y: 1.4, w: 2.3, h: 3.6, col: C.slate50, hc: C.blue },
    { t: "2. Key Activities", b: "• Mengajar Offline & Online\n• Update e-module & proyek\n• Konten medsos & Meta Ads", x: 3.0, y: 1.4, w: 2.3, h: 1.75, col: C.slate50, hc: C.blue },
    { t: "6. Key Resources", b: "• Mentor IT & Kurikulum\n• Ruang Taman Krakatau\n• Kit IoT & Web Vercel", x: 3.0, y: 3.25, w: 2.3, h: 1.75, col: C.slate50, hc: C.blue },
    { t: "3. Value Propositions", b: "• 1 Bulan = 1 Karya Nyata\n• Bilingual & Gamifikasi\n• Laporan Progress Web\n• Hybrid (Offline/Online)\n• Harga ramah keluarga", x: 5.4, y: 1.4, w: 2.5, h: 3.6, col: C.blueLight, hc: C.blueDark },
    { t: "4. Customer Rel.", b: "• Free Trial Class Rp 0\n• Portal Progress Ortu\n• Konsultasi WA Admin", x: 8.0, y: 1.4, w: 2.3, h: 1.75, col: C.slate50, hc: C.blue },
    { t: "7. Channels", b: "• Landing Page Vercel\n• IG, FB, TikTok\n• Meta Ads & Google Maps", x: 8.0, y: 3.25, w: 2.3, h: 1.75, col: C.slate50, hc: C.blue },
    { t: "5. Customer Segments", b: "• Anak TK–SD 1 (5–7 thn)\n• Anak SD 2–6 (8–11 thn)\n• Anak SMP (12–15 thn)\n• Warga Taman Krakatau & Online", x: 10.4, y: 1.4, w: 2.3, h: 3.6, col: C.amberLight, hc: "B45309" },
    { t: "8. Cost Structure", b: "Honor mentor, operasional ruang Taman Krakatau, pengadaan kit IoT modular, biaya iklan Meta Ads, & internet.", x: 0.6, y: 5.15, w: 5.9, h: 1.55, col: C.roseLight, hc: C.rose },
    { t: "9. Revenue Streams", b: "Paket Bulanan (Rp250rb–Rp350rb), Paket Term 3 Bulan (Rp690rb–Rp950rb), Workshop Liburan, & Ekskul Sekolah.", x: 6.65, y: 5.15, w: 6.05, h: 1.55, col: C.emeraldLight, hc: C.emerald },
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
// SLIDE 8: RANCANGAN PRODUK & HARGA
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.702090.004.01 — Menyusun Rancangan Produk", "Rancangan Produk & Paket Harga FIN Academy", 8);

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
    const x = 0.6 + i * 4.1;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y: 1.55, w: 3.9, h: 5.0, rectRadius: 0.15,
      fill: { color: p.bg }, line: { color: p.bd, width: p.fav ? 2 : 1 },
    });
    if (p.fav) {
      s.addShape(pptx.ShapeType.roundRect, { x: x + 2.1, y: 1.38, w: 1.6, h: 0.3, rectRadius: 0.1, fill: { color: C.amber } });
      s.addText("PALING DIMINATI", { x: x + 2.1, y: 1.4, w: 1.6, h: 0.25, fontSize: 8.5, bold: true, color: C.slate900, align: "center" });
    }
    s.addText(p.age, { x: x + 0.2, y: 1.75, w: 3.5, h: 0.3, fontSize: 10.5, bold: true, color: C.blue });
    s.addText(p.name, { x: x + 0.2, y: 2.05, w: 3.5, h: 0.45, fontSize: 20, bold: true, color: C.slate900 });
    s.addText(p.tag, { x: x + 0.2, y: 2.5, w: 3.5, h: 0.45, fontSize: 10.5, bold: true, color: C.slate600 });
    s.addText(p.topics, { x: x + 0.2, y: 3.1, w: 3.5, h: 1.8, fontSize: 11, color: C.slate900, lineSpacing: 20 });
    s.addShape(pptx.ShapeType.line, { x: x + 0.2, y: 5.15, w: 3.5, h: 0, line: { color: C.slate200, width: 1 } });
    s.addText(p.price, { x: x + 0.2, y: 5.3, w: 3.5, h: 0.45, fontSize: 18, bold: true, color: C.slate900 });
    s.addText(p.term, { x: x + 0.2, y: 5.75, w: 3.5, h: 0.35, fontSize: 11, bold: true, color: C.blue });
  });
}

// ============================================================================
// SLIDE 9: DETAIL KURIKULUM PER JENJANG
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Roadmap Pembelajaran Bertahap", "Detail Kurikulum: Computational Thinking hingga IoT", 9);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.45, w: 4.3, h: 4.9, rectRadius: 0.15, fill: { color: C.blueLight },
  });
  s.addImage({ path: IMG.kurikulum, x: 0.75, y: 1.6, w: 4.0, h: 4.0 });
  s.addText("Project-Based + Bilingual + Gamifikasi", {
    x: 0.75, y: 5.75, w: 4.0, h: 0.45, fontSize: 11, bold: true, color: C.blueDark, align: "center",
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
    const y = 1.45 + i * 1.68;
    s.addShape(pptx.ShapeType.roundRect, { x: 5.15, y, w: 7.55, h: 1.5, rectRadius: 0.12, fill: { color: lv.bg } });
    s.addShape(pptx.ShapeType.rect, { x: 5.15, y, w: 0.14, h: 1.5, fill: { color: lv.bar } });
    s.addText(lv.t, { x: 5.45, y: y + 0.18, w: 7.05, h: 0.35, fontSize: 13, bold: true, color: C.slate900 });
    s.addText(lv.d, { x: 5.45, y: y + 0.6, w: 7.05, h: 0.75, fontSize: 11.5, color: C.slate600 });
  });
}

// ============================================================================
// SLIDE 10: LAPORAN UJI RANCANGAN PRODUK (GFORM 2)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.702090.005.01 — Pengujian Rancangan Produk", "Laporan Hasil Uji Rancangan Produk (Skala Likert 1–5, n = 10)", 10);

  s.addChart(
    pptx.ChartType.bar,
    [
      {
        name: "Persentase Kelayakan (%)",
        labels: ["Kejelasan Kurikulum", "Desain Brosur & Web", "Kesesuaian Harga", "Minat Daftar / Rekom"],
        values: [90, 88, 84, 92],
      },
    ],
    {
      x: 0.6, y: 1.45, w: 7.5, h: 3.9,
      barDir: "col",
      chartColors: [C.blue],
      showValue: true,
      valAxisMaxVal: 100,
      showLegend: false,
      title: "Skor Kelayakan per Aspek (Target >80% = Sangat Baik)",
      showTitle: true,
    }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 8.35, y: 1.45, w: 4.35, h: 2.1, rectRadius: 0.15, fill: { color: C.emerald },
  });
  s.addText("RATA-RATA KESELURUHAN", { x: 8.55, y: 1.65, w: 3.95, h: 0.3, fontSize: 10.5, bold: true, color: C.emeraldLight });
  s.addText("88,5%", { x: 8.55, y: 1.98, w: 3.95, h: 0.75, fontSize: 38, bold: true, color: C.white });
  s.addText("SANGAT BAIK & LAYAK DIPASARKAN", { x: 8.55, y: 2.85, w: 3.95, h: 0.4, fontSize: 12, bold: true, color: C.amberLight });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 8.35, y: 3.75, w: 4.35, h: 2.75, rectRadius: 0.15,
    fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 },
  });
  s.addText("Tindakan Perbaikan (Action Plan)", { x: 8.55, y: 3.95, w: 3.95, h: 0.35, fontSize: 12.5, bold: true, color: C.slate900 });
  s.addText(
    "1. Menambahkan fitur Portal Cek Progress Anak langsung di Landing Page.\n\n" +
    "2. Menyediakan Paket Term 3 Bulan lebih hemat sesuai masukan persepsi harga.\n\n" +
    "3. Menawarkan Free Trial Class Rp 0 untuk menurunkan keraguan awal.",
    { x: 8.55, y: 4.35, w: 3.95, h: 2.0, fontSize: 10.5, color: C.slate600 }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 5.55, w: 7.5, h: 0.95, rectRadius: 0.12, fill: { color: C.blueLight },
  });
  s.addText(
    "Sumber Data: Google Form 2 (Uji Rancangan Produk) & Tab Analisis_Uji_Produk di Google Spreadsheet Terpadu (10 Responden).",
    { x: 0.8, y: 5.75, w: 7.1, h: 0.55, fontSize: 11, bold: true, color: C.blueDark }
  );
}

// ============================================================================
// SLIDE 11: LANDING PAGE & SISTEM BELANJA (VERCEL + SUPABASE)
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Media Bisnis Digital (Vercel + Supabase)", "Landing Page & Sistem Checkout Online", 11);

  // Laptop Mockup
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.45, w: 5.4, h: 4.3, rectRadius: 0.15, fill: { color: C.slate900 },
  });
  s.addText("● ● ●   fin-academy.vercel.app (Live Production)", {
    x: 0.8, y: 1.55, w: 5.0, h: 0.3, fontSize: 9.5, color: "94A3B8",
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.75, y: 1.95, w: 5.1, h: 3.65, rectRadius: 0.1, fill: { color: C.blue },
  });
  s.addText("Belajar Coding & IoT Seru Sejak Dini", {
    x: 0.95, y: 2.05, w: 4.7, h: 0.45, fontSize: 14, bold: true, color: C.white,
  });
  s.addImage({ path: IMG.hero, x: 0.95, y: 2.55, w: 4.7, h: 2.85 });

  const feats = [
    { t: "1. Katalog 3 Jenjang", d: "Little, Junior, & Teen Coder lengkap dengan harga Bulanan & Paket Term 3 Bulan." },
    { t: "2. Checkout & Invoice", d: "Pilih paket & mode (Offline/Online) → tersimpan real-time ke tabel `orders` Supabase." },
    { t: "3. Booking Free Trial", d: "Form pendaftaran Free Trial Rp 0 tersimpan ke `trial_bookings` + konfirmasi WA." },
    { t: "4. Portal Progress Anak", d: "Orang tua cek Level, XP, Badge, proyek bulanan, & catatan mentor via Web." },
  ];
  feats.forEach((f, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 6.25 + col * 3.28;
    const y = 1.45 + row * 2.2;
    s.addShape(pptx.ShapeType.roundRect, { x, y, w: 3.1, h: 2.0, rectRadius: 0.12, fill: { color: C.blueLight } });
    s.addText(f.t, { x: x + 0.18, y: y + 0.2, w: 2.74, h: 0.35, fontSize: 12, bold: true, color: C.blueDark });
    s.addText(f.d, { x: x + 0.18, y: y + 0.65, w: 2.74, h: 1.2, fontSize: 10.5, color: C.slate600 });
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 5.95, w: 12.1, h: 0.75, rectRadius: 0.1, fill: { color: C.slate900 },
  });
  s.addText("Arsitektur: Next.js + Tailwind CSS (Deploy Vercel) terhubung PostgreSQL & RLS Policies (Supabase)", {
    x: 0.85, y: 6.1, w: 11.6, h: 0.4, fontSize: 11.5, bold: true, color: C.amber,
  });
}

// ============================================================================
// SLIDE 12: KONTEN MARKETING MEDIA SOSIAL
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "M.70MKT00.012.1 & M.73ADV00.024.1", "Konten Marketing Media Sosial (@finacademy.id)", 12);

  // Phone Mockup
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.75, y: 1.45, w: 3.3, h: 5.2, rectRadius: 0.25, fill: { color: C.white }, line: { color: C.slate900, width: 3 },
  });
  s.addText("@finacademy.id  •  Business", { x: 0.95, y: 1.65, w: 2.9, h: 0.3, fontSize: 10, bold: true, color: C.slate900 });
  s.addImage({ path: IMG.logo, x: 0.95, y: 2.05, w: 0.75, h: 0.75 });
  s.addText("12 Posts   |   385 Followers", { x: 1.8, y: 2.25, w: 2.1, h: 0.35, fontSize: 9.5, bold: true, color: C.slate900 });
  s.addText("FIN Academy — Coding & IoT Anak TK–SMP\nOffline Taman Krakatau & Online Zoom", {
    x: 0.95, y: 2.95, w: 2.9, h: 0.55, fontSize: 8.5, color: C.slate600,
  });
  s.addImage({ path: IMG.hero, x: 0.95, y: 3.65, w: 1.4, h: 1.2 });
  s.addImage({ path: IMG.showcase, x: 2.45, y: 3.65, w: 1.4, h: 1.2 });
  s.addImage({ path: IMG.kurikulum, x: 0.95, y: 4.95, w: 2.9, h: 1.45 });

  const pillars = [
    { t: "Pilar 1: Edukasi", h: "Kenapa Anak TK–SMP Perlu Belajar Coding?", d: "Membahas manfaat Computational Thinking & mengubah anak dari penikmat gadget menjadi kreator.", col: C.blue },
    { t: "Pilar 2: Showcase / BTS", h: "1 Bulan = 1 Karya Nyata Siswa", d: "Menampilkan hasil game Scratch, web HTML, proyek sensor IoT siswa, dan suasana kelas.", col: C.blueDark },
    { t: "Pilar 3: Promosi / Soft Selling", h: "3 Jenjang Program + Free Trial Rp 0", d: "Mengajak orang tua mencoba 1x sesi Trial Class gratis sebelum memilih paket Bulanan/Term.", col: C.amber },
  ];
  pillars.forEach((p, i) => {
    const y = 1.45 + i * 1.75;
    s.addShape(pptx.ShapeType.roundRect, { x: 4.4, y, w: 8.3, h: 1.55, rectRadius: 0.12, fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 } });
    s.addShape(pptx.ShapeType.roundRect, { x: 4.6, y: y + 0.2, w: 2.2, h: 0.35, rectRadius: 0.08, fill: { color: p.col } });
    s.addText(p.t, { x: 4.6, y: y + 0.22, w: 2.2, h: 0.3, fontSize: 9.5, bold: true, color: p.col === C.amber ? C.slate900 : C.white, align: "center" });
    s.addText(p.h, { x: 7.0, y: y + 0.18, w: 5.5, h: 0.35, fontSize: 13, bold: true, color: C.slate900 });
    s.addText(p.d, { x: 4.6, y: y + 0.68, w: 7.8, h: 0.7, fontSize: 11, color: C.slate600 });
  });
}

// ============================================================================
// SLIDE 13: GOOGLE PROFIL BISNIS
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Optimasi Pencarian Lokal", "Google Profil Bisnis (Google Maps)", 13);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.5, w: 5.8, h: 4.8, rectRadius: 0.15, fill: { color: C.white }, line: { color: C.slate200, width: 1.5 },
  });
  s.addShape(pptx.ShapeType.rect, { x: 0.6, y: 1.5, w: 5.8, h: 0.55, fill: { color: C.slate50 } });
  s.addText('Google Search: "kursus coding anak taman krakatau serang"', {
    x: 0.8, y: 1.62, w: 5.4, h: 0.3, fontSize: 10.5, color: C.slate600,
  });
  s.addImage({ path: IMG.logo, x: 0.85, y: 2.3, w: 0.9, h: 0.9 });
  s.addText("FIN Academy — Kursus Coding & IoT Anak", { x: 1.9, y: 2.3, w: 4.3, h: 0.4, fontSize: 14, bold: true, color: C.slate900 });
  s.addText("★★★★★ 5.0 • Lembaga Pendidikan Komputer", { x: 1.9, y: 2.7, w: 4.3, h: 0.3, fontSize: 11, bold: true, color: C.amber });
  s.addText(
    "Alamat: Perumahan Taman Krakatau, Kec. Waringinkurung, Kab. Serang, Banten\n\n" +
    "Jam Operasional: Selasa – Minggu (09.00 – 17.30 WIB)\n\n" +
    "Layanan: Kelas Offline Tatap Muka & Online Live Zoom",
    { x: 0.85, y: 3.45, w: 5.3, h: 2.4, fontSize: 11.5, color: C.slate900 }
  );

  s.addText("Manfaat Google Profil Bisnis untuk FIN Academy", { x: 6.75, y: 1.55, w: 5.9, h: 0.4, fontSize: 15, bold: true, color: C.slate900 });
  const gmb = [
    "• Muncul di halaman pertama Google Search & Maps untuk kata kunci lokal Serang & Cilegon.",
    "• Memudahkan orang tua menavigasi rute langsung ke lokasi kelas offline Taman Krakatau.",
    "• Membangun kepercayaan lewat foto kegiatan kelas, katalog program, & ulasan orang tua.",
  ];
  gmb.forEach((txt, i) => {
    s.addShape(pptx.ShapeType.roundRect, { x: 6.75, y: 2.2 + i * 1.3, w: 5.9, h: 1.05, rectRadius: 0.12, fill: { color: C.blueLight } });
    s.addText(txt, { x: 6.95, y: 2.35 + i * 1.3, w: 5.5, h: 0.75, fontSize: 11.5, color: C.slate900 });
  });
}

// ============================================================================
// SLIDE 14: ANALISIS MEDIA SOSIAL
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Evaluasi Performa Digital", "Analisis Media Sosial (30 Hari Terakhir)", 14);

  const kpis = [
    { lbl: "Jangkauan (Reach)", val: "1.450", sub: "+42% MoM" },
    { lbl: "Tayangan (Views)", val: "2.380", sub: "Reels 64%" },
    { lbl: "Interaksi (ER)", val: "5,4%", sub: "Save & Share" },
    { lbl: "Klik Link Bio", val: "86", sub: "Ke Landing Page" },
  ];
  kpis.forEach((k, i) => {
    const x = 0.6 + i * 3.1;
    s.addShape(pptx.ShapeType.roundRect, { x, y: 1.45, w: 2.85, h: 1.55, rectRadius: 0.12, fill: { color: C.slate50 }, line: { color: C.slate200, width: 1 } });
    s.addText(k.lbl, { x: x + 0.18, y: 1.6, w: 2.5, h: 0.3, fontSize: 10.5, bold: true, color: C.slate600 });
    s.addText(k.val, { x: x + 0.18, y: 1.95, w: 2.5, h: 0.5, fontSize: 24, bold: true, color: C.blue });
    s.addText(k.sub, { x: x + 0.18, y: 2.5, w: 2.5, h: 0.3, fontSize: 10.5, bold: true, color: C.emerald });
  });

  s.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 3.3, w: 5.9, h: 3.2, rectRadius: 0.15, fill: { color: C.blueLight } });
  s.addText("INSIGHT UTAMA AUDIENS", { x: 0.85, y: 3.55, w: 5.4, h: 0.35, fontSize: 13, bold: true, color: C.blueDark });
  s.addText(
    "• 78% audiens berdomisili di Serang & Cilegon, usia dominan 25–44 tahun (segmen orang tua).\n\n" +
    "• Konten video pendek (Reels) Showcase Karya Anak menghasilkan interaksi & kunjungan profil tertinggi dibanding poster statis.",
    { x: 0.85, y: 4.0, w: 5.4, h: 2.2, fontSize: 11.5, color: C.slate900 }
  );

  s.addShape(pptx.ShapeType.roundRect, { x: 6.8, y: 3.3, w: 5.9, h: 3.2, rectRadius: 0.15, fill: { color: C.amberLight } });
  s.addText("REKOMENDASI OPTIMALISASI", { x: 7.05, y: 3.55, w: 5.4, h: 0.35, fontSize: 13, bold: true, color: "B45309" });
  s.addText(
    "• Tingkatkan frekuensi Reels proyek siswa menjadi 2x seminggu.\n\n" +
    "• Arahkan CTA langsung ke Landing Page `/#trial` untuk memaksimalkan konversi pendaftar Free Trial Class.",
    { x: 7.05, y: 4.0, w: 5.4, h: 2.2, fontSize: 11.5, color: C.slate900 }
  );
}

// ============================================================================
// SLIDE 15: ALUR PROSES BISNIS, KUALITAS & LINGKUNGAN
// ============================================================================
{
  const s = pptx.addSlide();
  addHeader(s, "Rancangan Proses, Kualitas & Lingkungan", "Alur Proses Bisnis, SOP Kualitas & Ramah Lingkungan", 15);

  const steps = [
    "01\nPromosi &\nMeta Ads",
    "02\nFree Trial /\nCheckout Web",
    "03\nPlacement\nJenjang",
    "04\nBelajar Hybrid\n(4x / Bln)",
    "05\nQC Proyek &\nDemo Karya",
    "06\nLaporan Web\n& Sertifikat",
  ];
  steps.forEach((st, i) => {
    const x = 0.6 + i * 2.05;
    s.addShape(pptx.ShapeType.roundRect, { x, y: 1.5, w: 1.85, h: 1.4, rectRadius: 0.12, fill: { color: C.blue } });
    s.addText(st, { x, y: 1.62, w: 1.85, h: 1.15, fontSize: 11, bold: true, color: C.white, align: "center" });
  });

  s.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 3.25, w: 5.9, h: 3.25, rectRadius: 0.15, fill: { color: C.blueLight } });
  s.addText("Standar Kualitas (Quality Control)", { x: 0.85, y: 3.45, w: 5.4, h: 0.35, fontSize: 14, bold: true, color: C.blueDark });
  s.addText(
    "• Rasio kelas kecil maksimal 6 siswa per mentor agar bimbingan optimal.\n\n" +
    "• Kurikulum berjenjang & evaluasi proyek nyata setiap akhir bulan.\n\n" +
    "• Transparansi laporan perkembangan siswa melalui Web Portal.",
    { x: 0.85, y: 3.95, w: 5.4, h: 2.3, fontSize: 11.5, color: C.slate900 }
  );

  s.addShape(pptx.ShapeType.roundRect, { x: 6.8, y: 3.25, w: 5.9, h: 3.25, rectRadius: 0.15, fill: { color: C.emeraldLight } });
  s.addText("Komitmen Lingkungan (Green EdTech)", { x: 7.05, y: 3.45, w: 5.4, h: 0.35, fontSize: 14, bold: true, color: C.emerald });
  s.addText(
    "• 100% Modul Digital (Paperless / tanpa cetak modul kertas).\n\n" +
    "• Komponen & sensor IoT bersifat modular dan reusable (pakai ulang).\n\n" +
    "• Opsi kelas Online Zoom membantu mengurangi emisi transportasi harian.",
    { x: 7.05, y: 3.95, w: 5.4, h: 2.3, fontSize: 11.5, color: C.slate900 }
  );
}

// ============================================================================
// SLIDE 16: META ADS & PENUTUP
// ============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.blueDark };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.12, fill: { color: C.amber } });

  s.addText("STRATEGI KAMPANYE, KONTEN IKLAN & SALURAN META ADS", {
    x: 0.6, y: 0.35, w: 10.0, h: 0.3, fontSize: 10, bold: true, color: C.amber,
  });
  s.addText("Rancangan Meta Ads & Terima Kasih", {
    x: 0.6, y: 0.65, w: 10.0, h: 0.55, fontSize: 26, bold: true, color: C.white,
  });

  // Meta Ads Table Mockup
  const adRows = [
    [
      { text: "Kampanye / Ad", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "Status", options: { bold: true, fill: C.slate900, color: C.white } },
      { text: "Budget Harian", options: { bold: true, fill: C.slate900, color: C.white } },
    ],
    [
      { text: "FIN Academy - Free Trial Coding", options: { bold: true, fill: C.white, color: C.blue } },
      { text: "● In draft", options: { bold: true, fill: C.white, color: C.emerald } },
      { text: "Rp30.000 / hari", options: { fill: C.white, color: C.slate900 } },
    ],
  ];
  s.addTable(adRows, { x: 0.6, y: 1.5, w: 7.3, h: 1.15, fontSize: 11.5, border: { pt: 1, color: C.slate200 } });

  s.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 2.9, w: 7.3, h: 3.1, rectRadius: 0.15, fill: { color: "2E2A6E" } });
  s.addText("Strategi Kampanye Meta Ads FIN Academy", { x: 0.85, y: 3.1, w: 6.8, h: 0.35, fontSize: 13.5, bold: true, color: C.amber });
  s.addText(
    "• Objective: Traffic / Leads menuju Landing Page Vercel (/#trial & /#program)\n\n" +
    "• Audiens: Orang Tua usia 27–45 thn, radius 15 km dari Taman Krakatau, Serang (+ Cilegon)\n\n" +
    "• Saluran: Instagram Feed/Reels & Facebook Feed\n\n" +
    "• Penawaran Iklan: Gratis 1x Trial Class Coding & IoT Anak (Rp 0)",
    { x: 0.85, y: 3.55, w: 6.8, h: 2.25, fontSize: 11.5, color: C.white }
  );

  // Closing Thank You Card
  s.addShape(pptx.ShapeType.roundRect, { x: 8.2, y: 1.5, w: 4.5, h: 4.5, rectRadius: 0.2, fill: { color: C.white } });
  s.addImage({ path: IMG.logo, x: 9.7, y: 1.8, w: 1.5, h: 1.5 });
  s.addText("TERIMA KASIH", { x: 8.4, y: 3.5, w: 4.1, h: 0.45, fontSize: 22, bold: true, color: C.blue, align: "center" });
  s.addText("FIN Academy", { x: 8.4, y: 3.95, w: 4.1, h: 0.4, fontSize: 16, bold: true, color: C.slate900, align: "center" });
  s.addText(
    "Fun & Innovative Coding\n“Belajar Coding Seru Sejak Dini”\n\nTaman Krakatau, Kab. Serang, Banten\nIG: @finacademy.id",
    { x: 8.4, y: 4.45, w: 4.1, h: 1.3, fontSize: 11, color: C.slate600, align: "center" }
  );

  s.addText("Portofolio Uji Kompetensi Spesialis Pemasaran Digital", { x: 0.6, y: 6.85, w: 9.0, h: 0.35, fontSize: 10, color: "93C5FD" });
  s.addText("Slide 16 / 16", { x: 11.2, y: 6.85, w: 1.533, h: 0.35, align: "right", fontSize: 10, bold: true, color: C.amber });
}

await pptx.writeFile({ fileName: "FIN_Academy_Portofolio_Uji_Kompetensi.pptx" });
console.log("PPTX generated successfully: FIN_Academy_Portofolio_Uji_Kompetensi.pptx");
