"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/components/ui/badge";

export function CartIcon() {
  const { totalItems, isMounted } = useCart();

  // Tránh hydration mismatch bằng cách kiểm tra isMounted
  const displayCount = isMounted ? totalItems : 0;

  return (
    <Link
      href="/cart"
      id="cart-icon"
      className="relative flex items-center justify-center p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      aria-label="Xem giỏ hàng"
    >
      <ShoppingBag className="w-6 h-6" />
      {displayCount > 0 && (
        <Badge
          id="cart-badge"
          variant="default"
          className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold shadow-md bg-indigo-600 text-white animate-in zoom-in-75 duration-200"
        >
          {displayCount > 99 ? "99+" : displayCount}
        </Badge>
      )}
    </Link>
  );
}
