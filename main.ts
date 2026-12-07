// One Perfect Dish: Soto Ayam Lamongan — 4 porsi.
// Deterministic Node 22 TypeScript, no dependencies.
// Writes the recipe to /output/entry.txt (honours MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `SOTO AYAM LAMONGAN — 4 porsi.

Bumbu halus: 6 siung bawang merah, 4 siung bawang putih, 3 butir kemiri sangrai, 2 cm kunyit, 2 cm jahe, 1 sdt ketumbar, 1/2 sdt merica.

Bahan: 500 g ayam kampung, 2 liter air, 2 batang serai geprek, 3 lembar daun jeruk, 2 cm lengkuas geprek, 2 sdt garam, 1 sdt gula, 100 g soun, 2 butir telur rebus, 100 g tauge, 2 batang daun bawang, bawang goreng, jeruk nipis, sambal.

Cara: 1. Tumis bumbu halus sampai harum dan matang, 5 menit, api sedang. 2. Masukkan ayam dan air, tambahkan serai, daun jeruk, dan lengkuas; rebus 40 menit sampai ayam empuk ditusuk garpu. 3. Angkat ayam, suwir-suwir, lalu goreng sebentar sampai berkulit. 4. Saring kuah, bumbui garam dan gula, didihkan lagi 5 menit. 5. Tata soun, tauge, dan suwiran ayam di mangkuk; siram kuah panas.

Sajikan dengan telur rebus, daun bawang, bawang goreng, perasan jeruk nipis, dan sambal.`;

function validate(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) throw new Error(`entry is ${chars} chars, must be 1-1000`);
  if (text.trim().length === 0) throw new Error("entry is blank");
  return chars;
}

function main(): void {
  const chars = validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const out = join(outDir, "entry.txt");
  writeFileSync(out, ENTRY, "utf8");
  const back = readFileSync(out, "utf8");
  if (back !== ENTRY) throw new Error("written file does not match entry");
  console.log(`wrote ${out} (${chars} chars)`);
}

main();
