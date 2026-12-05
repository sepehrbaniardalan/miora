  "use client";
import { useState } from "react";
const fa = (n) => Number(n).toLocaleString("fa-IR");
export default function CartItemCard({
  title = "شومیز زنانه",
  code = "210345",
  size = "M",
  color = "سفید",
  image = "pics/prodCardphotoNumber.jpg",
  unitPrice = 1500000,
  oldPrice = 1500000,
  discountPercent = 10,
  initialPNumber = 1,
  totalPrice = 1500000,
  totalDiscount = 1500000,
  shippingCost = 1500000,
  payable = 1500000,
  onClose,
}) {
  const [prodNumber, setprodNumber] = useState(initialPNumber);
  const [open, setOpen] = useState(false);
  const summary = [
    { label: "قیمت کل محصول", value: totalPrice },
    { label: "قیمت کل تخفیف", value: totalDiscount },
    { label: "هزینه ارسال", value: shippingCost },
  ];

  const svgProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-md rounded-3xl border border-gray-200 bg-white p-4 shadow-sm"
    >
      <div className="flex items-stretch gap-3">
        <div className="min-h-28 w-24 shrink-0 self-stretch overflow-hidden rounded-2xl bg-gray-100">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-900">{title}</h3>
              <p className="mt-1 text-sm text-gray-400">کد محصول: {code}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="حذف"
              className="text-gray-900 transition hover:text-gray-500"
            >
              <svg {...svgProps} className="h-6 w-6">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* سایز / رنگ در راست، باکس تعداد در چپ */}
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm text-gray-700">
              <span>سایز: {size}</span>
              <span className="mx-2 text-gray-300">|</span>
              <span>رنگ: {color}</span>
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-gray-100 px-3 py-2">
              <button
                type="button"
                onClick={() => setprodNumber((q) => q + 1)}
                className="text-gray-700 hover:text-black"
              >
                <svg {...svgProps} className="h-5 w-5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <span className="min-w-4 text-center text-sm font-medium">{fa(prodNumber)}</span>
              <button
                type="button"
                onClick={() => setprodNumber((q) => Math.max(1, q - 1))}
                className="text-gray-700 hover:text-black"
              >
                <svg {...svgProps} className="h-5 w-5">
                  <path d="M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <span className="text-[10px] text-gray-300 line-through">{fa(oldPrice)}</span>
            <span className="text-sm font-bold text-gray-900">
              {fa(unitPrice)} <span className="text-xs font-normal">تومان</span>
            </span>
            <span className="rounded-lg bg-gray-900 px-2 py-1.5 text-xs font-bold text-white">
              {fa(discountPercent)}٪
            </span>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm font-bold text-gray-900">قیمت واحد</span>
        <span className="text-sm font-bold text-gray-900">{fa(unitPrice)} تومان</span>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mx-auto mt-4 flex items-center gap-2 text-sm font-medium text-gray-900"
      >
        <span>{open ? "بستن جزئیات" : "نمایش جزئیات"}</span>
        <svg {...svgProps} className="h-4 w-4">
          <path d={open ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
        </svg>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-2xl bg-gray-100 p-4">
            <h4 className="mb-2 text-sm font-bold text-gray-900">خلاصه سفارش</h4>
            {summary.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between border-b border-dashed border-gray-200 py-3"
              >
                <span className="text-sm text-gray-600">{row.label}</span>
                <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                  {fa(row.value)}
                  <span className="text-xs font-normal text-gray-400">تومان</span>
                </span>
              </div>
            ))}
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-5 py-4">
              <span className="text-sm font-bold text-gray-900">قابل پرداخت</span>
              <span className="flex items-center gap-1 text-sm font-bold text-gray-900">
                {fa(payable)}
                <span className="text-xs font-normal text-gray-400">تومان</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}