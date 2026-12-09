
import Image from "next/image";
import Link from "next/link";

type Partnership = {
  number: string;
  country: string;
  heading: string;
  image: string;
  alt: string;
  subtitle: string;
  href: string;
  sections: {
    title: string;
    points: string[];
  }[];
};

const partnerships: Partnership[] = [
  {
    number: "01",
    country: "ISRAEL",
    heading: "A Strategic Partnership with Israel",
    image: "/images/israel-partnership.jpg",
    alt: "Israeli national flag",
    subtitle: "Red Sea security · Technology · Strategic cooperation",
    href: "/foreign-policy/israel",
    sections: [
      {
        title: "How We See Israel",
        points: [
          "Shared Abrahamic heritage",
          "Historical and people-to-people connections",
          "Common Red Sea security interests",
          "A strategic relationship between two peoples",
        ],
      },
      {
        title: "What Eritrea Can Offer",
        points: [
          "A strategic Red Sea partner",
          "A gateway to Africa",
          "Maritime security cooperation",
          "Investment and economic opportunities",
        ],
      },
      {
        title: "What We Seek from Israel",
        points: [
          "Security and technology cooperation",
          "Industrialization and infrastructure",
          "Agriculture and water management",
          "Investment, education and healthcare",
        ],
      },
    ],
  },
  {
    number: "02",
    country: "UNITED STATES",
    heading: "A Strategic Partnership with the United States",
    image: "/images/us-partnership.jpg",
    alt: "United States national flag",
    subtitle: "Security cooperation · Investment · International relations",
    href: "/foreign-policy/united-states",
    sections: [
      {
        title: "How We See the United States",
        points: [
          "A major international strategic partner",
          "Shared interests in regional stability",
          "Democratic principles and accountable institutions",
          "Strong economic and diplomatic connections",
        ],
      },
      {
        title: "What Eritrea Can Offer",
        points: [
          "Strategic Red Sea geography",
          "Regional security cooperation",
          "Access to African markets",
          "Investment and trade opportunities",
        ],
      },
      {
        title: "What We Seek",
        points: [
          "Security and diplomatic cooperation",
          "Infrastructure and industrial investment",
          "Education and technology transfer",
          "Trade and economic development",
        ],
      },
    ],
  },
  {
    number: "03",
    country: "GULF STATES",
    heading: "Partnership for Investment and Regional Prosperity",
    image: "/images/gulf-partnership.jpg",
    alt: "Gulf states national flags",
    subtitle: "Investment · Ports · Energy · Regional connectivity",
    href: "/foreign-policy/gulf-states",
    sections: [
      {
        title: "How We See the Gulf",
        points: [
          "Natural geographical proximity",
          "Shared Red Sea interests",
          "Strong commercial connections",
          "Opportunities for regional integration",
        ],
      },
      {
        title: "What Eritrea Can Offer",
        points: [
          "Strategic ports and maritime access",
          "Agricultural and tourism potential",
          "Regional logistics opportunities",
          "Long-term investment opportunities",
        ],
      },
      {
        title: "What We Seek",
        points: [
          "Investment capital",
          "Port and infrastructure development",
          "Energy and industrial projects",
          "Agriculture and tourism partnerships",
        ],
      },
    ],
  },
  {
    number: "04",
    country: "EUROPEAN UNION",
    heading:
      "A Strategic Partnership for Trade, Technology and Sustainable Development",
    image: "/images/european-union-partnership.jpg",
    alt: "European Union flag",
    subtitle: "Trade · Investment · Technology · Education · Development",
    href: "/foreign-policy/european-union",
    sections: [
      {
        title: "How We See the European Union",
        points: [
          "A major economic and international partner",
          "Opportunities for stronger trade relations",
          "Advanced research and technological capabilities",
          "Experience in institutional and economic development",
        ],
      },
      {
        title: "What Eritrea Can Offer",
        points: [
          "Strategic access to the Red Sea",
          "Connections to African and regional markets",
          "Emerging investment opportunities",
          "Agricultural, energy and infrastructure potential",
        ],
      },
      {
        title: "What We Seek",
        points: [
          "Expanded trade and investment",
          "Education, research and innovation",
          "Modern infrastructure and technology",
          "Institutional development and sustainable growth",
        ],
      },
    ],
  },
  {
    number: "05",
    country: "ASIA-PACIFIC",
    heading: "A Partnership for Red Sea Security, Technology and Trade",
    image: "/images/asian-partnership.jpg",
    alt: "Flags of India, Japan, Australia and South Korea",
    subtitle:
      "Maritime security · Technology · Trade · Industrial development",
    href: "/foreign-policy/asia-pacific",
    sections: [
      {
        title: "How We See These Partners",
        points: [
          "Advanced industrial and technological capabilities",
          "Strong maritime and commercial interests",
          "Global leadership in innovation and manufacturing",
          "Opportunities for stronger Indo-Pacific and African connections",
        ],
      },
      {
        title: "What Eritrea Can Offer",
        points: [
          "Strategic position along the Red Sea",
          "Proximity to major international shipping routes",
          "Access to African and regional markets",
          "Ports, logistics and industrial investment opportunities",
        ],
      },
      {
        title: "What We Seek",
        points: [
          "Red Sea maritime security cooperation",
          "Advanced technology and digital transformation",
          "Trade, investment and industrial partnerships",
          "Ports, logistics and infrastructure development",
        ],
      },
    ],
  },
  {
    number: "06",
    country: "THE RED SEA & THE HORN OF AFRICA",
    heading:
      "Regional Security, Strategic Cooperation and Shared Prosperity",
    image: "/images/red-sea-horn-partnership.jpg",
    alt: "Map showing the Red Sea and the Horn of Africa",
    subtitle:
      "Maritime security · Regional diplomacy · Economic integration",
    href: "/foreign-policy/red-sea-horn-of-africa",
    sections: [
      {
        title: "Our Regional Vision",
        points: [
          "Peaceful relations among neighboring countries",
          "Respect for sovereignty and territorial integrity",
          "Regional stability and diplomatic cooperation",
          "Secure Red Sea and Gulf of Aden shipping routes",
        ],
      },
      {
        title: "Regional Priorities",
        points: [
          "Constructive Eritrea–Ethiopia relations",
          "Cooperation with Sudan, Egypt and Djibouti",
          "Engagement with Somalia, Somaliland and Yemen",
          "Regional trade and infrastructure connectivity",
        ],
      },
      {
        title: "What We Seek",
        points: [
          "Maritime security and freedom of navigation",
          "Ports, transport and logistics development",
          "Energy, agriculture and industrial partnerships",
          "Investment and shared economic prosperity",
        ],
      },
    ],
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-4xl">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a77d32]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold leading-tight text-[#142b45] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <div className="my-4 h-1 w-12 bg-[#c9a45c]" />

      {description && (
        <p className="text-sm leading-7 text-[#526174] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function InternationalPartnershipsPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#142b45] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="absolute right-0 top-0 h-full w-1/3 border-l border-white/5" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#c9a45c] sm:text-sm">
            Aga'azian National Movement
          </p>

          <h1 className="max-w-5xl text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
            International Partnerships
          </h1>

          <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-[#c9a45c] sm:text-base">
            Our Foreign-Policy Vision
          </p>

          <div className="my-5 h-1 w-14 bg-[#c9a45c]" />

          <p className="max-w-3xl text-base leading-7 text-white/85 sm:text-lg">
            Building strategic relationships that strengthen national
            security, expand economic opportunities and establish Eritrea
            as a constructive international partner.
          </p>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/65 sm:text-base">
            Our foreign policy will be guided by national interest,
            strategic independence, mutual respect and peaceful
            international cooperation.
          </p>
        </div>
      </section>

      {/* INTERNATIONAL PARTNERSHIPS */}
      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="International Engagement"
            title="Our Strategic Partners"
            description="ANM seeks constructive relationships with countries and regional partners whose cooperation can contribute to Eritrea's security, sovereignty, economic transformation and long-term prosperity."
          />

          <div className="mt-8 space-y-7">
            {partnerships.map((partner) => (
              <article
                key={partner.number}
                className="overflow-hidden border border-[#142b45]/10 bg-white"
              >
                <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                  {/* PARTNER IMAGE */}
                  <div className="relative min-h-[220px] bg-[#142b45] sm:min-h-[260px] lg:min-h-full">
                    <Image
                      src={partner.image}
                      alt={partner.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-[#142b45]/90 px-5 py-3">
                      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                        {partner.country}
                      </p>
                    </div>
                  </div>

                  {/* PARTNERSHIP OVERVIEW */}
                  <div className="p-5 sm:p-7 lg:p-8">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl font-extrabold text-[#c9a45c]">
                        {partner.number}
                      </span>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a77d32]">
                          {partner.number === "06"
                            ? "Regional Partnership"
                            : "International Partnership"}
                        </p>

                        <h3 className="mt-1.5 text-xl font-extrabold leading-tight text-[#142b45] sm:text-2xl lg:text-3xl">
                          {partner.heading}
                        </h3>

                        <p className="mt-2 text-xs font-semibold leading-6 text-[#a77d32] sm:text-sm">
                          {partner.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-6 md:grid-cols-3">
                      {partner.sections.map((section) => (
                        <div key={section.title}>
                          <h4 className="border-b-2 border-[#c9a45c] pb-2.5 text-xs font-extrabold uppercase tracking-wider text-[#142b45]">
                            {section.title}
                          </h4>

                          <ul className="mt-3 space-y-2">
                            {section.points.map((point) => (
                              <li
                                key={point}
                                className="flex gap-2 text-sm leading-6 text-[#526174]"
                              >
                                <span className="text-[#c9a45c]">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-[#142b45]/10 pt-4">
                      <Link
                        href={partner.href}
                        className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#142b45] transition-colors hover:text-[#a77d32]"
                      >
                        {partner.number === "06"
                          ? "Explore Regional Policy"
                          : "Explore the Partnership"}

                        <span className="text-lg text-[#c9a45c]">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ERITREA — NATIONAL OVERVIEW */}
      <section className="bg-[#f8f5ed] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="National Priorities"
            title="Eritrea: National Sovereignty and Strategic Vision"
            description="A strategic nation with the potential to become a secure, productive and internationally connected economy."
          />

          <article className="mt-7 overflow-hidden border border-[#142b45]/10 bg-white">
            <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
              {/* ERITREA IMAGE */}
              <div className="relative min-h-[240px] bg-[#142b45] sm:min-h-[300px] lg:min-h-full">
                <Image
                  src="/images/eritrea-strategic-map.png"
                  alt="Map showing Eritrea's strategic position along the Red Sea"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-[#142b45]/90 px-5 py-3">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                    ERITREA / NATIONAL VISION
                  </p>
                </div>
              </div>

              {/* ERITREA HIGHLIGHTS */}
              <div className="p-5 sm:p-7 lg:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a77d32]">
                  National Assets & Development
                </p>

                <h3 className="mt-2 text-2xl font-extrabold leading-tight text-[#142b45] sm:text-3xl">
                  Building on Eritrea&apos;s Strategic Potential
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#526174] sm:text-base">
                  Eritrea&apos;s Red Sea geography, maritime potential and
                  human resources provide a foundation for national
                  transformation. Our vision is to turn these strengths
                  into lasting prosperity.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-3">
                  <div className="border-t-2 border-[#c9a45c] pt-3">
                    <h4 className="text-sm font-extrabold text-[#142b45]">
                      National Assets
                    </h4>

                    <p className="mt-1.5 text-sm leading-6 text-[#526174]">
                      Strategic geography, maritime resources and human potential.
                    </p>
                  </div>

                  <div className="border-t-2 border-[#c9a45c] pt-3">
                    <h4 className="text-sm font-extrabold text-[#142b45]">
                      Economic Transformation
                    </h4>

                    <p className="mt-1.5 text-sm leading-6 text-[#526174]">
                      Investment, industrialization, technology and international trade.
                    </p>
                  </div>

                  <div className="border-t-2 border-[#c9a45c] pt-3">
                    <h4 className="text-sm font-extrabold text-[#142b45]">
                      Human Development
                    </h4>

                    <p className="mt-1.5 text-sm leading-6 text-[#526174]">
                      Education, healthcare, skills and strong national institutions.
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#142b45]/10 pt-4">
                  <Link
                    href="/foreign-policy/eritrea"
                    className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#142b45] transition-colors hover:text-[#a77d32]"
                  >
                    Explore Eritrea
                    <span className="text-lg text-[#c9a45c]">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* FOREIGN POLICY DOCTRINE */}
      <section className="bg-[#142b45] px-5 py-14 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c9a45c] sm:text-sm">
            ANM&apos;s Foreign-Policy Doctrine
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Strategic Independence.
            <span className="block text-[#c9a45c]">
              International Cooperation.
            </span>
            National Interest.
          </h2>

          <div className="mx-auto my-6 h-1 w-12 bg-[#c9a45c]" />

          <p className="text-sm leading-7 text-white/80 sm:text-base">
            Eritrea&apos;s future must be built on national sovereignty,
            strategic independence and constructive international
            relationships.
          </p>

          <p className="mt-3 text-sm leading-7 text-white/80 sm:text-base">
            We will pursue partnerships without surrendering sovereignty,
            build alliances without becoming dependent on any single power,
            and engage internationally on the basis of mutual respect.
          </p>

          <p className="mt-3 text-sm leading-7 text-white/80 sm:text-base">
            Our objective is to transform Eritrea into a secure,
            productive and internationally connected nation.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#f8f5ed] px-5 py-14 text-center sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a77d32]">
            Aga&apos;azian National Movement
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142b45] sm:text-5xl lg:text-6xl">
            A Strategic Nation.
            <span className="block text-[#a77d32]">
              A Prosperous Future.
            </span>
          </h2>

          <div className="mx-auto my-6 h-1 w-12 bg-[#c9a45c]" />

          <p className="text-base font-semibold leading-7 text-[#394b5e] sm:text-lg">
            The Red Sea is our geography. Our people are our greatest
            asset. Strategic partnerships are a pathway to national
            transformation.
          </p>
        </div>
      </section>
    </main>
  );
}
