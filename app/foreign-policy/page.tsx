
const partnerships = [
  {
    number: "01",
    country: "ISRAEL",
    heading: "A Strategic National-Security Partnership",
    paragraphs: [
      "Israel occupies a central place in ANM's foreign-policy vision. The security of the future Tigrinya nation-state is inseparable from the security and stability of the Red Sea and its surrounding maritime routes.",
      "Our vision is to build a close strategic relationship with Israel, grounded in shared Abrahamic heritage, overlapping security interests and long-term cooperation.",
      "A future democratic Eritrea can become a strategic partner on the western shore of the Red Sea, contributing to maritime security, freedom of navigation and regional stability.",
    ],
    priorities:
      "National security · Maritime cooperation · Intelligence cooperation · Advanced technology · Agriculture · Water security · Healthcare · Industrial development.",
  },
  {
    number: "02",
    country: "UNITED STATES",
    heading: "Strategic Security and Economic Transformation",
    paragraphs: [
      "The United States is an essential partner in building a secure, sovereign and prosperous Eritrea. ANM seeks a strong relationship based on shared strategic interests, democratic principles, economic cooperation and regional stability.",
    ],
    priorities:
      "Security cooperation · Investment · Technology · Education · Infrastructure · Trade and market access.",
  },
  {
    number: "03",
    country: "GULF STATES",
    heading: "Investment, Connectivity and Regional Prosperity",
    paragraphs: [
      "Eritrea's location across the Red Sea from the Arabian Peninsula creates exceptional opportunities for economic and strategic cooperation with Gulf states.",
      "ANM envisions partnerships that connect Eritrea to regional investment, logistics, energy, infrastructure and trade networks.",
    ],
    priorities:
      "Ports · Logistics · Energy · Agriculture · Tourism · Infrastructure · Investment.",
  },
  {
    number: "04",
    country: "WESTERN DEMOCRACIES",
    heading: "Institutions, Technology and Development",
    paragraphs: [
      "ANM seeks constructive partnerships with European democracies and other Western nations to support institutional development, technological advancement and economic modernization.",
    ],
    priorities:
      "Industrial technology · Higher education · Healthcare · Research · Renewable energy · Water management · Institutional expertise.",
  },
  {
    number: "05",
    country: "INDIA, JAPAN, AUSTRALIA AND SOUTH KOREA",
    heading: "Industrialization, Innovation and Technical Expertise",
    paragraphs: [
      "India and Japan offer valuable experience in manufacturing, engineering, infrastructure, technology and large-scale economic development.",
      "ANM seeks partnerships that transfer knowledge, develop local capabilities and establish a productive industrial economy.",
    ],
    priorities:
      "Manufacturing · Engineering · Pharmaceuticals · Digital technology · Infrastructure · Technical education.",
  },
];

const strategicValue = [
  {
    title: "Strategic geography",
    description:
      "A position along one of the world's most important maritime corridors, connecting the Red Sea to the Indian Ocean through Bab el-Mandab.",
  },
  {
    title: "Maritime potential",
    description:
      "Access to the Red Sea coastline, ports and surrounding islands.",
  },
  {
    title: "Regional security",
    description:
      "The potential to become a responsible partner in maritime security and freedom of navigation.",
  },
  {
    title: "Human potential",
    description:
      "A young population with the capacity to build a productive, skilled and modern economy.",
  },
  {
    title: "Historical connections",
    description:
      "A distinctive African civilization with deep historical, cultural and religious connections across the Red Sea and Mediterranean world.",
  },
];

const partnerNeeds = [
  "Investment capital to rebuild the national economy.",
  "Advanced technology and industrial know-how.",
  "Access to international markets and global supply chains.",
  "Expertise in manufacturing, engineering and infrastructure.",
  "Agricultural innovation and modern water-management systems.",
  "Renewable energy to overcome energy constraints.",
  "Environmental technology to combat desertification, water scarcity and land degradation.",
  "Education, research and professional training.",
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
    <div className="mb-8 max-w-3xl sm:mb-12">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a77d32] sm:text-xs">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#142b45] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      <div className="my-4 h-1 w-12 bg-[#c9a45c]" />
      {description && (
        <p className="text-sm leading-7 text-[#526174] sm:text-base sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}

export default function ForeignPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#142b45] px-5 py-20 text-white sm:px-8 sm:py-28 lg:py-32">
        <div className="absolute right-0 top-0 h-full w-1/3 border-l border-white/5" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#c9a45c] sm:text-sm">
            Aga'azian National Movement
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
            ANM Foreign Policy
          </h1>
          <p className="mt-5 text-lg font-semibold text-[#c9a45c] sm:text-2xl">
            Strategic Alliances. National Security. Economic Transformation.
          </p>
          <div className="my-7 h-1 w-16 bg-[#c9a45c]" />
          <p className="max-w-3xl text-sm leading-7 text-white/80 sm:text-lg sm:leading-9">
            The Agazian National Movement envisions a sovereign, democratic
            and internationally engaged Eritrea: a stable partner in the
            Red Sea region, committed to regional security, peaceful
            cooperation and economic development.
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
            Our foreign policy will be guided by national interest,
            strategic independence, mutual respect and partnerships that
            advance the security and prosperity of the Tigrinya nation.
          </p>
        </div>
      </section>

      {/* STRATEGIC PARTNERSHIPS */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="International Engagement"
            title="Strategic Partnerships"
            description="ANM seeks constructive international relationships that strengthen national security, expand economic opportunity and support Eritrea's long-term development."
          />

          <div className="space-y-5">
            {partnerships.map((partner) => (
              <article
                key={partner.number}
                className="grid gap-5 border border-[#142b45]/10 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[100px_1fr] lg:gap-8"
              >
                <div>
                  <span className="text-3xl font-extrabold text-[#c9a45c] sm:text-4xl">
                    {partner.number}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a77d32]">
                    {partner.country}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-[#142b45] sm:text-2xl">
                    {partner.heading}
                  </h3>

                  <div className="mt-4 space-y-3">
                    {partner.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-7 text-[#526174] sm:text-base sm:leading-8"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-5 border-l-4 border-[#c9a45c] bg-[#f8f5ed] px-4 py-4">
                    <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#142b45]">
                      Priority Areas
                    </p>
                    <p className="text-sm leading-7 text-[#526174]">
                      {partner.priorities}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC VALUE */}
      <section className="bg-white px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="National Assets"
            title="The Strategic Value of Eritrea"
            description="What Eritrea brings to its international partners."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {strategicValue.map((item, index) => (
              <article
                key={item.title}
                className="border-t-4 border-[#c9a45c] bg-[#f8f5ed] p-5 sm:p-7"
              >
                <span className="text-2xl font-extrabold text-[#c9a45c]">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#142b45]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#526174]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT ERITREA NEEDS */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Development Priorities"
              title="What Eritrea Needs"
              description="From strategic partners."
            />
            <p className="text-sm leading-7 text-[#526174] sm:text-base sm:leading-8">
              International cooperation should translate into practical
              capabilities, productive investment and opportunities that
              benefit the people and strengthen the national economy.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {partnerNeeds.map((need, index) => (
              <div
                key={need}
                className="flex gap-3 border border-[#142b45]/10 bg-white p-4"
              >
                <span className="shrink-0 text-sm font-extrabold text-[#c9a45c]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-6 text-[#394b5e]">{need}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOREIGN POLICY DOCTRINE */}
      <section className="bg-[#142b45] px-5 py-16 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c9a45c] sm:text-sm">
            ANM's Foreign-Policy Doctrine
          </p>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Strategic Independence. International Cooperation. National Interest.
          </h2>
          <div className="mx-auto my-7 h-1 w-14 bg-[#c9a45c]" />

          <p className="text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
            ANM believes that Eritrea's future must be built on a clear
            understanding of its strategic position and national interests.
          </p>

          <p className="mt-5 text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
            We will pursue partnerships without surrendering national
            sovereignty, build alliances without becoming dependent on
            any single power, and engage internationally from a position
            of mutual respect.
          </p>

          <p className="mt-5 text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
            Our objective is to transform Eritrea from an isolated and
            impoverished country into a secure, productive and
            internationally connected nation.
          </p>
        </div>
      </section>

      {/* CLOSING STATEMENT */}
      <section className="bg-[#f8f5ed] px-5 py-16 text-center sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a77d32] sm:text-sm">
            Aga'azian National Movement
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142b45] sm:text-5xl lg:text-6xl">
            A Strategic Nation.
            <span className="block text-[#a77d32]">A Prosperous Future.</span>
          </h2>
          <div className="mx-auto my-7 h-1 w-14 bg-[#c9a45c]" />
          <p className="text-base font-semibold leading-8 text-[#394b5e] sm:text-xl sm:leading-9">
            The Red Sea is our geography. Our people are our greatest
            asset. Strategic partnerships are a pathway to national
            transformation.
          </p>
        </div>
      </section>
    </main>
  );
}
