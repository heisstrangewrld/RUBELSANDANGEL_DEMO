"use client";

import React, { useState } from "react";
import { Save, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import type { Branch } from "@/types/database";

export function BranchManager({
  initialBranches,
}: {
  initialBranches: Branch[];
}) {
  const { showToast } = useToast();
  const [branches, setBranches] = useState<Branch[]>(initialBranches);
  const [savingId, setSavingId] = useState<string | null>(null);

  const updateField = (id: string, key: keyof Branch, value: unknown) => {
    setBranches((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [key]: value } : b))
    );
  };

  const handleUploadPhoto = async (
    branch: Branch,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const path = `branches/${branch.slug}-${Date.now()}.${ext}`;
      const { error } = await supabase.storage
        .from("restaurant-assets")
        .upload(path, file, { upsert: true });
      if (error) throw error;
      const { data } = supabase.storage
        .from("restaurant-assets")
        .getPublicUrl(path);
      updateField(branch.id, "image_url", data.publicUrl);
      showToast({ title: "Branch photo uploaded", variant: "success" });
    } catch (err) {
      showToast({
        title: "Upload failed",
        description: err instanceof Error ? err.message : "Error",
        variant: "error",
      });
    }
  };

  const handleSave = async (branch: Branch) => {
    setSavingId(branch.id);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("branches")
        .update({
          name: branch.name,
          address: branch.address,
          phone: branch.phone || null,
          whatsapp_number: branch.whatsapp_number || null,
          opening_hours: branch.opening_hours || null,
          maps_url: branch.maps_url || null,
          image_url: branch.image_url || null,
          is_active: branch.is_active,
        })
        .eq("id", branch.id);
      if (error) throw error;
      showToast({ title: `${branch.name} branch updated`, variant: "success" });
    } catch (err) {
      showToast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Database error",
        variant: "error",
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Branch Management
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Manage contact numbers, opening hours, photographs, and status for all
          five Lagos branches.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="space-y-4 rounded-3xl border border-[#EDE2D4] bg-white p-6 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#202020]">
                {branch.name}
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateField(branch.id, "is_active", !branch.is_active)
                }
              >
                <Badge variant={branch.is_active ? "success" : "muted"}>
                  {branch.is_active ? "Active" : "Inactive"}
                </Badge>
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <label className="mb-1 block text-xs font-bold">Address</label>
                <input
                  type="text"
                  value={branch.address}
                  onChange={(e) =>
                    updateField(branch.id, "address", e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={branch.phone ?? ""}
                    onChange={(e) =>
                      updateField(branch.id, "phone", e.target.value)
                    }
                    className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Branch WhatsApp (Intl format)
                  </label>
                  <input
                    type="text"
                    value={branch.whatsapp_number ?? ""}
                    onChange={(e) =>
                      updateField(branch.id, "whatsapp_number", e.target.value)
                    }
                    placeholder="2348012345678"
                    className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  Opening Hours
                </label>
                <input
                  type="text"
                  value={branch.opening_hours ?? ""}
                  onChange={(e) =>
                    updateField(branch.id, "opening_hours", e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  Google Maps URL
                </label>
                <input
                  type="url"
                  value={branch.maps_url ?? ""}
                  onChange={(e) =>
                    updateField(branch.id, "maps_url", e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-xs"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  Branch Photo
                </label>
                <div className="flex items-center gap-2">
                  <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#D8C9B8] bg-white px-3 text-xs font-bold">
                    <Upload className="h-4 w-4 text-[#F49A36]" />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadPhoto(branch, e)}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="url"
                    value={branch.image_url ?? ""}
                    onChange={(e) =>
                      updateField(branch.id, "image_url", e.target.value)
                    }
                    placeholder="Or paste photo URL"
                    className="h-10 flex-1 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-xs"
                  />
                </div>
              </div>
            </div>

            <Button
              type="button"
              variant="primary"
              isLoading={savingId === branch.id}
              onClick={() => handleSave(branch)}
              className="w-full"
            >
              <Save className="h-4 w-4" />
              Save {branch.name}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

