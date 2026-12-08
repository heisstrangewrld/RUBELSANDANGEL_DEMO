"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import type { Branch, CartItem, MenuItem } from "@/types/database";

/* -------------------------------------------------------------------------- */
/*                                TOAST CONTEXT                               */
/* -------------------------------------------------------------------------- */

type ToastVariant = "success" | "error" | "info";

interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (toast: Omit<ToastItem, "id">) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside AppProviders");
  }
  return ctx;
}

/* -------------------------------------------------------------------------- */
/*                               BRANCH CONTEXT                               */
/* -------------------------------------------------------------------------- */

interface BranchContextValue {
  branches: Branch[];
  selectedBranch: Branch | null;
  selectBranchBySlug: (slug: string) => void;
  selectBranchById: (id: string) => void;
}

const BranchContext = createContext<BranchContextValue | null>(null);

export function useBranch() {
  const ctx = useContext(BranchContext);
  if (!ctx) {
    throw new Error("useBranch must be used inside AppProviders");
  }
  return ctx;
}

/* -------------------------------------------------------------------------- */
/*                                CART CONTEXT                                */
/* -------------------------------------------------------------------------- */

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  totalAmount: number;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (
    item: Pick<MenuItem, "id" | "name" | "slug" | "price" | "image_url">,
    quantity?: number,
    notes?: string
  ) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  updateNotes: (menuItemId: string, notes: string) => void;
  removeItem: (menuItemId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside AppProviders");
  }
  return ctx;
}

/* -------------------------------------------------------------------------- */
/*                                APP PROVIDERS                               */
/* -------------------------------------------------------------------------- */

const BRANCH_STORAGE_KEY = "ra_selected_branch_slug";
const CART_STORAGE_KEY = "ra_whatsapp_order_cart";

export function AppProviders({
  children,
  initialBranches,
}: {
  children: React.ReactNode;
  initialBranches: Branch[];
}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  // Hydrate branch selection from URL ?branch= or localStorage
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const branchParam = params.get("branch");
      if (
        branchParam &&
        initialBranches.some((b) => b.slug === branchParam)
      ) {
        setSelectedSlug(branchParam);
        localStorage.setItem(BRANCH_STORAGE_KEY, branchParam);
        return;
      }

      const savedSlug = localStorage.getItem(BRANCH_STORAGE_KEY);
      if (savedSlug && initialBranches.some((b) => b.slug === savedSlug)) {
        setSelectedSlug(savedSlug);
      } else if (initialBranches.length > 0) {
        setSelectedSlug(initialBranches[0].slug);
      }
    } catch {
      if (initialBranches.length > 0) {
        setSelectedSlug(initialBranches[0].slug);
      }
    }
  }, [initialBranches]);

  // Hydrate cart from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // ignore invalid storage
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const showToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const selectBranchBySlug = useCallback((slug: string) => {
    setSelectedSlug(slug);
    try {
      localStorage.setItem(BRANCH_STORAGE_KEY, slug);
    } catch {
      // ignore
    }
  }, []);

  const selectBranchById = useCallback(
    (id: string) => {
      const found = initialBranches.find((b) => b.id === id);
      if (found) {
        selectBranchBySlug(found.slug);
      }
    },
    [initialBranches, selectBranchBySlug]
  );

  const selectedBranch = useMemo(() => {
    if (!selectedSlug) return initialBranches[0] ?? null;
    return (
      initialBranches.find((b) => b.slug === selectedSlug) ??
      initialBranches[0] ??
      null
    );
  }, [initialBranches, selectedSlug]);

  const addItem = useCallback(
    (
      menuItem: Pick<MenuItem, "id" | "name" | "slug" | "price" | "image_url">,
      quantity = 1,
      notes?: string
    ) => {
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.menuItem.id === menuItem.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
            notes: notes?.trim() ? notes.trim() : updated[idx].notes,
          };
          return updated;
        }
        return [...prev, { menuItem, quantity, notes: notes?.trim() }];
      });
      showToast({
        title: "Added to WhatsApp order",
        description: `${quantity}x ${menuItem.name}`,
        variant: "success",
      });
    },
    [showToast]
  );

  const updateQuantity = useCallback((menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.menuItem.id !== menuItemId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.menuItem.id === menuItemId ? { ...i, quantity } : i
      )
    );
  }, []);

  const updateNotes = useCallback((menuItemId: string, notes: string) => {
    setItems((prev) =>
      prev.map((i) =>
        i.menuItem.id === menuItemId ? { ...i, notes } : i
      )
    );
  }, []);

  const removeItem = useCallback((menuItemId: string) => {
    setItems((prev) => prev.filter((i) => i.menuItem.id !== menuItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const totalAmount = useMemo(
    () =>
      items.reduce(
        (sum, i) => sum + Number(i.menuItem.price) * i.quantity,
        0
      ),
    [items]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      <BranchContext.Provider
        value={{
          branches: initialBranches,
          selectedBranch,
          selectBranchBySlug,
          selectBranchById,
        }}
      >
        <CartContext.Provider
          value={{
            items,
            totalCount,
            totalAmount,
            isDrawerOpen,
            setDrawerOpen,
            addItem,
            updateQuantity,
            updateNotes,
            removeItem,
            clearCart,
          }}
        >
          {children}

          {/* Toast Stack */}
          <div className="pointer-events-none fixed bottom-20 right-4 z-50 flex max-w-sm flex-col gap-2 sm:bottom-6">
            <AnimatePresence>
              {toasts.map((toast) => (
                <motion.div
                  key={toast.id}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-[#2E2A25] bg-[#1E1E1E] p-4 shadow-xl"
                >
                  {toast.variant === "success" && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  )}
                  {toast.variant === "error" && (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  )}
                  {toast.variant === "info" && (
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#F49A36]" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#FFF8EF]">
                      {toast.title}
                    </p>
                    {toast.description && (
                      <p className="mt-0.5 text-xs text-[#A89F94]">
                        {toast.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={() =>
                      setToasts((prev) => prev.filter((t) => t.id !== toast.id))
                    }
                    className="rounded-lg p-1 text-[#A89F94] hover:bg-[#2A2A2A] hover:text-[#FFF8EF]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </CartContext.Provider>
      </BranchContext.Provider>
    </ToastContext.Provider>
  );
}

