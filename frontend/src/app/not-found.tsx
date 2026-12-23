import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-16 text-center">
      <Logo kind="stacked" width={160} eager />
      <h1 className="mt-8 text-2xl font-semibold tracking-tight text-[#101820] sm:text-3xl">
        This page does not exist
      </h1>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FA4616] px-6 py-3 text-sm font-semibold text-[#101820] transition-opacity hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
