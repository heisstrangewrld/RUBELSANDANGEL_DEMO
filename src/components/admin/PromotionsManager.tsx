"use client";

import React, { useState } from "react";
import { Plus, Power, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import type { Promotion } from "@/types/database";

export function PromotionsManager({
  initialPromotions,
}: {
  initialPromotions: Promotion[];
}) {
  const { showToast } = useToast();
  const [promos, setPromos] = useState<Promotion[]>(initialPromotions);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [badgeText, setBadgeText] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCreating(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("promotions")
        .insert({
          title: title.trim(),
          description: description.trim() || null,
          badge_text: badgeText.trim() || null,
          is_active: true,
        })
        .select("*")
        .single();
      if (error || !data) throw error;
      setPromos((prev) => [data as Promotion, ...prev]);
      setTitle("");
      setDescription("");
      setBadgeText("");
      showToast({ title: "Promotion created", variant: "success" });
    } catch (err) {
      showToast({
        title: "Failed",
        description: err instanceof Error ? err.message : "Error",
        variant: "error",
      });
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (promo: Promotion) => {
    const supabase = createClient();
    const { error } = await supabase
      .from("promotions")
      .update({ is_active: !promo.is_active })
      .eq("id", promo.id);
    if (!error) {
      setPromos((prev) =>
        prev.map((p) =>
          p.id === promo.id ? { ...p, is_active: !p.is_active } : p
        )
      );
    }
  };

  const deletePromo = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("promotions").delete().eq("id", id);
    if (!error) {
      setPromos((prev) => prev.filter((p) => p.id !== id));
      showToast({ title: "Promotion deleted", variant: "info" });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Promotions &amp; Offers
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Manage special offers and seasonal promotions.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="grid gap-3 rounded-3xl border border-[#EDE2D4] bg-white p-5 sm:grid-cols-4 sm:items-end"
      >
        <div>
          <label className="mb-1 block text-xs font-bold">Title *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Weekend Family Platter"
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold">Badge</label>
          <input
            type="text"
            value={badgeText}
            onChange={(e) => setBadgeText(e.target.value)}
            placeholder="Limited Offer"
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Details..."
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>
        <Button type="submit" variant="primary" isLoading={creating}>
          <Plus className="h-4 w-4" />
          Add Promo
        </Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {promos.map((p) => (
          <div
            key={p.id}
            className="flex items-start justify-between gap-4 rounded-2xl border border-[#EDE2D4] bg-white p-5"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-[#202020]">{p.title}</h3>
                {p.badge_text && <Badge variant="orange">{p.badge_text}</Badge>}
              </div>
              {p.description && (
                <p className="mt-1 text-xs text-[#666666]">{p.description}</p>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => toggleActive(p)}>
                <Badge variant={p.is_active ? "success" : "muted"}>
                  <Power className="h-3 w-3" />
                  {p.is_active ? "Active" : "Off"}
                </Badge>
              </button>
              <button
                type="button"
                onClick={() => deletePromo(p.id)}
                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                aria-label="Delete promotion"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

