import type { CartItem } from "@/types/database";

/**
 * Strips non-digit characters and ensures an international E.164-like digit string
 * (without leading '+') for wa.me links. Returns null if invalid/unconfigured.
 */
export function normalizeWhatsAppNumber(raw?: string | null): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  if (digits.length === 11 && digits.startsWith("0")) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export interface WhatsAppOrderPayload {
  items: CartItem[];
  instructions?: string;
  greeting?: string;
  customerName?: string;
  fulfillmentType?: string;
}

export function buildWhatsAppOrderMessage({
  items,
  instructions,
  greeting = "Hello JUSTFUN!",
  customerName,
  fulfillmentType,
}: WhatsAppOrderPayload): string {
  const itemLines = items.map((item) => {
    const noteSuffix = item.notes?.trim() ? ` (${item.notes.trim()})` : "";
    return `- ${item.menuItem.name} x ${item.quantity}${noteSuffix}`;
  });

  const total = items.reduce(
    (sum, item) => sum + Number(item.menuItem.price) * item.quantity,
    0
  );

  const formattedTotal = new Intl.NumberFormat("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(total);

  const lines = [greeting, "", "I would like to place a JUSTFUN order."];

  if (customerName?.trim()) {
    lines.push("", `Customer: ${customerName.trim()}`);
  }
  if (fulfillmentType?.trim()) {
    lines.push(`Fulfillment: ${fulfillmentType.trim()}`);
  }

  lines.push("", "Order:", ...itemLines, "", `Total: ₦${formattedTotal}`);

  if (instructions?.trim()) {
    lines.push("", "Additional Instructions:", instructions.trim());
  }

  lines.push("", "Please confirm my order.");

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(
  businessNumber: string | null | undefined,
  payload: WhatsAppOrderPayload
): { url: string | null; error: string | null; message: string } {
  const message = buildWhatsAppOrderMessage(payload);
  const normalized = normalizeWhatsAppNumber(businessNumber);

  if (!normalized) {
    return {
      url: null,
      error:
        "WhatsApp ordering number is not configured yet. Please set the official WhatsApp business number in Admin Settings or complete checkout online.",
      message,
    };
  }

  const encoded = encodeURIComponent(message);
  return {
    url: `https://wa.me/${normalized}?text=${encoded}`,
    error: null,
    message,
  };
}
