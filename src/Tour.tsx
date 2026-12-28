import { useState } from 'react';

const VIEWS = [
  ['02-status-page', 'صفحه‌ی وضعیت', 'آپتایم ۲۴ ساعت، ۷ روز و ۳۰ روز، با گروه‌بندی، لوگو و پرچم کشور برای هر سرویس.'],
  ['04-outages', 'تاریخچه‌ی قطعی', 'معلوم است هر قطعی چه ساعتی شروع شد و چقدر طول کشید.'],
  ['05-announcements', 'اطلاعیه‌ها', 'خط زمانی مشکل، از بررسی تا رفع، با سرویس‌هایی که درگیرند.'],
  ['06-maintenance', 'تعمیرات', 'زمان تعمیرات را از قبل اعلام می‌کنید تا کسی غافلگیر نشود.'],
  ['03-checks', 'انواع چک', 'از آدرس وب و پورت تا DNS، پینگ جهانی و کران‌جاب.'],
  ['07-alerts', 'مقصد هشدارها', 'برای هر سرویس تعیین می‌کنید هشدارش به کجا برود.'],
  ['08-access', 'سطح دسترسی', 'هر ادمین فقط بخش‌هایی را می‌بیند که به او داده‌اید.'],
  ['09-passkey', 'ورود امن', 'با کلید عبور وارد می‌شوید، یا با رمز و کد دومرحله‌ای.'],
] as const;

export function Tour() {
  const [shown, setShown] = useState(0);
  const [file, title, text] = VIEWS[shown];
  return (
    <div className="tour">
      <div className="picks" role="group" aria-label="بخش‌های برنامه">
        {VIEWS.map(([id, name], i) => <button key={id} type="button" aria-pressed={i === shown} onClick={() => setShown(i)}>{name}</button>)}
      </div>
      <figure>
        <img key={file} src={`/img/${file}.webp`} width={1200} height={900} loading="lazy" alt={`${title} در مانیتورفلر`} />
        <figcaption aria-live="polite">{text}</figcaption>
      </figure>
    </div>
  );
}
