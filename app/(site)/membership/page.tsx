"use client";

import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  HeartHandshake,
  IdCard,
  Search,
  Settings,
  Target,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// -------------------- Sample Data (fallback) --------------------
const SAMPLE_MEMBER = {
  name: "Bristel Masonjo Lyonga",
  memberId: "SOBA-1427",
  chapter: "Dallas Chapter",
  role: "Member",
  joinYear: 2019,
  avatarUrl: "https://iili.io/fCLcZp1.jpg",
  email: "alfread749@gmail.com",
  completion: 82,
  classYear: "1996",
  validThru: "May 31st 2026",
  tier: "standard",
};

const SAMPLE_DUES = {
  status: "Paid" as "Paid" | "Due",
  year: 2025,
  lastPaidOn: "2025-03-10",
  nextDueOn: "2026-01-15",
  plan: "Annual",
  amount: 120,
};

const SAMPLE_UPCOMING_EVENTS = [
  {
    id: "e1",
    title: "National Convention 2025",
    date: "Aug 29–31, 2025",
    location: "Houston, TX",
    type: "National Convention",
    rsvp: true,
  },
  {
    id: "e2",
    title: "Batch 2003 Reunion",
    date: "Jun 12, 2025",
    location: "Charlotte, NC",
    type: "Reunion",
    rsvp: false,
  },
];

const SAMPLE_DONATIONS = [
  {
    id: "d1",
    campaign: "Sasse Scholarship Fund",
    amount: 150,
    date: "2025-02-14",
  },
  {
    id: "d2",
    campaign: "Dormitory Renovations",
    amount: 100,
    date: "2024-11-03",
  },
  {
    id: "d3",
    campaign: "Science Lab Upgrade",
    amount: 200,
    date: "2024-07-19",
  },
];

const SAMPLE_GIVING_TREND = [
  { month: "Jul", value: 200 },
  { month: "Aug", value: 0 },
  { month: "Sep", value: 0 },
  { month: "Oct", value: 0 },
  { month: "Nov", value: 100 },
  { month: "Dec", value: 0 },
  { month: "Jan", value: 0 },
  { month: "Feb", value: 150 },
  { month: "Mar", value: 0 },
];

const SAMPLE_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Venue update for National Convention 2025",
    time: "2 days ago",
    kind: "Update",
    read: false,
  },
  {
    id: "n2",
    title: "Your dues payment was received",
    time: "Mar 10, 2025",
    kind: "Billing",
    read: true,
  },
  {
    id: "n3",
    title: "Call for committee nominations",
    time: "1 week ago",
    kind: "Notice",
    read: false,
  },
];

const SAMPLE_ACTIVITY = [
  {
    id: "a1",
    icon: Calendar,
    title: "RSVP’d to National Convention 2025",
    meta: "National Convention",
    date: "2025-04-02",
  },
  {
    id: "a2",
    icon: HeartHandshake,
    title: "Donated $150 to Sasse Scholarship Fund",
    meta: "Giving Back",
    date: "2025-02-14",
  },
  {
    id: "a3",
    icon: FileText,
    title: "Downloaded AGM Minutes (2023)",
    meta: "Convention Minutes",
    date: "2025-01-09",
  },
];

// Derived stats
const totalDonations = SAMPLE_DONATIONS.reduce((s, d) => s + d.amount, 0);
const eventsAttended = 7;
const minutesDownloaded = 5;
const upcomingRsvps = SAMPLE_UPCOMING_EVENTS.filter((e) => e.rsvp).length;

// -------------------- UI Helpers --------------------
const tones: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  green: "bg-emerald-50 text-emerald-700 border-emerald-100",
  red: "bg-red-50 text-red-700 border-red-100",
  gray: "bg-gray-50 text-gray-700 border-gray-100",
};

const Pill: React.FC<{
  children: React.ReactNode;
  tone?: keyof typeof tones;
}> = ({ children, tone = "gray" }) => (
  <span
    className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-bold rounded-full border ${tones[tone]}`}
  >
    {children}
  </span>
);

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <div
    className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}
  >
    {children}
  </div>
);

const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}> = ({ title, subtitle, right }) => (
  <div className="flex items-center justify-between gap-4 px-5 pt-5">
    <div>
      <h3 className="text-lg font-black text-gray-900">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
    </div>
    {right}
  </div>
);

const StatCard = ({ label, value, icon: Icon, delta }: any) => (
  <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
    <div className="flex items-center justify-between">
      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide">
        {label}
      </div>
      <Icon className="w-4 h-4 text-gray-400" />
    </div>
    <div className="text-2xl font-black text-gray-900 mt-1">{value}</div>
    {delta && (
      <div className="mt-1 text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
        <TrendingUp className="w-3.5 h-3.5" /> {delta}
      </div>
    )}
  </div>
);

// -------------------- MEMBERSHIP CARD --------------------
// -------------------- FINAL CARD COMPONENT --------------------
const MembershipCard = ({ member }: { member: any }) => {
  const tierRaw = (member?.tier || "standard").toLowerCase();

  // ✅ Swapped mapping exactly as you said
  // standard  -> President’s Club (BG 1)
  // premium   -> Standard Member (BG 2)
  const tierConfig: Record<string, { bg: string; label: string }> = {
    standard: {
      bg: "https://i.ibb.co.com/CqjmMGZ/1.png", // BG 1
      label: "PRESIDENT’S CLUB",
    },
    premium: {
      bg: "https://i.ibb.co.com/ynbkxJBv/2.png", // BG 2
      label: "STANDARD MEMBER",
    },
  };

  const { bg, label } = tierConfig[tierRaw] || tierConfig["premium"]; // fallback → standard member

  const regNumber = (member?.memberId || "").replace("SOBA-", "").trim();

  const qrData = encodeURIComponent(
    `ID:${member?.memberId};Name:${member?.name};Valid:${member?.validThru}`
  );
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}&margin=0&bgcolor=FFFFFF`;

  return (
    <div className="relative w-[320px] h-[580px] rounded-xl overflow-hidden shadow-2xl flex flex-col items-center font-sans bg-blue-900">
      {/* Background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={bg}
        alt="Card Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Tier text */}
      <div className="absolute top-8 left-3 z-10 text-left">
        <div className="font-black text-white leading-tight tracking-tight drop-shadow-md">
          <div className="text-[13px]">{label}</div>
        </div>
      </div>

      {/* Avatar */}
      <div className="absolute top-[90px] left-1/2 -translate-x-1/2 z-10">
        <div className="w-[175px] h-[175px] rounded-full overflow-hidden bg-gray-300 shadow-inner">
          {member?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={member.avatarUrl}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="w-16 h-16 text-gray-500" />
            </div>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="absolute top-[270px] w-full text-center px-4 z-20 text-white">
        <h1 className="text-[20px] font-black mb-3 tracking-wide leading-tight drop-shadow-md uppercase">
          {member?.name || "—"}
        </h1>

        <div className="flex justify-center">
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[14px] leading-snug text-left">
            <span className="font-bold text-blue-200 text-right">Chapter:</span>
            <span className="font-bold text-white">
              {(member?.chapter || "").replace(" Chapter", "") || "—"}
            </span>

            <span className="font-bold text-blue-200 text-right">Class:</span>
            <span className="font-bold text-white">
              {member?.classYear || "—"}
            </span>

            <span className="font-bold text-blue-200 text-right">Reg #:</span>
            <span className="font-bold text-white">{regNumber || "—"}</span>

            <span className="font-bold text-blue-200 text-right">
              Valid thru:
            </span>
            <span className="font-bold text-white whitespace-nowrap">
              {member?.validThru || "—"}
            </span>
          </div>
        </div>
      </div>

      {/* QR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <div className="bg-white p-2 shadow-xl rounded-md relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qrUrl} alt="Membership QR" className="w-24 h-24 block" />
        </div>
      </div>
    </div>
  );
};

// -------------------- MAIN PAGE --------------------
export default function MemberDashboardStylish() {
  const [member, setMember] = useState<any>(SAMPLE_MEMBER);

  const [notifQuery, setNotifQuery] = useState("");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [isCardOpen, setIsCardOpen] = useState(false);

  // ✅ get real user
  useEffect(() => {
    const loadMe = async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data?.user) {
          // Merge to keep fields card needs if not in token
          setMember((prev: any) => ({
            ...prev,
            ...data.user,
          }));
        }
      } catch (e) {
        console.log("me fetch failed", e);
      }
    };
    loadMe();
  }, []);

  const filteredNotifications = useMemo(() => {
    const base = showUnreadOnly
      ? SAMPLE_NOTIFICATIONS.filter((n) => !n.read)
      : SAMPLE_NOTIFICATIONS;
    if (!notifQuery.trim()) return base;
    return base.filter((n) =>
      n.title.toLowerCase().includes(notifQuery.toLowerCase())
    );
  }, [notifQuery, showUnreadOnly]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900 mt-20 relative">
      {/* Soft background */}
      <div className="fixed top-0 left-0 w-full h-80 bg-gradient-to-b from-white to-transparent -z-10" />
      <div className="fixed top-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full bg-red-50 blur-3xl opacity-60 -z-10" />
      <div className="fixed bottom-[-10%] left-[-8%] w-[520px] h-[520px] rounded-full bg-blue-50 blur-3xl opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white border border-gray-200 text-xs font-black uppercase tracking-wider text-gray-500 shadow-sm">
              Member Dashboard
            </span>
            <h1 className="mt-3 text-3xl md:text-4xl font-black tracking-tight">
              Welcome back,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                {(member?.name || "Member").split(" ")[0]}
              </span>
            </h1>
            <p className="text-gray-500 mt-1">
              Your activity, events, dues, and giving at a glance.
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsCardOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm"
            >
              <IdCard className="w-4 h-4" /> View ID Card
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-bold hover:bg-gray-50">
              <Settings className="w-4 h-4" /> Settings
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-bold hover:bg-gray-50">
              <CreditCard className="w-4 h-4" /> Pay Dues
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-900 text-white text-sm font-bold hover:bg-blue-800 shadow">
              Public Profile <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Primary */}
          <div className="lg:col-span-8 space-y-6">
            {/* Profile Summary + Completion */}
            <Card>
              <div className="p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 grid place-items-center font-black text-gray-500 overflow-hidden">
                    {member?.avatarUrl ? (
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        className="w-full h-full rounded-2xl object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8" />
                    )}
                  </div>
                  <div>
                    <div className="text-xl font-black text-gray-900">
                      {member?.name}
                    </div>
                    <div className="text-sm text-gray-600 font-semibold">
                      {member?.chapter} • {member?.role}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      Member ID: {member?.memberId} • Joined {member?.joinYear}
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs font-bold text-gray-500 uppercase">
                      Profile Completion
                    </div>
                    <div className="text-xs font-black text-gray-700">
                      {member?.completion ?? 0}%
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-red-600 to-orange-500"
                      style={{ width: `${member?.completion ?? 0}%` }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Pill tone="blue">
                      <Target className="w-3 h-3" /> Chapter: {member?.chapter}
                    </Pill>
                    <Pill>
                      <FileText className="w-3 h-3" /> Minutes DL:{" "}
                      {minutesDownloaded}
                    </Pill>
                    <Pill>
                      <HeartHandshake className="w-3 h-3" /> Donated: $
                      {totalDonations}
                    </Pill>
                  </div>
                </div>
              </div>
            </Card>

            {/* Key Stats + Giving Trend */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <Card className="md:col-span-7">
                <SectionHeader
                  title="Your Impact & Participation"
                  subtitle="Key numbers for this year"
                />
                <div className="p-5 pt-3 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                  <StatCard
                    label="Events Attended"
                    value={eventsAttended}
                    icon={Calendar}
                    delta="+2 vs last year"
                  />
                  <StatCard
                    label="Upcoming RSVPs"
                    value={upcomingRsvps}
                    icon={CheckCircle2}
                  />
                  <StatCard
                    label="Total Donations"
                    value={`$${totalDonations}`}
                    icon={HeartHandshake}
                    delta="Top 25%"
                  />
                  <StatCard
                    label="Minutes Downloaded"
                    value={minutesDownloaded}
                    icon={FileText}
                  />
                </div>
              </Card>

              <Card className="md:col-span-5">
                <SectionHeader title="Giving Trend" subtitle="Last 9 months" />
                <div className="p-5 pt-2 h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={SAMPLE_GIVING_TREND}>
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        fontSize={12}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        fontSize={12}
                        width={28}
                      />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="value"
                        strokeWidth={2.5}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="px-5 pb-5 text-xs text-gray-500">
                  You’ve contributed{" "}
                  <b className="text-gray-700">${totalDonations}</b> this cycle.
                </div>
              </Card>
            </div>

            {/* Dues / Membership status */}
            <Card>
              <SectionHeader
                title="Membership & Dues"
                subtitle="Stay in good standing to vote and access members-only resources"
                right={
                  <button className="text-sm font-black text-blue-900 hover:text-blue-700">
                    Manage Dues
                  </button>
                }
              />
              <div className="p-5 pt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">
                    Status
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    {SAMPLE_DUES.status === "Paid" ? (
                      <Pill tone="green">
                        <CheckCircle2 className="w-3 h-3" /> Paid
                      </Pill>
                    ) : (
                      <Pill tone="red">
                        <Clock className="w-3 h-3" /> Due
                      </Pill>
                    )}
                    <span className="text-sm font-semibold text-gray-700">
                      for {SAMPLE_DUES.year}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Plan: {SAMPLE_DUES.plan}
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">
                    Last Payment
                  </div>
                  <div className="mt-1 text-sm font-black text-gray-900">
                    {SAMPLE_DUES.lastPaidOn}
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Amount: ${SAMPLE_DUES.amount}
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">
                    Next Due
                  </div>
                  <div className="mt-1 text-sm font-black text-gray-900">
                    {SAMPLE_DUES.nextDueOn}
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    We’ll remind you 30 days before.
                  </div>
                </div>
              </div>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <SectionHeader
                title="Upcoming Events"
                subtitle="Your invitations and RSVPs"
              />
              <div className="p-5 pt-3 space-y-3">
                {SAMPLE_UPCOMING_EVENTS.map((e) => (
                  <div
                    key={e.id}
                    className="p-4 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-black text-gray-900">
                          {e.title}
                        </div>
                        <div className="text-sm text-gray-600 mt-0.5">
                          {e.date} • {e.location}
                        </div>
                        <div className="mt-2">
                          <Pill tone="blue">{e.type}</Pill>
                        </div>
                      </div>
                      {e.rsvp ? (
                        <Pill tone="green">RSVP’d</Pill>
                      ) : (
                        <button className="text-xs font-black px-3 py-1.5 rounded-lg bg-blue-900 text-white hover:bg-blue-800">
                          RSVP Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Giving History */}
            <Card>
              <SectionHeader
                title="Giving History"
                subtitle="Recent donations"
                right={
                  <button className="text-sm font-black text-blue-900 hover:text-blue-700">
                    Donate
                  </button>
                }
              />
              <div className="p-5 pt-3 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wide text-gray-500">
                      <th className="py-2 pr-4">Campaign</th>
                      <th className="py-2 pr-4">Amount</th>
                      <th className="py-2">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAMPLE_DONATIONS.map((d) => (
                      <tr key={d.id} className="border-t border-gray-100">
                        <td className="py-3 pr-4 font-semibold text-gray-900">
                          {d.campaign}
                        </td>
                        <td className="py-3 pr-4 font-black text-gray-900">
                          ${d.amount}
                        </td>
                        <td className="py-3 text-gray-600">{d.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Right / Secondary */}
          <div className="lg:col-span-4 space-y-6">
            {/* Notifications */}
            <Card>
              <SectionHeader
                title="Notifications"
                subtitle="Updates from SOBA America"
                right={
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showUnreadOnly}
                      onChange={(e) => setShowUnreadOnly(e.target.checked)}
                    />
                    Unread only
                  </label>
                }
              />
              <div className="px-5 pt-3 pb-5">
                <div className="relative mb-3">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={notifQuery}
                    onChange={(e) => setNotifQuery(e.target.value)}
                    placeholder="Search notifications"
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-100"
                  />
                </div>

                <div className="space-y-2">
                  {filteredNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-xl border ${
                        n.read
                          ? "border-gray-100 bg-white"
                          : "border-red-100 bg-red-50/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-gray-900">
                            {n.title}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {n.time}
                          </div>
                        </div>
                        <Pill
                          tone={
                            n.kind === "Billing"
                              ? "blue"
                              : n.kind === "Update"
                              ? "green"
                              : "red"
                          }
                        >
                          {n.kind}
                        </Pill>
                      </div>
                    </div>
                  ))}

                  {filteredNotifications.length === 0 && (
                    <div className="text-sm text-gray-500">
                      No notifications match your search.
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Activity Feed + Suggestions (unchanged) */}
            <Card>
              <SectionHeader title="Your Activity" subtitle="Latest actions" />
              <div className="p-5 pt-3 space-y-3">
                {SAMPLE_ACTIVITY.map((a) => {
                  const Icon = a.icon;
                  return (
                    <div
                      key={a.id}
                      className="flex items-start gap-3 p-3 rounded-xl border border-gray-100 bg-white"
                    >
                      <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
                        <Icon className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-gray-900">
                          {a.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {a.meta} • {a.date}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card>
              <SectionHeader
                title="Suggestions"
                subtitle="Boost your engagement"
              />
              <div className="p-5 pt-3 space-y-2 text-sm text-gray-700">
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                  Complete your profile to 100% to unlock chapter roles.
                </div>
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                  RSVP early for the National Convention to access hotel blocks.
                </div>
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                  Consider monthly giving to support scholarships consistently.
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isCardOpen && (
        <div
          className="
            fixed inset-0 z-[10000]
            flex items-start justify-center
            pt-24 pb-10 px-4
            bg-black/80 backdrop-blur-sm
            overflow-y-auto
          "
          onClick={() => setIsCardOpen(false)}
        >
          <div
            className="relative flex flex-col items-center animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsCardOpen(false)}
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <MembershipCard member={member} />

            <div className="mt-6 flex justify-center gap-3">
              <button className="px-6 py-2.5 rounded-full bg-white text-gray-900 text-sm font-bold shadow-lg hover:bg-gray-50 transition-colors">
                Download Image
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
