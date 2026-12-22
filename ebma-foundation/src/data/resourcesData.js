export const BLOG_POSTS = [
  {
    id: 'early-feeding-warmth',
    title: 'A Mother’s First Week: Gentle Feeding & Calm After Cleft Diagnosis',
    category: 'Family Stories',
    date: 'November 2026',
    readTime: '4 min read',
    author: 'Dr. Ananya Das, Cleft Counselor',
    image:
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Hearing your newborn has a cleft lip or palate can feel overwhelming. Here is how posture, patience, and local nurse visits help babies feed safely.',
    body: [
      'When a baby is born with a cleft lip or palate, parents often worry about feeding before they even ask about surgery. In our outreach clinics across Darrang and neighboring districts, the first 48 hours are spent sitting beside mothers—not handing out a pamphlet and rushing away.',
      'Upright supported holding, paced feeding bottles, and burping breaks reduce air intake and keep infants gaining steady weight ahead of surgical readiness.',
      'Most importantly, families need reassurance: cleft conditions are treatable, and your bond with your child is the strongest part of recovery.',
    ],
  },
  {
    id: 'speech-circles-classrooms',
    title: 'Why Speech Circles Matter Just as Much as the Operating Room',
    category: 'Speech & Education',
    date: 'October 2026',
    readTime: '5 min read',
    author: 'Ritu Sharma, Speech Educator',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Closing a palate is a major milestone, yet clear consonants and classroom confidence grow through patient weekly practice.',
    body: [
      'Children who complete palate repair often still hesitate to raise their hands in class. Mirror games, airflow exercises, and caregiver home routines bridge the gap between hospital discharge and everyday conversation.',
      'When teachers understand nasal resonance and give children extra time to speak without interruption, attendance and joy return quickly.',
    ],
  },
  {
    id: 'rural-camp-diaries',
    title: 'Notes From a Two-Day Screening Camp: Shoes, Tea, and Relief',
    category: 'Field Notes',
    date: 'September 2026',
    readTime: '3 min read',
    author: 'Mizanur Rahman, Field Coordinator',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Behind every surgical number is a family who traveled before dawn. A look at how travel stipends and follow-up calls keep care complete.',
    body: [
      'Many families delay care not from indifference, but from lost daily wages and confusing hospital queues. Our field coordinators confirm transport, accompany parents to admission desks, and check in after stitches are removed.',
    ],
  },
];

export const ANNUAL_REPORTS = [
  {
    id: 'ar-2025-26',
    title: 'Annual Impact & Stewardship Report 2025–26',
    year: 'FY 2025–26',
    summary: 'Cleft screenings, reconstructive care coordination, speech learning circles, and audited fund allocation.',
    pages: '28 pages • PDF',
  },
  {
    id: 'ar-2024-25',
    title: 'Annual Impact & Stewardship Report 2024–25',
    year: 'FY 2024–25',
    summary: 'Baseline district outreach expansion, caregiver nutrition kits, and partner hospital outcomes.',
    pages: '24 pages • PDF',
  },
  {
    id: 'ar-2023-24',
    title: 'Foundational Activities Report 2023–24',
    year: 'FY 2023–24',
    summary: 'Early community mobilization, volunteer training pilots, and governance milestones.',
    pages: '18 pages • PDF',
  },
];

export const STATUTORY_DOCUMENTS = [
  {
    id: 'soc-1860',
    title: 'Societies Registration Certificate (Act 1860)',
    code: 'Registration Record',
    detail: 'Confirms legal entity status and governing board registration.',
  },
  {
    id: '12a-cert',
    title: 'Income Tax 12A Registration Order',
    code: 'Tax Exemption',
    detail: 'Supports charitable income exemption compliance for foundation operations.',
  },
  {
    id: '80g-cert',
    title: '80G Approval Certificate',
    code: 'Donor Tax Benefit',
    detail: 'Enables eligible Indian donors to claim applicable tax deductions.',
  },
  {
    id: 'csr-1',
    title: 'MCA Form CSR-1 Registration',
    code: 'Corporate CSR',
    detail: 'Permits onboarding for corporate CSR grants and multi-year partnerships.',
  },
];

// To publish a report: put the PDF in /public and set `file` to its path, e.g. '/financials-2025-26.pdf'.
export const FINANCIAL_REPORTS = ['2025–26', '2024–25', '2023–24'].map((fy) => ({
  id: `fin-${fy}`,
  title: `Financial Report FY ${fy}`,
  detail: 'Audited balance sheet, income and expenditure account, and auditor’s report.',
  file: '',
}));
