import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Button } from "@/components/ui/button";

export default function BlogDetailingReadingIndex() {
  return (
    <section
      id="reading-index"
      aria-labelledby="reading-index-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-6xl px-0 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            Reading Index
          </p>
          <h2
            id="reading-index-heading"
            className="mt-3 text-center text-3xl font-bold text-white md:text-4xl"
          >
            Explore Mobile Auto Detailing Blog
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Start with three common questions about cleaning, correcting and
            protecting your vehicle.
          </p>
          <div className="mt-6 flex justify-center">
            <Button
              asChild
              variant="default"
              className="h-10 rounded-[var(--radius-md)] px-5 font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              <Link href="/services">
                Explore Detailing Services
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-12">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
