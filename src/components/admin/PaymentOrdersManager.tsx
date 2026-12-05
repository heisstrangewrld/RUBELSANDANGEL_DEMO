"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { formatDate, formatNaira } from "@/lib/utils/format";
import type { PaymentRecord } from "@/types/database";

export function PaymentOrdersManager({
  initialRecords,
}: {
  initialRecords: PaymentRecord[];
}) {
  const { showToast } = useToast();
  const [records, setRecords] = useState<PaymentRecord[]>(initialRecords);

  const handleUpdate = async (
    id: string,
    status: "confirmed" | "rejected"
  ) => {
    try {
      const res = await fetch(`/api/admin/payments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setRecords((prev) =>
        prev.map((r) => (r.id === id ? { ...r, ...data.record } : r))
      );
      showToast({
        title:
          status === "confirmed"
            ? "Payment confirmed"
            : "Payment marked rejected",
        variant: status === "confirmed" ? "success" : "info",
      });
    } catch (err) {
      showToast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed",
        variant: "error",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Payments &amp; WhatsApp Orders
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Orders are placed directly via WhatsApp. Use this queue to verify
          customer bank transfer claims against your official bank statement.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-[#314A37]/25 bg-[#314A37]/10 p-4 text-xs text-[#202020]">
        <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#314A37]" />
        <p>
          <strong>Important:</strong> Submitting a transfer reference on{" "}
          <code>/payment</code> does not automatically confirm payment. Only
          confirm records after verifying funds in the Rubels &amp; Angels
          company bank account.
        </p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-[#EDE2D4] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#EDE2D4] bg-[#FFF8EF] text-xs uppercase text-[#777777]">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Branch</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDE2D4]">
            {records.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-sm text-[#777777]"
                >
                  No transfer references submitted yet.
                </td>
              </tr>
            ) : (
              records.map((rec) => (
                <tr key={rec.id}>
                  <td className="px-4 py-3 text-xs text-[#777777]">
                    {formatDate(rec.created_at)}
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    {rec.branch?.name ?? "—"}
                  </td>
                  <td className="px-4 py-3">{rec.customer_name || "Guest"}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {rec.customer_reference}
                  </td>
                  <td className="px-4 py-3 font-bold">
                    {rec.amount ? formatNaira(rec.amount) : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        rec.status === "confirmed"
                          ? "success"
                          : rec.status === "rejected"
                          ? "danger"
                          : "warning"
                      }
                    >
                      {rec.status.replace("_", " ")}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {rec.status === "pending_verification" && (
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleUpdate(rec.id, "confirmed")}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdate(rec.id, "rejected")}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-bold text-white"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

