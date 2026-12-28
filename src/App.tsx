import type { CSSProperties } from 'react';
import { Demo } from './Demo';

const fa = (n: number) => n.toLocaleString('fa-IR');
const USAGE: [string, number][] = [['پردازنده', 34], ['حافظه', 61], ['دیسک', 48], ['شبکه', 12]];

export function App() {
  return (
    <>
      <header><div className="w">
        <a className="logo" href="#top" dir="ltr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12h4l3-8 5 16 3-8h5"/></svg>MonitorFlare</a>
        <nav aria-label="بخش‌های صفحه"><a href="#features">امکانات</a><a href="#servers">سرورها</a><a href="#install">نصب</a></nav>
        <a className="b s" href="https://github.com/s7net/MonitorFlare">گیت‌هاب</a>
      </div></header>
      <main id="top">
      <div className="hero w">
        <div className="top">
          <h1>قبل از کاربرها بفهمید چه چیزی قطع شده</h1>
          <p className="soft">مانیتورفلر سرویس‌هایتان را تا هر یک دقیقه چک می‌کند، قطعی را در تلگرام خبر می‌دهد و برای کاربرها یک صفحه‌ی وضعیت فارسی می‌سازد. همه‌اش روی حساب کلادفلر خودتان.</p>
          <div className="acts"><a className="b p" href="#install">نصب رایگان</a><a className="b" href="#features">دیدن امکانات</a></div>
        </div>
        <Demo />
      </div>
      <section id="features" className="w">
        <div className="lead"><h2>صفحه‌ی وضعیت برای کاربرها، پنل برای شما</h2><p className="soft">هر دو فارسی و راست‌به‌چپ با تاریخ شمسی، و هر دو انگلیسی هم دارند.</p></div>
        <div className="shots">
          <img src="/img/04-outages.webp" width={1200} height={900} loading="lazy" alt="نقشه‌ی ساعتی قطعی‌های هفت روز اخیر یک سرویس" />
          <img src="/img/05-announcements.webp" width={1200} height={900} loading="lazy" alt="خط زمانی یک اطلاعیه در صفحه‌ی وضعیت" />
          <img src="/img/03-checks.webp" width={1200} height={900} loading="lazy" alt="فرم افزودن سرویس با انواع چک" />
          <img src="/img/08-access.webp" width={1200} height={900} loading="lazy" alt="تنظیم سطح دسترسی ادمین‌ها برای هر بخش" />
        </div>
      </section>
      <section className="w">
        <div className="lead"><h2>از چک تا خبر دادن</h2></div>
        <div className="rows">
          <div><h3>هر چیزی را چک می‌کند</h3><p>آدرس وب با کد وضعیت و کلمه‌ی کلیدی، پورت TCP، رکورد DNS، پینگ از کشورهای مختلف و کران‌جاب‌هایی که باید سر وقت اجرا شوند.</p></div>
          <div><h3>هشدار الکی نمی‌فرستد</h3><p>بعد از اولین خطا دوباره چک می‌کند و فقط وقتی خبر می‌دهد که قطعی تأیید شود. تعداد خطای لازم را خودتان تعیین می‌کنید.</p></div>
          <div><h3>همان‌جا که هستید خبر می‌دهد</h3><p>تلگرام، دیسکورد، اسلک، وب‌هوک و اعلان مرورگر. متن پیام‌ها قابل ویرایش است و هر سرویس می‌تواند مقصد خودش را داشته باشد.</p></div>
          <div><h3>حواسش به گواهی SSL هست</h3><p>۱۴، ۷، ۳ و ۱ روز قبل از انقضای گواهی یادآوری می‌کند.</p></div>
          <div><h3>پشتیبان می‌گیرد</h3><p>تنظیمات، سرویس‌ها و تاریخچه را در بازه‌ی دلخواه به تلگرام شما می‌فرستد و از همان فایل برمی‌گرداند.</p></div>
        </div>
      </section>
      <section id="servers" className="w">
        <div className="srv">
          <div><h2>داخل سرور را هم ببینید</h2><p>یک برنامه‌ی کوچک روی سرور نصب می‌کنید و پردازنده، حافظه، دیسک، شبکه، کانتینرها و پردازش‌ها در پنل نمودار می‌شوند. اگر سرور قطع شود یا از حدی که تعیین کرده‌اید بگذرد، خبرتان می‌کند.</p><a className="b" href="https://github.com/s7net/monitorflare-node">نود مانیتورفلر</a></div>
          <ul aria-label="نمونه‌ی مصرف یک سرور">
            {USAGE.map(([name, value]) => (
              <li key={name}><span>{name}</span><span>{fa(value)}٪</span><i style={{ '--v': `${value}%` } as CSSProperties} /></li>
            ))}
          </ul>
        </div>
      </section>
      <section id="install" className="w">
        <div className="lead"><h2>سرور جدا لازم ندارد</h2><p className="soft">روی پلن رایگان کلادفلر اجرا می‌شود و داده‌ها در حساب خودتان می‌ماند.</p></div>
        <ol>
          <li><h3>۱. توکن بسازید</h3><p>در کلادفلر یک توکن API بسازید. نصب‌کننده دسترسی‌های لازم را نشان می‌دهد.</p></li>
          <li><h3>۲. نصب‌کننده را اجرا کنید</h3><p>دیتابیس را می‌سازد، برنامه را آپلود می‌کند و زمان‌بندی چک‌ها را روشن می‌کند.</p></li>
          <li><h3>۳. سرویس اضافه کنید</h3><p>وارد پنل شوید و آدرس اولین سرویس را بدهید. چک‌ها از همان‌جا شروع می‌شوند.</p></li>
        </ol>
        <div className="go"><a className="b p" href="https://github.com/s7net/MonitorFlare-installer">رفتن به نصب‌کننده</a><a className="b" href="https://github.com/s7net/MonitorFlare#readme">راهنمای کامل</a></div>
      </section>
      </main>
      <footer><div className="w"><span>مانیتورفلر، رایگان با کد روی گیت‌هاب</span><a href="https://github.com/s7net/MonitorFlare">کد برنامه</a><a href="https://github.com/s7net/MonitorFlare-installer">نصب‌کننده</a><a href="https://github.com/s7net/monitorflare-node">نود سرور</a></div></footer>

    </>
  );
}
