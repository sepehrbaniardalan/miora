'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import MainFooter from '@/components/mainFooter';
import ProductCard from '@/components/ui/prodCard';
import { products } from '@/components/dataOfProducts';
export default function Categories({ }) {
    const router = useRouter();
    return (
        <>
            <main
                dir="rtl"
                className={` mx-auto flex min-h-dvh w-full max-w-md flex-col pb-21 bg-white px-5 pb-10 pt-6`}>
                <header className="relative mb-6 flex h-10 items-center justify-center">
                    <h1 className="text-base font-bold text-neutral-900 font-vazir">پیراهن</h1>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        aria-label="بازگشت"
                        className="absolute right-0 flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900" >
                        <ArrowRight className="size-5" strokeWidth={1.75} />
                    </button>
                </header>
                <div className='flex flex-wrap gap-2.5'>
                    {products.filter((product) => [9,17, 11,12].includes(product.id)).map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id} 
                            image={product.image}
                            title={product.title}
                            price={product.price}
                        />
                    ))}
                </div>
                <div className='flex justify-center mt-10 mb-1 fixed bottom-0 w-[430px]'>
                    <MainFooter />
                </div>
            </main>
        </>
    );
}