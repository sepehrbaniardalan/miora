export const products = [
  { id: 1, title: "تیشرت", price: 1200000, image: "/prodPhoto/mi1.png" },
  { id: 2, title: "پافر", price: 750000, image: "/prodPhoto/mi2.png" },
  { id: 3, title: "جاگر", price: 450000, image: "/prodPhoto/mi3.png" },
  { id: 4, title: "لباس مجلسی", price: 5650000, image: "/prodPhoto/mi4.png" },
  { id: 5, title: "لباس بهاره", price: 350000, image: "/prodPhoto/mi5.png" },
  { id: 6, title: "کلاه آرین", price: 2340000, image: "/prodPhoto/mi6.png" },
  { id: 7, title: "نیم تنه و دامن", price: 2450000, image: "/prodPhoto/mi7.png" },
  { id: 8, title: "لباس مجلسی ", price: 7650000, image: "/prodPhoto/mi8.png" },
  { id: 9, title: "پیراهن نرگس", price: 4450000, image: "/prodPhoto/mi9.png" },
  { id: 10, title: "تیشرت سپنتا", price: 450000, image: "/prodPhoto/mi10.png" },
  { id: 11, title: "دورس علی", price: 450000, image: "/prodPhoto/mi11.png" },
  { id: 12, title: "دورس برادرعلی", price: 450000, image: "/prodPhoto/mi12.png" },
  { id: 13, title: "کت و شلوار", price: 450000, image: "/prodPhoto/mi13.png" },
  { id: 14, title: "هودی", price: 450000, image: "/prodPhoto/mi14.png" },
  { id: 15, title: "نیم تنه مدل 233", price: 450000, image: "/prodPhoto/mi15.png" },
  { id: 16, title: "تیشرت دولچه", price: 450000, image: "/prodPhoto/mi16.png" },
  { id: 17, title: "لباس راحتی", price: 450000, image: "/prodPhoto/mi17.png" },
  { id: 18, title: "کلاه طبیعت", price: 450000, image: "/prodPhoto/mi18.png" },
  { id: 19, title: "تیشرت طرح دار", price: 450000, image: "/prodPhoto/mi19.png" },
];
const defaults = {
  discount: 20,
  rating: 4.0,
  reviewsCount: 20,
  description:
    'دست‌بافت و سبک، با طراحی نوری شیک و یقه هالتر! این تاپ خنک و جذاب، انتخابی عالی برای تعطیلات ساحلی و استایل‌های تابستانی است. بندهای قابل تنظیم بهت اجازه می‌دن فیت دلخواهت رو داشته باشی.',
  sizes: [
    { label: 'XS', available: true },
    { label: 'S', available: true },
    { label: 'M', available: true },
    { label: 'L', available: false },
    { label: 'XL', available: false },
  ],
  colors: [
    { name: 'مشکی', hex: '#1f1f1f' },
    { name: 'قرمز', hex: '#e5484d' },
    { name: 'آبی', hex: '#3b82f6' },
    { name: 'سبز', hex: '#16a34a' },
    { name: 'زرد', hex: '#facc15' },
    { name: 'سفید', hex: '#f3f4f6' },
  ],
  ratingBars: [90, 6, 2, 1, 1],
  reviews: [
    {
      id: 1,
      name: 'علی رضایی',
      date: '۲ روز پیش',
      rating: 5,
      text: 'واقعاً از خریدم راضیم! جنسش خیلی خوبه و باکیفیته، دوخت و رنگش هم عالیه.',
    },
    {
      id: 2,
      name: 'سارا احمدی',
      date: '۳ روز پیش',
      rating: 5,
      text: 'عالی بود، اندازه‌اش دقیق بود و ارسال هم سریع انجام شد.',
    },
    {
      id: 3,
      name: 'نگار محمدی',
      date: '۱ هفته پیش',
      rating: 4,
      text: 'خوب بود، فقط رنگش توی عکس کمی روشن‌تر بود.',
    },
  ],
}
const overrides = {}
export const getProductExtras = (id) => ({ ...defaults, ...(overrides[id] ?? {}) })