"use client";

import {
  Bell,
  Calendar,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  Search,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * Convention Page (Modern SOBA Style)
 * - Matches your current pages (Giving Back look)
 * - Includes the 4 required sections exactly
 * - Footer will show because we don't use fixed backgrounds
 */

// -------------------- Tabs (REQUIRED NAMES) --------------------
const PAGE_TABS = [
  {
    key: "National Convention",
    icon: Calendar,
    help: "National & mini conventions",
  },
  { key: "Reunions", icon: Users, help: "Batch & regional reunions" },
  { key: "Convention Minutes", icon: FileText, help: "AGM / Meeting records" },
  { key: "Check Back Page", icon: Bell, help: "Updates & notices" },
] as const;

type TabKey = (typeof PAGE_TABS)[number]["key"];

// -------------------- Sample Data (replace with real CMS later) --------------------
const UPCOMING_NATIONAL = {
  title: "SOBA America National Convention 2025",
  theme: "One Family, One Vision",
  date: "Aug 29–31, 2025",
  city: "Houston, TX",
  venue: "TBA",
  status: "Registration Opening Soon",
  bannerUrl: "", // flyer image url here
  link: "#",
};

const POSTS: Array<{
  id: string;
  tab: TabKey;
  year?: number;
  title: string;
  subtitle?: string;
  date: string;
  location?: string;
  excerpt?: string;
  imageUrl?: string;
  link?: string;
  fileUrl?: string; // for minutes download
}> = [
  // National Convention
  {
    id: "nc-2023",
    tab: "National Convention",
    year: 2023,
    title: "SOBA America National Convention 2023",
    subtitle: "Atlanta, GA",
    date: "Sep 1–3, 2023",
    location: "Atlanta, GA",
    excerpt: "A weekend of fellowship, AGM, awards, and cultural celebration.",
    imageUrl: "",
    link: "#",
  },
  {
    id: "mini-2022",
    tab: "National Convention",
    year: 2022,
    title: "SOBA America Mini Convention 2022",
    subtitle: "New York, NY",
    date: "Nov 11–13, 2022",
    location: "New York, NY",
    excerpt: "Regional mini convention with networking and fundraising.",
    imageUrl: "",
    link: "#",
  },

  // Reunions
  {
    id: "re-2003",
    tab: "Reunions",
    year: 2024,
    title: "Batch 2003 Silver Jubilee Reunion",
    subtitle: "Charlotte, NC",
    date: "Jun 12, 2024",
    location: "Charlotte, NC",
    excerpt:
      "Celebrating 25 years since graduation with family socials and fundraising.",
    imageUrl: "",
    link: "#",
  },

  // Convention Minutes
  {
    id: "min-2023-agm",
    tab: "Convention Minutes",
    year: 2023,
    title: "National Convention 2023 — AGM Minutes",
    date: "Sep 2, 2023",
    excerpt: "Official AGM minutes and adopted resolutions.",
    fileUrl: "#",
  },

  // Check Back Page
  {
    id: "cb-venue",
    tab: "Check Back Page",
    year: 2025,
    title: "National Convention 2025 Venue Update",
    date: "Nov 5, 2025",
    excerpt: "Final venue announcement coming next week. Stay tuned!",
    imageUrl: "",
    link: "#",
  },
];

const YEARS = Array.from(
  new Set(POSTS.map((p) => p.year).filter(Boolean))
).sort((a: any, b: any) => b - a);

// -------------------- UI Pieces --------------------
const TabButton = ({
  active,
  icon: Icon,
  label,
  help,
  onClick,
}: {
  active: boolean;
  icon: any;
  label: string;
  help: string;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`group w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all
      ${
        active
          ? "bg-blue-900 text-white border-blue-900 shadow"
          : "bg-white text-gray-800 border-gray-200 hover:bg-gray-50"
      }
    `}
  >
    <div className="flex items-center gap-3">
      <div
        className={`p-2 rounded-lg
          ${active ? "bg-white/10" : "bg-gray-100 text-gray-600"}
        `}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-left">
        <div
          className={`font-black text-sm md:text-base ${
            active ? "text-white" : "text-gray-900"
          }`}
        >
          {label}
        </div>
        <div
          className={`text-[11px] md:text-xs ${
            active ? "text-white/80" : "text-gray-500"
          }`}
        >
          {help}
        </div>
      </div>
    </div>
    {active && <ChevronRight className="w-4 h-4" />}
  </button>
);

const PostItem = ({ post }: { post: (typeof POSTS)[number] }) => {
  const isMinutes = post.tab === "Convention Minutes";

  return (
    <article className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      {/* image/flyer (not for minutes) */}
      {!isMinutes && (
        <div className="w-full bg-gray-100">
          {post.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-auto object-cover"
            />
          ) : (
            <div className="aspect-[16/7] grid place-items-center text-gray-400 font-bold">
              Flyer / Photo Placeholder
            </div>
          )}
        </div>
      )}

      <div className="p-5">
        <h2 className="text-lg md:text-xl font-black text-blue-900">
          {post.title}
        </h2>

        {post.subtitle && (
          <p className="text-sm font-semibold text-gray-600 mt-1">
            {post.subtitle}
          </p>
        )}

        <div className="mt-2 text-xs text-gray-500 font-semibold flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {post.date}
          </span>
          {post.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {post.location}
            </span>
          )}
          {post.year && <span>• {post.year}</span>}
        </div>

        {post.excerpt && (
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            {post.excerpt}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between">
          {!isMinutes ? (
            <a
              href={post.link ?? "#"}
              className="text-sm font-black text-red-700 hover:text-red-600"
            >
              Read More »
            </a>
          ) : (
            <div className="flex gap-2">
              <a
                href={post.fileUrl ?? "#"}
                className="inline-flex items-center gap-1 text-xs font-black px-3 py-2 rounded-lg bg-blue-900 text-white hover:bg-blue-800"
              >
                Download <Download className="w-4 h-4" />
              </a>
              <a
                href={post.fileUrl ?? "#"}
                className="inline-flex items-center gap-1 text-xs font-black px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-800 hover:bg-gray-50"
              >
                Open <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

const UpcomingHero = () => (
  <section className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
    <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-7">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-black uppercase tracking-wider border border-red-100">
          Upcoming National Convention
        </span>

        <h1 className="mt-3 text-2xl md:text-3xl font-black text-gray-900">
          {UPCOMING_NATIONAL.title}
        </h1>

        <p className="mt-1 text-gray-600 font-semibold">
          Theme:{" "}
          <span className="text-gray-900">{UPCOMING_NATIONAL.theme}</span>
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-gray-700">
          <div className="px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl inline-flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            {UPCOMING_NATIONAL.date}
          </div>
          <div className="px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            {UPCOMING_NATIONAL.city}
          </div>
        </div>

        <div className="mt-3 text-xs text-gray-500 font-bold">
          Status: {UPCOMING_NATIONAL.status}
        </div>

        <div className="mt-5 flex gap-2">
          <a
            href={UPCOMING_NATIONAL.link}
            className="px-4 py-2.5 rounded-xl bg-blue-900 text-white text-sm font-black hover:bg-blue-800"
          >
            Pre-Register
          </a>
          <a
            href={UPCOMING_NATIONAL.link}
            className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm font-black text-gray-800 hover:bg-gray-50"
          >
            View Details
          </a>
        </div>
      </div>

      <div className="md:col-span-5">
        {UPCOMING_NATIONAL.bannerUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={UPCOMING_NATIONAL.bannerUrl}
            alt="Upcoming convention flyer"
            className="w-full h-auto rounded-2xl border"
          />
        ) : (
          <div className="aspect-[16/9] bg-gray-100 grid place-items-center text-gray-400 font-bold rounded-2xl border border-dashed">
            Upcoming Flyer Placeholder
          </div>
        )}
      </div>
    </div>
  </section>
);

// -------------------- Page --------------------
export default function ConventionPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("National Convention");
  const [search, setSearch] = useState("");
  const [year, setYear] = useState<number | "All">("All");

  const handleTabChange = useCallback((key: TabKey) => {
    setActiveTab(key);
    setSearch("");
    setYear("All");
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      document.getElementById("main-content-area")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const tab = urlParams.get("tab") as TabKey | null;
      if (tab && PAGE_TABS.some((t) => t.key === tab)) setActiveTab(tab);
    }
  }, []);

  const filtered = useMemo(() => {
    return POSTS.filter((p) => p.tab === activeTab)
      .filter((p) => (year === "All" ? true : p.year === year))
      .filter((p) =>
        search.trim()
          ? (p.title + " " + (p.excerpt ?? ""))
              .toLowerCase()
              .includes(search.toLowerCase())
          : true
      );
  }, [activeTab, year, search]);

  return (
    <div className="bg-[#FAFAFA] text-gray-900 font-sans selection:bg-red-100 pt-20">
      {/* Soft background blobs like your other pages */}
      <div className="fixed top-0 left-0 w-full h-80 bg-gradient-to-b from-white to-transparent -z-10" />
      <div className="fixed top-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full bg-red-50 blur-3xl opacity-60 -z-10" />
      <div className="fixed bottom-[-10%] left-[-8%] w-[520px] h-[520px] rounded-full bg-blue-50 blur-3xl opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-14">
        {/* Page header (same tone as Giving Back page) */}
        <header className="mb-8">
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white border border-gray-200 text-xs font-black uppercase tracking-wider text-gray-500 shadow-sm">
            Events & Convention
          </span>

          <h1 className="mt-4 text-3xl md:text-5xl font-black tracking-tight text-gray-900">
            SOBA America{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
              Convention Hub
            </span>
          </h1>

          <p className="mt-2 text-gray-500 text-base md:text-lg max-w-2xl">
            National conventions, reunions, official minutes, and updates — all
            in one place.
          </p>
        </header>

        {/* Grid layout like your site (left menu + right content) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left menu */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-2 sticky top-4">
            {PAGE_TABS.map((t) => {
              const Icon = t.icon;
              return (
                <TabButton
                  key={t.key}
                  active={activeTab === t.key}
                  icon={Icon}
                  label={t.key}
                  help={t.help}
                  onClick={() => handleTabChange(t.key)}
                />
              );
            })}
          </aside>

          {/* Main content */}
          <main
            id="main-content-area"
            className="lg:col-span-8 xl:col-span-9 space-y-5"
          >
            {/* Upcoming hero only in National Convention */}
            {activeTab === "National Convention" && <UpcomingHero />}

            {/* Toolbar */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3 md:p-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Search ${activeTab}...`}
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-100"
                />
              </div>

              <select
                value={year}
                onChange={(e) =>
                  setYear(
                    e.target.value === "All" ? "All" : Number(e.target.value)
                  )
                }
                className="py-2.5 px-3 border border-gray-200 rounded-xl bg-white font-semibold text-sm text-gray-700"
              >
                <option value="All">All years</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* Feed (stacked posts like original convention page) */}
            {filtered.length ? (
              <div className="space-y-4">
                {filtered.map((post) => (
                  <PostItem key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-600">
                <div className="font-black text-lg text-gray-900">
                  No items found in {activeTab}
                </div>
                <div className="text-sm mt-2">
                  Try changing your search or year filter.
                </div>
              </div>
            )}

            <div className="text-center text-xs text-gray-500 pt-3">
              Need to add or correct an entry? Contact the site admin.
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
