import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/supabase/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "rubels-and-angels",
    supabaseConfigured: hasSupabaseEnv(),
    timestamp: new Date().toISOString(),
  });
}

