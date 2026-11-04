"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus, ShoppingCart, Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1200);
    // Reset bộ chọn số lượng về 1 sau khi thêm
    setQuantity(1);
  };

  return (
    <Card
      id="product-card"
      data-testid="product-card"
      className="product-card flex flex-col h-full overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow duration-300 group bg-white"
    >
      {/* Hình ảnh sản phẩm */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant="default" className="shadow-sm">
              {product.badge}
            </Badge>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="backdrop-blur-sm bg-white/80 text-slate-700">
            {product.category}
          </Badge>
        </div>
      </div>

      {/* Nội dung thông tin sản phẩm */}
      <CardContent className="flex flex-col flex-1 p-5">
        <h3 className="font-semibold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
          <span className="text-2xl font-bold text-slate-900">
            {product.price.toLocaleString("vi-VN")} ₫
          </span>
          {product.rating && (
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              ★ {product.rating}
            </span>
          )}
        </div>
      </CardContent>

      {/* Bộ chọn số lượng và nút Thêm vào giỏ */}
      <CardFooter className="flex flex-col gap-3 p-5 pt-0 bg-white">
        <div className="flex items-center justify-between w-full">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Số lượng:
          </span>
          {/* Quantity selector */}
          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={quantity <= 1}
              aria-label="Giảm số lượng"
              className="p-1.5 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-slate-700 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center text-sm font-semibold text-slate-800 select-none">
              {quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              aria-label="Tăng số lượng"
              className="p-1.5 hover:bg-slate-200 transition-colors text-slate-700 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Add to Cart Button (ShadCN UI Button) */}
        <Button
          id="add-to-cart-btn"
          data-testid="add-to-cart-btn"
          onClick={handleAddToCart}
          variant="default"
          className={`w-full font-semibold transition-all duration-200 cursor-pointer ${
            isAdded ? "bg-emerald-600 hover:bg-emerald-700" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-4 h-4 mr-1 text-white animate-in zoom-in" />
              Đã thêm vào giỏ
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 mr-1" />
              Thêm vào giỏ
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
