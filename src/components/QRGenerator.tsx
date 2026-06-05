import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { Printer } from "lucide-react";

export function QRGenerator() {
  const [n, setN] = useState(10);
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <div className="space-y-5">
      <div className="flex items-end gap-3">
        <div>
          <label className="block text-xs tracking-widest uppercase text-gold mb-2">Nombre de tables</label>
          <input type="number" min={1} max={50} value={n} onChange={(e) => setN(Number(e.target.value) || 1)} className="input-dark w-28" />
        </div>
        <button onClick={() => window.print()} className="btn-gold-outline"><Printer size={14} /> Imprimer</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 print:grid-cols-3">
        {Array.from({ length: n }, (_, i) => i + 1).map((num) => (
          <div key={num} className="bg-ivory rounded-sm p-4 border-2 border-gold text-midnight text-center">
            <QRCodeSVG value={`${origin}/table/${num}`} size={150} bgColor="#F5F0E8" fgColor="#0A1835" includeMargin />
            <div className="font-serif text-xl mt-2">Table {num}</div>
            <div className="text-[10px] tracking-widest uppercase text-midnight/60">Scannez pour commander</div>
          </div>
        ))}
      </div>
    </div>
  );
}
