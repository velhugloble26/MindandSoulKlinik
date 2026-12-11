"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { CiMusicNote1 } from "react-icons/ci";


export default function YouTubeShortsPlayer() {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement>(null);

  if (pathname.startsWith("/admin")) return null;

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      await audio.play();
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <button
        type="button"
        className="shorts-player"
        onClick={toggleMusic}
        aria-label="Play music"
        title="Play music"
      >
        <CiMusicNote1 aria-hidden="true" />
      </button>
      <audio
        ref={audioRef}
        className="shorts-player__audio"
        src="/welcome_music.mpeg"
        loop
        preload="auto"
        aria-hidden="true"
      />
    </>
  );
}
