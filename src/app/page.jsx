import React from 'react'
import SearchBar from '@/components/ui/searchInput';
import { SlidersHorizontal, Handbag, Cap, Baby, Mars, Venus, Jacket } from "lucide-react";
import MainSwiper from '@/components/mainSwiper';
import MainFooter from '@/components/mainFooter';
import TitleProd from '@/components/titleProd';
import ProductCard from '@/components/ui/prodCard'
import AiBanner from '@/components/aiBanner'
import Link from "next/link";
export default function page() {
  return (
    <>
      {/* header */}
      <div className='pt-8 flex justify-between'>
        <div className='bg-gray-100 w-11.5 ml-4 rounded-full h-11.5 flex items-center  justify-center'>
          <Link href='/notification'>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.9453 24.4593V24.946C12.9453 26.6327 14.3133 28.0007 16.0013 28.0007V28.0007C17.6893 28.0007 19.0573 26.6327 19.0573 24.9447V24.458" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#8C8C8C" />
              <path d="M18.4427 7.668V6.444C18.4427 5.09467 17.3494 4 15.9987 4V4C14.648 4 13.5547 5.09467 13.5547 6.444V7.668" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#8C8C8C" />
              <path d="M8.75327 13.5833V13.5833C8.75327 10.246 11.4586 7.54199 14.7946 7.54199H17.2119C20.5493 7.54199 23.2533 10.2473 23.2533 13.5833V13.5833V17.3127C23.2533 18.0193 23.5346 18.698 24.0346 19.198L24.8893 20.0527C25.3893 20.5527 25.6706 21.2313 25.6706 21.938V21.938C25.6706 23.33 24.5426 24.458 23.1506 24.458H8.85594C7.46394 24.458 6.33594 23.33 6.33594 21.938V21.938C6.33594 21.2313 6.61727 20.5527 7.11727 20.0527L7.97194 19.198C8.47194 18.698 8.75327 18.0193 8.75327 17.3127V13.5833Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#8C8C8C" />
            </svg>
          </Link>
        </div>
        <div className='flex mr-5 gap-2'>
          <div className='pt-1' >
            <p className='font-bold font-vazir'>سلام خوش آمدید</p>
            <p className='text-right mt-1 text-gray-500 font-vazir'>مونای عزیز</p>
          </div>
          <img src="/pics/profile.jpg" alt="" className='w-14 h-14 object-cover rounded-full' />
        </div>
      </div>
      {/* body */}
      <div className='flex gap-2 w-full  justify-center  mt-8'>
        <button className='bg-black p-3 h-12 rounded-xl'><SlidersHorizontal color="#ffffff" /></button>
        <div className=' w-[80%] '>
          <Link href='/search'>
            <SearchBar
              className={"w-[100%]"} />
          </Link>
        </div>
      </div>
      <div className='mt-7'>
        <MainSwiper />
      </div>
      {/* part */}
      <div className='flex justify-center gap-3.5 mt-8.5 mb-15'>
        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full bg-gray-100'><Handbag size={23} strokeWidth={1.5} /></div><p className='font-vazir'>کیف</p></div>
        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full bg-gray-100'><Cap size={23} strokeWidth={1.5} /></div><p className='font-vazir'>اکسسوری</p></div>
        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full bg-gray-100'><Baby size={23} strokeWidth={1.5} /></div><p className='font-vazir'>بچه گانه</p> </div>
        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full bg-gray-100'><Mars size={23} strokeWidth={1.5} /></div><p className='font-vazir'>مردانه</p></div>
        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full bg-gray-100'><Venus size={23} strokeWidth={1.5} /></div><p className='font-vazir'>زنانه</p></div>
        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full bg-black'><Jacket size={23} strokeWidth={1.5} color='white' /></div><p className='font-vazir'>همه</p> </div>
      </div>
      {/* products */}
      <div className='mt-15'>
        <TitleProd leftT="محصولات جدید" />
        <div className='flex justify-center gap-5 my-4'>
          <Link href="/products/1"><ProductCard id={1} image='/prodPhoto/mi1.png' title='تیشرت آرمان' price='2500000' /></Link>
          <Link href="/products/2"><ProductCard id={5} image='/prodPhoto/mi5.png' title='پیراهن بهارین' price='2450000' /></Link>
        </div>
        <TitleProd leftT="پرفروش های فصل" />
        <div className='flex justify-center gap-5 my-4'>
          <Link href="/products/3"><ProductCard id={6} image='/prodPhoto/mi6.png' title='کلاه تابستانه سپهر' price='2350000' /></Link>
          <Link href="/products/4"><ProductCard id={7} image='/prodPhoto/mi7.png' title='پیراهن نیلوفر' price='650000' /></Link>
        </div>
        <div className='my-7'>
          <AiBanner />
        </div>
        <TitleProd leftT="محصولات تخفیف دار" />
        <div className='flex justify-center gap-5 my-4 pb-25'>
          <Link href="/products/5"><ProductCard id={2} image='/prodPhoto/mi2.png' title='وست جین وست' price='4350000' /></Link>
          <Link href="/products/6"><ProductCard  id={3}image='/prodPhoto/mi3.png' title='شلوار ورزشی اسلش' price='7600000' /></Link>
        </div>
      </div>
      <div className='flex justify-center mt-10 mb-1 z-20 fixed bottom-0 w-[430px] left-1/2 -translate-x-1/2'>
        <MainFooter />
      </div>
    </>
  )
}
