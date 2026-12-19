
import Image from "next/image";
import Link from "next/link";
import {
  chairperson,
  nationalLeadership,
} from "./structure/structureData";

const activities = [
  {
    number: "01",
    title: "Prepare to Fill the Vacuum in Eritrea",
    description:
      "Prepare the institutional, administrative and human capacity needed for a responsible democratic transition and the reconstruction of national institutions.",
  },
  {
    number: "02",
    title: "Media & Advocacy",
    description:
      "Communicate ANM's positions, raise awareness, challenge misinformation and engage national and international audiences.",
  },
  {
    number: "03",
    title: "Policy Development",
    description:
      "Develop practical policy proposals for democratic governance, economic development, education, healthcare and national reconstruction.",
  },
  {
    number: "04",
    title: "Research & Analysis",
    description:
      "Study Eritrea's political, economic, social and institutional challenges and produce evidence-based recommendations.",
  },
  {
    number: "05",
    title: "Articulate the National Agenda",
    description:
      "Clearly express the movement's political positions, national priorities and vision for the future.",
  },
];

const departments = [
  {
    leader: "Semere Tekle",
    image: "/images/semere-leader.png",
    title: "Defence Policy and Programs",
    responsibility: "National defence and security policy.",
    location: "Israel",
  },
  {
    leader: "Efrem Teklu",
    image: "/images/efrem-leader.png",
    title: "Organizational affairs",
    responsibility: "Organizational development and coordination.",
    location: "Israel",
  },
  {
    leader: "Habtom Habteslassie",
    image: "/images/habtom-leader.png",
    title: "Education Policy & Programs",
    responsibility: "Education policy and cultural revival.",
    location: "Israel",
  },
  {
    leader: "Okbay Aynealem",
    image: "/images/okbay-leader.png",
    title: "ANM Israel Chairperson",
    responsibility: "ANM coordination and activities in Israel.",
    location: "Israel",
  },
  {
    leader: "Mhreteab Tesfay",
    image: "/images/mhreteab-leader.png",
    title: "Public Affairs",
    responsibility: "Public engagement and communications.",
    location: " United Kingdom",
  },
  {
    leader: "Solomon Ftwi",
    image: "/images/solomon-leader.png",
    title: "ANM Europe Chairperson",
    responsibility: "European coordination and leadership.",
    location: "Holland",
  },
  {
    leader: "Desale Habtay",
    image: "/images/desale-leader.png",
    title: "ANM Sweden Chairperson",
    responsibility: "Political leadership and coordination.",
    location: "Sweden",
  },
  {
    leader: "Ghirmay Berhe",
    image: "/images/ghirmay-leader.png",
    title: "ANM Ethiopia Chairperson",
    responsibility: "Political leadership and coordination.",
    location: "Ethiopia",
  },
];

const executiveResponsibilities: Record<
  string,
  {
    role: string;
    responsibility: string;
    location: string;
  }
> = {
  "Daniel Temelso": {
    role: "Organizational Structure & Development",
    responsibility:
      "Strengthening ANM's organizational structure and capacity.",
    location: "Israel",
  },
  "Yehshelu Gebremariam": {
    role: "Political Affairs",
    responsibility: "Political strategy and political affairs.",
    location: "Israel",
  },
  "Futsum Kidane": {
    role: "Communications & Media",
    responsibility: "Public communication, media and advocacy.",
    location: "Germany",
  },
  "Asmerom Tesfahuney": {
    role: "International Relations Affairs",
    responsibility: "International relations and external engagement.",
    location: "United Kingdom",
  },
};

function PersonCard({
  name,
  image,
  title,
  responsibility,
  location,
}: {
  name: string;
  image?: string;
  title: string;
  responsibility: string;
  location: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[280px] text-center">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/15 bg-[#173653]">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 280px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/45">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Photograph unavailable
            </span>
          </div>
        )}
      </div>

      <div className="px-2 pt-3 sm:px-3 sm:pt-4">
        <h4 className="text-xs font-extrabold leading-snug text-white sm:text-base">
          {name}
        </h4>

        <p className="mt-2 text-[10px] font-bold uppercase leading-snug tracking-wide text-[#c9a45c] sm:text-xs">
          {title}
        </p>

        <p className="mt-2 text-[10px] leading-relaxed text-white/70 sm:text-xs sm:leading-5">
          {responsibility}
        </p>

        <p className="mt-2 text-[10px] font-semibold text-white/55 sm:text-xs">
          Location: {location}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  count,
}: {
  eyebrow: string;
  title: string;
  description: string;
  count?: string;
}) {
  return (
    <div className="relative left-1/2 mb-6 w-screen -translate-x-1/2 bg-white px-4 py-6 text-[#142b45] sm:mb-10 sm:px-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#a77d32] sm:mb-2 sm:text-xs sm:tracking-[0.22em]">
          {eyebrow}
        </p>

        <h3 className="text-lg font-extrabold sm:text-3xl">
          {title}
        </h3>

        <div className="my-2 h-1 w-10 rounded-full bg-[#c9a45c] sm:my-4 sm:w-14" />

        <p className="max-w-3xl text-xs leading-5 text-[#526174] sm:text-sm sm:leading-7 lg:text-base">
          {description}
        </p>

        {count && (
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#a77d32]">
            {count}
          </p>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#142b45] text-white">
      {/* FULL-SCREEN VIDEO HERO */}
      <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-black text-white">
        <iframe
          src="https://player.vimeo.com/video/1253124339?autoplay=1&muted=1&loop=1&background=1&controls=0&title=0&byline=0&portrait=0"
          className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Aga'azian National Movement – About"
        />

        <div className="pointer-events-none absolute inset-0 z-[1] bg-black/35" />

        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4 text-center">
          <div className="max-w-5xl" />
        </div>
      </section>

      {/* WHO WE ARE */}
      <section
        id="who-we-are"
        className="bg-[#142b45] px-3 py-9 text-white sm:px-8 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          {/* FULL-WIDTH WHITE INTRODUCTION */}
          <div className="relative left-1/2 mb-7 w-screen -translate-x-1/2 bg-white px-5 py-8 text-center text-[#142b45] sm:mb-12 sm:px-10 sm:py-12">
            <h2 className="text-2xl font-extrabold sm:text-4xl lg:text-5xl">
              Who We Are
            </h2>

            <div className="mx-auto my-3 h-1 w-10 rounded-full bg-[#c9a45c] sm:my-5 sm:w-14" />

            <p className="mx-auto max-w-4xl text-xs font-semibold leading-6 text-[#526174] sm:text-lg sm:leading-8">
              The Aga'azian National Movement (ANM) is a national
              political movement of the Tigrinya nation, committed
              to direct democracy and a prosperous future.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {[
              {
                title: "Nation",
                description:
                  "Preserving our history, Ge'ez language, culture, and Orit heritage.",
              },
              {
                title: "Direct Democracy",
                description:
                  "Popular sovereignty and accountable leadership.",
              },
              {
                title: "Economy",
                description:
                  "Enterprise, industrialization and prosperity.",
              },
              {
                title: "Institutions",
                description:
                  "Constitutional government, rule of law and accountability.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="min-w-0 border border-white/15 bg-[#173653] p-3 transition duration-300 hover:border-[#c9a45c]/70 sm:p-6 lg:p-7"
              >
                <h3 className="mb-2 text-sm font-extrabold leading-snug text-white sm:mb-3 sm:text-lg">
                  {item.title}
                </h3>

                <p className="text-[11px] leading-[1.65] text-white/70 sm:text-sm sm:leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-4xl text-center text-xs leading-6 text-white/65 sm:mt-10 sm:text-base sm:leading-7">
            ANM carries forward a historical legacy of the Tigrinya national
            cultural identity, advancing this heritage through democratic institutions, economic development,
            modernization, and cultural renewal.
          </p>
        </div>
      </section>

      {/* LEADERSHIP AND ORGANIZATION */}
      <section
        id="leadership-structure"
        className="bg-[#102944] px-3 py-9 text-white sm:px-8 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-14">
            <h2 className="text-2xl font-extrabold sm:text-4xl lg:text-5xl">
              Leadership
            </h2>

            <div className="mx-auto my-3 h-1 w-10 rounded-full bg-[#c9a45c] sm:my-5 sm:w-14" />

            <p className="text-xs leading-5 text-white/75 sm:text-sm sm:leading-7 lg:text-base">
              Meet the people entrusted with leading the movement
              and the organizational structures through which ANM
              carries out its responsibilities.
            </p>
          </div>

          {/* CHAIRPERSON PROFILE */}
          <section
            id="chairperson"
            className="mx-auto max-w-5xl overflow-hidden border border-[#c9a45c]/50 bg-[#173653]"
          >
            <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr]">
              {/* PORTRAIT AND NAME */}
              <div>
                <div className="relative aspect-[4/5] w-full">
                  {chairperson.image ? (
                    <Image
                      src={chairperson.image}
                      alt={chairperson.name}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-white/45">
                      Photograph unavailable
                    </div>
                  )}
                </div>

                <div className="border-t-4 border-[#c9a45c] px-4 py-5 text-center sm:px-6">
                  <h3 className="text-lg font-extrabold text-white sm:text-2xl">
                    {chairperson.name}
                  </h3>

                  <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#c9a45c] sm:text-sm">
                    {chairperson.position}
                  </p>
                </div>
              </div>

              {/* BIOGRAPHY INTRODUCTION */}
              <div className="flex flex-col justify-center px-5 py-7 sm:px-8 sm:py-10 lg:px-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c9a45c]">
                  National Leadership
                </p>

                <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  Biography
                </h3>

                <div className="my-5 h-1 w-12 bg-[#c9a45c]" />

                <p className="text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                  Dr. Habtom Mehari Ghebrezghiabher is the Founder and
                  Chairperson of the Aga'azian National Movement (ANM),
                  established to fill Eritrea's leadership vacuum and
                  provide the Tigrinya nation with a clear political
                  direction and a national vision.
                </p>

                <Link
                  href="/about/chairperson"
                  className="mt-7 inline-flex w-fit items-center gap-3 border border-[#c9a45c] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#c9a45c] transition duration-300 hover:bg-[#c9a45c] hover:text-[#142b45] sm:text-sm"
                >
                  Read Full Biography
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>

          <div className="mx-auto my-6 h-8 w-px bg-[#c9a45c] sm:my-10 sm:h-12" />

          {/* NATIONAL EXECUTIVE COUNCIL */}
          <div className="mb-10 sm:mb-16">
            <div className="mb-5 text-center sm:mb-9">
              <h3 className="text-lg font-extrabold sm:text-3xl">
                ANM National Executive Council
              </h3>

              <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-white/65 sm:mt-3 sm:text-sm sm:leading-7">
                The executive leadership responsible for coordinating
                the movement's national direction and principal areas
                of responsibility.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {nationalLeadership.map((leader) => {
                const assignment = executiveResponsibilities[leader.name];

                return (
                  <div
                    key={leader.name}
                    className="min-w-0 overflow-hidden border border-white/15 bg-[#173653] transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c]/70"
                  >
                    <div className="relative aspect-[4/5]">
                      {leader.image ? (
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 25vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-[#173653] text-white/45">
                          Photograph unavailable
                        </div>
                      )}
                    </div>

                    <div className="min-h-[165px] p-2.5 text-center sm:min-h-[195px] sm:p-5">
                      <p className="mb-1 text-[8px] font-bold uppercase tracking-[0.12em] text-[#c9a45c] sm:mb-2 sm:text-[10px] sm:tracking-[0.16em]">
                        Executive Council Member
                      </p>

                      <h4 className="text-xs font-extrabold leading-snug text-white sm:text-base">
                        {leader.name}
                      </h4>

                      {assignment && (
                        <>
                          <p className="mt-2 text-[10px] font-bold uppercase leading-snug tracking-wide text-[#c9a45c] sm:mt-3 sm:text-xs">
                            {assignment.role}
                          </p>

                          <p className="mt-1 text-[10px] leading-relaxed text-white/70 sm:text-xs sm:leading-5">
                            {assignment.responsibility}
                          </p>

                          <p className="mt-2 text-[10px] font-semibold text-white/55 sm:text-xs">
                            Location: {assignment.location}
                          </p>
                        </>
                      )}

                      {!assignment && (
                        <p className="mt-2 text-[10px] font-semibold text-white/55 sm:text-xs">
                          Location: To be confirmed
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ANM LEADERSHIP */}
          <section
            id="departments"
            className="scroll-mt-24 pb-9 sm:pb-16"
          >
            <SectionHeading
              eyebrow="Organizational Leadership"
              title="ANM Leadership"
              description="Meet the leaders responsible for coordinating the movement's departments and organizational activities."
            />

            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-3 gap-y-8 px-2 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-14 sm:px-8 lg:grid-cols-4 lg:px-12">
              {departments.map((department) => (
                <article
                  key={department.leader}
                  className="min-w-0"
                >
                  <PersonCard
                    name={department.leader}
                    image={department.image}
                    title={department.title}
                    responsibility={department.responsibility}
                    location={department.location}
                  />
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section
        id="what-we-do"
        className="bg-[#142b45] pb-9 text-white sm:pb-20"
      >
        <div className="w-full bg-white px-4 py-7 text-center text-[#142b45] sm:px-8 sm:py-12 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a77d32] sm:text-sm sm:tracking-[0.25em]">
              Our Work
            </p>

            <h2 className="text-2xl font-extrabold sm:text-4xl lg:text-5xl">
              What We Do
            </h2>

            <div className="mx-auto my-3 h-1 w-10 rounded-full bg-[#c9a45c] sm:my-5 sm:w-14" />

            <p className="mx-auto max-w-3xl text-xs leading-6 text-[#526174] sm:text-base sm:leading-7">
              ANM works to prepare, organize, advocate and develop
              the ideas, policies and institutional foundations
              needed for a democratic future.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-3 pt-7 sm:px-8 sm:pt-14 lg:px-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-2">
            {activities.map((activity) => (
              <div
                key={activity.number}
                className="min-w-0 border border-white/15 bg-[#173653] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a45c]/70 sm:p-6 lg:p-8"
              >
                <span className="text-2xl font-extrabold text-[#c9a45c] sm:text-3xl">
                  {activity.number}
                </span>

                <h3 className="mt-2 text-sm font-extrabold leading-snug text-white sm:mt-4 sm:text-xl">
                  {activity.title}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-white/70 sm:mt-3 sm:text-sm sm:leading-7">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANM MEDIA PLATFORMS */}
      <section
        id="media-platforms"
        className="w-full bg-[#142b45] pb-9 text-white sm:pb-20"
      >
        {/* FULL-WIDTH WHITE INTRODUCTION */}
        <div className="w-full bg-white px-5 py-8 text-center text-[#142b45] sm:px-10 sm:py-10">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a77d32] sm:text-xs">
            Media & Communications
          </p>

          <h3 className="text-2xl font-extrabold text-[#142b45] sm:text-3xl">
            Our Media Platforms
          </h3>

          <div className="mx-auto my-3 h-1 w-10 bg-[#c9a45c] sm:w-14" />

          <p className="mx-auto max-w-3xl text-xs leading-6 text-[#526174] sm:text-sm sm:leading-7">
            ANM advances its media and public communication activities
            through platforms that inform audiences, amplify the Tigrinya
            voice, and bring regional, national and international affairs
            into public discussion.
          </p>
        </div>

        {/* THREE MEDIA CARDS */}
        <div className="mx-auto mt-8 max-w-7xl px-3 sm:mt-12 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">

            {/* RED SEA NEXUS */}
            <a
              href="https://redseanexus.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c] sm:p-8"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c9a45c]">
                Regional & International Media
              </p>

              <h4 className="mt-3 text-xl font-extrabold text-[#142b45] sm:text-2xl">
                Red Sea Nexus
              </h4>

              <p className="mt-3 flex-1 text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
                An English-language media and analysis platform focused
                on the Red Sea region, the Horn of Africa, geopolitics,
                regional developments and international affairs.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a45c] transition group-hover:text-[#142b45]">
                Visit Red Sea Nexus <span aria-hidden="true">→</span>
              </span>
            </a>

            {/* Zena Agazian */}
            <a
              href="https://www.zenaagazian.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c] sm:p-8"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c9a45c]">
                Tigrinya-Language Media
              </p>

              <h4 className="mt-3 text-xl font-extrabold text-[#142b45] sm:text-2xl">
                Zena Agazian – ዜና ኣግኣዝያን
              </h4>

              <p className="mt-3 flex-1 text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
                A Tigrinya-language news and media platform dedicated
                to informing the public, covering political and social
                developments, and providing a voice for public discussion.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a45c] transition group-hover:text-[#142b45]">
                Visit Zena Agazian <span aria-hidden="true">→</span>
              </span>
            </a>

             {/* AGazian NEWS YOUTUBE */}
            <a
              href="https://www.youtube.com/@AgazianNewsTV"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c] sm:p-8"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c9a45c]">
                Video & Broadcasting
              </p>

              <h4 className="mt-3 text-xl font-extrabold text-[#142b45] sm:text-2xl">
                Agazian News
              </h4>

              <p className="mt-3 flex-1 text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
                Agazian News television and video platform featuring
                news coverage, interviews, discussions and programmes
                about Eritrea and regional developments.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a45c] transition group-hover:text-[#142b45]">
                Visit YouTube Channel <span aria-hidden="true">→</span>
              </span>
            </a>

            {/* ANM FACEBOOK */}
            <a
              href="https://www.facebook.com/AGAAZIANISRAEL"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c] sm:p-8"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c9a45c]">
                Official Social Media
              </p>

              <h4 className="mt-3 text-xl font-extrabold text-[#142b45] sm:text-2xl">
                ANM Facebook
              </h4>

              <p className="mt-3 flex-1 text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
                ANM's official Facebook platform for movement updates,
                public announcements, advocacy, news and engagement
                with supporters and the wider community.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a45c] transition group-hover:text-[#142b45]">
                Visit ANM Facebook <span aria-hidden="true">→</span>
              </span>
            </a>

          </div>
        </div>
      </section>

      {/* WHITE SEPARATION BEFORE FOOTER */}
      <div className="h-6 w-full bg-white sm:h-10" />
    </main>
  );
}
