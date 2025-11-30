import { verifyAuthToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminTopbarShell from "./AdminTopbarShell";
import Sidebar from "./Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;

  if (!token) redirect("/login");

  let user;
  try {
    user = verifyAuthToken(token!); // { email, role, ... }
  } catch {
    redirect("/login");
  }

  return (
    <div className="grid min-h-screen grid-cols-[260px_1fr] bg-neutral-50">
      <Sidebar /> {/* 👈 no props */}
      <main className="flex min-h-screen flex-col overflow-y-auto">
        <AdminTopbarShell
          email={user.email}
          role={user.role}
          avatarUrl={null}
        />
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
