"use client";

import { MessageCircle, Printer, Receipt, X } from "lucide-react";
import { BRAND, formatRupiah, OrderHistoryItem } from "@/lib/data";

export function buildInvoiceWhatsappUrl(order: OrderHistoryItem): string {
  const pkgLabel =
    order.packageType === "term"
      ? "Paket Term 3 Bulan (12x Sesi)"
      : "Paket Bulanan (4x Sesi)";
  const modeLabel =
    order.learningMode === "offline"
      ? "Offline - Taman Krakatau"
      : "Online - Live Zoom";
  const dateStr = new Date(order.createdAt).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const text =
    `*INVOICE RESMI FIN ACADEMY*\n` +
    `--------------------------------\n` +
    `No. Invoice : *${order.invoiceCode}*\n` +
    `Tanggal     : ${dateStr}\n` +
    `Status      : ${order.status}\n` +
    `--------------------------------\n` +
    `Nama Ortu   : ${order.parentName}\n` +
    `Nama Anak   : ${order.studentName} (${order.studentGrade})\n` +
    `Program     : ${order.programName}\n` +
    `Paket       : ${pkgLabel}\n` +
    `Mode/Jadwal : ${modeLabel} | ${order.schedulePref}\n` +
    `--------------------------------\n` +
    `*TOTAL TAGIHAN: ${formatRupiah(order.totalAmount)}*\n` +
    `--------------------------------\n` +
    `Transfer ke: ${BRAND.bankInfo}\n\n` +
    `Halo Admin FIN Academy, saya ingin konfirmasi pembayaran invoice di atas. Terima kasih!`;

  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
}

interface InvoiceModalProps {
  order: OrderHistoryItem | null;
  persistedInfo?: string;
  onClose: () => void;
}

export function InvoiceModal({
  order,
  persistedInfo,
  onClose,
}: InvoiceModalProps) {
  if (!order) return null;

  const dateStr = new Date(order.createdAt).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        {/* Top Bar */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-extrabold text-slate-900">
              Invoice Resmi Pembayaran
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-blue-700"
            >
              <Printer className="h-4 w-4" />
              Cetak / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Content */}
        <div className="space-y-5 p-6 sm:p-8">
          {persistedInfo && (
            <div className="no-print rounded-xl bg-blue-50 px-4 py-2.5 text-center text-xs font-semibold text-blue-700">
              {persistedInfo}
            </div>
          )}

          {/* Kop Invoice */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-fin-asli.jpg"
                alt="Logo FIN Academy"
                className="h-12 w-12 rounded-xl border border-slate-200 object-contain p-0.5"
              />
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {BRAND.name}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {BRAND.shortLocation} • WA {BRAND.whatsappDisplay}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
                INVOICE
              </div>
              <div className="font-mono text-base font-extrabold text-slate-900">
                {order.invoiceCode}
              </div>
              <div className="text-[11px] text-slate-500">
                Tanggal: {dateStr}
              </div>
            </div>
          </div>

          {/* Info Pelanggan */}
          <div className="grid gap-4 rounded-2xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
            <div>
              <div className="font-bold uppercase text-slate-400">
                Ditagihkan Kepada:
              </div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">
                {order.parentName}
              </div>
              <div className="text-slate-600">WA: {order.whatsapp}</div>
            </div>
            <div>
              <div className="font-bold uppercase text-slate-400">
                Data Siswa &amp; Status:
              </div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">
                {order.studentName} ({order.studentGrade})
              </div>
              <span className="mt-1 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                {order.status}
              </span>
            </div>
          </div>

          {/* Tabel Item */}
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-3">Deskripsi Layanan</th>
                  <th className="p-3">Mode &amp; Jadwal</th>
                  <th className="p-3 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr>
                  <td className="p-3.5">
                    <div className="font-extrabold text-slate-900">
                      Program {order.programName}
                    </div>
                    <div className="text-slate-500">
                      {order.packageType === "term"
                        ? "Paket Term 3 Bulan (12x Pertemuan @90 mnt)"
                        : "Paket Bulanan (4x Pertemuan @90 mnt)"}
                    </div>
                  </td>
                  <td className="p-3.5 text-slate-600">
                    <div>
                      {order.learningMode === "offline"
                        ? "Offline (Taman Krakatau)"
                        : "Online (Zoom)"}
                    </div>
                    <div className="text-[11px]">{order.schedulePref}</div>
                  </td>
                  <td className="p-3.5 text-right font-extrabold text-slate-900">
                    {formatRupiah(order.totalAmount)}
                  </td>
                </tr>
              </tbody>
              <tfoot className="border-t border-slate-200 bg-blue-50/70">
                <tr>
                  <td colSpan={2} className="p-3.5 text-right font-extrabold">
                    TOTAL PEMBAYARAN
                  </td>
                  <td className="p-3.5 text-right text-base font-extrabold text-blue-700">
                    {formatRupiah(order.totalAmount)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Info Pembayaran */}
          <div className="rounded-2xl border border-dashed border-blue-300 bg-blue-50/40 p-4 text-xs">
            <div className="font-extrabold text-blue-900">
              Instruksi Pembayaran:
            </div>
            <p className="mt-1 text-slate-700">
              Silakan transfer ke <strong>{BRAND.bankInfo}</strong> dengan
              berita acara <strong>{order.invoiceCode}</strong>, lalu kirimkan
              bukti transfer via WhatsApp Admin di bawah ini.
            </p>
          </div>

          <div className="no-print flex flex-col gap-3 sm:flex-row">
            <a
              href={buildInvoiceWhatsappUrl(order)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"
            >
              <MessageCircle className="h-5 w-5" />
              Kirim Format Invoice ke WhatsApp
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
