const items = [
  {
    title: "Vehicle count and types",
    body: "Tell us how many vehicles you manage and whether they are sedans, SUVs, trucks, or vans so we can plan the right crew and products.",
  },
  {
    title: "Work needed",
    body: "Describe the scope, from routine exterior washes to interior detailing, paint correction, or ceramic coating across the fleet.",
  },
  {
    title: "Vehicle availability",
    body: "Share when vehicles are on-site or idle so we can schedule service around your routes without disrupting operations.",
  },
  {
    title: "Parking and site access",
    body: "Note where vehicles are parked and any gate, badge, or lot access details so our mobile team can work on-site smoothly.",
  },
];

export default function FleetNumberedChecklist() {
  return (
    <section
      id="fleet-planning"
      aria-labelledby="fleet-planning-heading"
      className="wlr-bg-editorial-rules bg-[#171513] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-white/15 bg-black/40 p-6 md:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-neutral-200">Fleet Planning</p>
            <h2
              id="fleet-planning-heading"
              className="mt-2 text-balance text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-tight text-white"
            >
              Plan Your Fleet Detailing Visit
            </h2>
            <p className="mt-3 text-base font-normal text-white/85">
              Share these details so we can confirm the work and whether we can
              perform it on-site.
            </p>
          </div>

          <ol className="mt-10 grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {items.map((item, index) => (
              <li key={item.title} className="min-w-0">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-white/20 text-sm font-bold tabular-nums text-white"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-balance text-lg font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-base font-normal text-white/85">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
