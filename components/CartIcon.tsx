"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/components/ui/badge";

export function CartIcon() {
  const { totalItems, isMounted, toggleDrawer } = useCart();

  // Tránh hydration mismatch bằng cách kiểm tra isMounted
  const displayCount = isMounted ? totalItems : 0;

  return (
    <button
      type="button"
      onClick={toggleDrawer}
      id="cart-icon"
      data-testid="cart-icon"
      className="cart-button relative flex items-center justify-center p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
      aria-label="Cart"
      title="Cart"
    >
      <ShoppingBag className="w-6 h-6" />
      <span className="sr-only">Cart</span>
      <Badge
        id="cart-badge"
        data-testid="cart-badge"
        variant="default"
        className="cart-badge absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold shadow-md bg-indigo-600 text-white"
      >
        {displayCount}
      </Badge>
    </button>
  );
}
