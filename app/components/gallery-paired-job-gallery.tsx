export default function GalleryPairedJobGallery() {
  const groups = [
    {
      id: "honda",
      title: "Honda Interior: Pet Hair Removal",
      before: {
        src: "/assets/images/about__testimonials__card-image.jpg",
        alt: "Pet hair in the Honda interior before detailing",
        caption: "Before: pet hair and debris across the Honda interior",
      },
      after: {
        src: "/assets/images/about__testimonials__card-image-2.jpg",
        alt: "Honda interior after pet hair removal",
        caption: "After: fully vacuumed and detailed Honda interior",
      },
    },
    {
      id: "jeep",
      title: "Jeep Interior: Full Detail",
      before: {
        src: "/assets/images/06-crawled-jeep-mold-before-b0f84d034cfc.webp",
        alt: "Jeep interior before detailing",
        caption: "Before: the Jeep interior prior to detailing",
      },
      after: {
        src: "/assets/images/about__testimonials__card-image-2.jpg",
        alt: "Jeep interior after detailing",
        caption: "After: the Jeep interior following a full detail",
      },
    },
  ];

  return (
    <section
      id="before-after-proof"
      aria-labelledby="before-after-proof-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="before-after-proof-heading"
          className="text-3xl font-bold text-white"
        >
          Before and After: Interior Detailing
        </h2>
        <p className="mt-3 max-w-2xl text-base text-[var(--color-muted-foreground,#d6d3cb)]">
          Compare the Honda interior before and after pet hair removal, then see
          the Jeep interior before and after detailing.
        </p>

        <div className="mt-10 flex flex-col gap-12">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="text-xl font-bold text-white">{group.title}</h3>
              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                {[group.before, group.after].map((fig) => (
                  <figure key={fig.caption} className="m-0">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171513)]">
                      <img
                        src={fig.src}
                        alt={fig.alt}
                        loading="eager"
                        decoding="sync"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm font-medium text-[var(--color-muted-foreground,#d6d3cb)]">
                      {fig.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
