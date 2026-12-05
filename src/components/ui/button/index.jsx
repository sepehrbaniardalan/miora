import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { MessageSquare } from "lucide-react";
const buttonVariants = cva(
    "inline-flex items-center justify-center font-medium whitespace-nowrap select-none transition-colors",
    {
        variants: {
            variant: {
                filled: "border border-transparent",
                outline: "border bg-white",
                ghost: "border border-transparent bg-transparent",
            },
            size: {
                sm: "h-9 min-w-28 gap-1.5 px-3 text-xs rounded-xl",
                md: "h-[43px] min-w-32 gap-2 px-4 text-sm rounded-2xl",
                lg: "h-[50px] min-w-32 gap-2.5 px-4 text-base rounded-2xl",
            },
            // سه وضعیت: default / select / disable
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
    md: "size-[18px]",
    lg: "size-5",
};

export default function Button({
    variant,
    size = "md",
    selected = false,
    disabled = false,
    label = "عنوان دکمه",
    icon: Icon = MessageSquare,
    className,
    ...props
}) {
    const state = disabled ? "disabled" : selected ? "selected" : "default";
    return (
        <button
            type="button"
            dir="rtl"
            disabled={disabled}
            aria-pressed={selected}
            className={cn(buttonVariants({ variant, size, state, className }))}
            {...props}>
            {Icon && <Icon strokeWidth={1.5} className={iconSizes[size]} />}
            <span>{label}</span>
            {Icon && <Icon strokeWidth={1.5} className={iconSizes[size]} />}
        </button>
    );
}
export function ButtonShowcase() {
    const variants = ["filled", "outline", "ghost"];
    const sizes = ["sm", "md", "lg"];
    return (
        <div dir="rtl" className="flex flex-col gap-10 p-8">
            {variants.map((v) => (
                <div key={v} className="flex flex-col gap-4">
                    {sizes.map((s) => (
                        <div key={s} className="flex items-center gap-10">
                            <Button variant={v} size={s} />
                            <Button variant={v} size={s} selected />
                            <Button variant={v} size={s} disabled />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}