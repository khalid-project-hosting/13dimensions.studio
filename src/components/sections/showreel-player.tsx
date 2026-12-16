"use client";

import { useRef, useState } from "react";

export function ShowreelPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <div className="showreel-video-window">
      <video
        ref={videoRef}
        className="showreel-video"
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      <button className="showreel-toggle" type="button" onClick={togglePlayback} aria-label={playing ? "Pause showreel" : "Play showreel"} aria-pressed={playing}>
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="29" />
          {playing ? <path d="M25 21v22M39 21v22" /> : <path d="m27 21 19 11-19 11z" />}
        </svg>
      </button>
    </div>
  );
}
