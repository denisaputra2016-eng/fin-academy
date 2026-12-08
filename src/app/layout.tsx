import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FIN Academy — Fun & Innovative Coding | Kursus Coding & IoT Anak TK–SMP",
  description:
    "Belajar Coding Seru Sejak Dini! Kursus Computational Thinking, Scratch, HTML, Python, C++, Java, dan IoT untuk anak TK–SMP di Taman Krakatau, Kab. Serang (Offline & Online).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
