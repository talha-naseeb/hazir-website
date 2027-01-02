// English dictionary — every user-visible string on the marketing page.
// Source of truth for copy: ../website/index.html (ported verbatim).
// The Dictionary type is derived from this object; ar.ts must match it.

export const en = {
  meta: {
    title: 'Hazir — Attendance, Leave & Payroll for Teams in the Gulf',
    description:
      'Hazir is the bilingual (English/Arabic) HR platform for attendance, leave, payroll and employee self-service — built for companies across Saudi Arabia and the Gulf.',
  },
  nav: {
    ariaLabel: 'Main',
    features: 'Features',
    how: 'How it works',
    pricing: 'Pricing',
    demo: 'Book a demo',
    login: 'Log in',
    langLabel: 'العربية',
  },
  hero: {
    badge: 'Bilingual HR platform · English & العربية',
    titlePre: 'Attendance, leave & payroll — ',
    titleAccent: 'one calm workspace',
    titlePost: ' for your whole company.',
    lede: 'Hazir gives your team a mobile app for punching in, requesting leave and viewing payslips, and gives HR one panel for everything else — branches, shifts, approvals, documents and WPS-ready payroll.',
    ctaDemo: 'Book a live demo',
    ctaFeatures: 'Explore features',
    points: [
      'GPS & device-verified punches',
      'Works offline, syncs later',
      'Set up in days, not months',
    ],
    mock: {
      ariaLabel: "Preview of the Hazir admin dashboard showing today's attendance",
      heading: 'Today at Riyadh HQ',
      live: 'Live',
      stats: [
        { value: '128', label: 'Present' },
        { value: '6', label: 'On leave' },
        { value: '2', label: 'Late' },
      ],
      rows: [
        { initials: 'SA', sand: false, text: 'Sara Ahmed — checked in', status: 'Verified device', time: '08:02' },
        { initials: 'KM', sand: true, text: 'Khaled Mansour — checked in', status: 'On site', time: '08:05' },
        { initials: 'LN', sand: false, text: 'Lina Nasser — remote punch', status: 'Approved', time: '08:11' },
        { initials: 'OA', sand: true, text: 'Omar Ali — leave approved', status: 'HR', time: 'Sun–Tue' },
      ],
    },
  },
  features: {
    kicker: 'Features',
    title: 'Everything HR runs on, in one place',
    sub: 'One shared panel for HR and managers, one mobile app for every employee — your data stays separated per company, branch and role.',
    items: [
      {
        icon: '◎',
        title: 'Verified attendance',
        text: "Punches are signed by the employee's enrolled device with replay protection, GPS and shift windows — and they queue offline and sync when the connection returns.",
      },
      {
        icon: '☰',
        title: 'Leave & approvals',
        text: 'Employees request leave in the app; managers approve in one step, or manager-then-HR in two. Balances and public holidays are handled automatically.',
      },
      {
        icon: '﷼',
        title: 'Payroll & WPS',
        text: 'Monthly payroll runs with allowances, deductions and claims, plus WPS file export for Saudi banks. Payslips land in the employee app.',
      },
      {
        icon: '▤',
        title: 'Documents & expiry alerts',
        text: 'Contracts, IDs and certificates stored per employee, with automatic alerts 60, 30, 7 and 1 day before anything expires.',
      },
      {
        icon: '✦',
        title: 'AI copilot',
        text: "Ask questions about your own HR data in plain language — headcount, who's on leave, pending approvals — and get answers in seconds.",
      },
      {
        icon: 'ع',
        title: 'Fully bilingual',
        text: 'Every screen in English and Arabic with proper right-to-left layout — in the admin panel and the employee app alike.',
      },
    ],
  },
  how: {
    kicker: 'How it works',
    title: 'From demo to first punch in days',
    sub: 'Onboarding follows a simple flow — we set up your workspace, your HR team takes it from there.',
    steps: [
      {
        label: 'STEP 1',
        title: 'Book a demo',
        text: 'See the panel and the app live, with your own scenarios — branches, shifts and approvals.',
      },
      {
        label: 'STEP 2',
        title: 'We create your workspace',
        text: 'Your company workspace and your HR admin account are created for you. Your data is yours alone.',
      },
      {
        label: 'STEP 3',
        title: 'HR adds employees',
        text: 'Add or import your people, set branches and shifts, and invite everyone to the app.',
      },
      {
        label: 'STEP 4',
        title: 'Team punches in',
        text: 'Employees enrol their device once and start punching in — on site, remote, or offline.',
      },
    ],
  },
  pricing: {
    kicker: 'Pricing',
    title: 'Transparent plans that grow with your headcount',
    sub: 'Clear per-employee pricing in SAR (AED equivalent available). Every plan includes the mobile app, bilingual EN/AR RTL interface, and unlimited branches.',
    pilotBanner:
      'Start with a free 15-day pilot in one department — zero setup fee. Pay only after you run a clean attendance week and WPS payroll export.',
    plans: [
      {
        tag: '',
        featured: false,
        name: 'Business Starter',
        price: 'SAR 15',
        priceUnit: '/ employee / month',
        pilotNote: 'Indicative · up to 10 seats · ~AED 15 eq.',
        forWhom: 'For small teams getting off spreadsheets — up to 10 seats included.',
        features: [
          'Verified attendance & shifts',
          'Leave requests & 2-stage approvals',
          'Employee self-service mobile app',
          'Document vault & HR reports export',
        ],
        cta: 'Start 15-day pilot',
      },
      {
        tag: 'Most popular',
        featured: true,
        name: 'Business Growth',
        price: 'SAR 25',
        priceUnit: '/ employee / month',
        pilotNote: 'Indicative · 11–50 seats · ~AED 25 eq.',
        forWhom: 'For growing Gulf companies — up to 50 seats with full Saudi payroll.',
        features: [
          'Everything in Starter',
          'Monthly payroll runs, GOSI & Mudad WPS export',
          'Expense claims & 60/30/7/1d expiry alerts',
          'AI HR copilot (EN & AR)',
          'Full HR Reports Center (CSV & PDF)',
        ],
        cta: 'Start Growth pilot',
      },
      {
        tag: '',
        featured: false,
        name: 'Enterprise',
        price: 'Custom',
        priceUnit: '50–500+ seats · volume tiers',
        pilotNote: 'Annual billing · dedicated onboarding & DPA',
        forWhom: 'For large or multi-entity groups — custom seat tiers and governance.',
        features: [
          'Everything in Growth',
          'Custom approval policies & multi-branch controls',
          'Enterprise SSO (Microsoft Entra ID)',
          'Priority Arabic/English SLA & DPA',
        ],
        cta: 'Talk to sales',
      },
    ],
  },
  demo: {
    kicker: 'Book a demo',
    title: 'See Hazir with your own team in mind',
    sub: "Tell us a little about your company and we'll arrange a short live demo — panel, app, payroll and all — at a time that suits you (Asia/Riyadh friendly hours).",
    points: ['No commitment', 'English or Arabic', '30 minutes'],
    form: {
      nameLabel: 'Full name',
      namePlaceholder: 'Your name',
      emailLabel: 'Work email',
      emailPlaceholder: 'you@company.com',
      companyLabel: 'Company',
      companyPlaceholder: 'Company name',
      sizeLabel: 'Team size',
      sizeOptions: ['1–10', '11–50', '51–200', '200+'],
      notesLabel: 'What should we focus on? (optional)',
      notesPlaceholder: 'e.g. multi-branch attendance, payroll, replacing spreadsheets…',
      submit: 'Request my demo',
      note: 'Demo requests from this page are confirmed on screen; our team follows up by email.',
      success: "Thanks — your demo request has been received. We'll be in touch shortly.",
    },
  },
  footer: {
    ariaLabel: 'Footer',
    features: 'Features',
    pricing: 'Pricing',
    demo: 'Book a demo',
    langLabel: 'العربية',
    clientLogin: 'Client login',
    getApp: 'Get the app',
    copyright: '© 2026 Hazir. Attendance, leave & payroll for teams in the Gulf.',
  },
};

export type Dictionary = typeof en;
