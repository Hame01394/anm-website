
import Image from "next/image";
import Link from "next/link";

type PartnershipSection = {
  number: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  points?: string[];
};

const sections: PartnershipSection[] = [
  {
    number: "01",
    eyebrow: "A SHARED REGIONAL INTEREST",
    heading: "A Strategic Partnership Across the Red Sea",
    paragraphs: [
      "Eritrea's position along the Red Sea places it at the crossroads of East Africa, the Arabian Peninsula and international maritime trade. Across the water, the Gulf States have become important centres of investment, commerce, energy and international connectivity.",
      "ANM envisions a new relationship between Eritrea and the Gulf States built on geographical proximity, mutual economic interests, regional stability and long-term cooperation. Rather than viewing the Red Sea as a dividing line, both sides can develop it as a shared economic and strategic space.",
    ],
  },
  {
    number: "02",
    eyebrow: "ECONOMIC COOPERATION",
    heading: "Investment, Trade and Industrial Development",
    paragraphs: [
      "The Gulf States possess significant financial resources, international business networks and experience in developing modern infrastructure and competitive economies. Eritrea has a strategic coastline, ports, agricultural potential, mineral resources and opportunities for industrial development.",
      "A future Eritrea with reliable institutions, transparent regulations and a competitive business environment could become an important destination for Gulf investment and a gateway for trade between the Arabian Peninsula, Africa and international markets.",
    ],
    points: [
      "Investment in ports, logistics and maritime infrastructure.",
      "Industrial zones and manufacturing partnerships.",
      "Agricultural production, food processing and supply-chain development.",
      "Tourism, hospitality and coastal development.",
      "Trade agreements and private-sector partnerships.",
      "Job creation, professional training and skills development.",
    ],
  },
  {
    number: "03",
    eyebrow: "ENERGY AND INFRASTRUCTURE",
    heading: "Building the Foundations of a Modern Economy",
    paragraphs: [
      "Energy and infrastructure are essential to Eritrea's future economic transformation. Cooperation with Gulf partners could support the development of reliable electricity, modern transport systems, industrial facilities and sustainable urban infrastructure.",
      "The Gulf States have developed substantial experience in energy investment, large-scale construction, logistics and urban development. These capabilities could complement Eritrea's resources and create opportunities for long-term commercial partnerships.",
    ],
    points: [
      "Solar and renewable energy projects.",
      "Electricity generation, transmission and distribution.",
      "Modern ports, roads, railways and logistics networks.",
      "Water desalination, storage and distribution.",
      "Smart cities and sustainable housing.",
      "Digital infrastructure and technology development.",
    ],
  },
  {
    number: "04",
    eyebrow: "RED SEA AND REGIONAL SECURITY",
    heading: "A Shared Commitment to Stability",
    paragraphs: [
      "The security of the Red Sea and Gulf of Aden is important to Eritrea, the Gulf States and the wider international community. Disruptions to maritime routes, regional conflicts, trafficking networks and instability affect trade, investment and the security of neighbouring countries.",
      "Eritrea and Gulf partners have an opportunity to strengthen practical cooperation through diplomacy, maritime safety, information-sharing within appropriate legal frameworks and regional dialogue.",
      "The objective should be a peaceful and predictable Red Sea region in which sovereignty is respected, disputes are addressed diplomatically and international shipping can operate safely.",
    ],
    points: [
      "Maritime safety and freedom of navigation.",
      "Cooperation against human trafficking and organised smuggling.",
      "Diplomatic engagement to reduce regional tensions.",
      "Peaceful cooperation concerning Yemen and the Horn of Africa.",
      "Coordination on humanitarian and emergency responses.",
    ],
  },
  {
    number: "05",
    eyebrow: "ENVIRONMENT AND FOOD SECURITY",
    heading: "Cooperation for a Sustainable Future",
    paragraphs: [
      "Water scarcity, desertification, extreme temperatures and environmental degradation are shared challenges across the Red Sea region. These challenges require practical cooperation, investment and the responsible use of technology.",
      "Gulf countries have developed experience in desalination, water management, renewable energy and agricultural technology. These capabilities could support Eritrea's efforts to restore degraded land, improve food production and build more resilient communities.",
    ],
    points: [
      "Desalination and modern water-management systems.",
      "Sustainable irrigation and agricultural technology.",
      "Reforestation and land restoration.",
      "Solar energy and energy-efficient infrastructure.",
      "Food production, storage and processing.",
      "Climate research and environmental protection.",
    ],
  },
  {
    number: "06",
    eyebrow: "A BRIDGE BETWEEN REGIONS",
    heading: "Connecting the Gulf, Africa and the Wider World",
    paragraphs: [
      "Eritrea can serve as an important commercial and logistical connection between the Arabian Peninsula and the African continent. Its coastline and proximity to major maritime routes create opportunities for trade, port development, regional supply chains and investment.",
      "Through constructive relationships with Saudi Arabia, the United Arab Emirates, Qatar, Kuwait, Bahrain and Oman, Eritrea could participate more actively in regional economic development and international trade.",
      "This partnership should be based on mutual benefit and respect for the independence of every participating country.",
    ],
  },
  {
    number: "07",
    eyebrow: "REGIONAL DIPLOMACY",
    heading: "A New Era of Red Sea Cooperation",
    paragraphs: [
      "The changing regional landscape creates opportunities for closer cooperation between Eritrea, the Gulf States and other Red Sea partners. The expansion of diplomatic relations between countries in the Middle East, including through the Abraham Accords, offers possibilities for practical dialogue and economic cooperation.",
      "Eritrea can contribute to constructive engagement between countries with different political and historical backgrounds. Its role should be to promote dialogue, regional connectivity and peaceful coexistence—not to become an instrument of rivalry between external powers.",
      "Cooperation involving Gulf countries and Israel may develop where diplomatic conditions and the interests of the participating states permit. Such cooperation should respect each country's sovereignty and independent foreign policy.",
    ],
  },
  {
    number: "08",
    eyebrow: "ANM'S NATIONAL VISION",
    heading: "A Partnership Built on Mutual Respect",
    paragraphs: [
      "ANM envisions an Eritrea that is peaceful, economically productive and governed by accountable institutions. A future government should create the conditions necessary for international investors to operate with confidence, for citizens to benefit from economic opportunities and for the country to engage constructively with its neighbours.",
      "We seek relationships with the Gulf States founded on mutual respect, transparent agreements, the protection of investment, equal economic opportunity and the long-term prosperity of our peoples.",
      "The Red Sea should become a region of commerce, cooperation and shared prosperity. A stable and prosperous Eritrea can become a valuable partner in that future.",
    ],
  },
];

const gulfPartners = [
  {
    name: "Saudi Arabia",
    description:
      "Investment, energy, maritime cooperation and Red Sea economic integration.",
    flag: "🇸🇦",
  },
  {
    name: "United Arab Emirates",
    description:
      "Ports, logistics, infrastructure, trade and private-sector investment.",
    flag: "🇦🇪",
  },
  {
    name: "Qatar",
    description:
      "Investment, diplomacy, infrastructure and regional development.",
    flag: "🇶🇦",
  },
  {
    name: "Kuwait",
    description:
      "Development investment, finance, infrastructure and humanitarian cooperation.",
    flag: "🇰🇼",
  },
  {
    name: "Bahrain",
    description:
      "Financial services, trade, technology and regional economic cooperation.",
    flag: "🇧🇭",
  },
  {
    name: "Oman",
    description:
      "Maritime connectivity, trade, diplomacy and Indian Ocean cooperation.",
    flag: "🇴🇲",
  },
];

export default function GulfStatesPartnershipPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative flex min-h-[620px] items-end overflow-hidden bg-[#10243a]">
        <Image
          src="/images/gulf-partnership.jpg"
          alt="The Red Sea connecting Eritrea and the Gulf region"
          fill
          priority
          className="object-cover opacity-45"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b2d]/95 via-[#10243a]/70 to-[#10243a]/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1450px] px-6 pb-20 pt-36 md:px-12 lg:px-20">
          <Link
            href="/foreign-policy"
            className="mb-12 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/75 transition hover:text-[#c9a45c]"
          >
            <span>←</span> All Partnerships
          </Link>

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-[#c9a45c]">
            03 / International Partnerships
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl lg:text-8xl">
            Eritrea &amp;
            <br />
            The Gulf States
          </h1>

          <div className="mt-8 h-[3px] w-20 bg-[#c9a45c]" />

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
            Building a strategic partnership across the Red Sea through
            investment, regional connectivity, economic development and
            shared prosperity.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-[1450px] gap-12 px-6 py-24 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b28e48]">
            The Strategic Opportunity
          </p>
          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
            Turning Red Sea Geography into Shared Prosperity
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-8 text-[#526173]">
          <p>
            Eritrea and the Gulf States are connected by geography, maritime
            trade, history and shared interests in the stability of the Red
            Sea region. Their relationship has the potential to extend beyond
            diplomacy into a comprehensive economic and strategic partnership.
          </p>
          <p>
            Gulf investment and expertise, combined with Eritrea&apos;s
            strategic location, coastline and development potential, could
            create new opportunities for trade, industrialisation, employment
            and regional connectivity.
          </p>
          <p>
            ANM&apos;s vision is to establish an independent, reliable and
            mutually beneficial partnership that contributes to the prosperity
            of Eritrea and the wider region.
          </p>
        </div>
      </section>

      {/* GULF PARTNERS */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1450px] px-6 md:px-12 lg:px-20">
          <div className="mb-14 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b28e48]">
              Potential Country Partners
            </p>
            <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
              Partnership Across the Gulf
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#667486]">
              ANM seeks constructive relationships with all Gulf countries,
              recognising their distinct capabilities, economic strengths
              and potential contributions to Red Sea development.
            </p>
          </div>

          <div className="grid gap-px bg-[#e4e7eb] sm:grid-cols-2 lg:grid-cols-3">
            {gulfPartners.map((partner, index) => (
              <div
                key={partner.name}
                className="bg-white p-8 transition hover:bg-[#f8f5ed] md:p-10"
              >
                <p className="text-sm font-semibold tracking-[0.2em] text-[#b28e48]">
                  0{index + 1}
                </p>
                <div className="mt-7 flex items-center gap-4">
                  <span className="text-4xl" aria-hidden="true">
                    {partner.flag}
                  </span>
                  <h3 className="text-2xl font-semibold">
                    {partner.name}
                  </h3>
                </div>
                <p className="mt-5 leading-7 text-[#667486]">
                  {partner.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC SECTIONS */}
      <section className="mx-auto max-w-[1450px] px-6 py-24 md:px-12 lg:px-20">
        <div className="mb-16 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b28e48]">
            Areas of Cooperation
          </p>
          <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
            The Foundations of Partnership
          </h2>
        </div>

        <div className="border-t border-[#d8d5cc]">
          {sections.map((section) => (
            <article
              key={section.number}
              className="grid gap-8 border-b border-[#d8d5cc] py-12 md:grid-cols-[100px_0.85fr_1.15fr] md:gap-12"
            >
              <div className="text-3xl font-light text-[#b28e48]">
                {section.number}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b28e48]">
                  {section.eyebrow}
                </p>
                <h3 className="mt-4 text-2xl font-semibold leading-snug md:text-3xl">
                  {section.heading}
                </h3>
              </div>

              <div className="space-y-5 text-base leading-8 text-[#586779]">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {section.points && (
                  <ul className="mt-6 space-y-3 border-l-2 border-[#c9a45c] pl-6">
                    {section.points.map((point) => (
                      <li key={point} className="leading-7">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="relative overflow-hidden bg-[#142b45] py-28 text-white">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-[#c9a45c]/5" />

        <div className="relative mx-auto max-w-[1100px] px-6 text-center md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#c9a45c]">
            Aga&apos;azian National Movement
          </p>

          <h2 className="mt-8 text-4xl font-semibold leading-tight md:text-6xl">
            A Stronger Red Sea.
            <br />
            A More Prosperous Future.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/75">
            Our vision is an Eritrea that engages its Gulf neighbours with
            confidence, builds productive economic relationships and
            contributes to a peaceful, connected and prosperous Red Sea
            region.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/foreign-policy"
              className="border border-[#c9a45c] px-9 py-4 text-sm font-bold uppercase tracking-[0.15em] text-[#c9a45c] transition hover:bg-[#c9a45c] hover:text-[#142b45]"
            >
              Explore All Partnerships
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
