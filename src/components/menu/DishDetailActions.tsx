"use client";

import React, { useState } from "react";
import { MessageCircle, Minus, Plus, ShoppingBag, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BranchSelector } from "@/components/layout/BranchSelector";
import { useBranch, useCart } from "@/components/providers/AppProviders";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp/order";
import { formatNaira } from "@/lib/utils/format";
import type { MenuItem, WhatsAppSettings } from "@/types/database";

export function DishDetailActions({
  dish,
  whatsappSettings,
}: {
  dish: MenuItem;
  whatsappSettings: WhatsAppSettings;
}) {
  const { addItem, setDrawerOpen } = useCart();
  const { selectedBranch } = useBranch();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [waError, setWaError] = useState<string | null>(null);

  const handleAddToOrder = () => {
    addItem(dish, quantity, notes);
    setDrawerOpen(true);
  };

  const handleDirectWhatsApp = () => {
    setWaError(null);
    const effectiveNumber =
      selectedBranch?.whatsapp_number?.trim() ||
      whatsappSettings.business_number?.trim() ||
      "";
    const { url, error } = buildWhatsAppOrderUrl(effectiveNumber, {
      branchName: selectedBranch?.name ?? "Lagos Branch",
      items: [{ menuItem: dish, quantity, notes }],
      instructions: notes,
      greeting: whatsappSettings.default_greeting || "Hello Rubels and Angels!",
    });

    if (error || !url) {
      setWaError(
        error ??
          "WhatsApp business number is not configured yet. Please configure it in Admin Settings."
      );
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-5 rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-5 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-[#A89F94]">
            Quantity
          </span>
          <div className="mt-1.5 inline-flex items-center rounded-2xl border border-[#33302B] bg-[#242424] p-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#FFF8EF] hover:bg-[#1A1A1A]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-10 text-center text-sm font-extrabold">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#FFF8EF] hover:bg-[#1A1A1A]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wide text-[#A89F94]">
            Branch
          </span>
          <div className="mt-1.5">
            <BranchSelector />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="dish-notes"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#A89F94]"
        >
          Special Instructions (Optional)
        </label>
        <input
          id="dish-notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="E.g. Extra pepper, no onions..."
          className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] px-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
        />
      </div>

      {waError && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-700/50 bg-amber-950/50 p-3 text-xs text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>{waError}</p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          type="button"
          variant="primary"
          size="lg"
          disabled={!dish.is_available}
          onClick={handleAddToOrder}
          className="w-full"
        >
          <ShoppingBag className="h-4 w-4" />
          Add ({formatNaira(Number(dish.price) * quantity)})
        </Button>

        <Button
          type="button"
          variant="forest"
          size="lg"
          disabled={!dish.is_available}
          onClick={handleDirectWhatsApp}
          className="w-full"
        >
          <MessageCircle className="h-4 w-4" />
          Order on WhatsApp
        </Button>
      </div>
    </div>
  );
}

