'use client';
import Image from 'next/image';
import { Vazirmatn } from 'next/font/google';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], weight: ['400', '500', '700'] });
const LENGTH = 5;
const FA = '۰۱۲۳۴۵۶۷۸۹';
const AR = '٠١٢٣٤٥٦٧٨٩';
const toFa = (s) => String(s).replace(/\d/g, (d) => FA[d]);
const toEn = (s) =>
  String(s)
    .replace(/[۰-۹]/g, (d) => FA.indexOf(d))
    .replace(/[٠-٩]/g, (d) => AR.indexOf(d));

const otpVariants = cva(
  'size-[60px] rounded-2xl border bg-white text-center text-xl font-bold outline-none transition-colors',
  {
    variants: {
      status: {
        default: 'border-gray-200 text-gray-900 focus:bg-gray-100',
        error: 'border-red-500 text-red-500',
        success: 'border-emerald-600 text-emerald-600',
      },
    },
    defaultVariants: { status: 'default' },
  }
);

function OtpInput({ length = 5, status, seconds = 80, onChange, onResend, onEditNumber, className }) {
  const [values, setValues] = useState(Array(length).fill(''));
  const [left, setLeft] = useState(seconds);
  const refs = useRef([]);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const setAt = (i, v) => {
    const next = [...values];
    next[i] = v;
    setValues(next);
    onChange?.(next.join(''));
  };

  const handleChange = (i, e) => {
    const digits = toEn(e.target.value).replace(/\D/g, '');
    if (!digits) return setAt(i, '');
    setAt(i, digits.slice(-1));
    if (i < length - 1) refs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !values[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const digits = toEn(e.clipboardData.getData('text')).replace(/\D/g, '').slice(0, length);
    if (!digits) return;
    setValues(Array.from({ length }, (_, i) => digits[i] ?? ''));
    onChange?.(digits);
    refs.current[Math.min(digits.length, length - 1)]?.focus();
  };

  const handleResend = () => {
    setLeft(seconds);
    setValues(Array(length).fill(''));
    onChange?.('');
    refs.current[0]?.focus();
    onResend?.();
  };

  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;

  return (
    <div dir="rtl" className={cn('w-full', className)}>
      <div dir="ltr" className="flex items-center justify-between gap-3.5">
        {values.map((v, i) => (
          <input
            key={i}
            ref={(el) => (refs.current[i] = el)}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={2}
            value={toFa(v)}
            onChange={(e) => handleChange(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            className={otpVariants({ status })}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        {left > 0 ? (
          <span className="text-gray-700">{toFa(time)} تا ارسال مجدد کد</span>
        ) : (
          <button type="button" onClick={handleResend} className="text-blue-600">
            ارسال مجدد کد
          </button>
        )}
        <button type="button" onClick={onEditNumber} className="text-blue-600">
          ویرایش ایمیل
        </button>
      </div>
    </div>
  );
}

export default function Confirm({
  logo = '/logo/mioralogoP.png',
  background = '/pics/loginBg.png',
  nextHref = '/reset-password',
  status,
  onSubmit,
  onResend,
  onEditNumber,
}) {
  const router = useRouter();
  const [code, setCode] = useState('');
  const complete = code.length === LENGTH;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!complete) return;
    onSubmit?.({ code });
    router.push(nextHref);
  };

  return (
    <main
      dir="rtl"
      className={`${vazir.className} relative mx-auto flex min-h-dvh w-full max-w-md flex-col overflow-hidden bg-white`}
    >
      {/* پس‌زمینه کم‌رنگ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'top',
        }}
      />

      {/* دکمه برگشت (بالا راست) */}
      <button
        type="button"
        onClick={() => router.back()}
        aria-label="بازگشت"
        className="absolute right-6 top-6 z-10 flex size-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900"
      >
        <ArrowRight className="size-4" strokeWidth={1.75} />
      </button>

      {/* لوگو */}
      <div className="relative flex justify-center pt-16">
        <Image src={logo} alt="میورا" width={120} height={64} priority className="h-16 w-auto mt-10" />
      </div>

      <form onSubmit={handleSubmit} className="relative flex flex-1 flex-col px-6">
        <div className="mt-24">
          <h1 className="mb-3 text-lg font-bold text-neutral-900">فراموشی رمز عبور</h1>
          <p className="mb-10 text-xs leading-[2] text-neutral-700">
            ایمیل خود را بررسی کنید یک لینک بازیابی به ایمیل شما ارسال شده کد ۵ رقمی ذکر شده را وارد
            کنید.
          </p>

          <OtpInput
            length={LENGTH}
            status={status}
            onChange={setCode}
            onResend={onResend}
            onEditNumber={onEditNumber ?? (() => router.back())}
          />
        </div>

        <div className="flex-1" />

        <button
          type="submit"
          disabled={!complete}
          className="h-12 w-full rounded-xl bg-black text-xs font-bold text-white transition-colors disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
        >
          تایید کد
        </button>

        <p className="mb-[calc(40px+env(safe-area-inset-bottom,0px))] mt-4 text-center text-[11px] text-neutral-600">
          کد تایید دریافت نکرده‌اید؟{' '}
          <button type="button" onClick={onResend} className="underline">
            ارسال کد
          </button>
        </p>
      </form>
    </main>
  );
}