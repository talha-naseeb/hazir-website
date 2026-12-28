'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/get-dictionary';

/* Dark-mode motion sections (local preview, 2026-12-29)
   Ideas 2–7 from docs/hazir-motion-ideas.html + HR-desk pocket redesign.
   Idea 6 = cursor border-sheen on cards (no top scroll bar). */

const T = {
  en: {
    geoK: 'Verified Attendance', geoH: 'Clock-in you can trust, anywhere in the Gulf.',
    geoS: 'GPS geofence, device attestation and mock-location checks run in under a second — before the punch is accepted.',
    inside: 'Inside fence', outside: 'Outside fence',
    checks: [['GPS location', 'Riyadh HQ · 42 m from gate'], ['Device attestation', 'Registered phone · biometric OK'], ['Mock location', 'No spoofing detected']],
    pass: 'Verified', fail: 'Needs review', distIn: '42 m · inside 150 m fence', distOut: '640 m · outside 150 m fence', checkOut: 'Riyadh HQ · 640 m from gate',
    payK: 'Payroll & WPS', payH: 'From thumbprint to WPS, one calm pipeline.',
    payS: 'Verified attendance flows into approvals and a WPS-ready salary file — no spreadsheets, no month-end scramble.',
    steps: ['Punch-In', 'Leave Ledger', 'Claims', 'Anomaly Guard', 'WPS & Payslips'],
    roleK: 'Every Role', roleH: 'One app, tuned for every seat.',
    roleS: 'Employees, managers, HR and admins each see exactly their desk — nothing more, nothing missing.',
    roles: [
      ['Employee', 'Clock in, request leave, see payslips.', ['Geo clock-in', 'Leave balance 14 days', 'Payslip ready']],
      ['Manager', 'Approve in one tap, see who is in.', ['3 approvals waiting', 'Team present 18/20', 'Shift gaps flagged']],
      ['HR', 'Policies, documents and payroll control.', ['Iqama expiries tracked', 'WPS run locked', 'Claims reviewed']],
      ['Admin', 'Workspaces, branches and audit trail.', ['4 branches live', 'Seats 128/150', 'Audit log sealed']],
    ],
    claimK: 'Privacy by Design', claimH: 'Sensitive claims go direct to HR.',
    claimS: 'Medical and personal claims bypass the line manager entirely. Only HR sees the details — trust, built in.',
    claim: 'Medical claim · SAR 450', emp: 'Employee', mgr: 'Manager', hr: 'HR only', send: 'Send claim', sent: 'Delivered to HR · manager not notified',
    sheenK: 'Atmospheric Polish', sheenH: 'Quiet details, premium feel.',
    sheenS: 'Move your cursor over the cards — a soft border sheen follows, Linear-style. No noise, no gimmicks.',
    sheenCards: [['Geofence', '150 m smart fences'], ['WPS-ready', 'KSA & UAE files'], ['Bilingual', 'English · العربية RTL'], ['Audit-sealed', 'Every action logged']],
    pocketK: 'Employee Mobile App',
    pocketH: 'Your entire HR desk in every employee’s pocket.',
    pocketS: 'Native English & Arabic RTL, Light & Dark modes, geo-verified clock-in, leave balances, and one-tap manager approvals — built for teams on the move.',
    flip: 'Flip language & theme', clock: 'Clock in', present: 'Hazir ✓ 8:59 AM', leave: 'Leave balance', days: '14 days', approve: 'Approve', waiting: '3 approvals waiting',
  },
  ar: {
    geoK: 'حضور موثّق', geoH: 'تسجيل حضور موثوق، في أي مكان بالخليج.',
    geoS: 'نطاق جغرافي وتوثيق الجهاز وكشف المواقع الوهمية في أقل من ثانية — قبل قبول البصمة.',
    inside: 'داخل النطاق', outside: 'خارج النطاق',
    checks: [['الموقع الجغرافي', 'المقر الرئيسي · ٤٢ م من البوابة'], ['توثيق الجهاز', 'هاتف مسجل · بصمة سليمة'], ['المواقع الوهمية', 'لا يوجد تلاعب']],
    pass: 'موثّق', fail: 'يحتاج مراجعة', distIn: '٤٢ م · داخل نطاق ١٥٠ م', distOut: '٦٤٠ م · خارج نطاق ١٥٠ م', checkOut: 'المقر الرئيسي · ٦٤٠ م من البوابة',
    payK: 'الرواتب وحماية الأجور', payH: 'من البصمة إلى ملف حماية الأجور، بسلاسة.',
    payS: 'الحضور الموثّق يتدفق إلى الموافقات وملف رواتب جاهز — بلا جداول وبلا فوضى نهاية الشهر.',
    steps: ['البصمة', 'سجل الإجازات', 'المطالبات', 'حارس الشذوذ', 'الأجور والقسائم'],
    roleK: 'لكل دور', roleH: 'تطبيق واحد، مصمم لكل مقعد.',
    roleS: 'الموظف والمدير والموارد البشرية والمشرف — كلٌّ يرى مكتبه بالضبط.',
    roles: [
      ['الموظف', 'سجّل الحضور واطلب الإجازة وشاهد قسيمتك.', ['حضور بالموقع', 'رصيد إجازة ١٤ يوم', 'القسيمة جاهزة']],
      ['المدير', 'وافق بضغطة وشاهد فريقك.', ['٣ موافقات بانتظارك', 'الحاضرون ١٨/٢٠', 'فجوات مناوبات']],
      ['الموارد البشرية', 'سياسات ومستندات وتحكم بالرواتب.', ['تتبع انتهاء الإقامات', 'مسير الرواتب مقفل', 'مطالبات مراجعة']],
      ['المشرف', 'مساحات وفروع وسجل تدقيق.', ['٤ فروع نشطة', 'المقاعد ١٢٨/١٥٠', 'سجل مختوم']],
    ],
    claimK: 'الخصوصية بالتصميم', claimH: 'المطالبات الحساسة تصل للموارد البشرية مباشرة.',
    claimS: 'المطالبات الطبية والشخصية تتجاوز المدير تماماً. الموارد البشرية فقط ترى التفاصيل.',
    claim: 'مطالبة طبية · ٤٥٠ ر.س', emp: 'الموظف', mgr: 'المدير', hr: 'الموارد البشرية فقط', send: 'إرسال المطالبة', sent: 'وصلت للموارد البشرية · المدير لم يُبلَّغ',
    sheenK: 'لمسات راقية', sheenH: 'تفاصيل هادئة، إحساس فاخر.',
    sheenS: 'حرّك المؤشر فوق البطاقات — لمعة حدود ناعمة تتبعك. بلا ضجيج.',
    sheenCards: [['النطاق الجغرافي', 'نطاقات ذكية ١٥٠ م'], ['حماية الأجور', 'ملفات السعودية والإمارات'], ['ثنائي اللغة', 'العربية · English'], ['سجل مختوم', 'كل إجراء موثّق']],
    pocketK: 'تطبيق الموظفين على الجوال',
    pocketH: 'مكتب الموارد البشرية بالكامل في جيب كل موظف.',
    pocketS: 'دعم أصلي للعربية والإنجليزية، الوضع الفاتح والداكن، حضور موثّق بالموقع الجغرافي، أرصدة الإجازات، وموافقات فورية للمديرين بضغطة واحدة.',
    flip: 'بدّل اللغة والمظهر', clock: 'تسجيل الحضور', present: 'حاضر ✓ ٨:٥٩ ص', leave: 'رصيد الإجازة', days: '١٤ يوم', approve: 'موافقة', waiting: '٣ موافقات بانتظارك',
  },
} as const;

function sheen(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function MotionSections({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [inside, setInside] = useState(true);
  const [step, setStep] = useState(0);
  const [role, setRole] = useState(0);
  const [sent, setSent] = useState(true);
  const [routeMode, setRouteMode] = useState<'standard'|'private'>('standard');
  const [routePhase, setRoutePhase] = useState(0);
  const [routeRun, setRouteRun] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced.current) { setStep(4); return; }
    const id = setInterval(() => setStep((s) => (s + 1) % 5), 1600);
    return () => clearInterval(id);
  }, []);

  const runClaim = (mode: 'standard' | 'private') => {
    setRouteMode(mode); setSent(true); setRoutePhase(0); setRouteRun((r) => r + 1);
  };

  // Claim routing auto-flow: alternate petrol (standard) and medical (private) forever.
  useEffect(() => {
    if (reduced.current) { setRoutePhase(2); return; }
    const t1 = setTimeout(() => setRoutePhase(1), 1150);
    const t2 = setTimeout(() => setRoutePhase(2), 2300);
    const t3 = setTimeout(() => runClaim(routeMode === 'standard' ? 'private' : 'standard'), 4800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeRun]);

  return (
    <>
      {/* 2 — Geofence */}
      <section id="motion-geofence" className="section dark-motion">
        <div className="wrap dm-grid">
          <div>
            <p className="kicker">{t.geoK}</p><h2>{t.geoH}</h2><p className="sub">{t.geoS}</p>
            <div className="dm-pills" role="tablist" aria-label="Geofence state">
              <button className={inside ? 'on' : ''} onClick={() => setInside(true)}>{t.inside}</button>
              <button className={!inside ? 'on' : ''} onClick={() => setInside(false)}>{t.outside}</button>
            </div>
            <div className="dm-checks">
              {t.checks.map(([a, b], i) => (
                <div key={a} className={`dm-check sheen ${inside || i > 0 ? 'pass' : 'fail'}`} onMouseMove={sheen}>
                  <div><strong>{a}</strong><small>{i === 0 && !inside ? t.checkOut : b}</small></div>
                  <span>{inside || i > 0 ? `✓ ${t.pass}` : `! ${t.fail}`}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`dm-map sheen ${inside ? '' : 'out'}`} onMouseMove={sheen} aria-hidden="true">
            <svg viewBox="0 0 420 320">
              <rect width="420" height="320" fill="#0a192e"/>
              {[[18,18,86,54],[122,14,70,62],[300,16,100,52],[16,210,92,44],[318,214,86,46],[24,268,120,36],[286,272,116,34]].map(([x,y,w,h],i)=><rect key={i} x={x} y={y} width={w} height={h} rx="6" className="dm-block"/>)}
              <rect x="330" y="96" width="72" height="52" rx="10" className="dm-park"/>
              <path d="M0 96 H420 M0 196 H420 M108 0 V320 M210 0 V320 M312 0 V320" className="dm-road-major"/>
              <path d="M0 150 C120 138 300 168 420 146 M54 0 C70 110 44 220 62 320 M366 0 C350 120 378 220 360 320" className="dm-road-minor"/>
              <path d="M0 96 H420 M0 196 H420 M108 0 V320 M210 0 V320 M312 0 V320" className="dm-road-dash"/>
              <text x="18" y="90" className="dm-map-label">Olaya St</text>
              <text x="320" y="188" className="dm-map-label">King Fahd Rd</text>
              <text x="338" y="126" className="dm-map-label park">Park</text>
              <text x="24" y="40" className="dm-map-label">Al Olaya</text>
              <circle cx="210" cy="146" r="88" className="dm-fence" />
              <g className="dm-hq-pin"><rect x="192" y="112" width="36" height="44" rx="6"/><path d="M200 124h7M200 134h7M215 124h5M215 134h5M200 144h7"/><text x="210" y="172" textAnchor="middle" className="dm-hq-label">HQ</text></g>
              <g className="dm-emp" style={{ transform: inside ? 'translate(252px,182px)' : 'translate(368px,66px)' }}>
                <path d="M0 18 C-13 4 -16 -4 -16 -10 A16 16 0 1 1 16 -10 C16 -4 13 4 0 18Z" className="dm-user-pin"/>
                <circle cy="-11" r="5.5" className="dm-user-head"/><path d="M-7 2 C-5 -3 5 -3 7 2" className="dm-user-body"/>
              </g>
            </svg>
            <span className="dm-map-chip">◎ {inside ? t.distIn : t.distOut}</span>
            <span className="dm-map-live"><i/>GPS · Riyadh</span>
          </div>
        </div>
      </section>

      {/* 3 — Payroll pipeline */}
      <section id="motion-payroll" className="section dark-motion alt">
        <div className="wrap dm-center">
          <p className="kicker">{t.payK}</p><h2>{t.payH}</h2><p className="sub dm-sub-c">{t.payS}</p>
          <div className="dm-pipe">
            {t.steps.map((s, i) => (
              <div key={s} className="dm-pipe-wrap">
                {i > 0 && <div className={`dm-conn ${step >= i ? 'on' : ''}`} aria-hidden="true" />}
                <button className={`dm-node ${step === i ? 'active' : ''} ${step > i ? 'done' : ''}`} onClick={() => setStep(i)} aria-label={s}>
                  <span className="dm-node-ico">{i === 0 && step === 0 && <i className="dm-scan" />}{[<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M18 4C11.4 4 6 9.4 6 16v3"/><path d="M30 19v-3c0-4.2-2.2-7.9-5.5-10"/><path d="M10 18v-2c0-4.4 3.6-8 8-8s8 3.6 8 8v5c0 2.5-.6 5-1.7 7.2"/><path d="M14 18v-2c0-2.2 1.8-4 4-4s4 1.8 4 4v5c0 3.3-1.2 6.4-3.3 8.8"/><path d="M18 16v6c0 3.6-1.4 7-3.8 9.5"/><path d="M10 22c0 2.8-.9 5.5-2.5 7.7"/><path d="M14 21.5c0 2.9-.8 5.7-2.2 8.2"/></svg>,<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 15 2 2 4-4"/></svg>,<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21V3Z"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="12" y2="16"/></svg>,<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 5 6v6c0 4.5 3.1 7.9 7 9 3.9-1.1 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>,<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="8" cy="15" r="1"/><line x1="12" y1="15" x2="17" y2="15"/></svg>][i]}<em className="dm-check-dot">✓</em></span>
                  <span>{s}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Role tabs */}
      <section id="motion-roles" className="section dark-motion">
        <div className="wrap dm-center">
          <p className="kicker">{t.roleK}</p><h2>{t.roleH}</h2><p className="sub dm-sub-c">{t.roleS}</p>
          <div className="dm-tabs" role="tablist">
            <span className="dm-tab-pill" style={{ transform: `translateX(${role * 100}%)` }} aria-hidden="true" />
            {t.roles.map(([name], i) => (
              <button key={name} role="tab" aria-selected={role === i} className={role === i ? 'on' : ''} onClick={() => setRole(i)}>{name}</button>
            ))}
          </div>
          <div className="dm-role-card sheen" onMouseMove={sheen} key={role}>
            <h3>{t.roles[role][0]}</h3><p>{t.roles[role][1]}</p>
            <div className="dm-role-chips">{(t.roles[role][2] as readonly string[]).map((c) => <span key={c}>✓ {c}</span>)}</div>
          </div>
        </div>
      </section>

      {/* 5 — Claim routing (gallery Demo 5) */}
      <section id="motion-claims" className="section dark-motion alt">
        <div className="wrap">
          <div className="dm-center">
            <p className="kicker">{t.claimK}</p><h2>{t.claimH}</h2><p className="sub dm-sub-c">{t.claimS}</p>
            <div className="dm-route-actions">
              <button className="btn" onClick={() => runClaim('standard')}>Run Petrol Claim</button>
              <button className="btn btn-gold" onClick={() => runClaim('private')}>Run Medical Claim (Private)</button>
            </div>
          </div>
          <div className={`dm-route-stage sheen ${routeMode} phase-${routePhase}`} onMouseMove={sheen}>
            <div className="dm-route-legend">
              <span>{routeMode === 'private' ? 'Private path: Employee → HR Admin (manager shielded)' : 'Standard path: Employee → Direct Manager → HR Admin'}</span>
              <span className={`dm-route-pill ${routeMode}`}>{routeMode === 'private' ? 'Private Route' : 'Standard Route'}</span>
            </div>
            <svg key={routeRun} className="dm-route-svg" viewBox="0 0 900 300" preserveAspectRatio="none" aria-hidden="true">
              <path d="M240 188 H368" pathLength={100} className="dm-track base"/>
              <path d="M531 188 H659" pathLength={100} className="dm-track base"/>
              <path d="M159 116 C300 10 600 10 741 116" pathLength={100} className="dm-track base arc-base"/>
              <path d="M240 188 H368" pathLength={100} className="dm-track draw std draw-1"/>
              <path d="M531 188 H659" pathLength={100} className="dm-track draw std draw-2"/>
              <path d="M159 116 C300 10 600 10 741 116" pathLength={100} className="dm-track draw arc draw-arc"/>
            <circle cx="159" cy="116" r="4" className="dm-route-end"/><circle cx="741" cy="116" r="4" className="dm-route-end"/></svg>
            <div className="dm-route-nodes">
              <div className="dm-r-node"><div className="dm-r-ico"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></svg></div><h4>{t.emp}</h4><small>Uploads receipt</small><span className="dm-r-badge ok">{routePhase >= 0 ? 'Sent ✓' : 'Ready'}</span></div>
              <div className={`dm-r-node ${routeMode === 'private' ? 'shielded' : ''}`}><div className="dm-r-ico"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/></svg></div><h4>{t.mgr}</h4><small>{routeMode === 'private' ? 'Shielded · sees nothing' : 'Stage 1 review'}</small><span className="dm-r-badge">{routeMode === 'private' ? 'Bypassed' : routePhase >= 1 ? 'Reviewed ✓' : 'Waiting…'}</span></div>
              <div className="dm-r-node"><div className="dm-r-ico"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4.5 3.1 7.9 7 9 3.9-1.1 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg></div><h4>{t.hr}</h4><small>Final check → Payroll</small><span className="dm-r-badge ok">{routePhase >= 2 ? 'Received ✓' : 'Waiting…'}</span></div>
            </div>
            {routePhase >= 2 && routeMode === 'private' && <p className="dm-sent dm-center">{t.sent}</p>}
          </div>
        </div>
      </section>
      {/* 6 — Cursor sheen */}
      <section id="motion-sheen" className="section dark-motion">
        <div className="wrap dm-center">
          <p className="kicker">{t.sheenK}</p><h2>{t.sheenH}</h2><p className="sub dm-sub-c">{t.sheenS}</p>
          <div className="dm-sheen-grid">
            {t.sheenCards.map(([a, b]) => (
              <div key={a} className="dm-sheen-card sheen" onMouseMove={sheen}><strong>{a}</strong><span>{b}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — HR desk pocket: two phones EN light / AR dark */}
      <section id="motion-pocket" className="section dark-motion alt">
        <div className="wrap dm-grid">
          <div>
            <p className="kicker">{t.pocketK}</p><h2>{t.pocketH}</h2><p className="sub">{t.pocketS}</p>
            <button className="btn btn-gold btn-lg" onClick={() => setFlipped((f) => !f)}>⇄ {t.flip}</button>
          </div>
          <div className="dm-phones" aria-hidden="true">
            {[0,1].map((slot) => {
              const arabic = flipped ? slot === 0 : slot === 1;
              const dark = arabic;
              return (
                <div key={`${slot}-${flipped}`} className={`dm-phone ${dark ? 'dark' : 'light'} slot-${slot}`} dir={arabic ? 'rtl' : 'ltr'}>
                  <div className="dm-phone-notch" />
                  <p className="dm-phone-brand">{arabic ? 'حاضر Hazir' : 'Hazir حاضر'}</p>
                  <p className="dm-phone-time">{arabic ? 'الموافقات' : '8:59 AM'}</p>
                  {arabic ? <><p className="dm-phone-ok">٣ موافقات بانتظارك</p><div className="dm-phone-btn">موافقة ✓</div></>
                          : <><div className="dm-phone-btn">Clock in</div><p className="dm-phone-ok">Hazir ✓ 8:59 AM</p></>}
                  <div className="dm-phone-row"><span>{arabic ? 'رصيد الإجازة' : 'Leave balance'}</span><b>{arabic ? '١٤ يوم' : '14 days'}</b></div>
                  <span className="dm-phone-tag">{arabic ? 'العربية · داكن' : 'English · Light'}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
