"use client";

import {
  Calendar,
  ChevronRight,
  Download,
  ExternalLink,
  MapPin,
  Search,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

/**
 * Convention Page - White Background
 * Focused on your original Alma Mater layout:
 * - WHITE page background
 * - Big white content box (center)
 * - Right sidebar widgets
 * - "Includes" bullet list inside the content panel
 */

// ---- Required Includes links (exact labels) ----
const INCLUDES = [
  "National Convention",
  "Reunions",
  "Convention Minutes",
  "Check Back Page",
] as const;

type IncludeKey = (typeof INCLUDES)[number];

// ---- Sample data (replace with real CMS later) ----
const POSTS: Array<{
  id: string;
  section: IncludeKey;
  title: string;
  date: string;
  location?: string;
  excerpt?: string;
  imageUrl?: string;
  link?: string;
  fileUrl?: string;
}> = [
  {
    id: "nc-2023",
    section: "National Convention",
    title: "SOBA America National Convention 2023",
    date: "Sep 1–3, 2023",
    location: "Atlanta, GA",
    excerpt: "A weekend of fellowship, AGM, awards, and cultural celebration.",
    imageUrl: "",
    link: "#",
  },
  {
    id: "re-2003",
    section: "Reunions",
    title: "Batch 2003 Silver Jubilee Reunion",
    date: "Jun 12, 2024",
    location: "Charlotte, NC",
    excerpt:
      "Celebrating 25 years since graduation with family socials and fundraising.",
    imageUrl: "",
    link: "#",
  },
  {
    id: "min-2023-agm",
    section: "Convention Minutes",
    title: "National Convention 2023 — AGM Minutes",
    date: "Sep 2, 2023",
    excerpt: "Official AGM minutes and adopted resolutions.",
    fileUrl: "#",
  },
  {
    id: "cb-venue",
    section: "Check Back Page",
    title: "National Convention 2025 Venue Update",
    date: "Nov 5, 2025",
    excerpt: "Final venue announcement coming next week. Stay tuned!",
    imageUrl: "",
    link: "#",
  },
];

// -------------------- UI blocks --------------------
const PostBlock = ({ post }: { post: (typeof POSTS)[number] }) => {
  const isMinutes = post.section === "Convention Minutes";

  return (
    <article className="border border-gray-200 rounded-sm bg-white overflow-hidden">
      {!isMinutes && (
        <div className="bg-gray-100">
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

      <div className="p-4">
        <h3 className="text-blue-900 font-extrabold text-lg">{post.title}</h3>

        <div className="text-xs text-gray-500 font-semibold mt-1 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {post.date}
          </span>
          {post.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {post.location}
            </span>
          )}
        </div>

        {post.excerpt && (
          <p className="text-sm text-gray-700 mt-2 leading-relaxed">
            {post.excerpt}
          </p>
        )}

        <div className="mt-3 flex justify-between items-center">
          {!isMinutes ? (
            <a
              href={post.link ?? "#"}
              className="text-sm font-bold text-red-700 hover:underline"
            >
              Read More »
            </a>
          ) : (
            <div className="flex gap-2">
              <a
                href={post.fileUrl ?? "#"}
                className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded bg-blue-900 text-white"
              >
                Download <Download className="w-3.5 h-3.5" />
              </a>
              <a
                href={post.fileUrl ?? "#"}
                className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded border border-gray-300 bg-white text-gray-800"
              >
                Open <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

const SidebarBox = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-sm">
    <div className="bg-blue-900 text-white text-sm font-extrabold px-3 py-2">
      {title}
    </div>
    <div className="p-3">{children}</div>
  </div>
);

// -------------------- Page --------------------
export default function ConventionPageWhite() {
  const [activeSection, setActiveSection] = useState<IncludeKey>(
    "National Convention"
  );
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return POSTS.filter((p) => p.section === activeSection).filter(
      (p) =>
        !search.trim() ||
        (p.title + " " + (p.excerpt ?? ""))
          .toLowerCase()
          .includes(search.toLowerCase())
    );
  }, [activeSection, search]);

  return (
    <div className="w-full bg-white pt-20 mt-5">
      <div className="max-w-6xl mx-auto px-3 md:px-6 py-8">
        {/* Main two-column structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT: Content panel (same as Alma Mater style) */}
          <main className="lg:col-span-8">
            <div className="bg-white border border-gray-200 rounded-sm shadow-sm p-6 md:p-8">
              {/* Red Title like old pages */}
              <h1 className="text-2xl md:text-3xl font-extrabold text-red-700 mb-4">
                Convention
              </h1>

              {/* Section selector row */}
              <div className="flex flex-wrap gap-2 mb-5">
                {INCLUDES.map((key) => {
                  const active = activeSection === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveSection(key)}
                      className={`text-sm font-bold px-3 py-2 rounded-sm border transition flex items-center gap-1
                        ${
                          active
                            ? "bg-blue-900 text-white border-blue-900"
                            : "bg-white border-gray-200 text-blue-900 hover:bg-gray-50"
                        }`}
                    >
                      {key}
                      {active && <ChevronRight className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>

              {/* Search bar */}
              <div className="mb-4 flex items-center gap-2 border border-gray-300 rounded-sm px-2 py-1.5">
                <Search className="w-4 h-4 text-gray-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Search ${activeSection}...`}
                  className="w-full outline-none text-sm"
                />
              </div>

              {/* Stacked feed */}
              <div className="space-y-4">
                {filtered.length ? (
                  filtered.map((post) => (
                    <PostBlock key={post.id} post={post} />
                  ))
                ) : (
                  <div className="text-sm text-gray-600">
                    No posts found in {activeSection}.
                  </div>
                )}
              </div>

              {/* ✅ Includes list like your Alma Mater pages */}
              <div className="mt-8">
                <h3 className="font-extrabold text-gray-900 mb-2">Includes:</h3>
                <ul className="list-disc ml-5 space-y-1 text-sm font-semibold text-blue-900">
                  {INCLUDES.map((key) => (
                    <li key={key}>
                      <button
                        onClick={() => setActiveSection(key)}
                        className="hover:text-red-600 hover:underline"
                      >
                        {key}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </main>

          {/* RIGHT: Sidebar widgets */}
          <aside className="lg:col-span-4 space-y-4">
            <SidebarBox title="Search">
              <div className="flex items-center gap-2 border border-gray-300 rounded-sm px-2 py-1.5">
                <Search className="w-4 h-4 text-gray-500" />
                <input
                  placeholder="Search site..."
                  className="w-full outline-none text-sm"
                />
              </div>
            </SidebarBox>

            <SidebarBox title="SOBALIS Connect">
              <div className="space-y-2">
                <button className="w-full bg-white border border-gray-300 text-blue-900 font-bold py-2 rounded-sm hover:bg-gray-50">
                  Member Portal
                </button>
                <button className="w-full bg-white border border-gray-300 text-blue-900 font-bold py-2 rounded-sm hover:bg-gray-50">
                  Update My Profile
                </button>
                <button className="w-full bg-white border border-gray-300 text-blue-900 font-bold py-2 rounded-sm hover:bg-gray-50">
                  Directory Search
                </button>
                <button className="w-full bg-white border border-gray-300 text-blue-900 font-bold py-2 rounded-sm hover:bg-gray-50">
                  Forums
                </button>
              </div>
            </SidebarBox>

            <SidebarBox title="Give Online Now">
              <div className="bg-white border border-gray-200 rounded-sm overflow-hidden">
                <Image
                  src="/mnt/data/58f966b2-d0da-456b-b17e-d5115ea1bdee.png"
                  alt="Give Online Now"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </SidebarBox>
          </aside>
        </div>
      </div>
    </div>
  );
}
