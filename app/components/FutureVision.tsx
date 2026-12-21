
"use client";

import { useEffect, useRef, useState } from "react";
import Player from "@vimeo/player";

type FutureTopic = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  slogan: string;
  videoUrl: string;
  vimeoId?: string;
  poster: string;
  subtitleUrl: string;
};

type VisionTarget = {
  value: string;
  label: string;
  detail: string;
  color: string;
};

const futureTopics: FutureTopic[] = [
  {
    id: "industrialization",
    number: "01",
    title: "Industrialization",
    category: "INDUSTRY & PRODUCTION",
    description:
      "Explore the potential for productive industries, manufacturing, processing facilities and industrial zones. Investment, skilled workers, reliable infrastructure, energy and effective institutions can all contribute to sustainable industrial development.",
    slogan: "Productive Industries. Skilled Workers. Economic Prosperity.",
    videoUrl: "",
    vimeoId: "1251969152",
    poster: "/images/industrialization-2.jpg",
    subtitleUrl: "",
  },
  {
    id: "modern-cities",
    number: "02",
    title: "Modern Cities & Towns",
    category: "URBAN DEVELOPMENT",
    description:
      "Imagine modern urban development built around improved housing, welcoming public spaces, reliable transport, essential utilities and effective municipal services. Well-planned cities and towns can improve quality of life and support economic activity.",
    slogan: "Homes for All. Smart Cities. Vibrant Communities.",
    videoUrl: "",
    vimeoId: "1252025827",
    poster: "/images/urbunization-1.jpg",
    subtitleUrl: "",
  },
  {
    id: "ports-airports",
    number: "03",
    title: "Ports & Airports",
    category: "CONNECTIVITY & TRADE",
    description:
      "Explore the strategic and economic potential of ports, airports, logistics infrastructure and international connectivity. Modern transport links can help connect communities, facilitate trade and create opportunities for investment.",
    slogan: "Connecting Eritrea. Expanding Trade. Opening Opportunities.",
    videoUrl: "",
    vimeoId: "1251985792",
    poster: "/images/ports-airports.jpg",
    subtitleUrl: "",
  },
  {
    id: "agriculture",
    number: "04",
    title: "Agriculture",
    category: "FOOD & RURAL DEVELOPMENT",
    description:
      "Consider opportunities in modern agricultural production, irrigation, food processing, agricultural technology and rural development. Investment in skills, infrastructure and productive farming can strengthen food security and livelihoods.",
    slogan: "Productive Farms. Food Security. Prosperous Communities.",
    videoUrl: "",
    vimeoId: "1252348573",
    poster: "/images/agriculture-1.jpg",
    subtitleUrl: "",
  },
  {
    id: "digital-transformation",
    number: "05",
    title: "Digital Transformation",
    category: "TECHNOLOGY & INNOVATION",
    description:
      "Explore digital infrastructure, technology-based services, innovation and digital government. Better connectivity and access to technology can expand opportunities for young people, businesses and public institutions.",
    slogan: "Digital Access. Innovation. A Connected Nation.",
    videoUrl: "",
    vimeoId: "1249992509",
    poster: "/images/Technology-Innovation.png",
    subtitleUrl: "",
  },
  {
    id: "education",
    number: "06",
    title: "Education",
    category: "KNOWLEDGE & SKILLS",
    description:
      "Envision modern universities, technical education, vocational training, research institutions and improved educational opportunities. Education and lifelong learning can help develop the knowledge and skills needed for national progress.",
    slogan: "Knowledge for All. Skills for Life. Opportunity for Every Generation.",
    videoUrl: "",
    vimeoId: "1252210671",
    poster: "/images/education-eritrea.jpg",
    subtitleUrl: "",
  },
  {
    id: "healthcare",
    number: "07",
    title: "Healthcare",
    category: "HEALTH & WELLBEING",
    description:
      "Explore the development of modern hospitals, healthcare infrastructure, medical education, public health programmes and access to essential services. A stronger health system can protect lives and support healthier communities.",
    slogan: "Quality Healthcare. Healthier Lives. Stronger Communities.",
    videoUrl: "",
    vimeoId: "1249928327",
    poster: "/images/healthcare.jpg",
    subtitleUrl: "",
  },
  {
    id: "cultural-renaissance",
    number: "08",
    title: "Cultural Renaissance",
    category: "CULTURE & HERITAGE",
    description:
      "Imagine renewed cultural life through heritage preservation, artistic development, education and the celebration of national traditions. Cultural expression can connect generations and contribute to a confident, creative society.",
    slogan: "Preserve Our Heritage. Revive Our Civilization. Restore Our National Dignity.",
    videoUrl: "",
    vimeoId: "1252000141",
    poster: "/images/cultural-reniansanse-1.jpg",
    subtitleUrl: "",
  },
  {
    id: "institutional-modernization",
    number: "09",
    title: "Trustworthy Institutions",
    category: "GOVERNANCE & PUBLIC SERVICE",
    description:
      "Explore professional public administration, independent institutions, modern public services and accountable governance. Effective institutions operating under constitutional law can provide continuity, protect rights and serve the public.",
    slogan: "Strong Institutions. Equal Justice. Accountable Government.",
    videoUrl: "",
    vimeoId: "1252527854",
    poster: "/images/trustworthy-institutions.jpg",
    subtitleUrl: "",
  },
    {
    id: "national-service",
    number: "11",
    title: "Veterans & Martyrs",
    category: "NATIONAL HONOUR & DIGNITY",
    description:
      "Honour every martyr, recognise every veteran and protect every family that sacrificed for the nation. Build a comprehensive national system providing lifetime pensions, dignified housing, healthcare, rehabilitation, education, economic opportunities and permanent remembrance.",
    slogan: "Honour Their Sacrifice. Protect Their Families. Preserve Their Legacy.",
    videoUrl: "",
    vimeoId: "1255159840",
    poster: "/images/national-service.jpg",
    subtitleUrl: "",
  },
  {
    id: "tourism",
    number: "10",
    title: "Tourism",
    category: "TOURISM",
    description:
      "Explore Eritrea's tourism potential through its Red Sea coastline, historic sites, cultural heritage, highland landscapes and unique natural attractions. Investment in hotels, transport, visitor services and heritage preservation can create employment, support local businesses and expand the national economy.",
    slogan: "Discover Eritrea. Preserve Our Heritage. Welcome the World.",
    videoUrl: "",
    vimeoId: "1251998168",
    poster: "/images/eritrea-tourism.jpg",
    subtitleUrl: "",
  },

];

const visionTargets: Record<string, VisionTarget[]> = {
   
industrialization: [
  {
    value: "$1T",
    label: "National GDP",
    detail: "Long-term national economic ambition for 2040",
    color: "#c9a45c",
  },
  {
    value: "$600B",
    label: "Manufacturing Value Added",
    detail: "Manufacturing contributing 60% of national GDP",
    color: "#65a9d5",
  },
  {
    value: "20M+",
    label: "Industrial Workforce",
    detail: "A large-scale workforce supporting competitive, labour-intensive manufacturing",
    color: "#70b99a",
  },
  {
    value: "$500B",
    label: "Manufactured Exports",
    detail: "Annual exports of manufactured goods to international markets",
    color: "#ad91d8",
  },
  {
    value: "90%",
    label: "Export-Oriented Production",
    detail: "Target share of manufacturing output serving export markets",
    color: "#df7770",
  },
  {
    value: "100%",
    label: "Reliable Industrial Power",
    detail: "Dependable electricity supply for industrial production",
    color: "#dfaa64",
  },
  {
    value: "50K",
    label: "Industrial Enterprises",
    detail: "Factories, manufacturers and production businesses",
    color: "#8bb5d9",
  },
  {
    value: "50",
    label: "Industrial Zones",
    detail: "Specialized manufacturing and production hubs",
    color: "#c9a45c",
  },
  {
    value: "10",
    label: "Industrial Corridors",
    detail: "Integrated manufacturing, logistics and export networks",
    color: "#70b99a",
  },
  {
    value: "100%",
    label: "Capacity Utilization",
    detail: "Full utilization of installed industrial production capacity",
    color: "#ad91d8",
  },
],


  
"modern-cities": [
  {
    value: "2.25M",
    label: "Homes required",
    detail: "Housing for 9 million peoplee",
    color: "#c9a45c",
  },
  {
    value: "20,000",
    label: "People per kmֲ²",
    detail: "Average density across the urban area",
    color: "#df7770",
  },
  {
    value: "57,143",
    label: "People per kmֲ² developed",
    detail: "Density across developed land.",
    color: "#ad91d8",
  },
  {
    value: "65%",
    label: "Green and open space",
    detail: "Parks, gardens, and green corridors",
    color: "#70b99a",
  },
  {
    value: "100%",
    label: "Clean water access",
    detail: "Reliable water for every home",
    color: "#65a9d5",
  },
  {
    value: "100%",
    label: "Sanitation coverage",
    detail: "Modern sanitation and wastewater systems",
    color: "#70b99a",
  },
  {
    value: "100%",
    label: "Public transport access",
    detail: "Reliable and affordable public transport",
    color: "#ad91d8",
  },
  {
    value: "100%",
    label: "Reliable electricity",
    detail: "Universal access to dependable electricity",
    color: "#dfaa64",
  },
  {
    value: "1,000+",
    label: "Public green spaces",
    detail: "Parks, playgrounds, gardens and community recreation areas",
    color: "#8bb5d9",
  },
  {
    value: "100%",
    label: "Digital urban services",
    detail: "Smart municipal infrastructure and accessible online services",
    color: "#c9a45c",
  },
],


  "ports-airports": [
  {
    value: "100M",
    label: "Port Cargo Capacity",
    detail: "Annual cargo capacity in tonnes.",
    color: "#c9a45c",
  },
  {
    value: "25M",
    label: "Air Passengers",
    detail: "Annual passenger capacity.",
    color: "#65a9d5",
  },
  {
    value: "5",
    label: "Modern Port Terminals",
    detail: "Major international trade facilities.",
    color: "#70b99a",
  },
  {
    value: "4",
    label: "International Airports",
    detail: "Global passenger and cargo gateways.",
    color: "#ad91d8",
  },
  {
    value: "50+",
    label: "International Air Routes",
    detail: "Direct connections to global destinations.",
    color: "#df7770",
  },
  {
    value: "100%",
    label: "Digital Port Operations",
    detail: "Integrated digital logistics and customs.",
    color: "#dfaa64",
  },
  {
    value: "24/7",
    label: "Port & Airport Operations",
    detail: "Continuous cargo and passenger services.",
    color: "#8bb5d9",
  },
  {
    value: "10",
    label: "Regional Logistics Hubs",
    detail: "Integrated freight and distribution centres.",
    color: "#c9a45c",
  },
  {
    value: "10",
    label: "Industrial & Trade Corridors",
    detail: "Connected transport and export networks.",
    color: "#65a9d5",
  },
  {
    value: "$50B",
    label: "Annual Trade Ambition",
    detail: "Target annual international trade value.",
    color: "#70b99a",
  },
],

  agriculture: [
  {
    value: "100%",
    label: "Food Security",
    detail: "National food requirements met.",
    color: "#c9a45c",
  },
  {
    value: "2M",
    label: "Hectares Irrigated",
    detail: "Land equipped for modern irrigation.",
    color: "#65a9d5",
  },
  {
    value: "20M",
    label: "Tonnes of Food",
    detail: "Annual agricultural production.",
    color: "#70b99a",
  },
  {
    value: "80%",
    label: "Agricultural Productivity",
    detail: "Farms adopting modern technologies.",
    color: "#ad91d8",
  },
  {
    value: "500",
    label: "Agro-Processing Centres",
    detail: "Facilities across agricultural regions.",
    color: "#df7770",
  },
  {
    value: "2M",
    label: "Rural Livelihoods",
    detail: "People supported through agriculture.",
    color: "#dfaa64",
  },
  {
    value: "$20B",
    label: "Agricultural Exports",
    detail: "Annual export value.",
    color: "#8bb5d9",
  },
  {
    value: "100%",
    label: "Modern Farm Access",
    detail: "Farmers accessing modern technology and services.",
    color: "#c9a45c",
  },
],

  "digital-transformation": [
  {
    value: "100%",
    label: "AI-Driven Nation",
    detail: "Artificial intelligence integrated across all national sectors.",
    color: "#c9a45c",
  },
  {
    value: "6G",
    label: "Nationwide Connectivity",
    detail: "Next-generation wireless network coverage.",
    color: "#65a9d5",
  },
  {
    value: "10 Gbps",
    label: "Broadband Connectivity",
    detail: "Ultra-high-speed national internet access.",
    color: "#70b99a",
  },
  {
    value: "100%",
    label: "Fibre-Optic Coverage",
    detail: "Nationwide high-capacity fibre infrastructure.",
    color: "#ad91d8",
  },
  {
    value: "100%",
    label: "AI-Powered Government",
    detail: "Automated public services and digital administration.",
    color: "#df7770",
  },
  {
    value: "10",
    label: "National AI & Data Centres",
    detail: "Sovereign computing and advanced data infrastructure.",
    color: "#dfaa64",
  },
  {
    value: "100",
    label: "Innovation & Technology Hubs",
    detail: "Research, development and startup centres.",
    color: "#8bb5d9",
  },
  {
    value: "1M",
    label: "Technology Workforce",
    detail: "AI, engineering and digital economy jobs.",
    color: "#c9a45c",
  },
  {
    value: "$100B",
    label: "Digital Economy Ambition",
    detail: "Annual digital economic output.",
    color: "#65a9d5",
  },
  {
    value: "No. 1",
    label: "World's First AI-Native Nation",
    detail: "A national ambition for comprehensive AI integration.",
    color: "#70b99a",
  },
],

  education: [
    {
      value: "100%",
      label: "School enrolment",
      detail: "Universal access to education",
      color: "#c9a45c",
    },
    {
      value: "100%",
      label: "Adult literacy",
      detail: "A fully literate population",
      color: "#65a9d5",
    },
    {
      value: "20",
      label: "Modern universities",
      detail: "Higher education institutions",
      color: "#70b99a",
    },
    {
      value: "500K",
      label: "University graduates",
      detail: "Highly skilled graduates",
      color: "#ad91d8",
    },
    {
      value: "1,000",
      label: "Technical colleges",
      detail: "Vocational training centres",
      color: "#df7770",
    },
    {
      value: "100%",
      label: "Digital classrooms",
      detail: "Technology-enabled education",
      color: "#dfaa64",
    },
    {
      value: "50",
      label: "Research institutions",
      detail: "Science and innovation centres",
      color: "#8bb5d9",
    },
    {
      value: "1M",
      label: "Technical specialists",
      detail: "National skilled workforce",
      color: "#c9a45c",
    },
  ],

  healthcare: [
  {
    value: "85+",
    label: "Life Expectancy",
    detail: "Average life expectancy at birth.",
    color: "#c9a45c",
  },
  {
    value: "100%",
    label: "Healthcare Access",
    detail: "Universal access to essential healthcare.",
    color: "#65a9d5",
  },
  {
    value: "30",
    label: "Modern Hospitals",
    detail: "Advanced hospitals across the country.",
    color: "#70b99a",
  },
  {
    value: "100%",
    label: "Maternal Care Access",
    detail: "Safe pregnancy and childbirth services.",
    color: "#ad91d8",
  },
  {
    value: "100%",
    label: "Child Immunization",
    detail: "Complete childhood vaccination coverage.",
    color: "#df7770",
  },
  {
    value: "75K",
    label: "Medical Professionals",
    detail: "Doctors, nurses and healthcare specialists.",
    color: "#dfaa64",
  },
  {
    value: "100%",
    label: "Digital Health Records",
    detail: "Integrated national electronic health records.",
    color: "#8bb5d9",
  },
  {
    value: "20",
    label: "Specialist Medical Centres",
    detail: "Advanced treatment and specialist care.",
    color: "#c9a45c",
  },
],

  "cultural-renaissance": [
    {
      value: "100%",
      label: "Heritage protection",
      detail: "National heritage inventory",
      color: "#c9a45c",
    },
    {
      value: "9",
      label: "Cultural institutions",
      detail: "National museums and centres",
      color: "#65a9d5",
    },
    {
      value: "100%",
      label: "Language preservation",
      detail: "Protection of national languages",
      color: "#70b99a",
    },
    {
      value: "50",
      label: "Cultural festivals",
      detail: "Annual national and regional events",
      color: "#ad91d8",
    },
    {
      value: "100",
      label: "Heritage sites documented",
      detail: "Digitally preserved national sites",
      color: "#df7770",
    },
    {
      value: "100K",
      label: "Creative industry jobs",
      detail: "Arts, media and cultural work",
      color: "#dfaa64",
    },
    {
      value: "20",
      label: "International cultural centres",
      detail: "Global cultural representation",
      color: "#8bb5d9",
    },
    {
      value: "1M",
      label: "Annual cultural visitors",
      detail: "Heritage and cultural tourism",
      color: "#c9a45c",
    },
  ],

  "institutional-modernization": [
  {
    value: "100%",
    label: "Constitutional Governance",
    detail: "All public institutions governed by the constitution.",
    color: "#c9a45c",
  },
  {
    value: "3",
    label: "Independent Branches",
    detail: "Executive, legislative and judicial separation.",
    color: "#65a9d5",
  },
  {
    value: "100%",
    label: "Judicial Independence",
    detail: "Independent courts and equal justice.",
    color: "#70b99a",
  },
  {
    value: "100%",
    label: "Direct Democratic Participation",
    detail: "Citizens participating in national decision-making.",
    color: "#ad91d8",
  },
  {
    value: "100%",
    label: "Public Accountability",
    detail: "Transparent administration and institutional oversight.",
    color: "#df7770",
  },
  {
    value: "100%",
    label: "Universal Civil Registration",
    detail: "Accessible birth, identity and civil records.",
    color: "#dfaa64",
  },
  {
    value: "100%",
    label: "Digital Public Services",
    detail: "AI-enabled and accessible government services.",
    color: "#8bb5d9",
  },
  {
    value: "14",
    label: "Regional Administrations",
    detail: "Decentralised and accountable local governance.",
    color: "#c9a45c",
  },
  {
    value: "100%",
    label: "Independent Public Auditing",
    detail: "Transparent public finances and expenditure oversight.",
    color: "#65a9d5",
  },
  {
    value: "100%",
    label: "Electoral Accountability",
    detail: "Free, fair and regular democratic elections.",
    color: "#70b99a",
  },
],

  
"national-service": [
  {
    value: "100%",
    label: "Veterans' pensions",
    detail: "Lifetime pensions for all veterans.",
    color: "#c9a45c",
  },
  {
    value: "100%",
    label: "Veterans' housing",
    detail: "Secure homes for veterans and wounded fighters.",
    color: "#65a9d5",
  },
  {
    value: "100%",
    label: "Healthcare and rehabilitation",
    detail: "Healthcare, disability support and lifelong rehabilitation.",
    color: "#70b99a",
  },
  {
    value: "100K+",
    label: "Martyrs honoured",
    detail: "Memorials, monuments, museums and historical records.",
    color: "#ad91d8",
  },
  {
    value: "100%",
    label: "Financial security and opportunities",
    detail: "Social protection, housing and economic opportunities.",
    color: "#df7770",
  },
  {
    value: "100%",
    label: "Children's education",
    detail: "Scholarships, university and vocational training.",
    color: "#dfaa64",
  },
  {
    value: "10",
    label: "National memorial museums",
    detail: "Preserving Tigrinya's history and national struggle.",
    color: "#8bb5d9",
  },
  {
    value: "3",
    label: "National mausoleums",
    detail: "Honouring national heroes and historical figures.",
    color: "#c9a45c",
  },
  {
    value: "40",
    label: "Memorial parks and monuments",
    detail: "National memorials and commemorative public spaces.",
    color: "#65a9d5",
  },
  {
    value: "1",
    label: "National Veterans Foundation",
    detail: "Safeguarding veterans and supporting martyrs' families.",
    color: "#70b99a",
  },
],


  tourism: [
  {
    value: "5M",
    label: "Annual Visitors",
    detail: "International and domestic tourists annually.",
    color: "#c9a45c",
  },
  {
    value: "$10B",
    label: "Tourism Revenue",
    detail: "Annual tourism economic contribution.",
    color: "#65a9d5",
  },
  {
    value: "500K",
    label: "Tourism Jobs",
    detail: "Direct and indirect employment.",
    color: "#70b99a",
  },
  {
    value: "100",
    label: "Heritage Destinations",
    detail: "Protected and developed historical sites.",
    color: "#ad91d8",
  },
  {
    value: "50",
    label: "Coastal & Island Destinations",
    detail: "Developed Red Sea tourism locations.",
    color: "#df7770",
  },
  {
    value: "100K",
    label: "Hotel & Resort Rooms",
    detail: "International-standard accommodation capacity.",
    color: "#dfaa64",
  },
  {
    value: "100%",
    label: "Heritage Protection",
    detail: "National heritage sites protected and preserved.",
    color: "#8bb5d9",
  },
  {
    value: "14",
    label: "Tourism Regions",
    detail: "Integrated regional tourism development.",
    color: "#c9a45c",
  },
  {
    value: "50",
    label: "International Air Connections",
    detail: "Direct access to global tourism markets.",
    color: "#65a9d5",
  },
],

};

export default function FutureVision() {
  const [selectedId, setSelectedId] = useState("industrialization");
  const [showEndMessage, setShowEndMessage] = useState(false);

  const videoFrameRef = useRef<HTMLIFrameElement>(null);
  const thumbnailRow = useRef<HTMLDivElement>(null);

  const activeTopic =
    futureTopics.find((topic) => topic.id === selectedId) ??
    futureTopics[0];

  const activeTargets = visionTargets[activeTopic.id] ?? [];

  const scrollThumbnails = (direction: "left" | "right") => {
    thumbnailRow.current?.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  
useEffect(() => {
  setShowEndMessage(false);

  const iframe = videoFrameRef.current;
  if (!iframe || !activeTopic.vimeoId) return;

  const player = new Player(iframe);
  let isActive = true;

  const handleTimeUpdate = (data: {
    seconds: number;
    duration: number;
  }) => {
    if (!isActive || !data.duration) return;

    const remaining = data.duration - data.seconds;

    setShowEndMessage(remaining <= 12 && remaining > 0);
  };

  const handlePlay = () => {
    if (isActive) setShowEndMessage(false);
  };

  player.on("timeupdate", handleTimeUpdate);
  player.on("play", handlePlay);

  return () => {
    isActive = false;
    player.off("timeupdate", handleTimeUpdate);
    player.off("play", handlePlay);
  };
}, [activeTopic.id, activeTopic.vimeoId]);


  return (
    <section
      id="the-future"
      className="w-full bg-[#142b45] px-3 py-6 text-white sm:px-8 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* SECTION INTRODUCTION */}

        <div className="relative left-1/2 mb-4 w-screen -translate-x-1/2 bg-white px-3 py-4 text-center sm:mb-8 sm:px-8 sm:py-6 lg:py-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-[#a77d32]">
              The Future
            </p>

            <h2 className="w-full text-center text-2xl font-extrabold leading-tight text-[#142b45] sm:text-4xl lg:text-5xl">
              Eritrea's Potential
           
            </h2>

            <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-[#526174] sm:mt-3 sm:text-lg sm:leading-7">
              Ending dictatorship is only the beginning. We will build
              strong institutions, create lasting prosperity, and revive the
              nation's cultural heritage.
            </p>
          </div>
        </div>
        

        {/* FEATURED VIDEO AND INFORMATION */}

<div className="overflow-hidden rounded-xl border border-white/20 bg-white shadow-xl">
  {/* VIDEO DISPLAY */}

  <div className="relative aspect-video w-full overflow-hidden bg-[#142b45]">
    {activeTopic.vimeoId ? (
      <>
        <iframe
          key={activeTopic.id}
          ref={videoFrameRef}
          src={`https://player.vimeo.com/video/${activeTopic.vimeoId}?autoplay=0&muted=0&loop=1&controls=1&title=0&byline=0&portrait=0&playsinline=1&dnt=1`}
          title={`${activeTopic.title} ג€” ANM Future Development`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />

        {showEndMessage && (
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#142b45]/95 to-transparent px-4 pb-8 pt-16 text-center">
            <p className="mb-3 max-w-4xl text-sm font-semibold leading-relaxed tracking-wide text-white sm:text-base lg:text-lg">
  {activeTopic.slogan}
</p>

            <a
              href="/take-action"
              className="inline-flex items-center gap-2 border border-[#c9a45c] bg-[#142b45]/80 px-5 py-3 text-xs font-bold tracking-wider text-white transition hover:bg-[#c9a45c] hover:text-[#142b45]"
            >
              JOIN ANM <span className="text-[#c9a45c]">|</span> TAKE ACTION
              <span className="text-[#c9a45c]">ג†’</span>
            </a>
          </div>
        )}
      </>
    ) : activeTopic.videoUrl ? (
      <video
        key={activeTopic.id}
        className="h-full w-full object-contain"
        controls
        playsInline
        preload="metadata"
        poster={activeTopic.poster || undefined}
      >
        <source
          src={activeTopic.videoUrl}
          type="video/mp4"
        />

        {activeTopic.subtitleUrl && (
          <track
            kind="subtitles"
            src={activeTopic.subtitleUrl}
            srcLang="en"
            label="English"
            default
          />
        )}

        Your browser does not support HTML video.
      </video>
    ) : (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#e9dfc9] via-[#d7c69f] to-[#a9b9b5] px-6 text-center"
        style={
          activeTopic.poster
            ? {
                backgroundImage: `linear-gradient(rgba(20,43,69,.35), rgba(20,43,69,.65)), url(${activeTopic.poster})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }
            : undefined
        }
      >
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#142b45] text-[#142b45]">
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5.5v13l10-6.5z" />
          </svg>
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#142b45]">
          Future Development
        </p>

        <h3 className="max-w-2xl text-2xl font-extrabold text-[#142b45] sm:text-3xl">
          {activeTopic.title}
        </h3>

        <p className="mt-3 max-w-lg text-sm leading-6 text-[#263d55]">
          Illustrative video presentation will appear here when
          footage is added to this topic.
        </p>
      </div>
    )}
  </div>

          {/* TOPIC HEADING AND NATIONAL VISION LABEL */}

          <div className="flex flex-col gap-1 border-b border-[#142b45]/15 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-8 sm:py-6">
            <h3 className="text-center text-sm font-extrabold uppercase leading-5 tracking-wide text-[#142b45] sm:text-left sm:text-lg lg:text-xl">
              <span className="text-[#a77d32]">
                {activeTopic.category}
              </span>

              <span className="mx-2 text-[#142b45]/40">ג€“</span>

              <span>{activeTopic.title}</span>
            </h3>

            <div className="shrink-0 text-center sm:text-right">
              <p className="text-xs font-bold text-[#a77d32]">
                Our National Vision
              </p>

              <p className="text-xs font-semibold text-[#64748b]">
                Eritrea 2040
              </p>
            </div>
          </div>

         
{/* NATIONAL VISION TARGETS FOR ALL SECTIONS */}

<div className="px-3 py-2 sm:p-8">
  {/* Mobile: one row, swipe horizontally to see all targets */}
  <div
    className="-mx-3 flex snap-x snap-mandatory gap-0 overflow-x-auto px-3 pb-3 sm:hidden"
    style={{ scrollbarWidth: "thin" }}
  >
    {activeTargets.map((item, index) => (
      <div
        key={item.label}
        className={[
          "w-[75vw] shrink-0 snap-start px-4 text-center",
          index > 0 ? "border-l border-[#142b45]/15" : "",
        ].join(" ")}
      >
        <div
          className="text-3xl font-extrabold tracking-tight"
          style={{ color: item.color }}
        >
          {item.value}
        </div>

        <h4 className="mt-2 text-sm font-bold leading-5 text-[#142b45]">
          {item.label}
        </h4>

        <p className="mt-1 text-xs leading-5 text-[#64748b]">
          {item.detail}
        </p>
      </div>
    ))}
  </div>

  {/* Desktop: five columns */}
  <div className="hidden grid-cols-5 gap-y-8 sm:grid">
    {activeTargets.map((item, index) => (
      <div
        key={item.label}
        className={[
          "min-w-0 px-3 text-center sm:px-4",
          index % 5 !== 0
            ? "border-l border-[#142b45]/15"
            : "",
          index >= 5
            ? "border-t border-[#142b45]/15 pt-6"
            : "",
        ].join(" ")}
      >
        <div
          className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          style={{ color: item.color }}
        >
          {item.value}
        </div>

        <h4 className="mt-2 text-sm font-bold leading-5 text-[#142b45]">
          {item.label}
        </h4>

        <p className="mt-1 text-xs leading-5 text-[#64748b]">
          {item.detail}
        </p>
      </div>
    ))}
  </div>
</div>


        {/* DEVELOPMENT TOPICS */}

        <div className="mt-2 sm:mt-5">
          {/* TOPIC HEADING AND NAVIGATION */}

          <div className="mb-2 flex items-center justify-between gap-2 sm:mb-5 sm:gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#c9a45c] sm:text-xs sm:tracking-[0.2em]">
                Building Tomorrow
              </p>

              <h3 className="mt-1 text-base font-bold text-[#142b45] sm:mt-2 sm:text-2xl">
                Explore Future Development
              </h3>
            </div>

            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollThumbnails("left")}
                aria-label="Scroll topics left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-xl text-white transition hover:border-[#c9a45c] hover:bg-white hover:text-[#142b45]"
              >
                ג†
              </button>

              <button
                type="button"
                onClick={() => scrollThumbnails("right")}
                aria-label="Scroll topics right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-xl text-white transition hover:border-[#c9a45c] hover:bg-white hover:text-[#142b45]"
              >
                ג†’
              </button>
            </div>
          </div>

          {/* DEVELOPMENT TOPIC THUMBNAILS */}

          <div
            ref={thumbnailRow}
            className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 sm:gap-4 sm:pb-5"
            style={{ scrollbarWidth: "thin" }}
          >
            {futureTopics.map((topic) => {
              const isSelected = selectedId === topic.id;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
  setSelectedId(topic.id);
  setShowEndMessage(false);
}}
                  aria-pressed={isSelected}
                  className={`group w-[150px] shrink-0 snap-start overflow-hidden rounded-lg border-2 text-left transition duration-200 sm:w-[260px] ${
                    isSelected
                      ? "border-[#c9a45c] bg-[#eee6d5] shadow-md"
                      : "border-white/20 bg-white hover:border-[#a77d32]"
                  }`}
                >
                  {/* TOPIC THUMBNAIL */}

                  <div
                    className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-[#d8c9a8] to-[#8fa7a4]"
                    style={
                      topic.poster
                        ? {
                            backgroundImage: `linear-gradient(rgba(20,43,69,.25), rgba(20,43,69,.55)), url(${topic.poster})`,
                            backgroundPosition: "center",
                            backgroundSize: "cover",
                          }
                        : undefined
                    }
                  >
                    <span className="absolute left-3 top-3 text-xs font-bold tracking-widest text-[#142b45]">
                      {topic.number}
                    </span>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#142b45]/70 bg-white/30 text-xl text-[#142b45] transition group-hover:border-[#c9a45c] group-hover:bg-[#c9a45c]">
                      ג–¶
                    </span>

                    {isSelected && (
                      <span className="absolute bottom-2 right-2 rounded bg-[#c9a45c] px-2 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#142b45]">
                        Selected
                      </span>
                    )}
                  </div>

                  {/* TOPIC INFORMATION */}

                  <div className="p-2 sm:p-4">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-[#a77d32] sm:mb-2 sm:text-[10px]">
                      {topic.category}
                    </p>

                    <h4 className="min-h-0 text-xs font-bold leading-4 text-[#142b45] sm:min-h-[48px] sm:text-sm sm:leading-6">
                      {topic.title}
                    </h4>
                  </div>
                
                </button>
              );
            })}
          </div>

          
          <p className="mt-1 text-[10px] text-white/70 sm:text-xs">
            Select a development topic to feature it above. Swipe
            horizontally to explore.
          </p>
        </div>
      </div>
    </div>

    {/* WHITE SEPARATION ABOVE FOOTER */}

    <div className="relative left-1/2 mt-8 h-8 w-screen -translate-x-1/2 bg-white sm:mt-20 sm:h-16" />
  </section>
  );
}
