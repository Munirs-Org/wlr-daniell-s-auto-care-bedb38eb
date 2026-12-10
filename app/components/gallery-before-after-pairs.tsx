import type { ReactElement } from "react";

const jobs: {
  id: string;
  title: string;
  description: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
}[] = [
  {
    id: "honda",
    title: "Pet Hair Removal in a Honda",
    description:
      "A daily driver covered in embedded pet hair, restored with a full interior detail.",
    before: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Pet hair in the Honda interior before detailing",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-2.jpg",
      alt: "Honda interior after pet hair cleanup",
    },
  },
  {
    id: "jeep",
    title: "Mold Cleanup in a Jeep",
    description:
      "A Jeep interior treated and detailed after moisture left mold behind.",
    before: {
      src: "/assets/images/about__testimonials__card-image-3.jpg",
      alt: "Jeep interior before mold cleanup",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-4.jpg",
      alt: "Jeep interior after mold cleanup",
    },
  },
];

export default function GalleryBeforeAfterPairs(): ReactElement {
  return (
    <section
      id="before-after-proof"
      aria-labelledby="before-after-proof-heading"
      className="wlr-bg-editorial-rules w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-200">
          Proof of Work
        </p>
        <h2
          id="before-after-proof-heading"
          className="mt-2 text-3xl font-bold text-white md:text-4xl"
        >
          Real Jobs, Before and After
        </h2>
        <p className="mt-3 max-w-[65ch] text-base font-normal leading-relaxed text-white/85">
          Compare two interior detailing jobs, from pet hair in a Honda to mold
          cleanup in a Jeep.
        </p>

        <div className="mt-10 flex flex-col gap-12">
          {jobs.map((job) => (
            <figure key={job.id} className="min-w-0">
              <figcaption className="mb-4">
                <h3 className="text-xl font-semibold text-white md:text-2xl">
                  {job.title}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-white/85">
                  {job.description}
                </p>
              </figcaption>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-4">
                <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-black/40 p-3">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-black">
                    <img
                      src={job.before.src}
                      alt={job.before.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full bg-[#3472d8]"
                    />
                    Before
                  </p>
                </div>
                <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-black/40 p-3">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-black">
                    <img
                      src={job.after.src}
                      alt={job.after.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full bg-[#3472d8]"
                    />
                    After
                  </p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
