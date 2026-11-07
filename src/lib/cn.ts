import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const merge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "mega", "mega-sm", "amount", "page-lg", "display-xl", "page", "display", "heading",
            "status", "title", "section", "lead", "body", "control", "small", "caption",
            "tiny", "micro", "logo-sm", "logo-md", "logo-lg",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs));
}
