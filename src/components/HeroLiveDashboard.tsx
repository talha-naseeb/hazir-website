'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/get-dictionary';

/**
 * Hero live dashboard — redesign of motion Idea #1
 * (Animated KPI Count-Ups + Calm Live Punch Stream, hazir-motion-ideas.html).
 * Glass navy card over the Riyadh skyline hero photo. Local preview only
 * until Talha approves for production.
 */

type BranchKey = 'riyadh' | 'jeddah' | 'dammam';

interface BranchData {
  total: number;
  present: number;
  leave: number;
  late: number;
}

const BRANCHES: Record<BranchKey, BranchData> = {
  riyadh: { total: 136, present: 128, leave: 6, late: 2 },
  jeddah: { total: 84, present: 76, leave: 5, late: 3 },
  dammam: { total: 57, present: 51, leave: 4, late: 2 },
};

const COPY = {
  en: {
    aria: "Preview of the Hazir admin dashboard showing today's attendance",
    today: 'Today',
    live: 'Live',
    branches: { riyadh: 'Riyadh HQ', jeddah: 'Jeddah Site', dammam: 'Dammam Field' } as Record<BranchKey, string>,
    present: 'Present',
    leave: 'On leave',
    late: 'Late',
    ofStaff: (n: number) => `of ${n} staff`,
    approvedToday: 'approved today',
    pastGrace: 'past grace window',
    feedTitle: 'Live branch activity',
    realtime: 'Real-time',
    feed: [
      { initials: 'SA', name: 'Sara Ahmed', action: 'checked in', status: 'Verified device', time: '08:02', tone: 'ok' },
      { initials: 'KM', name: 'Khaled Mansour', action: 'checked in', status: 'On site', time: '08:05', tone: 'ok' },
      { initials: 'LN', name: 'Lina Nasser', action: 'remote punch', status: 'Approved', time: '08:11', tone: 'info' },
      { initials: 'OA', name: 'Omar Ali', action: 'leave approved', status: 'HR', time: 'Sun–Tue', tone: 'warn' },
      { initials: 'FA', name: 'Fahad Alotaibi', action: 'checked in', status: 'Geofence ✓', time: '08:14', tone: 'ok' },
      { initials: 'NR', name: 'Noura Rahman', action: 'checked in', status: 'Verified device', time: '08:17', tone: 'ok' },
    ],
  },
  ar: {
    aria: 'معاينة للوحة تحكم حاضر تعرض حضور اليوم',
    today: 'اليوم',
    live: 'مباشر',
    branches: { riyadh: 'مقر الرياض', jeddah: 'موقع جدة', dammam: 'ميدان الدمام' } as Record<BranchKey, string>,
    present: 'حاضر',
    leave: 'في إجازة',
    late: 'متأخر',
    ofStaff: (n: number) => `من ${n} موظف`,
    approvedToday: 'معتمدة اليوم',
    pastGrace: 'بعد فترة السماح',
    feedTitle: 'نشاط الفرع المباشر',
    realtime: 'لحظي',
    feed: [
      { initials: 'س', name: 'سارة أحمد', action: 'سجلت الحضور', status: 'جهاز موثّق', time: '08:02', tone: 'ok' },
      { initials: 'خ', name: 'خالد منصور', action: 'سجل الحضور', status: 'في الموقع', time: '08:05', tone: 'ok' },
      { initials: 'ل', name: 'لينا ناصر', action: 'بصمة عن بُعد', status: 'معتمدة', time: '08:11', tone: 'info' },
      { initials: 'ع', name: 'عمر علي', action: 'إجازة معتمدة', status: 'الموارد البشرية', time: 'الأحد–الثلاثاء', tone: 'warn' },
      { initials: 'ف', name: 'فهد العتيبي', action: 'سجل الحضور', status: 'النطاق الجغرافي ✓', time: '08:14', tone: 'ok' },
      { initials: 'ن', name: 'نورة الرحمن', action: 'سجلت الحضور', status: 'جهاز موثّق', time: '08:17', tone: 'ok' },
    ],
  },
} as const;

function useCountUp(target: number, reduced: boolean) {
  const [value, setValue] = useState(reduced ? target : 0);
  const fromRef = useRef(0);
  useEffect(() => {
    if (reduced) {
      setValue(target);
      fromRef.current = target;
      return;
    }
    const from = fromRef.current;
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(from + (target - from) * eased);
      setValue(current);
      fromRef.current = current;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return value;
}

export default function HeroLiveDashboard({ lang }: { lang: Locale }) {
  const copy = COPY[lang === 'ar' ? 'ar' : 'en'];
  const [branch, setBranch] = useState<BranchKey>('riyadh');
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [feedOffset, setFeedOffset] = useState(0);
  const data = BRANCHES[branch];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => setFeedOffset((o) => o + 1), 4000);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  const present = useCountUp(data.present, reduced);
  const leave = useCountUp(data.leave, reduced);
  const late = useCountUp(data.late, reduced);

  const tiles = [
    { key: 'present', value: present, label: copy.present, sub: copy.ofStaff(data.total), pct: Math.round((data.present / data.total) * 100), icon: '✓' },
    { key: 'leave', value: leave, label: copy.leave, sub: copy.approvedToday, pct: Math.round((data.leave / data.total) * 100), icon: '▦' },
    { key: 'late', value: late, label: copy.late, sub: copy.pastGrace, pct: Math.round((data.late / data.total) * 100), icon: '◷' },
  ];

  const branchSeed = branch === 'jeddah' ? 2 : branch === 'dammam' ? 4 : 0;
  const visibleFeed = Array.from({ length: 4 }, (_, i) => {
    const item = copy.feed[(branchSeed + feedOffset + i) % copy.feed.length];
    return { ...item, slot: feedOffset + i };
  });

  return (
    <div
      className="hero-live"
      role="img"
      aria-label={copy.aria}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-live-head">
        <div className="hero-live-title">
          <img src="/brand/hazir-icon.png" alt="" aria-hidden="true" width={26} height={26} />
          <strong>{copy.today} · {copy.branches[branch]}</strong>
        </div>
        <span className="hero-live-pill"><i aria-hidden="true" />{copy.live}</span>
      </div>

      <div className="hero-live-branches" role="tablist" aria-label={copy.feedTitle}>
        {(Object.keys(BRANCHES) as BranchKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={branch === key}
            className={branch === key ? 'hero-live-branch active' : 'hero-live-branch'}
            onClick={() => { setBranch(key); setFeedOffset(0); }}
          >
            {copy.branches[key]}
          </button>
        ))}
      </div>

      <div className="hero-live-kpis">
        {tiles.map((tile) => (
          <div className={`hero-live-kpi kpi-${tile.key}`} key={tile.key}>
            <div className="hero-live-kpi-top">
              <span className="hero-live-kpi-icon" aria-hidden="true">{tile.icon}</span>
              <span className="hero-live-kpi-pct">{tile.pct}%</span>
            </div>
            <b>{tile.value}</b>
            <span className="hero-live-kpi-label">{tile.label}</span>
            <span className="hero-live-kpi-sub">{tile.sub}</span>
            <span className="hero-live-kpi-bar" aria-hidden="true">
              <span style={{ width: `${Math.max(4, tile.pct)}%` }} />
            </span>
          </div>
        ))}
      </div>

      <div className="hero-live-feed">
        <div className="hero-live-feed-head">
          <span>{copy.feedTitle} · {copy.branches[branch]}</span>
          <span className="hero-live-realtime"><i aria-hidden="true" />{copy.realtime}</span>
        </div>
        <ul className="hero-live-feed-list">
          {visibleFeed.map((row, i) => (
            <li className={i === 0 && !reduced ? 'hero-live-row new-in' : 'hero-live-row'} key={row.slot}>
              <span className="hero-live-avatar" aria-hidden="true">{row.initials}</span>
              <span className="hero-live-meta">
                <strong>{row.name}</strong>
                <small>{row.action}</small>
              </span>
              <span className={`hero-live-chip tone-${row.tone}`}>{row.status}</span>
              <span className="hero-live-time">{row.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
