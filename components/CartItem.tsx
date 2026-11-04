"use client";

import React from "react";
import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const subtotal = item.price * item.quantity;

  return (
    <div
      id="cart-item"
      data-testid="cart-item"
      className="cart-item flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white border border-slate-200 rounded-xl gap-4 hover:border-slate-300 transition-colors"
    >
      {/* Ảnh và thông tin cơ bản */}
      <div className="flex items-center gap-4 flex-1 min-w-0 w-full sm:w-auto">
        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-100">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="80px"
            className="object-cover object-center"
            unoptimized
          />
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">
            {item.category}
          </span>
          <h4 className="font-semibold text-slate-900 truncate text-base hover:text-indigo-600 transition-colors">
            {item.name}
          </h4>
          <span className="text-sm font-medium text-slate-500 mt-1">
            Đơn giá: <strong className="text-slate-800">{item.price.toLocaleString("vi-VN")} ₫</strong>
          </span>
        </div>
      </div>

      {/* Bộ điều khiển số lượng, Thành tiền và Nút xóa */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
        {/* Bộ tăng/giảm số lượng */}
        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
          <button
            type="button"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            aria-label="Giảm số lượng"
            className="p-2 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-10 text-center text-sm font-semibold text-slate-900 select-none">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            aria-label="Tăng số lượng"
            className="p-2 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Thành tiền (Subtotal) */}
        <div className="text-right min-w-[100px]">
          <span className="block text-xs text-slate-400">Thành tiền</span>
          <span className="text-base font-bold text-slate-900">
            {subtotal.toLocaleString("vi-VN")} ₫
          </span>
        </div>

        {/* Nút xóa sản phẩm */}
        <Button
          id="remove-cart-item-btn"
          data-testid="remove-cart-item-btn"
          variant="ghost"
          size="sm"
          onClick={() => removeFromCart(item.id)}
          aria-label="Xóa"
          className="remove-cart-item-btn text-red-500 hover:text-red-700 hover:bg-red-50 font-medium text-xs px-2.5 py-1.5 flex items-center gap-1 rounded-lg transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Xóa</span>
        </Button>
      </div>
    </div>
  );
}
