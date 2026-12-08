import Image from 'next/image';
export default function AiBanner({
    images = {
        bluePoster: '/aiPart/Poster_01.png',
        dress: '/aiPart/colorfullCloth.png',
        blackWoman: '/aiPart/blackW.jpg',
        darkPoster: '/aiPart/Poster_01%20(1).png',
        pinkWoman: '/aiPart/pinkW.png',
    },
    blueTitle = 'استایل هوشمند با AI',
    blueSubtitle = 'انتخاب متناسب با سلیقه‌ی تو',
    leftTitle = 'با AI بدرخش!',
    rightTitle = 'با هوش مصنوعی استایلت رو بساز!',
    className = '',
}) {
    return (
        <section dir="rtl" className={`relative mx-auto h-[340px] w-full max-w-[505px] ${className}`}>
            <div className="absolute left-[36%] top-0 z-0 h-[198px] w-[52%] overflow-hidden rounded-2xl shadow-sm">
                <Image src={images.bluePoster} alt="" fill sizes="270px" className="object-cover" />
                <Image
                    src={images.dress}
                    alt=""
                    width={140}
                    height={190}
                    className="absolute bottom-0 right-1 h-[88%] w-auto object-contain"
                />
                <div className="absolute inset-y-0 left-0 flex w-1/2 flex-col justify-center gap-2 pl-3 text-white">
                    <h3 className="text-sm font-bold leading-6 font-vazir">{blueTitle}</h3>
                    <p className="text-[10px] leading-4 text-white/90 font-vazir">{blueSubtitle}</p>
                </div>
            </div>
            <div className="absolute left-[52%] top-[114px] z-10 h-[187px] w-[43%] overflow-hidden rounded-2xl shadow-sm">
                <Image
                    src={images.darkPoster}
                    alt=""
                    fill
                    sizes="220px"
                    className="object-cover opacity-60"
                />
                <Image
                    src={images.pinkWoman}
                    alt=""
                    width={110}
                    height={180}
                    className="absolute bottom-0 right-0 h-[92%] w-auto object-contain"/>
                <div className="absolute inset-y-0 left-0 flex w-[55%] items-center pl-3 text-white">
                    <h3 className="text-sm font-bold leading-7 font-vazir">{rightTitle}</h3>
                </div>
            </div>
            <div className="absolute left-[5.5%] top-[43px] z-20 h-[277px] w-[39.6%] overflow-hidden rounded-2xl shadow-md">
                <Image
                    src={images.blackWoman}
                    alt=""
                    fill
                    sizes="200px"
                    priority
                    className="object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-l from-black/40 to-transparent" />
                <div className="absolute right-3 top-[22%] text-white">
                    <h3 className="text-sm font-bold leading-7">{leftTitle}</h3>
                </div>
            </div>
        </section>
    );
}