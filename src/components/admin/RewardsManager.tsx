"use client";

import React, { useState } from "react";
import { CheckCircle2, Save, Search, TicketCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { formatDate, formatNaira } from "@/lib/utils/format";
import type { Branch, RewardCampaign, RewardVoucher } from "@/types/database";

export function RewardsManager({
  initialCampaign,
  initialVouchers,
  branches,
}: {
  initialCampaign: RewardCampaign | null;
  initialVouchers: RewardVoucher[];
  branches: Branch[];
}) {
  const { showToast } = useToast();
  const [vouchers, setVouchers] = useState<RewardVoucher[]>(initialVouchers);

  // Verify / Redeem state
  const [codeQuery, setCodeQuery] = useState("");
  const [redeemBranchId, setRedeemBranchId] = useState(branches[0]?.id ?? "");
  const [verifiedVoucher, setVerifiedVoucher] =
    useState<RewardVoucher | null>(null);
  const [verifying, setVerifying] = useState(false);

  // Campaign state
  const [campaign, setCampaign] = useState<RewardCampaign>(
    initialCampaign ?? {
      id: "",
      name: "THANK YOU FOR DINING WITH US!",
      description: "",
      discount_type: "percentage",
      discount_value: 10,
      minimum_spend: 5000,
      expiry_days: 30,
      max_redemptions: null,
      max_per_customer: 1,
      eligible_branch_ids: null,
      combinable_with_promotions: false,
      min_rating_required: 1,
      is_active: true,
      created_at: "",
      updated_at: "",
    }
  );
  const [savingCampaign, setSavingCampaign] = useState(false);

  const handleVerify = async (action: "verify" | "redeem") => {
    if (!codeQuery.trim()) return;
    setVerifying(true);
    try {
      const res = await fetch("/api/admin/vouchers/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: codeQuery.trim(),
          action,
          branch_id: redeemBranchId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setVerifiedVoucher(data.voucher ?? null);
        throw new Error(data.error || "Voucher verification failed");
      }

      setVerifiedVoucher(data.voucher);
      if (action === "redeem") {
        setVouchers((prev) =>
          prev.map((v) => (v.id === data.voucher.id ? data.voucher : v))
        );
        showToast({
          title: "Voucher redeemed!",
          description: `${data.voucher.code} marked as used.`,
          variant: "success",
        });
      } else {
        showToast({
          title: "Voucher is valid",
          description: "Ready to redeem.",
          variant: "success",
        });
      }
    } catch (err) {
      showToast({
        title: "Verification notice",
        description: err instanceof Error ? err.message : "Failed",
        variant: "error",
      });
    } finally {
      setVerifying(false);
    }
  };

  const handleSaveCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCampaign(true);
    try {
      const supabase = createClient();
      const payload = {
        name: campaign.name,
        description: campaign.description,
        discount_type: campaign.discount_type,
        discount_value: Number(campaign.discount_value),
        minimum_spend: Number(campaign.minimum_spend),
        expiry_days: Number(campaign.expiry_days),
        max_redemptions: campaign.max_redemptions
          ? Number(campaign.max_redemptions)
          : null,
        max_per_customer: Number(campaign.max_per_customer),
        combinable_with_promotions: campaign.combinable_with_promotions,
        min_rating_required: Number(campaign.min_rating_required),
        is_active: campaign.is_active,
      };

      if (campaign.id) {
        const { error } = await supabase
          .from("reward_campaigns")
          .update(payload)
          .eq("id", campaign.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("reward_campaigns")
          .insert(payload)
          .select("*")
          .single();
        if (error || !data) throw error;
        setCampaign(data as RewardCampaign);
      }
      showToast({ title: "Reward campaign saved", variant: "success" });
    } catch (err) {
      showToast({
        title: "Failed to save campaign",
        description: err instanceof Error ? err.message : "Error",
        variant: "error",
      });
    } finally {
      setSavingCampaign(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Rewards &amp; Vouchers
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Verify and redeem customer vouchers securely, and configure reward
          campaign rules.
        </p>
      </div>

      {/* Verify & Redeem Box */}
      <div className="rounded-3xl border border-[#EDE2D4] bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-extrabold text-[#202020]">
          Verify &amp; Redeem Voucher Code
        </h2>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
            <input
              type="text"
              value={codeQuery}
              onChange={(e) => setCodeQuery(e.target.value.toUpperCase())}
              placeholder="Enter ANGEL-XXXXXX"
              className="h-11 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] pl-9 pr-3 font-mono text-sm font-bold uppercase"
            />
          </div>
          <select
            value={redeemBranchId}
            onChange={(e) => setRedeemBranchId(e.target.value)}
            className="h-11 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          >
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} Branch
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="outline"
            isLoading={verifying}
            onClick={() => handleVerify("verify")}
          >
            Check Code
          </Button>
          <Button
            type="button"
            variant="forest"
            isLoading={verifying}
            onClick={() => handleVerify("redeem")}
          >
            <TicketCheck className="h-4 w-4" />
            Redeem Once
          </Button>
        </div>

        {verifiedVoucher && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FFF8EF] p-4 ring-1 ring-[#EDE2D4]">
            <div>
              <p className="font-mono text-base font-extrabold text-[#202020]">
                {verifiedVoucher.code}
              </p>
              <p className="text-xs text-[#666666]">
                Discount:{" "}
                {verifiedVoucher.discount_type === "percentage"
                  ? `${verifiedVoucher.discount_value}%`
                  : formatNaira(verifiedVoucher.discount_value)}{" "}
                · Min Spend: {formatNaira(verifiedVoucher.minimum_spend)} ·
                Expires: {formatDate(verifiedVoucher.expires_at)}
              </p>
            </div>
            <Badge
              variant={
                verifiedVoucher.status === "active"
                  ? "success"
                  : verifiedVoucher.status === "redeemed"
                  ? "charcoal"
                  : "danger"
              }
            >
              <CheckCircle2 className="h-3 w-3" />
              {verifiedVoucher.status}
            </Badge>
          </div>
        )}
      </div>

      {/* Campaign Config */}
      <form
        onSubmit={handleSaveCampaign}
        className="space-y-4 rounded-3xl border border-[#EDE2D4] bg-white p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#202020]">
            Active Reward Campaign Rules
          </h2>
          <label className="flex items-center gap-2 text-xs font-bold">
            <input
              type="checkbox"
              checked={campaign.is_active}
              onChange={(e) =>
                setCampaign((c) => ({ ...c, is_active: e.target.checked }))
              }
            />
            Campaign Active
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold">Campaign Title</label>
            <input
              type="text"
              required
              value={campaign.name}
              onChange={(e) =>
                setCampaign((c) => ({ ...c, name: e.target.value }))
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">Discount Type</label>
            <select
              value={campaign.discount_type}
              onChange={(e) =>
                setCampaign((c) => ({
                  ...c,
                  discount_type: e.target.value as "percentage" | "fixed",
                }))
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount (₦)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Discount Value
            </label>
            <input
              type="number"
              min="1"
              value={campaign.discount_value}
              onChange={(e) =>
                setCampaign((c) => ({
                  ...c,
                  discount_value: Number(e.target.value),
                }))
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Minimum Spend (₦)
            </label>
            <input
              type="number"
              min="0"
              value={campaign.minimum_spend}
              onChange={(e) =>
                setCampaign((c) => ({
                  ...c,
                  minimum_spend: Number(e.target.value),
                }))
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Voucher Validity (Days)
            </label>
            <input
              type="number"
              min="1"
              value={campaign.expiry_days}
              onChange={(e) =>
                setCampaign((c) => ({
                  ...c,
                  expiry_days: Number(e.target.value),
                }))
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Max Vouchers Per Customer
            </label>
            <input
              type="number"
              min="1"
              value={campaign.max_per_customer}
              onChange={(e) =>
                setCampaign((c) => ({
                  ...c,
                  max_per_customer: Number(e.target.value),
                }))
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
        </div>

        <Button type="submit" variant="primary" isLoading={savingCampaign}>
          <Save className="h-4 w-4" />
          Save Campaign Settings
        </Button>
      </form>

      {/* Voucher History Table */}
      <div className="overflow-x-auto rounded-3xl border border-[#EDE2D4] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#EDE2D4] bg-[#FFF8EF] text-xs uppercase text-[#777777]">
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Customer Contact</th>
              <th className="px-4 py-3">Discount</th>
              <th className="px-4 py-3">Expires</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDE2D4]">
            {vouchers.map((v) => (
              <tr key={v.id}>
                <td className="px-4 py-3 font-mono font-bold text-[#202020]">
                  {v.code}
                </td>
                <td className="px-4 py-3 text-xs text-[#666666]">
                  {v.customer_phone || v.customer_email || "—"}
                </td>
                <td className="px-4 py-3 font-semibold">
                  {v.discount_type === "percentage"
                    ? `${v.discount_value}%`
                    : formatNaira(v.discount_value)}
                </td>
                <td className="px-4 py-3 text-xs text-[#777777]">
                  {formatDate(v.expires_at)}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      v.status === "active"
                        ? "success"
                        : v.status === "redeemed"
                        ? "charcoal"
                        : "danger"
                    }
                  >
                    {v.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

