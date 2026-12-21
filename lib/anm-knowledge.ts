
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
  content: string;
};

const PAGE_TITLES: Record<string, string> = {
  "/": "ANM Official Website — Home",
  "/about": "About ANM — Who We Are",
  "/about/chairperson": "ANM Leadership — Founder and Chairperson",
  "/about/structure/committees": "ANM Organizational Structure — Committees",
  "/about/structure/departments": "ANM Organizational Structure — Departments",
  "/about/structure/regions": "ANM Organizational Structure — Regions",
  "/dictatorship": "ANM Position — Dictatorship",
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
  "/about": [
    "about", "who", "what", "anm", "movement",
    "identity", "mission", "purpose", "principles",
    "foundations", "organization", "organizational",
    "structure", "leadership", "chairperson",
    "founder", "executive", "council", "committee",
    "committees", "department", "departments",
    "region", "regions",
  ],

  "/about/chairperson": [
    "chairperson", "chairman", "founder",
    "founding chairperson", "who leads",
    "movement leader", "anm leader",
    "leadership", "dr habtom", "habtom mehari",
  ],

  "/about/structure/committees": [
    "committee", "committees", "committee members",
    "committee structure", "national committee",
    "executive committee", "working committee",
    "committee responsibilities",
  ],

  "/about/structure/departments": [
    "department", "departments", "department heads",
    "department leaders", "department structure",
    "department responsibilities", "who works in",
    "anm departments",
  ],

  "/about/structure/regions": [
    "region", "regions", "regional structure",
    "regional organization", "regional leadership",
    "regional representatives", "regional committees",
    "anm regions",
  ],

  "/dictatorship": [
    "dictatorship", "dictator", "regime",
    "oppression", "authoritarian", "freedom",
    "political repression", "human rights",
  ],

  "/eritrea-of-tomorrow": [
    "eritrea 2040", "future", "vision",
    "development", "industrialization", "industry",
    "manufacturing", "economy", "cities", "urban",
    "agriculture", "education", "healthcare",
    "technology", "tourism", "infrastructure",
    "ports", "airports",
  ],

  "/foreign-policy": [
    "foreign policy", "international", "diplomacy",
    "relations", "partnership", "partnerships",
  ],

  "/foreign-policy/eritrea": [
    "eritrea policy", "eritrea relations", "eritrea",
  ],

  "/foreign-policy/israel": [
    "israel", "israeli",
  ],

  "/foreign-policy/united-states": [
    "united states", "america", "american", "usa",
  ],

  "/foreign-policy/european-union": [
    "europe", "european union", "eu",
  ],

  "/foreign-policy/gulf-states": [
    "gulf", "gulf states", "arabian peninsula",
  ],

  "/foreign-policy/asia-pacific": [
    "asia", "asia pacific", "china", "japan", "india",
  ],

  "/foreign-policy/red-sea-horn-of-africa": [
    "red sea", "horn of africa", "bab el mandab",
    "bab al mandab", "regional security",
  ],

  "/national-question": [
    "national question", "tigrinya nation", "nation",
    "national identity", "geez", "heritage",
    "language", "culture",
  ],

  "/tigrinya-genocide": [
    "genocide", "tigrinya genocide",
    "historical persecution",
  ],

  "/take-action": [
    "join", "membership", "participate", "volunteer",
    "support", "donate", "donation", "contribute",
  ],

  "/media": [
    "media", "news", "video", "documentary",
    "press", "broadcast", "youtube",
  ],
};

const CORE_KNOWLEDGE = `
OFFICIAL ANM WEBSITE REFERENCE INFORMATION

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

National Vision:
The official website presents Eritrea 2040 as a
long-term development vision. Its listed areas include
industrialization, modern cities, ports and airports,
agriculture, digital transformation, education,
healthcare, cultural renewal, trustworthy institutions,
veterans and martyrs, and tourism.

Important:
This reference is a fallback summary of public
ANM website information. For detailed or updated
policies, consult the relevant official website pages.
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

      return namedEntities[code.toLowerCase()] ?? entity;
    },
  );
}

function cleanHtml(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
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

function scorePage(path: string, question: string): number {
  const normalizedQuestion = normalize(question);

  const words = normalizedQuestion
    .split(/\s+/)
    .filter((word) => word.length > 2);

  let score = 0;

  for (const [topicPath, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    if (
      keywords.some((keyword) =>
        normalizedQuestion.includes(normalize(keyword)),
      )
    ) {
      if (path === topicPath) {
        score += 20;
      }
    }
  }

  const pathWords = normalize(path)
    .split(/[-/]+/)
    .filter(Boolean);

  for (const word of words) {
    if (pathWords.includes(word)) {
      score += 3;
    }
  }

  if (path === "/about" && score > 0) {
    score += 5;
  }

  return score;
}

async function fetchPage(
  path: string,
): Promise<RetrievedPage | null> {
  const url = `${SITE_URL}${path}`;

  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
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

    const content = cleanHtml(html).slice(0, 9000);

    if (!content) return null;

    return { title, url, content };
  } catch (error) {
    console.warn(
      `ANM knowledge: Could not fetch ${url}:`,
      error instanceof Error ? error.message : error,
    );

    return null;
  }
}

export async function getRelevantPages(
  question: string,
): Promise<{ content: string; sources: ANMSource[] }> {
  const ranked = PUBLIC_PAGES
    .map((path) => ({
      path,
      score: scorePage(path, question),
    }))
    .sort((a, b) => b.score - a.score);

  const selected = [
    "/",
    "/about",
    ...ranked
      .filter(
        (item) =>
          item.path !== "/" &&
          item.path !== "/about" &&
          item.score > 0,
      )
      .slice(0, 4)
      .map((item) => item.path),
  ];

  const uniqueSelected = [...new Set(selected)];

  const results = await Promise.all(
    uniqueSelected.map((path) => fetchPage(path)),
  );

  const pages = results.filter(
    (page): page is RetrievedPage => page !== null,
  );

  if (pages.length === 0) {
    return {
      content: CORE_KNOWLEDGE,
      sources: [
        {
          title: PAGE_TITLES["/"],
          url: SITE_URL,
        },
        {
          title: PAGE_TITLES["/about"],
          url: `${SITE_URL}/about`,
        },
      ],
    };
  }

  return {
    content: [
      CORE_KNOWLEDGE,
      ...pages.map(
        (page) =>
          `SOURCE: ${page.title}\nURL: ${page.url}\nCONTENT:\n${page.content}`,
      ),
    ].join("\n\n---\n\n"),

    sources: [
      ...new Map(
        pages.map((page) => [
          page.url,
          {
            title: page.title,
            url: page.url,
          },
        ]),
      ).values(),
    ],
  };
}
