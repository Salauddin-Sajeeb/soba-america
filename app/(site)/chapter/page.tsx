"use client";

import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  Globe,
  Landmark,
  Leaf,
  List,
  Mail,
  MapPin,
  Mountain,
  Snowflake,
  Sun,
  User,
  Users,
  Wheat,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

// --- EXPANDED DATA STRUCTURE (All Chapters) ---
const CHAPTER_DATA: Record<string, any> = {
  Arizona: {
    title: "Arizona Chapter",
    subtitle: "Grand Canyon Guardians",
    established: "2012",
    president: "Dr. Sarah Bennett",
    email: "arizona@sobaamerica.org",
    icon: MapPin,
    theme: "from-orange-100 to-amber-100 text-orange-800",
    accent: "bg-orange-600",
    content:
      "The Arizona Chapter is focused on community outreach across the Phoenix and Tucson metropolitan areas. They host annual fundraising drives to support local education and scholarship programs.",
    projects: [
      "Phoenix Alumni Scholarship Drive",
      "Desert Cleanup Initiative",
      "New Member Orientation Webinars",
    ],
  },
  California: {
    title: "California Chapter",
    subtitle: "West Coast Innovation",
    established: "2013",
    president: "James Ngu",
    email: "california@sobaamerica.org",
    icon: Sun,
    theme: "from-yellow-100 to-orange-100 text-yellow-800",
    accent: "bg-yellow-600",
    content:
      "Spanning from the Bay Area to Los Angeles, the California chapter leverages the region's tech and entertainment industries to foster unique networking opportunities for alumni.",
    projects: [
      "Silicon Valley Tech Mixer",
      "LA Arts & Culture Gala",
      "West Coast Mentorship Program",
    ],
  },
  Carolinas: {
    title: "Carolinas Chapter",
    subtitle: "Southern Heritage",
    established: "2015",
    president: "Beatrice Enow",
    email: "carolinas@sobaamerica.org",
    icon: Leaf,
    theme: "from-green-100 to-emerald-100 text-green-800",
    accent: "bg-green-600",
    content:
      "Covering both North and South Carolina, this chapter is known for its strong family-oriented gatherings and support for the Research Triangle Park professional community.",
    projects: [
      "Annual Family BBQ",
      "RTP Professional Networking",
      "Scholarship Fundraiser",
    ],
  },
  Dallas: {
    title: "Dallas Chapter",
    subtitle: "Lone Star Leadership",
    established: "2010",
    president: "Michael O'Connor",
    email: "dallas@sobaamerica.org",
    icon: Users,
    theme: "from-blue-100 to-indigo-100 text-blue-800",
    accent: "bg-blue-600",
    content:
      "Known for their robust professional networking events, the Dallas Chapter is key to connecting members in the high-tech and finance sectors. They mentor recent graduates and organize large-scale holiday galas.",
    projects: [
      "Mentorship Program Kick-off",
      "Annual Charity Gala",
      "Startup Pitch Night",
    ],
  },
  "DC Metro": {
    title: "DC Metro Chapter",
    subtitle: "National Policy Impact",
    established: "2008",
    president: "Amara Okafor",
    email: "dcmetro@sobaamerica.org",
    icon: Landmark,
    theme: "from-emerald-100 to-teal-100 text-emerald-800",
    accent: "bg-emerald-600",
    content:
      "The DC Metro Chapter focuses on engagement with national policy and civic leadership. They frequently host high-profile speakers and workshops on legislative and global affairs.",
    projects: [
      "Capitol Hill Networking Mixer",
      "Public Policy Workshop Series",
      "Annual Leadership Summit",
    ],
  },
  Georgia: {
    title: "Georgia Chapter",
    subtitle: "Peach State Community",
    established: "2011",
    president: "Samuel Eto'o (Rep)",
    email: "georgia@sobaamerica.org",
    icon: MapPin,
    theme: "from-red-100 to-orange-100 text-red-800",
    accent: "bg-red-600",
    content:
      "Based largely in Atlanta, the Georgia chapter is a hub for business owners and entrepreneurs. They are heavily involved in local civil rights history museums and community service.",
    projects: [
      "Atlanta Business Expo",
      "Community Food Drive",
      "Youth Leadership Camp",
    ],
  },
  Houston: {
    title: "Houston Chapter",
    subtitle: "Energy & Excellence",
    established: "2014",
    president: "Dr. Ken Tima",
    email: "houston@sobaamerica.org",
    icon: Building2,
    theme: "from-cyan-100 to-blue-100 text-cyan-800",
    accent: "bg-cyan-600",
    content:
      "With a strong focus on the energy and medical sectors, the Houston chapter provides excellent career advancement resources for members working in the Texas Medical Center and oil industries.",
    projects: [
      "Medical Professionals Roundtable",
      "Energy Sector Summit",
      "Hurricane Relief Fund",
    ],
  },
  "Members at Large": {
    title: "Members at Large",
    subtitle: "Global Connection",
    established: "N/A",
    president: "Global Coordinator",
    email: "mal@sobaamerica.org",
    icon: Globe,
    theme: "from-gray-100 to-slate-200 text-slate-800",
    accent: "bg-slate-600",
    content:
      "The Members at Large group serves individuals residing in areas without a formal chapter. They rely heavily on virtual meetings, specialized online interest groups, and regional meetups.",
    projects: [
      "Virtual Networking Hours",
      "Regional Coordinator Training",
      "Online Skill-Building Seminars",
    ],
  },
  Minnesota: {
    title: "Minnesota Chapter",
    subtitle: "North Star Network",
    established: "2016",
    president: "Eric Fong",
    email: "minnesota@sobaamerica.org",
    icon: Snowflake,
    theme: "from-sky-100 to-blue-200 text-sky-800",
    accent: "bg-sky-600",
    content:
      "The Minnesota chapter connects alumni across the Twin Cities. Despite the cold weather, their warm community spirit shines through annual winter galas and lake-side summer gatherings.",
    projects: [
      "Winter Warm-Up Drive",
      "Twin Cities Health Fair",
      "Summer Lake Social",
    ],
  },
  Montreal: {
    title: "Montreal Chapter",
    subtitle: "Canadian Alliance",
    established: "2018",
    president: "Jean-Pierre Kami",
    email: "montreal@sobaamerica.org",
    icon: Mountain,
    theme: "from-red-50 to-red-100 text-red-900",
    accent: "bg-red-700",
    content:
      "Our primary French-speaking hub, the Montreal chapter brings a unique cultural flair to the organization. They work closely with other Canadian alumni groups to foster international cooperation.",
    projects: [
      "International Cultural Festival",
      "Bilingual Career Workshop",
      "Maple Spring Gala",
    ],
  },
  "New England": {
    title: "New England Chapter",
    subtitle: "Academic Excellence",
    established: "2009",
    president: "Prof. Albert Mba",
    email: "newengland@sobaamerica.org",
    icon: Landmark,
    theme: "from-indigo-100 to-purple-100 text-indigo-800",
    accent: "bg-indigo-600",
    content:
      "Centered around Boston, this chapter boasts a high concentration of academics and researchers. They frequently partner with local universities for educational seminars.",
    projects: [
      "Academic Excellence Awards",
      "Boston Marathon Cheering Squad",
      "Biotech Industry Panel",
    ],
  },
  Oklahoma: {
    title: "Oklahoma Chapter",
    subtitle: "Heartland Hub",
    established: "2017",
    president: "Chief Obi Nze",
    email: "oklahoma@sobaamerica.org",
    icon: Wheat,
    theme: "from-amber-100 to-yellow-100 text-amber-800",
    accent: "bg-amber-600",
    content:
      "The Oklahoma chapter is a tight-knit community focused on supporting members in agriculture, energy, and education. They are known for their hospitality and welcoming events.",
    projects: [
      "Annual Fall Harvest Dinner",
      "Oklahoma City Networking",
      "Student Support Initiative",
    ],
  },
  "Tri-State": {
    title: "Tri-State Chapter",
    subtitle: "NY, NJ, & CT",
    established: "2007",
    president: "Michelle Taku",
    email: "tristate@sobaamerica.org",
    icon: Building2,
    theme: "from-slate-100 to-gray-200 text-slate-900",
    accent: "bg-slate-800",
    content:
      "One of our largest and most active chapters, Tri-State serves the bustling New York, New Jersey, and Connecticut area. They organize high-end networking events in NYC and community support in the suburbs.",
    projects: [
      "Wall Street Finance Mixer",
      "NYC Summer Boat Cruise",
      "Tri-State Community Outreach",
    ],
  },
};

const CHAPTER_KEYS = Object.keys(CHAPTER_DATA);

// --- Sidebar Component ---
const Sidebar = ({
  activeChapter,
  setActiveChapter,
}: {
  activeChapter: string;
  setActiveChapter: (key: string) => void;
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-24 max-h-[80vh] flex flex-col">
      <div className="p-6 bg-gray-50 border-b border-gray-100 flex-shrink-0">
        <h2 className="text-lg font-bold text-gray-900">Select Region</h2>
        <p className="text-xs text-gray-500 mt-1">
          Navigate through our chapters
        </p>
      </div>
      {/* Added scroll for many chapters */}
      <div className="overflow-y-auto flex-1 p-3 space-y-1 custom-scrollbar">
        {CHAPTER_KEYS.map((key) => {
          const isActive = activeChapter === key;
          const chapter = CHAPTER_DATA[key];
          const Icon = chapter.icon;

          return (
            <button
              key={key}
              onClick={() => setActiveChapter(key)}
              className={`
                group flex items-center justify-between w-full p-3 rounded-xl text-left transition-all duration-200 border-l-4
                ${
                  isActive
                    ? `bg-gray-50 border-red-600 shadow-sm`
                    : "border-transparent hover:bg-gray-50 text-gray-600"
                }
              `}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`
                  p-2 rounded-lg transition-colors
                  ${
                    isActive
                      ? "bg-white text-red-600 shadow-sm"
                      : "bg-gray-100 text-gray-400 group-hover:text-gray-600"
                  }
                `}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span
                    className={`block text-sm font-bold ${
                      isActive ? "text-gray-900" : "text-gray-600"
                    }`}
                  >
                    {key}
                  </span>
                  {isActive && (
                    <span className="text-xs text-red-500 font-medium">
                      Active View
                    </span>
                  )}
                </div>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-red-600" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// --- Content Display Component ---
const ContentDisplay = ({ chapterKey }: { chapterKey: string }) => {
  const chapter = CHAPTER_DATA[chapterKey];

  if (!chapter) {
    return null;
  }

  const Icon = chapter.icon;

  return (
    <div
      key={chapterKey} // Key added here to force re-animation on change
      className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
    >
      {/* Hero Header */}
      <div
        className={`bg-gradient-to-r ${chapter.theme} p-8 md:p-10 relative overflow-hidden`}
      >
        {/* Decorative Circle */}
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-white opacity-20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2 opacity-80">
                <Icon className="w-4 h-4" />
                <span className="text-xs font-bold tracking-wider uppercase">
                  Regional Chapter
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2 text-gray-900">
                {chapter.title}
              </h1>
              <p className="text-lg font-medium opacity-75">
                {chapter.subtitle}
              </p>
            </div>

            {/* Quick Stats Card */}
            <div className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white/50 shadow-sm min-w-[200px]">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-1.5 bg-white rounded-full shadow-sm">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">
                    President
                  </p>
                  <p className="text-sm font-bold text-gray-800">
                    {chapter.president}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-1.5 bg-white rounded-full shadow-sm">
                  <Calendar className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">
                    Est.
                  </p>
                  <p className="text-sm font-bold text-gray-800">
                    {chapter.established}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-white rounded-full shadow-sm">
                  <Mail className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">
                    Contact
                  </p>
                  <p className="text-sm font-bold text-gray-800 truncate max-w-[120px]">
                    {chapter.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 md:p-10">
        {/* Main Description */}
        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed mb-12">
          <h3 className="text-gray-900 font-bold text-xl mb-4">
            About the Chapter
          </h3>
          <p>{chapter.content}</p>
        </div>

        {/* Projects Grid */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-1 h-8 rounded-full ${chapter.accent}`}></div>
            <h2 className="text-2xl font-bold text-gray-900">
              Key Initiatives
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chapter.projects.map((project: string, index: number) => (
              <div
                key={index}
                className="group p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300 cursor-default"
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className={`p-2 rounded-lg ${chapter.accent} bg-opacity-10`}
                  >
                    <List
                      className={`w-5 h-5 ${chapter.theme.split(" ")[2]}`}
                    />{" "}
                    {/* Using text color from theme */}
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-400 transition-colors" />
                </div>
                <h3 className="font-bold text-gray-800 group-hover:text-gray-900 mb-1">
                  {project}
                </h3>
                <p className="text-sm text-gray-500">
                  Active ongoing community project.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="bg-gray-50 p-6 border-t border-gray-100 text-center">
        <button className="text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors">
          Need to update this information? Contact Admin
        </button>
      </div>
    </div>
  );
};

// --- Main Component ---
export default function ChapterPage() {
  const initialChapterKey = CHAPTER_KEYS[0];
  const [activeChapter, setActiveChapter] = useState(initialChapterKey);

  const handleChapterChange = useCallback((key: string) => {
    setActiveChapter(key);
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      const element = document.getElementById("main-content-area");
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const chapter = urlParams.get("chapter");
      if (chapter && CHAPTER_KEYS.includes(chapter)) {
        setActiveChapter(chapter);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900 font-sans selection:bg-red-100 pt-20">
      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-white to-transparent -z-10" />
      <div className="fixed top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-red-50 blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto p-4 md:p-10 lg:py-16">
        {/* Page Header */}
        <header className="mb-12 text-center md:text-left">
          <span className="inline-block py-1 px-3 rounded-full bg-white border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 shadow-sm">
            Our Network
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 mb-4">
            Global{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
              Chapter Hub
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl leading-relaxed">
            Explore the diverse initiatives, leadership, and community impact of
            our regional organizations across the globe.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar (Navigation) - Spans 3 cols */}
          <div className="lg:col-span-4 xl:col-span-3 relative z-10">
            <Sidebar
              activeChapter={activeChapter}
              setActiveChapter={handleChapterChange}
            />

            {/* Optional Helper Card */}
            <div className="mt-6 bg-blue-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden hidden lg:block">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 blur-2xl" />
              <h3 className="font-bold text-lg mb-2 relative z-10">
                Join a Chapter
              </h3>
              <p className="text-blue-200 text-sm mb-4 relative z-10">
                Don&apos;t see a chapter near you? Start one today.
              </p>
              <button className="w-full py-2 bg-white text-blue-900 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors relative z-10">
                Get Started
              </button>
            </div>
          </div>

          {/* Content Display - Spans 9 cols */}
          <div id="main-content-area" className="lg:col-span-8 xl:col-span-9">
            <ContentDisplay chapterKey={activeChapter} />
          </div>
        </div>
      </div>
    </div>
  );
}
