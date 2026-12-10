/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
          {
                "source": "/team",
                "destination": "/",
                "permanent": true
          },
          {
                "source": "/privacy",
                "destination": "/",
                "permanent": true
          },
          {
                "source": "/terms",
                "destination": "/",
                "permanent": true
          },
          {
                "source": "/service-areas/basking-ridge",
                "destination": "/service-areas/basking-ridge-nj",
                "permanent": true
          },
          {
                "source": "/blog/how-often-should-you-detail-your-car",
                "destination": "/blog/how-to-choose-car-detailing-services",
                "permanent": true
          },
          {
                "source": "/service-areas/belleville",
                "destination": "/service-areas/belleville-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/bernardsville",
                "destination": "/service-areas/bernardsville-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/bloomfield",
                "destination": "/service-areas/bloomfield-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/chatham",
                "destination": "/service-areas/chatham-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/clifton",
                "destination": "/service-areas/clifton-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/englewood-cliffs",
                "destination": "/service-areas/englewood-cliffs-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/florham-park",
                "destination": "/service-areas/florham-park-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/franklin-lakes",
                "destination": "/service-areas/franklin-lakes-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/kearny",
                "destination": "/service-areas/kearny-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/madison",
                "destination": "/service-areas",
                "permanent": true
          },
          {
                "source": "/service-areas/montclair",
                "destination": "/service-areas",
                "permanent": true
          },
          {
                "source": "/service-areas/mountain-lakes",
                "destination": "/service-areas/franklin-lakes-nj",
                "permanent": true
          },
          {
                "source": "/service-areas/ridgewood",
                "destination": "/service-areas",
                "permanent": true
          },
          {
                "source": "/service-areas/tenafly",
                "destination": "/service-areas",
                "permanent": true
          },
          {
                "source": "/service-areas/verona",
                "destination": "/service-areas",
                "permanent": true
          },
          {
                "source": "/service-areas/west-orange",
                "destination": "/service-areas",
                "permanent": true
          },
          {
                "source": "/blog/ceramic-coating-vs-wax",
                "destination": "/blog/car-detailing-vs-ceramic-coating",
                "permanent": true
          },
          {
                "source": "/blog/preparing-your-car-for-nj-winter",
                "destination": "/blog/how-to-prepare-for-car-detailing",
                "permanent": true
          }
    ];
  },
};

export default nextConfig;
