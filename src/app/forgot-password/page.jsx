'use client';
import Image from 'next/image';
import { Vazirmatn } from 'next/font/google';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], weight: ['400', '500', '700'] });
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export default function ForgotPassword({
  logo = '/logo/mioralogoP.png',
  background = '/pics/loginBg.png',
  confirmHref = '/confirm',
  onSubmit,
}) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const valid = isEmail(email.trim());
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSubmit?.({ email: email.trim() });
    router.push(confirmHref);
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

      <button
        type="button"
        onClick={() => router.back()}
        aria-label="بازگشت"
        className="absolute right-6 top-6 z-10 flex size-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900"
      >
        <ArrowRight className="size-4" strokeWidth={1.75} />
      </button>

   
      <div className="relative flex justify-center pt-16">
        <Image src={logo} alt="میورا" width={120} height={64} priority className="h-16 w-auto" />
      </div>

      <form onSubmit={handleSubmit} className="relative flex flex-1 flex-col px-6">
        <div className="mt-24">
          <h1 className="mb-6 text-lg font-bold text-neutral-900">فراموشی رمز عبور</h1>

          {email && <label className="mb-1.5 block text-[11px] text-neutral-500">ایمیل</label>}
          <div className="flex h-14 items-center rounded-2xl border border-neutral-100 bg-neutral-50 px-4 transition-colors focus-within:border-neutral-300">
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ایمیل خود را وارد کنید"
              className="min-w-0 flex-1 bg-transparent text-right text-sm text-neutral-800 outline-none placeholder:text-xs placeholder:text-neutral-400"
            />
          </div>
        </div>
        <div className="flex-1" />
        <button
          type="submit"
          disabled={!valid}
          className="mb-[calc(40px+env(safe-area-inset-bottom,0px))] h-12 w-full rounded-xl bg-black text-xs font-bold text-white transition-colors disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
        >
          بازیابی رمز عبور
        </button>
      </form>
    </main>
  );
}