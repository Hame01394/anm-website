
import Image from "next/image";
import Link from "next/link";

const countries = [
  {
    number: "01",
    name: "India",
    focus: "Trade, technology, pharmaceuticals and education",
    description:
      "Explore cooperation in digital services, industrial development, healthcare, pharmaceuticals, agriculture, education and commercial exchange.",
  },
  {
    number: "02",
    name: "Japan",
    focus: "Infrastructure, engineering and industrial innovation",
    description:
      "Develop opportunities in infrastructure, engineering, advanced manufacturing, technical training, renewable energy and sustainable urban development.",
  },
  {
    number: "03",
    name: "Australia",
    focus: "Mining, agriculture, education and maritime cooperation",
    description:
      "Explore partnerships in responsible resource development, agricultural innovation, water management, vocational education and maritime security.",
  },
  {
    number: "04",
    name: "South Korea",
    focus: "Technology, manufacturing and digital transformation",
    description:
      "Encourage cooperation in electronics, advanced manufacturing, digital infrastructure, skills development, research and technology transfer.",
  },
];

const priorities = [
  {
    number: "01",
    title: "Red Sea Maritime Security",
    description:
      "Promote maritime safety, freedom of navigation, secure shipping routes and practical cooperation that supports stability across the Red Sea and the wider Indian Ocean.",
  },
  {
    number: "02",
    title: "Ports and Logistics",
    description:
      "Explore investment and technical cooperation to modernise port facilities, improve logistics networks and strengthen Eritrea's role in regional and international trade.",
  },
  {
    number: "03",
    title: "Industrial Development",
    description:
      "Support manufacturing, industrial skills, technology transfer and productive enterprises that create employment and strengthen the national economy.",
  },
  {
    number: "04",
    title: "Digital Transformation",
    description:
      "Develop digital infrastructure, telecommunications, digital public services, innovation ecosystems and technical education.",
  },
  {
    number: "05",
    title: "Agriculture and Water",
    description:
      "Encourage modern agricultural methods, irrigation systems, water conservation, food processing and climate-resilient farming.",
  },
  {
    number: "06",
    title: "Education and Research",
    description:
      "Expand scholarships, university partnerships, technical training, scientific research and professional exchange programmes.",
  },
];

export default function AsiaPacificPartnershipPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative min-h-[580px] overflow-hidden bg-[#142b45] text-white">
        <Image
          src="/images/asian-partnership.jpg"
          alt="Asia-Pacific flags representing prospective international partnerships"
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
              05 / INTERNATIONAL PARTNERSHIPS
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Asia-Pacific
            </h1>

            <div className="my-8 h-1 w-24 bg-[#c9a45c]" />

            <h2 className="max-w-3xl text-2xl font-medium leading-relaxed text-white/90 md:text-3xl">
              A Partnership for Red Sea Security, Technology and Trade
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Building stronger connections with India, Japan, Australia and
              South Korea through maritime cooperation, industrial development
              and technological exchange.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
            <span>Maritime Security</span>
            <span>Technology</span>
            <span>Trade</span>
            <span>Industry</span>
            <span>Education</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-20 lg:py-28">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
            Looking East
          </p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Connecting Eritrea to the Asia-Pacific region.
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-[#142b45]/75 md:text-lg">
          <p>
            The Asia-Pacific region includes some of the world&apos;s most
            dynamic economies and important centres of manufacturing,
            technology, trade and innovation. For Eritrea, stronger engagement
            with India, Japan, Australia and South Korea could open new
            opportunities for economic development and international
            cooperation.
          </p>
          <p>
            ANM envisions practical partnerships that connect Eritrea&apos;s
            strategic Red Sea location with the region&apos;s commercial,
            industrial and technological capabilities.
          </p>
          <p>
            These relationships should be developed on the basis of mutual
            benefit, national sovereignty, commercial opportunity and a shared
            commitment to regional stability.
          </p>
        </div>
      </section>

      {/* COUNTRY PARTNERS */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
              Four Key Partners
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Different strengths. Shared opportunities.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#142b45]/65">
              Each country offers distinct areas of potential cooperation that
              could contribute to Eritrea&apos;s long-term development.
            </p>
          </div>

          <div className="grid gap-0 md:grid-cols-2">
            {countries.map((country) => (
              <article
                key={country.number}
                className="border-t border-[#142b45]/15 py-9 md:px-8 md:odd:border-r md:odd:pl-0 md:even:pr-0"
              >
                <span className="text-sm font-bold tracking-widest text-[#b3944c]">
                  {country.number}
                </span>
                <h3 className="mt-4 text-3xl font-bold">{country.name}</h3>
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-[#a88942]">
                  {country.focus}
                </p>
                <p className="mt-5 leading-8 text-[#142b45]/70">
                  {country.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC PRIORITIES */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
            Strategic Areas
          </p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Priorities for long-term cooperation.
          </h2>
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
      </section>

      {/* RED SEA CONNECTION */}
      <section className="bg-[#142b45] py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-20">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d7bd7b]">
              Strategic Geography
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              The Red Sea as a bridge between regions.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-white/75 md:text-lg">
            <p>
              Eritrea&apos;s coastline along the Red Sea places it near one of
              the world&apos;s important maritime corridors, connecting
              commercial routes between Europe, Asia, Africa and the wider
              Indian Ocean.
            </p>
            <p>
              This geography creates opportunities for cooperation with
              Asia-Pacific partners in port development, shipping, maritime
              safety, logistics and international commerce.
            </p>
            <p>
              ANM supports an approach that strengthens freedom of navigation,
              peaceful commercial exchange and regional dialogue. Eritrea
              should be a constructive participant in maritime cooperation,
              while maintaining its independent national interests.
            </p>
          </div>
        </div>
      </section>

      {/* COOPERATION FRAMEWORK */}
      <section className="bg-[#eee9dc] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
              A Balanced Approach
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Partnership without dependence.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-[#142b45]/75 md:text-lg">
            <p>
              ANM&apos;s vision is to diversify Eritrea&apos;s international
              relationships and build partnerships with countries across
              different regions. Cooperation with Asia-Pacific partners should
              strengthen Eritrea&apos;s economic independence, expand its
              international options and create opportunities for its people.
            </p>
            <p>
              The objective is not to align Eritrea exclusively with any
              geopolitical bloc. It is to establish constructive relationships
              that serve the national interest and contribute to a stable,
              interconnected and prosperous region.
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="border-t border-[#142b45]/10 bg-[#f8f5ed] px-6 py-20 text-center md:py-24">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a88942]">
          Eritrea&apos;s Future
        </p>
        <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-5xl">
          Building connections that expand opportunity.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#142b45]/70">
          Through stronger engagement with India, Japan, Australia and South
          Korea, Eritrea can pursue a more connected, innovative and prosperous
          future.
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
