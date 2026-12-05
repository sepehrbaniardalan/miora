import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Search, Mic } from "lucide-react";
const searchVariants = cva(
    "flex items-center justify-between w-full h-12 rounded-2xl border px-3 transition-all",
    {
        variants: {
            variant: {
                light: "border-gray-200 bg-white text-gray-400 w-106",
                dark: "border-gray-400 bg-white text-gray-700 w-106",
            },
        },
        defaultVariants: {
            variant: "light",
        },
    }
);
export default function SearchBar({
    variant,
    placeholder = "جستجو",
    className,
}) {
    return (
        <div
            className={cn(searchVariants({ variant, className }))}
            dir="rtl">
            <div className="flex items-center gap-2 w-full">
                <Search  />
                <span>{placeholder}</span>
            </div>
            <Mic />
        </div>
    );
}