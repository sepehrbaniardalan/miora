'use client'
import ProductCard from '@/components/ui/prodCard'
import { products } from '@/components/dataOfProducts'
import MainFooter from '@/components/mainFooter'
export default function prodPage() {
  return (
    <div>
        <p className='flex justify-end pt-6 pr-8 font-vazir text-xl font-bold '>محصولات</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4" dir="rtl">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          title={product.title}
          price={product.price}
        />
      ))}
    </div>
    <div>
    <MainFooter/>
    </div>
    </div>
  )
}