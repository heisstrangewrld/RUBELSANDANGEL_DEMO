"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/Button";
import { formatNaira } from "@/lib/utils/format";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp/order";
import type { WhatsAppSettings } from "@/types/database";

export function WhatsAppOrderDrawer({
  whatsappSettings,
}: {
  whatsappSettings: WhatsAppSettings;
}) {
  const {
    items,
    totalCount,
    totalAmount,
    isDrawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [instructions, setInstructions] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCheckoutOnWhatsApp = () => {
    setErrorMsg(null);
    if (items.length === 0) return;

    const { url, error } = buildWhatsAppOrderUrl(
      whatsappSettings.business_number,
      {
        items,
        instructions,
        greeting: whatsappSettings.default_greeting || "Hello JUSTFUN!",
      }
    );

    if (error || !url) {
      setErrorMsg(
        error ??
          "WhatsApp business number is not configured yet. Please use Online Checkout below."
      );
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="JUSTFUN Order Bag"
        >
          <div
            className="fixed inset-0"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#2A2A2A] bg-[#090909] text-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2A2A2A] bg-[#151515] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Your Order ({totalCount})
                  </h2>
                  <p className="text-xs text-[#A1A1A1]">
                    Checkout online or send via WhatsApp
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close order drawer"
                onClick={() => setDrawerOpen(false)}
                className="rounded-xl p-2 text-[#A1A1A1] hover:bg-[#1E1E1E] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="mt-10 rounded-3xl border border-dashed border-[#2A2A2A] bg-[#151515] p-8 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#E50914]" />
                  <h3 className="mt-3 text-base font-bold text-white">
                    Your order list is empty
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1A1]">
                    Add delicious dishes from the JUSTFUN menu to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#2A2A2A] bg-[#1E1E1E] p-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-white">
                          {item.menuItem.name}
                        </p>
                        <p className="text-xs font-semibold text-[#E50914]">
                          {formatNaira(item.menuItem.price)} each
                        </p>
                        {item.notes && (
                          <p className="mt-1 text-xs text-[#A1A1A1]">
                            Note: {item.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-xl border border-[#2A2A2A] bg-[#151515]">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.menuItem.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.menuItem.id,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 text-white hover:text-[#E50914]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.menuItem.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.menuItem.id,
                                item.quantity + 1
                              )
                            }
                            className="p-1.5 text-white hover:text-[#E50914]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove ${item.menuItem.name}`}
                          onClick={() => removeItem(item.menuItem.id)}
                          className="rounded-lg p-1.5 text-[#A1A1A1] hover:text-[#E50914]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label
                      htmlFor="order-instructions"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#A1A1A1]"
                    >
                      Additional Instructions (Optional)
                    </label>
                    <textarea
                      id="order-instructions"
                      rows={3}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="E.g. Extra spice, dine-in, or pickup time..."
                      className="w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] p-3 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#2A2A2A] bg-[#151515] p-5">
                {errorMsg && (
                  <div className="mb-3 flex items-start gap-2.5 rounded-2xl border border-amber-700/50 bg-amber-950/50 p-3 text-xs text-amber-200">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <p>{errorMsg}</p>
                  </div>
                )}

                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#A1A1A1]">
                    Estimated Total
                  </span>
                  <span className="text-xl font-extrabold text-white">
                    {formatNaira(totalAmount)}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <Link
                    href="/order"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#E50914] px-5 text-sm font-extrabold text-white hover:bg-[#F41B26]"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Button
                    type="button"
                    variant="forest"
                    size="md"
                    onClick={handleCheckoutOnWhatsApp}
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order on WhatsApp
                  </Button>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="py-1.5 text-xs font-semibold text-[#A1A1A1] hover:text-[#E50914]"
                  >
                    Clear order list
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
