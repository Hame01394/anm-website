"use client";

import { useRef, useState } from "react";

const VIMEO_VIDEO_ID = "1253247913";

const sections = [
  {
    number: "01",
    id: "historical-background",
    title: "Historical Background",
    subtitle: "Historical context and the origins of the crisis",
    description:
      "Examine the historical developments, political decisions and events that provide context for understanding the experiences of the Tigrinya population.",
    topics: ["Historical context", "Political developments", "Timeline of significant events"],
  },
  {
    number: "02",
    id: "human-story",
    title: "The Human Story",
    subtitle: "People, families and lived experiences",
    description:
      "Present personal testimonies, documented experiences and the human consequences of policies and events affecting individuals, families and communities.",
    topics: ["Personal testimonies", "Family experiences", "Survivor accounts"],
  },
  {
    number: "03",
    id: "land-displacement",
    title: "Land, Villages & Displacement",
    subtitle: "Communities, territory and displacement",
    description:
      "Document reported displacement, changes affecting communities, land ownership concerns and the experiences of people separated from their homes and villages.",
    topics: ["Village histories", "Displacement records", "Land and property documentation"],
  },
  {
    number: "04",
    id: "cultural-heritage",
    title: "Cultural & Linguistic Heritage",
    subtitle: "Identity, history and cultural continuity",
    description:
      "Explore the historical, linguistic and cultural heritage of the Tigrinya-speaking population, including Ge'ez traditions, cultural institutions and community identity.",
    topics: ["Language and heritage", "Historical traditions", "Cultural preservation"],
  },
  {
    number: "05",
    id: "forced-service",
    title: "Forced Service & Living Conditions",
    subtitle: "Human rights and everyday realities",
    description:
      "Examine documented reports concerning compulsory service, restrictions on freedom, living conditions and their social and economic consequences.",
    topics: ["National service", "Living conditions", "Freedom and fundamental rights"],
  },
  {
    number: "06",
    id: "chain-of-command",
    title: "Chain of Command",
    subtitle: "Leadership, institutions and responsibility",
    description:
      "Examine the structure of political, military and security authority, including allegations concerning leadership decisions, institutional responsibility and the roles of individuals within the system.",
    topics: ["Political leadership", "Military command structures", "Security apparatus", "Institutional responsibility"],
  },
  {
    number: "07",
    id: "statements",
    title: "Statements & Declarations",
    subtitle: "Public statements and documentary records",
    description:
      "Collect and examine relevant public statements, official declarations, speeches and documentary material. Each record should include its original source, date and context.",
    topics: ["Public speeches", "Official declarations", "Documentary records"],
  },
  {
    number: "08",
    id: "legal-framework",
    title: "Legal Framework",
    subtitle: "International law and accountability",
    description:
      "Examine the applicable principles of international law, including the legal definitions of genocide, crimes against humanity, persecution and other serious human rights violations.",
    topics: ["Genocide Convention", "Crimes against humanity", "International criminal responsibility", "Accountability and justice"],
  },
  {
    number: "09",
    id: "evidence-archive",
    title: "Evidence Archive & Sources",
    subtitle: "Documentation, research and verification",
    description:
      "Provide a structured archive of documents, reports, testimonies, photographs and other relevant materials, with clear references and source information.",
    topics: ["Reports and publications", "Testimonies and records", "Photographic documentation", "Research and references"],
  },
];

const genocideDimensions = [
  {
    id: "physical",
    number: "01",
    title: "Physical Destruction",
    subtitle: "Killing, injury and bodily harm",
    description:
      "Document evidence and allegations of killing, serious bodily or mental harm, attacks on civilians, torture, disappearance and other forms of physical violence.",
    topics: ["Killings and deaths", "Serious bodily injury", "Torture and disappearance", "Attacks against civilians"],
  },
  {
    id: "biological",
    number: "02",
    title: "Biological Destruction",
    subtitle: "Measures affecting the group's continued existence",
    description:
      "Examine evidence concerning measures intended to prevent births within the group, reproductive harm and the forcible transfer of children.",
    topics: ["Prevention of births", "Reproductive violence", "Forced separation of families", "Forcible transfer of children"],
  },
  {
    id: "living-conditions",
    number: "03",
    title: "Destruction of Living Conditions",
    subtitle: "Conditions threatening the group's survival",
    description:
      "Document the deliberate infliction of conditions of life calculated to bring about the group's physical destruction, in whole or in part.",
    topics: ["Denial of food and water", "Destruction of homes and livelihoods", "Forced displacement into life-threatening conditions", "Denial of essential healthcare"],
  },
  {
    id: "psychological",
    number: "04",
    title: "Psychological Destruction",
    subtitle: "Serious mental harm and lasting trauma",
    description:
      "Record serious mental harm, threats, intimidation, trauma and other forms of psychological abuse, distinguishing documented harm from the legal elements required to establish genocide.",
    topics: ["Serious mental harm", "Threats and intimidation", "Trauma affecting individuals and families", "Long-term psychological consequences"],
  },
  {
    id: "cultural",
    number: "05",
    title: "Cultural & Identity Destruction",
    subtitle: "Language, heritage and collective identity",
    description:
      "Examine attacks on language, religious and cultural heritage, historical memory and institutions that sustain community identity.",
    topics: ["Language and cultural suppression", "Religious and historical heritage", "Destruction or appropriation of cultural sites", "Attacks on collective identity"],
  },
  {
    id: "institutional",
    number: "06",
    title: "Institutional & Social Destruction",
    subtitle: "Community structures and social continuity",
    description:
      "Document the dismantling or weakening of community institutions, family and social structures, local leadership, education and systems of mutual support.",
    topics: ["Disruption of family and community structures", "Suppression of local leadership", "Disruption of education and social institutions", "Erosion of community support networks"],
  },
];

const intentDimension = {
  id: "intent",
  number: "CORE LEGAL ELEMENT",
  title: "Genocidal Intent",
  subtitle:
    "The specific intent that distinguishes genocide from other international crimes.",
  description:
    "Genocidal intent means the specific intention to destroy, in whole or in part, a national, ethnical, racial or religious group, as such. It is the defining mental element of genocide. Its existence must be established through evidence, including statements, policies, patterns of conduct and the circumstances surrounding the alleged acts.",
  topics: [
    "Specific intent to destroy",
    "Identification of a protected group",
    "Evidence of intent",
    "Individual criminal responsibility",
  ],
};

const positions = [
  { left: "50%", top: "3%" },
  { left: "85%", top: "23%" },
  { left: "85%", top: "73%" },
  { left: "50%", top: "93%" },
  { left: "15%", top: "73%" },
  { left: "15%", top: "23%" },
];

export default function TigrinyaGenocidePage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [activeDimension, setActiveDimension] = useState("physical");

  const toggleAudio = () => {
    const iframe = iframeRef.current;

    if (!iframe?.contentWindow) return;

    const enableSound = !audioEnabled;

    iframe.contentWindow.postMessage(
      JSON.stringify({
        method: "setVolume",
        value: enableSound ? 1 : 0,
      }),
      "https://player.vimeo.com"
    );

    iframe.contentWindow.postMessage(
      JSON.stringify({
        method: "setMuted",
        value: !enableSound,
      }),
      "https://player.vimeo.com"
    );

    setAudioEnabled(enableSound);
  };

  const selectedDimension =
    activeDimension === "intent"
      ? intentDimension
      : genocideDimensions.find((item) => item.id === activeDimension) ??
        genocideDimensions[0];

  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO VIDEO */}
      <section
        className="relative flex min-h-[75svh] w-full items-center justify-center overflow-hidden bg-[#091725] md:min-h-[85svh]"
        aria-labelledby="genocide-hero-title"
      >
        <div className="absolute inset-0 overflow-hidden">
          <iframe
            ref={iframeRef}
            src={`https://player.vimeo.com/video/${VIMEO_VIDEO_ID}?autoplay=1&muted=1&loop=1&background=1&controls=0&title=0&byline=0&portrait=0`}
            title="Tigrinya Genocide Documentary"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="eager"
            className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 bg-[#091725]/60" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#091725]/80 via-transparent to-[#091725]/30" />

        {/* AUDIO CONTROL */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center md:bottom-10">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={audioEnabled ? "Mute video" : "Enable video sound"}
            aria-pressed={audioEnabled}
            className="pointer-events-auto flex flex-col items-center gap-1.5 text-white/90 transition-colors duration-300 hover:text-[#c9a45c]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/45 bg-[#142b45]/65 shadow-md backdrop-blur-sm transition-colors hover:border-[#c9a45c] hover:bg-[#142b45]/90">
              {audioEnabled ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-9 w-9"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 5 6 9H3v6h3l5 4V5Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-9 w-9"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 5 6 9H3v6h3l5 4V5Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m17 9 5 6m0-6-5 6"
                  />
                </svg>
              )}
            </span>

            <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/85">
              {audioEnabled ? "Mute Sound" : "Enable Sound"}
            </span>
          </button>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a77d32]">
              GENOCIDE ALLEGATIONS & DOCUMENTATION
            </p>

            <p className="text-base leading-8 text-[#42536a] md:text-lg">
              Examining six dimensions of destruction through historical
              records, survivor testimonies, evidence and legal analysis, with
              a focus on genocidal intent and accountability under Isaias
              Afwerki&apos;s rule.
            </p>
          </div>
        </div>
      </section>

      {/* CIRCULAR FRAMEWORK */}
      <section
        aria-labelledby="genocide-framework-title"
        className="overflow-hidden bg-[#101f35] px-5 py-20 text-white md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 text-center md:mb-24">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d5b46b]">
              Analytical Framework
            </p>

            <h2
              id="genocide-framework-title"
              className="text-3xl font-extrabold tracking-tight md:text-5xl"
            >
              Six Dimensions of Destruction
            </h2>
          </div>

          {/* CIRCULAR DIAGRAM */}
          <div className="relative mx-auto w-full max-w-[820px] pt-8 md:pt-12">
            <div className="relative mx-auto aspect-square w-full max-w-[740px]">
              <div className="absolute inset-[4%] rounded-full border border-[#c9a45c]/35" />
              <div className="absolute inset-[9%] rounded-full border border-dashed border-white/20" />

              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 740 740"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="370"
                  cy="370"
                  r="300"
                  stroke="#c9a45c"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
                <circle
                  cx="370"
                  cy="370"
                  r="215"
                  stroke="#c9a45c"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                  strokeDasharray="5 9"
                />

                {positions.map((position, index) => {
                  const x =
                    370 +
                    300 * Math.cos(((index * 60 - 90) * Math.PI) / 180);
                  const y =
                    370 +
                    300 * Math.sin(((index * 60 - 90) * Math.PI) / 180);

                  return (
                    <g key={index}>
                      <line
                        x1="370"
                        y1="370"
                        x2={x}
                        y2={y}
                        stroke="#c9a45c"
                        strokeOpacity="0.28"
                        strokeWidth="1.5"
                      />
                      <circle cx={x} cy={y} r="5" fill="#c9a45c" />
                    </g>
                  );
                })}
              </svg>

              {/* CENTRAL CIRCLE */}
              <button
                type="button"
                onClick={() => setActiveDimension("intent")}
                aria-pressed={activeDimension === "intent"}
                aria-label="Explore Genocidal Intent"
                className={`absolute left-1/2 top-1/2 z-30 flex aspect-square w-[38%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] p-3 transition-all duration-500 sm:w-[36%] ${
                  activeDimension === "intent"
                    ? "border-[#e3c47e] bg-[#c9a45c] text-[#142b45] shadow-[0_0_45px_rgba(201,164,92,0.5)]"
                    : "border-[#e3c47e] bg-[#142b45] text-white shadow-[0_0_0_12px_rgba(201,164,92,0.13),0_0_60px_rgba(201,164,92,0.2)] hover:shadow-[0_0_0_15px_rgba(201,164,92,0.18)]"
                }`}
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-[#c9a45c]/70 px-2 text-center">
                  <span
                    className={`text-[8px] font-bold uppercase tracking-[0.16em] sm:text-[10px] ${
                      activeDimension === "intent"
                        ? "text-[#142b45]/70"
                        : "text-[#d5b46b]"
                    }`}
                  >
                    Central Legal Element
                  </span>

                  <h3 className="mt-2 text-lg font-extrabold uppercase leading-tight sm:text-2xl md:text-3xl">
                    Genocidal
                    <br />
                    Intent
                  </h3>

                  <div
                    className={`my-2 h-1 w-9 ${
                      activeDimension === "intent"
                        ? "bg-[#142b45]"
                        : "bg-[#c9a45c]"
                    }`}
                  />

                  <p className="max-w-[150px] text-[9px] leading-4 opacity-75 sm:text-xs sm:leading-5">
                    {activeDimension === "intent"
                      ? "Selected"
                      : "Explore Intent"}
                  </p>
                </div>
              </button>

              {/* SIX DIMENSIONS */}
              {genocideDimensions.map((dimension, index) => {
                const isActive = activeDimension === dimension.id;
                const position = positions[index];

                return (
                  <button
                    key={dimension.id}
                    type="button"
                    onClick={() => setActiveDimension(dimension.id)}
                    aria-pressed={isActive}
                    aria-label={`Explore ${dimension.title}`}
                    style={{
                      left: position.left,
                      top: position.top,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`group absolute z-20 flex aspect-square w-[27%] flex-col items-center justify-center rounded-full border-2 px-2 text-center transition-all duration-500 ease-out sm:w-[24%] ${
                      isActive
                        ? "scale-110 border-[#e3c47e] bg-[#c9a45c] text-[#142b45] shadow-[0_0_35px_rgba(201,164,92,0.4)]"
                        : "border-white bg-white text-[#142b45] shadow-lg hover:scale-105 hover:border-[#e3c47e] hover:bg-[#f8f5ed]"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-extrabold tracking-[0.15em] sm:text-xs ${
                        isActive ? "text-[#142b45]" : "text-[#a77d32]"
                      }`}
                    >
                      {dimension.number}
                    </span>

                    <span className="mt-1 text-[10px] font-extrabold leading-tight sm:text-xs md:text-sm">
                      {dimension.title}
                    </span>

                    <span
                      className={`mt-2 hidden text-[9px] font-bold uppercase tracking-wider sm:block ${
                        isActive ? "text-[#142b45]/70" : "text-[#42536a]"
                      }`}
                    >
                      {isActive ? "Selected" : "Explore"}
                    </span>

                    <span
                      className={`mt-1 h-1 w-5 ${
                        isActive ? "bg-[#142b45]" : "bg-[#c9a45c]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* SELECTED DIMENSION */}
          <div
            aria-live="polite"
            className="mx-auto mt-16 max-w-5xl border border-[#c9a45c]/35 bg-[#142b45] shadow-2xl"
          >
            <div className="border-b border-white/10 px-6 py-7 md:px-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d5b46b]">
                {activeDimension === "intent"
                  ? "Central Legal Element"
                  : `Dimension ${selectedDimension.number}`}
              </span>

              <h3 className="mt-3 text-2xl font-extrabold md:text-3xl">
                {selectedDimension.title}
              </h3>

              <p className="mt-2 text-sm text-white/55">
                {selectedDimension.subtitle}
              </p>
            </div>

            <div className="px-6 py-7 md:px-10 md:py-9">
              <p className="max-w-4xl text-base leading-8 text-white/75">
                {selectedDimension.description}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {selectedDimension.topics.map((topic, index) => (
                  <div
                    key={topic}
                    className="flex items-start gap-3 border border-white/10 bg-[#101f35] px-4 py-4"
                  >
                    <span className="mt-0.5 text-xs font-bold text-[#d5b46b]">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-semibold leading-6 text-white/85">
                      {topic}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* LEGAL DISTINCTION */}
          <div className="mx-auto mt-8 max-w-5xl border-l-4 border-[#c9a45c] bg-white/[0.06] px-6 py-7 md:px-9">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.15em] text-[#d5b46b]">
              An Important Legal Distinction
            </h3>

            <p className="mt-4 text-sm leading-8 text-white/70">
              The 1948 Genocide Convention identifies five prohibited acts:
              killing members of a protected group; causing serious bodily or
              mental harm; deliberately inflicting conditions of life
              calculated to bring about the group&apos;s physical destruction,
              in whole or in part; imposing measures intended to prevent
              births within the group; and forcibly transferring children of
              the group to another group.
            </p>

            <p className="mt-3 text-sm leading-8 text-white/70">
              Cultural and institutional destruction are important areas of
              historical and social investigation. They may provide context or
              evidence, but they are not separately enumerated prohibited acts
              under the Convention. A legal determination of genocide requires
              proof of the specific intent to destroy a protected group, in
              whole or in part, as such, alongside at least one of the five
              prohibited acts.
            </p>
          </div>
        </div>
      </section>

      {/* DOCUMENTATION SECTIONS */}
      <section className="mx-auto max-w-7xl space-y-12 px-5 py-20 md:space-y-16 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#a77d32]">
            Historical Record & Evidence
          </p>

          <h2 className="text-3xl font-extrabold text-[#142b45] md:text-4xl">
            Documentation & Research
          </h2>

          <p className="mt-4 text-base leading-8 text-[#526176]">
            Explore the historical record, personal experiences, documentary
            evidence and legal materials through nine dedicated research
            sections.
          </p>
        </div>

        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="scroll-mt-24 overflow-hidden border border-[#ded8ca] bg-white shadow-sm"
          >
            <div className="border-l-[6px] border-[#c9a45c] bg-[#142b45] px-6 py-6 md:px-10 md:py-8">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold tracking-[0.2em] text-[#d5b46b]">
                  SECTION {section.number}
                </span>

                <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                  {section.title}
                </h2>

                <p className="mt-1 text-sm text-white/70 md:text-base">
                  {section.subtitle}
                </p>
              </div>
            </div>

            <div className="px-6 py-8 md:px-10 md:py-10">
              <div className="max-w-4xl">
                <p className="text-base leading-8 text-[#42536a] md:text-lg">
                  {section.description}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {section.topics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-3 border border-[#e7e0d3] bg-[#f8f5ed] px-5 py-4"
                    >
                      <span className="h-2 w-2 shrink-0 bg-[#c9a45c]" />
                      <span className="text-sm font-semibold text-[#142b45]">
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#e7e0d3] pt-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a77d32]">
                    Research • Documentation • Sources
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}