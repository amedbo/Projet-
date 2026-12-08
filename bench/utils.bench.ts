import { test } from "vitest";
import * as button from "../.bench-app/components/ui/button";
import * as utils from "../.bench-app/lib/utils";

// Read the exports once: each access through the module namespace goes through
// a getter that would be measured too.
const { cn } = utils;
const { buttonVariants } = button;

const variants = [
  "default",
  "destructive",
  "outline",
  "secondary",
  "ghost",
  "link",
] as const;
const sizes = ["default", "sm", "lg", "icon"] as const;

// 200 distinct class lists, more than a typical page, with conflicting
// Tailwind utilities that tailwind-merge has to resolve.
const classLists = Array.from({ length: 200 }, (_, i) => [
  "p-2 border border-gray-300 rounded",
  `p-${(i % 8) + 1}`,
  i % 2 === 0 ? "bg-blue-500 hover:bg-blue-700" : "bg-red-500 hover:bg-red-700",
  `text-${["sm", "lg", "xl"][i % 3]} font-bold`,
  i % 5 === 0 && "hidden",
  { [`mt-${i % 6}`]: true, "mx-auto": i % 4 === 0 },
]);

test("class names", async ({ bench }) => {
  await bench.compare(
    bench("cn, 200 distinct class lists", () => {
      for (const classes of classLists) {
        cn(...classes);
      }
    }),
    bench("buttonVariants, all variants and sizes", () => {
      for (const variant of variants) {
        for (const size of sizes) {
          buttonVariants({ variant, size, className: "w-full px-6" });
        }
      }
    }),
  );
});
