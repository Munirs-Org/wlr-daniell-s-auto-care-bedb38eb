import Link from "next/link";

type Job = {
  title: string;
  description: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

const jobs: Job[] = [
  {
    title: "Honda Interior Dog Hair Removal",
    description:
      "A full interior detail that lifted embedded pet hair from the seats and carpet and left the cabin fresh.",
    before: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Dog hair in the Honda interior before detailing",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-2.jpg",
      alt: "Honda interior after dog hair removal",
    },
  },
  {
    title: "Jeep Interior Cleanup",
    description:
      "Deep cleaning of the affected interior areas, restoring the surfaces and finishing with a thorough vacuum and wipe-down.",
    before: {
      src: "/assets/images/about__testimonials__card-image-3.jpg",
      alt: "Affected area of the Jeep interior before cleanup",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-4.jpg",
      alt: "Jeep interior after cleanup",
    },
  },
];

function PairFrame({
  label,
  src,
  alt,
}: {
  label: string;
  src: string;
  alt: string;
}) {
  return (
    <figure className="min-w-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[#171513]">
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/70">
        {label}
      </figcaption>
    </figure>
  );
}

export default function AboutBeforeAfterPairs() {
  return (
    <section
      id="detailing-proof"
      aria-labelledby="detailing-proof-heading"
      className="w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-200">
            Real Jobs
          </p>
          <h2
            id="detailing-proof-heading"
            className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl"
          >
            Before and After Detailing
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-white">
            See the results of two interior detailing jobs.
          </p>
        </div>

        <div className="mt-10 grid min-w-0 grid-cols-1 gap-8 md:grid-cols-2">
          {jobs.map((job) => (
            <article
              key={job.title}
              className="h-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-black/40 transition-colors hover:border-[#3472d8]/50 focus-within:border-[#3472d8]/50"
            >
              <Link
                href="/gallery"
                className="group block h-full rounded-[var(--radius-lg)] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8] md:p-6"
                aria-label={`${job.title} - view the gallery`}
              >
                <h3 className="line-clamp-2 text-balance text-xl font-semibold leading-snug text-white">
                  {job.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {job.description}
                </p>
                <div className="mt-5 grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">
                  <PairFrame label="Before" src={job.before.src} alt={job.before.alt} />
                  <PairFrame label="After" src={job.after.src} alt={job.after.alt} />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
