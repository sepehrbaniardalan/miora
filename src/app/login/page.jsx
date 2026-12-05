'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Vazirmatn } from 'next/font/google';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], weight: ['400', '500', '700'] });
const tabs = [
  { key: 'email', label: 'ایمیل' },
  { key: 'mobile', label: 'موبایل' },
];
const fieldBox =
  'flex h-14 items-center gap-3 rounded-2xl border border-neutral-100 bg-neutral-50 px-4 transition-colors focus-within:border-neutral-300';
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}
export default function Login({
  logo = '/logo/mioralogoP.png',
  background = '/pics/loginBg.png',
  forgotHref = '/forgot-password',
  registerHref = '/register',
  onSubmit,
  onGoogle,
}) {
  const [tab, setTab] = useState('mobile');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);

  const identity = tab === 'mobile' ? phone : email;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.({ type: tab, identity, password });
  };

  return (
    <main
      dir="rtl"
      className={`${vazir.className} relative mx-auto flex min-h-dvh w-full max-w-md flex-col overflow-hidden bg-white`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'top',
        }}
      />
      <div className="relative flex flex-1 items-center justify-center pt-16">
        <Image src={logo} alt="میورا" width={120} height={64} priority className="h-16 w-auto mb-10" />
      </div>

      <form onSubmit={handleSubmit} className="relative px-6 pb-8">
        <h1 className="mb-5 text-lg font-bold text-neutral-900">ورود به میورا</h1>
        <div role="tablist" className="mb-5 flex items-center gap-4 text-xs">
          {tabs
            .slice()
            .reverse()
            .map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`border-b pb-1 transition-colors ${
                  tab === t.key
                    ? 'border-neutral-900 font-medium text-neutral-900'
                    : 'border-transparent text-neutral-500'
                }`}
              >
                {t.label}
              </button>
            ))}
        </div>
        <div className="mb-3">
          {identity && (
            <label className="mb-1.5 block text-[11px] text-neutral-500">
              {tab === 'mobile' ? 'شماره تلفن' : 'ایمیل'}
            </label>
          )}
          <div className={fieldBox}>
            {tab === 'mobile' ? (
              <>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="شماره همراه"
                  className="min-w-0 flex-1 bg-transparent text-right text-sm text-neutral-800 outline-none placeholder:text-xs placeholder:text-neutral-400"
                />
                <span className="h-4 w-px bg-neutral-300" />
                <span dir="ltr" className="text-xs text-neutral-500">
                  +۹۸
                </span>
              </>
            ) : (
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل"
                className="min-w-0 flex-1 bg-transparent text-right text-sm text-neutral-800 outline-none placeholder:text-xs placeholder:text-neutral-400"
              />
            )}
          </div>
        </div>

        {/* رمز عبور */}
        <div className="mb-3">
          {password && <label className="mb-1.5 block text-[11px] text-neutral-500">رمز عبور</label>}
          <div className={fieldBox}>
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="رمز عبور"
              className="min-w-0 flex-1 bg-transparent text-right text-sm text-neutral-800 outline-none placeholder:text-xs placeholder:text-neutral-400"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? 'مخفی کردن رمز' : 'نمایش رمز'}
              className="text-neutral-500"
            >
              {show ? <Eye className="size-5" strokeWidth={1.5} /> : <EyeOff className="size-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        <p className="mb-6 text-center text-[11px] text-neutral-600">
          رمز خود را فراموش کردین؟{' '}
          <Link href={forgotHref} className="text-blue-600 underline">
            بازیابی رمز عبور
          </Link>
        </p>

        <button
          type="submit"
          className="h-12 w-full rounded-xl bg-black text-xs font-bold text-white"
        >
          ورود
        </button>

        {/* جداکننده */}
        <div className="my-5 flex items-center gap-3 text-xs text-neutral-600">
          <span className="h-px flex-1 bg-neutral-200" />
          یا
          <span className="h-px flex-1 bg-neutral-200" />
        </div>

        <button
          type="button"
          onClick={onGoogle}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-black bg-white text-xs font-bold text-neutral-900"
        >
          <GoogleIcon />
          ورود با اکانت گوگل
        </button>

        <p className="mt-5 text-center text-[11px] text-neutral-600">
          هنوز حساب کاربری ندارید؟{' '}
          <Link href={registerHref} className="underline">
            ثبت نام
          </Link>
        </p>
      </form>
    </main>
  );
}