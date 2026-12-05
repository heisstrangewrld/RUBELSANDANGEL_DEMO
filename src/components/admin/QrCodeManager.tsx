"use client";

import React, { useState } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import {
  Copy,
  Download,
  Plus,
  Printer,
  Power,
  QrCode,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { resolveQrDestinationUrl } from "@/lib/qr/url";
import type { Branch, QrCodeRecord } from "@/types/database";

export function QrCodeManager({
  initialQrCodes,
  branches,
}: {
  initialQrCodes: QrCodeRecord[];
  branches: Branch[];
}) {
  const { showToast } = useToast();
  const [qrCodes, setQrCodes] = useState<QrCodeRecord[]>(initialQrCodes);
  const [newName, setNewName] = useState("");
  const [newBranchId, setNewBranchId] = useState<string>("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const supabase = createClient();
      const selectedBranch = branches.find((b) => b.id === newBranchId);
      const destinationUrl = selectedBranch
        ? `/welcome?branch=${selectedBranch.slug}`
        : "/welcome";

      const { data, error } = await supabase
        .from("qr_codes")
        .insert({
          name: newName.trim(),
          branch_id: selectedBranch ? selectedBranch.id : null,
          destination_url: destinationUrl,
          is_active: true,
        })
        .select("*, branch:branches(id, name, slug)")
        .single();

      if (error || !data) throw error;
      setQrCodes((prev) => [data as QrCodeRecord, ...prev]);
      setNewName("");
      setNewBranchId("");
      showToast({
        title: "QR Code created",
        description: `Points to ${resolveQrDestinationUrl(destinationUrl)}`,
        variant: "success",
      });
    } catch (err) {
      showToast({
        title: "Failed to create QR code",
        description: err instanceof Error ? err.message : "Database error",
        variant: "error",
      });
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (qr: QrCodeRecord) => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("qr_codes")
        .update({ is_active: !qr.is_active })
        .eq("id", qr.id);
      if (error) throw error;
      setQrCodes((prev) =>
        prev.map((q) => (q.id === qr.id ? { ...q, is_active: !q.is_active } : q))
      );
      showToast({
        title: qr.is_active ? "QR deactivated" : "QR activated",
        variant: "info",
      });
    } catch {
      showToast({ title: "Update failed", variant: "error" });
    }
  };

  const handleCopyUrl = async (fullUrl: string) => {
    await navigator.clipboard.writeText(fullUrl);
    showToast({
      title: "URL copied",
      description: fullUrl,
      variant: "success",
    });
  };

  const handleDownloadPng = (id: string, name: string) => {
    const canvas = document.getElementById(
      `qr-canvas-${id}`
    ) as HTMLCanvasElement | null;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `${name.toLowerCase().replace(/\s+/g, "-")}-qr.png`;
    link.click();
  };

  const handleDownloadSvg = (id: string, name: string) => {
    const svgEl = document.getElementById(`qr-svg-${id}`);
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgEl);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name.toLowerCase().replace(/\s+/g, "-")}-qr.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
            QR Code Management
          </h1>
          <p className="mt-1 text-sm text-[#777777]">
            All QR codes point to your permanent{" "}
            <code className="font-mono text-xs font-bold">/welcome</code> URL
            (configured via <code className="font-mono text-xs">NEXT_PUBLIC_SITE_URL</code>).
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={() => window.print()}
        >
          <Printer className="h-4 w-4" />
          Print All QR Cards
        </Button>
      </div>

      {/* Create QR Form */}
      <form
        onSubmit={handleCreate}
        className="no-print grid gap-3 rounded-3xl border border-[#EDE2D4] bg-white p-5 sm:grid-cols-3 sm:items-end"
      >
        <div>
          <label className="mb-1 block text-xs font-bold text-[#202020]">
            QR Label *
          </label>
          <input
            type="text"
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. Surulere Table Tent QR"
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#202020]">
            Target Branch (Optional)
          </label>
          <select
            value={newBranchId}
            onChange={(e) => setNewBranchId(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          >
            <option value="">Main Restaurant (/welcome)</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} (/welcome?branch={b.slug})
              </option>
            ))}
          </select>
        </div>

        <Button type="submit" variant="primary" isLoading={creating}>
          <Plus className="h-4 w-4" />
          Generate QR Code
        </Button>
      </form>

      {/* QR Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {qrCodes.map((qr) => {
          const fullUrl = resolveQrDestinationUrl(qr.destination_url);
          return (
            <div
              key={qr.id}
              className="flex flex-col justify-between rounded-3xl border border-[#EDE2D4] bg-white p-6 shadow-2xs"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-[#202020]">
                      {qr.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#777777]">
                      {qr.branch ? `${qr.branch.name} Branch` : "Main Restaurant"}
                    </p>
                  </div>
                  <Badge variant={qr.is_active ? "success" : "muted"}>
                    {qr.is_active ? "Active" : "Inactive"}
                  </Badge>
                </div>

                {/* Scannable QR Display */}
                <div className="my-5 flex flex-col items-center justify-center rounded-2xl bg-[#FFF8EF] p-5">
                  <QRCodeSVG
                    id={`qr-svg-${qr.id}`}
                    value={fullUrl}
                    size={180}
                    level="H"
                    includeMargin
                    bgColor="#FFFFFF"
                    fgColor="#202020"
                  />
                  {/* Hidden high-res canvas for PNG export */}
                  <div className="hidden">
                    <QRCodeCanvas
                      id={`qr-canvas-${qr.id}`}
                      value={fullUrl}
                      size={1024}
                      level="H"
                      includeMargin
                      bgColor="#FFFFFF"
                      fgColor="#202020"
                    />
                  </div>
                  <p className="mt-3 text-center font-display text-xs font-extrabold tracking-wide text-[#202020]">
                    RUBELS AND ANGELS
                  </p>
                  <p className="text-[11px] italic text-[#777777]">
                    Scan to order or pay &amp; review
                  </p>
                </div>

                <p className="break-all rounded-xl bg-[#F7F3EC] px-3 py-2 font-mono text-[11px] text-[#555555]">
                  {fullUrl}
                </p>
              </div>

              <div className="no-print mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPng(qr.id, qr.name)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#202020] px-3 text-xs font-bold text-white hover:bg-[#333333]"
                >
                  <Download className="h-3.5 w-3.5" />
                  PNG
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSvg(qr.id, qr.name)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#F49A36] px-3 text-xs font-bold text-[#202020] hover:bg-[#e58a24]"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  SVG
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyUrl(fullUrl)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#D8C9B8] bg-white px-3 text-xs font-bold text-[#202020]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy URL
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleActive(qr)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#D8C9B8] bg-white px-3 text-xs font-bold text-[#202020]"
                >
                  <Power className="h-3.5 w-3.5" />
                  {qr.is_active ? "Disable" : "Enable"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

