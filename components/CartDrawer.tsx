"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const {
    isDrawerOpen,
    closeDrawer,
    items,
    updateQuantity,
    removeFromCart,
    totalPrice,
    totalItems,
  } = useCart();

  // Đóng drawer khi nhấn ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    if (isDrawerOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Panel Container */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <aside
          role="dialog"
          aria-modal="true"
          id="cart-section"
          data-testid="cart-section"
          data-testid-drawer="cart-drawer"
          data-testid="cart-drawer"
          className="cart-drawer w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300 z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Giỏ hàng của bạn ({totalItems})
              </h2>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Đóng giỏ hàng"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div
                id="empty-cart-msg"
                data-testid="empty-cart-msg"
                className="flex flex-col items-center justify-center h-full text-center py-12"
              >
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">
                  Giỏ hàng trống
                </h3>
                <p className="text-sm text-slate-500 mb-6">Your cart is empty</p>
                <Button
                  onClick={closeDrawer}
                  className="bg-indigo-600 hover:bg-indigo-700 font-semibold"
                >
                  Khám phá sản phẩm
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => {
                  const subtotal = item.price * item.quantity;
                  return (
                    <div
                      key={item.id}
                      id="cart-item"
                      data-testid="cart-item"
                      className="cart-item flex gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl relative"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white shrink-0 border border-slate-100">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                          unoptimized
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-900 truncate">
                          {item.name}
                        </h4>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Đơn giá: {item.price.toLocaleString("vi-VN")} ₫
                        </div>
                        <div className="text-xs font-semibold text-indigo-600 mt-0.5">
                          Thành tiền: {subtotal.toLocaleString("vi-VN")} ₫
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-200 rounded bg-white overflow-hidden">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Giảm số lượng"
                              className="p-1 hover:bg-slate-100 text-slate-600"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-slate-800">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Tăng số lượng"
                              className="p-1 hover:bg-slate-100 text-slate-600"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Nút xóa sản phẩm */}
                          <Button
                            id="remove-cart-item-btn"
                            data-testid="remove-cart-item-btn"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Xóa"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 h-7 px-2 text-xs flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Xóa</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Drawer Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-slate-600">Tổng tiền:</span>
                <span
                  id="cart-total-price"
                  data-testid="cart-total-price"
                  data-testid-total="cart-total"
                  className="total-price cart-total text-2xl font-extrabold text-indigo-600"
                >
                  {totalPrice.toLocaleString("vi-VN")} ₫
                </span>
              </div>

              <div className="space-y-2">
                <Link href="/cart" onClick={closeDrawer} className="block w-full">
                  <Button variant="outline" className="w-full font-semibold">
                    Xem chi tiết giỏ hàng
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
