import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { MessageSquare } from "lucide-react";

const iconButtonVariants = cva(
    "inline-flex shrink-0 items-center justify-center select-none transition-colors",
    {
        variants: {
            variant: {
                filled: "border border-transparent",
                outline: "border bg-white",
                ghost: "border border-transparent bg-transparent",
            },
            size: {
                sm: "size-7 rounded-full",
                md: "size-9 rounded-xl",
                lg: "size-[42px] rounded-2xl",
            },
            state: {
                default: "cursor-pointer",
                selected: "cursor-pointer",
                disabled: "cursor-not-allowed",
            },
        },
        compoundVariants: [
            // filled
            { variant: "filled", state: "default", class: "bg-black text-white" },
            { variant: "filled", state: "selected", class: "bg-[#222222] text-white" },
            { variant: "filled", state: "disabled", class: "bg-[#D9D9D9] text-[#9B9B9B]" },
            // outline
            { variant: "outline", state: "default", class: "border-black text-black" },
            { variant: "outline", state: "selected", class: "border-[#222222] text-[#222222]" },
            { variant: "outline", state: "disabled", class: "border-[#B5B5B5] text-[#9B9B9B]" },
            // ghost
            { variant: "ghost", state: "default", class: "text-black" },
            { variant: "ghost", state: "selected", class: "text-[#222222]" },
            { variant: "ghost", state: "disabled", class: "text-[#9B9B9B]" },
        ],
        defaultVariants: {
            variant: "filled",
            size: "md",
            state: "default",
        },
    }
);
const iconSizes = {
    sm: "size-3",
    md: "size-4",
    lg: "size-[18px]",
};
export default function SimpleButton ({
    variant,
    size = "md",
    selected = false,
    disabled = false,
    icon: Icon = MessageSquare,
    label = "پیام",
    className,
    ...props
}) {
    const state = disabled ? "disabled" : selected ? "selected" : "default";

    return (
        <button
            type="button"
            dir="rtl"
            disabled={disabled}
            aria-label={label}
            aria-pressed={selected}
            className={cn(iconButtonVariants({ variant, size, state, className }))}
            {...props}>
            <Icon strokeWidth={1.5} className={iconSizes[size]} />
        </button>
    );
}