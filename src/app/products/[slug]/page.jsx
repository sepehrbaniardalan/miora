'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowRight, Heart, Handbag, Star } from 'lucide-react'
import { products, getProductExtras } from '@/components/dataOfProducts'
const fa = (n) => Number(n).toLocaleString('fa-IR')
const tabs = [
  { key: 'specs', label: 'مشخصات کلی' },
  { key: 'reviews', label: 'نظرات' },
  { key: 'questions', label: 'پرسش‌ها' },
]
function Stars({ count, size = 14 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          className={i <= count ? 'text-yellow-400' : 'text-gray-300'}
          fill={i <= count ? 'currentColor' : 'none'}
        />
      ))}
    </div>
  )
}
export default function ProductDetailPage() {
  const router = useRouter()
  const { slug } = useParams()
  const product = products.find((p) => String(p.id) === String(slug))
  const [liked, setLiked] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [size, setSize] = useState('S')
  const [color, setColor] = useState(0)
  const [tab, setTab] = useState('reviews')
  const [slide, setSlide] = useState(0)

  if (!product) {
    return (
      <div dir="rtl" className="flex min-h-dvh flex-col items-center justify-center gap-4">
        <p className="font-vazir text-neutral-500">محصول پیدا نشد</p>
        <button
          type="button"
          onClick={() => router.push('/products')}
          className="rounded-xl bg-black px-5 py-3 font-vazir text-sm text-white"
        >
          بازگشت به محصولات
        </button>
      </div>
    )
  }
  const x = getProductExtras(product.id)
  const oldPrice = Math.round(product.price / (1 - x.discount / 100))
  const images = [product.image, product.image, product.image, product.image]
  const onScroll = (e) => {
    const el = e.currentTarget
    setSlide(Math.round(Math.abs(el.scrollLeft) / el.clientWidth))
  }
  return (
    <div dir="rtl" className="relative mx-auto min-h-dvh w-full max-w-[430px] bg-neutral-100 font-vazir">
      <div className="relative">
        <div
          onScroll={onScroll}
          className="flex h-[430px] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" >
          {images.map((src, i) => (
            <img key={i} src={src}  alt={product.title} className="h-full w-full shrink-0 snap-center object-cover" />
          ))}
        </div>
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex size-11 items-center justify-center rounded-full bg-white" >
            <ArrowRight className="size-5" strokeWidth={1.75} />
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setLiked(!liked)}
              aria-label="علاقه‌مندی"
              className="flex size-11 items-center justify-center rounded-full bg-white">
              <Heart
                className={`size-5 ${liked ? 'text-red-500' : 'text-black'}`}
                strokeWidth={1.5}
                fill={liked ? 'currentColor' : 'none'}
              />
            </button>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full bg-white"
            >
              <Handbag className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* نقطه‌های اسلایدر */}
        <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full bg-black/40 px-3 py-2">
          {images.map((_, i) => (
            <span
              key={i}
              className={`size-2 rounded-full ${i === slide ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      {/* کارت سفید پایین */}
      <div className="relative -mt-6 rounded-t-3xl bg-white px-5 pb-32 pt-6">
        <h1 className="text-lg font-bold">{product.title}</h1>

        <div className="mt-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-yellow-400" fill="currentColor" strokeWidth={0} />
            <span>{fa(x.rating)}</span>
            <span className="text-gray-400">{fa(x.reviewsCount)} نظر</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-500">{fa(x.discount)}٪ تخفیف</span>
            <span className="text-gray-400 line-through">{fa(oldPrice)}</span>
            <span className="text-base font-bold">{fa(product.price)}</span>
            <span className="text-gray-400">تومان</span>
          </div>
        </div>

        {/* توضیحات */}
        <p className={`mt-5 text-sm leading-7 text-neutral-700 ${expanded ? '' : 'line-clamp-3'}`}>
          {x.description}
        </p>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-1 text-sm text-gray-400"
        >
          {expanded ? 'نمایش کمتر' : 'نمایش بیشتر'}
        </button>

        {/* سایز */}
        <div className="mt-6 flex items-center justify-between">
          <h2 className="font-bold">سایز</h2>
          <button type="button" className="text-sm text-gray-400">
            راهنمای سایزبندی
          </button>
        </div>
        <div className="mt-4 flex gap-3">
          {x.sizes.map((s) => (
            <button
              key={s.label}
              type="button"
              disabled={!s.available}
              onClick={() => setSize(s.label)}
              className={`flex size-11 items-center justify-center rounded-xl text-sm
                ${size === s.label ? 'bg-black text-white' : 'bg-gray-100 text-neutral-800'}
                ${!s.available ? 'cursor-not-allowed opacity-40' : ''}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* رنگ */}
        <h2 className="mt-6 font-bold">رنگ</h2>
        <div className="mt-4 flex flex-wrap gap-4">
          {x.colors.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColor(i)}
              className="flex w-12 flex-col items-center gap-1.5"
            >
              <span
                className={`size-9 rounded-full border ${color === i ? 'ring-2 ring-black ring-offset-2' : 'border-gray-200'
                  }`}
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-[11px] text-neutral-600">{c.name}</span>
            </button>
          ))}
        </div>

        {/* تب‌ها */}
        <div className="mt-8 flex border-b border-gray-100">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`flex-1 border-b-2 pb-3 text-sm ${tab === t.key
                  ? 'border-black font-bold text-black'
                  : 'border-transparent text-gray-400'
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'specs' && (
          <p className="mt-5 text-sm leading-7 text-neutral-600">
            مشخصات فنی محصول اینجا نمایش داده می‌شه.
          </p>
        )}

        {tab === 'questions' && (
          <p className="mt-5 text-sm leading-7 text-neutral-600">هنوز پرسشی ثبت نشده.</p>
        )}

        {tab === 'reviews' && (
          <div className="mt-5">
            <h3 className="mb-4 font-bold">نظرات</h3>

            <div className="flex items-center justify-between rounded-2xl border border-gray-100 p-4">
              <div className="flex flex-col gap-2">
                <span className="text-2xl font-bold">
                  {fa(x.rating.toFixed(1))}/{fa('5.0')}
                </span>
                <Stars count={Math.round(x.rating)} size={16} />
                <span className="text-xs text-gray-400">{fa(x.reviewsCount)} نظر</span>
              </div>
              <div className="flex w-36 flex-col gap-1.5">
                {x.ratingBars.map((w, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-black" style={{ width: `${w}%` }} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2 divide-y divide-gray-100">
              {x.reviews.map((r) => (
                <div key={r.id} className="py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-gray-200 text-sm font-bold">
                      {r.name[0]}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-bold">{r.name}</p>
                      <p className="text-xs text-gray-400">{r.date}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <Star size={13} className="text-yellow-400" fill="currentColor" strokeWidth={0} />
                      {fa(r.rating.toFixed(1))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-neutral-600">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* نوار پایین ثابت */}
      <div className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-[430px] -translate-x-1/2 items-center justify-between gap-4 border-t border-gray-100 bg-white px-5 py-4">
        <button
          type="button"
          className="h-12 flex-1 rounded-2xl bg-black text-sm font-bold text-white"
        >
          افزودن به سبد خرید
        </button>
        <div className="flex flex-col items-end">
          <span className="text-xs text-gray-400 line-through">{fa(oldPrice)}</span>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-bold">{fa(product.price)}</span>
            <span className="text-xs text-gray-400">تومان</span>
          </div>
        </div>
      </div>
    </div>
  )
}