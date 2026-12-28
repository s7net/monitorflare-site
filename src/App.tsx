import { Demo } from './Demo';
import { Tour } from './Tour';
import { WeekMap } from './WeekMap';

const INSTALLER = 'https://installer.monitorflare.ir';
const REPO = 'https://github.com/s7net/MonitorFlare';
const NODE = 'https://github.com/s7net/monitorflare-node';

const FACTS = [
  ['هر ۱ دقیقه', 'یک چک برای هر سرویس'],
  ['۵ نوع چک', 'وب، پورت، DNS، پینگ جهانی و ضربان'],
  ['۳۰ روز', 'تاریخچه‌ی قطعی و سرعت'],
  ['۰ تومان', 'روی پلن رایگان کلادفلر'],
];

const FEATURES = [
  ['هر چیزی را چک می‌کند', 'آدرس وب با کد وضعیت، کلمه‌ی کلیدی و هدر دلخواه، پورت TCP، رکوردهای DNS، پینگ از کشورهای مختلف و کران‌جاب‌هایی که باید سر وقت اجرا شوند.'],
  ['همان‌جا که هستید خبر می‌دهد', 'تلگرام، دیسکورد، اسلک، وب‌هوک و اعلان مرورگر. متن پیام‌ها را خودتان می‌نویسید و تا وقتی سرویس قطع است می‌تواند یادآوری کند.'],
  ['حواسش به گواهی SSL هست', '۱۴، ۷، ۳ و ۱ روز قبل از انقضا یادآوری می‌کند.'],
  ['کاربرها هم باخبر می‌شوند', 'بازدیدکننده می‌تواند اعلان مرورگر یا فید RSS را روشن کند و نشان وضعیت را در سایت خودتان بگذارید.'],
  ['ظاهرش مال شماست', 'نام، لوگو، رنگ و دامنه‌ی خودتان، با تم روشن و تیره و اگر لازم شد CSS دلخواه.'],
  ['پشتیبان می‌گیرد', 'تنظیمات، سرویس‌ها و تاریخچه را در بازه‌ی دلخواه به تلگرام می‌فرستد و از همان فایل برمی‌گرداند.'],
  ['از داخل پنل به‌روز می‌شود', 'نسخه‌ی تازه با یک دکمه نصب می‌شود، یا خودکار.'],
];

const VOTES = [['Frankfurt', 'جواب نداد', false], ['Tehran', 'جواب نداد', false], ['Singapore', 'سالم', true]] as const;

/** Sample charts of one server; the points are heights from 0 to 100. */
const CHARTS = [
  { name: 'پردازنده', value: '۳۴٪', points: [22, 26, 24, 31, 28, 40, 62, 48, 35, 30, 33, 29, 38, 34] },
  { name: 'حافظه', value: '۶۱٪', points: [52, 53, 53, 55, 56, 56, 58, 60, 59, 60, 61, 60, 61, 61] },
  { name: 'شبکه', value: '۴۸ مگابیت', points: [18, 30, 24, 44, 38, 58, 50, 72, 54, 40, 46, 36, 52, 48] },
  { name: 'دیسک', value: '۴۷٪', points: [44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47] },
];

const QUESTIONS = [
  ['واقعاً رایگان است؟', 'بله. برنامه رایگان است و روی پلن رایگان کلادفلر هم اجرا می‌شود. اگر سرویس‌های خیلی زیادی دارید، در پنل فاصله‌ی چک را بیشتر کنید یا از پلن پولی Workers استفاده کنید.'],
  ['داده‌ها کجا ذخیره می‌شوند؟', 'در دیتابیس D1 حساب کلادفلر خودتان. چیزی روی سرور ما نگه داشته نمی‌شود.'],
  ['باید برنامه‌نویسی بلد باشم؟', 'نه. نصب‌کننده داخل مرورگر کار می‌کند و دیتابیس، آپلود برنامه و زمان‌بندی را خودش انجام می‌دهد. فقط یک توکن API کلادفلر لازم دارید.'],
  ['اگر سرور خودم قطع شود، صفحه‌ی وضعیت هم قطع می‌شود؟', 'نه. صفحه روی شبکه‌ی کلادفلر است و به سرور شما وابسته نیست.'],
  ['صفحه به انگلیسی هم هست؟', 'بله. بازدیدکننده زبان را از بالای صفحه عوض می‌کند و پنل هم دو زبان دارد.'],
];

function Chart({ name, value, points }: (typeof CHARTS)[number]) {
  const line = points.map((y, i) => `${(i / (points.length - 1)) * 300},${100 - y}`).join(' ');
  return (
    <div className="chart">
      <p><span>{name}</span><b>{value}</b></p>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
        <polygon points={`0,100 ${line} 300,100`} />
        <polyline points={line} />
      </svg>
    </div>
  );
}

export function App() {
  return (
    <>
      <header><div className="w">
        <a className="logo" href="#top" dir="ltr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12h4l3-8 5 16 3-8h5" /></svg>MonitorFlare</a>
        <nav aria-label="بخش‌های صفحه"><a href="#tour">نمای برنامه</a><a href="#features">امکانات</a><a href="#servers">سرورها</a><a href="#questions">سؤال‌ها</a><a href={REPO}>گیت‌هاب</a></nav>
        <a className="b p s" href={INSTALLER}>نصب رایگان</a>
      </div></header>

      <main id="top">
        <div className="hero w">
          <div className="intro">
          <div className="top">
            <h1>قبل از کاربرها بفهمید چه چیزی قطع شده</h1>
            <p className="soft">مانیتورفلر سرویس‌هایتان را تا هر یک دقیقه چک می‌کند، قطعی را خبر می‌دهد و برای کاربرها یک صفحه‌ی وضعیت فارسی می‌سازد. همه‌اش روی حساب کلادفلر خودتان.</p>
            <div className="acts"><a className="b p" href={INSTALLER}>شروع نصب</a><a className="b" href="#tour">دیدن برنامه</a></div>
          </div>
          <WeekMap />
          </div>
          <Demo />
          <dl className="facts">{FACTS.map(([n, text]) => <div key={n}><dt>{n}</dt><dd>{text}</dd></div>)}</dl>
        </div>

        <section id="tour" className="w">
          <div className="lead"><h2>صفحه‌ی وضعیت برای کاربرها، پنل برای شما</h2><p className="soft">هر دو فارسی و راست‌به‌چپ با تاریخ شمسی، و هر دو انگلیسی هم دارند.</p></div>
          <Tour />
        </section>

        <section className="w vote">
          <div>
            <h2>هشدار الکی نمی‌فرستد</h2>
            <p className="soft">یک خطای لحظه‌ای قطعی نیست. مانیتورفلر بعد از اولین خطا دوباره چک می‌کند و در پینگ جهانی از سه نقطه می‌پرسد. فقط وقتی بیشترشان بگویند قطع است، خبرتان می‌کند.</p>
            <p className="soft">سرورهای خودتان هم می‌توانند رأی بدهند و بار چک‌ها را از روی کلادفلر بردارند.</p>
          </div>
          <div className="card ballots">
            <ul>{VOTES.map(([place, answer, ok]) => <li key={place}><span className="name" dir="ltr"><span className={`dot ${ok ? '' : 'r'}`} /><b>{place}</b></span><span className="soft">{answer}</span></li>)}</ul>
            <p><b>۲ از ۳</b> می‌گویند قطع است، پس هشدار می‌رود</p>
          </div>
        </section>

        <section id="features" className="w">
          <div className="lead"><h2>از چک تا خبر دادن</h2></div>
          <div className="rows">{FEATURES.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}</div>
        </section>

        <section id="servers" className="w">
          <div className="srv">
            <div className="srv-top">
              <div><h2>داخل سرور را هم ببینید</h2><p>یک برنامه‌ی کوچک روی سرور نصب می‌کنید و همه‌چیزش در پنل نمودار می‌شود: هر هسته‌ی پردازنده، حافظه، دیسک‌ها، شبکه، دما، کانتینرها و پردازش‌های پرمصرف. اگر سرور قطع شود یا از حدی که تعیین کرده‌اید بگذرد، خبرتان می‌کند.</p></div>
              <a className="b" href={NODE}>نود مانیتورفلر</a>
            </div>
            <div className="charts" role="img" aria-label="نمونه‌ی نمودارهای یک سرور">{CHARTS.map((c) => <Chart key={c.name} {...c} />)}</div>
          </div>
        </section>

        <section id="install" className="w">
          <div className="lead"><h2>سه مرحله، داخل مرورگر</h2><p className="soft">سرور جدا لازم ندارد و داده‌ها در حساب خودتان می‌ماند.</p></div>
          <ol>
            <li><h3>۱. توکن بسازید</h3><p>در کلادفلر یک توکن API بسازید. نصب‌کننده دسترسی‌های لازم را نشان می‌دهد.</p></li>
            <li><h3>۲. نصب‌کننده را اجرا کنید</h3><p>دیتابیس را می‌سازد، برنامه را آپلود می‌کند و زمان‌بندی چک‌ها را روشن می‌کند.</p></li>
            <li><h3>۳. سرویس اضافه کنید</h3><p>وارد پنل شوید و آدرس اولین سرویس را بدهید. چک‌ها از همان‌جا شروع می‌شوند.</p></li>
          </ol>
          <a className="open card" href={INSTALLER}><span><b>باز کردن نصب‌کننده</b><small dir="ltr">installer.monitorflare.ir</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" /></svg></a>
        </section>

        <section id="questions" className="w ask">
          <h2>سؤال‌های رایج</h2>
          <div>{QUESTIONS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
      </main>

      <footer><div className="w"><span>مانیتورفلر، رایگان با کد روی گیت‌هاب</span><a href={INSTALLER}>نصب‌کننده</a><a href={REPO}>کد برنامه</a><a href={`${REPO}#readme`}>راهنما</a><a href={NODE}>نود سرور</a></div></footer>
    </>
  );
}
