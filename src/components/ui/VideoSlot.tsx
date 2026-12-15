"use client";

import { ArrowUpRight, Play, X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const MuxVideoPlayer = dynamic(() => import("./MuxVideoPlayer"), {
  ssr: false,
  loading: () => <div className="video-dialog-loading mono">Loading Mux player…</div>,
});

export interface VideoChapter {
  time: string;
  label: string;
}

interface VideoSlotProps {
  id?: string;
  slotNumber: string;
  eyebrow: string;
  title: string;
  duration: string;
  poster: string;
  posterAlt: string;
  /** Path under /public, e.g. /media/intro-film.mp4 */
  src: string;
  /** Optional Mux Playback ID; takes precedence over raw <video> when set. */
  muxPlaybackId?: string;
  available: boolean;
  unavailableLabel: string;
  pendingTitle: string;
  pendingCopy: string;
  pendingCta: { label: string; href: string };
  chapters?: VideoChapter[];
  caption?: string;
  className?: string;
}

export function VideoSlot({
  id,
  slotNumber,
  eyebrow,
  title,
  duration,
  poster,
  posterAlt,
  src,
  muxPlaybackId,
  available,
  unavailableLabel,
  pendingTitle,
  pendingCopy,
  pendingCta,
  chapters,
  caption,
  className,
}: VideoSlotProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    document.body.classList.add("modal-open");
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleClose = () => {
    setOpen(false);
    document.body.classList.remove("modal-open");
  };

  return (
    <figure className={cn("video-slot", className)} id={id}>
      <button
        type="button"
        className="video-poster"
        onClick={openDialog}
        aria-label={
          available ? `Play ${title} (${duration})` : `${unavailableLabel}: ${title}`
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="video-poster-image"
          src={poster}
          alt={posterAlt}
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
        />
        <span className="video-poster-veil" aria-hidden />
        <span className="video-poster-top">
          <span className="video-poster-tag">
            Film {slotNumber} · {duration}
          </span>
          <span className={cn("video-poster-state", !available && "is-pending")}>
            <span className="dot" aria-hidden />
            {available ? "Watch video" : unavailableLabel}
          </span>
        </span>
        <span className="video-play" aria-hidden>
          <Play size={22} fill="currentColor" strokeWidth={0} />
        </span>
        <span className="video-poster-bottom">
          <span className="video-poster-eyebrow">{eyebrow}</span>
          <span className="video-poster-title">{title}</span>
        </span>
      </button>

      {caption || chapters ? (
        <figcaption className="video-caption">
          {caption ? <p>{caption}</p> : null}
          {chapters ? (
            <ol className="video-chapters" aria-label={`${title} chapters`}>
              {chapters.map((chapter) => (
                <li key={chapter.time}>
                  <span className="mono">{chapter.time}</span>
                  <span>{chapter.label}</span>
                </li>
              ))}
            </ol>
          ) : null}
        </figcaption>
      ) : null}

      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-labelledby={titleId}
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
      >
        <div className="video-dialog-panel">
          <div className="video-dialog-bar">
            <span className="mono">
              Film {slotNumber} · {duration}
            </span>
            <button type="button" className="icon-button" onClick={closeDialog} aria-label="Close video">
              <X size={18} aria-hidden />
            </button>
          </div>

          {available ? (
            <div className="video-dialog-player">
              {open ? (
                muxPlaybackId ? (
                  <MuxVideoPlayer playbackId={muxPlaybackId} poster={poster} title={title} />
                ) : (
                  <video controls autoPlay playsInline poster={poster} preload="metadata">
                    <source src={src} type="video/mp4" />
                    Your browser cannot play this video.{" "}
                    <a href={src}>Download the MP4</a>.
                  </video>
                )
              ) : null}
            </div>
          ) : (
            <div className="video-dialog-pending">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={poster} alt="" aria-hidden className="video-dialog-pending-bg" />
              <div className="video-dialog-pending-content">
                <span className="status-pill status-pill--amber">
                  <span className="dot" aria-hidden />
                  {unavailableLabel}
                </span>
                <h3 id={titleId}>{pendingTitle}</h3>
                <p>{pendingCopy}</p>
                <Link href={pendingCta.href} className="btn btn--primary" onClick={closeDialog}>
                  {pendingCta.label}
                  <ArrowUpRight size={16} aria-hidden />
                </Link>
                <p className="video-dialog-slot mono">
                  Slot ready · Mux playback or 1080p MP4
                </p>
              </div>
            </div>
          )}

          {available && chapters ? (
            <ol className="video-dialog-chapters">
              {chapters.map((chapter) => (
                <li key={chapter.time}>
                  <span className="mono">{chapter.time}</span>
                  <span>{chapter.label}</span>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </dialog>

      {open ? <span className="sr-only" role="status">Video dialog open</span> : null}
    </figure>
  );
}
