"use client";
import { useState } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const trackVariants = cva(
    "relative inline-flex shrink-0 items-center rounded-full transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:ring-offset-2",
    {
        variants: {
            size: {
                lg: "h-11 w-[90px]",
                sm: "h-9 w-[72px]",
            },
            checked: {
                true: "bg-black shadow-[0_10px_14px_-4px_rgba(0,0,0,0.3)]",
                false: "bg-[#E0E0E2]",
            },
            disabled: {
                true: "cursor-not-allowed opacity-50",
                false: "cursor-pointer",
            },
        },
        defaultVariants: {
            size: "lg",
            checked: false,
            disabled: false,
        },
    }
);

const thumbVariants = cva(
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-transform duration-200",
    {
        variants: {
            size: {
                lg: "size-[34px] left-[5px]",
                sm: "size-7 left-1",
            },
            checked: {
                true: "",
                false: "translate-x-0",
            },
        },
        compoundVariants: [
            { size: "lg", checked: true, class: "translate-x-[46px]" },
            { size: "sm", checked: true, class: "translate-x-9" },
        ],
        defaultVariants: {
            size: "lg",
            checked: false,
        },
    }
);
export default function Toggle({
    size = "lg",
    checked,
    defaultChecked = false,
    disabled = false,
    onCheckedChange,
    label = "تغییر وضعیت",
    className,
    ...props
}) {
    const [inner, setInner] = useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isOn = isControlled ? checked : inner;
    const handleClick = () => {
        if (disabled) return;
        if (!isControlled) setInner(!isOn);
        onCheckedChange?.(!isOn);
    };
    return (
        <button
            type="button"
            dir="ltr"
            role="switch"
            aria-checked={isOn}
            aria-label={label}
            disabled={disabled}
            onClick={handleClick}
            className={cn(trackVariants({ size, checked: isOn, disabled, className }))}
            {...props}>
            <span className={thumbVariants({ size, checked: isOn })} />
        </button>
    );
}

