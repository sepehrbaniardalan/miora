'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Vazirmatn } from 'next/font/google';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import MainFooter from '@/components/mainFooter';
const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], weight: ['400', '500', '700'] });
const defaultItems = [
    { slug: 'tshirt', label: 'تی‌شرت', img: '/categories/Tshirt.png' },
    { slug: 'dress', label: 'پیراهن', img: '/categories/shirt.png' },
    { slug: 'accessory', label: 'اکسسوری', img: '/categories/neckless.png' },
    { slug: 'shoes', label: 'کفش', img: '/categories/shoes.png' },
    { slug: 'pants', label: 'شلوار', img: '/categories/pants.png' },
    { slug: 'bag', label: 'کیف', img: '/categories/bag.png' },
];
export default function Categories({ items = defaultItems }) {
    const router = useRouter();
    return (
        <>
            <main
                dir="rtl"
                className={`${vazir.className} mx-auto flex min-h-dvh w-full max-w-md flex-col bg-white px-5 pb-22 pt-6`}>
                <header className="relative mb-6 flex h-10 items-center justify-center">
                    <h1 className="text-base font-bold text-neutral-900">دسته بندی ها</h1>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        aria-label="بازگشت"
                        className="absolute right-0 flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900" >
                        <ArrowRight className="size-5" strokeWidth={1.75} />
                    </button>
                </header>
                <ul className="grid grid-cols-2 gap-3">
                    {items.map((it, i) => (
                        <li key={it.slug}>
                            <Link
                                href={`/categories/${it.slug}`}
                                className="relative block aspect-square overflow-hidden rounded-2xl border border-neutral-100 p-1.5">
                                <div className="relative size-full overflow-hidden rounded-xl bg-neutral-200">
                                    <Image
                                        src={it.img}
                                        alt={it.label}
                                        fill
                                        sizes="200px"
                                        priority={i < 2}
                                        className="object-cover" />
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/35 to-transparent" />
                                    <span className="absolute bottom-2 right-3 text-base font-bold text-white drop-shadow">
                                        {it.label}
                                    </span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </main>
            <div className='flex justify-center mt-10 mb-1 fixed bottom-0 w-[430px]'>
                <MainFooter />
            </div>
        </>
    );
}