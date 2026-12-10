import { Button } from "@/components/ui/button";

const highlights = [
  "List the vehicle types and count.",
  "Note where vehicles park and when they are available.",
];

export default function BlogFleetFeature() {
  return (
    <section
      id="fleet-guide"
      aria-labelledby="fleet-guide-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
            <img
              src="/assets/images/contact__features-2__card-image.jpg"
              alt="Work vehicles parked on site for mobile fleet detailing"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--muted-foreground)]">
              Fleet Planning
            </p>
            <h2
              id="fleet-guide-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Plan Your Fleet Detailing
            </h2>
            <p className="mt-4 min-w-0 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Coordinate mobile detailing for work vehicles in Northern New
              Jersey. Share when vehicles are on site so the team can review
              scheduling options.
            </p>
            <ul className="mt-6 space-y-3">
              {highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base leading-relaxed text-white"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                variant="outline"
                className="h-10 whitespace-nowrap rounded-[var(--radius-md)] px-5 font-medium"
                asChild
              >
                <a href="/fleet">Explore Fleet Detailing</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
