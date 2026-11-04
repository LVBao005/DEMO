"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  ArrowLeft,
  Trash2,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/CartItem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CartPage() {
  const { items, clearCart, totalItems, totalPrice, isMounted } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // Tránh hydration mismatch
  if (!isMounted) {
    return (
      <main
        id="cart-section"
        data-testid="cart-section"
        data-testid-drawer="cart-drawer"
        data-testid="cart-drawer"
        className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center"
      >
        <div className="animate-pulse space-y-4 max-w-md mx-auto">
          <div className="h-8 bg-slate-200 rounded w-1/2 mx-auto"></div>
          <div className="h-32 bg-slate-200 rounded"></div>
        </div>
      </main>
    );
  }

  const shippingFee = 0;
  const grandTotal = totalPrice;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      clearCart();
    }, 1500);
  };

  // Trạng thái thanh toán thành công
  if (checkoutComplete) {
    return (
      <main className="container mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="p-8 sm:p-12 bg-white rounded-3xl border border-slate-200 shadow-xl">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
            Đặt hàng Thành công!
          </h2>
          <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
            Cảm ơn bạn đã mua sắm tại NovaTech. Dữ liệu giỏ hàng đã được xóa sạch trong Local Storage và trạng thái đã được cập nhật.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setCheckoutComplete(false)}
              className="bg-indigo-600 hover:bg-indigo-700 font-semibold"
            >
              <Link href="/" className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Tiếp tục mua hàng
              </Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  // Trạng thái giỏ hàng trống
  if (items.length === 0) {
    return (
      <main
        id="cart-section"
        data-testid="cart-section"
        data-testid-drawer="cart-drawer"
        data-testid="cart-drawer"
        className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div
          id="empty-cart-msg"
          data-testid="empty-cart-msg"
          className="max-w-md mx-auto text-center p-8 sm:p-12 bg-white rounded-3xl border border-slate-200 shadow-sm"
        >
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Giỏ hàng trống
          </h2>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed">
            Your cart is empty. Bạn chưa thêm bất kỳ sản phẩm nào vào giỏ hàng.
          </p>
          <Link href="/">
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 font-semibold shadow-md shadow-indigo-100 py-6 cursor-pointer">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Khám phá sản phẩm ngay
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main
      id="cart-section"
      data-testid="cart-section"
      data-testid-drawer="cart-drawer"
      data-testid="cart-drawer"
      className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb & Tiêu đề */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-indigo-600 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Quay lại mua sắm
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Giỏ hàng của bạn
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Đang có <strong>{totalItems}</strong> sản phẩm trong giỏ hàng
          </p>
        </div>

        {/* Nút xóa sạch giỏ hàng */}
        <Button
          variant="outline"
          size="sm"
          onClick={clearCart}
          className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 self-start sm:self-auto cursor-pointer"
        >
          <Trash2 className="w-4 h-4 mr-1.5" />
          Xóa toàn bộ giỏ hàng
        </Button>
      </div>

      {/* Bố cục 2 cột: Danh sách sản phẩm & Tóm tắt đơn hàng */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Danh sách CartItem (8 cột trên Desktop) */}
        <section className="lg:col-span-8 space-y-4">
          <div className="space-y-3">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="flex items-center justify-between p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl text-indigo-900 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-4 h-4 text-indigo-600 flex-shrink-0" />
              Dữ liệu giỏ hàng đã được tự động lưu vào Local Storage trên trình duyệt của bạn.
            </span>
          </div>
        </section>

        {/* Cột Tóm tắt Đơn hàng - Order Summary (4 cột trên Desktop) */}
        <aside className="lg:col-span-4 sticky top-24">
          <Card className="border-slate-200 shadow-md bg-white">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-900">
                Tóm tắt đơn hàng
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 pt-5">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Tạm tính ({totalItems} sản phẩm)</span>
                <span className="font-semibold text-slate-900">
                  {totalPrice.toLocaleString("vi-VN")} ₫
                </span>
              </div>

              <div className="flex justify-between text-sm text-slate-600">
                <span>Phí vận chuyển</span>
                <span className="font-semibold text-slate-900">
                  <span className="text-emerald-600 font-bold">Miễn phí</span>
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4 flex justify-between items-baseline">
                <div>
                  <span className="text-base font-bold text-slate-900 block">
                    Tổng thanh toán
                  </span>
                  <span className="text-xs text-slate-400">Đã bao gồm VAT</span>
                </div>
                <span
                  id="cart-total-price"
                  data-testid="cart-total-price"
                  data-testid-total="cart-total"
                  className="total-price cart-total text-2xl font-extrabold text-indigo-600"
                >
                  {grandTotal.toLocaleString("vi-VN")} ₫
                </span>
              </div>

              {/* Nút tiến hành thanh toán */}
              <Button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-6 text-base shadow-md shadow-indigo-100 mt-2 cursor-pointer"
              >
                {isCheckingOut ? (
                  "Đang xử lý đơn hàng..."
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 mr-2" />
                    Tiến hành thanh toán
                  </>
                )}
              </Button>

              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Bảo mật thanh toán 256-bit SSL</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-indigo-600" />
                  <span>Đổi trả miễn phí trong vòng 7 ngày</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
