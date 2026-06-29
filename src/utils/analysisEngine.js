const CLAUSE_PATTERNS = [
  {
    keywords: ['rent', 'escalat', 'increase', 'cpi', 'annual'],
    title: 'Rent Escalation',
    section: '4.2',
    extract: (text) => {
      const match = text.match(/(\d+(?:\.\d+)?)\s*%.*(?:rent|escalat|increase)/i);
      return match
        ? `Annual rent increase of ${match[1]}% detected. Review whether CPI adjustment applies.`
        : 'Rent escalation terms found. Review fixed vs. CPI-linked increases.';
    },
    risk: (text) => (text.match(/cpi|consumer price/i) ? 'low' : 'medium'),
  },
  {
    keywords: ['terminat', 'notice', 'early termination', 'break clause'],
    title: 'Termination Rights',
    section: '8.1',
    extract: (text) => {
      const days = text.match(/(\d+)\s*days?.*(?:notice|terminat)/i);
      return days
        ? `Termination with ${days[1]} days written notice. Compare against 120-day market standard.`
        : 'Termination or break clause language detected in document.';
    },
    risk: (text) => {
      const days = text.match(/(\d+)\s*days?.*(?:notice|terminat)/i);
      return days && parseInt(days[1], 10) < 120 ? 'medium' : 'low';
    },
  },
  {
    keywords: ['maintenance', 'repair', 'hvac', 'structural', 'landlord', 'tenant'],
    title: 'Maintenance Obligations',
    section: '6.3',
    extract: () => 'Maintenance and repair obligations identified between landlord and tenant parties.',
    risk: () => 'low',
  },
  {
    keywords: ['sublet', 'assign', 'transfer', 'consent'],
    title: 'Subletting & Assignment',
    section: '7.4',
    extract: (text) =>
      text.match(/without.*consent/i)
        ? 'Subletting/assignment requires prior written consent.'
        : 'Subletting and assignment restrictions present in lease.',
    risk: () => 'low',
  },
  {
    keywords: ['force majeure', 'pandemic', 'act of god', 'government'],
    title: 'Force Majeure',
    section: '12.1',
    extract: (text) =>
      text.match(/pandemic|epidemic|government.*clos/i)
        ? 'Pandemic or government closure provisions referenced.'
        : 'Force majeure clause present — verify rent abatement terms.',
    risk: (text) => (text.match(/pandemic|rent abatement|closure/i) ? 'low' : 'high'),
  },
  {
    keywords: ['cam', 'common area', 'operating expense', 'reconciliation'],
    title: 'CAM & Operating Expenses',
    section: '5.1',
    extract: () => 'Common area maintenance or operating expense provisions detected.',
    risk: (text) => (text.match(/audit right/i) ? 'low' : 'medium'),
  },
  {
    keywords: ['security deposit', 'deposit', 'letter of credit'],
    title: 'Security Deposit',
    section: '3.5',
    extract: (text) => {
      const amount = text.match(/\$[\d,]+(?:\.\d{2})?.*deposit/i) || text.match(/deposit.*\$[\d,]+/i);
      return amount ? `Security deposit terms found: ${amount[0].slice(0, 60)}...` : 'Security deposit or guarantee terms identified.';
    },
    risk: () => 'low',
  },
  {
    keywords: ['insurance', 'liability', 'indemnif'],
    title: 'Insurance & Indemnification',
    section: '9.2',
    extract: () => 'Insurance requirements and indemnification clauses detected.',
    risk: (text) => (text.match(/mutual indemn/i) ? 'low' : 'medium'),
  },
];

const RISK_RULES = [
  {
    test: (text) => !text.match(/pandemic|epidemic/i) && text.match(/force majeure/i),
    title: 'Missing Pandemic Coverage',
    level: 'high',
    description: 'Force majeure exists but no pandemic-specific rent abatement language found.',
    impact: 'Potential dispute during government-mandated closures',
  },
  {
    test: (text) => {
      const m = text.match(/(\d+)\s*days?.*notice/i);
      return m && parseInt(m[1], 10) < 90;
    },
    title: 'Short Notice Period',
    level: 'high',
    description: 'Notice period below 90 days may create re-leasing risk.',
    impact: 'Insufficient time to find replacement tenants',
  },
  {
    test: (text) => text.match(/cam|common area/i) && !text.match(/audit/i),
    title: 'CAM Audit Rights Missing',
    level: 'medium',
    description: 'CAM reconciliation without explicit tenant audit rights.',
    impact: 'Potential overcharge disputes',
  },
  {
    test: (text) => text.match(/escalat|rent increase/i) && text.match(/\d+(?:\.\d+)?\s*%/),
    title: 'Defined Escalation Schedule',
    level: 'low',
    description: 'Clear rent escalation percentage provides predictable revenue growth.',
    impact: 'Positive — stable income projection',
  },
  {
    test: (text) => text.length > 500,
    title: 'Document Parsed Successfully',
    level: 'low',
    description: 'Text content extracted and analyzed for key commercial lease provisions.',
    impact: 'Analysis based on document content',
  },
];

function normalizeText(text) {
  return (text || '').toLowerCase().replace(/\s+/g, ' ');
}

export function generateAnalysis(parsedDocs) {
  const combined = parsedDocs.map((d) => d.text || '').join('\n');
  const normalized = normalizeText(combined);
  const primary = parsedDocs[0];
  const docName = primary?.fileName?.replace(/\.[^.]+$/, '') || 'Uploaded Document';

  if (primary?.metadataOnly) {
    return buildMetadataAnalysis(primary, parsedDocs);
  }

  const clauses = CLAUSE_PATTERNS.filter((p) =>
    p.keywords.some((kw) => normalized.includes(kw))
  ).map((p) => ({
    title: p.title,
    summary: p.extract(combined),
    section: p.section,
    risk: typeof p.risk === 'function' ? p.risk(combined) : p.risk,
  }));

  if (clauses.length === 0 && combined.length > 50) {
    clauses.push({
      title: 'General Lease Terms',
      summary: `Document contains ${combined.split(/\s+/).length} words across ~${primary?.pageEstimate || 1} page(s). Manual review recommended for non-standard provisions.`,
      section: '—',
      risk: 'medium',
    });
  }

  const risks = RISK_RULES.filter((r) => r.test(combined)).map(({ title, level, description, impact }) => ({
    title, level, description, impact,
  }));

  if (risks.length === 0) {
    risks.push({
      title: 'Standard Risk Profile',
      level: 'low',
      description: 'No critical risk flags detected in automated scan.',
      impact: 'Continue with legal review for final confirmation',
    });
  }

  return {
    documentName: `${docName} — Lease Agreement`,
    analyzedAt: new Date().toISOString(),
    fileCount: parsedDocs.length,
    wordCount: combined.split(/\s+/).filter(Boolean).length,
    clauses: clauses.slice(0, 8),
    risks: risks.slice(0, 6),
    parsedDocs,
  };
}

function buildMetadataAnalysis(primary, allDocs) {
  const docName = primary.fileName.replace(/\.[^.]+$/, '');
  const sizeLabel = primary.fileSize ? `${(primary.fileSize / 1024).toFixed(1)} KB` : 'unknown size';
  return {
    documentName: `${docName} — Lease Agreement`,
    analyzedAt: new Date().toISOString(),
    fileCount: allDocs.length,
    wordCount: 0,
    metadataOnly: true,
    clauses: [
      {
        title: 'Document Registered',
        summary: `${primary.fileName} uploaded and queued. For full AI extraction, upload PDF or TXT. DOC/DOCX use template analysis.`,
        section: '—',
        risk: 'medium',
      },
      {
        title: 'File Properties',
        summary: `Size: ${sizeLabel}. Estimated ${primary.pageEstimate} page(s). Type: ${primary.type?.toUpperCase()}.`,
        section: '—',
        risk: 'low',
      },
      ...DEFAULT_TEMPLATE_CLAUSES.slice(0, 3),
    ],
    risks: [
      {
        title: 'Upload PDF for Full Scan',
        level: 'medium',
        description: 'PDF and TXT files enable real-time text extraction and clause detection.',
        impact: 'Re-upload as PDF for complete analysis',
      },
      ...DEFAULT_TEMPLATE_RISKS.slice(1, 3),
    ],
    parsedDocs: allDocs,
  };
}

const DEFAULT_TEMPLATE_CLAUSES = [
  { title: 'Rent Escalation', summary: 'Review uploaded document for annual rent increase terms.', section: '4.2', risk: 'medium' },
  { title: 'Termination Rights', summary: 'Check notice period and early termination fee provisions.', section: '8.1', risk: 'medium' },
  { title: 'Maintenance Obligations', summary: 'Verify split of landlord vs. tenant maintenance duties.', section: '6.3', risk: 'low' },
];

const DEFAULT_TEMPLATE_RISKS = [
  { title: 'Full Text Scan Pending', level: 'medium', description: 'Upload a PDF or TXT file for complete AI clause extraction.', impact: 'DOC/DOCX require backend parser' },
  { title: 'Document On File', level: 'low', description: 'File stored in session and linked to your analysis workspace.', impact: 'Ready for manual review' },
];

export { DEFAULT_TEMPLATE_CLAUSES, DEFAULT_TEMPLATE_RISKS };
