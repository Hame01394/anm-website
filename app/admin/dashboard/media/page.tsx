
"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";

type MediaType = "event" | "video" | "coverage";
type Status = "draft" | "published" | "archived";

type Photo = {
  imageUrl: string;
  caption: string;
  altText: string;
};

type MediaItem = {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: Status;
  description?: string | null;
  event_date?: string | null;
  video_date?: string | null;
  publication_date?: string | null;
  location?: string | null;
  vimeo_url?: string | null;
  article_url?: string | null;
  publisher?: string | null;
  photos?: Photo[];
};

const emptyForm = {
  title: "",
  slug: "",
  category: "other",
  status: "draft" as Status,
  date: "",
  location: "",
  description: "",
  vimeoUrl: "",
  thumbnailUrl: "",
  publisher: "",
  articleUrl: "",
  author: "",
  imageUrl: "",
  featuredImageUrl: "",
};

const inputClass =
  "w-full border border-[#142b45]/20 bg-white px-4 py-3 text-sm text-[#142b45] outline-none focus:border-[#c9a45c]";

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-[#142b45]/65";

export default function MediaAdminPage() {
  const [tab, setTab] = useState<MediaType>("event");
  const [form, setForm] = useState(emptyForm);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [events, setEvents] = useState<MediaItem[]>([]);
  const [videos, setVideos] = useState<MediaItem[]>([]);
  const [coverage, setCoverage] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const items =
    tab === "event" ? events : tab === "video" ? videos : coverage;

  async function loadMedia() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/media", {
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load media.");

      setEvents(data.events || []);
      setVideos(data.videos || []);
      setCoverage(data.coverage || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load media.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadMedia();
  }, []);

  function update(field: keyof typeof emptyForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "title" && !current.slug
        ? { slug: value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }
        : {}),
    }));
  }

  async function uploadPhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;

    setUploading(true);
    setError("");
    setMessage("");

    try {
      const uploaded: Photo[] = [];

      for (const file of files) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
          throw new Error(`${file.name}: use JPEG, PNG or WebP images.`);
        }
        if (file.size > 4 * 1024 * 1024) {
          throw new Error(`${file.name}: image must be 4 MB or smaller.`);
        }

        const data = new FormData();
        data.append("file", file);

        const response = await fetch("/api/articles/upload", {
          method: "POST",
          credentials: "same-origin",
          body: data,
        });
        const result = await response.json();

        if (!response.ok || !result.url) {
          throw new Error(result.message || `Upload failed: ${file.name}`);
        }

        uploaded.push({
          imageUrl: result.url,
          caption: "",
          altText: file.name.replace(/\.[^.]+$/, ""),
        });
      }

      setPhotos((current) => [...current, ...uploaded]);
      setMessage(`${uploaded.length} photograph(s) uploaded to Google Drive.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function updatePhoto(index: number, field: "caption" | "altText", value: string) {
    setPhotos((current) =>
      current.map((photo, i) =>
        i === index ? { ...photo, [field]: value } : photo
      )
    );
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const payload: Record<string, unknown> = {
        type: tab,
        title: form.title,
        slug: form.slug,
        category: form.category,
        status: form.status,
        date: form.date || null,
        description: form.description,
      };

      if (tab === "event") {
        if (!photos.length) {
          throw new Error("Upload at least one event photograph.");
        }
        payload.location = form.location;
        payload.photos = photos;
        payload.featuredImageUrl = form.featuredImageUrl || photos[0]?.imageUrl;
      }

      if (tab === "video") {
        payload.vimeoUrl = form.vimeoUrl;
        payload.thumbnailUrl = form.thumbnailUrl;
      }

      if (tab === "coverage") {
        payload.publisher = form.publisher;
        payload.articleUrl = form.articleUrl;
        payload.author = form.author;
        payload.imageUrl = form.imageUrl;
      }

      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error || "Unable to save.");

      setForm(emptyForm);
      setPhotos([]);
      setMessage("Media record saved successfully.");
      await loadMedia();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save media.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string) {
    if (!window.confirm("Delete this media record? This cannot be undone.")) return;

    setError("");
    try {
      const response = await fetch(
        `/api/admin/media/${id}?type=${tab}`,
        { method: "DELETE" }
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Delete failed.");
      await loadMedia();
      setMessage("Media record deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    }
  }

  const tabs: { id: MediaType; label: string }[] = [
    { id: "event", label: "Event Photo Gallery" },
    { id: "video", label: "Videos & Interviews" },
    { id: "coverage", label: "Articles About ANM" },
  ];

  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      <header className="bg-[#142b45] px-6 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#c9a45c]">
              ANM Newsroom
            </p>
            <h1 className="mt-2 text-2xl font-semibold">Media Library</h1>
          </div>
          <Link
            href="/admin/dashboard"
            className="border border-white/30 px-4 py-2 text-sm hover:border-[#c9a45c] hover:text-[#c9a45c]"
          >
            Back to dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setTab(item.id);
                setError("");
                setMessage("");
              }}
              className={`border px-4 py-3 text-sm font-semibold ${
                tab === item.id
                  ? "border-[#142b45] bg-[#142b45] text-white"
                  : "border-[#142b45]/20 bg-white hover:border-[#c9a45c]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {message && (
          <p className="mb-5 border border-green-700/20 bg-green-50 p-4 text-sm text-green-800">
            {message}
          </p>
        )}
        {error && (
          <p className="mb-5 border border-red-700/20 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </p>
        )}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,.85fr)]">
          <section className="border border-[#142b45]/15 bg-white p-6">
            <h2 className="mb-6 text-xl font-semibold">
              {tab === "event"
                ? "Create an event gallery"
                : tab === "video"
                  ? "Add a Vimeo video"
                  : "Add external media coverage"}
            </h2>

            <form onSubmit={save} className="space-y-5">
              <div>
                <label className={labelClass}>Title *</label>
                <input
                  required
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => update("title", e.target.value)}
                  placeholder="Enter the title"
                />
              </div>

              <div>
                <label className={labelClass}>URL slug</label>
                <input
                  className={inputClass}
                  value={form.slug}
                  onChange={(e) => update("slug", e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    className={inputClass}
                    value={form.category}
                    onChange={(e) => update("category", e.target.value)}
                  >
                    {(
                      tab === "event"
                        ? [
                            ["conference", "Conferences & National Meetings"],
                            ["public-meeting", "Public Meetings"],
                            ["demonstration", "Demonstrations & Campaigns"],
                            ["delegation", "International Delegations"],
                            ["other", "Other Events"],
                          ]
                        : tab === "video"
                          ? [
                              ["interview", "Interviews"],
                              ["speech", "Speeches & Statements"],
                              ["documentary", "Documentaries"],
                              ["event-recording", "Event Recordings"],
                              ["other", "Other Videos"],
                            ]
                          : [
                              ["article", "Newspaper Article"],
                              ["report", "Independent Report"],
                              ["interview", "External Interview"],
                              ["other", "Other Coverage"],
                            ]
                    ).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Publication status</label>
                  <select
                    className={inputClass}
                    value={form.status}
                    onChange={(e) => update("status", e.target.value)}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  {tab === "event" ? "Event date" : tab === "video" ? "Video date" : "Publication date"}
                </label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
              </div>

              {tab === "event" && (
                <>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      className={inputClass}
                      value={form.location}
                      onChange={(e) => update("location", e.target.value)}
                      placeholder="City, country or venue"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Event photographs *</label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={uploadPhotos}
                      disabled={uploading}
                      className="w-full border border-dashed border-[#142b45]/30 bg-[#f8f5ed] p-4 text-sm"
                    />
                    <p className="mt-2 text-xs text-[#142b45]/55">
                      JPEG, PNG or WebP. Maximum 4 MB per image.
                      {uploading ? " Uploading..." : ""}
                    </p>
                  </div>

                  {photos.map((photo, index) => (
                    <div key={`${photo.imageUrl}-${index}`} className="border border-[#142b45]/10 p-3">
                      <div className="flex gap-3">
                        <img
                          src={photo.imageUrl}
                          alt={photo.altText}
                          className="h-20 w-24 object-cover"
                        />
                        <div className="min-w-0 flex-1 space-y-2">
                          <input
                            className={inputClass}
                            placeholder="Photo caption"
                            value={photo.caption}
                            onChange={(e) => updatePhoto(index, "caption", e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder="Image description (alt text)"
                            value={photo.altText}
                            onChange={(e) => updatePhoto(index, "altText", e.target.value)}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setPhotos((current) => current.filter((_, i) => i !== index))}
                          className="text-xs font-bold text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {tab === "video" && (
                <>
                  <div>
                    <label className={labelClass}>Vimeo video URL *</label>
                    <input
                      required
                      type="url"
                      className={inputClass}
                      value={form.vimeoUrl}
                      onChange={(e) => update("vimeoUrl", e.target.value)}
                      placeholder="https://vimeo.com/..."
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Thumbnail image URL (optional)</label>
                    <input
                      type="url"
                      className={inputClass}
                      value={form.thumbnailUrl}
                      onChange={(e) => update("thumbnailUrl", e.target.value)}
                    />
                  </div>
                </>
              )}

              {tab === "coverage" && (
                <>
                  <div>
                    <label className={labelClass}>Publisher / media organisation *</label>
                    <input
                      required
                      className={inputClass}
                      value={form.publisher}
                      onChange={(e) => update("publisher", e.target.value)}
                      placeholder="Newspaper or media organisation"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>External article URL *</label>
                    <input
                      required
                      type="url"
                      className={inputClass}
                      value={form.articleUrl}
                      onChange={(e) => update("articleUrl", e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Author (optional)</label>
                    <input
                      className={inputClass}
                      value={form.author}
                      onChange={(e) => update("author", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Image URL (optional)</label>
                    <input
                      type="url"
                      className={inputClass}
                      value={form.imageUrl}
                      onChange={(e) => update("imageUrl", e.target.value)}
                    />
                  </div>
                </>
              )}

              <div>
                <label className={labelClass}>Description</label>
                <textarea
                  rows={5}
                  className={inputClass}
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Add context and details..."
                />
              </div>

              <button
                disabled={saving || uploading}
                className="w-full bg-[#142b45] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#203d5c] disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save media record"}
              </button>
            </form>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Existing records</h2>
              <button
                onClick={loadMedia}
                className="border border-[#142b45]/20 bg-white px-3 py-2 text-xs font-bold"
              >
                Refresh
              </button>
            </div>

            {loading ? (
              <p className="border border-[#142b45]/10 bg-white p-6 text-sm">Loading records...</p>
            ) : items.length === 0 ? (
              <p className="border border-[#142b45]/10 bg-white p-6 text-sm text-[#142b45]/60">
                No records in this section yet.
              </p>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <article key={item.id} className="border border-[#142b45]/15 bg-white p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#c9a45c]">
                          {item.category}
                        </p>
                        <h3 className="mt-2 font-semibold">{item.title}</h3>
                        <p className="mt-2 text-xs text-[#142b45]/55">
                          {item.status} · {item.slug}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-xs font-bold text-red-700 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                    {tab === "event" && (
                      <p className="mt-3 text-xs text-[#142b45]/60">
                        {item.photos?.length || 0} photographs
                      </p>
                    )}
                    {tab === "video" && item.vimeo_url && (
                      <a href={item.vimeo_url} target="_blank" rel="noreferrer" className="mt-3 block break-all text-xs text-blue-700 underline">
                        Open Vimeo video
                      </a>
                    )}
                    {tab === "coverage" && item.article_url && (
                      <a href={item.article_url} target="_blank" rel="noreferrer" className="mt-3 block break-all text-xs text-blue-700 underline">
                        Open external article
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
