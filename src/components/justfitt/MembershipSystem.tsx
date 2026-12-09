"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Dumbbell, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { formatNaira } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import type { GymMembershipPlan } from "@/types/database";

const LOCAL_APPLICATIONS_KEY = "justfitt_local_applications";

export function MembershipSystem({
  plans,
}: {
  plans: GymMembershipPlan[];
}) {
  const { showToast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<GymMembershipPlan>(
    plans.find((p) => p.is_featured) ?? plans[0]
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("");
  const [startDate, setStartDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedPlan, setSubmittedPlan] = useState<string | null>(null);

  const handleSelectPlan = (plan: GymMembershipPlan) => {
    setSelectedPlan(plan);
    setSubmittedPlan(null);
    const el = document.getElementById("membership-application");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/justfitt/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_id: selectedPlan.id,
          plan_name: selectedPlan.name,
          full_name: fullName,
          email,
          phone,
          fitness_goal: fitnessGoal,
          preferred_start_date: startDate,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit application.");
      }

      // Cache locally for immediate visibility on /profile
      try {
        const existing = JSON.parse(
          localStorage.getItem(LOCAL_APPLICATIONS_KEY) || "[]"
        );
        const updated = [data.application, ...(Array.isArray(existing) ? existing : [])];
        localStorage.setItem(
          LOCAL_APPLICATIONS_KEY,
          JSON.stringify(updated.slice(0, 10))
        );
      } catch {
        // ignore storage errors
      }

      setSubmittedPlan(selectedPlan.name);
      setFullName("");
      setEmail("");
      setPhone("");
      setFitnessGoal("");
      setStartDate("");

      showToast({
        title: "Membership application received!",
        description: `Applied for ${selectedPlan.name}. View status in Profile.`,
        variant: "success",
      });
    } catch (err) {
      showToast({
        title: "Application error",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Plans Comparison Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const isSelected = selectedPlan?.id === plan.id;
          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-3xl border p-6 transition-all",
                plan.is_featured || isSelected
                  ? "border-[#E50914] bg-[#1E1E1E] shadow-lg shadow-[#E50914]/10"
                  : "border-[#2A2A2A] bg-[#151515] hover:border-[#3A3A3A]"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={plan.is_featured ? "red" : "muted"}>
                    {plan.is_featured ? (
                      <>
                        <Sparkles className="h-3 w-3" /> Popular Plan
                      </>
                    ) : (
                      plan.billing_cycle
                    )}
                  </Badge>
                  {plan.is_placeholder && (
                    <span className="text-[11px] font-semibold text-[#A1A1A1]">
                      Editable Plan
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-white">
                  {plan.name}
                </h3>
                {plan.tagline && (
                  <p className="mt-1 text-xs text-[#A1A1A1]">{plan.tagline}</p>
                )}

                <div className="mt-5 border-y border-[#2A2A2A] py-4">
                  {plan.price > 0 ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-white">
                        {formatNaira(plan.price)}
                      </span>
                      <span className="text-xs text-[#A1A1A1]">
                        / {plan.billing_cycle}
                      </span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xl font-extrabold text-[#E50914]">
                        Pricing Pending Confirmation
                      </span>
                      <p className="mt-0.5 text-[11px] text-[#A1A1A1]">
                        Apply below to receive official JUSTFITT rates
                      </p>
                    </div>
                  )}
                </div>

                <ul className="mt-5 space-y-2.5">
                  {plan.benefits.map((benefit, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#D4D4D4]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                type="button"
                variant={isSelected ? "primary" : "outline"}
                size="md"
                onClick={() => handleSelectPlan(plan)}
                className="mt-6 w-full"
              >
                {isSelected ? "Selected Plan" : `Select ${plan.name.replace(" (Placeholder)", "")}`}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Membership Application Form */}
      <div
        id="membership-application"
        className="scroll-mt-24 rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6 sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E50914]">
              <Dumbbell className="h-3.5 w-3.5" />
              Membership Application
            </span>
            <h3 className="mt-1 text-2xl font-extrabold text-white">
              Join JUSTFITT
            </h3>
            <p className="mt-1 text-xs text-[#A1A1A1]">
              Selected Plan:{" "}
              <strong className="text-white">{selectedPlan?.name}</strong>
            </p>
          </div>
          <Link
            href="/profile"
            className="text-xs font-bold text-[#E50914] hover:underline"
          >
            View My Applications in Profile →
          </Link>
        </div>

        {submittedPlan ? (
          <div className="rounded-2xl border border-emerald-800/60 bg-emerald-950/40 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <h4 className="mt-3 text-lg font-extrabold text-white">
              Application Submitted
            </h4>
            <p className="mt-1 text-xs text-[#A1A1A1]">
              Thank you for applying for{" "}
              <strong className="text-white">{submittedPlan}</strong>. Our
              JUSTFITT team will contact you shortly to complete onboarding.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                href="/profile"
                className="inline-flex h-10 items-center rounded-xl bg-[#E50914] px-4 text-xs font-bold text-white"
              >
                View Status in Profile
              </Link>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSubmittedPlan(null)}
              >
                Submit Another
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="jf-plan"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Membership Plan *
              </label>
              <select
                id="jf-plan"
                value={selectedPlan?.id ?? ""}
                onChange={(e) => {
                  const found = plans.find((p) => p.id === e.target.value);
                  if (found) setSelectedPlan(found);
                }}
                className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white focus:border-[#E50914] focus:outline-none"
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="jf-name"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Full Name *
              </label>
              <input
                id="jf-name"
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="jf-email"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Email Address *
              </label>
              <input
                id="jf-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="jf-phone"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="jf-phone"
                type="tel"
                required
                minLength={7}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 08012345678"
                className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="jf-start"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Preferred Start Date (Optional)
              </label>
              <input
                id="jf-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="jf-goal"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Fitness Goal (Optional)
              </label>
              <input
                id="jf-goal"
                type="text"
                value={fitnessGoal}
                onChange={(e) => setFitnessGoal(e.target.value)}
                placeholder="e.g. Strength, weight loss, conditioning..."
                className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={submitting}
                className="w-full sm:w-auto"
              >
                Submit Membership Application
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

