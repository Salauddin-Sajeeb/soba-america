"use client";

import {
  Bell,
  CreditCard,
  DollarSign,
  Globe,
  HelpCircle,
  LogOut,
  Search,
  Settings,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function AdminTopbar({
  email,
  role,
  avatarUrl,
  onLogout,
}: {
  email?: string | null;
  role?: string | null;
  avatarUrl?: string | null;
  onLogout?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // close when clicking outside
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const userEmail = email || "guest@example.com";
  const userRole = role || "Superadmin";
  const avatar = avatarUrl || "https://i.pravatar.cc/80?img=12";

  return (
    <header className="h-16 border-b bg-white">
      <div className="mx-auto flex h-full items-center gap-4 px-4">
        {/* Search (center) */}
        <div className="hidden md:block grow">
          <div className="relative">
            <input
              className="w-full rounded-xl bg-[#eaf6ff] px-10 py-2 text-sm outline-none placeholder:text-neutral-500"
              placeholder="Search..."
              aria-label="Search"
            />
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          </div>
        </div>

        {/* Actions + User (right) */}
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <IconButton label="Language">
            <Globe className="h-5 w-5" />
          </IconButton>
          <IconButton label="Notifications">
            <Bell className="h-5 w-5" />
          </IconButton>
          <IconButton label="Settings">
            <Settings className="h-5 w-5" />
          </IconButton>

          {/* User dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen((s) => !s)}
              className="flex items-center gap-2 rounded-xl p-1 pr-2 hover:bg-neutral-100"
              aria-haspopup="menu"
              aria-expanded={open}
            >
              <img
                src={avatar}
                alt="User"
                className="h-8 w-8 rounded-full object-cover"
              />
              <div className="hidden sm:block leading-tight text-left">
                <div className="text-sm">{userEmail}</div>
                <div className="text-xs text-neutral-500 -mt-0.5">
                  {userRole}
                </div>
              </div>
            </button>

            {open && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border bg-white shadow-lg"
              >
                <MenuItem
                  icon={<User className="h-4 w-4" />}
                  label="My Profile"
                />
                <MenuItem
                  icon={<Settings className="h-4 w-4" />}
                  label="Settings"
                />
                <MenuItem
                  icon={<CreditCard className="h-4 w-4" />}
                  label={
                    <div className="flex w-full items-center justify-between">
                      <span>Billing</span>
                      <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-700">
                        4
                      </span>
                    </div>
                  }
                />
                <MenuItem
                  icon={<DollarSign className="h-4 w-4" />}
                  label="Pricing"
                />
                <MenuItem
                  icon={<HelpCircle className="h-4 w-4" />}
                  label="FAQ"
                />
                <div className="p-3">
                  <button
                    onClick={onLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---- tiny helpers ---- */
function IconButton({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      className="grid h-9 w-9 place-items-center rounded-xl hover:bg-neutral-100"
      title={label}
      aria-label={label}
    >
      {children}
    </button>
  );
}

function MenuItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: React.ReactNode;
}) {
  return (
    <button className="flex w-full items-center gap-3 px-4 py-2.5 text-sm hover:bg-neutral-50">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-100 text-neutral-700">
        {icon}
      </span>
      <span className="grow text-left">{label}</span>
    </button>
  );
}
