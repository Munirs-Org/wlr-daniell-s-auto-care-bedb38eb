import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutFleetFeature() {
  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="border-t border-white/10 pt-[clamp(32px,3vw,56px)]">
          <div className="grid grid-cols-1 gap-[var(--section-gap)] md:grid-cols-12 md:items-start [&>*]:min-w-0">
            <div className="md:col-span-7">
              <p className="text-sm font-medium text-[var(--primary)]">
                Fleet Services
              </p>
              <h2
                id="fleet-heading"
                className="mt-3 text-3xl font-bold text-white md:text-4xl"
              >
                Fleet Detailing in Northern New Jersey
              </h2>
              <p className="mt-4 max-w-[65ch] text-base font-normal text-[var(--muted-foreground)]">
                Tell us how many vehicles need detailing, where they&apos;re
                based, and what work you need. We bring the full mobile setup
                to your lot, so cars, trucks, and vans stay on schedule while
                they get detailed.
              </p>
            </div>
            <div className="md:col-span-5 md:pl-8">
              <Link
                href="/fleet"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] px-5 h-10 font-medium whitespace-nowrap shrink-0 border border-white/10 bg-transparent text-white transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                Explore Fleet Detailing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
