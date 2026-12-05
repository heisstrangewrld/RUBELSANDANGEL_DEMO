"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Pencil, Plus, Search, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { formatNaira, slugify } from "@/lib/utils/format";
import type { Category, MenuItem } from "@/types/database";

export function MenuManager({
  initialItems,
  categories,
}: {
  initialItems: MenuItem[];
  categories: Category[];
}) {
  const { showToast } = useToast();
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [isBestseller, setIsBestseller] = useState(false);
  const [isPopular, setIsPopular] = useState(false);
  const [isRecommended, setIsRecommended] = useState(false);

  const openCreate = () => {
    setEditingItem(null);
    setName("");
    setSlug("");
    setCategoryId(categories[0]?.id ?? "");
    setDescription("");
    setPrice("");
    setImageUrl("");
    setIsAvailable(true);
    setIsBestseller(false);
    setIsPopular(false);
    setIsRecommended(false);
    setModalOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditingItem(item);
    setName(item.name);
    setSlug(item.slug);
    setCategoryId(item.category_id ?? "");
    setDescription(item.description ?? "");
    setPrice(String(item.price));
    setImageUrl(item.image_url ?? "");
    setIsAvailable(item.is_available);
    setIsBestseller(item.is_bestseller);
    setIsPopular(item.is_popular);
    setIsRecommended(item.is_recommended);
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const filePath = `menu/${Date.now()}-${slugify(name || "dish")}.${ext}`;
      const { error } = await supabase.storage
        .from("restaurant-assets")
        .upload(filePath, file, { upsert: true });

      if (error) throw error;
      const { data: pub } = supabase.storage
        .from("restaurant-assets")
        .getPublicUrl(filePath);
      setImageUrl(pub.publicUrl);
      showToast({ title: "Image uploaded", variant: "success" });
    } catch (err) {
      showToast({
        title: "Image upload failed",
        description: err instanceof Error ? err.message : "Check storage bucket.",
        variant: "error",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const supabase = createClient();
      const payload = {
        name: name.trim(),
        slug: slug.trim() || slugify(name),
        category_id: categoryId || null,
        description: description.trim() || null,
        price: Number(price),
        image_url: imageUrl.trim() || null,
        is_available: isAvailable,
        is_bestseller: isBestseller,
        is_popular: isPopular,
        is_recommended: isRecommended,
      };

      if (editingItem) {
        const { data, error } = await supabase
          .from("menu_items")
          .update(payload)
          .eq("id", editingItem.id)
          .select("*, category:categories(*)")
          .single();
        if (error || !data) throw error;
        setItems((prev) =>
          prev.map((i) => (i.id === editingItem.id ? (data as MenuItem) : i))
        );
        showToast({ title: "Dish updated", variant: "success" });
      } else {
        const { data, error } = await supabase
          .from("menu_items")
          .insert(payload)
          .select("*, category:categories(*)")
          .single();
        if (error || !data) throw error;
        setItems((prev) => [data as MenuItem, ...prev]);
        showToast({ title: "Dish created", variant: "success" });
      }
      setModalOpen(false);
    } catch (err) {
      showToast({
        title: "Save failed",
        description: err instanceof Error ? err.message : "Database error",
        variant: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: MenuItem) => {
    if (!confirm(`Delete "${item.name}"? This cannot be undone.`)) return;
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("menu_items")
        .delete()
        .eq("id", item.id);
      if (error) throw error;
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      showToast({ title: "Dish deleted", variant: "info" });
    } catch {
      showToast({ title: "Delete failed", variant: "error" });
    }
  };

  const toggleAvailability = async (item: MenuItem) => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("menu_items")
        .update({ is_available: !item.is_available })
        .eq("id", item.id);
      if (error) throw error;
      setItems((prev) =>
        prev.map((i) =>
          i.id === item.id ? { ...i, is_available: !i.is_available } : i
        )
      );
    } catch {
      showToast({ title: "Could not update availability", variant: "error" });
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((i) => {
      const matchCat = filterCat === "all" || i.category_id === filterCat;
      const matchQ = !q || i.name.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, search, filterCat]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
            Menu Management
          </h1>
          <p className="mt-1 text-sm text-[#777777]">
            Add dishes, upload photos, update NGN prices, and manage availability.
          </p>
        </div>

        <Button type="button" variant="primary" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Dish
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#EDE2D4] bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dishes..."
            className="h-10 w-full rounded-xl border border-[#EDE2D4] bg-[#FFF8EF] pl-9 pr-3 text-sm"
          />
        </div>
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="h-10 rounded-xl border border-[#EDE2D4] bg-[#FFF8EF] px-3 text-sm"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-3xl border border-[#EDE2D4] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#EDE2D4] bg-[#FFF8EF] text-xs uppercase text-[#777777]">
              <th className="px-4 py-3">Dish</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Tags</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDE2D4]">
            {filtered.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {item.image_url ? (
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="h-11 w-11 rounded-xl bg-[#FFF8EF]" />
                    )}
                    <div>
                      <p className="font-bold text-[#202020]">{item.name}</p>
                      <p className="text-xs text-[#777777]">{item.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-[#555555]">
                  {item.category?.name ?? "Uncategorized"}
                </td>
                <td className="px-4 py-3 font-bold text-[#202020]">
                  {formatNaira(item.price)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {item.is_bestseller && <Badge variant="charcoal">Best</Badge>}
                    {item.is_popular && <Badge variant="orange">Popular</Badge>}
                    {item.is_recommended && <Badge variant="forest">Rec</Badge>}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleAvailability(item)}
                    className="cursor-pointer"
                  >
                    <Badge variant={item.is_available ? "success" : "danger"}>
                      {item.is_available ? "Available" : "Unavailable"}
                    </Badge>
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="rounded-lg p-2 text-[#555555] hover:bg-[#FFF8EF]"
                      aria-label={`Edit ${item.name}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? "Edit Dish" : "Add New Dish"}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold">Dish Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editingItem) setSlug(slugify(e.target.value));
              }}
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
              >
                <option value="">None</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">
                Price (₦ NGN) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="50"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">Dish Image</label>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#D8C9B8] bg-white px-3 text-xs font-bold hover:bg-[#FFF8EF]">
                <Upload className="h-4 w-4 text-[#F49A36]" />
                {uploading ? "Uploading..." : "Upload Photo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Or paste image URL..."
                className="h-10 flex-1 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-semibold">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={(e) => setIsAvailable(e.target.checked)}
              />
              Available
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isBestseller}
                onChange={(e) => setIsBestseller(e.target.checked)}
              />
              Bestseller
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isPopular}
                onChange={(e) => setIsPopular(e.target.checked)}
              />
              Popular
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isRecommended}
                onChange={(e) => setIsRecommended(e.target.checked)}
              />
              Recommended
            </label>
          </div>

          <Button
            type="submit"
            variant="primary"
            isLoading={saving}
            className="w-full"
          >
            {editingItem ? "Save Changes" : "Create Dish"}
          </Button>
        </form>
      </Modal>
    </div>
  );
}

