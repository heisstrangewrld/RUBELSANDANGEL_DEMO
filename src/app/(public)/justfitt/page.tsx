import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Award,
  Dumbbell,
  Flame,
  HeartPulse,
  ShieldCheck,
  UserCheck,
  UtensilsCrossed,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Badge } from "@/components/ui/Badge";
import { MembershipSystem } from "@/components/justfitt/MembershipSystem";
import { getGymMemberships, getGymProgrammes } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "JUSTFITT — Gym, Fitness & Wellness",
  description:
    "JUSTFITT is the gym and fitness division of JUSTFUN. Explore strength training, cardio, personal training, and membership plans.",
};

export const dynamic = "force-dynamic";

const PLACEHOLDER_FACILITIES = [
  {
    title: "Strength & Free Weights Zone",
    detail:
      "Olympic racks, benches, dumbbells, and plate-loaded machines (Editable placeholder).",
    icon: Dumbbell,
  },
  {
    title: "Cardio & Conditioning Floor",
    detail:
      "Treadmills, rowers, assault bikes, and functional turf area (Editable placeholder).",
    icon: HeartPulse,
  },
  {
    title: "Personal Coaching Studio",
    detail:
      "Dedicated space for 1-on-1 assessments, mobility, and guided workouts (Editable placeholder).",
    icon: UserCheck,
  },
  {
    title: "Post-Workout Fuel at JUSTFUN",
    detail:
      "Direct lifestyle connection to fresh, high-protein meals from the JUSTFUN kitchen.",
    icon: UtensilsCrossed,
  },
];

const PLACEHOLDER_TRAINERS = [
  {
    name: "Lead Strength Coach (Placeholder)",
    specialty: "Strength & Conditioning",
    bio: "Certified coaching profile — update with actual JUSTFITT trainer details and photo.",
  },
  {
    name: "Performance & Cardio Coach (Placeholder)",
    specialty: "HIIT & Endurance",
    bio: "Certified coaching profile — update with actual JUSTFITT trainer details and photo.",
  },
  {
    name: "Personal Transformation Coach (Placeholder)",
    specialty: "1-on-1 Training & Wellness",
    bio: "Certified coaching profile — update with actual JUSTFITT trainer details and photo.",
  },
];

export default async function JustFittPage() {
  const [plans, programmes] = await Promise.all([
    getGymMemberships(),
    getGymProgrammes(),
  ]);

  return (
    <div className="bg-[#090909] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#2A2A2A] bg-[#090909] px-4 py-16 sm:px-6 sm:py-24">
        <div
          className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[#E50914]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <BrandLogo brand="JUSTFITT" size="lg" showTagline />

            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">
              Build Strength.{" "}
              <span className="text-[#E50914]">Train With Purpose.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
              JUSTFITT is the dedicated gym, fitness, and wellness division of
              JUSTFUN. Designed for serious results, welcoming beginners and
              experienced athletes alike under one lifestyle brand.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#memberships"
                className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#E50914] px-6 text-sm font-extrabold text-white transition hover:bg-[#F41B26]"
              >
                Join JUSTFITT
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#programmes"
                className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[#2A2A2A] bg-[#151515] px-6 text-sm font-bold text-white transition hover:border-[#E50914]"
              >
                Explore Programmes
              </a>
              <Link
                href="/menu"
                className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[#2A2A2A] bg-[#1E1E1E] px-5 text-sm font-bold text-[#A1A1A1] transition hover:text-white"
              >
                <UtensilsCrossed className="h-4 w-4 text-[#E50914]" />
                JUSTFUN Dining
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT JUSTFITT & FACILITIES */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
              About JUSTFITT
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Fitness &amp; Hospitality, Unified.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
              JUSTFITT and JUSTFUN are built on a simple truth: how you move and
              how you eat belong together. Whether you are lifting heavy,
              building endurance, or working with a coach, JUSTFITT pairs modern
              training with effortless access to JUSTFUN dining.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge variant="red">Editable Facility Details</Badge>
              <Badge variant="muted">Connected to JUSTFUN Lifestyle</Badge>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PLACEHOLDER_FACILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#2A2A2A] bg-[#151515] p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1A1]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FITNESS PROGRAMMES */}
      <section
        id="programmes"
        className="scroll-mt-20 border-y border-[#2A2A2A] bg-[#151515] px-4 py-14 sm:px-6 sm:py-18"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
                <Flame className="h-3.5 w-3.5" />
                Training Disciplines
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                Fitness Programmes
              </h2>
            </div>
            <p className="text-xs text-[#A1A1A1]">
              Editable programmes managed in Supabase (`gym_programmes`).
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((prog) => (
              <div
                key={prog.id}
                className="flex flex-col justify-between rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6 transition hover:border-[#E50914]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Activity className="h-5 w-5 text-[#E50914]" />
                    {prog.intensity && (
                      <Badge variant="muted">{prog.intensity}</Badge>
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-white">
                    {prog.title}
                  </h3>
                  {prog.summary && (
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1A1]">
                      {prog.summary}
                    </p>
                  )}
                </div>
                {prog.schedule_note && (
                  <p className="mt-4 border-t border-[#2A2A2A] pt-3 text-[11px] font-semibold text-[#E50914]">
                    {prog.schedule_note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEMBERSHIP PLANS & APPLICATION */}
      <section
        id="memberships"
        className="scroll-mt-20 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18"
      >
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Membership Plans
          </span>
          <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
            Compare Plans &amp; Apply
          </h2>
          <p className="mt-2 text-sm text-[#A1A1A1]">
            Explore membership options below. Official pricing and plan
            benefits can be updated anytime via the database.
          </p>
        </div>

        <MembershipSystem plans={plans} />
      </section>

      {/* 5. PERSONAL TRAINING & TRAINERS */}
      <section
        id="trainers"
        className="scroll-mt-20 border-t border-[#2A2A2A] bg-[#151515] px-4 py-14 sm:px-6 sm:py-18"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
              <Award className="h-3.5 w-3.5" />
              Personal Training
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
              Coaching &amp; Trainers
            </h2>
            <p className="mt-2 text-sm text-[#A1A1A1]">
              Placeholder trainer profiles — replace with verified JUSTFITT
              coaches, certifications, and portraits.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PLACEHOLDER_TRAINERS.map((trainer) => (
              <div
                key={trainer.name}
                className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#151515] text-[#E50914]">
                  <UserCheck className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-white">
                  {trainer.name}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-[#E50914]">
                  {trainer.specialty}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1A1]">
                  {trainer.bio}
                </p>
              </div>
            ))}
          </div>

          {/* Enquiry CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-extrabold text-white">
                Questions about JUSTFITT or Personal Training?
              </h3>
              <p className="mt-1 text-sm text-[#A1A1A1]">
                Reach out to our team for corporate wellness, private coaching,
                or facility tours.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-2xl bg-[#E50914] px-5 text-sm font-bold text-white hover:bg-[#F41B26]"
            >
              Contact &amp; Enquiries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

