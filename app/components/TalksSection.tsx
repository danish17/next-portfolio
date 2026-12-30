"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ArrowUpRight } from "@phosphor-icons/react";
import type { ITalk } from "../lib/types";
import { Card } from "./Card";

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&hellip;/g, "…")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .trim();
}

export function TalksSection({ talks }: { talks: ITalk[] }) {
  const [selected, setSelected] = useState<ITalk | null>(null);

  const onClose = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  if (!talks.length) return null;

  return (
    <>
      {/* ── Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {talks.map((talk) => {
          // Only talks with slides have something the popup adds over the event page
          const hasSlides = talk.content.includes(".pdf");
          const eventUrl = talk.eventDetails?.eventDetails;
          return (
            <Card
              key={talk.link}
              href={hasSlides ? undefined : eventUrl}
              onOpen={() => setSelected(talk)}
              className="rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-zinc-100 dark:bg-zinc-800">
                {talk.featuredImage?.node && (
                  <Image
                    src={talk.featuredImage.node.sourceUrl}
                    alt={
                      talk.featuredImage.node.altText ||
                      stripHtml(talk.title)
                    }
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-[#303030] dark:text-zinc-50 mb-1">
                    {stripHtml(talk.title)}
                  </h3>
                  <p className="text-sm text-zinc-500 mb-2">
                    {new Date(talk.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                    {stripHtml(talk.content.replace(/<a [^>]*>.*?<\/a>/g, ""))}
                  </p>
                </div>
                {(hasSlides || eventUrl) && (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#303030] dark:text-zinc-50 mt-auto">
                    {hasSlides ? "View Slides" : "View Talk"}
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* ── Modal ── */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 pb-20"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          <div className="relative z-10 w-full max-w-3xl max-h-full overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl">
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-1.5 rounded-full bg-white dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 hover:text-[#303030] dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {selected.featuredImage?.node && (
              <div className="relative w-full h-56 sm:h-72">
                <Image
                  src={selected.featuredImage.node.sourceUrl}
                  alt={
                    selected.featuredImage.node.altText ||
                    stripHtml(selected.title)
                  }
                  fill
                  className="object-cover rounded-t-2xl"
                />
              </div>
            )}

            <div className="p-6 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#303030] dark:text-zinc-50 mb-3">
                {stripHtml(selected.title)}
              </h2>

              {selected.eventDetails?.eventDetails && (
                <a
                  href={selected.eventDetails.eventDetails}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline inline-flex items-center gap-1 text-sm font-medium text-[#303030] dark:text-zinc-50 hover:opacity-70 transition-opacity mb-6"
                >
                  View Talk
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}

              <div
                className="prose prose-zinc max-w-none
                  prose-headings:text-[#303030] dark:prose-headings:text-zinc-50 prose-headings:font-bold
                  prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-p:leading-relaxed
                  prose-a:text-zinc-700 dark:prose-a:text-zinc-300 prose-a:underline
                  prose-strong:text-[#303030] dark:prose-strong:text-zinc-200
                  prose-code:text-zinc-700 dark:prose-code:text-zinc-300 prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                  prose-pre:bg-zinc-50 dark:prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-200 dark:prose-pre:border-zinc-800
                  prose-img:rounded-xl
                  prose-li:text-zinc-600 dark:prose-li:text-zinc-400
                  prose-hr:border-zinc-200 dark:prose-hr:border-zinc-800"
                dangerouslySetInnerHTML={{ __html: selected.content }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
