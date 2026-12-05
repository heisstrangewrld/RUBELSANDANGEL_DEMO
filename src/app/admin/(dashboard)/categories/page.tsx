import { CategoryManager } from "@/components/admin/CategoryManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Category } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const db = createAdminSupabaseClient();
  const { data } = await db
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  return <CategoryManager initialCategories={(data as Category[]) ?? []} />;
}

