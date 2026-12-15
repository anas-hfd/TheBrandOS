"use client";

import MuxPlayer from "@mux/mux-player-react";

interface MuxVideoPlayerProps {
  playbackId: string;
  poster: string;
  title: string;
}

export default function MuxVideoPlayer({ playbackId, poster, title }: MuxVideoPlayerProps) {
  return (
    <MuxPlayer
      playbackId={playbackId}
      poster={poster}
      metadata={{ video_title: title }}
      streamType="on-demand"
      accentColor="#7C3AED"
      autoPlay
      playsInline
      style={{ width: "100%", aspectRatio: "16 / 9", display: "block" }}
    />
  );
}
