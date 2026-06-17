import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string): string {
  if (currency === "USD") return `$${price.toLocaleString("en-US")}`;
  if (currency === "GEL") return `${price.toLocaleString("en-US")}₾`;
  return `€${price.toLocaleString("en-US")}`;
}
