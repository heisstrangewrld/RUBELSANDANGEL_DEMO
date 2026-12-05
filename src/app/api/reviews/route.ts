import crypto from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { hasSupabaseEnv } from "@/lib/supabase/server";
import { reviewSubmissionSchema } from "@/lib/validations/schemas";

const recentIpMap = new Map<string, number>();

export async function POST(request: NextRequest) {
  if (!hasSupabaseEnv() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "Database service is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = reviewSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Invalid review submission." },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    // Basic rate limiting per IP (1 review per 60 seconds)
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const now = Date.now();
    const lastHit = recentIpMap.get(ip);
    if (lastHit && now - lastHit < 60_000) {
      return NextResponse.json(
        {
          error:
            "Please wait a moment before submitting another review.",
        },
        { status: 429 }
      );
    }

    const fingerprint = crypto
      .createHash("sha256")
      .update(`${ip}:${parsed.data.branch_id}`)
      .digest("hex")
      .slice(0, 24);

    const adminDb = createAdminSupabaseClient();

    // Prevent duplicate reviews from same fingerprint within 12 hours
    const twelveHoursAgo = new Date(now - 12 * 60 * 60 * 1000).toISOString();
    const { count: recentDuplicates } = await adminDb
      .from("reviews")
      .select("id", { count: "exact", head: true })
      .eq("client_fingerprint", fingerprint)
      .gte("created_at", twelveHoursAgo);

    if ((recentDuplicates ?? 0) >= 2) {
      return NextResponse.json(
        {
          error:
            "You have already submitted feedback for this branch recently. Thank you!",
        },
        { status: 429 }
      );
    }

    const { data, error } = await adminDb
      .from("reviews")
      .insert({
        customer_name: parsed.data.customer_name,
        customer_email: parsed.data.customer_email || null,
        customer_phone: parsed.data.customer_phone || null,
        branch_id: parsed.data.branch_id,
        rating: parsed.data.rating,
        review_text: parsed.data.review_text,
        status: "pending",
        is_featured: false,
        client_fingerprint: fingerprint,
      })
      .select("id, status, created_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to save review. Please try again." },
        { status: 500 }
      );
    }

    recentIpMap.set(ip, now);

    return NextResponse.json({ ok: true, review: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

