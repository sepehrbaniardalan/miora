'use client';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpLeft, SlidersHorizontal } from 'lucide-react';
import { products } from '@/components/dataOfProducts';
import SearchBar from '@/components/ui/searchInput';
const popularCategories = [
  'بلوز و تاپ',
  'لباس زنانه',
  'تی‌شرت مردانه',
  'شلوار جین زنانه',
  'کیف خرید',
  'شلوار جین مردانه',
];
const popularBrands = ['Gymshark', 'Nike', 'Louis Vuitton', 'Adidas', 'Zara', 'H&M', 'Puma'];
const popularSearches = [
  'کت و شلوار رسمی',
  'لباس مردانه',
  'عینک آفتابی',
  'پیراهن زنانه',
  'لباس زنانه',
  'ساعت مچی',
];

const baseSuggestions = [
  'پیراهن تابستانه',
  'پیراهن مردانه',
  'پیراهن زنانه',
  'پیراهن بچه‌گانه',
  'پیراهن رسمی',
  'کت و شلوار رسمی',
  'لباس مردانه',
  'لباس زنانه',
  'تی‌شرت مردانه',
  'شلوار جین زنانه',
];

const normalize = (s) => s.replace(/ي/g, 'ی').replace(/ك/g, 'ک').toLowerCase();

function Highlight({ text, query }) {
  const i = query ? normalize(text).indexOf(normalize(query)) : -1;
  if (i < 0) return <span className="text-neutral-400">{text}</span>;
  return (
    <>
      <span className="text-neutral-400">{text.slice(0, i)}</span>
      <span className="font-medium text-neutral-900">{text.slice(i, i + query.length)}</span>
      <span className="text-neutral-400">{text.slice(i + query.length)}</span>
    </>
  );
}
function Chip({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-9 rounded-full border border-neutral-200 bg-white px-5 text-xs text-neutral-800"
    >
      {children}
    </button>
  );
}

export default function Search({ resultsHref = '/products', onFilter, onSearch }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const q = query.trim();

  const suggestions = useMemo(() => {
    if (!q) return [];
    const pool = [...new Set([...baseSuggestions, ...products.map((p) => p.title.trim())])];
    const nq = normalize(q);
    const starts = pool.filter((s) => normalize(s).startsWith(nq));
    const contains = pool.filter((s) => !normalize(s).startsWith(nq) && normalize(s).includes(nq));
    return [...starts, ...contains].slice(0, 5);
  }, [q]);

  const submit = (text) => {
    const value = (text ?? query).trim();
    if (!value) return;
    onSearch?.(value);
    router.push(`${resultsHref}?q=${encodeURIComponent(value)}`);
  };
  return (
    <main
      dir="rtl"
      className={"font-vazir mx-auto flex min-h-dvh w-full max-w-md flex-col bg-white px-5 pb-10 pt-6"}
    >
      <div className="mb-5 flex items-center">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900"
        >
          <ArrowRight className="size-5" strokeWidth={1.75} />
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="mb-7 flex items-center gap-3"
      >
        <SearchBar
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          className="w-auto flex-1 border-neutral-100 bg-neutral-50"
        />

        <button
          type="button"
          onClick={onFilter}
          aria-label="فیلتر"
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-black text-white"
        >
          <SlidersHorizontal className="size-5" strokeWidth={1.75} />
        </button>
      </form>

      {q === '' ? (
        <>
          <section className="mb-7">
            <h2 className="mb-3 text-sm font-bold text-neutral-900">دسته‌بندی‌های پرطرفدار</h2>
            <div className="flex flex-wrap gap-2.5">
              {popularCategories.map((c) => (
                <Chip key={c} onClick={() => submit(c)}>
                  {c}
                </Chip>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-sm font-bold text-neutral-900">برندهای پرطرفدار</h2>
            <div className="flex flex-wrap gap-2.5">
              {popularBrands.map((b) => (
                <Chip key={b} onClick={() => submit(b)}>
                  {b}
                </Chip>
              ))}
            </div>
          </section>
        </>
      ) : (
        <>
          {suggestions.length > 0 && (
            <section className="mb-7">
              <h2 className="mb-3 text-sm font-bold text-neutral-900">پیشنهادهای جستجو</h2>
              <ul className="flex flex-col">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => submit(s)}
                      className="w-full py-3 text-right text-sm"
                    >
                      <Highlight text={s} query={q} />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="mb-3 text-sm font-bold text-neutral-900">جستجوهای پرطرفدار</h2>
            <ul className="flex flex-col">
              {popularSearches.map((s) => (
                <li key={s} className="flex items-center justify-between py-3">
                  <button
                    type="button"
                    onClick={() => submit(s)}
                    className="text-right text-sm text-neutral-400"
                  >
                    {s}
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuery(s)}
                    className="text-neutral-400"
                  >
                    <ArrowUpLeft className="size-4" strokeWidth={1.5} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}