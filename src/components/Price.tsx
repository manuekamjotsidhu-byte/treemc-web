"use client";
import { useCurrency } from "../context/CurrencyContext";

/** A price from the catalog (rupees), shown in the visitor's chosen currency. */
export default function Price({ inr }: { inr: number }) {
  const { formatPrice } = useCurrency();
  return <>{formatPrice(inr)}</>;
}
