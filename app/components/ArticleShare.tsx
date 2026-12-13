
"use client";

import { useEffect, useState } from "react";

type Props = {
  title: string;
};

export default function ArticleShare({ title }: Props) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const message = encodeURIComponent(
    shareUrl ? `${title} ${shareUrl}` : title
  );

  async function copyLink() {
    if (!shareUrl) return;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this article link:", shareUrl);
    }
  }

  async function nativeShare() {
    if (!shareUrl || !navigator.share) return;

    try {
      await navigator.share({
        title,
        url: shareUrl,
      });
    } catch {
      // Sharing cancelled by the reader.
    }
  }

  const buttonClass =
    "inline-flex items-center justify-center border border-[#d9d4c8] px-4 py-2.5 text-xs font-bold text-[#142b45] transition hover:border-[#c9a45c] hover:bg-[#f8f5ed]";

  return (
    <section className="border-y border-[#e5e0d5] py-5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="mr-2 text-xs font-bold uppercase tracking-[0.16em] text-[#142b45]">
          Share this release
        </span>

        <a
          href={`https://wa.me/?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          WhatsApp
        </a>

        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          Facebook
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          X
        </a>

        <a
          href={`mailto:?subject=${encodedTitle}&body=${message}`}
          className={buttonClass}
        >
          Email
        </a>

        <button
          type="button"
          onClick={copyLink}
          disabled={!shareUrl}
          className={buttonClass}
        >
          {copied ? "Link Copied" : "Copy Link"}
        </button>

        {typeof navigator !== "undefined" &&
          typeof navigator.share === "function" && (
            <button
              type="button"
              onClick={nativeShare}
              disabled={!shareUrl}
              className="inline-flex items-center justify-center bg-[#142b45] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#294d70]"
            >
              Share
            </button>
          )}
      </div>
    </section>
  );
}
