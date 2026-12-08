// Escritor PDF mínimo y sin dependencias para las láminas de planos: trazos, polígonos, círculos y
// texto con las fuentes estándar Helvetica y Helvetica-Bold (codificación WinAnsi, sin incrustar).
// Las láminas llegan en milímetros con Y hacia abajo; el PDF usa puntos con Y hacia arriba.

const POINT = 72 / 25.4;
// Anchos de Helvetica (milésimas de em) para los códigos 32–126.
const WIDTHS = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556,
  556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
];
// Caracteres fuera de Latin-1 que WinAnsi sí contiene.
const EXTRA = { '—': 0x97, '–': 0x96, '…': 0x85, '€': 0x80, '“': 0x93, '”': 0x94, '‘': 0x91, '’': 0x92, '•': 0x95 };
const BASE = 'AAAAAAACEEEEIIIIDNOOOOOxOUUUUYTsaaaaaaaceeeeiiiidnooooo/ouuuuyty';

// Código WinAnsi de un carácter, o null si la fuente estándar no lo tiene.
export function winAnsi(char) {
  const code = char.codePointAt(0);
  if (code >= 32 && code <= 126) return code;
  if (code >= 160 && code <= 255) return code;
  return EXTRA[char] ?? null;
}

function charWidth(code, bold) {
  let width;
  if (code >= 32 && code <= 126) width = WIDTHS[code - 32];
  else if (code === 0x97) width = 1000;
  else if (code === 0x85) width = 1000;
  else if (code >= 192) width = charWidth(BASE.charCodeAt(code - 192), false);
  else if (code === 0xab || code === 0xbb) width = 556;
  else if (code === 0xb7 || code === 0xa0) width = 278;
  else if (code === 0xb1 || code === 0xd7) width = 584;
  else if (code === 0xb0) width = 400;
  else width = 556;
  return bold ? width * 1.06 : width;
}

function encode(text) {
  const codes = [];
  for (const char of String(text)) codes.push(winAnsi(char) ?? 63);
  return codes;
}

const f = (value) => Number(value.toFixed(3)).toString();
function rgb(hex, operator) {
  const value = parseInt(hex.slice(1), 16);
  return `${f((value >> 16) / 255)} ${f(((value >> 8) & 255) / 255)} ${f((value & 255) / 255)} ${operator}`;
}

function pageStream(sheet) {
  const height = sheet.height;
  const X = (x) => f(x * POINT),
    Y = (y) => f((height - y) * POINT);
  const out = ['1 j 1 J'];
  const stroke = (item) => `${rgb(item.color || '#000000', 'RG')} ${f(item.width * POINT)} w ${item.dash ? `[${item.dash.map((d) => f(d * POINT)).join(' ')}] 0 d` : '[] 0 d'}`;
  for (const item of sheet.items) {
    if (item.type === 'line') {
      out.push(`${stroke(item)} ${X(item.x1)} ${Y(item.y1)} m ${X(item.x2)} ${Y(item.y2)} l S`);
    } else if (item.type === 'poly' || item.type === 'polyline') {
      const path = item.points.map(([x, y], i) => `${X(x)} ${Y(y)} ${i ? 'l' : 'm'}`).join(' ');
      const closed = item.type === 'poly';
      const fill = closed && item.fill;
      const paint = fill && item.width ? 'b' : fill ? 'f' : closed ? 's' : 'S';
      out.push(`${fill ? rgb(item.fill, 'rg') + ' ' : ''}${item.width ? stroke(item) + ' ' : ''}${path} ${closed && !item.width ? 'h ' : ''}${paint}`);
    } else if (item.type === 'circle') {
      // Cuatro curvas de Bézier aproximan la circunferencia.
      const k = 0.5523 * item.r,
        { cx, cy, r } = item;
      const path = [
        `${X(cx + r)} ${Y(cy)} m`,
        `${X(cx + r)} ${Y(cy - k)} ${X(cx + k)} ${Y(cy - r)} ${X(cx)} ${Y(cy - r)} c`,
        `${X(cx - k)} ${Y(cy - r)} ${X(cx - r)} ${Y(cy - k)} ${X(cx - r)} ${Y(cy)} c`,
        `${X(cx - r)} ${Y(cy + k)} ${X(cx - k)} ${Y(cy + r)} ${X(cx)} ${Y(cy + r)} c`,
        `${X(cx + k)} ${Y(cy + r)} ${X(cx + r)} ${Y(cy + k)} ${X(cx + r)} ${Y(cy)} c`,
      ].join(' ');
      out.push(`${item.fill ? rgb(item.fill, 'rg') + ' ' : ''}${stroke(item)} ${path} ${item.fill ? 'b' : 's'}`);
    } else if (item.type === 'text') {
      const codes = encode(item.text);
      const size = item.size * POINT;
      const width = (codes.reduce((sum, code) => sum + charWidth(code, item.bold), 0) / 1000) * size;
      const shift = item.anchor === 'middle' ? -width / 2 : item.anchor === 'end' ? -width : 0;
      // En SVG un giro negativo es antihorario en pantalla; en PDF el eje Y está invertido.
      const angle = (-(item.rotate || 0) * Math.PI) / 180;
      const cos = Math.cos(angle),
        sin = Math.sin(angle);
      const x = item.x * POINT + shift * cos,
        y = (height - item.y) * POINT + shift * sin;
      const literal = codes.map((code) => (code === 40 || code === 41 || code === 92 ? '\\' + String.fromCharCode(code) : code > 126 ? '\\' + code.toString(8) : String.fromCharCode(code))).join('');
      out.push(`BT ${rgb(item.color || '#000000', 'rg')} /${item.bold ? 'F2' : 'F1'} ${f(size)} Tf ${f(cos)} ${f(sin)} ${f(-sin)} ${f(cos)} ${f(x)} ${f(y)} Tm (${literal}) Tj ET`);
    }
  }
  return out.join('\n');
}

// Devuelve el PDF como Uint8Array: una página A3 apaisada por lámina.
export function sheetsToPDF(sheets, { title = 'Planos', author = '' } = {}) {
  const objects = [];
  const add = (body) => objects.push(body) && objects.length;
  const pdfText = (text) => '(' + encode(text).map((code) => (code === 40 || code === 41 || code === 92 ? '\\' + String.fromCharCode(code) : code > 126 ? '\\' + code.toString(8) : String.fromCharCode(code))).join('') + ')';
  const catalog = add('');
  const pages = add('');
  const regular = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const bold = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = [];
  for (const sheet of sheets) {
    const stream = pageStream(sheet);
    const content = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 ${f(sheet.width * POINT)} ${f(sheet.height * POINT)}] /Resources << /Font << /F1 ${regular} 0 R /F2 ${bold} 0 R >> >> /Contents ${content} 0 R >>`));
  }
  objects[catalog - 1] = `<< /Type /Catalog /Pages ${pages} 0 R >>`;
  objects[pages - 1] = `<< /Type /Pages /Kids [${kids.map((id) => id + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  const info = add(`<< /Title ${pdfText(title)} /Author ${pdfText(author)} /Creator ${pdfText('Mástil Lab')} >>`);
  // Todo el archivo es ASCII de 7 bits, así que la longitud en caracteres coincide con los bytes.
  let body = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((object, i) => {
    offsets.push(body.length);
    body += `${i + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) body += String(offset).padStart(10, '0') + ' 00000 n \n';
  body += `trailer\n<< /Size ${objects.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  const bytes = new Uint8Array(body.length);
  for (let i = 0; i < body.length; i++) bytes[i] = body.charCodeAt(i);
  return bytes;
}
