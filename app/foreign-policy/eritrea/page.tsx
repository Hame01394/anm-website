
import Image from "next/image";
import Link from "next/link";

const strategicPriorities = [
  {
    number: "01",
    title: "Red Sea Security",
    text: "Protecting freedom of navigation, maritime commerce, port infrastructure and the security of one of the world's most important international waterways.",
  },
  {
    number: "02",
    title: "Regional Stability",
    text: "Supporting peaceful relations among Red Sea states, respecting sovereignty and preventing regional conflicts from spreading across borders.",
  },
  {
    number: "03",
    title: "Countering Extremism",
    text: "Strengthening cooperation against violent extremist organizations, transnational militant networks, terrorism and threats to civilian security.",
  },
  {
    number: "04",
    title: "Economic Connectivity",
    text: "Developing ports, transport corridors, trade networks and infrastructure that connect the Red Sea, the Horn of Africa, the Gulf and international markets.",
  },
];

const securityChallenges = [
  {
    number: "01",
    title: "Extremism and Armed Networks",
    text: "The expansion of violent extremist movements and transnational armed networks presents a serious challenge to regional security. The threat is not associated with any religion or population as a whole; it comes from organizations that use violence, intimidation and ideology to undermine states and communities.",
  },
  {
    number: "02",
    title: "Iranian Influence and Houthi Maritime Threats",
    text: "Iran's regional relationships and support for armed partners, including the Houthis in Yemen, have become important factors in Red Sea security. Houthi attacks on commercial shipping demonstrate how conflicts in the wider region can threaten international navigation, trade and the economic interests of coastal states.",
  },
  {
    number: "03",
    title: "Foreign Competition Through Fragile States",
    text: "Regional competition can become especially dangerous when external powers pursue influence through political, military or security relationships with fragile neighboring states and local armed actors. ANM is particularly concerned about the potential for rivalries involving Israel, Turkey and other regional powers to deepen divisions, encourage proxy relationships or turn neighboring territories into arenas of competition. These risks require careful monitoring and evidence-based assessment.",
  },
  {
    number: "04",
    title: "Weak Institutions and Regional Instability",
    text: "Political fragmentation, unresolved conflicts, weak institutions and the proliferation of armed groups create openings for external interference. Sustainable Red Sea security requires accountable governments, peaceful diplomacy and respect for the sovereignty of every country in the region.",
  },
];

const partnershipAreas = [
  {
    title: "Maritime and Coastal Security",
    text: "Cooperation in maritime surveillance, search and rescue, port protection, shipping safety and the prevention of threats to commercial navigation.",
  },
  {
    title: "Defence and Security Institutions",
    text: "Professional, accountable national security institutions, appropriate defence partnerships and cooperation against terrorism and transnational crime.",
  },
  {
    title: "Ports, Trade and Infrastructure",
    text: "Modernizing Massawa and Assab, strengthening logistics, improving transport links and connecting Eritrea to regional and international markets.",
  },
  {
    title: "Technology and Innovation",
    text: "Building partnerships in digital infrastructure, telecommunications, cybersecurity, engineering and advanced technology.",
  },
  {
    title: "Water, Agriculture and Energy",
    text: "Developing water security, modern agriculture, renewable energy, environmental protection and climate resilience.",
  },
  {
    title: "Education and Human Development",
    text: "Expanding education, research, healthcare, professional training and international exchange to develop Eritrea's human potential.",
  },
];

const partnershipPrinciples = [
  "Respect for Eritrea's sovereignty and territorial integrity.",
  "Mutual benefit and equality among international partners.",
  "No use of Eritrean territory to threaten neighboring countries.",
  "No proxy conflicts, foreign interference or support for destabilizing armed groups.",
  "Peaceful settlement of disputes and respect for international law.",
  "Transparent agreements that serve the long-term interests of the Eritrean people.",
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
    <div className="mb-7 max-w-3xl">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#a88642]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#142b45] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function EritreaPartnershipPage() {
  return (
    <main className="bg-white text-[#142b45]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#142b45] text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/eritrea-strategic-map.png"
            alt="Map illustrating Eritrea's strategic position along the Red Sea"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-[#142b45]/85" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:py-20">
          <div>
            <Link
              href="/foreign-policy"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-[#c9a45c]"
            >
              <span aria-hidden="true">←</span>
              Back to International Partnerships
            </Link>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#c9a45c]">
              National Strategic Importance
            </p>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Eritrea:
              <span className="mt-2 block text-[#c9a45c]">
                A Strategic Anchor of the Red Sea
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Eritrea's geography, maritime position and national potential
              give it an important role in the future security, stability and
              economic development of the Red Sea and the wider region.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#red-sea-importance"
                className="bg-[#c9a45c] px-6 py-3 text-sm font-bold text-[#142b45] transition hover:bg-white"
              >
                Explore Eritrea's Strategic Role
              </a>
              <a
                href="#future-partnership"
                className="border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
              >
                Our Partnership Vision
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[5/4]">
              <Image
                src="/images/eritrea-strategic-map.png"
                alt="Eritrea and its strategic position on the Red Sea"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
            <p className="mt-2 text-center text-xs uppercase tracking-[0.18em] text-white/60">
              Eritrea • The Red Sea • The Horn of Africa
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        id="red-sea-importance"
        className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16"
      >
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a88642]">
              01 / Strategic Geography
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#142b45] sm:text-4xl">
              Our Geography Is a National Asset and an International
              Responsibility
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
            <p>
              Eritrea occupies a strategically important position along the
              western coast of the Red Sea, facing the Arabian Peninsula and
              situated near the Bab el-Mandeb gateway to the Gulf of Aden and
              the Indian Ocean.
            </p>
            <p>
              The Red Sea is a vital international maritime corridor connecting
              Europe, the Mediterranean, the Middle East, East Africa and Asia.
              Its security affects global trade, energy transportation,
              commercial shipping and the economic interests of countries far
              beyond the region.
            </p>
            <p>
              Eritrea's extensive coastline, islands and ports, including
              Massawa and Assab, give the country significant maritime and
              economic potential. Eritrea does not control the Bab el-Mandeb,
              but its proximity to this strategic passage gives it an
              important stake in the security of the wider maritime corridor.
            </p>
            <p className="font-semibold text-[#142b45]">
              A secure, peaceful and economically developing Eritrea can be a
              valuable partner in protecting the Red Sea as an international
              corridor of commerce, cooperation and stability.
            </p>
          </div>
        </div>
      </section>

      {/* STRATEGIC ROLE */}
      <section className="border-y border-slate-200 bg-[#f8f5ed]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <SectionHeading
            eyebrow="02 / Why Eritrea Matters"
            title="A Country at the Centre of Red Sea Security"
            description="Eritrea's strategic importance extends beyond its coastline. Its future stability and development can contribute to the security and prosperity of the entire Red Sea region."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {strategicPriorities.map((item) => (
              <article
                key={item.number}
                className="border-t-2 border-[#c9a45c] bg-white p-5"
              >
                <p className="text-sm font-bold tracking-widest text-[#a88642]">
                  {item.number}
                </p>
                <h3 className="mt-4 text-lg font-bold text-[#142b45]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORICAL ROLE */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a88642]">
              03 / Historical Significance
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#142b45] sm:text-4xl">
              Eritrea's Historical Place in Western Strategic Interests
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
            <p>
              Eritrea's location has made it strategically significant to
              international powers for generations. Its position between the
              Red Sea, the Middle East and the Horn of Africa has connected
              the country to major developments in maritime trade, diplomacy
              and international security.
            </p>
            <p>
              During the Cold War, Asmara's Kagnew Station became an important
              United States communications facility, reflecting the strategic
              value that Western governments attached to the territory.
              This historical role took place before Eritrea regained
              independence and should be understood in the context of the
              political arrangements of that period.
            </p>
            <p>
              Eritrea's history demonstrates that the country's geography
              has long mattered to Western and international security
              interests. But the future relationship must be different:
              based on an independent Eritrean state, equal partnership,
              mutual respect and the national interests of the Eritrean
              people.
            </p>
            <p className="font-semibold text-[#142b45]">
              Eritrea should not be treated as an outpost or instrument of
              another power. It should be recognized as a sovereign partner
              whose strategic contribution is built on its own national
              interests.
            </p>
          </div>
        </div>
      </section>

      {/* SECURITY CHALLENGES */}
      <section className="bg-[#142b45] text-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <SectionHeading
            eyebrow="04 / Regional Security Environment"
            title="The Threats Facing the Red Sea and the Horn of Africa"
            description="The region faces interconnected security challenges. Eritrea's future foreign policy must be realistic, independent and prepared to address threats without becoming part of other countries' rivalries."
          />

          <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {securityChallenges.map((item) => (
              <article
                key={item.number}
                className="border-t border-white/20 pt-5"
              >
                <p className="text-sm font-bold tracking-widest text-[#c9a45c]">
                  {item.number}
                </p>
                <h3 className="mt-3 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#c9a45c] bg-white/5 p-5 sm:p-7">
            <h3 className="text-lg font-bold text-[#c9a45c]">
              A Clear Distinction
            </h3>
            <p className="mt-2 text-sm leading-7 text-white/75">
              ANM distinguishes between governments, religious communities
              and violent organizations. Islam is not a security threat.
              The concern is violent extremism, terrorism, armed
              organizations and the use of ideology to justify violence.
              Likewise, concerns about foreign proxy relationships must be
              evaluated through credible evidence rather than assumptions
              about entire countries or peoples.
            </p>
          </div>
        </div>
      </section>

      {/* REGIONAL STABILITY */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a88642]">
              05 / Eritrea's Regional Responsibility
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#142b45] sm:text-4xl">
              Stability Must Begin with a Sovereign and Peaceful Eritrea
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
            <p>
              Eritrea has an opportunity to become a dependable and
              constructive anchor of Red Sea stability. Its strategic
              position, national identity and potential for peaceful
              cooperation can make it an important contributor to regional
              security.
            </p>
            <p>
              ANM believes that a peaceful Eritrea must maintain constructive
              relations with its neighbors, avoid unnecessary regional
              confrontations and reject the use of its territory for
              aggression against other states.
            </p>
            <p>
              The stability of the region cannot be secured through
              militarization alone. It requires legitimate institutions,
              accountable leadership, economic opportunity, respect for
              sovereignty and confidence among neighboring countries.
            </p>
            <p className="font-semibold text-[#142b45]">
              Our objective is not to dominate the Red Sea, but to help make
              it a secure maritime space where coastal states and
              international partners can prosper together.
            </p>
          </div>
        </div>
      </section>

      {/* FUTURE PARTNERSHIP */}
      <section
        id="future-partnership"
        className="bg-[#f8f5ed] border-y border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <SectionHeading
            eyebrow="06 / ANM Foreign-Policy Vision"
            title="Building Strategic Partnerships for Eritrea's Future"
            description="ANM envisions an independent Eritrea that develops balanced and mutually beneficial relationships with the United States, Israel, European countries, Gulf states, India, Japan, Australia, South Korea and other international partners."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipAreas.map((item, index) => (
              <article
                key={item.title}
                className="border border-slate-200 bg-white p-5"
              >
                <p className="text-xs font-bold tracking-widest text-[#a88642]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg font-bold text-[#142b45]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP PRINCIPLES */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a88642]">
              07 / Principles of Cooperation
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#142b45] sm:text-4xl">
              Partnership Without Dependency
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Eritrea must engage internationally from a position of
              sovereignty and national confidence. Our partnerships should
              strengthen the country rather than make it dependent on
              competing foreign powers.
            </p>
          </div>

          <div className="space-y-3">
            {partnershipPrinciples.map((principle, index) => (
              <div
                key={principle}
                className="flex gap-4 border-b border-slate-200 pb-3"
              >
                <span className="text-sm font-bold text-[#a88642]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-6 text-slate-700">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#142b45] text-white">
        <div className="mx-auto max-w-5xl px-5 py-14 text-center sm:px-8 md:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c9a45c]">
            Eritrea's Strategic Future
          </p>

          <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            A Sovereign Eritrea.
            <span className="block text-[#c9a45c]">
              A Secure Red Sea.
            </span>
            A Prosperous Region.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Eritrea's future must be defined by peace, national dignity,
            economic development and constructive international engagement.
            Its strategic geography should become a source of opportunity
            for the Eritrean people and stability for the wider region.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/foreign-policy"
              className="bg-[#c9a45c] px-7 py-3 text-sm font-bold text-[#142b45] transition hover:bg-white"
            >
              Explore All Partnerships
            </Link>
            <Link
              href="/about"
              className="border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
            >
              About ANM
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
