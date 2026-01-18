import Link from "next/link";

export default function DashboardNavbar() {
  return (
    <aside className="w-64 bg-white shadow-lg p-4">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>
      <ul className="space-y-3">
        <li>
          <Link href="/dashboard">Overview</Link>
        </li>
        <li>
          <Link href="/my-bookings">My Bookings</Link>
        </li>
      </ul>
    </aside>
  );
}
