export const CONTACT_PHONE = '+91 96250 00350';
export const CONTACT_TEL = 'tel:+919625000350';
export const CONTACT_WHATSAPP =
  'https://wa.me/919625000350?text=Hi%2C%20I%20need%20tax%20and%20accounting%20assistance.';
export const CONTACT_EMAIL = 'allin1partners@gmail.com';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@Allin-eg7mp/videos';

export const SIDEBAR_NAV = [
  { type: 'hash', id: 'itr', label: 'Income Tax Return', icon: 'doc' },
  { type: 'hash', id: 'gst', label: 'GST', icon: 'check' },
  { type: 'hash', id: 'tds', label: 'TDS', icon: 'card' },
  { type: 'hash', id: 'epf', label: 'EPF & ESI', icon: 'users' },
  { type: 'hash', id: 'audit', label: 'Accounting & Audit', icon: 'book' },
  { type: 'hash', id: 'reg', label: 'Registrations', icon: 'bank' },
  { type: 'hash', id: 'tools', label: 'Official Tools', icon: 'link' },
  { type: 'hash', id: 'updates', label: 'Updates', icon: 'bell' },
  { type: 'hash', id: 'deadlines', label: 'Deadlines', icon: 'cal' },
  { type: 'route', to: '/blog', label: 'Blog', icon: 'book' },
  {
    type: 'route',
    to: '/youtube',
    label: 'YouTube Videos',
    icon: 'youtube',
    variant: 'yt',
    badge: '30 Videos',
  },
  { type: 'hash', id: 'contact', label: 'Contact', icon: 'phone' },
  {
    type: 'route',
    to: '/tools',
    label: 'Free Accounting Tools',
    icon: 'calc',
    variant: 'free',
    badge: '6 Free Tools',
  },
];

export const LIVE_NOTICE = {
  badge: 'Live Notice • 17 Nov 2026',
  text: 'ITR filing deadline for audit cases (AY 2026-27) is 21 Nov 2026 (only 4 days remaining! — CBDT Circular 07/2026). In addition, GSTR-3B for October 2026 is due in 3 days on 20 Nov 2026. Contact our practitioners for priority filing and audit assistance.',
};

export const SERVICE_PANELS = [
  {
    id: 'itr',
    title: 'Income Tax Return',
    desc: 'Returns filed, e-verified and explained, for every kind of taxpayer.',
    tiles: [
      { icon: 'doc', title: 'Salaried ITR', sub: 'Form 16 & Deductions' },
      { icon: 'book', title: 'Business & Profession ITR', sub: '44AD, 44ADA & Books' },
      { icon: 'rupee', title: 'Capital Gains', sub: 'Shares, Property, Crypto' },
      { icon: 'users', title: 'NRI Returns', sub: 'DTAA & Foreign Income' },
      { icon: 'users', title: 'Senior Citizen & HUF', sub: 'Family Tax Planning' },
      { icon: 'clip', title: 'Revised & Belated Returns', sub: 'Missed Deadlines' },
      { icon: 'card', title: 'Refund Follow-up', sub: 'Speed up processing' },
      { icon: 'check', title: 'Notice Replies', sub: '143(1), 148 & Appeals' },
    ],
  },
  {
    id: 'gst',
    title: 'GST (Goods & Services Tax)',
    desc: 'From registration to annual return, input tax credit and replies to notices.',
    tiles: [
      { icon: 'check', title: 'GST Registration', sub: 'Fresh & Amendments' },
      { icon: 'doc', title: 'GSTR-1 Filing', sub: 'Monthly & QRMP' },
      { icon: 'doc', title: 'GSTR-3B Filing', sub: 'ITC Reconciliation' },
      { icon: 'book', title: 'Annual Return (GSTR-9)', sub: '9C Reconciliation' },
      { icon: 'clip', title: 'Notices & Refunds', sub: 'DRC-01 & Export Refund' },
    ],
  },
  {
    id: 'tds',
    title: 'TDS (Tax Deducted at Source)',
    desc: 'Deduct, deposit and report correctly, and issue certificates on time.',
    tiles: [
      { icon: 'check', title: 'TAN Registration', sub: 'New Allotment' },
      { icon: 'card', title: 'TDS Deduction & Deposit', sub: 'Challan 281 Payment' },
      { icon: 'doc', title: 'Quarterly TDS Returns', sub: '24Q, 26Q & 27Q' },
      { icon: 'clip', title: 'TDS Certificates', sub: 'Form 16 & 16A Traces' },
      { icon: 'search', title: 'Correction Statements', sub: 'PAN & Challan mismatch' },
    ],
  },
  {
    id: 'epf',
    title: 'EPF & ESI (Employee Compliance)',
    desc: 'Provident fund and ESI set-up, monthly compliance and employee claims.',
    tiles: [
      { icon: 'check', title: 'EPF Registration', sub: 'Establishment Code' },
      { icon: 'check', title: 'ESI Registration', sub: 'Employer Code' },
      { icon: 'doc', title: 'Monthly EPF Return', sub: 'ECR Filing & Challan' },
      { icon: 'card', title: 'Monthly ESI Contribution', sub: 'Monthly Challan & TIC' },
      { icon: 'users', title: 'UAN Activation & KYC', sub: 'Aadhaar & Bank Link' },
      { icon: 'rupee', title: 'PF Withdrawal & Claims', sub: 'Advance & Full Settlement' },
    ],
  },
  {
    id: 'audit',
    title: 'Accounting & Audit',
    desc: 'Clean books and audit-ready accounts all year round.',
    tiles: [
      { icon: 'book', title: 'Bookkeeping', sub: 'Tally & Cloud Ledger' },
      { icon: 'users', title: 'Payroll Processing', sub: 'Salary Slips & TDS' },
      { icon: 'check', title: 'Tax & Statutory Audit', sub: 'Section 44AB Assistance' },
      { icon: 'doc', title: 'Financial Statements', sub: 'Balance Sheet & P&L' },
      { icon: 'bank', title: 'Loan & Project Reports', sub: 'CMA Data & Banking' },
    ],
  },
  {
    id: 'reg',
    title: 'Registrations & Company Law',
    desc: 'Start a business and keep it compliant with all authorities.',
    tiles: [
      { icon: 'card', title: 'PAN & TAN', sub: 'Individual & Entity' },
      { icon: 'check', title: 'Udyam (MSME)', sub: 'Govt Subsidies & Loans' },
      { icon: 'bank', title: 'Company & LLP', sub: 'Incorporation in 7 Days' },
      { icon: 'users', title: 'Partnership Firm', sub: 'Deed Drafting & ROF' },
      { icon: 'doc', title: 'ROC Annual Filings', sub: 'AOC-4, MGT-7 & KYC' },
    ],
  },
];

export const OFFICIAL_TOOLS = [
  {
    icon: 'calc',
    title: 'Income Tax Calculator',
    badge: 'Official Portal ↗',
    href: 'https://eportal.incometax.gov.in/iec/foservices/#/TaxCalc/calculator',
  },
  {
    icon: 'cal',
    title: 'Tax Calendar',
    badge: 'Official Portal ↗',
    href: 'https://eportal.incometax.gov.in/iec/foservices/#/TaxCalc/calender',
  },
  {
    icon: 'card',
    title: 'e-Pay Tax',
    badge: 'Challan Payment ↗',
    href: 'https://eportal.incometax.gov.in/iec/foservices/#/tin/pre-login/e-pay-tax-prelogin/user-details',
  },
  {
    icon: 'check',
    title: 'e-Verify Return',
    badge: 'Aadhaar OTP ↗',
    href: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/eVerifyReturn-bl',
  },
  {
    icon: 'link',
    title: 'Link Aadhaar with PAN',
    badge: 'Mandatory Link ↗',
    href: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/bl-link-aadhaar-landing',
  },
  {
    icon: 'search',
    title: 'Verify PAN',
    badge: 'Check Active Status ↗',
    href: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN',
  },
  {
    icon: 'clip',
    title: 'Comply to Notice',
    badge: 'e-Proceedings ↗',
    href: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/comply_to_notice',
  },
  {
    icon: 'bank',
    title: 'e-Filing Portal',
    badge: 'ITD Main Site ↗',
    href: 'https://www.incometax.gov.in/iec/foportal/',
  },
  {
    icon: 'bank',
    title: 'GST Portal',
    badge: 'GSTN Main Site ↗',
    href: 'https://www.gst.gov.in/',
  },
  {
    icon: 'search',
    title: 'Search GSTIN (Guide)',
    badge: 'User Manual ↗',
    href: 'https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer_manual.htm',
  },
  {
    icon: 'phone',
    title: 'GST Helpdesk',
    badge: '1800-1200-232',
    href: 'tel:18001200232',
    external: false,
  },
];

export const REGULATORY_UPDATES = [
  {
    category: 'Income Tax',
    icon: 'doc',
    iconColor: 'var(--blue-600)',
    items: [
      {
        date: 'Urgent • 21 Nov 2026',
        live: true,
        title: 'Final Countdown (4 Days Left):',
        body: 'ITR for AY 2026-27 is due 21 Nov 2026 (extended from 31 Oct under CBDT Circular 07/2026) for audit assessees and firms. Section 234A interest applies if net self-assessment tax liability exceeds ₹1 Lakh.',
      },
      {
        date: '15 Nov 2026',
        title: 'Form 16A Issuance:',
        body: 'Statutory deadline for deductors to furnish quarterly TDS certificates in Form 16A for Q2 (ended 30 September 2026) downloaded from TRACES.',
      },
      {
        date: '10 Nov 2026',
        title: 'Condonation of Delay (SOP):',
        body: 'CBDT issued operating guidelines for processing Section 119(2)(b) condonation petitions regarding delayed e-verification of past assessment years.',
      },
      {
        date: '28 Oct 2026',
        body: 'Notification 138/2026: Chapter XIX of the Income-tax Act, 2025 does not apply to payments received by the International Rice Research Institute.',
      },
      {
        date: '27 Oct 2026',
        body: 'New Rule 281A and Form 173A for claiming exemption on interest and capital gains from Government securities (Seventh Amendment Rules, 2026).',
      },
      {
        date: 'Ongoing',
        body: 'Foreign Assets of Small Taxpayers Disclosure Scheme, 2026 (FADS) is active on the e-Filing portal.',
      },
    ],
    links: [
      {
        label: 'Official: News & e-Campaigns →',
        href: 'https://www.incometax.gov.in/iec/foportal/latest-news',
        external: true,
      },
      {
        label: 'Official: CBDT circular on 21 Nov due date (PDF) →',
        href: 'https://www.incometaxindia.gov.in/documents/d/guest/cbdt-extends-due-date-for-furnishing-return-of-income-for-ay-2026-27-pdf',
        external: true,
      },
      {
        label: 'Blog: Audit ITR extension explainer →',
        to: '/blog',
      },
    ],
  },
  {
    category: 'GST',
    icon: 'check',
    iconColor: 'var(--green-600)',
    items: [
      {
        date: 'Due in 3 Days • 20 Nov 2026',
        live: true,
        title: 'GSTR-3B for October 2026:',
        body: 'Monthly return filing and cash liability settlement due 20 Nov for regular taxpayers. File early to prevent portal bottlenecks and avoid Section 47 late fees & Sec 50 interest.',
      },
      {
        date: '14 Nov 2026',
        title: 'GSTN Advisory on IMS (Invoice Management System):',
        body: 'Buyers can accept, reject or keep supplier invoices pending. Auto-populated ITC in GSTR-3B now aligns strictly with IMS actions taken.',
      },
      {
        date: '11 Nov 2026',
        title: 'GSTR-1 Monthly Filing Closed:',
        body: 'October 2026 outward supplies closed on 11 Nov; amendments can be reported via GSTR-1A before filing GSTR-3B.',
      },
      {
        date: '1 Nov 2026',
        title: 'REG-01 & Rule 19 Overhaul:',
        body: 'One Person Company (OPC) is now a separate category, mandatory SEZ Entity ID, and instant automated approval for non-core amendments with OTP verification.',
      },
      {
        date: '28 Oct 2026',
        body: 'CBIC Circular 265/11/2026-GST clarifies GST treatment of used cars under margin scheme, sublimation paper, and seaweed bio-stimulants.',
      },
      {
        date: 'FY 2025-26 Live',
        body: 'GSTR-9 and GSTR-9C annual return utilities live on the GST portal ahead of the 31 December 2026 statutory cutoff.',
      },
    ],
    links: [
      { label: 'Official: GST portal →', href: 'https://www.gst.gov.in/', external: true },
      { label: 'GSTN advisories list (ICAI) →', href: 'https://idtc.icai.org/gstn-advisory.php', external: true },
      { label: 'Tool: GST late fee & interest calculator →', to: '/tools?tab=latefee' },
      { label: 'Blog: GSTR-3B Section 50 interest rules →', to: '/blog' },
    ],
  },
  {
    category: 'TDS',
    icon: 'card',
    iconColor: 'var(--purple-600)',
    items: [
      {
        date: '15 Nov 2026',
        title: 'Form 16A Distributed:',
        body: 'Deductors must furnish quarterly TDS certificates for Q2 (ended 30 Sep 2026) downloaded with digital signatures from TRACES.',
      },
      {
        date: '7 Nov 2026',
        title: 'October TDS/TCS Deposit:',
        body: 'Tax withheld in October 2026 deposited under Challan ITNS 281.',
      },
      {
        date: '30 Nov 2026',
        live: true,
        title: 'Challan-cum-Statement Form 26QB/26QC/26QD:',
        body: 'Deadline to deposit TDS on property purchases (1%), rent (>₹50k/month), and contractual work by individuals for October.',
      },
      {
        date: '19 Oct 2026',
        body: 'Notification 136/2026: No TDS on interest paid to qualifying holders of NDB Maharajah INR Bonds.',
      },
      {
        date: 'Ongoing',
        body: 'TRACES single-window online correction for PAN updates, short deduction, and challan matching without paper filings.',
      },
    ],
    links: [
      {
        label: 'News: weekly notifications summary →',
        href: 'https://taxguru.in/chartered-accountant/analysis-notifications-circulars-week-25th-october-2026.html',
        external: true,
      },
      { label: 'Tool: TDS rate & deduction calculator →', to: '/tools?tab=tds' },
    ],
  },
  {
    category: 'EPF',
    icon: 'users',
    iconColor: 'var(--accent)',
    items: [
      {
        date: '15 Nov 2026',
        title: 'October 2026 ECR Closed:',
        body: 'Monthly Provident Fund electronic challan and employer deposit for October 2026 closed on 15 November 2026.',
      },
      {
        date: '10 Nov 2026',
        title: 'Wage Ceiling Transition Guidelines:',
        body: 'EPFO circular clarifying employer liability and EPS pension contribution calculation following the statutory wage ceiling hike to ₹25,000.',
      },
      {
        date: 'Ongoing',
        title: 'Mandatory Face Authentication for New UAN:',
        body: 'Direct UAN allotment on the employer portal discontinued; new employees must authenticate via UMANG Aadhaar face recognition.',
      },
      {
        date: 'Ongoing',
        title: 'Mandatory E-Nomination:',
        body: 'Digital nominee declaration required under EPF Scheme 2026 for processing PF/EPS claims.',
      },
    ],
    links: [
      {
        label: 'News: ECR deadline extension →',
        href: 'https://www.scconline.com/blog/post/2026/10/15/epfo-ecr-deadline-september-2026-extended-31-october/',
        external: true,
      },
      {
        label: 'Guide: ECR and wage ceiling →',
        href: 'https://masllp.com/epfo-ecr-due-date-extended-september-2026-guide/',
        external: true,
      },
      { label: 'Blog: EPFO DSC setup & KYC approval →', to: '/blog' },
    ],
  },
  {
    category: 'ESI',
    icon: 'check',
    iconColor: 'var(--rose-600)',
    items: [
      {
        date: '15 Nov 2026',
        title: 'October 2026 ESI Contribution Closed:',
        body: 'Statutory contribution of 3.25% (employer) and 0.75% (employee) for October wages deposited on the ESIC portal.',
      },
      {
        date: '11–12 Nov 2026',
        title: 'ESI Half-Yearly Return Closed:',
        body: 'Return of contributions for the period April 2026 to September 2026 closed on ESIC employer portal.',
      },
      {
        date: 'Status as of 17 Nov 2026',
        title: 'Wage Ceiling Unchanged:',
        body: 'Monthly ESI wage ceiling remains ₹21,000 (₹25,000 for PwD). Employers must map gross wages as per the Code on Social Security definitions.',
      },
    ],
    links: [
      {
        label: 'Guide: ESIC wage ceiling 2026 →',
        href: 'https://hrtailor.com/esic-wage-ceiling-2026-employer-guide/',
        external: true,
      },
      {
        label: 'Guide: ESIC rates and applicability →',
        href: 'https://lexcomply.com/feeds/esic-applicability-contribution-rates',
        external: true,
      },
    ],
  },
];

export const DEADLINE_FILTERS = [
  { id: 'all', label: 'All Deadlines' },
  { id: 'itr', label: 'ITR' },
  { id: 'gst', label: 'GST' },
  { id: 'tds', label: 'TDS' },
  { id: 'epf', label: 'EPF' },
  { id: 'esi', label: 'ESI' },
];

export const DEADLINES = [
  { id: 'dl-1', type: 'tds', day: '7', sub: 'Sat', title: 'TDS/TCS deposit', tag: 'TDS', passed: true, desc: 'Tax deducted or collected in October 2026.' },
  { id: 'dl-2', type: 'gst', day: '10', sub: 'Tue', title: 'GSTR-7 and GSTR-8', tag: 'GST', passed: true, desc: 'GST TDS deductors and e-commerce operators, for October.' },
  { id: 'dl-3', type: 'gst', day: '11', sub: 'Wed', title: 'GSTR-1 (monthly)', tag: 'GST', passed: true, desc: 'Outward supplies for October.' },
  { id: 'dl-4', type: 'esi', day: '11–12', sub: 'Nov', title: 'ESI half-yearly return', tag: 'ESI', passed: true, desc: 'For April to September 2026.' },
  { id: 'dl-5', type: 'gst', day: '13', sub: 'Fri', title: 'GSTR-1 IFF, GSTR-5 and GSTR-6', tag: 'GST', passed: true, desc: 'Invoice furnishing facility for quarterly (QRMP) filers, non-resident taxpayers and input service distributors.' },
  { id: 'dl-6', type: 'epf', day: '15', sub: 'Sun', title: 'EPF ECR and payment', tag: 'EPF', passed: true, desc: 'Provident fund for October wages.' },
  { id: 'dl-7', type: 'esi', day: '15', sub: 'Sun', title: 'ESI contribution', tag: 'ESI', passed: true, desc: 'Employee and employer contributions for October wages.' },
  { id: 'dl-8', type: 'tds', day: '15', sub: 'Sun', title: 'TDS certificates', tag: 'TDS', passed: true, desc: 'Form 16A for the July to September 2026 quarter.' },
  { id: 'dl-9', type: 'gst', day: '20', sub: 'Fri', title: 'GSTR-3B (monthly)', tag: 'GST', urgentColor: '#DC2626', dueBadge: 'Due in 3 Days', desc: 'October return and net cash tax payment.' },
  { id: 'dl-10', type: 'itr', day: '21', sub: 'Sat', title: 'ITR for audit cases, AY 2026-27', tag: 'ITR', urgentColor: '#D97706', dueBadge: 'Due in 4 Days', desc: 'Extended from 31 Oct for taxpayers whose accounts are audited (CBDT Circular 07/2026).' },
  { id: 'dl-11', type: 'gst', day: '22/24', sub: 'Nov', title: 'GSTR-3B (quarterly, QRMP)', tag: 'GST', desc: 'For quarterly filers. The date is 22 or 24 Nov depending on the state.' },
  { id: 'dl-12', type: 'gst', day: '25', sub: 'Wed', title: 'GST PMT-06', tag: 'GST', desc: 'Monthly tax payment for October by QRMP taxpayers.' },
  { id: 'dl-13', type: 'gst', day: '28', sub: 'Sat', title: 'GSTR-11', tag: 'GST', desc: 'Statement of inward supplies by UIN holders.' },
  { id: 'dl-14', type: 'itr', day: '30', sub: 'Mon', title: 'ITR for transfer pricing cases, AY 2026-27', tag: 'ITR', desc: 'Also the master file (Form 3CEAA) for 2025-26.' },
  { id: 'dl-15', type: 'gst', day: '30', sub: 'Mon', title: 'Last date to claim FY 2025-26 input tax credit', tag: 'GST', desc: 'Section 16(4) of the CGST Act.' },
  { id: 'dl-16', type: 'tds', day: '30', sub: 'Mon', title: 'TDS challan-cum-statement (26QB/26QC/26QD)', tag: 'TDS', desc: 'For October property, rent, and individual contract deductions.' },
  { id: 'dl-sep', type: 'sep', label: '🗓️ Coming up in December 2026' },
  { id: 'dl-17', type: 'tds', day: '7', sub: 'Mon', title: 'TDS/TCS deposit', tag: 'TDS', desc: 'Tax deducted or collected in November 2026.' },
  { id: 'dl-18', type: 'itr', day: '15', sub: 'Tue', title: 'Advance tax, 3rd instalment', tag: 'ITR', desc: 'For those liable to pay advance tax.' },
];

export const FEATURED_VIDEOS = [
  {
    id: 'czeVIFp8Mj8',
    title: 'QRMP Challan Create & Payment Live GST Payment PMT-06',
    meta: 'GST Compliance • Official Guide',
  },
  {
    id: 'n1ULvQFPtcQ',
    title: 'TDS Late Payment Fee & Interest Section 201 & 234E',
    meta: 'TDS Filing • Penalties Explained',
  },
  {
    id: 'jw6PZ-D27DM',
    title: 'EPFO Latest New DSC Process for Approval of KYC',
    meta: 'PF Portal • Signer Utility',
  },
];
