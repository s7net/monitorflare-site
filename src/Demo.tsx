import { useEffect, useState } from 'react';

const BARS = 72;
const fa = (n: number) => n.toLocaleString('fa-IR');

/** Sample services: where in the last 24 hours each was slow or down, and its answer time. */
const SERVICES: { name: string; slow: number[]; down?: number[]; ms: number }[] = [
  { name: 'Website', slow: [48], ms: 118 },
  { name: 'Payments API', slow: [33, 49], down: [48], ms: 204 },
  { name: 'Database', slow: [], ms: 12 },
  { name: 'Mail server', slow: [20], ms: 86 },
];
const CUT = 1;

/** What each step of the sample outage shows, and how long it stays before the next one. */
const STEPS = {
  up: { state: 'up', title: 'همه سرویس‌ها فعال‌اند', note: 'هر دقیقه یک چک', bar: '', next: null },
  check: { state: 'check', title: 'یک سرویس جواب نداد', note: 'پیش از هشدار، دوباره چک می‌شود', bar: 'y', next: ['down', 2200] },
  down: { state: 'down', title: 'یک سرویس قطع است', note: 'قطعی تأیید شد و هشدار رفت', bar: 'r', next: ['back', 4100] },
  back: { state: 'up', title: 'همه سرویس‌ها فعال‌اند', note: 'سرویس برگشت و خبرش هم رفت', bar: 'y', next: null },
} as const;

export function Demo() {
  const [step, setStep] = useState<keyof typeof STEPS>('up');
  const { state, title, note, bar, next } = STEPS[step];

  useEffect(() => {
    if (!next) return;
    const timer = setTimeout(() => setStep(next[0]), next[1]);
    return () => clearTimeout(timer);
  }, [next]);

  return (
    <div className="demo card" data-s={state}>
      <div className="head">
        <div className="state"><span className="dot" /><div role="status"><b>{title}</b><small>{note}</small></div></div>
        <button className="b s" type="button" disabled={next !== null} onClick={() => setStep('check')}>{step === 'back' ? 'دوباره امتحان کنید' : 'یک سرویس را قطع کنید'}</button>
      </div>
      <ul className="services">
        {SERVICES.map((s, row) => {
          const now = row === CUT ? bar : '';
          return (
            <li key={s.name}>
              <div className="name" dir="ltr"><span className={`dot ${now}`} /><b>{s.name}</b><small dir="rtl">{now === 'r' ? 'قطع' : `${fa(s.ms)} میلی‌ثانیه`}</small></div>
              <div className="bars" aria-hidden="true">
                {Array.from({ length: BARS }, (_, i) => <i key={i} className={i === BARS - 1 ? now : s.down?.includes(i) ? 'r' : s.slow.includes(i) ? 'y' : ''} />)}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="ends"><span dir="rtl">۲۴ ساعت پیش</span><span>اکنون</span></div>
    </div>
  );
}
