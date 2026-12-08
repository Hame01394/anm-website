
"use client";

import { useEffect, useRef, useState } from "react";

import FutureVision from "./FutureVision";
import VisionPillars from "./VisionPillars";
import NationalStruggle from "./NationalStruggle";

const VIMEO_VIDEO_ID = "1252304041";

function MovementMetrics() {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = sectionRef.current;

    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const duration = 2000;
    const startTime = performance.now();
    let frame: number;

    const animate = (now: number) => {
      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * 26000));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [started]);

  const metrics = [
    {
      value: "500+",
      label: "Registered Members",
      description: "People formally affiliated with ANM.",
    },
    {
      value: `${count.toLocaleString()}+`,
      label: "Social Media Followers",
      description: "People following ANM's official Facebook page.",
      link: "https://www.facebook.com/AGAAZIANISRAEL",
    },
    {
      value: "10K+",
      label: "Website Visitors",
      description: "People visiting the ANM website.",
    },
  ];

  return (
    <section
      className="w-full bg-white px-6 py-14 text-[#142b45] md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#9b7940]">
            Aga'azian National Movement
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            A National Movement of the Tigrinya Nation for Freedom, Prosperity and National Dignity.
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#142b45]/70">
            Ending one-man rule. Establishing direct democracy. Building strong institutions. Creating a prosperous Eritrea rooted in its cultural heritage.
          </p>
        </div>

        <div
          ref={sectionRef}
          className="grid grid-cols-1 divide-y divide-[#142b45]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {metrics.map((metric) => {
            const content = (
              <>
                <div className="text-4xl font-extrabold tracking-tight text-[#9b7940] md:text-5xl">
                  {metric.value}
                </div>

                <h3 className="mt-3 text-sm font-bold uppercase tracking-wider text-[#142b45]">
                  {metric.label}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[#142b45]/65">
                  {metric.description}
                </p>
              </>
            );

            return metric.link ? (
              <a
                key={metric.label}
                href={metric.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the official ANM Facebook page"
                className="group block px-5 py-7 text-center transition-colors sm:py-3"
              >
                {content}
              </a>
            ) : (
              <div
                key={metric.label}
                className="px-5 py-7 text-center sm:py-3"
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function HomeExperience() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);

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

  return (
    <div className="bg-[#f8f5ed] text-[#142b45]">

      {/* HERO VIDEO */}

      <section
        className="relative min-h-[calc(100svh-80px)] w-full overflow-hidden bg-[#142b45]"
        aria-label="ANM introductory film"
      >
        <iframe
          ref={iframeRef}
          src={`https://player.vimeo.com/video/${VIMEO_VIDEO_ID}?autoplay=1&muted=1&loop=1&background=1&controls=0&title=0&byline=0&portrait=0`}
          title="ANM introductory film"
          className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />

        {/* VIDEO OVERLAY */}

        <div className="pointer-events-none absolute inset-0 bg-[#091725]/20" />

        {/* CENTER AUDIO BUTTON */}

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

      {/* MOVEMENT STATISTICS */}

      <MovementMetrics />

      {/* FOUR PILLARS */}

      <div className="w-full bg-[#142b45] text-white">
        <VisionPillars />
      </div>

      {/* NATIONAL STRUGGLE */}

      <NationalStruggle />

      {/* FUTURE VISION */}

      <FutureVision />

    </div>
  );
}
