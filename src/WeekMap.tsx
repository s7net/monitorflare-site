import { useState, type CSSProperties } from 'react';

const DAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const HOURS = 12;
const fa = (n: number) => n.toLocaleString('fa-IR');

/** Minutes of outage in the sample week, by day and two-hour column. */
const DOWN: Record<string, number> = { '1-4': 3, '3-7': 38, '3-8': 12, '5-2': 4 };
const color = (minutes = 0) => (minutes > 20 ? 'r' : minutes > 10 ? 'o' : minutes ? 'y' : '');

export function WeekMap() {
  const [at, setAt] = useState('3-7');
  const [day, column] = at.split('-').map(Number);
  const minutes = DOWN[at];
  return (
    <div className="week" aria-hidden="true">
      <p><b>{DAYS[day]}، ساعت {fa(column * 2)} تا {fa(column * 2 + 2)}</b><span>{minutes ? `${fa(minutes)} دقیقه قطعی` : 'بدون قطعی'}</span></p>
      {DAYS.map((name, d) => (
        <div key={name} className="day">
          <span>{name}</span>
          {Array.from({ length: HOURS }, (_, h) => {
            const id = `${d}-${h}`;
            return <i key={id} className={`${color(DOWN[id])} ${id === at ? 'on' : ''}`} style={{ '--n': d + h } as CSSProperties} onPointerEnter={() => setAt(id)} />;
          })}
        </div>
      ))}
      <div className="day hours"><span />{Array.from({ length: HOURS }, (_, h) => <small key={h}>{h % 3 ? '' : fa(h * 2)}</small>)}</div>
    </div>
  );
}
