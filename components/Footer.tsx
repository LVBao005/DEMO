import React from "react";
import { ShoppingBag, Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-700 font-semibold">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
            <span>NovaTech E-Commerce</span>
            <span className="text-xs text-slate-400 font-normal">| Lab 3: Shopping Cart with Local Storage</span>
          </div>

          <p className="text-xs text-slate-500 flex items-center gap-1">
            Xây dựng bằng <span className="text-indigo-600 font-medium">Next.js</span>,{" "}
            <span className="text-indigo-600 font-medium">Tailwind CSS</span> &{" "}
            <span className="text-indigo-600 font-medium">ShadCN UI</span>
          </p>

          <div className="flex items-center gap-4 text-sm text-slate-500">
            <a
              href="https://github.com/LVBao005/demonj"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
            >
              <Code2 className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
