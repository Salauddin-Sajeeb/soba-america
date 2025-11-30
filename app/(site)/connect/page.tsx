import Link from "next/link";

export default function ConnectPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-red-100 selection:text-red-900">
      {/* --- TOP NAV BAR (Matches screenshot) --- */}
      <div className="bg-[#991b1b] text-white text-xs py-2 px-4 flex justify-end gap-4 font-medium">
        <Link href="#" className="hover:underline opacity-90">
          Member Login
        </Link>
        <Link
          href="#"
          className="bg-white/20 px-3 py-0.5 rounded text-white hover:bg-white/30 transition"
        >
          Register
        </Link>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur-md z-50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Left: Logo Area */}
          <div className="flex items-center gap-3">
            {/* Placeholder for the Crest Logo */}
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-[#991b1b]">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L1 21h22L12 2zm0 3.516L20.297 19H3.703L12 5.516z" />
              </svg>
            </div>
            <div className="leading-tight">
              <h1 className="text-[#991b1b] font-bold text-lg tracking-tight uppercase">
                SOBA America
              </h1>
              <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">
                SASSE Alumni Association
              </p>
            </div>
          </div>

          {/* Right: Nav Actions */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {[
              "About Us",
              "Alumni Services",
              "Giving Back",
              "Events",
              "Chapters",
            ].map((item) => (
              <Link
                key={item}
                href="#"
                className="hover:text-[#991b1b] transition-colors"
              >
                {item}
              </Link>
            ))}
            <Link
              href="#"
              className="bg-[#b91c1c] text-white px-5 py-2.5 rounded shadow-sm hover:bg-[#991b1b] transition-all font-bold flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              Give Now
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION (Serif + Dot Pattern) --- */}
      <div className="relative overflow-hidden bg-white border-b border-slate-100">
        {/* Background Dot Pattern */}
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        ></div>

        {/* Soft Red Gradient Blur on Right */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-50 rounded-full blur-[100px] opacity-60 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl">
            <span className="text-[#b91c1c] font-bold text-xs tracking-[0.2em] uppercase mb-4 block">
              Connect & Engage
            </span>

            {/* Serif Heading matching screenshot style */}
            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 leading-tight mb-6">
              Strengthening Bonds, <br />
              <span className="text-slate-900">Building Our</span>{" "}
              <span className="text-[#b91c1c] italic">Community.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-500 max-w-2xl font-light leading-relaxed mb-8">
              SOBA America provides the tools, mentorship, and network you need
              to thrive. Reconnect with your brothers and access exclusive
              alumni privileges.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#b91c1c] text-white px-8 py-3 rounded text-sm font-bold shadow-lg shadow-red-900/10 hover:bg-[#991b1b] hover:shadow-xl transition-all">
                Member Portal Login
              </button>
              <button className="bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded text-sm font-bold hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                Find a Member
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- CONTENT LAYOUT --- */}
      <div className="bg-[#f8fafc] py-16 border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-10">
            {/* LEFT: Benefits Grid (8 cols) */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-serif font-bold text-slate-900">
                  Member Privileges
                </h2>
                <div className="h-px bg-slate-200 flex-grow ml-6"></div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <BenefitCard
                  title="Your Brother’s Keeper"
                  desc="Community support and welfare initiatives."
                  icon={<HeartIcon />}
                />
                <BenefitCard
                  title="Networking & Mentorship"
                  desc="Connect with industry leaders across the globe."
                  icon={<UsersIcon />}
                />
                <BenefitCard
                  title="Membership Discounts"
                  desc="Exclusive deals for active SOBA members."
                  icon={<TagIcon />}
                />
                <BenefitCard
                  title="Life Insurance"
                  desc="Protecting our families and future."
                  icon={<ShieldIcon />}
                />
                <BenefitCard
                  title="Big Brother Initiative"
                  desc="Guiding the next generation of leaders."
                  icon={<HandIcon />}
                />
                <BenefitCard
                  title="Matriculation Search"
                  desc="Find classmates by year and number."
                  icon={<SearchIcon />}
                />
              </div>
            </div>

            {/* RIGHT: Sidebar (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              {/* Sidebar Widget: "SOBALIS Connect" style */}
              <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-[#b91c1c] px-6 py-4">
                  <h3 className="text-white font-serif font-bold text-lg">
                    Quick Actions
                  </h3>
                  <p className="text-red-100 text-xs uppercase tracking-wider opacity-80">
                    Manage Profile
                  </p>
                </div>
                <div className="divide-y divide-slate-100">
                  <SidebarItem label="Update My Profile" />
                  <SidebarItem label="My Public Profile" />
                  <SidebarItem label="Directory Search" />
                  <SidebarItem label="Access Forums" />
                </div>
              </div>

              {/* Advertisement / CTA Box */}
              <div className="bg-slate-900 rounded p-8 text-center text-white relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-[#b91c1c] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <h3 className="font-serif text-2xl mb-2">Giving Back</h3>
                <p className="text-slate-300 text-sm mb-6">
                  Your contribution powers scholarships and campus improvements.
                </p>
                <span className="inline-block border border-white/30 px-6 py-2 rounded text-sm font-semibold hover:bg-white hover:text-slate-900 transition-all">
                  Donate Today
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- COMPONENTS ---

function BenefitCard({ title, desc, icon }) {
  return (
    <div className="bg-white p-6 rounded border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group">
      <div className="w-12 h-12 bg-red-50 text-[#b91c1c] rounded flex items-center justify-center mb-4 group-hover:bg-[#b91c1c] group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-[#b91c1c] transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function SidebarItem({ label }) {
  return (
    <Link
      href="#"
      className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors group"
    >
      <span className="text-slate-600 font-medium text-sm group-hover:text-[#b91c1c]">
        {label}
      </span>
      <svg
        className="w-4 h-4 text-slate-300 group-hover:text-[#b91c1c] transition-colors"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </Link>
  );
}

// --- ICONS (Clean SVG Paths) ---
const HeartIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
    />
  </svg>
);
const UsersIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);
const TagIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
    />
  </svg>
);
const ShieldIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);
const HandIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"
    />
  </svg>
);
const SearchIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);
