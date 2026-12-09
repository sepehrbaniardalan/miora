'use client'
import ProductCard from '@/components/ui/prodCard'
import { products } from '@/components/dataOfProducts'
import MainFooter from '@/components/mainFooter'
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation'   // ← ۱) import
export default function prodPage() {
  const router = useRouter()
  return (
    <div className='pb-26'>
      <div className='flex justify-end'>
        <p className='flex justify-end pt-8 pr-5 font-vazir text-xl font-bold '>محصولات</p>
        <button
          type="button"
          onClick={() => router.back()}
          className="  flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 cursor-pointer mt-6 mr-4 mb-4">
          <ArrowRight className="size-5" strokeWidth={1.75} />
        </button>
      </div>
      <div className="flex flex-wrap justify-center gap-3" dir="rtl">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
          />
        ))}
      </div>
      <div className='flex justify-center mt-10 mb-1 fixed bottom-0 w-[430px]'>
        <MainFooter />
      </div>
    </div>
  )
}