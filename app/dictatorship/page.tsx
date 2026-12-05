"use client";

import { useState } from "react";

/* =========================================================
   TYPES
========================================================= */

type GroupId = "dictator" | "military" | "security" | "loyalists";

type Person = {
  name: string;
  description: string;
  image: string;
};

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
      image: "/images/isaias-afwerki-1.png",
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
      "Governing through violence, intimidation and the threat of punishment.",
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

/* =========================================================
   FEAR INTERACTIVE FOUR-QUARTER CIRCLE
========================================================= */

function FearCircle({
  activeFear,
  onSelect,
}: {
  activeFear: FearId;
  onSelect: (id: FearId) => void;
}) {
  const sectors = [
    {
      id: "fear" as FearId,
      letter: "F",
      title: "FEAR",
      path: "M180 180 L180 25 A155 155 0 0 1 335 180 Z",
      x: 245,
      y: 105,
    },
    {
      id: "corruption" as FearId,
      letter: "E",
      title: "ENTRENCHED",
      path: "M180 180 L335 180 A155 155 0 0 1 180 335 Z",
      x: 250,
      y: 255,
    },
    {
      id: "incompetence" as FearId,
      letter: "A",
      title: "ADMINISTRATIVE",
      path: "M180 180 L180 335 A155 155 0 0 1 25 180 Z",
      x: 105,
      y: 255,
    },
    {
      id: "accountability" as FearId,
      letter: "R",
      title: "REFUSAL",
      path: "M180 180 L25 180 A155 155 0 0 1 180 25 Z",
      x: 105,
      y: 105,
    },
  ];

  return (
    <div className="fear-circle-wrap">
      <svg
        viewBox="0 0 360 360"
        className="fear-circle-svg"
        role="group"
        aria-label="Four characteristics of dictatorship"
      >
        {sectors.map((sector) => {
          const active = activeFear === sector.id;

          return (
            <g
              key={sector.id}
              className={`fear-sector ${active ? "is-active" : ""}`}
              onClick={() => onSelect(sector.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(sector.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${sector.letter}: ${fearPillars.find((item) => item.id === sector.id)?.title}`}
              aria-pressed={active}
            >
              <path d={sector.path} className="fear-sector-shape" />

              <text
                x={sector.x}
                y={sector.y - 8}
                className="fear-sector-letter"
                textAnchor="middle"
              >
                {sector.letter}
              </text>

              <text
                x={sector.x}
                y={sector.y + 19}
                className="fear-sector-label"
                textAnchor="middle"
              >
                {sector.title}
              </text>
            </g>
          );
        })}

        <circle cx="180" cy="180" r="39" className="fear-circle-centre" />

        <text
          x="180"
          y="187"
          className="fear-circle-centre-text"
          textAnchor="middle"
        >
          FEAR
        </text>
      </svg>

      <p className="fear-circle-hint">
        SELECT EACH CHARACTERISTIC TO EXPLORE
      </p>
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

  /* Desktop hover: every circle can be selected immediately. */
  const handleMouseEnter = (group: GroupId) => {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover)").matches
  ) {
    setHoveredGroup(group);
  }
};

  /* Mobile tap: tap once to open, tap the same circle to close. */
  const handleMobileSelect = (group: GroupId) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setActiveGroup((current) => (current === group ? null : group));
    }
  };

  const handleFearSelect = (id: FearId) => {
    setActiveFear(id);
    setOpenFear(id);
  };

  return (
    <main className="w-full overflow-hidden">
            {/* =====================================================
          SECTION 1 — HERO
      ===================================================== */}

      <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#101f35] text-white">
        {/* DICTATOR HERO IMAGE */}
        <div className="absolute inset-0">
          <img
            src="/images/isaias-afwerki-1.png"
            alt="Isaias Afwerki"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* DARK OVERLAY */}
        <div className="pointer-events-none absolute inset-0 bg-[#101f35]/55" />

        
      </section>

      {/* =====================================================
          SECTION 2 — ARCHITECTURE OF POWER
      ===================================================== */}

      <header className="bg-white px-5 py-16 text-center md:px-10 md:py-20">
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
  className={`aop-stage ${displayedGroup ? "has-selection" : ""}`}
  data-active={displayedGroup ?? "none"}
  onMouseLeave={() => setHoveredGroup(null)}
>
          <svg
            className="aop-connectors"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="line" d="M500 300 L150 105" />
            <path className="line" d="M500 300 L850 105" />
            <path className="line" d="M500 300 L500 520" />
          </svg>

          {/* CENTRAL DICTATOR CIRCLE */}
          <div className="aop-node node-dictator">
            <Circle
              group="dictator"
              active={activeGroup === "dictator"}
              onHover={handleMouseEnter}
              onSelect={handleMobileSelect}
            />
          </div>

          {/* MILITARY */}
          <div className="aop-node node-military">
            <Circle
              group="military"
              active={activeGroup === "military"}
              onHover={handleMouseEnter}
              onSelect={handleMobileSelect}
            />
          </div>

          {/* SECURITY */}
          <div className="aop-node node-security">
            <Circle
              group="security"
              active={activeGroup === "security"}
              onHover={handleMouseEnter}
              onSelect={handleMobileSelect}
            />
          </div>

          {/* POLITICAL LOYALISTS */}
          <div className="aop-node node-loyalists">
            <Circle
              group="loyalists"
              active={activeGroup === "loyalists"}
              onHover={handleMouseEnter}
              onSelect={handleMobileSelect}
            />
          </div>

          {/* EXPANDED GROUP */}
          {displayedGroup !== null && (
            <div
              className={`aop-selected-view aop-layout-${activeGroup}`}
              key={activeGroup}
            >
              <h2 className="aop-selected-title">
                {displayedGroup === "dictator"
  ? "DICTATOR AND FAMILY"
  : displayedGroup
    ? circleLabels[displayedGroup].toUpperCase()
    : ""}
              </h2>

              {/* CENTRAL LEADERSHIP */}
              <div className="aop-leader">
                <Portrait
                  person={groups.dictator[0]}
                  className="aop-leader-person"
                />

                <p className="aop-leader-label">CENTRAL LEADERSHIP</p>
              </div>

              {/* SELECTED GROUP MEMBERS */}
              <div className="aop-portrait-layout">
                {(
  displayedGroup === "dictator"
    ? groups.dictator.slice(1)
    : displayedGroup
      ? groups[displayedGroup]
      : []
).map((person, index) => (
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
          <p className="fear-header-label">THE CONSEQUENCES OF DICTATORSHIP</p>

          <h2>FEAR</h2>

          <h3>THE FEAR SYSTEM: FOUR CHARACTERISTICS OF DICTATORSHIP</h3>

          <div className="fear-header-divider" />

          <p className="fear-header-intro">
            Explore each characteristic. Select a sector to understand how
            dictatorship operates and sustains its power.
          </p>
        </header>

        <div className="fear-framework">
          <div className="fear-circle-panel">
            <FearCircle
              activeFear={activeFear}
              onSelect={handleFearSelect}
            />

            <div className="fear-selected-description">
              <span>
                {fearPillars.find((pillar) => pillar.id === activeFear)?.letter}
              </span>

              <div>
                <h3>
                  {fearPillars.find((pillar) => pillar.id === activeFear)?.title}
                </h3>

                <p>
                  {fearPillars.find((pillar) => pillar.id === activeFear)?.subtitle}
                </p>
              </div>
            </div>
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

        {/* FOUR EXPANDABLE CHARACTERISTICS */}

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
          SECTION 4 — THE SYSTEM OF FEAR: NATIONAL CONSEQUENCES
      ===================================================== */}

      <section
        id="national-consequences"
        className="consequence-section"
      >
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

        .aop-stage {
          position: relative;
          width: 100%;
          max-width: 1150px;
          height: 600px;
          margin: 0 auto;
          isolation: isolate;
          overflow: visible;
        }

        .aop-stage.has-selection {
          height: 790px;
        }

        .aop-connectors {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
          transition: opacity 0.25s ease;
        }

        .aop-connectors .line {
          fill: none;
          stroke: #c6a45c;
          stroke-width: 2;
          opacity: 0.75;
        }

        .aop-stage.has-selection .aop-connectors {
          opacity: 0;
        }

        .aop-node {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          transition:
            left 0.4s ease,
            right 0.4s ease,
            top 0.4s ease,
            bottom 0.4s ease,
            opacity 0.25s ease,
            transform 0.4s ease;
        }

        /* INITIAL CIRCLE POSITIONS */

        .node-dictator {
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }

        .node-military {
          left: 7%;
          top: 7%;
        }

        .node-security {
          right: 7%;
          top: 7%;
        }

        .node-loyalists {
          left: 50%;
          bottom: 3%;
          transform: translateX(-50%);
        }

        .aop-circle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 145px;
          height: 145px;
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
            box-shadow 0.3s ease,
            transform 0.3s ease;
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

        /* SELECTED GROUP VIEW */

        .aop-selected-view {
  position: relative !important;
  inset: auto !important;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  grid-column: 1 / -1;
  grid-row: auto;
  width: 100%;
  height: auto;
  min-height: 0;
  margin: 0;
  padding: 30px 0 35px;
  overflow: visible;
  transform: none !important;
  z-index: 1;
}

.aop-stage.has-selection {
  display: grid;
  height: auto !important;
  min-height: 0;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: min-content;
  align-content: start;
  overflow: visible;
  padding-bottom: 35px;
}

.aop-section {
  position: relative;
  height: auto;
  min-height: 0;
  overflow: visible;
}

.fear-section {
  position: relative;
  clear: both;
  width: 100%;
  height: auto;
  min-height: 0;
  margin-top: 0;
  z-index: 0;
}

        .aop-selected-title {
          position: absolute;
          top: 190px;
          left: 50%;
          width: max-content;
          max-width: 80%;
          transform: translateX(-50%);
          margin: 0;
          color: #e4c47c;
          font-size: 17px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-align: center;
        }

        /* ALL PORTRAITS ARE CIRCULAR */

        .aop-person {
          width: 125px;
          max-width: 125px;
          min-width: 0;
          margin: 0;
          text-align: center;
          color: #ffffff;
          pointer-events: auto;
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
          margin: 0 auto;
          max-width: 125px;
          color: #d2dbe3;
          font-size: 10px;
          line-height: 1.5;
        }

        /* CENTRAL LEADERSHIP */

        .aop-leader {
          position: absolute;
          top: 230px;
          left: 50%;
          width: 125px;
          transform: translateX(-50%);
          text-align: center;
        }

        .aop-leader-person {
          margin: 0 auto;
        }

        .aop-leader-person h3 {
          display: block;
        }

        .aop-leader-person > p {
          display: none;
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

        /* THREE REMAINING CIRCLES — EVEN TOP ROW */

        .aop-stage.has-selection .aop-node {
          top: 5%;
          bottom: auto;
          left: 50%;
          right: auto;
          transform: translateX(-50%);
        }

        .aop-stage.has-selection .node-dictator,
        .aop-stage.has-selection .node-military,
        .aop-stage.has-selection .node-security,
        .aop-stage.has-selection .node-loyalists {
          bottom: auto;
        }

        /* When DICTATOR is selected: military, security, loyalists */

        .aop-stage[data-active="dictator"] .node-dictator {
          display: none;
        }

        .aop-stage[data-active="dictator"] .node-military {
          left: 16.666%;
        }

        .aop-stage[data-active="dictator"] .node-security {
          left: 50%;
        }

        .aop-stage[data-active="dictator"] .node-loyalists {
          left: 83.333%;
        }

        /* When MILITARY is selected: dictator, security, loyalists */

        .aop-stage[data-active="military"] .node-military {
          display: none;
        }

        .aop-stage[data-active="military"] .node-dictator {
          left: 16.666%;
        }

        .aop-stage[data-active="military"] .node-security {
          left: 50%;
        }

        .aop-stage[data-active="military"] .node-loyalists {
          left: 83.333%;
        }

        /* When SECURITY is selected: dictator, military, loyalists */

        .aop-stage[data-active="security"] .node-security {
          display: none;
        }

        .aop-stage[data-active="security"] .node-dictator {
          left: 16.666%;
        }

        .aop-stage[data-active="security"] .node-military {
          left: 50%;
        }

        .aop-stage[data-active="security"] .node-loyalists {
          left: 83.333%;
        }

        /* When LOYALISTS are selected: dictator, military, security */

        .aop-stage[data-active="loyalists"] .node-loyalists {
          display: none;
        }

        .aop-stage[data-active="loyalists"] .node-dictator {
          left: 16.666%;
        }

        .aop-stage[data-active="loyalists"] .node-military {
          left: 50%;
        }

        .aop-stage[data-active="loyalists"] .node-security {
          left: 83.333%;
        }

        /* GROUP MEMBER PORTRAITS */

        .aop-portrait-layout {
          position: absolute;
          top: 475px;
          left: 50%;
          display: grid;
          grid-template-columns: repeat(3, 125px);
          gap: 22px;
          transform: translateX(-50%);
        }

        /* Dictator and Family: only wife and son below Isaias */

        .aop-layout-dictator .aop-selected-title {
          top: 190px;
        }

        .aop-layout-dictator .aop-leader {
          top: 230px;
        }

        .aop-layout-dictator .aop-portrait-layout {
          top: 485px;
          grid-template-columns: repeat(2, 125px);
          gap: 55px;
        }

        /* Center the two family members as a pair */

        .aop-layout-dictator .aop-group-person-1 {
          grid-column: 1;
        }

        .aop-layout-dictator .aop-group-person-2 {
          grid-column: 2;
        }

        /* Military, security and loyalist group layouts */

        .aop-layout-military .aop-selected-title,
        .aop-layout-security .aop-selected-title,
        .aop-layout-loyalists .aop-selected-title {
          top: 190px;
        }

        .aop-layout-military .aop-leader,
        .aop-layout-security .aop-leader,
        .aop-layout-loyalists .aop-leader {
          top: 230px;
        }

        .aop-layout-military .aop-portrait-layout,
        .aop-layout-security .aop-portrait-layout,
        .aop-layout-loyalists .aop-portrait-layout {
          top: 485px;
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

        .fear-circle-wrap {
          width: 100%;
          max-width: 430px;
          margin: 0 auto;
        }

        .fear-circle-svg {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
        }

        .fear-sector {
          cursor: pointer;
          outline: none;
          transform-origin: 180px 180px;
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

        .fear-sector:hover .fear-sector-shape,
        .fear-sector.is-active .fear-sector-shape {
          fill: #e6c987;
          stroke: #ffffff;
          filter: drop-shadow(0 5px 9px rgba(0, 0, 0, 0.3));
        }

        .fear-sector.is-active {
          transform: scale(1.045);
        }

        .fear-sector:focus-visible .fear-sector-shape {
          stroke: #ffffff;
          stroke-width: 5;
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

        .fear-circle-hint {
          margin: 15px 0 0;
          color: #d4dce5;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-align: center;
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

        /* EXPANDABLE FEAR PILLARS */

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
           FINAL NATIONAL CONSEQUENCES DIAGRAM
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
          .aop-stage {
            height: 600px;
          }

          .aop-stage.has-selection {
            height: 760px;
          }

          .aop-circle {
            width: 120px;
            height: 120px;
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

          .aop-layout-dictator .aop-leader {
            top: 220px;
          }

          .aop-layout-dictator .aop-portrait-layout {
            top: 455px;
          }

          .aop-layout-military .aop-leader,
          .aop-layout-security .aop-leader,
          .aop-layout-loyalists .aop-leader {
            top: 220px;
          }

          .aop-layout-military .aop-portrait-layout,
          .aop-layout-security .aop-portrait-layout,
          .aop-layout-loyalists .aop-portrait-layout {
            top: 455px;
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
            margin-bottom: 25px;
          }

          .aop-heading p {
            font-size: 14px;
          }

          .aop-stage,
          .aop-stage.has-selection {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            grid-auto-rows: auto;
            justify-items: center;
            align-items: center;
            gap: 22px 5px;
            height: auto;
            min-height: 0;
            padding: 15px 0 25px;
          }

          .aop-connectors {
            display: none;
          }

          .aop-node {
            position: relative;
            inset: auto !important;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            transform: none !important;
          }

          /* Initial mobile arrangement */

          .aop-stage:not(.has-selection) .node-military {
            grid-column: 1;
            grid-row: 1;
          }

          .aop-stage:not(.has-selection) .node-dictator {
            grid-column: 2;
            grid-row: 1;
          }

          .aop-stage:not(.has-selection) .node-security {
            grid-column: 3;
            grid-row: 1;
          }

          .aop-stage:not(.has-selection) .node-loyalists {
            grid-column: 2;
            grid-row: 2;
          }

          .aop-circle {
            width: min(100%, 105px);
            height: auto;
            aspect-ratio: 1 / 1;
            padding: 8px;
          }

          .aop-circle span {
            font-size: 11px;
            line-height: 1.35;
          }

          /* Selected mobile arrangement: remaining circles in one row */

          .aop-stage.has-selection .aop-node {
            position: relative;
            inset: auto !important;
            top: auto !important;
            right: auto !important;
            bottom: auto !important;
            left: auto !important;
            width: 100%;
            transform: none !important;
          }

          .aop-stage.has-selection .node-dictator,
          .aop-stage.has-selection .node-military,
          .aop-stage.has-selection .node-security,
          .aop-stage.has-selection .node-loyalists {
            grid-row: 1;
          }

          /* Dictator selected: military, security, loyalists */

          .aop-stage[data-active="dictator"] .node-dictator {
            display: none;
          }

          .aop-stage[data-active="dictator"] .node-military {
            grid-column: 1;
          }

          .aop-stage[data-active="dictator"] .node-security {
            grid-column: 2;
          }

          .aop-stage[data-active="dictator"] .node-loyalists {
            grid-column: 3;
          }

          /* Military selected: dictator, security, loyalists */

          .aop-stage[data-active="military"] .node-military {
            display: none;
          }

          .aop-stage[data-active="military"] .node-dictator {
            grid-column: 1;
          }

          .aop-stage[data-active="military"] .node-security {
            grid-column: 2;
          }

          .aop-stage[data-active="military"] .node-loyalists {
            grid-column: 3;
          }

          /* Security selected: dictator, military, loyalists */

          .aop-stage[data-active="security"] .node-security {
            display: none;
          }

          .aop-stage[data-active="security"] .node-dictator {
            grid-column: 1;
          }

          .aop-stage[data-active="security"] .node-military {
            grid-column: 2;
          }

          .aop-stage[data-active="security"] .node-loyalists {
            grid-column: 3;
          }

          /* Loyalists selected: dictator, military, security */

          .aop-stage[data-active="loyalists"] .node-loyalists {
            display: none;
          }

          .aop-stage[data-active="loyalists"] .node-dictator {
            grid-column: 1;
          }

          .aop-stage[data-active="loyalists"] .node-military {
            grid-column: 2;
          }

          .aop-stage[data-active="loyalists"] .node-security {
            grid-column: 3;
          }

          /* Expanded details on mobile */

          .aop-selected-view {
            position: relative;
            inset: auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            grid-column: 1 / -1;
            width: 100%;
            padding: 25px 0 10px;
          }

          .aop-selected-title {
            position: relative;
            inset: auto;
            order: 0;
            width: 100%;
            max-width: 100%;
            transform: none;
            font-size: 14px;
            line-height: 1.5;
          }

          .aop-leader {
            position: relative;
            inset: auto;
            order: 1;
            width: 115px;
            transform: none;
          }

          .aop-leader-person {
            width: 115px;
            max-width: 115px;
          }

          .aop-leader-label {
            font-size: 9px;
          }

          .aop-portrait-layout {
            position: relative;
            inset: auto;
            order: 2;
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            width: 100%;
            gap: 10px;
            transform: none;
          }

          .aop-layout-dictator .aop-portrait-layout {
            position: relative;
            inset: auto;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            width: min(100%, 260px);
            gap: 20px;
            transform: none;
          }

          .aop-layout-dictator .aop-group-person-1,
          .aop-layout-dictator .aop-group-person-2 {
            grid-column: auto;
            grid-row: auto;
          }

          .aop-person {
            width: 100%;
            max-width: none;
          }

          .aop-photo {
            width: 100%;
            aspect-ratio: 1 / 1;
          }

          .aop-person h3 {
            margin-top: 9px;
            font-size: 11px;
            line-height: 1.5;
          }

          .aop-person p {
            font-size: 10px;
            line-height: 1.6;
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
            max-width: 350px;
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

          .branch-horizontal {
            left: 25%;
            width: 50%;
          }

          .branch-left {
            left: 25%;
          }

          .branch-right {
            right: 25%;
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
          /* Keep circles stationary during desktop hover */
@media (hover: hover) and (pointer: fine) {
  .aop-stage:not(.has-selection) .aop-node {
    transition: none;
  }

  .aop-stage:not(.has-selection) .aop-node:hover {
    z-index: 5;
  }
}
      `}</style>
    </main>
  );
}