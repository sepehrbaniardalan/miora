'use client'
import { Suspense } from 'react'
import ProductCard from '@/components/ui/prodCard'
import { products } from '@/components/dataOfProducts'
import MainFooter from '@/components/mainFooter'
import { ArrowRight } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
const normalize = (s) =>
  s
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
function ProductsList() {
  const params = useSearchParams()
  const q = params.get('q') ?? ''
  const words = normalize(q).split(' ').filter(Boolean)

  const list = words.length
    ? products.filter((p) => {
        const title = normalize(p.title)
        return words.some((w) => title.includes(w))
      })
    : products

  if (!list.length) {
    return (
      <p dir="rtl" className="p-5 text-center text-sm text-neutral-500">
        نتیجه‌ای پیدا نشد
      </p>
    ) }
  return (
    <div className="flex flex-wrap justify-center gap-3" dir="rtl">
      {list.map((product) => (
        <ProductCard
          key={product.id}
           id={product.id}
          image={product.image}
          title={product.title}
          price={product.price}
        />
      ))}
    </div>
  )
}
export default function ProdPage() {
  const router = useRouter()
  return (
    <div className="pb-26">
      <div className="flex justify-end">
        <p className="flex justify-end pt-8 pr-5 font-vazir text-xl font-bold">محصولات</p>
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="بازگشت"
          className="mb-4 mr-4 mt-6 flex size-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900" >
          <ArrowRight className="size-5" strokeWidth={1.75} />
        </button>
      </div>
      <Suspense>
        <ProductsList />
      </Suspense>
      <div className="fixed bottom-0 mb-1 mt-10 flex w-[430px] justify-center">
        <MainFooter />
      </div>
    </div>
  )
}