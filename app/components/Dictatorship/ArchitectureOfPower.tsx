
"use client";

import { useState } from "react";

type GroupId = "dictator" | "military" | "security" | "loyalists";

type Person = {
  name: string;
  description: string;
  image: string;
};

const groups: Record<GroupId, Person[]> = {
  dictator: [
    {
      name: "Isaias Afwerki",
      description:
        "ኣብ ልዕሊ መንግስቲን ትካላቱን ውልቃዊ ቁጽጽር ዘካይድ ቀንዲ ሰብ።",
      image: "/images/isaias-afwerki-1.png",
    },
    {
      name: "Saba Haile",
      description:
        "በዓልቲ ቤት ኢሳያስ ኣፍወርቂ፡ ኣባል ናይቲ ኣብ ዙርያ ፕረዚደንት ዘሎ ናይ ስድራቤት ውሽጣዊ ክቢ።",
      image: "/images/wife.png",
    },
    {
      name: "Abraham Afewerki",
      description:
        "ወዲ ኢሳያስ ኣፍወርቂ፡ ኣባል ናይታ ፕረዚደንታዊት ስድራቤት።",
      image: "/images/son.png",
    },
  ],

  military: [
    {
      name: "Filipos Weldehyones",
      description: "ሓላፊ ስታፍ ሓይልታት ምክልኻል።",
      image: "/images/military-filios-woldeyohannes.png",
    },
    {
      name: "Tekle Kiflay (Manjus)",
      description: "ላዕለዋይ ኣዛዚ ወተሃደራዊ ሓይሊ።",
      image: "/images/military-tekle-manjus.png",
    },
    {
      name: "Military Commander 3",
      description: "ላዕለዋይ ወተሃደራዊ መሻርኽቲ።",
      image: "/images/military-commander-3.png",
    },
  ],

  security: [
    {
      name: "Abraha Kassa Nemariam",
      description: "ሓላፊ ሃገራዊ ጸጥታ።",
      image: "/images/security-abraha-kassa.png",
    },
    {
      name: "Security Official 2",
      description: "ላዕለዋይ ሰብ ኣብ መሓውር ሃገራዊ ጸጥታ።",
      image: "/images/security-official-2.png",
    },
    {
      name: "Security Official 3",
      description: "ላዕለዋይ ሰብ ኣብ መሓውር ሃገራዊ ጸጥታ።",
      image: "/images/security-official-3.png",
    },
  ],

  loyalists: [
    {
      name: "Yemane Gebreab",
      description: "ሓላፊ ፖለቲካዊ ጉዳያት PFDJ።",
      image: "/images/political-yemane-gebreab.png",
    },
    {
      name: "Yemane Gebremeskel",
      description: "ሚኒስተር ዜና።",
      image: "/images/political-yemane-gebremeskel.png",
    },
    {
      name: "Hagos Ghebrehiwot",
      description: "ሓላፊ ቁጠባዊ ጉዳያት PFDJ።",
      image: "/images/political-hagos-gebrehiwot.png",
    },
  ],
};

const circleLabels: Record<GroupId, string> = {
  dictator: "ኣምባገነን",
  military: "ወተሃደራዊ ኣዘዝቲ",
  security: "መሓውር ጸጥታ",
  loyalists: "ፖለቲካዊ ደገፍቲ",
};

const groupDescriptions: Record<GroupId, string> = {
  dictator: "ኣምባገነንን ኣባላት ስድራቤቱን",
  military: "ላዕለዎት ወተሃደራዊ ኣዘዝቲ",
  security: "ላዕለዎት ሰበስልጣን ጸጥታ",
  loyalists: "ላዕለዎት ፖለቲካዊ ደገፍቲ",
};

function Portrait({
  person,
  featured = false,
}: {
  person: Person;
  featured?: boolean;
}) {
  return (
    <article
      className={`aop-person ${featured ? "aop-person-featured" : ""}`}
    >
      <div className="aop-photo">
        <img src={person.image} alt={person.name} />
      </div>

      <h3>{person.name}</h3>
      <p>{person.description}</p>
    </article>
  );
}

function Circle({
  group,
  active,
  onActivate,
  onHover,
}: {
  group: GroupId;
  active: boolean;
  onActivate: () => void;
  onHover: (group: GroupId) => void;
}) {
  return (
    <button
      type="button"
      className={`aop-circle aop-${group} ${active ? "is-active" : ""}`}
      onMouseEnter={() => onHover(group)}
      onClick={onActivate}
      aria-pressed={active}
    >
      <span>{circleLabels[group]}</span>
    </button>
  );
}

export default function ArchitectureOfPower() {
  const [activeGroup, setActiveGroup] = useState<GroupId | null>(null);

  const activate = (group: GroupId) => {
    setActiveGroup((current) => (current === group ? null : group));
  };

  const handleMouseEnter = (group: GroupId) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setActiveGroup(group);
    }
  };

  const resetOnMouseLeave = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setActiveGroup(null);
    }
  };

  const selectedMembers =
    activeGroup === "dictator"
      ? groups.dictator.slice(1)
      : activeGroup
        ? groups[activeGroup]
        : [];

  return (
    <>
      {/* INTRODUCTION */}
      <header className="bg-white px-5 py-16 text-center md:px-10 md:py-20">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#9b7940]">
          ኣምባገነን ኢሳያስ ኣፍወርቂ
        </p>

        <h2 className="text-3xl font-black uppercase leading-tight tracking-wide text-black md:text-5xl">
          ምልኪ ሓደ ሰብ
        </h2>

        <div className="mx-auto mt-7 h-[2px] w-24 bg-[#101f35]" />
      </header>

      {/* ARCHITECTURE OF POWER */}
      <section className="aop-section">
        <div className="aop-heading">
          <h2>መሓውር ስልጣን</h2>
          <p>
            ኣብ መንጎ ማእከላይ መሪሕነትን ኣብ ዙርያኡ ዘለዉ
            ትካላትን ዘሎ ርክባት ዳህስሱ።
          </p>
        </div>

        <div
          className={`aop-stage ${activeGroup ? "has-selection" : ""}`}
          data-active={activeGroup ?? "none"}
          onMouseLeave={resetOnMouseLeave}
        >
          {/* CIRCLE DIAGRAM */}
          <div className="aop-diagram">
            <svg
              className="aop-connectors"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="line line-military" d="M500 300 L150 105" />
              <path className="line line-security" d="M500 300 L850 105" />
              <path className="line line-loyalists" d="M500 300 L500 520" />
            </svg>

            <div className="aop-node node-dictator">
              <Circle
                group="dictator"
                active={activeGroup === "dictator"}
                onActivate={() => activate("dictator")}
                onHover={handleMouseEnter}
              />
            </div>

            <div className="aop-node node-military">
              <Circle
                group="military"
                active={activeGroup === "military"}
                onActivate={() => activate("military")}
                onHover={handleMouseEnter}
              />
            </div>

            <div className="aop-node node-security">
              <Circle
                group="security"
                active={activeGroup === "security"}
                onActivate={() => activate("security")}
                onHover={handleMouseEnter}
              />
            </div>

            <div className="aop-node node-loyalists">
              <Circle
                group="loyalists"
                active={activeGroup === "loyalists"}
                onActivate={() => activate("loyalists")}
                onHover={handleMouseEnter}
              />
            </div>
          </div>

          {/* EXPANDED INFORMATION */}
          {activeGroup !== null && (
            <div className="aop-details" key={activeGroup}>
              {/* SELECTED GROUP HEADING */}
              <div className="aop-details-heading">
                <p className="aop-eyebrow">ዝርዝር ሓበሬታ</p>
                <h2>{groupDescriptions[activeGroup]}</h2>
              </div>

              {/* CENTRAL LEADERSHIP */}
              <div className="aop-leader">
                <Portrait
                  person={groups.dictator[0]}
                  featured
                />
                <p className="aop-leader-label">
                  CENTRAL LEADERSHIP
                </p>
              </div>

              {/* SELECTED GROUP MEMBERS */}
              <div className="aop-portrait-layout">
                {selectedMembers.map((person) => (
                  <Portrait
                    key={person.name}
                    person={person}
                  />
                ))}
              </div>

              <button
                type="button"
                className="aop-reset-button"
                onClick={() => setActiveGroup(null)}
              >
                <span aria-hidden="true">×</span>
                <span>ዕጸው</span>
              </button>
            </div>
          )}
        </div>

        <div className="aop-instructions">
          {activeGroup
            ? "ናብ ካልእ ክቢ ብምጥዋቕ ካልእ ጉጅለ ክትርእዩ ትኽእሉ። ንምዕጻው ድማ ዕጸው ዝብል ቁልፊ ጠውቑ።"
            : "ኣብ ሓደ ክቢ ጠውቑ ወይ መዳፍኩም ኣብ ልዕሊኡ ኣንብሩ፡ ኣባላቱ ንምርኣይ።"}
        </div>
      </section>

      <style jsx global>{`
        .aop-section {
          width: 100%;
          padding: 65px 24px 75px;
          background: #10263d;
          color: #ffffff;
          overflow: hidden;
          font-family: "Noto Sans Ethiopic", Nyala, serif;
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
          font-weight: 700;
        }

        .aop-heading p {
          margin: 0;
          color: #cbd5df;
          font-size: 16px;
          line-height: 1.9;
        }

        /* DIAGRAM */

        .aop-stage {
          width: 100%;
          max-width: 1150px;
          margin: 0 auto;
        }

        .aop-diagram {
          position: relative;
          width: 100%;
          height: 600px;
          isolation: isolate;
          transition: height 0.45s ease;
        }

        .aop-connectors {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .aop-connectors .line {
          fill: none;
          stroke: #c6a45c;
          stroke-width: 2;
          opacity: 0.75;
          transition: opacity 0.25s ease;
        }

        .aop-node {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          transition:
            left 0.5s ease,
            right 0.5s ease,
            top 0.5s ease,
            bottom 0.5s ease,
            opacity 0.3s ease,
            transform 0.5s ease;
        }

        /* ORIGINAL POSITIONS */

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

        /* CIRCLES */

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
          font-weight: 700;
          line-height: 1.7;
        }

        .aop-circle:hover,
        .aop-circle.is-active {
          border-color: #e4c47c;
          background: #ffffff;
          color: #10263d;
          box-shadow: 0 0 0 8px rgba(198, 164, 92, 0.18);
        }

        .aop-circle:focus-visible {
          outline: 3px solid #ffffff;
          outline-offset: 5px;
        }

        /* EXPANDED TOP ROW */

        .aop-stage.has-selection .aop-diagram {
          height: 225px;
        }

        .aop-stage.has-selection .aop-connectors {
          opacity: 0;
        }

        .aop-stage.has-selection .aop-node {
          top: 50%;
          bottom: auto;
          left: 50%;
          right: auto;
          transform: translate(-50%, -50%);
        }

        /* Dictator stays in the middle */

        .aop-stage.has-selection .node-dictator {
          left: 50%;
          opacity: 1;
          pointer-events: auto;
        }

        /* Three remaining circles form the top row */

        .aop-stage[data-active="military"] .node-security {
          left: 83.33%;
        }

        .aop-stage[data-active="military"] .node-loyalists {
          left: 16.67%;
        }

        .aop-stage[data-active="security"] .node-military {
          left: 16.67%;
        }

        .aop-stage[data-active="security"] .node-loyalists {
          left: 83.33%;
        }

        .aop-stage[data-active="loyalists"] .node-military {
          left: 16.67%;
        }

        .aop-stage[data-active="loyalists"] .node-security {
          left: 83.33%;
        }

        /* Selected circle disappears */

        .aop-stage[data-active="dictator"] .node-dictator,
        .aop-stage[data-active="military"] .node-military,
        .aop-stage[data-active="security"] .node-security,
        .aop-stage[data-active="loyalists"] .node-loyalists {
          opacity: 0;
          pointer-events: none;
          visibility: hidden;
        }

        .aop-stage.has-selection .aop-circle {
          width: 125px;
          height: 125px;
        }

        .aop-stage.has-selection .aop-circle span {
          font-size: 13px;
        }

        /* DETAILS */

        .aop-details {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
          padding: 25px 30px 35px;
          border-top: 1px solid rgba(198, 164, 92, 0.65);
          animation: aopAppear 0.4s ease both;
        }

        .aop-details-heading {
          margin: 0 auto 25px;
          text-align: center;
        }

        .aop-eyebrow {
          margin: 0 0 8px;
          color: #c6a45c;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.12em;
        }

        .aop-details-heading h2 {
          margin: 0;
          color: #ffffff;
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 700;
          line-height: 1.7;
        }

        /* ISAIAS — CENTRAL LEADERSHIP */

        .aop-leader {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin: 0 auto 35px;
          text-align: center;
        }

        .aop-leader .aop-person {
          width: 160px;
          max-width: 160px;
        }

        .aop-leader .aop-photo {
          width: 160px;
          height: 160px;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
        }

        .aop-leader .aop-person h3 {
          margin-top: 12px;
        }

        .aop-leader-label {
          margin: 5px 0 0;
          color: #c6a45c;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.12em;
        }

        /* SELECTED GROUP MEMBERS */

        .aop-portrait-layout {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: start;
          gap: clamp(16px, 3vw, 45px);
          max-width: 850px;
          margin: 0 auto;
        }

        .aop-person {
          min-width: 0;
          max-width: 210px;
          margin: 0 auto;
          text-align: center;
          color: #ffffff;
        }

        .aop-photo {
          width: 150px;
          height: 150px;
          margin: 0 auto;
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
          object-position: center top;
        }

        .aop-person h3 {
          margin: 13px 0 7px;
          color: #e4c47c;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .aop-person p {
          margin: 0 auto;
          max-width: 245px;
          color: #d2dbe3;
          font-size: 13px;
          line-height: 1.9;
        }

        /* RESET */

        .aop-reset-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 42px;
          margin: 30px auto 0;
          padding: 9px 17px;
          border: 1px solid rgba(228, 196, 124, 0.75);
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.3s ease, color 0.3s ease;
        }

        .aop-reset-button:hover {
          background: #c6a45c;
          color: #10263d;
        }

        .aop-reset-button span:first-child {
          font-family: Arial, sans-serif;
          font-size: 22px;
          line-height: 1;
        }

        .aop-instructions {
          min-height: 24px;
          margin: 25px auto 0;
          color: #bdc9d4;
          text-align: center;
          font-size: 13px;
          line-height: 1.9;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .aop-diagram {
            height: 540px;
          }

          .aop-circle {
            width: 120px;
            height: 120px;
            padding: 12px;
          }

          .aop-circle span {
            font-size: 13px;
          }

          .aop-stage.has-selection .aop-diagram {
            height: 190px;
          }

          .aop-stage.has-selection .aop-circle {
            width: 105px;
            height: 105px;
          }

          .aop-photo {
            width: 125px;
            height: 125px;
          }

          .aop-leader .aop-photo {
            width: 145px;
            height: 145px;
          }

          .aop-person h3 {
            font-size: 14px;
          }

          .aop-person p {
            font-size: 12px;
          }
        }

        /* MOBILE */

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

          /* Original four-circle arrangement */

          .aop-diagram {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            justify-items: center;
            align-items: center;
            gap: 22px 10px;
            height: auto;
            min-height: 275px;
            padding: 15px 0 25px;
          }

          .aop-connectors {
            display: none;
          }

          .aop-node {
            position: static;
            inset: auto;
            transform: none;
            width: 100%;
            display: flex;
            justify-content: center;
          }

          .node-dictator,
          .node-military,
          .node-security,
          .node-loyalists {
            left: auto;
            right: auto;
            top: auto;
            bottom: auto;
            transform: none;
          }

          .aop-circle {
            width: 112px;
            height: 112px;
            padding: 12px;
          }

          .aop-circle span {
            font-size: 12px;
          }

          /* Expanded mobile diagram: three circles across */

          .aop-stage.has-selection .aop-diagram {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            align-items: center;
            justify-items: center;
            gap: 5px;
            height: 135px;
            min-height: 135px;
            padding: 5px 0 15px;
          }

          .aop-stage.has-selection .aop-node {
            position: static;
            inset: auto;
            width: 100%;
            transform: none;
          }

          .aop-stage.has-selection .node-dictator {
            grid-column: 2;
            grid-row: 1;
          }

          .aop-stage.has-selection .node-military {
            grid-column: 1;
            grid-row: 1;
          }

          .aop-stage.has-selection .node-security {
            grid-column: 3;
            grid-row: 1;
          }

          .aop-stage.has-selection .node-loyalists {
            grid-column: 3;
            grid-row: 1;
          }

          /* Reposition the remaining circles for each selection */

          .aop-stage[data-active="military"] .node-security {
            grid-column: 3;
          }

          .aop-stage[data-active="military"] .node-loyalists {
            grid-column: 1;
          }

          .aop-stage[data-active="security"] .node-military {
            grid-column: 1;
          }

          .aop-stage[data-active="security"] .node-loyalists {
            grid-column: 3;
          }

          .aop-stage[data-active="loyalists"] .node-military {
            grid-column: 1;
          }

          .aop-stage[data-active="loyalists"] .node-security {
            grid-column: 3;
          }

          .aop-stage.has-selection .aop-circle {
            width: 88px;
            height: 88px;
            padding: 7px;
          }

          .aop-stage.has-selection .aop-circle span {
            font-size: 10px;
            line-height: 1.5;
          }

          .aop-details {
            margin-top: 5px;
            padding: 22px 0;
          }

          .aop-details-heading {
            margin-bottom: 22px;
          }

          .aop-details-heading h2 {
            font-size: 20px;
            line-height: 1.7;
          }

          .aop-leader {
            margin-bottom: 28px;
          }

          .aop-leader .aop-person {
            width: 125px;
            max-width: 125px;
          }

          .aop-leader .aop-photo {
            width: 125px;
            height: 125px;
          }

          .aop-portrait-layout {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 9px;
          }

          .aop-person {
            width: 100%;
            max-width: none;
          }

          .aop-photo {
            width: min(100%, 100px);
            height: auto;
            aspect-ratio: 1 / 1;
          }

          .aop-person h3 {
            margin-top: 9px;
            font-size: 11px;
            line-height: 1.6;
          }

          .aop-person p {
            font-size: 10px;
            line-height: 1.7;
          }

          .aop-reset-button {
            min-height: 40px;
            padding: 8px 12px;
            font-size: 11px;
          }

          .aop-instructions {
            font-size: 12px;
            line-height: 1.8;
            padding: 0 8px;
          }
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

        @media (prefers-reduced-motion: reduce) {
          .aop-section *,
          .aop-section *::before,
          .aop-section *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  );
}
