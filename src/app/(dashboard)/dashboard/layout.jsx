import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex">
      {/* Dashboard Navbar */}
      <aside className="w-64 bg-gray-900 text-white p-4">
        Dashboard Menu
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
