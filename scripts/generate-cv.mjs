import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { readFileSync, writeFileSync } from "node:fs";

const d = JSON.parse(readFileSync(new URL("../src/data/content.json", import.meta.url), "utf8"));
const p = d.profile;
const pdf = await PDFDocument.create();
const font = await pdf.embedFont(StandardFonts.Helvetica);
const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
const W = 595, H = 842, M = 48, maxW = W - M * 2;
let page = pdf.addPage([W, H]);
let y = H - M;
const ink = rgb(0.06, 0.09, 0.19), muted = rgb(0.3, 0.35, 0.47), blue = rgb(0.18, 0.33, 0.88);

function wrap(text, f, size, width) {
  const lines = []; let line = "";
  for (const w of text.split(" ")) {
    const t = line ? line + " " + w : w;
    if (f.widthOfTextAtSize(t, size) > width) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}
function text(t, { f = font, size = 10, color = ink, indent = 0, gap = 4 } = {}) {
  for (const l of wrap(t, f, size, maxW - indent)) {
    if (y < M) { page = pdf.addPage([W, H]); y = H - M; }
    page.drawText(l, { x: M + indent, y, size, font: f, color }); y -= size + gap;
  }
}
function heading(t) {
  y -= 8; text(t, { f: bold, size: 12, color: blue, gap: 2 });
  page.drawLine({ start: { x: M, y: y + 2 }, end: { x: W - M, y: y + 2 }, thickness: 0.6, color: rgb(0.8, 0.84, 0.92) }); y -= 8;
}

text(p.name, { f: bold, size: 24, gap: 6 });
text(p.title, { size: 12, color: blue, gap: 6 });
text(`${p.location}  |  ${p.email}  |  ${p.phone}`, { color: muted });
text(`${p.github}  |  ${p.linkedin}`, { color: muted });
heading("Profile"); text(p.intro);
heading("Technical skills");
for (const s of d.skills) text(`${s.category}: ${s.items.join(", ")}`, { gap: 5 });
heading("Experience");
for (const e of d.experience) {
  text(`${e.role} - ${e.org}`, { f: bold, size: 10.5 }); text(e.period, { color: muted });
  for (const pt of e.points) text("- " + pt, { indent: 8, gap: 3 });
  y -= 4;
}
heading("Projects");
for (const pr of d.projects) text(`${pr.name} (${pr.status}): ${pr.summary} Stack: ${pr.stack.join(", ")}.`, { gap: 5 });
heading("Education and certifications");
for (const e of d.education) text(`${e.school}${e.period ? ", " + e.period : ""} - ${e.detail}`, { gap: 5 });
for (const c of d.certifications) text(`${c.name}, ${c.issuer}`, { gap: 5 });

writeFileSync(new URL("../public/Edwin-Khayombe-CV.pdf", import.meta.url), await pdf.save());
console.log("CV generated: public/Edwin-Khayombe-CV.pdf");
