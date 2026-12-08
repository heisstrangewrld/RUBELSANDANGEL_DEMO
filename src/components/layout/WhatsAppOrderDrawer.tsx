"use client";

import React, { useState } from "react";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  AlertTriangle,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useBranch, useCart } from "@/components/providers/AppProviders";
import { BranchSelector } from "@/components/layout/BranchSelector";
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
  const { selectedBranch } = useBranch();
  const [instructions, setInstructions] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const effectiveNumber =
    selectedBranch?.whatsapp_number?.trim() ||
    whatsappSettings.business_number?.trim() ||
    "";

  const handleCheckoutOnWhatsApp = () => {
    setErrorMsg(null);
    if (items.length === 0) return;

    const branchName = selectedBranch?.name ?? "Lagos Branch";
    const { url, error } = buildWhatsAppOrderUrl(effectiveNumber, {
      branchName,
      items,
      instructions,
      greeting: whatsappSettings.default_greeting || "Hello Rubels and Angels!",
    });

    if (error || !url) {
      setErrorMsg(
        error ??
          "Official WhatsApp business number is not configured yet. Please configure it in Admin > Settings."
      );
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#202020]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Order Summary"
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
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#2E2A25] bg-[#141414] text-[#FFF8EF] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2E2A25] bg-[#1A1A1A] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F49A36]/15 text-[#F49A36]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#FFF8EF]">
                    Your Order ({totalCount})
                  </h2>
                  <p className="text-xs text-[#A89F94]">
                    Review items and send via WhatsApp
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close order drawer"
                onClick={() => setDrawerOpen(false)}
                className="rounded-xl p-2 text-[#A89F94] hover:bg-[#242424] hover:text-[#FFF8EF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="mb-4 rounded-2xl border border-[#2E2A25] bg-[#1A1A1A] p-3.5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#A89F94]">
                  Ordering From Branch
                </p>
                <BranchSelector className="w-full" />
              </div>

              {items.length === 0 ? (
                <div className="mt-10 rounded-3xl border border-dashed border-[#33302B] bg-[#1A1A1A] p-8 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#F49A36]" />
                  <h3 className="mt-3 text-base font-bold text-[#FFF8EF]">
                    Your order list is empty
                  </h3>
                  <p className="mt-1 text-sm text-[#A89F94]">
                    Add delicious dishes from our menu to prepare your WhatsApp
                    order.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#2E2A25] bg-[#1A1A1A] p-3.5 shadow-2xs"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#FFF8EF]">
                          {item.menuItem.name}
                        </p>
                        <p className="text-xs font-semibold text-[#F49A36]">
                          {formatNaira(item.menuItem.price)} each
                        </p>
                        {item.notes && (
                          <p className="mt-1 text-xs text-[#A89F94]">
                            Note: {item.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-xl border border-[#33302B] bg-[#242424]">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.menuItem.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.menuItem.id,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 text-[#FFF8EF] hover:text-[#F49A36]"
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
                            className="p-1.5 text-[#FFF8EF] hover:text-[#F49A36]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove ${item.menuItem.name}`}
                          onClick={() => removeItem(item.menuItem.id)}
                          className="rounded-lg p-1.5 text-[#A89F94] hover:bg-red-950/50 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label
                      htmlFor="order-instructions"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#A89F94]"
                    >
                      Additional Instructions (Optional)
                    </label>
                    <textarea
                      id="order-instructions"
                      rows={3}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="E.g. Extra pepper, dine-in table 4, or pickup in 20 mins..."
                      className="w-full rounded-2xl border border-[#33302B] bg-[#1E1E1E] p-3 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#2E2A25] bg-[#1A1A1A] p-5">
                {errorMsg && (
                  <div className="mb-3 flex items-start gap-2.5 rounded-2xl border border-amber-700/50 bg-amber-950/50 p-3 text-xs text-amber-200">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <p>{errorMsg}</p>
                  </div>
                )}

                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#A89F94]">
                    Estimated Total
                  </span>
                  <span className="text-xl font-extrabold text-[#FFF8EF]">
                    {formatNaira(totalAmount)}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    type="button"
                    variant="forest"
                    size="lg"
                    onClick={handleCheckoutOnWhatsApp}
                    className="w-full"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Order on WhatsApp
                  </Button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="py-1.5 text-xs font-semibold text-[#A89F94] hover:text-red-400"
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

