
import Image from "next/image";
import Link from "next/link";

const historicalSections = [
  {
    number: "01",
    period: "1918 – Italian Colonial Period",
    title: "Early Trade and Commercial Relations",
    paragraphs: [
      "Commercial connections between Eritrea and the United States date back to the early twentieth century. During the Italian colonial period, Eritrea's Red Sea location supported trade between local businesses and international markets.",
      "American goods, including cotton textiles, iron and steel products, roofing materials, kerosene, soap, hardware and processed foods, entered the Eritrean market. Eritrean exports, including hides, skins and mother-of-pearl shells, also found their way to American markets.",
      "These early commercial connections demonstrate that the relationship between the two countries did not begin with contemporary geopolitical competition. It has a longer history of trade, exchange and economic opportunity."
    ],
  },
  {
    number: "02",
    period: "1941 – 1977",
    title: "The Kagnew Station Era",
    paragraphs: [
      "Following the Allied campaign in East Africa during the Second World War, the United States established a communications presence in Asmara. Kagnew Station subsequently became an important American communications facility in the Horn of Africa and the wider Red Sea region.",
      "Its strategic importance reflected Eritrea's geographical position at the intersection of the Red Sea, the Middle East and the African continent. The station remained in operation until the final American withdrawal in 1977.",
      "The history of Kagnew Station illustrates the longstanding strategic importance of Eritrea to American interests in communications, maritime access and regional security."
    ],
  },
  {
    number: "03",
    period: "The Independence Struggle",
    title: "Eritrean Diaspora Engagement",
    paragraphs: [
      "During Eritrea's struggle for independence, Eritrean communities in North America played an important role in organizing political support, fundraising and international advocacy.",
      "Organizations within the Eritrean diaspora, including Eritreans for Liberation in North America, helped mobilize resources and maintain international attention on Eritrea's political future.",
      "The United States provided an environment in which Eritrean diaspora communities could organize, hold meetings and engage in political advocacy. This history forms an important part of the relationship between the American public and Eritrean communities."
    ],
  },
  {
    number: "04",
    period: "After Independence",
    title: "Early Cooperation and Political Deterioration",
    paragraphs: [
      "In the early years following independence, Eritrea and the United States explored cooperation in regional security, counterterrorism and diplomatic engagement. Senior American officials and military representatives visited Eritrea, reflecting its strategic relevance.",
      "Relations subsequently deteriorated amid regional conflicts, concerns about Eritrea's regional conduct, restrictions on political freedoms and the absence of accountable national institutions.",
      "The deterioration of relations has had consequences beyond government-to-government diplomacy. It has also limited economic opportunities and international engagement for ordinary Eritreans."
    ],
  },
];

const cooperationAreas = [
  {
    number: "01",
    title: "Security and Regional Stability",
    description:
      "Cooperation to support peace, maritime security, freedom of navigation and stability across the Horn of Africa, the Red Sea and the Gulf of Aden.",
  },
  {
    number: "02",
    title: "Economic Partnership",
    description:
      "American investment, industrial development, agricultural processing, infrastructure, energy and private-sector cooperation that create productive employment.",
  },
  {
    number: "03",
    title: "Democratic Institutions",
    description:
      "Cooperation in constitutional government, the rule of law, professional public institutions, accountable security services and the protection of human rights.",
  },
  {
    number: "04",
    title: "Education and Technology",
    description:
      "Partnerships in higher education, scientific research, vocational training, digital transformation and the development of a skilled workforce.",
  },
  {
    number: "05",
    title: "Environmental Restoration",
    description:
      "Joint initiatives addressing drought, desertification, water scarcity, renewable energy, reforestation and climate resilience.",
  },
  {
    number: "06",
    title: "International Cooperation",
    description:
      "Constructive engagement on humanitarian challenges, trafficking, public health, regional diplomacy and shared international priorities.",
  },
];

const nationalInterests = [
  {
    number: "01",
    title: "Economic Prosperity",
    description:
      "Build a productive economy that creates dignified employment, raises living standards and provides opportunities for every Eritrean.",
  },
  {
    number: "02",
    title: "Human Dignity and Freedom",
    description:
      "Protect citizens from arbitrary detention, persecution and oppression, and guarantee fundamental civil and democratic rights.",
  },
  {
    number: "03",
    title: "Cultural Heritage",
    description:
      "Preserve Eritrea's diverse historical, linguistic and cultural heritage while protecting the rights and traditions of all communities.",
  },
  {
    number: "04",
    title: "National and Regional Security",
    description:
      "Establish accountable national institutions and pursue peaceful relations with neighboring countries and international partners.",
  },
];

const economicPriorities = [
  {
    number: "01",
    title: "Agriculture and Food Processing",
    description:
      "Develop modern agricultural systems and food-processing industries, creating opportunities for cooperation with American agricultural technology providers and manufacturers.",
  },
  {
    number: "02",
    title: "Manufacturing and Industrialization",
    description:
      "Build industrial zones and manufacturing capacity in sectors such as construction materials, textiles, food production, machinery and consumer goods.",
  },
  {
    number: "03",
    title: "Energy and Infrastructure",
    description:
      "Expand reliable electricity generation through solar, wind and other appropriate energy technologies while modernizing transport, ports and logistics.",
  },
  {
    number: "04",
    title: "Trade and Investment",
    description:
      "Establish transparent commercial regulations, reliable financial institutions and a predictable investment environment that enables American and international businesses to operate.",
  },
  {
    number: "05",
    title: "Employment and Skills",
    description:
      "Create meaningful employment through vocational education, professional training, entrepreneurship and partnerships between educational institutions and industry.",
  },
];

const securityPriorities = [
  "Protect freedom of navigation and the safety of international shipping across the Red Sea and Gulf of Aden.",
  "Strengthen regional diplomatic cooperation and peaceful conflict resolution.",
  "Address terrorism, human trafficking, arms trafficking and other transnational criminal networks through lawful cooperation.",
  "Develop professional, civilian-accountable security and defence institutions.",
  "Support stability and constructive relations among Eritrea, Ethiopia, Sudan, Somalia, Djibouti and Yemen.",
];

const environmentalPriorities = [
  "Restore degraded landscapes and expand reforestation programmes.",
  "Develop solar and other renewable energy resources.",
  "Modernize water infrastructure, conservation and recycling systems.",
  "Promote climate-resilient agriculture and sustainable land management.",
  "Build environmentally responsible cities with efficient public transport and accessible public spaces.",
];

export const metadata = {
  title: "United States–Eritrea Strategic Partnership | ANM",
  description:
    "ANM's vision for a renewed strategic partnership between Eritrea and the United States, grounded in historical ties, shared interests, economic development and regional stability.",
};

export default function UnitedStatesPartnershipPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative flex min-h-[640px] items-center overflow-hidden bg-[#101f35]">
        <Image
          src="/images/us-partnership.jpg"
          alt="United States and Eritrea strategic partnership"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101f35] via-[#101f35]/90 to-[#101f35]/35" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 py-28 md:px-12 lg:px-16">
          <Link
            href="/foreign-policy"
            className="mb-16 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/70 transition hover:text-[#c9a45c]"
          >
            <span aria-hidden="true">←</span>
            All Partnerships
          </Link>

          <div className="max-w-5xl">
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-[#c9a45c]">
              02 / International Partnerships
            </p>

            <div className="mb-7 flex items-center gap-4 text-4xl md:text-5xl">
              <span role="img" aria-label="United States flag">
                🇺🇸
              </span>
              <span className="text-white/40">×</span>
              <span role="img" aria-label="Eritrea flag">
                🇪🇷
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-white md:text-7xl">
              United States
              <span className="mt-2 block text-[#c9a45c]">
                &amp; Eritrea
              </span>
            </h1>

            <div className="mt-8 h-[3px] w-24 bg-[#c9a45c]" />

            <h2 className="mt-8 max-w-3xl text-2xl font-medium leading-snug text-white md:text-3xl">
              Past Encounters. Current Affairs.
              <span className="block text-white/70">
                Prospects for a Strategic Partnership.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
              A vision for renewed relations based on historical connections,
              mutual interests, regional security, economic opportunity and
              respect for national sovereignty.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-[#c9a45c]" />
      </section>

      {/* SUMMARY */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-16 lg:py-32">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
            Executive Summary
          </p>
          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
            A Relationship Worth Renewing
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-8 text-[#526174]">
          <p>
            The relationship between Eritrea and the United States has a
            history extending beyond the politics of the present. From early
            commercial exchanges and the American presence at Kagnew Station
            to the activities of the Eritrean diaspora during the independence
            struggle, the two countries have experienced several periods of
            engagement.
          </p>

          <p>
            Following independence, opportunities for bilateral cooperation
            emerged in regional security and diplomacy. Those opportunities
            were subsequently undermined by political disagreements, regional
            tensions, international sanctions and the deterioration of
            relations between the two governments.
          </p>

          <p>
            ANM believes that this relationship should not be defined by the
            policies of one government or the political disagreements of one
            period. A democratic, peaceful and economically productive Eritrea
            could establish a new partnership with the United States based on
            shared interests and mutual respect.
          </p>

          <p>
            The strategic importance of the Red Sea, the opportunities for
            economic development and the need for regional stability provide
            a strong foundation for renewed engagement.
          </p>
        </div>
      </section>

      {/* HISTORICAL RELATIONS */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16">
          <div className="mb-16 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
              01 / Historical Background
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              A Century of Encounters
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#526174]">
              Understanding the past is essential to building a more
              constructive relationship for the future.
            </p>
          </div>

          <div className="grid gap-x-14 md:grid-cols-2">
            {historicalSections.map((section) => (
              <article
                key={section.number}
                className="border-t border-[#142b45]/15 py-9"
              >
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a9853e]">
                  {section.number} / {section.period}
                </p>

                <h3 className="mt-5 text-2xl font-semibold">
                  {section.title}
                </h3>

                <div className="mt-5 space-y-4 text-base leading-8 text-[#526174]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRESENT RELATIONS AND SANCTIONS */}
      <section className="bg-[#142b45] py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:px-12 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
              02 / Current Affairs
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              The Cost of Political Isolation
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-white/70">
            <p>
              Relations between Eritrea and the United States have been
              affected by disagreements over regional security, political
              governance, human rights and Eritrea's international engagement.
              Sanctions and diplomatic restrictions have become part of this
              difficult relationship.
            </p>

            <p>
              ANM believes that foreign policy should distinguish between
              governments and the people they govern. Measures intended to
              influence political leadership should be carefully assessed for
              their humanitarian consequences and their actual effectiveness.
            </p>

            <p>
              Broad economic restrictions can have unintended consequences
              for ordinary citizens, particularly where independent financial
              institutions, private businesses and civil society organizations
              have limited room to operate.
            </p>

            <p>
              A more constructive approach should combine principled
              diplomatic engagement, targeted accountability where warranted,
              support for peaceful democratic change and opportunities for
              the Eritrean people to participate in the international economy.
            </p>
          </div>
        </div>
      </section>

      {/* NATIONAL INTERESTS */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mb-16 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
            03 / Eritrea's National Interests
          </p>
          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
            A National Vision for the Future
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#526174]">
            ANM's foreign policy begins with the national interests of the
            Eritrean people: dignity, prosperity, security, cultural heritage
            and the right to determine their own future.
          </p>
        </div>

        <div className="grid gap-x-12 md:grid-cols-2">
          {nationalInterests.map((item) => (
            <article
              key={item.number}
              className="border-t border-[#142b45]/15 py-9"
            >
              <span className="text-sm font-bold tracking-[0.2em] text-[#a9853e]">
                {item.number}
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 max-w-xl leading-7 text-[#526174]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* US INTERESTS */}
      <section className="bg-[#eae6dc] py-24 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
              04 / American Interests
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              Why Eritrea Matters to the United States
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-[#526174]">
            <p>
              American interests in the Horn of Africa have evolved over
              time. During the Cold War, the region was important to
              international strategic competition. In subsequent decades,
              counterterrorism, maritime security, humanitarian concerns and
              regional stability became central considerations.
            </p>

            <p>
              Today, the Red Sea and the wider Indian Ocean remain important
              to global commerce and international security. The expanding
              involvement of major powers, including China, adds another
              dimension to the region's strategic importance.
            </p>

            <p>
              A stable and independent Eritrea could contribute to American
              interests through maritime cooperation, regional diplomacy,
              economic partnerships and constructive engagement with its
              neighbors.
            </p>

            <p>
              ANM believes that cooperation should be based on shared
              interests rather than requiring Eritrea to become an instrument
              of competition between major powers.
            </p>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP AREAS */}
      <section className="bg-[#101f35] py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16">
          <div className="mb-16 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
              05 / The Strategic Partnership
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              Six Pillars of Cooperation
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              A renewed partnership should produce tangible benefits for
              citizens, businesses and the wider region.
            </p>
          </div>

          <div className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {cooperationAreas.map((item) => (
              <article
                key={item.number}
                className="border-t border-white/20 py-9"
              >
                <span className="text-sm font-bold tracking-[0.2em] text-[#c9a45c]">
                  {item.number}
                </span>
                <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 leading-7 text-white/65">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ECONOMIC PARTNERSHIP */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-16 lg:py-32">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
            06 / Economic Partnership
          </p>
          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
            From Economic Isolation to Industrial Development
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#526174]">
            Eritrea needs a productive economy, reliable infrastructure and
            an investment environment that encourages enterprise and
            innovation.
          </p>
        </div>

        <div>
          <div className="space-y-0">
            {economicPriorities.map((item) => (
              <article
                key={item.number}
                className="border-b border-[#142b45]/15 py-7 first:border-t"
              >
                <div className="flex gap-6">
                  <span className="pt-1 text-sm font-bold tracking-widest text-[#a9853e]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-[#526174]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <section className="border-y border-[#142b45]/10 bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
              07 / Security Partnership
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              Peace and Stability Across the Red Sea
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#526174]">
              Eritrea's coastline and proximity to major maritime routes give
              it an important role in the security of the Red Sea region.
              Cooperation with the United States could contribute to
              stability while respecting the sovereignty of regional states.
            </p>
          </div>

          <div className="space-y-0">
            {securityPriorities.map((item, index) => (
              <div
                key={item}
                className="flex gap-6 border-b border-[#142b45]/15 py-6 first:border-t"
              >
                <span className="pt-1 text-sm font-bold tracking-widest text-[#a9853e]">
                  0{index + 1}
                </span>
                <p className="text-base leading-7 text-[#526174]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHINA AND STRATEGIC BALANCE */}
      <section className="bg-[#142b45] py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
              08 / The Wider Strategic Environment
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              The Red Sea, the Indian Ocean and Global Competition
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-white/70">
            <p>
              The Red Sea and Indian Ocean connect some of the world's most
              important commercial routes. Their security and stability are
              important to international trade, energy supplies and the
              economies of countries across several continents.
            </p>

            <p>
              China's growing economic and strategic presence in the Indian
              Ocean and Horn of Africa has increased international attention
              on the region. The United States and its partners have an
              interest in maintaining open maritime routes and a stable,
              rules-based international environment.
            </p>

            <p>
              Eritrea should pursue an independent foreign policy that allows
              it to cooperate with the United States, Europe, Asian countries
              and regional partners without surrendering its sovereignty or
              becoming dependent on any single power.
            </p>

            <p>
              A credible Eritrean partnership with the United States would
              contribute to regional balance through diplomacy, economic
              development and responsible security cooperation.
            </p>
          </div>
        </div>
      </section>

      {/* ENVIRONMENT */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 md:px-12 lg:grid-cols-2 lg:px-16 lg:py-32">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
            09 / Environmental Partnership
          </p>
          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
            Building an Environmentally Sustainable Eritrea
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#526174]">
            Environmental restoration must become a national development
            priority. Eritrea's future industrialization and urban development
            should be designed around efficient energy use, water conservation
            and responsible management of natural resources.
          </p>
        </div>

        <div className="space-y-0">
          {environmentalPriorities.map((item, index) => (
            <div
              key={item}
              className="flex gap-6 border-b border-[#142b45]/15 py-6 first:border-t"
            >
              <span className="pt-1 text-sm font-bold tracking-widest text-[#a9853e]">
                0{index + 1}
              </span>
              <p className="text-base leading-7 text-[#526174]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FUTURE CITIES */}
      <section className="bg-[#eae6dc] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
              10 / Eritrea 2040
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
              A New Model of Sustainable Urban Development
            </h2>

            <p className="mt-8 text-lg leading-8 text-[#526174]">
              ANM envisions a new generation of environmentally responsible
              Eritrean cities. Through cooperation with American engineering,
              technology and infrastructure companies, Eritrea could explore
              innovative approaches to urban planning, mobility, energy and
              public services.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Clean Mobility",
                description:
                  "Electric public transport, efficient rail systems and walkable urban environments.",
              },
              {
                title: "Renewable Energy",
                description:
                  "Solar power, energy-efficient buildings and modern electricity networks.",
              },
              {
                title: "Water Systems",
                description:
                  "Water conservation, wastewater treatment and modern recycling infrastructure.",
              },
              {
                title: "People-Centred Cities",
                description:
                  "Safe public spaces for pedestrians, children, cyclists and community life.",
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className="border-t-2 border-[#c9a45c] pt-6"
              >
                <span className="text-sm font-bold tracking-widest text-[#a9853e]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-[#526174]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-12 max-w-4xl text-base leading-8 text-[#526174]">
            Potential areas of cooperation include urban infrastructure,
            industrial engineering, renewable energy, advanced manufacturing,
            agricultural technology and sustainable construction. These
            projects would be developed through transparent public institutions
            and competitive private-sector partnerships.
          </p>
        </div>
      </section>

      {/* ISRAEL DIMENSION */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#a9853e]">
              11 / The Israeli Dimension
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              A Shared Interest in Regional Security
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-[#526174]">
            <p>
              The United States maintains a close relationship with Israel.
              Security cooperation, technological innovation, scientific
              research and economic ties are important dimensions of that
              relationship.
            </p>

            <p>
              ANM believes that a future Eritrea can develop constructive
              relations with both countries, based on mutual respect,
              independent national decision-making and shared interests in
              regional stability.
            </p>

            <p>
              Israel's experience in water management, agriculture, medical
              technology, cybersecurity and innovation offers potential areas
              for practical cooperation with Eritrea. American engagement
              could complement these opportunities through investment,
              research and broader international partnerships.
            </p>

            <p>
              The security of the Red Sea, the Gulf of Aden and international
              maritime routes is a shared concern. Eritrea can contribute
              through responsible diplomacy and cooperation with regional and
              international partners.
            </p>

            <p>
              This relationship should strengthen regional cooperation rather
              than create new divisions or turn Eritrean territory into an
              instrument of confrontation.
            </p>

            <Link
              href="/foreign-policy/israel"
              className="inline-flex items-center gap-3 border-b border-[#c9a45c] pb-2 text-sm font-bold uppercase tracking-[0.15em] text-[#142b45] transition hover:text-[#a9853e]"
            >
              Explore the Israel Partnership
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT WE SEEK */}
      <section className="bg-[#142b45] py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
              12 / The Way Forward
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              What ANM Seeks from the United States
            </h2>
          </div>

          <div className="space-y-0">
            {[
              "Support for a peaceful and orderly democratic transition in Eritrea.",
              "Constructive diplomatic engagement that respects Eritrean sovereignty.",
              "Economic partnerships that encourage investment, industrialization and job creation.",
              "Cooperation in education, science, technology and institutional development.",
              "Practical collaboration in maritime security and regional stability.",
              "Support for environmental restoration, sustainable energy and climate resilience.",
              "Policies that distinguish between the Eritrean people and the actions of their government.",
            ].map((item, index) => (
              <div
                key={item}
                className="flex gap-6 border-b border-white/20 py-6 first:border-t"
              >
                <span className="pt-1 text-sm font-bold tracking-widest text-[#c9a45c]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="leading-7 text-white/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="relative overflow-hidden bg-[#101f35] py-28 text-white md:py-36">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-5xl px-6 text-center md:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#c9a45c]">
            13 / A Strategic Partnership for the Future
          </p>

          <h2 className="mt-8 text-4xl font-semibold leading-tight md:text-6xl">
            A Stronger Partnership.
            <span className="mt-2 block text-[#c9a45c]">
              A More Prosperous Eritrea.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/70">
            The future of U.S.–Eritrea relations should not be held hostage
            by the political choices of the present. A democratic, peaceful
            and economically productive Eritrea can become a constructive
            American partner — contributing to regional stability, secure
            maritime routes, international cooperation and shared prosperity.
          </p>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            Our objective is a relationship founded on mutual respect,
            national sovereignty, human dignity and practical cooperation.
            A partnership that serves the interests of both peoples and
            contributes to a more stable Red Sea region.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/foreign-policy"
              className="inline-flex min-h-14 items-center justify-center border border-[#c9a45c] bg-[#c9a45c] px-8 text-sm font-bold uppercase tracking-[0.15em] text-[#142b45] transition hover:bg-transparent hover:text-[#c9a45c]"
            >
              Explore All Partnerships
            </Link>

            <Link
              href="/about"
              className="inline-flex min-h-14 items-center justify-center border border-white/35 px-8 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
            >
              About ANM
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
