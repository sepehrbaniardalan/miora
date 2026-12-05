import clsx from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-1", "display-2", "display-3",
            "h1", "h2", "h3", "h4", "h5", "h6",
            "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8",
            "button1", "button2",
            "c1", "c2", "c3",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}