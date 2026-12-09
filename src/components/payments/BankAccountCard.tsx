"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Building2,
  Check,
  Copy,
  Send,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/providers/AppProviders";
import type { BankDetailsSetting } from "@/types/database";

export function BankAccountCard({
  bankDetails,
}: {
  bankDetails: BankDetailsSetting;
}) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [reference, setReference] = useState("");
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(bankDetails.account_number);
      setCopied(true);
      showToast({
        title: "Account number copied",
        description: `${bankDetails.account_number} is ready to paste in your banking app.`,
        variant: "success",
      });
      setTimeout(() => setCopied(false), 3000);
    } catch {
      showToast({
        title: "Copy failed",
        description: "Please highlight and copy the account number manually.",
        variant: "error",
      });
    }
  };

  const handleSubmitReference = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reference.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/payments/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_reference: reference,
          amount: amount ? Number(amount) : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit payment reference.");
      }
      setSubmittedRef(reference.trim());
      setReference("");
      setAmount("");
      showToast({
        title: "Reference logged for verification",
        description:
          "Please show your transfer receipt to staff to confirm receipt.",
        variant: "info",
      });
    } catch (err) {
      showToast({
        title: "Submission error",
        description:
          err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-[#E50914]/40 bg-[#E50914]/10 p-4 text-sm text-white">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#E50914]" />
        <p className="font-medium">
          Please ensure that you are transferring to the official JUSTFUN
          company account before completing your payment.
        </p>
      </div>

      <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6 text-white shadow-lg sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E50914]">
                Official Company Account
              </p>
              <h2 className="text-lg font-extrabold text-white">
                {bankDetails.bank_name}
              </h2>
            </div>
          </div>

          {bankDetails.is_placeholder && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-300">
              <AlertTriangle className="h-3 w-3" />
              Placeholder
            </span>
          )}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl bg-[#151515] p-5 sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#A1A1A1]">Account Name</p>
            <p className="mt-1 text-base font-bold text-white">
              {bankDetails.account_name}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#A1A1A1]">Account Number</p>
            <div className="mt-1 flex items-center gap-3">
              <span className="font-mono text-2xl font-extrabold tracking-wider text-[#E50914]">
                {bankDetails.account_number}
              </span>
              <button
                type="button"
                onClick={handleCopyAccount}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#E50914] px-3 text-xs font-bold text-white transition hover:bg-[#F41B26]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2 text-xs leading-relaxed text-[#A1A1A1]">
          <p className="font-semibold text-white">Payment Instructions:</p>
          <p>{bankDetails.instructions}</p>
          {bankDetails.support_contact && (
            <p className="pt-1 text-[#E50914]">
              Support: {bankDetails.support_contact}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
        <h3 className="text-base font-extrabold text-white">
          Log Your Transfer Reference (Optional)
        </h3>
        <p className="mt-1 text-xs text-[#A1A1A1]">
          Submitting a reference notifies our team to verify your transfer.{" "}
          <strong className="text-white">
            Payments are only confirmed after staff verify receipt in our bank
            account.
          </strong>
        </p>

        {submittedRef && (
          <div className="mt-4 rounded-2xl border border-emerald-800/60 bg-emerald-950/50 p-3.5 text-xs text-emerald-200">
            Reference <strong className="font-mono">{submittedRef}</strong>{" "}
            recorded as <strong>Pending Verification</strong>.
          </div>
        )}

        <form
          onSubmit={handleSubmitReference}
          className="mt-4 grid gap-3 sm:grid-cols-3"
        >
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#A1A1A1]">
              Your Name (Optional)
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Sender name"
              className="h-10 w-full rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 text-sm text-white placeholder:text-[#666666]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#A1A1A1]">
              Transfer Reference *
            </label>
            <input
              type="text"
              required
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="E.g. TRF-928371"
              className="h-10 w-full rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 text-sm text-white placeholder:text-[#666666]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#A1A1A1]">
              Amount Paid in ₦ (Optional)
            </label>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 12500"
              className="h-10 w-full rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 text-sm text-white placeholder:text-[#666666]"
            />
          </div>

          <div className="sm:col-span-3">
            <Button
              type="submit"
              variant="outline"
              size="md"
              isLoading={submitting}
            >
              <Send className="h-4 w-4" />
              Submit Reference for Verification
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
