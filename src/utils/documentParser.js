import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

const MAX_SIZE = 25 * 1024 * 1024;
const EXTENSIONS = /\.(pdf|doc|docx|txt)$/i;

export function isValidFile(file) {
  if (!file) return { valid: false, error: 'No file provided' };
  if (file.size > MAX_SIZE) return { valid: false, error: `${file.name} exceeds 25 MB limit` };
  if (!EXTENSIONS.test(file.name) && !isKnownMime(file.type)) {
    return { valid: false, error: `${file.name} — unsupported format. Use PDF, DOC, DOCX, or TXT` };
  }
  return { valid: true };
}

function isKnownMime(type) {
  return [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
  ].includes(type);
}

async function extractPdfText(file) {
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((item) => item.str).join(' '));
  }
  return pages.join('\n');
}

async function extractTextFile(file) {
  return file.text();
}

export async function parseDocument(file, onProgress) {
  onProgress?.(10);
  const ext = file.name.split('.').pop()?.toLowerCase();

  if (ext === 'pdf') {
    onProgress?.(30);
    const text = await extractPdfText(file);
    onProgress?.(90);
    return { text, fileName: file.name, fileSize: file.size, type: 'pdf', pageEstimate: Math.max(1, Math.ceil(text.length / 3000)) };
  }

  if (ext === 'txt') {
    onProgress?.(50);
    const text = await extractTextFile(file);
    onProgress?.(90);
    return { text, fileName: file.name, fileSize: file.size, type: 'txt', pageEstimate: 1 };
  }

  // DOC/DOCX — metadata-only pass (binary formats need server-side parsing)
  onProgress?.(60);
  return {
    text: '',
    fileName: file.name,
    fileSize: file.size,
    type: ext,
    pageEstimate: Math.max(1, Math.ceil(file.size / 5000)),
    metadataOnly: true,
  };
}

export async function parseDocuments(files, onProgress) {
  const results = [];
  for (let i = 0; i < files.length; i++) {
    const base = (i / files.length) * 100;
    const result = await parseDocument(files[i], (p) => {
      onProgress?.(base + (p / files.length));
    });
    results.push(result);
  }
  onProgress?.(100);
  return results;
}
