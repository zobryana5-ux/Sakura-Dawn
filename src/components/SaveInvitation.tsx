import { useState } from "react";
import jsPDF from "jspdf";
import QRCode from "qrcode";

const WEDDING = {
  names: "Aiko & Hiroshi",
  date: "Saturday, April 12, 2026",
  time: "Five o'clock in the evening",
  venue: "The Garden at Shinrin Pavilion",
  city: "Kyoto, Japan",
  verse: "\"And He placed between you love and mercy.\" — Surah Ar-Rum 30:21",
  url: typeof window !== "undefined" ? window.location.href : "",
};

export function SaveInvitation() {
  const [busy, setBusy] = useState(false);

  async function generate() {
    setBusy(true);
    try {
      // A5 portrait: 148 x 210 mm
      const pdf = new jsPDF({ unit: "mm", format: "a5", orientation: "portrait" });
      const W = 148, H = 210;

      // Background
      pdf.setFillColor(250, 240, 240);
      pdf.rect(0, 0, W, H, "F");

      // Corner ink-blossom decorations (simple SVG-like brush dots)
      const drawCorner = (x: number, y: number, mirror = false) => {
        pdf.setDrawColor(26, 20, 16);
        pdf.setLineWidth(0.4);
        const sx = mirror ? -1 : 1;
        // branch
        pdf.lines([[10 * sx, 6], [12 * sx, 4], [14 * sx, 2]], x, y, [1, 1], "S");
        // small blossoms
        pdf.setFillColor(232, 160, 168);
        for (const [dx, dy] of [[6, 3], [14, 5], [22, 6], [30, 7]]) {
          pdf.circle(x + dx * sx, y + dy, 1.6, "F");
          pdf.setFillColor(248, 220, 224);
          pdf.circle(x + dx * sx + 0.6 * sx, y + dy - 0.6, 0.7, "F");
          pdf.setFillColor(232, 160, 168);
        }
      };
      drawCorner(8, 10);
      drawCorner(W - 8, 10, true);
      drawCorner(8, H - 30);
      drawCorner(W - 8, H - 30, true);

      // Soft gold enso watermark (ring)
      pdf.setDrawColor(200, 151, 58);
      pdf.setLineWidth(0.8);
      // jsPDF has no native opacity for shapes — emulate by drawing in lighter color
      pdf.setDrawColor(232, 205, 150);
      pdf.circle(W / 2, H / 2, 28, "S");

      // Names
      pdf.setTextColor(46, 41, 38);
      pdf.setFont("times", "italic");
      pdf.setFontSize(28);
      pdf.text(WEDDING.names, W / 2, 50, { align: "center" });

      // Divider
      pdf.setDrawColor(26, 20, 16);
      pdf.setLineWidth(0.3);
      pdf.line(W / 2 - 18, 56, W / 2 + 18, 56);

      // Subhead
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(7);
      pdf.setTextColor(80, 70, 65);
      pdf.text("INVITE  YOU  TO  THEIR  WEDDING  CELEBRATION", W / 2, 64, { align: "center" });

      // Details
      pdf.setFont("times", "normal");
      pdf.setFontSize(12);
      pdf.setTextColor(46, 41, 38);
      pdf.text(WEDDING.date, W / 2, 80, { align: "center" });
      pdf.setFontSize(10);
      pdf.text(WEDDING.time, W / 2, 88, { align: "center" });
      pdf.setFontSize(13);
      pdf.text(WEDDING.venue, W / 2, 100, { align: "center" });
      pdf.setFontSize(10);
      pdf.text(WEDDING.city, W / 2, 107, { align: "center" });

      pdf.line(W / 2 - 24, 116, W / 2 + 24, 116);

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(7);
      pdf.text("CEREMONY  ·  DINNER  ·  CELEBRATION", W / 2, 122, { align: "center" });

      // Verse
      pdf.setFont("times", "italic");
      pdf.setFontSize(9);
      pdf.setTextColor(168, 130, 50);
      const verseLines = pdf.splitTextToSize(WEDDING.verse, 100);
      pdf.text(verseLines, W / 2, 138, { align: "center" });

      // QR
      try {
        const qrData = await QRCode.toDataURL(WEDDING.url || "https://example.com", {
          margin: 1,
          color: { dark: "#1A1410", light: "#FAF0F0" },
          width: 220,
        });
        pdf.addImage(qrData, "PNG", W / 2 - 14, 156, 28, 28);
        // wreath ring
        pdf.setDrawColor(232, 160, 168);
        pdf.setLineWidth(0.5);
        pdf.circle(W / 2, 170, 18, "S");
      } catch { /* ignore */ }

      // Footer
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(6);
      pdf.setTextColor(80, 70, 65);
      pdf.text("ONE  THOUSAND  PETALS  ·  ONE  PERFECT  DAY", W / 2, H - 14, { align: "center" });

      pdf.save("wedding-invitation.pdf");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      onClick={generate}
      disabled={busy}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-sage text-ivory border border-ivory/60 px-5 py-3 text-sm font-body shadow-lg hover:bg-sage/90 transition-all disabled:opacity-60"
      aria-label="Save invitation as PDF"
    >
      <span>{busy ? "Preparing…" : "Save Invitation"}</span>
      <span aria-hidden>🌸</span>
    </button>
  );
}
