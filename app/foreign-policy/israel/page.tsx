
import Image from "next/image";
import Link from "next/link";

const partnershipSections = [
  {
    number: "01",
    eyebrow: "Historical Relations",
    title: "A Relationship to Rebuild",
    introduction:
      "Eritrea and Israel established diplomatic relations in 1993, creating an opportunity for cooperation between two countries with important interests in the Red Sea region. ANM believes that a new political chapter offers an opportunity to rebuild and expand this relationship.",
    paragraphs: [
      {
        title: "Diplomatic Relations Since 1993",
        text: "Eritrea and Israel established diplomatic relations in the early years of Eritrean independence. Their relationship initially developed through diplomatic engagement and cooperation in areas including agriculture, healthcare and development.",
      },
      {
        title: "A Period of Deterioration",
        text: "Relations became increasingly strained following the 1998 Eritrea–Ethiopia war, disagreements over regional policy and the subsequent challenges surrounding Eritrean migration to Israel. These developments created distance between the two countries and their societies.",
      },
      {
        title: "A New Political Opportunity",
        text: "ANM believes that a future democratic Eritrea can establish a new foundation for bilateral relations: one based on mutual respect, transparent diplomacy, national sovereignty and practical cooperation.",
      },
      {
        title: "Beyond Diplomatic Relations",
        text: "A meaningful relationship should extend beyond government-to-government contact. It should include universities, businesses, research institutions, civil society, cultural organisations and direct engagement between Eritreans and Israelis.",
      },
    ],
  },
  {
    number: "02",
    eyebrow: "Geopolitical Importance",
    title: "Why Eritrea Matters to Israel",
    introduction:
      "Eritrea's geographical position, its Red Sea coastline and its proximity to the Bab el-Mandeb Strait place it at the intersection of important international maritime, economic and security interests.",
    paragraphs: [
      {
        title: "The Red Sea and Bab el-Mandeb",
        text: "The Red Sea connects the Mediterranean to the Indian Ocean through the Suez Canal and Bab el-Mandeb. These maritime routes are vital to international trade, energy transportation and the economic security of countries across several regions. Eritrea's location along the western Red Sea offers important opportunities for regional cooperation.",
      },
      {
        title: "Maritime Security and Freedom of Navigation",
        text: "Instability in the Red Sea and Gulf of Aden demonstrates the importance of protecting international shipping and maintaining safe maritime corridors. A stable Eritrea could become a constructive partner in maritime awareness, port development, information exchange and regional security dialogue.",
      },
      {
        title: "The Horn of Africa and Middle East",
        text: "Developments in Ethiopia, Sudan, Yemen and the wider Horn of Africa have direct implications for the Red Sea. Eritrea can contribute to regional stability through responsible diplomacy, peaceful relations with its neighbours and cooperation with regional and international partners.",
      },
      {
        title: "A Changing Global Order",
        text: "The growing international competition involving the United States, China and other major powers has increased the strategic importance of the Red Sea and Indo-Pacific. ANM sees an opportunity for Eritrea and Israel to develop constructive cooperation with the United States, India, Japan, European countries and Gulf partners while maintaining an independent and balanced foreign policy.",
      },
    ],
  },
  {
    number: "03",
    eyebrow: "Mutual Strategic Value",
    title: "What Eritrea Can Offer Israel",
    introduction:
      "A democratic and internationally connected Eritrea could become a valuable partner for Israel through its geography, regional relationships, economic potential and the connections between the two societies.",
    paragraphs: [
      {
        title: "A Strategic Red Sea Partnership",
        text: "Eritrea's coastline offers opportunities for maritime cooperation, international shipping, port infrastructure and regional connectivity. A constructive partnership could contribute to the security and economic development of the wider Red Sea region.",
      },
      {
        title: "Regional Dialogue and Cooperation",
        text: "Eritrea's location creates opportunities to facilitate constructive engagement between Israel and countries across the Horn of Africa and the Red Sea. ANM sees potential for cooperation involving Gulf countries, Egypt and other regional partners on shared economic and security interests.",
      },
      {
        title: "Connections with African Countries",
        text: "A democratic Eritrea could help expand Israel's engagement with the Horn of Africa and wider African continent through diplomatic relations, trade, technology partnerships, education and institutional cooperation.",
      },
      {
        title: "People-to-People Relations",
        text: "Eritreans living in Israel, including asylum seekers and members of the wider diaspora, represent an important human connection between the two societies. Their experiences, skills and relationships can contribute to greater mutual understanding and future cooperation.",
      },
      {
        title: "Economic and Investment Potential",
        text: "Eritrea's natural resources, coastline, agricultural potential and strategic location create opportunities for responsible investment and commercial partnerships. A stable political and legal environment would help translate this potential into productive economic relationships.",
      },
    ],
  },
  {
    number: "04",
    eyebrow: "National Development",
    title: "What We Seek from Israel",
    introduction:
      "ANM seeks a practical partnership that supports Eritrea's economic transformation, strengthens national institutions and develops the knowledge and capabilities required for a prosperous future.",
    paragraphs: [
      {
        title: "Agriculture and Water Security",
        text: "Cooperation in drip irrigation, water conservation, desalination, agricultural research, greenhouse technology and efficient management of natural resources can help strengthen food production and rural development.",
      },
      {
        title: "Technology and Digital Transformation",
        text: "ANM seeks access to expertise in digital infrastructure, communications, cybersecurity, artificial intelligence, innovation and modern public-service systems to support the development of a connected and technologically capable economy.",
      },
      {
        title: "Industrialization and Infrastructure",
        text: "Technical knowledge, investment and industrial partnerships can support manufacturing, engineering, transportation, energy, port infrastructure and the development of productive national industries.",
      },
      {
        title: "Healthcare and Medical Innovation",
        text: "Partnerships in medical training, hospital development, healthcare technology, pharmaceutical production, research and public health can help establish a modern and accessible national healthcare system.",
      },
      {
        title: "Education and Research",
        text: "University partnerships, scholarships, scientific research, vocational training and professional exchanges can help develop the skilled workforce and institutional expertise required for national development.",
      },
      {
        title: "Trade, Investment and Enterprise",
        text: "ANM welcomes responsible Israeli investment, joint ventures, entrepreneurship and private-sector partnerships that encourage job creation, technology transfer and long-term economic growth.",
      },
      {
        title: "Regional and International Cooperation",
        text: "A future Eritrea and Israel could develop constructive diplomatic engagement through international institutions and regional partnerships, supporting peaceful cooperation, freedom of navigation and shared development priorities.",
      },
    ],
  },
];

function SectionHeading({
  number,
  eyebrow,
  title,
  introduction,
}: {
  number: string;
  eyebrow: string;
  title: string;
  introduction: string;
}) {
  return (
    <div className="mb-10 max-w-4xl">
      <div className="flex items-center gap-4">
        <span className="text-4xl font-extrabold text-[#c9a45c]">
          {number}
        </span>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a77d32]">
          {eyebrow}
        </p>
      </div>

      <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142b45] sm:text-4xl">
        {title}
      </h2>

      <div className="my-5 h-1 w-14 bg-[#c9a45c]" />

      <p className="text-sm leading-8 text-[#526174] sm:text-base">
        {introduction}
      </p>
    </div>
  );
}

export default function IsraelPartnershipPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#142b45] px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="absolute right-0 top-0 h-full w-1/3 border-l border-white/5" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/foreign-policy"
            className="mb-12 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-white/65 transition-colors hover:text-[#c9a45c]"
          >
            <span>←</span>
            International Partnerships
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
                01 / International Partnerships
              </p>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
                A Strategic Partnership with Israel
              </h1>

              <div className="my-7 h-1 w-16 bg-[#c9a45c]" />

              <p className="max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
                A forward-looking relationship built on strategic geography,
                regional stability, economic development, technological
                cooperation and lasting connections between the Israeli and
                Eritrean peoples.
              </p>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-[#c9a45c] sm:text-sm">
                Red Sea · Regional Security · Technology · Development
              </p>
            </div>

            <div className="relative h-[220px] overflow-hidden bg-white/5 sm:h-[300px] lg:h-[340px]">
              <Image
                src="/images/israel-partnership.jpg"
                alt="Israel partnership"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a77d32]">
            A Long-Term Strategic Vision
          </p>

          <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#142b45] sm:text-4xl">
            From Diplomatic Relations to Strategic Partnership
          </h2>

          <div className="my-6 h-1 w-14 bg-[#c9a45c]" />

          <p className="text-sm leading-8 text-[#526174] sm:text-base sm:leading-9">
            Eritrea and Israel share an important geographical connection
            through the Red Sea and its surrounding region. Their diplomatic
            relationship, established in 1993, provides a historical
            foundation on which a new chapter of cooperation can be built.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#526174] sm:text-base sm:leading-9">
            ANM envisions a future democratic Eritrea that engages Israel as
            a sovereign and responsible partner. This relationship should
            advance mutual interests while contributing to regional
            stability, economic opportunity, technological development and
            stronger relations between the two peoples.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#526174] sm:text-base sm:leading-9">
            Our vision extends beyond short-term political considerations.
            It is about building a durable partnership based on mutual
            respect, peaceful cooperation, institutional development and
            shared long-term interests.
          </p>
        </div>
      </section>

      {/* STRATEGIC SECTIONS */}
      {partnershipSections.map((section, index) => (
        <section
          key={section.number}
          className={
            index % 2 === 0
              ? "bg-[#f8f5ed] px-5 py-16 sm:px-8 sm:py-24"
              : "bg-white px-5 py-16 sm:px-8 sm:py-24"
          }
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              number={section.number}
              eyebrow={section.eyebrow}
              title={section.title}
              introduction={section.introduction}
            />

            <div className="grid gap-0 md:grid-cols-2">
              {section.paragraphs.map((item, itemIndex) => (
                <article
                  key={item.title}
                  className="border-t border-[#142b45]/15 py-7 md:px-7 md:py-9 first:md:pl-0 [&:nth-child(odd)]:md:border-r [&:nth-child(even)]:md:pr-0"
                >
                  <div className="flex items-start gap-4">
                    <span className="shrink-0 text-lg font-extrabold text-[#c9a45c]">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3 className="text-lg font-extrabold leading-snug text-[#142b45] sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-sm leading-8 text-[#526174] sm:text-base">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* PEOPLE-TO-PEOPLE OPPORTUNITY */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a77d32]">
              A Human Connection
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142b45] sm:text-4xl">
              The Eritrean Community in Israel
            </h2>

            <div className="my-6 h-1 w-14 bg-[#c9a45c]" />

            <p className="text-sm leading-8 text-[#526174] sm:text-base">
              The Eritrean community in Israel is an important part of the
              relationship between the two societies. Its experiences,
              contributions and aspirations deserve recognition and
              constructive engagement.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#526174] sm:text-base">
              ANM believes that a stronger relationship must begin with
              respect for human dignity and fundamental rights. Humane
              treatment, fair legal processes, educational opportunities
              and meaningful social engagement can help build trust between
              Eritreans and Israelis.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#526174] sm:text-base">
              The community can also contribute to future relations through
              cultural exchange, professional networks, entrepreneurship
              and connections with families and communities in Eritrea.
            </p>
          </div>

          <div className="relative min-h-[280px] overflow-hidden bg-[#142b45] sm:min-h-[380px]">
            <Image
              src="/images/israel-partnership.jpg"
              alt="Eritrea and Israel partnership"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SHARED OPPORTUNITY */}
      <section className="bg-[#142b45] px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c9a45c]">
            05 / Our Shared Opportunity
          </p>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            A New Chapter in Eritrea–Israel Relations.
          </h2>

          <div className="mx-auto my-8 h-1 w-14 bg-[#c9a45c]" />

          <p className="text-sm leading-8 text-white/80 sm:text-lg sm:leading-9">
            ANM seeks a forward-looking relationship between Israel and a
            future democratic Eritrea: one that advances regional stability,
            protects shared maritime interests, creates economic opportunity,
            strengthens technological capabilities and builds lasting
            connections between the two peoples.
          </p>

          <p className="mt-6 text-sm leading-8 text-white/70 sm:text-base">
            The opportunity is to move beyond limited diplomatic engagement
            and establish a partnership grounded in sovereignty, mutual
            respect, peaceful cooperation and long-term prosperity.
          </p>
        </div>
      </section>

      {/* CLOSING / NAVIGATION */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a77d32]">
              International Partnerships
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-[#142b45] sm:text-3xl">
              Explore Our International Vision
            </h2>
          </div>

          <Link
            href="/foreign-policy"
            className="inline-flex w-fit items-center gap-4 border border-[#142b45] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#142b45] transition-colors hover:bg-[#142b45] hover:text-white"
          >
            All Partnerships
            <span className="text-lg text-[#c9a45c]">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
