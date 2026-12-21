
const SITE_URL = "https://www.agazianmovement.com";

const PUBLIC_PAGES = [
  "/",
  "/about",
  "/about/chairperson",
  "/about/structure/committees",
  "/about/structure/departments",
  "/about/structure/regions",
  "/dictatorship",
  "/eritrea-of-tomorrow",
  "/foreign-policy",
  "/foreign-policy/eritrea",
  "/foreign-policy/israel",
  "/foreign-policy/united-states",
  "/foreign-policy/european-union",
  "/foreign-policy/gulf-states",
  "/foreign-policy/asia-pacific",
  "/foreign-policy/red-sea-horn-of-africa",
  "/national-question",
  "/tigrinya-genocide",
  "/take-action",
  "/support-donation",
  "/media",
  "/ti",
  "/ti/about",
  "/ti/dictatorship",
  "/ti/eritrea-of-tomorrow",
  "/ti/national-question",
  "/ti/tigrinya-genocide",
];

export type ANMSource = {
  title: string;
  url: string;
};

type RetrievedPage = {
  title: string;
  url: string;
  path: string;
  content: string;
};

const PAGE_TITLES: Record<string, string> = {
  "/": "ANM Official Website — Home",
  "/about": "About ANM — Who We Are",
  "/about/chairperson": "ANM Leadership — Founder and Chairperson",
  "/about/structure/committees": "ANM Organizational Structure — Committees",
  "/about/structure/departments": "ANM Organizational Structure — Departments",
  "/about/structure/regions": "ANM Organizational Structure — Regions",
  "/dictatorship": "Eritrea Under Dictatorship — ANM Position",
  "/eritrea-of-tomorrow": "Eritrea 2040 — National Vision",
  "/foreign-policy": "ANM Foreign Policy",
  "/foreign-policy/eritrea": "ANM Foreign Policy — Eritrea",
  "/foreign-policy/israel": "ANM Foreign Policy — Israel",
  "/foreign-policy/united-states": "ANM Foreign Policy — United States",
  "/foreign-policy/european-union": "ANM Foreign Policy — European Union",
  "/foreign-policy/gulf-states": "ANM Foreign Policy — Gulf States",
  "/foreign-policy/asia-pacific": "ANM Foreign Policy — Asia-Pacific",
  "/foreign-policy/red-sea-horn-of-africa":
    "ANM Foreign Policy — Red Sea and Horn of Africa",
  "/national-question": "The National Question",
  "/tigrinya-genocide": "The Tigrinya Genocide",
  "/take-action": "Take Action — Join ANM",
  "/support-donation": "Support ANM",
  "/media": "ANM Media",
  "/ti": "ANM Tigrinya Website",
  "/ti/about": "ANM Tigrinya — About",
  "/ti/dictatorship": "ANM Tigrinya — Dictatorship",
  "/ti/eritrea-of-tomorrow": "ANM Tigrinya — Eritrea 2040",
  "/ti/national-question": "ANM Tigrinya — National Question",
  "/ti/tigrinya-genocide": "ANM Tigrinya — Tigrinya Genocide",
};

const TOPIC_KEYWORDS: Record<string, string[]> = {
  "/": [
    "national struggle",
    "Eritrean struggle",
    "history of the movement",
    "history of ANM",
    "why was ANM formed",
    "origins of ANM",
    "national liberation",
    "political history",
    "Eritrea's history",
    "Eritrean history",
    "national movement",
  ],

  "/about": [
    "about ANM",
    "who is ANM",
    "what is ANM",
    "movement",
    "identity",
    "mission",
    "purpose",
    "principles",
    "foundations",
    "organization",
    "organizational structure",
    "national struggle",
    "origins of ANM",
  ],

  "/about/chairperson": [
    "chairperson",
    "chairman",
    "founder",
    "founding chairperson",
    "who leads",
    "movement leader",
    "ANM leader",
    "leadership",
    "Dr Habtom",
    "Habtom Mehari",
  ],

  "/about/structure/committees": [
    "committee",
    "committees",
    "committee members",
    "committee structure",
    "national committee",
    "executive committee",
    "working committee",
    "committee responsibilities",
  ],

  "/about/structure/departments": [
    "department",
    "departments",
    "department heads",
    "department leaders",
    "department structure",
    "department responsibilities",
    "ANM departments",
  ],

  "/about/structure/regions": [
    "region",
    "regions",
    "regional structure",
    "regional organization",
    "regional leadership",
    "regional representatives",
    "ANM regions",
  ],

  "/dictatorship": [
    "dictatorship",
    "dictator",
    "dictatorial rule",
    "authoritarian governance",
    "authoritarian government",
    "authoritarianism",
    "authoritarian regime",
    "political oppression",
    "political repression",
    "political persecution",
    "human rights",
    "human rights crisis",
    "freedom",
    "freedom score",
    "freedom house",
    "political rights",
    "civil liberties",
    "civil rights",
    "political prisoners",
    "prisoners of conscience",
    "arbitrary detention",
    "indefinite detention",
    "forced disappearance",
    "national elections",
    "elections",
    "no elections",
    "democratic elections",
    "political parties",
    "one party",
    "single party",
    "PFDJ",
    "people's front for democracy and justice",
    "national constitution",
    "1997 constitution",
    "constitution",
    "constitutional government",
    "constitution not implemented",
    "freedom of expression",
    "freedom of speech",
    "independent media",
    "free press",
    "press freedom",
    "freedom of assembly",
    "freedom of association",
    "national service",
    "indefinite national service",
    "military service",
    "Isaias",
    "Isaias Afwerki",
    "government repression",
    "political system in Eritrea",
    "Eritrea under dictatorship",
    "crisis in Eritrea",
    "social crisis",
    "economic crisis",
    "demographic crisis",
    "environmental crisis",
    "authoritarian governance documentary",
    "dictatorship documentary",
    "35 years of destruction",
    "documentary topics",
  ],

  "/eritrea-of-tomorrow": [
    "Eritrea 2040",
    "national vision",
    "future vision",
    "industrialization",
    "industrialisation",
    "industrialization targets",
    "industrialisation targets",
    "industry",
    "manufacturing",
    "manufacturing value added",
    "manufactured exports",
    "industrial workforce",
    "industrial zones",
    "industrial corridors",
    "capacity utilization",
    "capacity utilisation",
    "industrial power",
    "economy",
    "modern cities",
    "urban development",
    "agriculture",
    "education",
    "healthcare",
    "technology",
    "tourism",
    "infrastructure",
    "ports",
    "airports",
  ],

  "/foreign-policy": [
    "foreign policy",
    "international partnerships",
    "international relations",
    "diplomacy",
    "diplomatic relations",
    "foreign relations",
  ],

  "/foreign-policy/eritrea": [
    "Eritrea foreign policy",
    "Eritrea relations",
    "relations with Eritrea",
  ],

  "/foreign-policy/israel": [
    "Israel",
    "Israeli",
    "Israel partnership",
    "Eritrea Israel relations",
    "Israel foreign policy",
    "relations with Israel",
  ],

  "/foreign-policy/united-states": [
    "United States",
    "America",
    "American",
    "USA",
    "US relations",
  ],

  "/foreign-policy/european-union": [
    "Europe",
    "European Union",
    "EU",
    "European relations",
  ],

  "/foreign-policy/gulf-states": [
    "Gulf",
    "Gulf states",
    "Arabian Peninsula",
    "Gulf relations",
  ],

  "/foreign-policy/asia-pacific": [
    "Asia",
    "Asia Pacific",
    "China",
    "Japan",
    "India",
    "Asia Pacific relations",
  ],

  "/foreign-policy/red-sea-horn-of-africa": [
    "Red Sea",
    "Horn of Africa",
    "Bab el Mandeb",
    "Bab al Mandab",
    "maritime security",
    "freedom of navigation",
    "regional security",
  ],

  "/national-question": [
    "national question",
    "Tigrinya nation",
    "national identity",
    "Ge'ez",
    "heritage",
    "language",
    "culture",
  ],

  "/tigrinya-genocide": [
    "genocide",
    "Tigrinya genocide",
    "historical persecution",
  ],

  "/take-action": [
    "join",
    "membership",
    "participate",
    "volunteer",
    "become a member",
  ],

  "/support-donation": [
    "support",
    "donate",
    "donation",
    "contribute",
    "financial contribution",
  ],

  "/media": [
    "media",
    "news",
    "video",
    "documentary",
    "press",
    "broadcast",
    "YouTube",
    "ANM documentary",
    "documentary library",
    "documentary topics",
    "authoritarian governance",
  ],
};

const INDUSTRIALIZATION_KEYWORDS = [
  "industrialization",
  "industrialisation",
  "industrialization targets",
  "industrialisation targets",
  "manufacturing",
  "manufacturing value added",
  "manufactured exports",
  "industrial workforce",
  "industrial zones",
  "industrial corridors",
  "capacity utilization",
  "capacity utilisation",
  "industrial power",
];

const DICTATORSHIP_KEYWORDS = [
  "dictatorship",
  "dictator",
  "dictatorial rule",
  "regime",
  "authoritarian",
  "authoritarian governance",
  "political oppression",
  "political repression",
  "human rights",
  "political rights",
  "civil liberties",
  "political prisoners",
  "arbitrary detention",
  "national elections",
  "no elections",
  "political parties",
  "PFDJ",
  "constitution",
  "freedom of expression",
  "independent media",
  "indefinite national service",
  "Isaias",
  "Isaias Afwerki",
  "Eritrea under dictatorship",
  "political system in Eritrea",
  "35 years of destruction",
];

const NATIONAL_STRUGGLE_KEYWORDS = [
  "national struggle",
  "Eritrean struggle",
  "history of ANM",
  "history of the movement",
  "origins of ANM",
  "why was ANM formed",
  "national liberation",
  "political history",
];

const CORE_KNOWLEDGE = `
APPROVED ANM REFERENCE INFORMATION
(Fallback information; official website pages take priority.)

Organization:
Aga'azian National Movement (ANM).

Who We Are:
The Aga'azian National Movement (ANM) is a national
political movement of the Tigrinya nation, committed
to direct democracy and a prosperous future.

Mission:
A National Movement of the Tigrinya Nation for
Freedom, Prosperity and National Dignity.

The movement's stated direction includes ending
one-man rule, establishing direct democracy,
building strong institutions, and creating a
prosperous Eritrea rooted in its cultural heritage.

Four Foundations:
Identity, Liberty, Prosperity and Continuity.

National Identity:
Preserving history, the Ge'ez language, culture
and Orit heritage.

Direct Democracy:
Popular sovereignty and accountable leadership.

Economy:
Enterprise, industrialization and prosperity.

Institutions:
Constitutional government, rule of law
and accountability.

Leadership:
Dr. Habtom Mehari Ghebrezghiabher is the Founder
and Chairperson of the Aga'azian National Movement.

What ANM Does:
1. Prepares institutional, administrative and human
   capacity for a responsible democratic transition.
2. Conducts media and advocacy activities.
3. Develops policy proposals for democratic governance,
   economic development, education, healthcare
   and national reconstruction.
4. Conducts research and analysis of Eritrea's
   political, economic, social and institutional
   challenges.
5. Articulates national priorities and the movement's
   vision for the future.

ERITREA UNDER DICTATORSHIP — SUPPLIED WEBSITE REFERENCE

The ANM website presents Eritrea under dictatorship
as facing severe social, economic, demographic,
environmental and human rights crises.

The page's Authoritarian Governance section includes
the following information and cited assessments:

- Freedom score: 3/100.
- Political rights: 1/40.
- Civil liberties: 2/60.
- National elections: No national elections since
  independence in 1993.
- Legal political party: One, the People's Front
  for Democracy and Justice (PFDJ).
- National Constitution: The 1997 Constitution was
  ratified but never implemented.

The website attributes the freedom, political rights
and civil liberties figures to Freedom House 2026.

Freedom House source cited on the ANM page:
https://freedomhouse.org/country/eritrea/freedom-world/2026

The website cites Human Rights Watch for the
constitutional information:

https://www.hrw.org/world-report/2026/country-chapters/eritrea

The ANM documentary associated with the page is
titled "Authoritarian Governance":

https://player.vimeo.com/video/1252845674

Important instructions for this information:

- Present the figures as assessments cited by the
  ANM website, not as independently verified findings.
- Preserve the assessment year: 2026.
- Do not confuse the Freedom House total score
  with the political rights or civil liberties scores.
- Do not invent additional statistics or claims.
- Distinguish the information presented by ANM
  from ANM's political positions and proposals.
- Do not claim to have watched the documentary
  unless its transcript or contents are supplied.
- The documentary title and Vimeo link may be
  provided when visitors ask about it.

National Vision — Eritrea 2040:

ANM's Eritrea 2040 vision includes a major
industrialization programme designed to transform
Eritrea into a prosperous, industrialized economy.

APPROVED INDUSTRIALIZATION TARGETS:

- National GDP: $1 trillion.
- Manufacturing value added: $600 billion,
  representing 60% of national GDP.
- Industrial workforce: 20 million or more people.
- Manufactured exports: $500 billion.
- Export-oriented production: 90%.
- Reliable industrial power: 100%.
- Industrial enterprises: 50,000.
- Industrial zones: 50.
- Industrial corridors: 10.
- Capacity utilization: 100%.

The industrialization strategy emphasizes large-scale
manufacturing, employment creation, export production,
reliable electricity and the development of industrial
enterprises, zones and corridors.

Other Eritrea 2040 development areas include modern
cities, ports and airports, agriculture, digital
transformation, education, healthcare, cultural renewal,
trustworthy institutions, veterans and martyrs, and tourism.

When asked about industrialization targets, use the
figures in this section as the current approved ANM
targets. Do not substitute older figures such as
$300 billion manufacturing value added, 15 million
industrial workers or $400 billion manufactured exports.
Do not describe 85–90% as the capacity utilization target.

Important:
This reference is a fallback summary. Detailed official
ANM website pages are the primary authority.
`;

function decodeHtmlEntities(value: string): string {
  const namedEntities: Record<string, string> = {
    amp: "&",
    quot: '"',
    apos: "'",
    nbsp: " ",
    lt: "<",
    gt: ">",
    rsquo: "’",
    lsquo: "‘",
    rdquo: "”",
    ldquo: "“",
    ndash: "–",
    mdash: "—",
    hellip: "…",
    copy: "©",
    reg: "®",
  };

  return value.replace(
    /&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,
    (entity, code: string) => {
      try {
        if (code.startsWith("#x") || code.startsWith("#X")) {
          return String.fromCodePoint(
            parseInt(code.slice(2), 16),
          );
        }

        if (code.startsWith("#")) {
          return String.fromCodePoint(
            parseInt(code.slice(1), 10),
          );
        }
      } catch {
        return entity;
      }

      return namedEntities[code.toLowerCase()] ?? entity;
    },
  );
}

function cleanHtml(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
      .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, " ")
      .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s\u1200-\u137f-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function includesAny(
  question: string,
  keywords: string[],
): boolean {
  const normalizedQuestion = normalize(question);

  return keywords.some((keyword) =>
    normalizedQuestion.includes(normalize(keyword)),
  );
}

function isIndustrializationQuestion(question: string): boolean {
  return includesAny(question, INDUSTRIALIZATION_KEYWORDS);
}

function isDictatorshipQuestion(question: string): boolean {
  return includesAny(question, DICTATORSHIP_KEYWORDS);
}

function isNationalStruggleQuestion(question: string): boolean {
  return includesAny(question, NATIONAL_STRUGGLE_KEYWORDS);
}

/**
 * Select the most relevant detailed ANM page.
 * These are all paths on the official ANM website.
 */
function getPrimaryPage(question: string): string | null {
  const q = normalize(question);

  // Specific foreign-policy pages take priority.
  if (includesAny(q, ["Israel", "Israeli"])) {
    return "/foreign-policy/israel";
  }

  if (
    includesAny(q, [
      "United States",
      "America",
      "American",
      "USA",
      "US relations",
    ])
  ) {
    return "/foreign-policy/united-states";
  }

  if (
    includesAny(q, [
      "European Union",
      "Europe",
      "European relations",
    ])
  ) {
    return "/foreign-policy/european-union";
  }

  if (includesAny(q, ["Gulf states", "Gulf", "Arabian Peninsula"])) {
    return "/foreign-policy/gulf-states";
  }

  if (
    includesAny(q, [
      "Asia Pacific",
      "China",
      "Japan",
      "India",
    ])
  ) {
    return "/foreign-policy/asia-pacific";
  }

  if (
    includesAny(q, [
      "Red Sea",
      "Horn of Africa",
      "Bab el Mandeb",
      "Bab al Mandab",
      "maritime security",
    ])
  ) {
    return "/foreign-policy/red-sea-horn-of-africa";
  }

  if (
    includesAny(q, [
      "foreign policy",
      "international partnerships",
      "diplomacy",
      "diplomatic relations",
    ])
  ) {
    return "/foreign-policy";
  }

  // Eritrea 2040 and national development.
  if (
    isIndustrializationQuestion(question) ||
    includesAny(q, [
      "Eritrea 2040",
      "national vision",
      "modern cities",
      "future vision",
    ])
  ) {
    return "/eritrea-of-tomorrow";
  }

  // Leadership and organization.
  if (
    includesAny(q, [
      "chairperson",
      "chairman",
      "founder",
      "founding chairperson",
      "who leads",
      "Dr Habtom",
      "Habtom Mehari",
    ])
  ) {
    return "/about/chairperson";
  }

  if (includesAny(q, ["committee", "committees"])) {
    return "/about/structure/committees";
  }

  if (
    includesAny(q, [
      "department",
      "departments",
      "department heads",
    ])
  ) {
    return "/about/structure/departments";
  }

  if (
    includesAny(q, [
      "regions",
      "regional structure",
      "regional leadership",
    ])
  ) {
    return "/about/structure/regions";
  }

  // Dictatorship and political conditions.
  // This is deliberately checked before broad About,
  // media and national-struggle routing.
  if (isDictatorshipQuestion(question)) {
    return "/dictatorship";
  }

  // National struggle and the movement's historical background.
  if (isNationalStruggleQuestion(question)) {
    return "/";
  }

  // Other national policy pages.
  if (includesAny(q, ["national question"])) {
    return "/national-question";
  }

  if (includesAny(q, ["genocide", "Tigrinya genocide"])) {
    return "/tigrinya-genocide";
  }

  if (
    includesAny(q, [
      "donation",
      "donate",
      "contribute",
      "financial contribution",
    ])
  ) {
    return "/support-donation";
  }

  if (
    includesAny(q, [
      "join ANM",
      "membership",
      "volunteer",
      "participate",
    ])
  ) {
    return "/take-action";
  }

  if (
    includesAny(q, [
      "media",
      "news",
      "video",
      "documentary",
      "YouTube",
    ])
  ) {
    return "/media";
  }

  if (
    includesAny(q, [
      "about ANM",
      "who is ANM",
      "what is ANM",
      "mission",
      "principles",
      "foundations",
      "organization",
    ])
  ) {
    return "/about";
  }

  return null;
}

/**
 * Supporting pages must also belong to the ANM website.
 */
function getSupportingPages(primary: string | null): string[] {
  switch (primary) {
    case "/foreign-policy/israel":
      return [
        "/foreign-policy",
        "/foreign-policy/red-sea-horn-of-africa",
      ];

    case "/foreign-policy/united-states":
    case "/foreign-policy/european-union":
    case "/foreign-policy/gulf-states":
    case "/foreign-policy/asia-pacific":
    case "/foreign-policy/red-sea-horn-of-africa":
      return ["/foreign-policy"];

    case "/eritrea-of-tomorrow":
      return [];

    case "/about/chairperson":
    case "/about/structure/committees":
    case "/about/structure/departments":
    case "/about/structure/regions":
      return ["/about"];

    case "/national-question":
    case "/tigrinya-genocide":
      return ["/about", "/"];

    case "/dictatorship":
      return [
        "/",
        "/about",
        "/national-question",
      ];

    default:
      return [];
  }
}

/**
 * Rank website pages according to the actual question.
 */
function scorePage(path: string, question: string): number {
  const normalizedQuestion = normalize(question);

  let score = 0;

  const keywords = TOPIC_KEYWORDS[path] ?? [];

  for (const keyword of keywords) {
    const normalizedKeyword = normalize(keyword);

    if (normalizedQuestion.includes(normalizedKeyword)) {
      score += normalizedKeyword.includes(" ")
        ? 12
        : 5;
    }
  }

  const questionWords = normalizedQuestion
    .split(/\s+/)
    .filter((word) => word.length > 2);

  const pathWords = normalize(path)
    .split(/[-/]+/)
    .filter(Boolean);

  for (const word of questionWords) {
    if (pathWords.includes(word)) {
      score += 2;
    }
  }

  return score;
}

/**
 * Retrieve a page exclusively from the official ANM website.
 */
async function fetchPage(
  path: string,
): Promise<RetrievedPage | null> {
  if (!PUBLIC_PAGES.includes(path)) {
    console.warn(`ANM knowledge: Blocked unapproved path ${path}`);
    return null;
  }

  const url = `${SITE_URL}${path}`;

  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
      headers: {
        "User-Agent": "ANM-Digital-Assistant/1.0",
        Accept: "text/html",
      },
    });

    if (!response.ok) {
      console.warn(
        `ANM knowledge: ${path} returned HTTP ${response.status}`,
      );
      return null;
    }

    const html = await response.text();

    const titleMatch = html.match(
      /<title[^>]*>([\s\S]*?)<\/title>/i,
    );

    const websiteTitle = titleMatch
      ? cleanHtml(titleMatch[1])
      : "";

    const title =
      PAGE_TITLES[path] ||
      websiteTitle ||
      path;

    const content = cleanHtml(html).slice(0, 30000);

    if (!content) {
      return null;
    }

    return {
      title,
      url,
      path,
      content,
    };
  } catch (error) {
    console.warn(
      `ANM knowledge: Could not fetch ${url}:`,
      error instanceof Error ? error.message : error,
    );

    return null;
  }
}

/**
 * Retrieve the primary and supporting ANM website pages.
 * No external websites or external search results are used.
 */
export async function getRelevantPages(
  question: string,
): Promise<{ content: string; sources: ANMSource[] }> {
  const primary = getPrimaryPage(question);
  const supporting = getSupportingPages(primary);

  const countrySpecificPages = [
    "/foreign-policy/israel",
    "/foreign-policy/eritrea",
    "/foreign-policy/united-states",
    "/foreign-policy/european-union",
    "/foreign-policy/gulf-states",
    "/foreign-policy/asia-pacific",
    "/foreign-policy/red-sea-horn-of-africa",
  ];

  const isCountrySpecificQuestion =
    primary !== null &&
    countrySpecificPages.includes(primary);

  const isDictatorship = isDictatorshipQuestion(question);
  const isNationalStruggle = isNationalStruggleQuestion(question);

  const rankedPages = PUBLIC_PAGES
    .map((path) => ({
      path,
      score: scorePage(path, question),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.path);

  let selected: string[];

  if (isCountrySpecificQuestion) {
    selected = [
      primary!,
      ...supporting,
    ];
  } else if (isDictatorship) {
    // Always retrieve the detailed dictatorship page first.
    // The homepage, About and National Question pages
    // provide relevant historical and organizational context.
    selected = [
      "/dictatorship",
      "/",
      "/about",
      "/national-question",
      ...rankedPages,
    ];
  } else if (isNationalStruggle) {
    selected = [
      "/",
      "/about",
      ...(primary ? [primary] : []),
      ...rankedPages,
    ];
  } else {
    selected = [
      ...(primary ? [primary] : []),
      ...supporting,
      ...rankedPages,
    ];

    if (selected.length === 0) {
      selected.push("/about");
    }
  }

  // Keep the most relevant pages and remove duplicates.
  // For dictatorship questions, preserve the four core pages.
  const uniqueSelected = [...new Set(selected)];

  const finalSelected = isDictatorship
    ? uniqueSelected.slice(0, 6)
    : uniqueSelected.slice(0, 6);

  const results = await Promise.all(
    finalSelected.map((path) => fetchPage(path)),
  );

  const pages = results.filter(
    (page): page is RetrievedPage => page !== null,
  );

  const websiteContent = pages.map((page, index) => {
    const isPrimary = page.path === primary ||
      (isDictatorship && page.path === "/dictatorship") ||
      (isNationalStruggle && page.path === "/");

    return `
OFFICIAL ANM WEBSITE SOURCE ${index + 1}
SOURCE TYPE: ${isPrimary ? "PRIMARY SOURCE" : "SUPPORTING SOURCE"}
TITLE: ${page.title}
URL: ${page.url}

PAGE CONTENT:
${page.content}
`;
  });

  const sourcePolicy = `
MANDATORY ANM DIGITAL ASSISTANT KNOWLEDGE POLICY

SOURCE RESTRICTIONS:

1. The official Aga'azian National Movement website,
   https://www.agazianmovement.com, is the exclusive
   website knowledge source for ANM information.

2. Do not independently introduce information from
   external websites, news organizations, Wikipedia,
   search engines or outside organizations.

3. When an ANM page explicitly includes or cites an
   external reference, you may describe the information
   presented on the ANM page and identify its cited source.

4. You may provide an original external source link
   when that link is explicitly included in the supplied
   ANM website content or approved reference information.

SOURCE PRIORITY:

1. The detailed page marked PRIMARY SOURCE is the
   main authority for the question.

2. Supporting pages provide relevant additional context.
   They must not replace or override the detailed primary page.

3. For questions about Eritrea under dictatorship,
   use the detailed dictatorship page together with
   relevant homepage, About and National Question content.

4. For questions about the national struggle or ANM's
   historical background, use the homepage and About page
   as primary contextual material.

5. Do not introduce unrelated country pages or
   unrelated ANM topics into the answer.

6. The approved ANM reference information is a fallback
   only when relevant website information is unavailable.

ANSWERING RULES:

1. Read and use the retrieved page content, not merely
   its title or summary.

2. Distinguish historical facts, existing policies,
   ANM's interpretation and future proposals.

3. When discussing external assessments cited by ANM,
   identify the organization and year of the assessment.

4. Do not present an external assessment as ANM's own
   original research or as an independently verified
   finding by this assistant.

5. Do not invent ANM policies, diplomatic agreements,
   historical claims, dates, targets or positions.

6. If the available ANM information does not answer
   the question, say:
   "I couldn't find this information in the official
   Aga'azian National Movement website."

7. Never pretend a page was retrieved if it could
   not be accessed.

8. Do not claim to have watched or analyzed a documentary
   when only its title or video link is supplied.

9. Answer directly in the ANM institutional voice.
   Do not begin with "According to the website"
   or "According to the published material."

10. Use only relevant official ANM source references.
`;

  return {
    content: [
      sourcePolicy,
      ...websiteContent,
      CORE_KNOWLEDGE,
    ].join("\n\n---\n\n"),

    sources: pages.map((page) => ({
      title: page.title,
      url: page.url,
    })),
  };
}
