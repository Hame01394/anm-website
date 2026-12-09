
import Image from "next/image";
import Link from "next/link";

const priorities = [
  {
    number: "01",
    title: "Trade and Economic Cooperation",
    description:
      "Develop stronger commercial relations between Eritrea and European markets. Encourage fair trade, responsible investment, private-sector growth and access to international markets.",
  },
  {
    number: "02",
    title: "Infrastructure and Connectivity",
    description:
      "Explore cooperation in transport, ports, logistics, energy and essential infrastructure to strengthen Eritrea's connections with regional and global markets.",
  },
  {
    number: "03",
    title: "Education and Research",
    description:
      "Build academic partnerships, expand scholarships, support vocational training and encourage cooperation between universities, research institutions and technical centres.",
  },
  {
    number: "04",
    title: "Technology and Digital Transformation",
    description:
      "Promote digital infrastructure, innovation, technology transfer and the development of modern public and private services.",
  },
  {
    number: "05",
    title: "Renewable Energy and Environmental Resilience",
    description:
      "Explore cooperation in solar and wind energy, water management, sustainable agriculture and climate adaptation.",
  },
  {
    number: "06",
    title: "Institutional Development",
    description:
      "Support transparent public administration, the rule of law, accountable institutions, professional governance and the protection of fundamental rights.",
  },
];

const principles = [
  "Mutual respect and national sovereignty",
  "Equal partnership and shared economic benefit",
  "Transparency and accountable cooperation",
  "Respect for human rights and the rule of law",
  "Long-term development and regional stability",
];

export default function EuropeanUnionPartnershipPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative min-h-[580px] overflow-hidden bg-[#142b45] text-white">
        <Image
          src="/images/european-union-partnership.jpg"
          alt="European Union flag representing a prospective partnership"
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#142b45] via-[#142b45]/85 to-[#142b45]/35" />

        <div className="relative mx-auto flex min-h-[580px] max-w-[1400px] flex-col justify-between px-6 py-10 md:px-12 lg:px-20">
          <Link
            href="/foreign-policy"
            className="w-fit text-sm font-semibold tracking-wide text-[#d7bd7b] transition hover:text-white"
          >
            ← BACK TO FOREIGN POLICY
          </Link>

          <div className="max-w-4xl pb-12 pt-20">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#d7bd7b]">
              04 / INTERNATIONAL PARTNERSHIPS
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              European Union
            </h1>

            <div className="my-8 h-1 w-24 bg-[#c9a45c]" />

            <h2 className="max-w-3xl text-2xl font-medium leading-relaxed text-white/90 md:text-3xl">
              A Strategic Partnership for Trade, Technology and Sustainable
              Development
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Building a forward-looking relationship based on mutual respect,
              economic opportunity, democratic institutions and shared
              prosperity.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
            <span>Trade</span>
            <span>Investment</span>
            <span>Technology</span>
            <span>Education</span>
            <span>Development</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-20 lg:py-28">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
            A Partnership for the Future
          </p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Connecting Eritrea with European opportunity.
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-[#142b45]/75 md:text-lg">
          <p>
            The European Union represents an important potential partner in
            Eritrea&apos;s future economic transformation. Its experience in
            trade, education, research, technology, infrastructure and
            institutional development offers opportunities for constructive
            cooperation.
          </p>
          <p>
            ANM envisions a relationship that moves beyond short-term
            assistance towards a balanced partnership built around investment,
            knowledge exchange, economic opportunity and the development of
            capable national institutions.
          </p>
          <p>
            A future relationship should be grounded in respect for Eritrea&apos;s
            sovereignty and the rights and aspirations of its people. It should
            also support a stable, prosperous and internationally connected
            Horn of Africa.
          </p>
        </div>
      </section>

      {/* PRIORITIES */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
              Areas of Cooperation
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Priorities for a stronger partnership.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#142b45]/65">
              A future EU–Eritrea relationship could focus on practical areas
              that create opportunities for citizens, businesses and
              institutions.
            </p>
          </div>

          <div className="grid gap-x-12 md:grid-cols-2">
            {priorities.map((item) => (
              <article
                key={item.number}
                className="border-t border-[#142b45]/15 py-9"
              >
                <span className="text-sm font-bold tracking-widest text-[#b3944c]">
                  {item.number}
                </span>
                <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 leading-8 text-[#142b45]/70">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RED SEA */}
      <section className="bg-[#142b45] py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-20">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d7bd7b]">
              Regional Cooperation
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              A stronger relationship with the Red Sea region.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-white/75 md:text-lg">
            <p>
              Eritrea&apos;s position along the Red Sea gives it an important
              place in regional trade and maritime connectivity. Its proximity
              to the Bab el-Mandeb and major international shipping routes
              creates opportunities for constructive engagement with European
              partners.
            </p>
            <p>
              ANM supports cooperation that contributes to maritime safety,
              freedom of navigation, regional dialogue, port development and
              the peaceful movement of goods and people.
            </p>
            <p>
              A stable Red Sea region is a shared interest. Eritrea can
              contribute through responsible diplomacy, regional economic
              integration and cooperation grounded in international law.
            </p>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
              Partnership Framework
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Cooperation built on clear principles.
            </h2>
            <p className="mt-6 leading-8 text-[#142b45]/70">
              ANM&apos;s approach is to establish relationships that serve the
              long-term interests of the Eritrean people while respecting the
              legitimate interests of international partners.
            </p>
          </div>

          <div className="divide-y divide-[#142b45]/15 border-y border-[#142b45]/15">
            {principles.map((principle, index) => (
              <div key={principle} className="flex gap-6 py-6">
                <span className="text-sm font-bold text-[#b3944c]">
                  0{index + 1}
                </span>
                <p className="text-lg font-semibold">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="border-t border-[#142b45]/10 bg-[#eee9dc] px-6 py-20 text-center md:py-24">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
          Eritrea&apos;s Future
        </p>
        <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-5xl">
          Building a relationship that creates lasting opportunity.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#142b45]/70">
          ANM envisions a future in which Eritrea engages with the European
          Union as a sovereign, responsible and constructive partner.
        </p>
        <Link
          href="/foreign-policy"
          className="mt-10 inline-flex border border-[#142b45] px-8 py-4 text-sm font-bold uppercase tracking-wider transition hover:bg-[#142b45] hover:text-white"
        >
          Explore All Partnerships
        </Link>
      </section>
    </main>
  );
}
