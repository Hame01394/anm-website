
"use client";

import { useState } from "react";

/* =========================================================
   TYPES
========================================================= */

type GroupId = "dictator" | "military" | "security" | "loyalists";
type Person = { name: string; description: string; image: string };
type FearId = "fear" | "corruption" | "incompetence" | "accountability";
type DevelopmentArea = {
  number: string;
  title: string;
  description: string;
};
type FearPillar = {
  id: FearId;
  number: string;
  letter: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  areas: DevelopmentArea[];
};

/* =========================================================
   ARCHITECTURE OF POWER DATA
========================================================= */

const groups: Record<GroupId, Person[]> = {
  dictator: [
    {
      name: "Isaias Afwerki",
      description:
        "The central figure exercising personal control over the government and its institutions.",
      image: "/images/isaias-afwerki-2.png",
    },
    {
      name: "Saba Haile",
      description:
        "Wife of Isaias Afwerki and a member of the family circle surrounding the president.",
      image: "/images/wife.png",
    },
    {
      name: "Abraham Afewerki",
      description:
        "Son of Isaias Afwerki and a member of the presidential family.",
      image: "/images/son.png",
    },
  ],
  military: [
    {
      name: "Filipos Weldehyones",
      description: "Chief of Staff of the Eritrean Defence Forces.",
      image: "/images/military-filios-woldeyohannes.png",
    },
    {
      name: "Tekle Kiflay (Manjus)",
      description: "Senior military commander.",
      image: "/images/military-tekle-manjus.png",
    },
    {
      name: "Teklai Habteselasie",
      description: "Senior military associate within the command structure.",
      image: "/images/military-teklai-habteselasie.png",
    },
  ],
  security: [
    {
      name: "Abraha Kassa Nemariam",
      description: "Head of National Security.",
      image: "/images/security-abraha-kassa.png",
    },
    {
      name: "Weldezghi Bbahta",
      description: "Senior official within the national security apparatus.",
      image: "/images/security-col-weldezghi-bahta.png",
    },
    {
      name: "Ggaim Tesfamichael",
      description: "Senior official within the national security apparatus.",
      image: "/images/security-col-gaim-tesfamichael.png",
    },
  ],
  loyalists: [
    {
      name: "Yemane Gebreab",
      description: "Head of political affairs of the PFDJ.",
      image: "/images/political-yemane-gebreab.png",
    },
    {
      name: "Yemane Gebremeskel",
      description: "Minister of Information.",
      image: "/images/political-yemane-gebremeskel.png",
    },
    {
      name: "Hagos Ghebrehiwot",
      description: "Head of economic affairs of the PFDJ.",
      image: "/images/political-hagos-gebrehiwot.png",
    },
  ],
};

const circleLabels: Record<GroupId, string> = {
  dictator: "Dictator and Family",
  military: "Military Commanders",
  security: "Security Apparatus",
  loyalists: "Political Loyalists",
};

/* =========================================================
   FEAR FRAMEWORK DATA
========================================================= */

const fearPillars: FearPillar[] = [
  {
    id: "fear",
    number: "01",
    letter: "F",
    title: "Fear and Brutality",
    subtitle:
      "Absolute media and narrative monopoly, isolation, violence, and intimidation.",
    description:
      "Examines how violence and coercion are used to maintain political control, silence dissent and intimidate the population. It explores the use of arbitrary detention, torture, threats, collective punishment and the absence of legal protection.",
    image: "/images/fear-brutality.jpg",
    areas: [
      {
        number: "01",
        title: "Arbitrary Detention",
        description:
          "Imprisonment without due process, formal charges or access to independent courts.",
      },
      {
        number: "02",
        title: "Torture and Cruel Treatment",
        description:
          "Physical and psychological abuse of detainees and prisoners.",
      },
      {
        number: "03",
        title: "Intimidation and Collective Punishment",
        description:
          "Threats and punishment used to discourage opposition and enforce obedience.",
      },
      {
        number: "04",
        title: "Military and Security Force Abuse",
        description:
          "The use of security institutions to intimidate civilians and suppress dissent.",
      },
    ],
  },
  {
    id: "corruption",
    number: "02",
    letter: "E",
    title: "Entrenched Corruption",
    subtitle:
      "Turning public institutions and national resources into instruments of personal power.",
    description:
      "Examines how the absence of transparency, independent oversight and financial accountability creates opportunities for personal enrichment, favouritism and the misuse of national resources.",
    image: "/images/entrenched-corruption.jpg",
    areas: [
      {
        number: "01",
        title: "Abuse of Public Office",
        description:
          "Using government positions and authority for private or political interests.",
      },
      {
        number: "02",
        title: "Nepotism and Patronage",
        description:
          "Distributing positions, privileges and opportunities based on personal loyalty and connections.",
      },
      {
        number: "03",
        title: "Misappropriation of National Resources",
        description:
          "The diversion or misuse of public funds, state assets and national wealth.",
      },
      {
        number: "04",
        title: "Absence of Financial Transparency",
        description:
          "The lack of independent audits, public budgets and effective financial oversight.",
      },
    ],
  },
  {
    id: "incompetence",
    number: "03",
    letter: "A",
    title: "Administrative Incompetence",
    subtitle:
      "Weak leadership, failed administration and the destruction of institutional capacity.",
    description:
      "Examines the consequences of unqualified leadership, centralised decision-making, institutional weakness and failed economic and public policies. It considers how the absence of professional administration undermines national development and public services.",
    image: "/images/administrative-incompetence.jpg",
    areas: [
      {
        number: "01",
        title: "Unqualified Leadership and Appointments",
        description:
          "Assigning positions based on loyalty rather than professional competence.",
      },
      {
        number: "02",
        title: "Institutional Paralysis",
        description:
          "Weakening or disabling institutions through excessive centralisation and arbitrary decision-making.",
      },
      {
        number: "03",
        title: "Economic Mismanagement",
        description:
          "Failed economic policies, poor resource allocation and the absence of sound economic planning.",
      },
      {
        number: "04",
        title: "Failure of Public Services",
        description:
          "The inability of public institutions to provide reliable education, healthcare, infrastructure and essential services.",
      },
    ],
  },
  {
    id: "accountability",
    number: "04",
    letter: "R",
    title: "Refusal of Accountability",
    subtitle:
      "Avoiding responsibility and protecting those in power from public scrutiny.",
    description:
      "Examines a governing system in which political leaders are not answerable to the people, independent institutions are prevented from exercising oversight, and criticism is treated as a threat rather than a legitimate part of public life.",
    image: "/images/refusal-of-accountability.jpg",
    areas: [
      {
        number: "01",
        title: "Concentration of Personal Power",
        description:
          "The absence of meaningful constitutional limits and independent checks on executive authority.",
      },
      {
        number: "02",
        title: "Suppression of Independent Scrutiny",
        description:
          "Preventing independent media, civil society and other institutions from investigating those in power.",
      },
      {
        number: "03",
        title: "Evasion of Responsibility",
        description:
          "Avoiding public explanations and refusing to accept responsibility for government decisions and failures.",
      },
      {
        number: "04",
        title: "Absence of Legal Accountability",
        description:
          "The lack of independent mechanisms to investigate misconduct and hold public officials accountable.",
      },
    ],
  },
];

/* =========================================================
   PORTRAIT COMPONENT
========================================================= */

function Portrait({
  person,
  className = "",
}: {
  person: Person;
  className?: string;
}) {
  return (
    <article className={`aop-person ${className}`}>
      <div className="aop-photo">
        <img src={person.image} alt={person.name} />
      </div>
      <h3>{person.name}</h3>
      <p>{person.description}</p>
    </article>
  );
}

/* =========================================================
   ARCHITECTURE CIRCLE COMPONENT
========================================================= */

function Circle({
  group,
  active,
  onHover,
  onSelect,
}: {
  group: GroupId;
  active: boolean;
  onHover: (group: GroupId) => void;
  onSelect: (group: GroupId) => void;
}) {
  return (
    <button
      type="button"
      className={`aop-circle aop-${group} ${active ? "is-active" : ""}`}
      onMouseEnter={() => onHover(group)}
      onFocus={() => onHover(group)}
      onClick={() => onSelect(group)}
      aria-pressed={active}
      aria-label={`Explore ${circleLabels[group]}`}
    >
      <span>{circleLabels[group]}</span>
    </button>
  );
}


function FearCircle({
  activeFear,
  onSelect,
}: {
  activeFear: FearId;
  onSelect: (id: FearId) => void;
}) {
  const [hoveredFear, setHoveredFear] = useState<FearId | null>(null);

  const sectors = [
    {
      id: "fear" as FearId,
      letter: "F",
      title: "FEAR",
      path: "M180 180 L180 25 A155 155 0 0 1 335 180 Z",
      dx: 12,
      dy: -12,
      textX: 190,
      textY: 60,
    },
    {
      id: "corruption" as FearId,
      letter: "E",
      title: "ENTRENCHED",
      path: "M180 180 L335 180 A155 155 0 0 1 180 335 Z",
      dx: 12,
      dy: 12,
      textX: 180,
      textY: 185,
    },
    {
      id: "incompetence" as FearId,
      letter: "A",
      title: "ADMINISTRATIVE",
      path: "M180 180 L180 335 A155 155 0 0 1 25 180 Z",
      dx: -12,
      dy: 12,
      textX: 55,
      textY: 190,
    },
    {
      id: "accountability" as FearId,
      letter: "R",
      title: "REFUSAL",
      path: "M180 180 L25 180 A155 155 0 0 1 180 25 Z",
      dx: -12,
      dy: -12,
      textX: 40,
      textY: 60,
    },
  ];

  return (
    <div className="fear-circle-wrap">
      <svg
        viewBox="0 0 360 360"
        className="fear-circle-svg"
        role="group"
        aria-label="Four characteristics of dictatorship"
        onMouseLeave={() => setHoveredFear(null)}
      >
        {/* FOUR VISUAL SECTORS */}

        {sectors.map((sector) => {
          const pillar = fearPillars.find(
            (item) => item.id === sector.id
          );

          const isHovered = hoveredFear === sector.id;

          return (
            <g
              key={sector.id}
              className={`fear-sector ${isHovered ? "is-hovered" : ""}`}
              transform={
                isHovered
                  ? `translate(${sector.dx} ${sector.dy})`
                  : "translate(0 0)"
              }
              pointerEvents="none"
            >
              <path
                d={sector.path}
                className="fear-sector-shape"
              />

              {!isHovered ? (
                <>
                  <text
                    x={
                      sector.id === "fear" ||
                      sector.id === "corruption"
                        ? 245
                        : 115
                    }
                    y={
                      sector.id === "fear" ||
                      sector.id === "accountability"
                        ? 105
                        : 255
                    }
                    className="fear-sector-letter"
                    textAnchor="middle"
                  >
                    {sector.letter}
                  </text>

                  <text
                    x={
                      sector.id === "fear" ||
                      sector.id === "corruption"
                        ? 245
                        : 115
                    }
                    y={
                      sector.id === "fear" ||
                      sector.id === "accountability"
                        ? 132
                        : 282
                    }
                    className="fear-sector-label"
                    textAnchor="middle"
                  >
                    {sector.title}
                  </text>
                </>
              ) : (
                <foreignObject
                  x={sector.textX}
                  y={sector.textY}
                  width="125"
                  height="95"
                  className="fear-sector-content"
                >
                  <div className="fear-sector-content-inner">
                    <span className="fear-sector-content-letter">
                      {sector.letter}
                    </span>

                    <div className="fear-sector-content-title">
                      {pillar?.title}
                    </div>

                    <div className="fear-sector-content-description">
                      {pillar?.subtitle}
                    </div>
                  </div>
                </foreignObject>
              )}
            </g>
          );
        })}

        {/* FIXED INTERACTION AREAS — PREVENT HOVER FLICKER */}

        {sectors.map((sector) => {
          const pillar = fearPillars.find(
            (item) => item.id === sector.id
          );

          return (
            <path
              key={`hit-${sector.id}`}
              d={sector.path}
              className="fear-sector-hit"
              fill="transparent"
              tabIndex={0}
              role="button"
              aria-label={`${sector.letter}: ${pillar?.title}`}
              aria-pressed={activeFear === sector.id}
              onMouseEnter={() => setHoveredFear(sector.id)}
              onFocus={() => setHoveredFear(sector.id)}
              onBlur={() => setHoveredFear(null)}
              onClick={() => onSelect(sector.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(sector.id);
                }
              }}
            />
          );
        })}

        {/* CENTRAL FEAR CIRCLE — REMAINS FIXED */}

        <circle
          cx="180"
          cy="180"
          r="39"
          className="fear-circle-centre"
        />

        <text
          x="180"
          y="187"
          className="fear-circle-centre-text"
          textAnchor="middle"
        >
          FEAR
        </text>
      </svg>
    </div>
  );
}


/* =========================================================
   EXPANDABLE FEAR SECTION
========================================================= */

function FearSection({
  pillar,
  isOpen,
  onToggle,
}: {
  pillar: FearPillar;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <article className={`fear-pillar ${isOpen ? "is-open" : ""}`}>
      <button
        type="button"
        className="fear-pillar-trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="fear-pillar-number">{pillar.number}</span>

        <span className="fear-pillar-heading">
          <span className="fear-pillar-letter">{pillar.letter}</span>
          <span className="fear-pillar-title">{pillar.title}</span>
          <span className="fear-pillar-subtitle">{pillar.subtitle}</span>
        </span>

        <span className="fear-pillar-control" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      {isOpen && (
        <div className="fear-pillar-content">
          <div className="fear-pillar-overview">
            <div className="fear-pillar-image">
              <img src={pillar.image} alt={pillar.title} />
            </div>

            <div className="fear-pillar-vision">
              <p className="fear-eyebrow">STRATEGIC OVERVIEW</p>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </div>
          </div>

          <div className="fear-development">
            <div className="fear-development-heading">
              <p className="fear-eyebrow">EXAMINING THE SYSTEM</p>
              <h3>Key Areas of Concern</h3>
              <p>
                Explore the practices and institutional failures associated
                with this characteristic of dictatorship.
              </p>
            </div>

            <div className="fear-area-grid">
              {pillar.areas.map((area) => (
                <div className="fear-area-card" key={area.number}>
                  <span>{area.number}</span>
                  <h4>{area.title}</h4>
                  <p>{area.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

/* =========================================================
   MAIN DICTATORSHIP PAGE
========================================================= */

export default function DictatorshipPage() {
  const [activeGroup, setActiveGroup] = useState<GroupId | null>(null);
  const [hoveredGroup, setHoveredGroup] = useState<GroupId | null>(null);
  const displayedGroup = hoveredGroup ?? activeGroup;

  const [activeFear, setActiveFear] = useState<FearId>("fear");
  const [openFear, setOpenFear] = useState<FearId | null>(null);

  const handleMouseEnter = (group: GroupId) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setHoveredGroup(group);
    }
  };

  const handleGroupSelect = (group: GroupId) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setHoveredGroup(null);
      setActiveGroup((current) => (current === group ? null : group));
    }
  };

  const handleFearSelect = (id: FearId) => {
    setActiveFear(id);
    setOpenFear(id);
  };

  const selectedPeople =
    displayedGroup === "dictator"
      ? groups.dictator.slice(1)
      : displayedGroup
        ? groups[displayedGroup]
        : [];

  return (
    <main className="w-full overflow-hidden">
      
      {/* =====================================================
          SECTION 1 — HERO
      ===================================================== */}

      <section className="relative grid min-h-[100svh] w-full grid-cols-1 items-center overflow-hidden bg-[#101f35] text-white md:grid-cols-2 md:px-12 lg:px-20">

        {/* PORTRAIT */}
        <div className="relative flex h-[42svh] min-h-[280px] w-full items-center justify-center md:h-[100svh] md:min-h-0">
          <img
            src="/images/isaias-afwerki-2.png"
            alt="Isaias Afwerki"
            className="h-full w-full object-contain object-center"
          />
        </div>

        {/* STATEMENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center justify-center px-6 pb-12 pt-5 text-center md:min-h-[100svh] md:px-8 md:py-16">
          <p className="text-lg font-bold leading-relaxed tracking-wide sm:text-xl md:text-2xl lg:text-3xl">
            Africa’s Longest-Ruling Dictator. Eritrea’s First and Only
            Dictator. Four Decades of One-Man Rule — Two Generations.
          </p>

          <div className="my-7 h-[2px] w-20 shrink-0 bg-[#c6a45c] md:my-10" />

          <p className="text-base font-bold leading-relaxed tracking-wide sm:text-lg md:text-xl lg:text-2xl">
            The Most Backward, Brutal, Corrupt, Incompetent, Cowardly and
            Isolationist Dictator in World History.
          </p>
        </div>
      </section>


      {/* =====================================================
          SECTION 2 — ARCHITECTURE OF POWER
      ===================================================== */}

      <header className="bg-white px-5 py-8 text-center md:px-10 md:py-20">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#9b7940]">
          Dictator Isaias Afwerki
        </p>

        <h2 className="text-3xl font-black uppercase leading-tight tracking-wide text-black md:text-5xl">
          ONE-MAN RULE
        </h2>

        <div className="mx-auto mt-7 h-[2px] w-24 bg-[#101f35]" />
      </header>

      <section className="aop-section">
        <div className="aop-heading">
          <h2>THE ARCHITECTURE OF POWER</h2>
          <p>
            Explore the individuals surrounding the central leadership
            and the structures through which power is exercised.
          </p>
        </div>

        <div
          className="aop-stage"
          onMouseLeave={() => setHoveredGroup(null)}
        >
          {/* FIXED ORBIT — CIRCLES NEVER MOVE OR DISAPPEAR */}

          <div className="aop-orbit">
            <svg
              className="aop-connectors"
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="line" d="M500 500 L500 150" />
              <path className="line" d="M500 500 L803 675" />
              <path className="line" d="M500 500 L197 675" />
            </svg>

            <div className="aop-node node-dictator">
              <Circle
                group="dictator"
                active={displayedGroup === "dictator"}
                onHover={handleMouseEnter}
                onSelect={handleGroupSelect}
              />
            </div>

            <div className="aop-node node-military">
              <Circle
                group="military"
                active={displayedGroup === "military"}
                onHover={handleMouseEnter}
                onSelect={handleGroupSelect}
              />
            </div>

            <div className="aop-node node-security">
              <Circle
                group="security"
                active={displayedGroup === "security"}
                onHover={handleMouseEnter}
                onSelect={handleGroupSelect}
              />
            </div>

            <div className="aop-node node-loyalists">
              <Circle
                group="loyalists"
                active={displayedGroup === "loyalists"}
                onHover={handleMouseEnter}
                onSelect={handleGroupSelect}
              />
            </div>
          </div>

          {/* SELECTED GROUP DETAILS — BELOW THE FIXED ORBIT */}

          {displayedGroup !== null && (
            <div
              className={`aop-selected-view aop-layout-${displayedGroup}`}
              key={displayedGroup}
            >
              <h2 className="aop-selected-title">
                {circleLabels[displayedGroup].toUpperCase()}
              </h2>

              <div className="aop-leader">
                <Portrait
                  person={groups.dictator[0]}
                  className="aop-leader-person"
                />
                <p className="aop-leader-label">CENTRAL LEADERSHIP</p>
              </div>

              <div className="aop-portrait-layout">
                {selectedPeople.map((person, index) => (
                  <Portrait
                    key={person.name}
                    person={person}
                    className={`aop-group-person aop-group-person-${index + 1}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          SECTION 3 — THE FEAR SYSTEM
      ===================================================== */}

      <section id="fear-system" className="fear-section">
        <header className="fear-header">
          <p className="fear-header-label">THE FEAR SYSTEM</p>
          <h2>FEAR</h2>
          <h3>FOUR CHARACTERISTICS OF DICTATORSHIP</h3>
          <div className="fear-header-divider" />
          
        </header>

        <div className="fear-framework">
          <div className="fear-circle-panel">
            <FearCircle
              activeFear={activeFear}
              onSelect={handleFearSelect}
            />

            
          </div>

          <div className="fear-framework-statement">
            <span className="fear-statement-line" />
            <p>
              A system sustained by fear, protected by corruption, weakened
              by incompetence and shielded from accountability.
            </p>
            <span className="fear-statement-line" />
          </div>
        </div>

        <div className="fear-pillars-container">
          <div className="fear-pillars-heading">
            <p className="fear-eyebrow">FOUR CHARACTERISTICS</p>
            <h2>HOW THE SYSTEM OPERATES</h2>
            <p>
              Examine the practices, structures and institutional failures
              that allow the system to maintain power.
            </p>
          </div>

          <div className="fear-pillars-list">
            {fearPillars.map((pillar) => (
              <FearSection
                key={pillar.id}
                pillar={pillar}
                isOpen={openFear === pillar.id}
                onToggle={() => {
                  setOpenFear((current) =>
                    current === pillar.id ? null : pillar.id
                  );
                  setActiveFear(pillar.id);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION 4 — NATIONAL CONSEQUENCES
      ===================================================== */}

      <section id="national-consequences" className="consequence-section">
        <div className="consequence-container">
          <div className="consequence-heading">
            <p>UNDERSTANDING THE CONSEQUENCES</p>

            <h2>
              THE SYSTEM OF FEAR
              <span>THE COST TO A NATION</span>
            </h2>

            <div className="consequence-divider" />

            <p className="consequence-intro">
              Fear, corruption, incompetence and the refusal of accountability
              do not operate in isolation. Together, they weaken the state,
              undermine society and destroy the nation's future.
            </p>
          </div>

          <div className="consequence-diagram">
            <div className="consequence-foundation">
              <span className="consequence-number">01</span>
              <p className="consequence-label">THE SYSTEMIC CONSEQUENCE</p>
              <h3>A BROKEN STATE</h3>
              <p className="consequence-description">
                National institutions lose their independence, credibility
                and capacity to serve the public.
              </p>
            </div>

            <div className="consequence-branches" aria-hidden="true">
              <span className="branch-vertical" />
              <span className="branch-horizontal" />
              <span className="branch-left" />
              <span className="branch-right" />
            </div>

            <div className="consequence-middle">
              <article className="consequence-card">
                <span className="consequence-number">02</span>
                <p className="consequence-label">ECONOMIC CONSEQUENCE</p>
                <h3>A WEAKENED ECONOMY</h3>
                <p>
                  Mismanagement, corruption and restrictions on economic
                  freedom undermine prosperity and opportunity.
                </p>
              </article>

              <article className="consequence-card">
                <span className="consequence-number">03</span>
                <p className="consequence-label">SOCIAL CONSEQUENCE</p>
                <h3>A SILENCED SOCIETY</h3>
                <p>
                  Fear and repression destroy public trust, restrict freedom
                  and weaken civic participation.
                </p>
              </article>
            </div>

            <div className="consequence-converge" aria-hidden="true">
              <span className="converge-left" />
              <span className="converge-right" />
              <span className="converge-horizontal" />
              <span className="converge-vertical" />
              <span className="converge-arrow" />
            </div>

            <div className="consequence-final">
              <p className="consequence-final-label">
                THE NATIONAL CONSEQUENCE
              </p>
              <h3>A STOLEN FUTURE</h3>
              <div className="consequence-final-divider" />
              <p className="consequence-final-description">
                The crisis is not simply a failure of leadership. It is the
                consequence of a system that places the survival of those in
                power above the interests and future of the nation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PAGE STYLES
      ===================================================== */}

      <style jsx global>{`
        /* =====================================================
           ARCHITECTURE OF POWER
        ===================================================== */

        .aop-section {
          width: 100%;
          padding: 65px 24px 75px;
          background: #10263d;
          color: #ffffff;
          overflow: visible;
        }

        .aop-heading {
          max-width: 850px;
          margin: 0 auto 35px;
          text-align: center;
        }

        .aop-heading h2 {
          margin: 0 0 14px;
          color: #ffffff;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
        }

        .aop-heading p {
          margin: 0;
          color: #cbd5df;
          font-size: 16px;
          line-height: 1.9;
        }

        /* The stage contains the orbit and the details beneath it. */
        .aop-stage {
          position: relative;
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
          overflow: visible;
        }

        /* Fixed square orbit, independent of selection state. */
        .aop-orbit {
          position: relative;
          width: 100%;
          max-width: 760px;
          aspect-ratio: 1 / 1;
          margin: 0 auto;
        }

        .aop-connectors {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
        }

        .aop-connectors .line {
          fill: none;
          stroke: #c6a45c;
          stroke-width: 2.2;
          opacity: 0.8;
        }

        .aop-node {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 145px;
          height: 145px;
          transform: translate(-50%, -50%);
        }

        /* Four fixed positions: one centre and three equally spaced. */
        .node-dictator {
          left: 50%;
          top: 50%;
        }

        .node-military {
          left: 50%;
          top: 15%;
        }

        .node-security {
          left: 80.3%;
          top: 67.5%;
        }

        .node-loyalists {
          left: 19.7%;
          top: 67.5%;
        }

        .aop-circle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          padding: 18px;
          border: 2px solid #c6a45c;
          border-radius: 50%;
          background: #ffffff;
          color: #10263d;
          text-align: center;
          cursor: pointer;
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.22);
          transition:
            background 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        .aop-circle span {
          max-width: 115px;
          font-size: 15px;
          font-weight: 800;
          line-height: 1.6;
        }

        .aop-circle:hover,
        .aop-circle.is-active {
          background: #ffffff;
          border-color: #e4c47c;
          color: #10263d;
          box-shadow: 0 0 0 8px rgba(198, 164, 92, 0.18);
        }

        .aop-circle:focus-visible {
          outline: 3px solid #ffffff;
          outline-offset: 5px;
        }

        /* Selected details are in normal document flow. */
        .aop-selected-view {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 22px;
          width: 100%;
          margin: 24px auto 0;
          padding: 28px 0 35px;
          animation: aopAppear 0.3s ease both;
        }

        .aop-selected-title {
          margin: 0;
          color: #e4c47c;
          font-size: 17px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-align: center;
        }

        .aop-person {
          width: 125px;
          max-width: 125px;
          min-width: 0;
          margin: 0;
          color: #ffffff;
          text-align: center;
        }

        .aop-photo {
          width: 100%;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          border: 2px solid #c6a45c;
          border-radius: 50%;
          background: #1c3b55;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.25);
        }

        .aop-photo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          border-radius: 50%;
        }

        .aop-person h3 {
          margin: 9px 0 4px;
          color: #e4c47c;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }

        .aop-person p {
          max-width: 125px;
          margin: 0 auto;
          color: #d2dbe3;
          font-size: 10px;
          line-height: 1.5;
        }

        .aop-leader {
          width: 125px;
          text-align: center;
        }

        .aop-leader-person {
          margin: 0 auto;
        }

        .aop-leader-label {
          margin: 5px 0 0;
          color: #c6a45c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-align: center;
          white-space: nowrap;
        }

        .aop-portrait-layout {
          display: grid;
          grid-template-columns: repeat(3, 125px);
          justify-content: center;
          gap: 22px;
          width: 100%;
        }

        /* Family portraits are centred and spaced evenly. */
        .aop-layout-dictator .aop-portrait-layout {
          grid-template-columns: repeat(2, 125px);
          gap: 45px;
        }

        @keyframes aopAppear {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =====================================================
           FEAR SECTION
        ===================================================== */

        .fear-section {
          position: relative;
          clear: both;
          width: 100%;
          background: #ffffff;
          color: #101f35;
        }

        .fear-header {
          padding: 75px 24px 55px;
          text-align: center;
          background: #ffffff;
        }

        .fear-header-label {
          margin: 0 0 17px;
          color: #9b7940;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.25em;
        }

        .fear-header h2 {
          margin: 0;
          color: #101f35;
          font-size: clamp(54px, 9vw, 88px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: 0.08em;
        }

        .fear-header h3 {
          max-width: 850px;
          margin: 20px auto 0;
          color: #101f35;
          font-size: clamp(21px, 3vw, 32px);
          font-weight: 900;
          line-height: 1.35;
          letter-spacing: 0.035em;
        }

        .fear-header-divider {
          width: 85px;
          height: 3px;
          margin: 25px auto;
          background: #c6a45c;
        }

        .fear-header-intro {
          max-width: 750px;
          margin: 0 auto;
          color: #647184;
          font-size: 15px;
          line-height: 1.9;
        }

        .fear-framework {
          padding: 55px 24px 65px;
          background: #101f35;
          color: #ffffff;
        }

        .fear-circle-panel {
          max-width: 800px;
          margin: 0 auto;
        }

       

.fear-circle-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.fear-sector {
  transition: transform 0.35s ease;
}

.fear-sector-shape {
  fill: #ffffff;
  stroke: #c6a45c;
  stroke-width: 2.2;
  transition:
    fill 0.3s ease,
    stroke 0.3s ease,
    filter 0.3s ease;
}

.fear-sector.is-hovered .fear-sector-shape {
  fill: #203d5c;
  stroke: #e6c987;
  stroke-width: 3;
  filter: drop-shadow(0 5px 9px rgba(0, 0, 0, 0.3));
}

.fear-sector-hit {
  cursor: pointer;
  fill: transparent;
  stroke: transparent;
  pointer-events: all;
  outline: none;
}

.fear-sector-hit:focus-visible {
  stroke: #c6a45c;
  stroke-width: 4;
}

.fear-sector-letter {
  fill: #101f35;
  font-size: 38px;
  font-weight: 900;
  pointer-events: none;
}

.fear-sector-label {
  fill: #101f35;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 0.035em;
  pointer-events: none;
}

.fear-sector-content {
  overflow: visible;
  pointer-events: none;
}

.fear-sector-content-inner {
  width: 125px;
  height: 95px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3px;
  color: #ffffff;
  text-align: center;
}

.fear-sector-content-letter {
  margin-bottom: 4px;
  color: #e6c987;
  font-size: 23px;
  font-weight: 900;
  line-height: 1.1;
}

.fear-sector-content-title {
  color: #ffffff;
  font-size: 10px;
  font-weight: 900;
  line-height: 1.3;
  text-transform: uppercase;
}

.fear-sector-content-description {
  margin-top: 5px;
  color: #ffffff;
  font-size: 8px;
  font-weight: 500;
  line-height: 1.35;
}

.fear-circle-centre {
  fill: #101f35;
  stroke: #c6a45c;
  stroke-width: 3;
  pointer-events: none;
}

.fear-circle-centre-text {
  fill: #ffffff;
  font-size: 17px;
  font-weight: 900;
  letter-spacing: 0.08em;
  pointer-events: none;
}


        .fear-selected-description {
          display: flex;
          align-items: center;
          gap: 18px;
          max-width: 650px;
          margin: 35px auto 0;
          padding: 22px 25px;
          border: 1px solid rgba(198, 164, 92, 0.65);
          background: rgba(255, 255, 255, 0.045);
        }

        .fear-selected-description > span {
          display: flex;
          flex: 0 0 52px;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border: 1px solid #c6a45c;
          color: #e6c987;
          font-size: 26px;
          font-weight: 900;
        }

        .fear-selected-description h3 {
          margin: 0 0 5px;
          color: #e6c987;
          font-size: 17px;
          font-weight: 900;
          text-transform: uppercase;
        }

        .fear-selected-description p {
          margin: 0;
          color: #d2dbe3;
          font-size: 13px;
          line-height: 1.7;
        }

        .fear-framework-statement {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          max-width: 950px;
          margin: 55px auto 0;
        }

        .fear-framework-statement p {
          max-width: 720px;
          margin: 0;
          color: #ffffff;
          font-size: clamp(17px, 2.5vw, 23px);
          font-weight: 700;
          line-height: 1.7;
          text-align: center;
        }

        .fear-statement-line {
          flex: 1;
          max-width: 75px;
          height: 1px;
          background: #c6a45c;
        }

        .fear-pillars-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 85px 24px 100px;
        }

        .fear-pillars-heading {
          max-width: 800px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .fear-eyebrow {
          margin: 0 0 12px;
          color: #9b7940;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.22em;
        }

        .fear-pillars-heading h2 {
          margin: 0;
          color: #101f35;
          font-size: clamp(27px, 4vw, 39px);
          font-weight: 900;
          line-height: 1.25;
        }

        .fear-pillars-heading > p:last-child {
          max-width: 680px;
          margin: 15px auto 0;
          color: #647184;
          font-size: 14px;
          line-height: 1.9;
        }

        .fear-pillars-list {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .fear-pillar {
          border: 1px solid #e5e0d5;
          background: #ffffff;
          transition: border-color 0.25s ease;
        }

        .fear-pillar.is-open {
          border-color: #c6a45c;
        }

        .fear-pillar-trigger {
          display: grid;
          grid-template-columns: 65px minmax(0, 1fr) 48px;
          align-items: center;
          width: 100%;
          min-height: 115px;
          padding: 20px 25px;
          border: 0;
          background: #ffffff;
          color: #101f35;
          text-align: left;
          cursor: pointer;
        }

        .fear-pillar-number {
          color: #9b7940;
          font-size: 16px;
          font-weight: 900;
          letter-spacing: 0.08em;
        }

        .fear-pillar-heading {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .fear-pillar-letter {
          color: #9b7940;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.2em;
        }

        .fear-pillar-title {
          color: #101f35;
          font-size: clamp(18px, 2.4vw, 24px);
          font-weight: 900;
          line-height: 1.3;
          text-transform: uppercase;
        }

        .fear-pillar-subtitle {
          color: #647184;
          font-size: 13px;
          line-height: 1.65;
        }

        .fear-pillar-control {
          position: relative;
          display: block;
          width: 37px;
          height: 37px;
          margin-left: auto;
          border-top: 2px solid #c6a45c;
          border-right: 2px solid #c6a45c;
        }

        .fear-pillar-control span {
          position: absolute;
          top: 17px;
          left: 7px;
          display: block;
          width: 19px;
          height: 2px;
          background: #9b7940;
          transition: transform 0.25s ease;
        }

        .fear-pillar-control span:last-child {
          transform: rotate(90deg);
        }

        .fear-pillar.is-open .fear-pillar-control span:last-child {
          transform: rotate(0deg);
        }

        .fear-pillar-content {
          padding: 0 30px 35px;
          border-top: 1px solid #e8e2d6;
          animation: fearContentAppear 0.3s ease both;
        }

        @keyframes fearContentAppear {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fear-pillar-overview {
          display: grid;
          grid-template-columns: minmax(240px, 0.8fr) minmax(0, 1.2fr);
          gap: 35px;
          align-items: center;
          padding: 32px 0 38px;
        }

        .fear-pillar-image {
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #142b45;
        }

        .fear-pillar-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .fear-pillar-vision h3 {
          margin: 0 0 14px;
          color: #101f35;
          font-size: 24px;
          font-weight: 900;
          text-transform: uppercase;
        }

        .fear-pillar-vision > p:last-child {
          margin: 0;
          color: #5e6b7b;
          font-size: 14px;
          line-height: 2;
        }

        .fear-development {
          padding-top: 30px;
          border-top: 1px solid #e5e0d5;
        }

        .fear-development-heading {
          margin-bottom: 24px;
        }

        .fear-development-heading h3 {
          margin: 0;
          color: #101f35;
          font-size: 23px;
          font-weight: 900;
        }

        .fear-development-heading > p:last-child {
          margin: 9px 0 0;
          color: #647184;
          font-size: 13px;
          line-height: 1.8;
        }

        .fear-area-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .fear-area-card {
          min-height: 150px;
          padding: 22px;
          border: 1px solid #e5e0d5;
          background: #fcfbf8;
        }

        .fear-area-card > span {
          display: block;
          margin-bottom: 12px;
          color: #9b7940;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.12em;
        }

        .fear-area-card h4 {
          margin: 0 0 9px;
          color: #101f35;
          font-size: 14px;
          font-weight: 900;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .fear-area-card p {
          margin: 0;
          color: #647184;
          font-size: 13px;
          line-height: 1.8;
        }

        /* =====================================================
           NATIONAL CONSEQUENCES
        ===================================================== */

        .consequence-section {
          width: 100%;
          padding: 90px 24px 100px;
          background: #101f35;
          color: #ffffff;
        }

        .consequence-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
        }

        .consequence-heading {
          max-width: 850px;
          margin: 0 auto 60px;
          text-align: center;
        }

        .consequence-heading > p:first-child {
          margin: 0 0 18px;
          color: #c6a45c;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.25em;
        }

        .consequence-heading h2 {
          margin: 0;
          color: #ffffff;
          font-size: clamp(29px, 4.5vw, 48px);
          font-weight: 900;
          line-height: 1.2;
          letter-spacing: 0.035em;
        }

        .consequence-heading h2 span {
          display: block;
          margin-top: 10px;
          color: #e6c987;
        }

        .consequence-divider {
          width: 80px;
          height: 3px;
          margin: 28px auto;
          background: #c6a45c;
        }

        .consequence-intro {
          max-width: 740px;
          margin: 0 auto;
          color: #d2dbe3;
          font-size: 15px;
          line-height: 1.9;
        }

        .consequence-diagram {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .consequence-foundation {
          width: min(100%, 650px);
          padding: 34px 35px;
          border: 1px solid #c6a45c;
          background: #ffffff;
          color: #101f35;
          text-align: center;
        }

        .consequence-number {
          display: block;
          margin-bottom: 13px;
          color: #9b7940;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.2em;
        }

        .consequence-label {
          margin: 0 0 12px;
          color: #9b7940;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.2em;
        }

        .consequence-foundation h3,
        .consequence-card h3 {
          margin: 0;
          color: #101f35;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 900;
          line-height: 1.3;
        }

        .consequence-description {
          max-width: 500px;
          margin: 13px auto 0;
          color: #647184;
          font-size: 13px;
          line-height: 1.8;
        }

        .consequence-branches {
          position: relative;
          width: 70%;
          height: 90px;
        }

        .branch-vertical {
          position: absolute;
          top: 0;
          left: 50%;
          width: 2px;
          height: 44px;
          background: #c6a45c;
          transform: translateX(-50%);
        }

        .branch-horizontal {
          position: absolute;
          top: 43px;
          left: 25%;
          width: 50%;
          height: 2px;
          background: #c6a45c;
        }

        .branch-left,
        .branch-right {
          position: absolute;
          top: 43px;
          width: 2px;
          height: 47px;
          background: #c6a45c;
        }

        .branch-left {
          left: 25%;
        }

        .branch-right {
          right: 25%;
        }

        .consequence-middle {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
          width: 100%;
        }

        .consequence-card {
          min-height: 245px;
          padding: 32px 28px;
          border: 1px solid rgba(198, 164, 92, 0.8);
          background: #ffffff;
          color: #101f35;
          text-align: center;
        }

        .consequence-card > p:last-child {
          max-width: 420px;
          margin: 14px auto 0;
          color: #647184;
          font-size: 13px;
          line-height: 1.9;
        }

        .consequence-converge {
          position: relative;
          width: 75%;
          height: 105px;
        }

        .converge-left,
        .converge-right {
          position: absolute;
          top: 0;
          width: 2px;
          height: 50px;
          background: #c6a45c;
        }

        .converge-left {
          left: 16.67%;
        }

        .converge-right {
          right: 16.67%;
        }

        .converge-horizontal {
          position: absolute;
          top: 49px;
          left: 16.67%;
          width: 66.66%;
          height: 2px;
          background: #c6a45c;
        }

        .converge-vertical {
          position: absolute;
          top: 49px;
          left: 50%;
          width: 2px;
          height: 56px;
          background: #c6a45c;
        }

        .converge-arrow {
          position: absolute;
          bottom: -1px;
          left: calc(50% - 6px);
          width: 12px;
          height: 12px;
          border-right: 2px solid #c6a45c;
          border-bottom: 2px solid #c6a45c;
          transform: rotate(45deg);
        }

        .consequence-final {
          width: min(100%, 800px);
          padding: 38px 35px 42px;
          border: 1px solid #c6a45c;
          background: #ffffff;
          color: #101f35;
          text-align: center;
        }

        .consequence-final-label {
          margin: 0 0 12px;
          color: #9b7940;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.22em;
        }

        .consequence-final h3 {
          margin: 0;
          color: #101f35;
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 900;
          line-height: 1.2;
        }

        .consequence-final-divider {
          width: 75px;
          height: 3px;
          margin: 22px auto;
          background: #c6a45c;
        }

        .consequence-final-description {
          max-width: 660px;
          margin: 0 auto;
          color: #647184;
          font-size: 14px;
          line-height: 1.9;
        }

        /* =====================================================
           TABLET
        ===================================================== */

        @media (max-width: 900px) and (min-width: 601px) {
          .aop-orbit {
            max-width: 650px;
          }

          .aop-node {
            width: 120px;
            height: 120px;
          }

          .aop-circle {
            padding: 12px;
          }

          .aop-circle span {
            font-size: 13px;
          }

          .aop-person {
            width: 105px;
            max-width: 105px;
          }

          .aop-person h3 {
            font-size: 11px;
          }

          .aop-person p {
            font-size: 9px;
          }

          .aop-leader {
            width: 105px;
          }

          .aop-portrait-layout {
            grid-template-columns: repeat(3, 105px);
            gap: 14px;
          }

          .aop-layout-dictator .aop-portrait-layout {
            grid-template-columns: repeat(2, 105px);
            gap: 35px;
          }

          .fear-pillar-overview {
            grid-template-columns: minmax(200px, 0.8fr) minmax(0, 1.2fr);
            gap: 24px;
          }
        }

        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 600px) {
          .aop-section {
            padding: 45px 15px 50px;
          }

          .aop-heading {
            margin-bottom: 15px;
          }

          .aop-heading p {
            font-size: 14px;
          }

          /*
            Keep the same orbit geometry on mobile.
            The circles remain in fixed positions instead of
            becoming a grid or changing position when selected.
          */
          .aop-orbit {
            width: 100%;
            max-width: 430px;
            aspect-ratio: 1 / 1;
          }

          .aop-connectors {
            display: block;
          }

          .aop-connectors .line {
            stroke-width: 2.5;
          }

          .aop-node {
            width: clamp(78px, 22vw, 105px);
            height: clamp(78px, 22vw, 105px);
          }

          .aop-circle {
            width: 100%;
            height: 100%;
            padding: 7px;
          }

          .aop-circle span {
            font-size: clamp(9px, 2.7vw, 11px);
            line-height: 1.3;
          }

          .aop-selected-view {
            gap: 18px;
            margin-top: 16px;
            padding: 20px 0 10px;
          }

          .aop-selected-title {
            width: 100%;
            font-size: 14px;
            line-height: 1.5;
          }

          .aop-leader {
            width: 112px;
          }

          .aop-leader-person {
            width: 112px;
            max-width: 112px;
          }

          .aop-leader-label {
            font-size: 9px;
          }

          .aop-portrait-layout {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 10px;
            width: 100%;
          }

          .aop-layout-dictator .aop-portrait-layout {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
            width: min(100%, 280px);
          }

          .aop-person {
            width: 100%;
            max-width: none;
          }

          .aop-person h3 {
            margin-top: 8px;
            font-size: 10px;
            line-height: 1.45;
          }

          .aop-person p {
            font-size: 9px;
            line-height: 1.5;
          }

          .fear-header {
            padding: 55px 18px 40px;
          }

          .fear-header-label {
            font-size: 10px;
            line-height: 1.7;
          }

          .fear-header h3 {
            font-size: 21px;
          }

          .fear-header-intro {
            font-size: 13px;
          }

          .fear-framework {
            padding: 40px 15px 50px;
          }

          .fear-circle-wrap {
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

          .fear-sector-letter {
            font-size: 35px;
          }

          .fear-sector-label {
            font-size: 8px;
          }

          .fear-selected-description {
            align-items: flex-start;
            gap: 13px;
            margin-top: 25px;
            padding: 17px;
          }

          .fear-selected-description > span {
            flex-basis: 42px;
            width: 42px;
            height: 42px;
            font-size: 21px;
          }

          .fear-selected-description h3 {
            font-size: 14px;
            line-height: 1.5;
          }

          .fear-selected-description p {
            font-size: 12px;
          }

          .fear-framework-statement {
            gap: 10px;
            margin-top: 35px;
          }

          .fear-framework-statement p {
            font-size: 15px;
          }

          .fear-statement-line {
            max-width: 20px;
          }

          .fear-pillars-container {
            padding: 60px 15px 65px;
          }

          .fear-pillars-heading {
            margin-bottom: 30px;
          }

          .fear-pillars-heading h2 {
            font-size: 27px;
          }

          .fear-pillar-trigger {
            grid-template-columns: 35px minmax(0, 1fr) 35px;
            min-height: 105px;
            padding: 17px 13px;
            gap: 8px;
          }

          .fear-pillar-number {
            font-size: 13px;
          }

          .fear-pillar-title {
            font-size: 16px;
          }

          .fear-pillar-subtitle {
            font-size: 11px;
          }

          .fear-pillar-control {
            width: 29px;
            height: 29px;
          }

          .fear-pillar-control span {
            top: 13px;
            left: 5px;
            width: 16px;
          }

          .fear-pillar-content {
            padding: 0 15px 25px;
          }

          .fear-pillar-overview {
            grid-template-columns: 1fr;
            gap: 22px;
            padding: 22px 0 27px;
          }

          .fear-pillar-image {
            aspect-ratio: 16 / 9;
          }

          .fear-pillar-vision h3 {
            font-size: 20px;
          }

          .fear-pillar-vision > p:last-child {
            font-size: 13px;
          }

          .fear-development-heading h3 {
            font-size: 20px;
          }

          .fear-area-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .fear-area-card {
            min-height: 0;
            padding: 18px;
          }

          .consequence-section {
            padding: 60px 17px 70px;
          }

          .consequence-heading {
            margin-bottom: 40px;
          }

          .consequence-heading > p:first-child {
            font-size: 10px;
          }

          .consequence-intro {
            font-size: 13px;
          }

          .consequence-foundation {
            padding: 27px 19px;
          }

          .consequence-foundation h3,
          .consequence-card h3 {
            font-size: 23px;
          }

          .consequence-branches {
            width: 75%;
            height: 65px;
          }

          .branch-vertical {
            height: 32px;
          }

          .branch-horizontal {
            top: 31px;
          }

          .branch-left,
          .branch-right {
            top: 31px;
            height: 34px;
          }

          .consequence-middle {
            grid-template-columns: 1fr;
            gap: 13px;
          }

          .consequence-card {
            min-height: 0;
            padding: 27px 20px;
          }

          .consequence-converge {
            width: 75%;
            height: 75px;
          }

          .converge-left,
          .converge-right {
            height: 35px;
          }

          .converge-horizontal {
            top: 34px;
          }

          .converge-vertical {
            top: 34px;
            height: 40px;
          }

          .consequence-final {
            padding: 30px 19px 32px;
          }

          .consequence-final h3 {
            font-size: 29px;
          }

          .consequence-final-description {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aop-section *,
          .aop-section *::before,
          .aop-section *::after,
          .fear-section *,
          .fear-section *::before,
          .fear-section *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
