'use client'
import ProductCard from '@/components/ui/prodCard'
import { products } from '@/components/dataOfProducts'
export default function SearchPage() {
  return (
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
  )
}