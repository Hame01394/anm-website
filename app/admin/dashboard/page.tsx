
import Link from "next/link";
import { requireNewsroomAdmin } from "@/lib/require-newsroom-admin";
import AdminSignOut from "@/app/components/admin/AdminSignOut";

export const instant = false;

function MediaCard({
  number,
  category,
  title,
  description,
  status,
  href,
  action,
}: {
  number: string;
  category: string;
  title: string;
  description: string;
  status: string;
  href?: string;
  action?: string;
}) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className="text-xs font-bold tracking-widest text-[#c9a45c]">
          {number}
        </span>
        <span className="border border-[#142b45]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#142b45]/55">
          {status}
        </span>
      </div>

      <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c9a45c]">
        {category}
      </p>

      <h4 className="mt-2 text-lg font-semibold text-[#142b45]">
        {title}
      </h4>

      <p className="mt-3 text-sm leading-6 text-[#142b45]/65">
        {description}
      </p>

      {action && (
        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#142b45] group-hover:text-[#c9a45c]">
          {action} →
        </p>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group block border border-[#142b45]/15 bg-white p-6 transition hover:border-[#c9a45c] hover:shadow-md"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="border border-[#142b45]/10 bg-white/70 p-6">
      {content}
    </div>
  );
}

export default async function AdminDashboardPage() {
  const { newsroomUser } = await requireNewsroomAdmin();

  return (
    <main className="min-h-screen bg-[#f8f5ed]">
      <header className="border-b border-white/10 bg-[#142b45] px-6 py-6 text-white md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a45c]">
              Aga'azian National Movement
            </p>
            <h1 className="mt-2 text-2xl font-semibold">
              Newsroom Administration
            </h1>
          </div>

          <AdminSignOut />
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        <p className="text-sm text-[#142b45]/60">Welcome back,</p>

        <h2 className="mt-1 text-3xl font-semibold text-[#142b45]">
          {newsroomUser.display_name}
        </h2>

        <p className="mt-2 text-sm text-[#142b45]/60">
          {newsroomUser.email}
        </p>

        {/* NEWSROOM MANAGEMENT */}
        <section className="mt-12">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-[#142b45]/60">
            Newsroom management
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <Link
              href="/admin/dashboard/articles"
              className="group border border-[#142b45]/15 bg-white p-7 transition hover:border-[#c9a45c] hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a45c]">
                Content management
              </p>
              <h4 className="mt-3 text-xl font-semibold text-[#142b45]">
                Articles
              </h4>
              <p className="mt-3 text-sm leading-6 text-[#142b45]/65">
                Create, edit, review and publish newsroom articles in English
                and Tigrinya.
              </p>
              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#142b45] group-hover:text-[#c9a45c]">
                Open article management →
              </p>
            </Link>

            <Link
              href="/admin/dashboard/articles/new"
              className="group border border-[#142b45]/15 bg-white p-7 transition hover:border-[#c9a45c] hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a45c]">
                New content
              </p>
              <h4 className="mt-3 text-xl font-semibold text-[#142b45]">
                Create an article
              </h4>
              <p className="mt-3 text-sm leading-6 text-[#142b45]/65">
                Prepare a new article, add translations, featured images and
                publication details.
              </p>
              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#142b45] group-hover:text-[#c9a45c]">
                Create article →
              </p>
            </Link>
          </div>
        </section>

        {/* MEDIA LIBRARY */}
        <section className="mt-16">
          <div className="mb-6 border-b border-[#142b45]/15 pb-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c9a45c]">
              Media and communications
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-[#142b45]">
              Media Library
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#142b45]/65">
              Manage the photographs, videos, interviews and external
              publications documenting the work of the Aga'azian National
              Movement.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <MediaCard
              number="01"
              category="Cloud storage"
              title="Google Drive"
              description="Connect the ANM Google account to store website images online. Uploaded images will be made publicly viewable without exposing your entire Drive."
              status="Connection setup"
              href="/api/admin/google-drive/connect"
              action="Connect Google Drive"
            />

            <MediaCard
              number="02"
              category="Editorial media"
              title="Article & Publication Images"
              description="Upload featured images for newsroom articles, policy papers, speeches and official publications. Article image uploads are available in the article editor."
              status="Article editor available"
              href="/admin/dashboard/articles/new"
              action="Upload with a new article"
            />

            <MediaCard
              number="03"
              category="Events and activities"
              title="Event Photo Gallery"
              description="Build a gallery of photographs from ANM conferences, public meetings, demonstrations, delegations and other events."
              status="Management available"
              href="/admin/dashboard/media"
              action="Manage event galleries"
            />

            <MediaCard
              number="04"
              category="Video archive"
              title="Videos & Interviews"
              description="Organise Vimeo videos, interviews, speeches, event recordings and documentary material for publication on the website."
              status="Management available"
              href="/admin/dashboard/media"
              action="Manage videos and interviews"
            />

            <MediaCard
              number="05"
              category="Media coverage"
              title="Articles About ANM"
              description="Collect and publish links to newspaper articles, independent reports, interviews and other external coverage about the movement."
              status="Management available"
              href="/admin/dashboard/media"
              action="Manage media coverage"
            />

            <MediaCard
              number="06"
              category="Media organisation"
              title="Media Archive"
              description="Access and organise ANM event photographs, Vimeo videos, interviews and external publications in one media management area."
              status="Archive management"
              href="/admin/dashboard/media"
              action="Open media archive"
            />
          </div>
        </section>

        {/* ADMINISTRATION NOTE */}
        <section className="mt-12 border-l-4 border-[#c9a45c] bg-white p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#142b45]">
            Media storage
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#142b45]/65">
            ANM website images are intended to be stored in a dedicated
            Google Drive folder. Vimeo remains the video hosting platform,
            and Neon remains the newsroom database.
          </p>
        </section>
      </div>
    </main>
  );
}
