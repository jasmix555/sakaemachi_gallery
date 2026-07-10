"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useCart } from "./CartContext";
import type { Product } from "@/data/businesses";
import QuickView from "@/components/QuickView/QuickView";
import Toaster, { type Toast } from "@/components/Toast/Toaster";

interface UIValue {
  /** Open the quick-view / add-to-cart confirmation modal. */
  openQuickView: (product: Product) => void;
  /** Show a "added to cart" toast (used by pages that add directly). */
  notifyCart: (product: Product, qty: number) => void;
}

const UIContext = createContext<UIValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const { add } = useCart();
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const notifyCart = useCallback(
    (product: Product, qty: number) => {
      const id = ++idRef.current;
      setToasts((list) => [...list, { id, name: product.name, qty }]);
      window.setTimeout(() => dismiss(id), 3600);
    },
    [dismiss]
  );

  const handleAdd = useCallback(
    (product: Product, qty: number) => {
      add(product.slug, qty);
      notifyCart(product, qty);
      setQuickView(null);
    },
    [add, notifyCart]
  );

  const value = useMemo<UIValue>(
    () => ({ openQuickView: setQuickView, notifyCart }),
    [notifyCart]
  );

  return (
    <UIContext.Provider value={value}>
      {children}
      <QuickView product={quickView} onClose={() => setQuickView(null)} onAdd={handleAdd} />
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
