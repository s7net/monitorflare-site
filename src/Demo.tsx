import { useEffect, useState } from 'react';

const BARS = 72;
const SLOW = [33, 48, 49];

/** What each step of the sample outage shows, and how long it stays before the next one. */
const STEPS = {
  up: { state: 'up', title: 'همه سرویس‌ها فعال‌اند', note: 'هر دقیقه یک چک', bar: '', next: null },
  check: { state: 'check', title: 'API پرداخت جواب نداد', note: 'برای اطمینان دوباره چک می‌شود', bar: 'y', next: ['down', 2200] },
  down: { state: 'down', title: 'API پرداخت قطع است', note: 'قطعی تأیید شد و هشدار رفت', bar: 'r', next: ['back', 4100] },
  back: { state: 'up', title: 'همه سرویس‌ها فعال‌اند', note: 'API پرداخت برگشت', bar: 'y', next: null },
} as const;

export function Demo() {
  const [step, setStep] = useState<keyof typeof STEPS>('up');
  const { state, title, note, bar, next } = STEPS[step];

  useEffect(() => {
    if (!next) return;
    const timer = setTimeout(() => setStep(next[0]), next[1]);
    return () => clearTimeout(timer);
  }, [next]);

  const alerted = step === 'down' || step === 'back';
  return (
    <div className="demo" data-s={state}>
      <div className="card wall">
        <div className="head">
          <div className="state"><span className="dot" /><div role="status"><b>{title}</b><small>{note}</small></div></div>
          <div className="pct"><b>{alerted ? '۹۹٫۵۸٪' : '۹۹٫۷۱٪'}</b><small>آپتایم ۲۴ ساعت</small></div>
        </div>
        <div>
          <div className="bars" aria-hidden="true">
            {Array.from({ length: BARS }, (_, i) => <i key={i} className={i === BARS - 1 ? bar : SLOW.includes(i) ? 'y' : ''} />)}
          </div>
          <div className="ends"><span>اکنون</span><span>۲۴ ساعت پیش</span></div>
        </div>
        <div className="foot">
          <p>این نمونه است. یک سرویس را قطع کنید و ببینید چه اتفاقی می‌افتد.</p>
          <button className="b s" type="button" disabled={next !== null} onClick={() => setStep('check')}>{step === 'back' ? 'دوباره امتحان کنید' : 'قطع کردن سرویس'}</button>
        </div>
      </div>
      <div className="card chat">
        <p>تلگرام شما</p>
        <div className={`msg ${alerted ? 'on' : ''}`}><b>🔴 API پرداخت قطع شد</b><dl><dt>کد وضعیت</dt><dd>503</dd><dt>زمان پاسخ</dt><dd>842 ms</dd></dl></div>
        <div className={`msg ${step === 'back' ? 'on' : ''}`}><q>API پرداخت قطع شد</q><b>🟢 API پرداخت دوباره در دسترس است</b></div>
      </div>
    </div>
  );
}
