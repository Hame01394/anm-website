
import Image from "next/image";
import Link from "next/link";
import { chairperson } from "../structure/structureData";

export default function ChairpersonPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">

      {/* HEADER */}
      <section className="bg-[#142b45] px-5 py-12 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/about"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#c9a45c] transition hover:text-white"
          >
            <span>←</span>
            Back to About
          </Link>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
            Aga'azian National Movement
          </p>

          <h1 className="text-3xl font-extrabold sm:text-5xl lg:text-6xl">
            Leadership
          </h1>

          <div className="mt-5 h-1 w-14 bg-[#c9a45c]" />
        </div>
      </section>

      {/* BIOGRAPHY */}
      <section className="px-5 py-12 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">

          {/* PORTRAIT */}
          <div className="mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#c9a45c]/50 bg-[#142b45]">
              {chairperson.image ? (
                <Image
                  src={chairperson.image}
                  alt="Habtom Mehari Ghebrezghiabher"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-white/60">
                  Photograph unavailable
                </div>
              )}
            </div>

            <div className="bg-[#142b45] px-5 py-6 text-center text-white">
              <h2 className="text-xl font-extrabold sm:text-2xl">
                Dr. Habtom Mehari Ghebrezghiabher
              </h2>

              <p className="mt-2 text-sm font-semibold text-[#c9a45c]">
                Founder and Chairperson
              </p>

              <p className="mt-1 text-xs text-white/65">
                Aga'azian National Movement (ANM)
              </p>
            </div>
          </div>

          {/* BIOGRAPHY CONTENT */}
          <article className="md:py-2">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a77d32]">
              Biography
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
              Dr. Habtom Mehari Ghebrezghiabher
            </h2>

            <div className="my-5 h-1 w-12 bg-[#c9a45c]" />

            <div className="space-y-6 text-sm leading-7 text-[#526174] sm:text-base sm:leading-8">

              <p>
                Dr. Habtom Mehari Ghebrezghiabher is the Founder and
                Chairperson of the Agazian National Movement (ANM),
                established to fill Eritrea's leadership vacuum and
                provide the Tigrinya nation with a clear political
                direction and a national vision.
              </p>

              <p>
                His mission is to lead the Tigrinya nation towards
                freedom, self-determination, prosperity and national
                dignity; end the persecution and destruction of
                Tigrinya communities in Eritrea and the Tigray region
                of northern Ethiopia; by the Eritrean dictator.
              </p>

              <p>
                At the heart of his vision is the formal establishment
                of Eritrea as the <strong>official sovereign nation-state
                of the Tigrinya nation</strong>. Already its de facto
                homeland, Eritrea must become a constitutional
                nation-state that reflects the historical identity and
                indigenous-majority character of the Tigrinya people
                and safeguards their national future.
              </p>

              <p>
                Ghebrezghiabher advocates a fundamental political and
                economic transformation built on direct democracy,
                constitutional governance, independent institutions,
                the rule of law and merit-based leadership. His
                development agenda prioritizes industrialization,
                technological advancement, modern infrastructure,
                poverty eradication and economic prosperity, alongside
                a cultural renaissance that restores national
                confidence and revitalizes Tigrinya heritage, language
                and the Ge'ez civilization.
              </p>

              <p>
                A central pillar of his strategic vision is to position Eritrea 
                and the Tigrinya nation as consequential partners in the security 
                and stability of the Red Sea and the Bab el-Mandab Strait. He seeks 
                to forge strategic partnerships with Israel, the United States, 
                Western democracies and Gulf states, aligning the nation's geopolitical
                 significance, maritime position and economic potential with their 
                 shared security and commercial interests. He regards Israel 
                 as a natural strategic ally and envisions cooperation in maritime 
                 security, technology, agriculture, water management, energy, 
                 infrastructure, education and industrial development. His objective 
                 is to transform Eritrea's strategic geography into national prosperity, 
                 international relevance and lasting security.
              </p>

               <p>
                He regards Israel as a natural strategic ally and envisions cooperation in maritime 
                 security, technology, agriculture, water management, energy, 
                 infrastructure, education and industrial development. His objective 
                 is to transform Eritrea's strategic geography into national prosperity, 
                 international relevance and lasting security.
              </p>

              <p>
                Ghebrezghiabher brings an academic background in
                sociology, statistics and demography, combined with
                experience in political affairs, strategic research
                and national development. He pursued doctoral studies
                in Sociology at the Hebrew University of Jerusalem,
                focusing on the Eritrean diaspora, human rights,
                political engagement and democratic change. He holds
                an MA in Desert Studies from Ben-Gurion University of
                the Negev and a BA in Statistics and Demography, with
                a minor in Computer Science, from the University of
                Asmara.
              </p>

              <p>
                He previously served as Managing Director of
                Disruptor Nation, leading the development of a
                comprehensive national transformation vision for
                Eritrea, and has contributed extensively to
                international debate on Eritrea, Ethiopia and the
                Red Sea region. His commentary has appeared in JNS,
                Haaretz and The Times of Israel, and his academic
                research has been published in the
                <em> Journal of Refugee Studies</em> and
                <em> BMC Women's Health</em>.
              </p>

              <p>
                Based in Jerusalem, Ghebrezghiabher is dedicated 
                to building the Agazian National Movement into a 
                vehicle for ending corrupt and incompetent rule 
                and establishing Eritrea as the official national 
                state of the Tigrinya nation—advancing direct democracy, 
                restoring national dignity, and laying the foundations 
                for lasting prosperity.
              </p>

            </div>

            {/* VISION STATEMENT */}
            <div className="mt-10 border-l-4 border-[#c9a45c] bg-white px-5 py-6 sm:px-7">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#a77d32]">
                His Vision
              </p>

              <p className="text-lg font-extrabold leading-8 text-[#142b45] sm:text-xl">
                A sovereign Tigrinya nation-state, direct democracy,
                economic prosperity, strong institutions and cultural
                renaissance.
              </p>
            </div>

            {/* BACK LINK */}
            <Link
              href="/about"
              className="mt-10 inline-flex items-center gap-2 border border-[#142b45] px-6 py-3 text-sm font-bold text-[#142b45] transition hover:bg-[#142b45] hover:text-white"
            >
              ← Back to About
            </Link>

          </article>
        </div>
      </section>

      {/* FOOTER SEPARATION */}
      <div className="h-1 w-full bg-[#c9a45c]" />

    </main>
  );
}
