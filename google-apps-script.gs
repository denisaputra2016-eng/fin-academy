/**
 * ============================================================================
 * FIN ACADEMY — GOOGLE APPS SCRIPT GENERATOR
 * Otomatis membuat:
 * 1. 1 Google Spreadsheet Terpadu (untuk menampung Form 1, Form 2, & Analisis)
 * 2. Form 1: Survei Pasar & Penentuan Rancangan Produk (M.702090.001.01 & M.70MKT00.010.2)
 * 3. Form 2: Survei Uji Rancangan Produk Skala Likert 1-5 (M.702090.005.01)
 * 4. Tab "Analisis_Otomatis" dengan rumus persentase kelayakan (>80% = Sangat Baik)
 *
 * CARA PAKAI:
 * 1. Buka https://script.google.com -> New Project
 * 2. Hapus kode default, tempel seluruh isi file ini, lalu Save.
 * 3. Pilih fungsi `setupFINAcademyFormsAndSheet` -> klik Run -> Izinkan akses.
 * 4. Lihat Execution Log di bawah untuk mendapatkan Link Spreadsheet, Form 1, & Form 2!
 * ============================================================================
 */

function setupFINAcademyFormsAndSheet() {
  // 1. Buat 1 Google Spreadsheet Utama
  var ss = SpreadsheetApp.create("FIN Academy - Riset Pasar & Uji Rancangan Produk");
  var ssId = ss.getId();

  // 2. Buat Form 1: Survei Pasar & Penentuan Produk
  var form1 = FormApp.create("Survei Pasar & Penentuan Program Kursus Coding Anak - FIN Academy");
  form1.setDescription(
    "Halo Ayah/Bunda! Kami dari FIN Academy (Kursus Coding, Computational Thinking & IoT untuk anak TK–SMP di Taman Krakatau, Kab. Serang & Online). Mohon kesediaannya mengisi survei singkat ini untuk merancang program belajar yang paling sesuai untuk putra-putri Anda."
  );
  form1.setDestination(FormApp.DestinationType.SPREADSHEET, ssId);

  form1.addTextItem().setTitle("1. Nama Lengkap Orang Tua / Wali").setRequired(true);

  form1.addMultipleChoiceItem()
    .setTitle("2. Domisili Saat Ini")
    .setChoiceValues([
      "Taman Krakatau / Waringinkurung, Kab. Serang",
      "Kota Serang / Kab. Serang Lainnya",
      "Cilegon",
      "Luar Serang / Cilegon (Tertarik Kelas Online)"
    ])
    .setRequired(true);

  form1.addMultipleChoiceItem()
    .setTitle("3. Jenjang Pendidikan Anak Saat Ini")
    .setChoiceValues([
      "TK – SD Kelas 1 (Usia 5–7 tahun)",
      "SD Kelas 2 – 6 (Usia 8–11 tahun)",
      "SMP Kelas 7 – 9 (Usia 12–15 tahun)"
    ])
    .setRequired(true);

  form1.addMultipleChoiceItem()
    .setTitle("4. Apa kendala terbesar anak terkait penggunaan gadget/IT saat ini?")
    .setChoiceValues([
      "Anak terlalu pasif main game/nonton tanpa belajar hal produktif",
      "Belum ada tempat kursus coding tatap muka yang dekat di Taman Krakatau/Serang",
      "Anak tertarik teknologi tapi bingung mulai dari mana",
      "Biaya kursus coding nasional dirasa masih terlalu mahal"
    ])
    .setRequired(true);

  form1.addCheckboxItem()
    .setTitle("5. Materi teknologi apa yang paling ingin Anda ajarkan ke anak? (Boleh pilih >1)")
    .setChoiceValues([
      "Computational Thinking & Logika Dasar (TK–SD 1)",
      "Membuat Game & Animasi (Scratch)",
      "Pembuatan Website (HTML & CSS)",
      "Bahasa Pemrograman Teks (Python, C++, Java)",
      "Robotika & IoT (Internet of Things / Sensor)"
    ])
    .setRequired(true);

  form1.addMultipleChoiceItem()
    .setTitle("6. Mode belajar mana yang paling Anda minati?")
    .setChoiceValues([
      "Offline Tatap Muka di Taman Krakatau, Kab. Serang",
      "Online Interaktif via Zoom",
      "Hybrid (Fleksibel Offline & Online)"
    ])
    .setRequired(true);

  form1.addMultipleChoiceItem()
    .setTitle("7. Jam belajar ideal untuk anak (durasi 90 menit/sesi)?")
    .setChoiceValues([
      "Akhir Pekan Pagi (Sabtu/Minggu 09.30 WIB)",
      "Akhir Pekan Siang (Sabtu/Minggu 13.30 WIB)",
      "Hari Kerja Sepulang Sekolah (16.00 WIB)"
    ])
    .setRequired(true);

  form1.addMultipleChoiceItem()
    .setTitle("8. Berapa kisaran biaya kursus per bulan (4x pertemuan) yang menurut Anda paling ideal?")
    .setChoiceValues([
      "Rp250.000 – Rp350.000 / bulan (atau lebih hemat Paket Term 3 Bulan)",
      "Di bawah Rp250.000 / bulan",
      "Rp350.000 – Rp500.000 / bulan",
      "Di atas Rp500.000 / bulan"
    ])
    .setRequired(true);

  form1.addMultipleChoiceItem()
    .setTitle("9. Fitur tambahan apa yang paling membuat Anda yakin mendaftarkan anak?")
    .setChoiceValues([
      "Setiap bulan anak menghasilkan 1 karya nyata + laporan progress di website",
      "Kelas kecil (maks 6 anak) & pendekatan bilingual/gamifikasi",
      "Gratis sesi Free Trial Class sebelum mendaftar",
      "Alat IoT & laptop praktik disediakan di kelas"
    ])
    .setRequired(true);

  form1.addCheckboxItem()
    .setTitle("10. Media sosial apa yang paling sering Anda gunakan untuk mencari info kursus anak?")
    .setChoiceValues(["Instagram", "WhatsApp", "Facebook", "TikTok", "Google Search / Maps"])
    .setRequired(true);

  form1.addParagraphTextItem().setTitle("11. Harapan atau saran tambahan untuk FIN Academy (Opsional)");

  // 3. Buat Form 2: Uji Rancangan Produk (Skala Likert 1-5)
  var form2 = FormApp.create("Uji Rancangan Produk Kursus Coding Anak - FIN Academy");
  form2.setDescription(
    "Terima kasih telah meninjau rancangan program & landing page FIN Academy (Little Coder TK–SD 1, Junior Coder SD 2–6, Teen Developer SMP). Mohon berikan penilaian Anda menggunakan skala 1 (Sangat Tidak Setuju) sampai 5 (Sangat Setuju)."
  );
  form2.setDestination(FormApp.DestinationType.SPREADSHEET, ssId);

  form2.addTextItem().setTitle("Nama Responden (Orang Tua / Calon Pelanggan)").setRequired(true);

  form2.addScaleItem()
    .setTitle("1. [Kejelasan Kurikulum] Pembagian 3 jenjang (Little Coder, Junior Coder, Teen Developer) dan materi (CT, Scratch, HTML, Python, C++, Java, IoT) mudah dipahami & sesuai usia anak.")
    .setBounds(1, 5)
    .setLabels("Sangat Tidak Setuju", "Sangat Setuju")
    .setRequired(true);

  form2.addScaleItem()
    .setTitle("2. [Desain & Informasi] Tampilan Landing Page, informasi jadwal, dan fitur Cek Progress Anak terlihat menarik, jelas, dan profesional.")
    .setBounds(1, 5)
    .setLabels("Sangat Tidak Setuju", "Sangat Setuju")
    .setRequired(true);

  form2.addScaleItem()
    .setTitle("3. [Persepsi Harga] Harga paket Rp250.000–Rp350.000/bulan (atau Paket Term 3 Bulan) terasa wajar dan sepadan dengan fasilitas (1 Bulan = 1 Karya).")
    .setBounds(1, 5)
    .setLabels("Sangat Tidak Setuju", "Sangat Setuju")
    .setRequired(true);

  form2.addScaleItem()
    .setTitle("4. [Minat Daftar] Saya tertarik mencoba Free Trial Class / mendaftarkan anak saya atau merekomendasikan FIN Academy ke orang tua lain.")
    .setBounds(1, 5)
    .setLabels("Sangat Tidak Setuju", "Sangat Setuju")
    .setRequired(true);

  form2.addMultipleChoiceItem()
    .setTitle("5. [Uji Konsep A/B] Paket mana yang paling menarik menurut Anda?")
    .setChoiceValues([
      "Paket Term 3 Bulan (12x pertemuan, lebih hemat + laporan web)",
      "Paket Bulanan (4x pertemuan, bayar per bulan)",
      "Coba Free Trial Rp 0 terlebih dahulu"
    ])
    .setRequired(true);

  form2.addParagraphTextItem().setTitle("6. Saran perbaikan untuk program atau tampilan website FIN Academy");

  // 4. Buat Tab Analisis Otomatis di Spreadsheet yang sama
  Utilities.sleep(1500);
  var analisisSheet = ss.insertSheet("Analisis_Uji_Produk");
  analisisSheet.getRange("A1:E1").setValues([
    ["Aspek Penilaian (Form 2)", "Rata-Rata Skor (1-5)", "Persentase Kelayakan", "Kategori", "Keterangan Standar"]
  ]);
  analisisSheet.getRange("A2:E5").setValues([
    ["1. Kejelasan Kurikulum", "=IFERROR(AVERAGE('Form Responses 2'!C2:C50), 0)", "=B2/5", "=IF(C2>=0.8,\"Sangat Baik\",IF(C2>=0.61,\"Baik\",\"Perlu Evaluasi\"))", ">80% = Sangat Baik"],
    ["2. Desain & Informasi Web", "=IFERROR(AVERAGE('Form Responses 2'!D2:D50), 0)", "=B3/5", "=IF(C3>=0.8,\"Sangat Baik\",IF(C3>=0.61,\"Baik\",\"Perlu Evaluasi\"))", "61-80% = Baik"],
    ["3. Persepsi Harga", "=IFERROR(AVERAGE('Form Responses 2'!E2:E50), 0)", "=B4/5", "=IF(C4>=0.8,\"Sangat Baik\",IF(C4>=0.61,\"Baik\",\"Perlu Evaluasi\"))", "41-60% = Cukup"],
    ["4. Minat Daftar / Rekomendasi", "=IFERROR(AVERAGE('Form Responses 2'!F2:F50), 0)", "=B5/5", "=IF(C5>=0.8,\"Sangat Baik\",IF(C5>=0.61,\"Baik\",\"Perlu Evaluasi\"))", "<=40% = Perbaikan"]
  ]);
  analisisSheet.getRange("A6:D6").setValues([
    ["TOTAL RATA-RATA KESELURUHAN", "=AVERAGE(B2:B5)", "=AVERAGE(C2:C5)", "=IF(C6>=0.8,\"SANGAT BAIK & LAYAK DIPASARKAN\",\"PERLU PENYEMPURNAAN\")"]
  ]);
  analisisSheet.getRange("C2:C6").setNumberFormat("0.0%");
  analisisSheet.getRange("B2:B6").setNumberFormat("0.00");

  Logger.log("=== BERHASIL DIBUAT ===");
  Logger.log("1. Link Google Spreadsheet Terpadu: " + ss.getUrl());
  Logger.log("2. Link Form 1 (Survei Pasar - Bagikan ke Responden): " + form1.getPublishedUrl());
  Logger.log("3. Link Form 2 (Uji Produk - Bagikan ke Responden): " + form2.getPublishedUrl());
  Logger.log("4. ID Form 1: " + form1.getId());
  Logger.log("5. ID Form 2: " + form2.getId());
}

/**
 * OPSIONAL (HANYA UNTUK TESTING/SIMULASI INTERNAL SEBELUM DISEBAR KE RESPONDEN ASLI):
 * Ganti FORM1_ID dan FORM2_ID di bawah dengan ID dari Log di atas, lalu jalankan
 * fungsi ini untuk menguji apakah data masuk ke Spreadsheet & rumus Analisis berjalan.
 */
function testSimulate10Responses(form1Id, form2Id) {
  if (!form1Id || !form2Id) {
    throw new Error("Masukkan form1Id dan form2Id terlebih dahulu.");
  }
  var f1 = FormApp.openById(form1Id);
  var f2 = FormApp.openById(form2Id);
  var names = [
    "Ibu Rina (Taman Krakatau)", "Bapak Hendra (Serang)", "Ibu Sari (Cilegon)",
    "Ibu Dewi (Taman Krakatau)", "Bapak Andi (Waringinkurung)", "Ibu Maya (Serang)",
    "Bapak Budi (Taman Krakatau)", "Ibu Nia (Cilegon)", "Ibu Lilis (Serang)", "Bapak Reza (Online)"
  ];

  // Simulasi pengisian ke Form 2 (Uji Produk) dengan skor moderate-positif (4 & 5)
  var f2Items = f2.getItems();
  var scores = [
    [5, 4, 4, 5], [4, 5, 4, 5], [5, 5, 5, 5], [4, 4, 4, 4], [5, 4, 4, 5],
    [4, 5, 4, 4], [5, 4, 5, 5], [4, 4, 4, 5], [5, 5, 4, 5], [4, 4, 4, 4]
  ];

  for (var i = 0; i < 10; i++) {
    var resp2 = f2.createResponse();
    resp2.withItemResponse(f2Items[0].asTextItem().createResponse(names[i]));
    resp2.withItemResponse(f2Items[1].asScaleItem().createResponse(scores[i][0]));
    resp2.withItemResponse(f2Items[2].asScaleItem().createResponse(scores[i][1]));
    resp2.withItemResponse(f2Items[3].asScaleItem().createResponse(scores[i][2]));
    resp2.withItemResponse(f2Items[4].asScaleItem().createResponse(scores[i][3]));
    resp2.withItemResponse(
      f2Items[5].asMultipleChoiceItem().createResponse(
        i < 6
          ? "Paket Term 3 Bulan (12x pertemuan, lebih hemat + laporan web)"
          : "Coba Free Trial Rp 0 terlebih dahulu"
      )
    );
    resp2.withItemResponse(
      f2Items[6].asParagraphTextItem().createResponse(
        i % 2 === 0 ? "Program sudah jelas, mohon info jadwal weekend." : "Bagus ada laporan perkembangan di web."
      )
    );
    resp2.submit();
  }
  Logger.log("10 simulasi uji coba Form 2 berhasil dikirim ke Spreadsheet.");
}
