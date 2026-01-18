import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="text-lg mb-6">Page Not Found</p>
      <Link
        href="/"
        className="px-6 py-2 bg-black text-white rounded"
      >
        Go Home
      </Link>
    </div>
  );
}
