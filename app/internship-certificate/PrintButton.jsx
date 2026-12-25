"use client";
export default function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="px-4 py-2 rounded-md border border-white/10 bg-white/10 hover:bg-white/20 print:hidden">Print / Save as PDF</button>;
}
