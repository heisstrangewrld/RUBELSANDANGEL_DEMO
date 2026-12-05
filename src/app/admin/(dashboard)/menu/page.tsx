import { MenuManager } from "@/components/admin/MenuManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Category, MenuItem } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminMenuPage() {
  const db = createAdminSupabaseClient();
  const [itemsRes, catRes] = await Promise.all([
    db
      .from("menu_items")
      .select("*, category:categories(*)")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    db.from("categories").select("*").order("sort_order", { ascending: true }),
  ]);

  return (
    <MenuManager
      initialItems={(itemsRes.data as MenuItem[]) ?? []}
      categories={(catRes.data as Category[]) ?? []}
    />
  );
}

