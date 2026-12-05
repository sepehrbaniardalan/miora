"use client";
import { useEffect, useRef, useState } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const FA = "۰۱۲۳۴۵۶۷۸۹";
const AR = "٠١٢٣٤٥٦٧٨٩";
const toFa = (s) => String(s).replace(/\d/g, (d) => FA[d]);
const toEn = (s) =>
    String(s)
        .replace(/[۰-۹]/g, (d) => FA.indexOf(d))
        .replace(/[٠-٩]/g, (d) => AR.indexOf(d));

const otpVariants = cva(
    "size-[60px] rounded-2xl border bg-white text-center text-xl font-bold outline-none transition-colors",
    {
        variants: {
            status: {
                default: "border-gray-200 text-gray-900 focus:bg-gray-100",
                error: "border-red-500 text-red-500",
                success: "border-emerald-600 text-emerald-600",
            },
        },
        defaultVariants: {
            status: "default",
        },
    }
);

export default function OtpInput({
    length = 5,
    status,
    seconds = 80,
    onComplete,
    onResend,
    onEditNumber,
    className,
}) {
    const [values, setValues] = useState(Array(length).fill(""));
    const [left, setLeft] = useState(seconds);
    const refs = useRef([]);

    useEffect(() => {
        if (left <= 0) return;
        const t = setTimeout(() => setLeft((l) => l - 1), 1000);
        return () => clearTimeout(t);
    }, [left]);

    const setAt = (i, v) => {
        const next = [...values];
        next[i] = v;
        setValues(next);
        if (next.every(Boolean)) onComplete?.(next.join(""));
    };

    const handleChange = (i, e) => {
        const digits = toEn(e.target.value).replace(/\D/g, "");
        if (!digits) return setAt(i, "");
        setAt(i, digits.slice(-1));
        if (i < length - 1) refs.current[i + 1]?.focus();
    };

    const handleKeyDown = (i, e) => {
        if (e.key === "Backspace" && !values[i] && i > 0) {
            refs.current[i - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const digits = toEn(e.clipboardData.getData("text"))
            .replace(/\D/g, "")
            .slice(0, length);
        if (!digits) return;
        setValues(Array.from({ length }, (_, i) => digits[i] ?? ""));
        refs.current[Math.min(digits.length, length - 1)]?.focus();
        if (digits.length === length) onComplete?.(digits);
    };

    const handleResend = () => {
        setLeft(seconds);
        setValues(Array(length).fill(""));
        refs.current[0]?.focus();
        onResend?.();
    };
    const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    return (
        <div dir="rtl" className={cn("w-full max-w-sm", className)}>
            <div dir="ltr" className="flex items-center justify-between gap-3.5">
                {values.map((v, i) => (
                    <input
                        key={i}
                        ref={(el) => (refs.current[i] = el)}
                        type="text"
                        inputMode="numeric"
                        autoComplete={i === 0 ? "one-time-code" : "off"}
                        maxLength={2}
                        value={toFa(v)}
                        onChange={(e) => handleChange(i, e)}
                        onKeyDown={(e) => handleKeyDown(i, e)}
                        onPaste={handlePaste}
                        onFocus={(e) => e.target.select()}
                        className={otpVariants({ status })}
                    />
                ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
                {left > 0 ? (
                    <span className="text-gray-700">{toFa(time)} تا ارسال مجدد کد</span>
                ) : (
                    <button type="button" onClick={handleResend} className="text-blue-600">
                        ارسال مجدد کد
                    </button>
                )}
                <button type="button" onClick={onEditNumber} className="text-blue-600">
                    ویرایش شماره
                </button>
            </div>
        </div>
    );
}

