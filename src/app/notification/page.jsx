'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
const fa = (n) => Number(n).toLocaleString('fa-IR');
const defaultData = {
  today: [
    { id: 1, status: 'unread', text: 'فرصت شگفت‌انگیز! تخفیف بالای ۵۰ درصد روی تمامی اجناس' },
    { id: 2, status: 'unread', text: 'تجربه‌ی جدید و اضافه شدن ویژگی بی‌نظیر! آن را امتحان کنید' },
    { id: 3, status: 'highlight', text: 'تبریک! شما برنده جایزه ویژه هفته شدید. جایزه‌تان در انتظارتان است' },
    { id: 4, status: 'read', text: 'هورا! به‌روزرسانی جدید آمد! اینجاست که تغییرات جادویی رخ می‌دهد' },
    { id: 5, status: 'read', text: 'فرصت شگفت‌انگیز! تخفیف بالای ۵۰ درصد روی تمامی اجناس' },
  ],
  week: [],
  earlier: [],
};
const tabs = [
  { key: 'today', label: 'امروز' },
  { key: 'week', label: 'این هفته' },
  { key: 'earlier', label: 'قبلا' },
];
const cardStyles = {
  unread: 'bg-neutral-100',
  highlight: '',
  read: 'border border-neutral-200 bg-white',
};
function NotificationCard({ status, text }) {
  return (
    <li className={`rounded-2xl px-4 py-4 text-sm leading-8 text-neutral-800 ${cardStyles[status]}`}>
      {status === 'unread' && (
        <span aria-label="خوانده نشده" className="ml-2 inline-block size-1.5 rounded-full bg-red-500 align-middle" />
      )}
      {text}
    </li>
  );
}
export default function Notification({ data = defaultData }) {
  const router = useRouter();
  const [tab, setTab] = useState('today');
  const items = data[tab] ?? [];
  const unreadCount = (list) => list.filter((n) => n.status !== 'read').length;
  return (
    <main
      dir="rtl"
      className={"font-vazir mx-auto flex min-h-dvh w-full max-w-md flex-col bg-white px-5 pb-10 pt-6"}>
      <header className="relative mb-6 flex h-10 items-center justify-center">
        <h1 className="text-base font-bold text-neutral-900">اعلانات</h1>
        <button
          type="button"
          onClick={() => router.back()}
          className="absolute right-0 flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900"  >
          <ArrowRight className="size-5" strokeWidth={1.75} />
        </button>
      </header>
      <div role="tablist" className="mb-5 flex gap-1 rounded-2xl bg-neutral-100 p-1.5">
        {tabs.map((t) => {
          const active = tab === t.key;
          const count = unreadCount(data[t.key] ?? []);
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={`h-10 flex-1 rounded-xl text-xs transition-colors ${
                active ? 'bg-white font-bold text-neutral-900 shadow-sm' : 'text-neutral-400'
              }`}
            >
              {t.label}
              {count > 0 && ` (${fa(count)})`}
            </button>
          );
        })}
      </div>
      {items.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {items.map((n) => (
            <NotificationCard key={n.id} status={n.status} text={n.text} />
          ))}
        </ul>
      ) : (
        <p className="flex justify-center mt-28 text-center text-xs text-neutral-400">اعلانی وجود ندارد</p>
      )}
    </main>
  );
}