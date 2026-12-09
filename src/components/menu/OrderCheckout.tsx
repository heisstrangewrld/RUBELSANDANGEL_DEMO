"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCart, useToast } from "@/components/providers/AppProviders";
import { formatNaira } from "@/lib/utils/format";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp/order";
import type { RestaurantOrder, WhatsAppSettings } from "@/types/database";

const LOCAL_ORDERS_KEY = "justfun_local_orders";

export function OrderCheckout({
  whatsappSettings,
}: {
  whatsappSettings: WhatsAppSettings;
}) {
  const {
    items,
    totalAmount,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [fulfillmentType, setFulfillmentType] = useState<
    "pickup" | "dine_in" | "delivery"
  >("pickup");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<RestaurantOrder | null>(
    null
  );
  const [waError, setWaError] = useState<string | null>(null);

  const handleConfirmOnlineOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          fulfillment_type: fulfillmentType,
          delivery_address:
            fulfillmentType === "delivery" ? deliveryAddress : "",
          instructions,
          items: items.map((i) => ({
            id: i.menuItem.id,
            name: i.menuItem.name,
            price: Number(i.menuItem.price),
            quantity: i.quantity,
            notes: i.notes,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not place order.");
      }

      const createdOrder = data.order as RestaurantOrder;
      try {
        const existing = JSON.parse(
          localStorage.getItem(LOCAL_ORDERS_KEY) || "[]"
        );
        const updated = [
          createdOrder,
          ...(Array.isArray(existing) ? existing : []),
        ];
        localStorage.setItem(
          LOCAL_ORDERS_KEY,
          JSON.stringify(updated.slice(0, 15))
        );
      } catch {
        // ignore storage errors
      }

      setConfirmedOrder(createdOrder);
      clearCart();
      showToast({
        title: "Order confirmed!",
        description: `Order #${createdOrder.order_number} has been placed.`,
        variant: "success",
      });
    } catch (err) {
      showToast({
        title: "Checkout error",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppOrder = () => {
    setWaError(null);
    if (items.length === 0) return;
    const { url, error } = buildWhatsAppOrderUrl(
      whatsappSettings.business_number,
      {
        items,
        instructions,
        greeting: whatsappSettings.default_greeting || "Hello JUSTFUN!",
        customerName,
        fulfillmentType,
      }
    );
    if (error || !url) {
      setWaError(
        error ??
          "WhatsApp business number is not configured yet. Please complete checkout online above."
      );
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-800/60 bg-[#1E1E1E] p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
        <h2 className="mt-4 text-3xl font-black text-white">
          Order Confirmed!
        </h2>
        <p className="mt-2 text-sm text-[#A1A1A1]">
          Your JUSTFUN order{" "}
          <span className="font-mono font-bold text-[#E50914]">
            #{confirmedOrder.order_number}
          </span>{" "}
          has been received.
        </p>

        <div className="mt-6 rounded-2xl border border-[#2A2A2A] bg-[#151515] p-5 text-left text-sm">
          <div className="flex justify-between text-xs text-[#A1A1A1]">
            <span>Fulfillment</span>
            <span className="font-bold uppercase text-white">
              {confirmedOrder.fulfillment_type.replace("_", " ")}
            </span>
          </div>
          <div className="mt-2 flex justify-between text-xs text-[#A1A1A1]">
            <span>Total</span>
            <span className="text-base font-extrabold text-[#E50914]">
              {formatNaira(confirmedOrder.total_amount)}
            </span>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/profile"
            className="inline-flex h-11 items-center rounded-2xl bg-[#E50914] px-5 text-sm font-bold text-white"
          >
            View in Order History
          </Link>
          <Link
            href="/payment"
            className="inline-flex h-11 items-center rounded-2xl border border-[#2A2A2A] bg-[#151515] px-5 text-sm font-bold text-white"
          >
            Payment Details
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#2A2A2A] bg-[#1E1E1E] p-10 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-[#E50914]" />
        <h2 className="mt-4 text-xl font-extrabold text-white">
          Your order cart is empty
        </h2>
        <p className="mt-2 text-sm text-[#A1A1A1]">
          Browse the JUSTFUN menu to add dishes before checking out.
        </p>
        <Link
          href="/menu"
          className="mt-6 inline-flex h-11 items-center rounded-2xl bg-[#E50914] px-6 text-sm font-bold text-white"
        >
          Explore JUSTFUN Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      {/* Cart Items */}
      <div className="space-y-4 lg:col-span-2">
        <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <h2 className="text-lg font-extrabold text-white">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div
                key={item.menuItem.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#2A2A2A] bg-[#151515] p-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-white">
                    {item.menuItem.name}
                  </p>
                  <p className="text-xs font-semibold text-[#E50914]">
                    {formatNaira(item.menuItem.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-xl border border-[#2A2A2A] bg-[#1E1E1E]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.menuItem.id, item.quantity - 1)
                      }
                      className="p-1.5 text-white hover:text-[#E50914]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-6 text-center text-xs font-bold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.menuItem.id, item.quantity + 1)
                      }
                      className="p-1.5 text-white hover:text-[#E50914]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.menuItem.id)}
                    className="rounded-lg p-1.5 text-[#A1A1A1] hover:text-[#E50914]"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#2A2A2A] pt-4">
            <span className="text-sm text-[#A1A1A1]">Total</span>
            <span className="text-2xl font-black text-white">
              {formatNaira(totalAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Form */}
      <form
        onSubmit={handleConfirmOnlineOrder}
        className="space-y-4 rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6 lg:col-span-3"
      >
        <h2 className="text-lg font-extrabold text-white">
          Checkout Details
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-white">
              Full Name *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your name"
              className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-white">
              Phone / WhatsApp Number *
            </label>
            <input
              type="tel"
              required
              minLength={7}
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="08012345678"
              className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-white">
              Email (Optional)
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-white">
              Order Type
            </label>
            <select
              value={fulfillmentType}
              onChange={(e) =>
                setFulfillmentType(
                  e.target.value as "pickup" | "dine_in" | "delivery"
                )
              }
              className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white focus:border-[#E50914] focus:outline-none"
            >
              <option value="pickup">Pickup</option>
              <option value="dine_in">Dine-In</option>
              <option value="delivery">Delivery (Policy Editable)</option>
            </select>
          </div>
        </div>

        {fulfillmentType === "delivery" && (
          <div>
            <label className="mb-1.5 block text-xs font-bold text-white">
              Delivery Address
            </label>
            <input
              type="text"
              required
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Street address & landmark"
              className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
            />
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-bold text-white">
            Additional Instructions (Optional)
          </label>
          <textarea
            rows={3}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Spice level, allergies, table number, or pickup time..."
            className="w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] p-3.5 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
          />
        </div>

        {waError && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-700/50 bg-amber-950/50 p-3 text-xs text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <p>{waError}</p>
          </div>
        )}

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={submitting}
            className="w-full"
          >
            Confirm Order Online
          </Button>
          <Button
            type="button"
            variant="forest"
            size="lg"
            onClick={handleWhatsAppOrder}
            className="w-full"
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp
          </Button>
        </div>
      </form>
    </div>
  );
}

