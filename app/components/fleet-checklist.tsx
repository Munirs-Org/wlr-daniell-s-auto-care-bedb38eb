import { Check } from "lucide-react";

const checklistItems = [
  "List the number and types of vehicles.",
  "Specify the work each vehicle needs.",
  "Share when the vehicles will be available.",
  "Describe parking and on-site access.",
];

export default function FleetChecklist() {
  return (
    <section
      id="fleet-preparation"
      aria-labelledby="fleet-preparation-heading"
      className="w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
          {/* Introduction: first in DOM, right column on desktop */}
          <div className="lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-200">
              Fleet Preparation
            </p>
            <h2
              id="fleet-preparation-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Plan Your Fleet Detail
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#d6d3cb]">
              Share these details so we can confirm the work and site access
              before scheduling.
            </p>
          </div>

          {/* Checklist: wider left column on desktop */}
          <div className="lg:order-1 lg:col-span-1">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {checklistItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 py-5 text-base font-normal leading-relaxed text-white"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3472d8]"
                  >
                    <Check className="h-4 w-4 text-white" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
