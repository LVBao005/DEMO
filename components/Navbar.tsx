"use client";

import React from "react";
import Link from "next/link";
import { Store, CheckCircle2, X } from "lucide-react";
import { CartIcon } from "@/components/CartIcon";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const { lastAddedItem, dismissToast } = useCart();

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md transition-all">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo / Thương hiệu */}
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold text-xl text-slate-900 hover:text-indigo-600 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                <Store className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="leading-tight tracking-tight">NovaTech</span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                  Lab 3 E-Commerce
                </span>
              </div>
            </Link>

            {/* Điều hướng và Chỉ báo giỏ hàng */}
            <nav className="flex items-center gap-6">
              <Link
                href="/"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                Sản phẩm
              </Link>
              <Link
                href="/cart"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors hidden sm:inline-block"
              >
                Giỏ hàng
              </Link>

              <div className="h-5 w-px bg-slate-200 hidden sm:block" />

              {/* CartIcon hiển thị tổng số lượng */}
              <CartIcon />
            </nav>
          </div>
        </div>
      </header>

      {/* Instant Notification Toast khi thêm vào giỏ */}
      {lastAddedItem && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-800 animate-in slide-in-from-bottom-5 duration-300 max-w-md">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div className="text-sm flex-1">
            <span className="font-semibold">{lastAddedItem.quantity}x {lastAddedItem.product.name}</span>
            <span className="text-slate-300 block text-xs">Đã được thêm vào giỏ hàng thành công!</span>
          </div>
          <Link
            href="/cart"
            className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-2.5 py-1.5 rounded-lg transition-colors flex-shrink-0"
          >
            Xem giỏ
          </Link>
          <button
            onClick={dismissToast}
            aria-label="Đóng thông báo"
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
