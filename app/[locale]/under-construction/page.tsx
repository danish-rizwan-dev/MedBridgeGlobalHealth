import type { Metadata } from "next";
import { Link } from "@/i18n/routing";

export const metadata: Metadata = {
  title: "Page Under Construction | MedBridge Global Health",
  description: "This page is currently under construction. Please visit our homepage for information about affordable medical treatment in India.",
  robots: { index: false, follow: false },
};

export default function UnderConstructionPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
      <div className="max-w-[520px]">
        <div
          className="w-20 h-20 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center mx-auto mb-8"
          aria-hidden="true"
        >
          <span className="text-4xl">🚧</span>
        </div>
        <h1 className="text-[#0F172A] font-bold text-3xl lg:text-4xl font-montserrat mb-4 leading-tight">
          Coming Soon
        </h1>
        <p className="text-[#334155] text-lg font-medium mb-8 leading-relaxed">
          We&apos;re working hard to bring you this page. In the meantime, explore our
          specialities or contact us for any medical queries.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 bg-[var(--color-brand-accent)] text-white font-bold rounded-full hover:bg-teal-700 transition-all"
          >
            Back to Home
          </Link>
          <Link
            href="/speciality"
            className="px-8 py-3 border-2 border-[var(--color-brand-accent)] text-[var(--color-brand-accent)] font-bold rounded-full hover:bg-[var(--color-brand-accent)] hover:text-white transition-all"
          >
            View Specialities
          </Link>
        </div>
      </div>
    </main>
  );
}
