'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
export default function Notifications() {
  const [active, setActive] = useState('today');
  const tabs = [
    { id: 'today', title: 'امروز (۳)' },
    { id: 'week', title: 'این هفته' },
    { id: 'previous', title: 'قبلاً' },
  ];
  const data = {
    today: [
      { type: 'highlight', text: 'فرصت شگفت‌انگیز! تخفیف بالای ۵۰ درصد روی تمامی اجناس' },
      { type: 'highlight', text: 'تجربه‌ی جدید و اضافه شدن ویژگی بی‌نظیر! آن را امتحان کنید' },
      { type: 'text', text: 'تبریک! شما برنده جایزه ویژه هفته شدید. جایزه‌تان در انتظارتان است' },
      { type: 'card', text: 'هورا! به‌روزرسانی جدید آمد! اینجاست که تغییرات جادویی رخ می‌دهد' },
      { type: 'card', text: 'فرصت شگفت‌انگیز! تخفیف بالای ۵۰ درصد روی تمامی اجناس' },
    ],
    week: [
      { type: 'highlight', text: 'محصولات جدید به فروشگاه اضافه شدند!' },
      { type: 'text', text: 'ممنون که این هفته همراه ما بودید.' },
      { type: 'card', text: 'پیشنهادهای ویژه این هفته برای شما آماده شده‌اند.' },
    ],
    previous: [
      { type: 'text', text: 'از خرید شما متشکریم.' },
      { type: 'card', text: 'سفارش شما با موفقیت ثبت شد.' },
    ],
  };
  const itemStyle = {
    highlight: 'bg-neutral-100',
    card: 'border border-neutral-200 bg-white',
    text: '',
  };
  return (
    <main
      dir="rtl"
      className={"mx-auto min-h-dvh w-full max-w-md bg-white px-5 pb-10 pt-6 font-vazir"}>
      <header className="relative mb-6 flex h-10 items-center justify-center">
        <h1 className="text-base font-bold text-neutral-900">اعلانات</h1>
        <Link
          href="/"
          className="absolute right-0 flex size-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-900"
        >
          <ArrowRight className="size-5" strokeWidth={1.75} />
        </Link>
      </header>
      <div className="mb-5 flex gap-1 rounded-2xl bg-neutral-100 p-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`h-10 flex-1 rounded-xl text-xs transition-colors ${active === tab.id ? 'bg-white font-bold text-neutral-900 shadow-sm' : 'text-neutral-400'
              }`}>
            {tab.title}
          </button>
        ))}
      </div>
      <section className="flex flex-col gap-3">
        {data[active].map((item, index) => (
          <div key={index}
            className={`rounded-2xl px-4 py-4 text-sm leading-8 text-neutral-800 ${itemStyle[item.type]}`}>
            {item.type === 'highlight' && (
              <span className="ml-2 inline-block size-1.5 rounded-full bg-red-500 align-middle" />
            )}
            {item.text}
          </div>
        ))}
      </section>
    </main>
  );
}