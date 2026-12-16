// Source: the cn helper of shadcn/ui, https://ui.shadcn.com/docs/installation/manual
// MIT licence, shadcn. The registry now imports cn from the "cn" package. This file keeps the
// clsx and tailwind-merge form of cn, which the "cn" package replaces with the same result.
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
