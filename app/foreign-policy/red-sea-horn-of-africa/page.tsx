
import Image from "next/image";
import Link from "next/link";

const principles = [
  {
    number: "01",
    title: "Maritime Security",
    text: "Protect freedom of navigation, commercial shipping, seafarers and the peaceful use of the Red Sea and Gulf of Aden through lawful regional cooperation.",
  },
  {
    number: "02",
    title: "Regional Diplomacy",
    text: "Build relations through dialogue, mutual respect, non-interference, respect for sovereignty and peaceful resolution of disputes.",
  },
  {
    number: "03",
    title: "Economic Integration",
    text: "Promote trade, ports, transport corridors, energy cooperation, industrial development and cross-border commercial partnerships.",
  },
  {
    number: "04",
    title: "Shared Development",
    text: "Encourage cooperation in agriculture, water management, healthcare, education, technology, tourism and infrastructure.",
  },
  {
    number: "05",
    title: "Political Stability",
    text: "Support accountable institutions, inclusive governance, civilian protection, human rights and peaceful regional relations.",
  },
];

const regionalPartners = [
  {
    number: "01",
    country: "ERITREA",
    title: "Sovereignty, Stability and Regional Partnership",
    text: "Eritrea's independence and territorial integrity must be respected. A future Eritrean government should pursue constructive relations with its neighbours, develop its ports and coastline, and use its strategic position to support trade, investment and regional stability.",
    priorities: [
      "Protect national sovereignty and internationally recognised borders.",
      "Develop ports, maritime infrastructure and commercial logistics.",
      "Expand trade, investment, fisheries, tourism and energy opportunities.",
      "Build peaceful and mutually beneficial relations with neighbouring countries.",
    ],
  },
  {
    number: "02",
    country: "ETHIOPIA",
    title: "A New Foundation for Eritrea–Ethiopia Relations",
    text: "Eritrea and Ethiopia share history, geography and important economic interests. Their relationship should be based on mutual sovereignty, non-aggression, respect for internationally recognised borders and peaceful cooperation. Ethiopia's federal system provides a constitutional framework intended to recognise the country's diversity, equality and regional self-government. These principles should be respected in regional relations.",
    priorities: [
      "Respect Eritrea's independence and Ethiopia's sovereignty and constitutional order.",
      "Resolve disputes through diplomacy and international law.",
      "Address Ethiopia's maritime and commercial access needs through negotiated agreements.",
      "Develop cross-border trade, transport and infrastructure cooperation.",
      "Reject coercion, territorial claims and support for destabilising armed groups.",
    ],
  },
  {
    number: "03",
    country: "SUDAN",
    title: "Peace, Civilian Protection and Reconstruction",
    text: "Sudan's stability is essential to the security and prosperity of the wider Red Sea region. ANM supports an inclusive, civilian-led political future, the protection of civilians and humanitarian access. Allegations of external military involvement should be examined through credible, independent investigations rather than political assumptions.",
    priorities: [
      "Support an inclusive civilian-led political transition.",
      "Protect civilians and ensure humanitarian access.",
      "Promote accountability for violations by all armed actors.",
      "Prevent arms trafficking and external escalation.",
      "Support reconstruction, economic recovery and regional cooperation.",
    ],
  },
  {
    number: "04",
    country: "EGYPT",
    title: "Strategic Cooperation and Shared Interests",
    text: "Egypt is an important Red Sea and Nile Basin partner. Eritrea and Egypt can develop cooperation in maritime security, trade, agriculture, water management, logistics, education and investment while supporting dialogue on shared regional challenges.",
    priorities: [
      "Strengthen Red Sea and Suez maritime cooperation.",
      "Expand agricultural, commercial and infrastructure partnerships.",
      "Encourage dialogue and cooperation on Nile Basin issues.",
      "Promote investment, education and technology exchange.",
    ],
  },
  {
    number: "05",
    country: "DJIBOUTI",
    title: "Ports, Connectivity and Maritime Cooperation",
    text: "Djibouti's strategic location and established port infrastructure make it an important partner for regional connectivity. Cooperation should prioritise peaceful commercial relations, secure navigation, transport links and the resolution of outstanding disputes through dialogue.",
    priorities: [
      "Strengthen port, shipping and logistics cooperation.",
      "Improve regional transport and trade connectivity.",
      "Support maritime safety and freedom of navigation.",
      "Resolve disputes peacefully and respect territorial integrity.",
    ],
  },
  {
    number: "06",
    country: "SOMALIA",
    title: "Sovereignty, Institution Building and Stability",
    text: "A stable Somalia is important to the security of the Gulf of Aden and the wider Horn of Africa. ANM supports Somalia's sovereignty and territorial integrity, stronger public institutions, inclusive political dialogue and economic recovery.",
    priorities: [
      "Support sovereignty, territorial integrity and accountable institutions.",
      "Promote inclusive governance and peaceful political dialogue.",
      "Strengthen maritime security and lawful action against organised crime.",
      "Expand trade, infrastructure and reconstruction partnerships.",
    ],
  },
  {
    number: "07",
    country: "SOMALILAND",
    title: "Dialogue, Trade and Regional Stability",
    text: "Somaliland has developed distinct de facto self-governing institutions, while its international status remains contested. ANM supports peaceful dialogue, respect for the rights and aspirations of the people concerned, and practical cooperation that contributes to regional stability and prosperity.",
    priorities: [
      "Encourage peaceful dialogue on political status and regional relations.",
      "Explore trade, port, logistics and infrastructure cooperation.",
      "Respect international law and the rights and aspirations of affected communities.",
      "Avoid actions that increase tensions or destabilise the region.",
    ],
  },
  {
    number: "08",
    country: "YEMEN",
    title: "Peaceful Settlement and Secure Maritime Routes",
    text: "Yemen's conflict has consequences for the Red Sea, Gulf of Aden and international shipping. ANM supports a negotiated political settlement, civilian protection, humanitarian assistance and regional efforts to safeguard freedom of navigation.",
    priorities: [
      "Support a sustainable political settlement.",
      "Protect civilians and facilitate humanitarian assistance.",
      "Safeguard international shipping and maritime navigation.",
      "Encourage reconstruction and peaceful regional engagement.",
    ],
  },
];

export default function RedSeaHornOfAfricaPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#101f35]">
        <div className="absolute inset-0">
          <Image
            src="/images/red-sea-horn-partnership.jpg"
            alt="The Red Sea and Horn of Africa"
            fill
            priority
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101f35] via-[#101f35]/85 to-[#101f35]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101f35] via-transparent to-[#101f35]/20" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1450px] px-6 py-28 md:px-12 lg:px-20">
          <div className="max-w-4xl">
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.35em] text-[#c9a45c]">
              ANM Foreign Policy · Regional Partnerships
            </p>

            <h1 className="text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl md:text-7xl">
              The Red Sea
              <span className="block text-[#c9a45c]">&amp; The Horn</span>
              <span className="block">of Africa</span>
            </h1>

            <div className="my-8 h-1 w-24 bg-[#c9a45c]" />

            <p className="max-w-2xl text-lg leading-8 text-white/85 md:text-xl">
              Regional Security. Strategic Cooperation. Shared Prosperity.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              A peaceful and prosperous region built on national sovereignty,
              diplomatic engagement, secure maritime routes and economic
              cooperation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#regional-vision"
                className="bg-[#c9a45c] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#142b45] transition hover:bg-white"
              >
                Explore Our Regional Vision
              </a>
              <Link
                href="/foreign-policy"
                className="border border-white/50 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
              >
                Back to Foreign Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-[#c9a45c]" />
      </section>

      {/* INTRODUCTION */}
      <section id="regional-vision" className="mx-auto max-w-[1250px] px-6 py-24 md:px-12">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#b18b42]">
              Our Regional Vision
            </p>
            <h2 className="text-3xl font-extrabold uppercase leading-tight md:text-5xl">
              A Region Connected by Geography and Opportunity
            </h2>
            <div className="mt-7 h-1 w-20 bg-[#c9a45c]" />
          </div>

          <div className="space-y-6 text-base leading-8 text-[#142b45]/80 md:text-lg">
            <p>
              The Red Sea and the Horn of Africa form one of the world's most
              strategically important regions. Connecting Africa, the Middle
              East, Europe and Asia, this maritime corridor is central to
              international commerce, energy transportation and regional
              connectivity.
            </p>
            <p>
              Its future cannot be secured through confrontation, territorial
              ambitions or competition for domination. It requires responsible
              leadership, respect for sovereignty, peaceful diplomacy and
              partnerships that create lasting benefits for the peoples of
              the region.
            </p>
            <p>
              ANM envisions an independent and constructive Eritrea that
              contributes to regional peace while developing its coastline,
              ports, infrastructure and economic potential through transparent
              international cooperation.
            </p>
          </div>
        </div>
      </section>

      {/* STRATEGIC MAP */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#b18b42]">
              The Strategic Region
            </p>
            <h2 className="text-3xl font-extrabold uppercase md:text-5xl">
              At the Crossroads of Continents
            </h2>
            <p className="mx-auto mt-5 max-w-3xl leading-8 text-[#142b45]/70">
              The Red Sea, Gulf of Aden and surrounding countries form a
              connected regional space where maritime security, trade,
              diplomacy and economic development are shared interests.
            </p>
          </div>

          <div className="relative mx-auto aspect-[16/9] max-w-6xl overflow-hidden bg-[#e9e5db]">
            <Image
              src="/images/red-sea-horn-partnership.jpg"
              alt="Strategic geography of the Red Sea and Horn of Africa"
              fill
              className="object-cover"
            />
          </div>

          <p className="mt-4 text-center text-xs text-[#142b45]/50">
            Regional geography and strategic connections.
          </p>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-[#142b45] py-24 text-white">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#c9a45c]">
              ANM's Regional Framework
            </p>
            <h2 className="text-3xl font-extrabold uppercase leading-tight md:text-5xl">
              Five Pillars of Regional Cooperation
            </h2>
            <p className="mt-6 leading-8 text-white/65">
              Our regional policy is based on practical cooperation, respect
              for international law and a shared commitment to peace and
              prosperity.
            </p>
          </div>

          <div className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
            {principles.map((item) => (
              <article key={item.number} className="bg-[#142b45] p-7 md:p-8">
                <span className="text-3xl font-light text-[#c9a45c]">
                  {item.number}
                </span>
                <h3 className="mt-8 text-lg font-bold uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-5 text-sm leading-7 text-white/65">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTRY PARTNERSHIPS */}
      <section className="py-24">
        <div className="mx-auto max-w-[1250px] px-6 md:px-12">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#b18b42]">
              Regional Relationships
            </p>
            <h2 className="text-3xl font-extrabold uppercase leading-tight md:text-5xl">
              Building Constructive Relations with Our Neighbours
            </h2>
            <p className="mt-6 leading-8 text-[#142b45]/70">
              ANM seeks a regional environment in which every country can
              protect its sovereignty, pursue its legitimate interests and
              cooperate with its neighbours on equal terms.
            </p>
          </div>

          <div className="space-y-0">
            {regionalPartners.map((partner) => (
              <article
                key={partner.number}
                className="grid gap-8 border-t border-[#142b45]/15 py-12 md:grid-cols-[180px_1fr] md:gap-14"
              >
                <div>
                  <span className="text-5xl font-light text-[#c9a45c]">
                    {partner.number}
                  </span>
                  <p className="mt-3 text-xs font-extrabold tracking-[0.2em] text-[#142b45]/55">
                    {partner.country}
                  </p>
                </div>

                <div>
                  <h3 className="max-w-3xl text-2xl font-extrabold uppercase leading-tight md:text-3xl">
                    {partner.title}
                  </h3>

                  <p className="mt-6 max-w-4xl leading-8 text-[#142b45]/75">
                    {partner.text}
                  </p>

                  <div className="mt-8">
                    <h4 className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#b18b42]">
                      Regional Priorities
                    </h4>

                    <ul className="grid gap-3 md:grid-cols-2">
                      {partner.priorities.map((priority) => (
                        <li
                          key={priority}
                          className="flex gap-3 text-sm leading-7 text-[#142b45]/75"
                        >
                          <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-[#c9a45c]" />
                          {priority}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ERITREA'S STRATEGIC POSITION */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:grid-cols-2 md:px-12">
          <div className="relative min-h-[380px] overflow-hidden bg-[#142b45] md:min-h-[560px]">
            <Image
              src="/images/eritrea-strategic-map.png"
              alt="Map of Eritrea and its Red Sea coastline"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#b18b42]">
              Eritrea's National Interest
            </p>
            <h2 className="text-3xl font-extrabold uppercase leading-tight md:text-5xl">
              Eritrea's Strategic Position
            </h2>
            <div className="my-7 h-1 w-20 bg-[#c9a45c]" />

            <div className="space-y-5 leading-8 text-[#142b45]/75">
              <p>
                Eritrea's Red Sea coastline, islands and geographic position
                offer significant opportunities for national development and
                international economic engagement.
              </p>
              <p>
                A future Eritrean government should transform these advantages
                into productive national assets through modern port facilities,
                maritime services, fisheries, tourism, energy, industrial
                development and transparent foreign investment.
              </p>
              <p>
                Eritrea should become a reliable commercial and diplomatic
                partner: open to international cooperation, independent in
                its decisions and committed to peaceful relations with all
                neighbouring countries.
              </p>
            </div>

            <Link
              href="/foreign-policy/eritrea"
              className="mt-9 inline-flex border-b-2 border-[#c9a45c] pb-2 text-sm font-bold uppercase tracking-wider transition hover:text-[#b18b42]"
            >
              Explore Eritrea's National Priorities
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT WE SEEK */}
      <section className="bg-[#eee9de] py-24">
        <div className="mx-auto max-w-[1250px] px-6 md:px-12">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#b18b42]">
              Our Desired Future
            </p>
            <h2 className="text-3xl font-extrabold uppercase md:text-5xl">
              What We Seek for the Region
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                title: "Peaceful Neighbourly Relations",
                text: "A region where borders and sovereignty are respected, disputes are resolved through diplomacy and governments refrain from destabilising one another.",
              },
              {
                title: "Secure Maritime Commerce",
                text: "Safe and open shipping routes, protected seafarers, modern ports and cooperation against piracy, trafficking and other unlawful maritime activity.",
              },
              {
                title: "Trade and Investment",
                text: "Connected markets, reliable transport corridors, transparent investment and commercial partnerships that create jobs and opportunities.",
              },
              {
                title: "Human Dignity and Stability",
                text: "Accountable institutions, civilian protection, equal citizenship, human rights and inclusive development across the region.",
              },
            ].map((item, index) => (
              <article key={item.title} className="border-t-2 border-[#c9a45c] pt-7">
                <span className="text-sm font-bold text-[#b18b42]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-extrabold uppercase">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xl leading-8 text-[#142b45]/70">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="relative overflow-hidden bg-[#101f35] py-28 text-center text-white">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/red-sea-horn-partnership.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.35em] text-[#c9a45c]">
            Our Commitment
          </p>

          <h2 className="text-3xl font-extrabold uppercase leading-tight md:text-5xl">
            Our Vision Is Not Regional Dominance.
            <span className="mt-3 block text-[#c9a45c]">
              It Is Regional Partnership.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl leading-8 text-white/70">
            ANM believes the future of the Red Sea and the Horn of Africa must
            be built through mutual respect, national independence, peaceful
            diplomacy and shared prosperity. A stronger Eritrea can contribute
            to a more stable, connected and prosperous region.
          </p>

          <Link
            href="/foreign-policy"
            className="mt-10 inline-flex bg-[#c9a45c] px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#142b45] transition hover:bg-white"
          >
            Return to Foreign Policy
          </Link>
        </div>
      </section>
    </main>
  );
}
