"use client";

import React, { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import type { Profile, UserRole } from "@/types/database";

export function AdminUsersManager({
  initialUsers,
  currentUserRole,
}: {
  initialUsers: Profile[];
  currentUserRole: UserRole;
}) {
  const { showToast } = useToast();
  const [users, setUsers] = useState<Profile[]>(initialUsers);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("staff");
  const [creating, setCreating] = useState(false);

  const isSuperAdmin = currentUserRole === "super_admin";

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password,
          role,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create user");
      setUsers((prev) => [...prev, data.profile]);
      setFullName("");
      setEmail("");
      setPassword("");
      showToast({ title: "Staff account created", variant: "success" });
    } catch (err) {
      showToast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed",
        variant: "error",
      });
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (user: Profile) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user.id, is_active: !user.is_active }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? data.profile : u))
      );
      showToast({ title: "User updated", variant: "success" });
    } catch (err) {
      showToast({
        title: "Action restricted",
        description:
          err instanceof Error ? err.message : "Super Admin required",
        variant: "error",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Admin User Management
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Manage authorised administrators and branch staff roles. Only Super
          Admins can create or deactivate accounts.
        </p>
      </div>

      {isSuperAdmin && (
        <form
          onSubmit={handleCreate}
          className="grid gap-3 rounded-3xl border border-[#EDE2D4] bg-white p-5 sm:grid-cols-5 sm:items-end"
        >
          <div>
            <label className="mb-1 block text-xs font-bold">Full Name *</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Temp Password *
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            >
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
          <Button type="submit" variant="primary" isLoading={creating}>
            <UserPlus className="h-4 w-4" />
            Add User
          </Button>
        </form>
      )}

      <div className="overflow-x-auto rounded-3xl border border-[#EDE2D4] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#EDE2D4] bg-[#FFF8EF] text-xs uppercase text-[#777777]">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              {isSuperAdmin && <th className="px-4 py-3 text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDE2D4]">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3 font-bold text-[#202020]">
                  {u.full_name}
                </td>
                <td className="px-4 py-3 text-xs text-[#666666]">{u.email}</td>
                <td className="px-4 py-3">
                  <Badge variant="charcoal">{u.role}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={u.is_active ? "success" : "danger"}>
                    {u.is_active ? "Active" : "Deactivated"}
                  </Badge>
                </td>
                {isSuperAdmin && (
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleActive(u)}
                      className="rounded-xl border border-[#D8C9B8] px-3 py-1 text-xs font-bold hover:bg-[#FFF8EF]"
                    >
                      {u.is_active ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

