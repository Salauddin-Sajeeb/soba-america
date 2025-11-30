"use client";

import { useRouter } from "next/navigation";
import AdminTopbar from "./AdminTopbar";

export default function AdminTopbarShell({
  email,
  role,
  avatarUrl,
}: {
  email: string;
  role: string;
  avatarUrl?: string | null;
}) {
  const router = useRouter();

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("Logout failed", e);
    } finally {
      router.push("/login");
    }
  }

  return (
    <AdminTopbar
      email={email}
      role={role}
      avatarUrl={avatarUrl ?? undefined}
      onLogout={handleLogout}
    />
  );
}
