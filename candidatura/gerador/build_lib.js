// Gerador de documentos no formato exigido pelo Edital PPCA nº 05/2026:
// A4, Times New Roman 12, espaçamento 1,5.
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel, Table, TableRow, TableCell,
  WidthType, BorderStyle, ShadingType, Footer, PageNumber, LevelFormat, PageBreak,
} = require('docx');

const FONT = 'Times New Roman';
const SIZE = 24; // 12 pt
const LINE = 360; // 1,5
const PAGE_W = 11906, MARGIN_L = 1701, MARGIN_R = 1134; // A4; 3 cm e 2 cm
const TEXT_W = PAGE_W - MARGIN_L - MARGIN_R;

// **negrito**, *itálico*
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('**')) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: t.slice(1, -1), italics: true, ...base }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}

const border = { style: BorderStyle.SINGLE, size: 4, color: '808080' };
const borders = { top: border, bottom: border, left: border, right: border };

function table(header, rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  const cell = (txt, w, head) => new TableCell({
    borders, width: { size: w, type: WidthType.DXA },
    shading: head ? { fill: 'E7E6E6', type: ShadingType.CLEAR, color: 'auto' } : undefined,
    margins: { top: 40, bottom: 40, left: 80, right: 80 },
    children: [new Paragraph({ spacing: { line: 240, before: 0, after: 0 },
      alignment: head ? AlignmentType.CENTER : AlignmentType.LEFT,
      children: runs(txt, head ? { font: FONT, size: 20, bold: true } : { font: FONT, size: 20 }) })],
  });
  return new Table({
    width: { size: total, type: WidthType.DXA }, columnWidths: widths,
    rows: [new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, widths[i], true)) }),
      ...rows.map(r => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], false)) }))],
  });
}

function build(items) {
  const children = [];
  for (const it of items) {
    const [kind, a, b, c] = it;
    if (kind === 'h1') children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: runs(a) }));
    else if (kind === 'h2') children.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(a) }));
    else if (kind === 'p') children.push(new Paragraph({ style: 'corpo', children: runs(a) }));
    else if (kind === 'pn') children.push(new Paragraph({ style: 'corpo', indent: { firstLine: 0 }, children: runs(a) }));
    else if (kind === 'c') children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { line: LINE, before: b || 0, after: 0 }, children: runs(a, c || {}) }));
    else if (kind === 'ul') a.forEach(t => children.push(new Paragraph({ style: 'corpo', indent: { left: 567, hanging: 283, firstLine: 0 }, numbering: { reference: 'bul', level: 0 }, children: runs(t) })));
    else if (kind === 'ol') a.forEach(t => children.push(new Paragraph({ style: 'corpo', indent: { left: 567, hanging: 340, firstLine: 0 }, numbering: { reference: b || 'num', level: 0 }, children: runs(t) })));
    else if (kind === 'table') { children.push(table(a, b, c)); children.push(new Paragraph({ spacing: { after: 0, line: 240 }, children: [] })); }
    else if (kind === 'caption') children.push(new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60, line: 240 }, children: runs(a, { size: 20 }) }));
    else if (kind === 'ref') children.push(new Paragraph({ alignment: AlignmentType.LEFT, spacing: { line: 240, after: 160 }, children: runs(a) }));
    else if (kind === 'break') children.push(new Paragraph({ children: [new PageBreak()] }));
    else throw new Error('tipo desconhecido ' + kind);
  }
  return children;
}

function makeDoc({ cover, body, title, footer = true, numbering = ['num'] }) {
  const numCfg = [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT }] }];
  for (const n of numbering) numCfg.push({ reference: n, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT }] });
  const props = { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: 1701, bottom: 1134, left: MARGIN_L, right: MARGIN_R } } };
  const sections = [];
  if (cover) sections.push({ properties: props, children: build(cover) });
  sections.push({
    properties: props,
    footers: footer ? { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 20 })] })] }) } : undefined,
    children: build(body),
  });
  return new Document({
    title, creator: 'Samuel Victor Cavalcante da Ponte', language: 'pt-BR',
    styles: {
      default: { document: { run: { font: FONT, size: SIZE } } },
      paragraphStyles: [
        { id: 'corpo', name: 'Corpo', basedOn: 'Normal', run: { font: FONT, size: SIZE },
          paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { line: LINE, before: 0, after: 120 }, indent: { firstLine: 709 } } },
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'corpo', quickFormat: true,
          run: { font: FONT, size: SIZE, bold: true, allCaps: true },
          paragraph: { spacing: { line: LINE, before: 240, after: 120 }, keepNext: true, keepLines: true, outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'corpo', quickFormat: true,
          run: { font: FONT, size: SIZE, bold: true },
          paragraph: { spacing: { line: LINE, before: 180, after: 60 }, keepNext: true, keepLines: true, outlineLevel: 1 } },
      ],
    },
    numbering: { config: numCfg },
    sections,
  });
}

async function save(doc, path) { fs.writeFileSync(path, await Packer.toBuffer(doc)); }
module.exports = { makeDoc, save, TEXT_W };
