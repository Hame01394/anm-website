
"use client";

import {
  useEffect,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";
import Link from "next/link";

type MediaType = "event" | "video" | "coverage";
type Status = "draft" | "published" | "archived";

type Photo = {
  imageUrl: string;
  caption: string;
  altText: string;
};

type UploadEntry = {
  id: string;
  file: File;
  name: string;
  size: number;
  uploaded: number;
  status: "queued" | "uploading" | "uploaded" | "failed";
  error?: string;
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

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const CHUNK_SIZE = 4 * 1024 * 1024;

const emptyForm = {
  title: "",
  slug: "",
  category: "community-visit",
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

const eventCategories = [
  ["community-visit", "Community Visits"],
  ["agricultural-solidarity", "Agricultural Solidarity & Farmer Support"],
  ["soldiers-visit", "Visits to Soldiers"],
  ["national-cultural-celebration", "National & Cultural Celebrations"],
  ["public-event", "Public Events & Gatherings"],
  ["demonstration", "Demonstrations & Campaigns"],
  ["conference", "Conferences & National Meetings"],
  ["delegation", "Meetings & International Delegations"],
  ["other", "Other Events & Activities"],
];

const videoCategories = [
  ["interview", "Interviews"],
  ["speech", "Speeches & Statements"],
  ["documentary", "Documentaries"],
  ["event-recording", "Event Recordings"],
  ["other", "Other Videos"],
];

const coverageCategories = [
  ["article", "Newspaper Article"],
  ["report", "Independent Report"],
  ["interview", "External Interview"],
  ["other", "Other Coverage"],
];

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
  const [uploadQueue, setUploadQueue] = useState<UploadEntry[]>([]);

  const items =
    tab === "event" ? events : tab === "video" ? videos : coverage;

  const uploadedCount = uploadQueue.filter(
    (item) => item.status === "uploaded"
  ).length;

  const failedCount = uploadQueue.filter(
    (item) => item.status === "failed"
  ).length;

  const queuedCount = uploadQueue.filter(
    (item) => item.status === "queued"
  ).length;

  async function loadMedia() {
    setLoading(true);

    try {
      const response = await fetch("/api/admin/media", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load media.");
      }

      setEvents(data.events || []);
      setVideos(data.videos || []);
      setCoverage(data.coverage || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load media."
      );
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
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  }

  function changeTab(nextTab: MediaType) {
    if (uploading || saving) return;

    setTab(nextTab);
    setForm(emptyForm);
    setPhotos([]);
    setUploadQueue([]);
    setError("");
    setMessage("");
  }

  // Upload one photograph using a resumable Google Drive session.
  async function uploadOnePhoto(entry: UploadEntry) {
    setUploadQueue((current) =>
      current.map((item) =>
        item.id === entry.id
          ? {
              ...item,
              status: "uploading",
              uploaded: 0,
              error: undefined,
            }
          : item
      )
    );

    // Step 1: Request a resumable upload session.
    const initResponse = await fetch(
      "/api/admin/media/upload?action=init",
      {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: entry.name,
          size: entry.size,
          type: entry.file.type,
        }),
      }
    );

    const initResult = await initResponse.json();

    if (!initResponse.ok || !initResult.uploadUrl) {
      throw new Error(
        initResult.error ||
          `Could not start uploading ${entry.name}.`
      );
    }

    const uploadUrl = initResult.uploadUrl as string;

    // Step 2: Upload the photograph in 4 MB chunks.
    for (
      let start = 0;
      start < entry.size;
      start += CHUNK_SIZE
    ) {
      const end = Math.min(
        start + CHUNK_SIZE,
        entry.size
      ) - 1;

      const chunk = entry.file.slice(start, end + 1);

      const response = await fetch(
        "/api/admin/media/upload?action=chunk",
        {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "x-upload-session": uploadUrl,
            "x-file-size": String(entry.size),
            "x-file-type": entry.file.type,
            "x-chunk-start": String(start),
            "x-chunk-end": String(end),
          },
          body: chunk,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || `Upload failed for ${entry.name}.`
        );
      }

      setUploadQueue((current) =>
        current.map((item) =>
          item.id === entry.id
            ? { ...item, uploaded: end + 1 }
            : item
        )
      );

      // Step 3: Save the completed photo into the event form.
      if (result.complete) {
        if (!result.url) {
          throw new Error(
            `Google Drive did not return an image URL for ${entry.name}.`
          );
        }

        setPhotos((current) => [
          ...current,
          {
            imageUrl: result.url,
            caption: "",
            altText: entry.name.replace(/\.[^.]+$/, ""),
          },
        ]);

        setUploadQueue((current) =>
          current.map((item) =>
            item.id === entry.id
              ? {
                  ...item,
                  uploaded: entry.size,
                  status: "uploaded",
                  error: undefined,
                }
              : item
          )
        );

        return;
      }
    }

    throw new Error(
      `Google Drive did not confirm completion of ${entry.name}.`
    );
  }

  // Add a batch of photographs to the upload queue.
  async function uploadPhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);

    // Allow the same files to be selected again later.
    event.target.value = "";

    if (!files.length) return;

    setError("");
    setMessage("");

    const entries: UploadEntry[] = files.map((file) => {
      let validationError: string | undefined;

      if (
        !["image/jpeg", "image/png", "image/webp"].includes(file.type)
      ) {
        validationError = "Use JPEG, PNG or WebP images.";
      } else if (
        file.size === 0 ||
        file.size > MAX_FILE_SIZE
      ) {
        validationError = "Image must be 15 MB or smaller.";
      }

      return {
        id: crypto.randomUUID(),
        file,
        name: file.name,
        size: file.size,
        uploaded: 0,
        status: validationError ? "failed" : "queued",
        error: validationError,
      };
    });

    setUploadQueue((current) => [...current, ...entries]);

    const validEntries = entries.filter(
      (entry) => entry.status === "queued"
    );

    if (!validEntries.length) {
      setMessage("No valid photographs were selected.");
      return;
    }

    setUploading(true);

    let successful = 0;
    let failed = entries.length - validEntries.length;

    try {
      // Sequential uploads prevent overwhelming Google Drive or Vercel.
      for (const entry of validEntries) {
        try {
          await uploadOnePhoto(entry);
          successful++;
        } catch (err) {
          failed++;

          const reason =
            err instanceof Error
              ? err.message
              : "Upload failed.";

          setUploadQueue((current) =>
            current.map((item) =>
              item.id === entry.id
                ? {
                    ...item,
                    status: "failed",
                    error: reason,
                  }
                : item
            )
          );
        }
      }

      setMessage(
        `${successful} photograph(s) uploaded successfully.${
          failed
            ? ` ${failed} photograph(s) need attention.`
            : ""
        }`
      );
    } finally {
      setUploading(false);
    }
  }

  // Retry only the selected failed photograph.
  async function retryPhoto(id: string) {
    const entry = uploadQueue.find((item) => item.id === id);

    if (
      !entry ||
      entry.status !== "failed" ||
      uploading ||
      saving
    ) {
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");

    try {
      await uploadOnePhoto(entry);
      setMessage(`${entry.name} uploaded successfully.`);
    } catch (err) {
      const reason =
        err instanceof Error ? err.message : "Upload failed.";

      setUploadQueue((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "failed",
                error: reason,
              }
            : item
        )
      );

      setError(reason);
    } finally {
      setUploading(false);
    }
  }

  function updatePhoto(
    index: number,
    field: "caption" | "altText",
    value: string
  ) {
    setPhotos((current) =>
      current.map((photo, i) =>
        i === index ? { ...photo, [field]: value } : photo
      )
    );
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (uploading) {
      setError("Please wait for photo uploads to finish.");
      return;
    }

    if (tab === "event" && failedCount > 0) {
      setError(
        "Please retry or remove failed photographs before saving."
      );
      return;
    }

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
        payload.featuredImageUrl =
          form.featuredImageUrl || photos[0]?.imageUrl;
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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to save.");
      }

      setForm(emptyForm);
      setPhotos([]);
      setUploadQueue([]);
      setMessage("Media record saved successfully.");

      await loadMedia();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save media."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string) {
    if (
      !window.confirm(
        "Delete this media record? This cannot be undone."
      )
    ) {
      return;
    }

    setError("");

    try {
      const response = await fetch(
        `/api/admin/media/${id}?type=${tab}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Delete failed.");
      }

      await loadMedia();
      setMessage("Media record deleted.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Delete failed."
      );
    }
  }

  const tabs: { id: MediaType; label: string }[] = [
    { id: "event", label: "Events & Activities" },
    { id: "video", label: "Videos & Interviews" },
    { id: "coverage", label: "Articles About ANM" },
  ];

  const categories =
    tab === "event"
      ? eventCategories
      : tab === "video"
        ? videoCategories
        : coverageCategories;

  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      <header className="bg-[#142b45] px-6 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#c9a45c]">
              ANM Newsroom
            </p>

            <h1 className="mt-2 text-2xl font-semibold">
              Media Library
            </h1>

            <p className="mt-2 text-sm text-white/65">
              Manage ANM events, photographs, videos and external media coverage.
            </p>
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
              type="button"
              onClick={() => changeTab(item.id)}
              disabled={uploading || saving}
              className={`border px-4 py-3 text-sm font-semibold disabled:opacity-50 ${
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
            <h2 className="mb-2 text-xl font-semibold">
              {tab === "event"
                ? "Create an event gallery"
                : tab === "video"
                  ? "Add a Vimeo video"
                  : "Add external media coverage"}
            </h2>

            <p className="mb-6 text-sm text-[#142b45]/55">
              {tab === "event"
                ? "Create a separate collection for each ANM event or activity."
                : tab === "video"
                  ? "Add interviews, speeches and video recordings."
                  : "Add articles, reports and interviews published about ANM."}
            </p>

            <form onSubmit={save} className="space-y-5">
              <div>
                <label className={labelClass}>Title *</label>

                <input
                  required
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => update("title", e.target.value)}
                  placeholder={
                    tab === "event"
                      ? "e.g. Supporting Farmers in Southern Israel"
                      : "Enter the title"
                  }
                />
              </div>

              <div>
                <label className={labelClass}>URL slug</label>

                <input
                  className={inputClass}
                  value={form.slug}
                  onChange={(e) => update("slug", e.target.value)}
                  placeholder="event-url-slug"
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
                    {categories.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Publication status
                  </label>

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
                  {tab === "event"
                    ? "Event date"
                    : tab === "video"
                      ? "Video date"
                      : "Publication date"}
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
                      onChange={(e) =>
                        update("location", e.target.value)
                      }
                      placeholder="e.g. Moshav, Southern Israel"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Event photographs *
                    </label>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={uploadPhotos}
                      disabled={uploading || saving}
                      className="w-full border border-dashed border-[#142b45]/30 bg-[#f8f5ed] p-4 text-sm"
                    />

                    <p className="mt-2 text-xs text-[#142b45]/55">
                      Select multiple photographs from your computer or USB drive.
                      JPEG, PNG or WebP. Maximum 15 MB per image.
                      {uploading ? " Uploading photographs..." : ""}
                    </p>
                  </div>

                  {/* Upload queue and progress */}
                  {uploadQueue.length > 0 && (
                    <div className="border border-[#142b45]/10 bg-[#f8f5ed] p-4">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-sm font-bold">
                          Photo upload progress
                        </h3>

                        <span className="text-xs text-[#142b45]/60">
                          {uploadedCount} of {uploadQueue.length} completed
                        </span>
                      </div>

                      <div className="mb-4 flex flex-wrap gap-4 text-xs">
                        <span className="text-green-700">
                          {uploadedCount} completed
                        </span>

                        <span className="text-[#142b45]/60">
                          {queuedCount} waiting
                        </span>

                        <span className="text-red-700">
                          {failedCount} failed
                        </span>
                      </div>

                      <div className="mb-4 h-2 overflow-hidden bg-[#142b45]/10">
                        <div
                          className="h-full bg-[#c9a45c] transition-all"
                          style={{
                            width: `${
                              uploadQueue.length
                                ? (uploadedCount / uploadQueue.length) * 100
                                : 0
                            }%`,
                          }}
                        />
                      </div>

                      <div className="space-y-4">
                        {uploadQueue.map((item) => {
                          const percentage =
                            item.size > 0
                              ? Math.round(
                                  (item.uploaded / item.size) * 100
                                )
                              : 0;

                          return (
                            <div
                              key={item.id}
                              className="border-b border-[#142b45]/10 pb-3 last:border-0"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="break-all text-xs font-semibold">
                                    {item.name}
                                  </p>

                                  <p className="mt-1 text-xs text-[#142b45]/55">
                                    {item.status === "uploaded"
                                      ? "Upload complete"
                                      : item.status === "uploading"
                                        ? `${percentage}% uploaded`
                                        : item.status === "failed"
                                          ? "Upload failed"
                                          : "Waiting"}
                                  </p>
                                </div>

                                {item.status === "failed" && (
                                  <button
                                    type="button"
                                    disabled={uploading || saving}
                                    onClick={() => void retryPhoto(item.id)}
                                    className="shrink-0 text-xs font-bold text-blue-700 underline disabled:opacity-40"
                                  >
                                    Retry
                                  </button>
                                )}
                              </div>

                              <div className="mt-2 h-2 overflow-hidden bg-[#142b45]/10">
                                <div
                                  className={`h-full transition-all ${
                                    item.status === "failed"
                                      ? "bg-red-600"
                                      : "bg-[#c9a45c]"
                                  }`}
                                  style={{
                                    width: `${percentage}%`,
                                  }}
                                />
                              </div>

                              {item.error && (
                                <p className="mt-2 text-xs text-red-700">
                                  {item.error}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {photos.length > 0 && (
                    <div className="border border-[#142b45]/10 bg-[#f8f5ed] p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-sm font-bold">
                          Uploaded photographs
                        </h3>

                        <span className="text-xs text-[#142b45]/55">
                          {photos.length} images
                        </span>
                      </div>

                      <div className="space-y-4">
                        {photos.map((photo, index) => (
                          <div
                            key={`${photo.imageUrl}-${index}`}
                            className="border border-[#142b45]/10 bg-white p-3"
                          >
                            <div className="flex gap-3">
                              <img
                                src={photo.imageUrl}
                                alt={photo.altText}
                                className="h-20 w-24 shrink-0 object-cover"
                              />

                              <div className="min-w-0 flex-1 space-y-2">
                                <input
                                  className={inputClass}
                                  placeholder="Photo caption"
                                  value={photo.caption}
                                  onChange={(e) =>
                                    updatePhoto(
                                      index,
                                      "caption",
                                      e.target.value
                                    )
                                  }
                                />

                                <input
                                  className={inputClass}
                                  placeholder="Image description (alt text)"
                                  value={photo.altText}
                                  onChange={(e) =>
                                    updatePhoto(
                                      index,
                                      "altText",
                                      e.target.value
                                    )
                                  }
                                />
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  setPhotos((current) =>
                                    current.filter((_, i) => i !== index)
                                  )
                                }
                                className="text-xs font-bold text-red-700 hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {tab === "video" && (
                <>
                  <div>
                    <label className={labelClass}>
                      Vimeo video URL *
                    </label>

                    <input
                      required
                      type="url"
                      className={inputClass}
                      value={form.vimeoUrl}
                      onChange={(e) =>
                        update("vimeoUrl", e.target.value)
                      }
                      placeholder="https://vimeo.com/..."
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Thumbnail image URL (optional)
                    </label>

                    <input
                      type="url"
                      className={inputClass}
                      value={form.thumbnailUrl}
                      onChange={(e) =>
                        update("thumbnailUrl", e.target.value)
                      }
                      placeholder="https://..."
                    />
                  </div>
                </>
              )}

              {tab === "coverage" && (
                <>
                  <div>
                    <label className={labelClass}>
                      Publisher / media organisation *
                    </label>

                    <input
                      required
                      className={inputClass}
                      value={form.publisher}
                      onChange={(e) =>
                        update("publisher", e.target.value)
                      }
                      placeholder="Newspaper or media organisation"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      External article URL *
                    </label>

                    <input
                      required
                      type="url"
                      className={inputClass}
                      value={form.articleUrl}
                      onChange={(e) =>
                        update("articleUrl", e.target.value)
                      }
                      placeholder="https://..."
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Author (optional)
                    </label>

                    <input
                      className={inputClass}
                      value={form.author}
                      onChange={(e) =>
                        update("author", e.target.value)
                      }
                      placeholder="Article author"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Image URL (optional)
                    </label>

                    <input
                      type="url"
                      className={inputClass}
                      value={form.imageUrl}
                      onChange={(e) =>
                        update("imageUrl", e.target.value)
                      }
                      placeholder="https://..."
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
                  onChange={(e) =>
                    update("description", e.target.value)
                  }
                  placeholder={
                    tab === "event"
                      ? "Describe the event, ANM's participation and its activities..."
                      : "Add context and details..."
                  }
                />
              </div>

              <button
                type="submit"
                disabled={
                  saving ||
                  uploading ||
                  (tab === "event" && failedCount > 0)
                }
                className="w-full bg-[#142b45] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#203d5c] disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : uploading
                    ? "Uploading photographs..."
                    : tab === "event"
                      ? "Save event gallery"
                      : "Save media record"}
              </button>
            </form>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                Existing records
              </h2>

              <button
                type="button"
                onClick={loadMedia}
                className="border border-[#142b45]/20 bg-white px-3 py-2 text-xs font-bold"
              >
                Refresh
              </button>
            </div>

            {loading ? (
              <p className="border border-[#142b45]/10 bg-white p-6 text-sm">
                Loading records...
              </p>
            ) : items.length === 0 ? (
              <p className="border border-[#142b45]/10 bg-white p-6 text-sm text-[#142b45]/60">
                No records in this section yet.
              </p>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="border border-[#142b45]/15 bg-white p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#c9a45c]">
                          {item.category.replace(/-/g, " ")}
                        </p>

                        <h3 className="mt-2 font-semibold">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-xs text-[#142b45]/55">
                          {item.status} · {item.slug}
                        </p>

                        {item.location && (
                          <p className="mt-2 text-xs text-[#142b45]/55">
                            {item.location}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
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
                      <a
                        href={item.vimeo_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 block break-all text-xs text-blue-700 underline"
                      >
                        Open Vimeo video
                      </a>
                    )}

                    {tab === "coverage" && item.article_url && (
                      <a
                        href={item.article_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 block break-all text-xs text-blue-700 underline"
                      >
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
