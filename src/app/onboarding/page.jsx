'use client';
import Image from 'next/image';
import { Vazirmatn } from 'next/font/google';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], weight: ['400', '700'] });
const slides = [
  { title: 'استایل خاص برای خانواده خاص', desc: 'یه تجربه‌ی خرید خاص، فقط چند کلیک باهات فاصله داره.', img: '/pics/1onboarding.png' },
  { title: 'به دنیای استایل خوش اومدی!', desc: 'با ما لباس‌هایی پیدا کن که داستان تو رو تعریف می‌کنن.', img: '/pics/2onboarding.png' },
  { title: 'استایلت رو بساز، خودت رو نشون بده!', desc: 'با هر روز یه داستان جدید بپوش.', img: '/pics/3onboarding.png' },
];
export default function Onboarding({ loginHref = '/login' }) {
  const router = useRouter();
  const swiperRef = useRef(null);
  const [index, setIndex] = useState(0);
  const last = slides.length - 1;

  return (
    <main
      dir="rtl"
      className={`${vazir.className} flex h-dvh w-full flex-col overflow-hidden bg-white`}
    >
      <Swiper
        dir="ltr"
        className="w-full min-h-0 flex-1"
        slidesPerView={1}
        speed={300}
        onSwiper={(s) => (swiperRef.current = s)}
        onSlideChange={(s) => setIndex(s.activeIndex)}
      >
        {slides.map((s, n) => (
          <SwiperSlide key={n}>
            <section dir="rtl" className="flex h-full flex-col">
              <div className="relative min-h-0 flex-1 bg-gradient-to-br from-[#dfe3df] to-[#c7cdc8]">
                {s.img && (
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    sizes="400px"
                    priority={n === 0}
                    className="object-cover object-top"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(to_bottom,rgba(255,255,255,0),#fff)]" />
              </div>
              <div className="h-[120px] px-7 pt-2 text-center">
                <h2 className="mb-2.5 text-[17px] font-bold text-neutral-800">{s.title}</h2>
                <p className="text-xs leading-[1.8] text-neutral-500">{s.desc}</p>
              </div>
            </section>
          </SwiperSlide>
        ))}
      </Swiper>
      <div dir="ltr" className="mb-9 mt-4 flex justify-center gap-2">
        {slides.map((_, n) => (
          <button
            key={n}
            aria-label={`صفحه ${n + 1}`}
            aria-current={n === index}
            onClick={() => swiperRef.current?.slideTo(n)}
            className="size-2 cursor-pointer rounded-full bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 aria-[current=true]:bg-neutral-500 aria-[current=true]:shadow-[0_0_0_3px_#fff,0_0_0_4px_#737373]"
          />
        ))}
      </div>
      <button
        onClick={() =>
          index === last ? router.push(loginHref) : swiperRef.current?.slideNext()}
        className="mx-6 mb-[calc(28px+env(safe-area-inset-bottom,0px))] h-11 cursor-pointer rounded-xl bg-black text-xs font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">
        {index === last ? 'ورود' : 'بریم بعدی'}
      </button>
    </main>
  );
}