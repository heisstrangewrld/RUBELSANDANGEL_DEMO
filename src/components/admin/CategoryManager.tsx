"use client";

import React, { useState } from "react";
import { Plus, Power, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils/format";
import type { Category } from "@/types/database";

export function CategoryManager({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const { showToast } = useToast();
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("categories")
        .insert({
          name: name.trim(),
          slug: slugify(name),
          description: description.trim() || null,
          sort_order: categories.length + 1,
          is_active: true,
        })
        .select("*")
        .single();
      if (error || !data) throw error;
      setCategories((prev) => [...prev, data as Category]);
      setName("");
      setDescription("");
      showToast({ title: "Category added", variant: "success" });
    } catch (err) {
      showToast({
        title: "Failed to add category",
        description: err instanceof Error ? err.message : "Database error",
        variant: "error",
      });
    } finally {
      setCreating(false);
    }
  };

  const handleUpdate = async (cat: Category) => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("categories")
        .update({
          name: cat.name,
          description: cat.description,
          sort_order: cat.sort_order,
          is_active: cat.is_active,
        })
        .eq("id", cat.id);
      if (error) throw error;
      showToast({ title: `Saved ${cat.name}`, variant: "success" });
    } catch {
      showToast({ title: "Save failed", variant: "error" });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Category Management
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Create, reorder, or activate/deactivate menu categories.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="grid gap-3 rounded-3xl border border-[#EDE2D4] bg-white p-5 sm:grid-cols-3 sm:items-end"
      >
        <div>
          <label className="mb-1 block text-xs font-bold">Category Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Seafood"
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description..."
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>
        <Button type="submit" variant="primary" isLoading={creating}>
          <Plus className="h-4 w-4" />
          Add Category
        </Button>
      </form>

      <div className="space-y-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col gap-3 rounded-2xl border border-[#EDE2D4] bg-white p-4 sm:flex-row sm:items-center"
          >
            <input
              type="number"
              aria-label="Sort order"
              value={cat.sort_order}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((c) =>
                    c.id === cat.id
                      ? { ...c, sort_order: Number(e.target.value) }
                      : c
                  )
                )
              }
              className="h-10 w-16 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-2 text-center text-sm font-bold"
            />
            <input
              type="text"
              value={cat.name}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((c) =>
                    c.id === cat.id ? { ...c, name: e.target.value } : c
                  )
                )
              }
              className="h-10 flex-1 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm font-bold"
            />
            <input
              type="text"
              value={cat.description ?? ""}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((c) =>
                    c.id === cat.id ? { ...c, description: e.target.value } : c
                  )
                )
              }
              placeholder="Description"
              className="h-10 flex-1 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCategories((prev) =>
                    prev.map((c) =>
                      c.id === cat.id ? { ...c, is_active: !c.is_active } : c
                    )
                  )
                }
              >
                <Badge variant={cat.is_active ? "success" : "muted"}>
                  <Power className="h-3 w-3" />
                  {cat.is_active ? "Active" : "Hidden"}
                </Badge>
              </button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => handleUpdate(cat)}
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

