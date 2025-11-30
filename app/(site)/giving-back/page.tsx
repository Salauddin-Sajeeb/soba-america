"use client";

import {
  BadgeDollarSign,
  Boxes,
  Building,
  CheckCircle2,
  ChevronDown,
  Gift,
  HandCoins,
  Handshake,
  HeartHandshake,
  Landmark,
  Repeat,
  TimerReset,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

/** -----------------------------------------------------------
 *  Utility
 * ----------------------------------------------------------*/
const cn = (...cls: (string | false | undefined)[]) =>
  cls.filter(Boolean).join(" ");

const formatUSD = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

/** -----------------------------------------------------------
 *  Page
 * ----------------------------------------------------------*/
export default function GivingBackPage() {
  // simple animated counters
  const [counts, setCounts] = useState({
    students: 0,
    grants: 0,
    projects: 0,
    chapters: 0,
  });

  useEffect(() => {
    const target = {
      students: 1200,
      grants: 250000,
      projects: 42,
      chapters: 25,
    };
    const start = performance.now();
    const dur = 1200;

    const frame = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      setCounts({
        students: Math.floor(target.students * k),
        grants: Math.floor(target.grants * k),
        projects: Math.floor(target.projects * k),
        chapters: Math.floor(target.chapters * k),
      });
      if (k < 1) requestAnimationFrame(frame);
    };
    const r = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(r);
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      {/* ---------- HERO ---------- */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {/* background visual */}
          <div className="absolute -top-[15%] -right-[10%] h-[60%] w-[45%] rounded-full blur-3xl bg-[#b81e24]/20 dark:bg-[#b81e24]/25" />
          <div className="absolute -bottom-[20%] -left-[10%] h-[60%] w-[45%] rounded-full blur-3xl bg-[#002b6b]/20 dark:bg-[#002b6b]/25" />
          <div className="absolute inset-0 opacity-20 dark:opacity-15 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-28 pb-14 md:pt-32 md:pb-20">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
            <div>
              <p className="uppercase tracking-[0.25em] text-xs text-[#b81e24]">
                Giving Back
              </p>
              <h1 className="font-serif text-4xl md:text-5xl mt-2">
                Your Gift Builds Leaders, Opportunity & Community
              </h1>
              <p className="mt-4 text-neutral-700 dark:text-neutral-300 max-w-2xl leading-relaxed">
                Every contribution to <strong>SOBA America</strong> powers
                scholarships, campus improvements, mentorship programs, and
                community impact initiatives connected to Saint Joseph’s College
                Sasse. Together we transform potential into impact.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <DonateModal>
                  <button className="inline-flex items-center gap-2 rounded-md bg-[#b81e24] px-5 py-3 text-white font-semibold hover:bg-[#9d1820] transition">
                    <HandCoins size={18} />
                    Quick Donate
                  </button>
                </DonateModal>

                <a
                  href="#campaigns"
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-300 dark:border-neutral-700 px-5 py-3 font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                >
                  <Gift size={18} />
                  View Campaigns
                </a>
              </div>

              {/* metrics */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
                <Metric
                  label="Students supported"
                  value={counts.students.toString()}
                />
                <Metric
                  label="Grant funding"
                  value={formatUSD(counts.grants)}
                />
                <Metric
                  label="Projects completed"
                  value={counts.projects.toString()}
                />
                <Metric
                  label="Chapters engaged"
                  value={`${counts.chapters}+`}
                />
              </div>
            </div>

            <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-lg ring-1 ring-neutral-200 dark:ring-neutral-800">
              <Image
                src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/IMG_0304-350x350_c.jpg"
                alt="Students and alumni"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/25 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-sm rounded-md bg-black/40 backdrop-blur px-3 py-1.5">
                Few • Proud • Different
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WAYS TO GIVE ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <h2 className="font-serif text-3xl md:text-4xl">Ways to Give</h2>
        <p className="mt-2 text-neutral-700 dark:text-neutral-300 max-w-2xl">
          Choose the option that works best for you or your organization. All
          gifts are tax-deductible to the extent allowed by law (SOBA America is
          a 501(c)(3) nonprofit).
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <GiveCard
            icon={<HandCoins className="text-[#b81e24]" size={22} />}
            title="One-time Gift"
            desc="Make a single contribution toward scholarships, campus projects, or urgent needs."
            cta="Donate"
          />
          <GiveCard
            icon={<Repeat className="text-[#b81e24]" size={22} />}
            title="Monthly Giving"
            desc="Join our recurring donors and create consistent, predictable impact all year."
            cta="Start Monthly"
          />
          <GiveCard
            icon={<Building className="text-[#b81e24]" size={22} />}
            title="Corporate Match"
            desc="Multiply your gift through your employer’s matching gift program."
            cta="Check Matching"
            href="https://doublethedonation.com/lookup/" // example helper
          />
          <GiveCard
            icon={<Boxes className="text-[#b81e24]" size={22} />}
            title="In-Kind & Equipment"
            desc="Support labs, libraries, or athletics with goods, equipment, or services."
            cta="Contact Us"
            href="/contact"
          />
          <GiveCard
            icon={<HeartHandshake className="text-[#b81e24]" size={22} />}
            title="Volunteer"
            desc="Mentor a student, speak at career panels, or support chapter events."
            cta="Get Involved"
            href="/contact"
          />
          <GiveCard
            icon={<Landmark className="text-[#b81e24]" size={22} />}
            title="Legacy & Planned Giving"
            desc="Leave a legacy via bequests, DAFs, appreciated assets, or life insurance."
            cta="Learn More"
            href="/contact"
          />
        </div>
      </section>

      {/* ---------- FEATURED CAMPAIGNS ---------- */}
      <section
        id="campaigns"
        className="bg-white dark:bg-neutral-900/60 border-y border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl">
            Ongoing Fundraisers
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Sasse Scholarship Fund",
                img: "https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/asian-college-student-on-campus.png",
                goal: 100000,
                raised: 64000,
              },
              {
                title: "Science Lab Upgrade",
                img: "https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/us-capitol-building.png",
                goal: 75000,
                raised: 52000,
              },
              {
                title: "Dormitory Renovations",
                img: "https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/IMG_0304-350x350_c.jpg",
                goal: 120000,
                raised: 90500,
              },
            ].map((c) => (
              <CampaignCard key={c.title} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- DONATION TIERS ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <h2 className="font-serif text-3xl md:text-4xl">
          Choose a Donation Tier
        </h2>
        <p className="mt-2 text-neutral-700 dark:text-neutral-300 max-w-2xl">
          Join a giving circle that fits your passion and capacity. Every tier
          receives updates on project milestones and student stories.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <TierCard
            amount={50}
            perks={["Thank-you email", "Impact digest (quarterly)"]}
          />
          <TierCard
            amount={250}
            perks={["Printed annual report", "Donor wall mention"]}
            highlight
          />
          <TierCard
            amount={1000}
            perks={["VIP campus tour", "Named scholarship pool"]}
          />
        </div>
      </section>

      {/* ---------- TRANSPARENCY ---------- */}
      <section className="bg-white dark:bg-neutral-900/60 border-y border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl">
            Transparency & Accountability
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <TranspCard
              title="Annual Report"
              desc="Read detailed impact, audited figures, and program outcomes."
              href="/files/soba-annual-report.pdf"
            />
            <TranspCard
              title="990 Filing"
              desc="Access our most recent IRS Form 990 for full financial disclosure."
              href="/files/form-990.pdf"
            />
            <TranspCard
              title="Policies"
              desc="View gift acceptance, DEI statement, and safeguarding guidelines."
              href="/files/policies.pdf"
            />
          </div>
        </div>
      </section>

      {/* ---------- PARTNERS ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <h2 className="font-serif text-3xl md:text-4xl">Partners & Sponsors</h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="h-16 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 flex items-center justify-center text-neutral-400"
            >
              Logo
            </div>
          ))}
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="bg-white dark:bg-neutral-900/60 border-y border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl">
            What Donors & Students Say
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <TestimonialCard
              quote="My monthly gift is small, but I see the compound impact in students’ lives."
              author="Evelyn N., Class of 2008"
            />
            <TestimonialCard
              quote="The renovated lab changed the way we learn—thank you SOBA America!"
              author="Michael A., Year 11 student"
            />
            <TestimonialCard
              quote="Corporate matching doubled our support. The process was easy."
              author="Henry K., Donor"
            />
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <h2 className="font-serif text-3xl md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <FaqItem
            q="Is my gift tax-deductible?"
            a="Yes. SOBA America is a 501(c)(3) nonprofit. We’ll send you a receipt for your records."
          />
          <FaqItem
            q="Can I restrict my donation to a specific project?"
            a="Absolutely. Select a campaign or note your preference at checkout. Unrestricted gifts go to the highest impact needs."
          />
          <FaqItem
            q="How do I set up a recurring gift?"
            a="Choose the Monthly option in the donate modal. You can manage or cancel at any time."
          />
          <FaqItem
            q="Do you accept employer matches or DAFs?"
            a="Yes. We’ll help you complete employer paperwork or receive DAF transfers—just contact us."
          />
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-neutral-300 dark:border-neutral-700 px-5 py-3 font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            <Handshake size={18} />
            More Questions? Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}

/** -----------------------------------------------------------
 *  Components
 * ----------------------------------------------------------*/
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-4">
      <div className="text-2xl font-bold">{value}</div>
      <div className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
        {label}
      </div>
    </div>
  );
}

function GiveCard({
  icon,
  title,
  desc,
  cta,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  cta: string;
  href?: string;
}) {
  const button = (
    <DonateModal>
      <button className="inline-flex items-center gap-2 rounded-md bg-[#b81e24] px-4 py-2 text-white font-semibold hover:bg-[#9d1820] transition">
        <HandCoins size={16} />
        {cta}
      </button>
    </DonateModal>
  );

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 flex flex-col">
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <p className="mt-3 text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed flex-1">
        {desc}
      </p>
      <div className="mt-5">
        {href ? (
          <a
            href={href}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-md border border-neutral-300 dark:border-neutral-700 px-4 py-2 font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            <CheckCircle2 size={16} />
            {cta}
          </a>
        ) : (
          button
        )}
      </div>
    </div>
  );
}

function CampaignCard({
  title,
  img,
  goal,
  raised,
}: {
  title: string;
  img: string;
  goal: number;
  raised: number;
}) {
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  return (
    <div className="rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60">
      <div className="relative aspect-[16/10]">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold">{title}</h3>
        <div className="mt-3">
          <div className="h-2 rounded bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
            <div
              className="h-2 bg-[#b81e24] rounded"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 flex justify-between">
            <span>Raised: {formatUSD(raised)}</span>
            <span>Goal: {formatUSD(goal)}</span>
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <DonateModal>
            <button className="inline-flex items-center gap-2 rounded-md bg-[#b81e24] px-4 py-2 text-white font-semibold hover:bg-[#9d1820] transition">
              <HandCoins size={16} />
              Give to this
            </button>
          </DonateModal>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md border border-neutral-300 dark:border-neutral-700 px-4 py-2 font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            <TimerReset size={16} />
            See Details
          </a>
        </div>
      </div>
    </div>
  );
}

function TierCard({
  amount,
  perks,
  highlight = false,
}: {
  amount: number;
  perks: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-white dark:bg-neutral-900/60 p-6 flex flex-col",
        highlight
          ? "border-[#b81e24] shadow-[0_0_0_3px_rgba(184,30,36,0.08)]"
          : "border-neutral-200 dark:border-neutral-800"
      )}
    >
      <div className="text-sm uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
        Starting at
      </div>
      <div className="mt-1 text-3xl font-bold">{formatUSD(amount)}</div>
      <ul className="mt-4 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
        {perks.map((p) => (
          <li key={p} className="flex items-start gap-2">
            <CheckCircle2 className="text-[#b81e24] mt-[2px]" size={16} />
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <DonateModal>
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#b81e24] px-4 py-2 text-white font-semibold hover:bg-[#9d1820] transition">
            Choose {formatUSD(amount)}
          </button>
        </DonateModal>
      </div>
    </div>
  );
}

function TranspCard({
  title,
  desc,
  href,
}: {
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 block hover:bg-neutral-50 dark:hover:bg-neutral-800 transition"
    >
      <div className="flex items-center gap-3">
        <BadgeDollarSign className="text-[#b81e24]" size={22} />
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
        {desc}
      </p>
    </a>
  );
}

function TestimonialCard({ quote, author }: { quote: string; author: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6">
      <p className="italic leading-relaxed">&ldquo;{quote}&rdquo;</p>
      <div className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
        — {author}
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60">
      <button
        className="w-full px-4 py-3 flex items-center justify-between text-left"
        onClick={() => setOpen((s) => !s)}
        aria-expanded={open}
      >
        <span className="font-medium">{q}</span>
        <ChevronDown className={cn("transition", open && "rotate-180")} />
      </button>
      {open && (
        <div className="px-4 pb-4 pt-0 text-sm text-neutral-700 dark:text-neutral-300">
          {a}
        </div>
      )}
    </div>
  );
}

/** -----------------------------------------------------------
 *  Donate Modal (no backend; swap link with Stripe/PayPal later)
 * ----------------------------------------------------------*/
function DonateModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState<number | "">("");
  const [monthly, setMonthly] = useState(false);

  const presets = useMemo(() => [25, 50, 100, 250], []);

  return (
    <>
      <span onClick={() => setOpen(true)} className="inline-flex">
        {children}
      </span>

      {open && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-2 font-semibold">
                <HandCoins size={18} /> Donate
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close">
                <X />
              </button>
            </div>

            <div className="px-5 py-4 space-y-4">
              <div>
                <div className="text-sm mb-1">Amount (USD)</div>
                <div className="grid grid-cols-4 gap-2">
                  {presets.map((p) => (
                    <button
                      key={p}
                      onClick={() => setAmount(p)}
                      className={cn(
                        "rounded-md px-3 py-2 border text-sm",
                        amount === p
                          ? "bg-[#b81e24] text-white border-[#b81e24]"
                          : "border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      )}
                    >
                      {formatUSD(p)}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-sm">$</span>
                  <input
                    type="number"
                    min={1}
                    placeholder="Custom"
                    value={amount}
                    onChange={(e) =>
                      setAmount(
                        e.target.value ? parseFloat(e.target.value) : ""
                      )
                    }
                    className="w-32 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={monthly}
                  onChange={(e) => setMonthly(e.target.checked)}
                />
                Make this a monthly gift
              </label>

              <button
                onClick={() => {
                  // Replace with real checkout link or POST to your API route.
                  const mode = monthly ? "Monthly" : "One-time";
                  alert(
                    `Proceed to checkout: ${mode} ${
                      amount ? formatUSD(+amount) : ""
                    }`
                  );
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#b81e24] px-4 py-2 text-white font-semibold hover:bg-[#9d1820] transition"
              >
                <HandCoins size={16} />
                Continue to Checkout
              </button>

              <p className="text-xs text-neutral-500">
                Payments are processed securely. You’ll receive an email receipt
                for your records.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
