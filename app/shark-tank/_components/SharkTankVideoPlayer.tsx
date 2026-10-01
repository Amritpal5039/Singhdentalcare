"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface SharkTankVideoPlayerProps {
  videoId?: string;
  title?: string;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  mute: () => void;
  setVolume: (volume: number) => void;
  isMuted: () => boolean;
  destroy?: () => void;
}

interface YTEvent {
  target: YTPlayer;
  data?: number;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          events?: {
            onReady?: (event: YTEvent) => void;
            onStateChange?: (event: YTEvent) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function SharkTankVideoPlayer({
  videoId = "T1rZerWIdW0",
  title = "Singh Dental Care on Shark Tank India",
}: SharkTankVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);

  const [, setIsPlayerReady] = useState(false);
  const [, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isInView, setIsInView] = useState(true);

  // Keep latest refs in sync via useEffect (not during render)
  const isInViewRef = useRef(true);
  useEffect(() => {
    isInViewRef.current = isInView;
  }, [isInView]);

  // PostMessage command sender for guaranteed fallback
  const sendPostMessageCommand = useCallback((func: string, args: unknown[] = []) => {
    if (iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func,
            args,
          }),
          "*"
        );
      } catch {
        // cross-origin silently ignored
      }
    }
  }, []);

  // Play video with audio enabled
  const playWithAudio = useCallback(() => {
    // Attempt via YouTube Player API
    if (playerRef.current) {
      try {
        playerRef.current.playVideo();
        playerRef.current.unMute();
        playerRef.current.setVolume(100);
        setIsMuted(false);
        setIsPlaying(true);
      } catch {
        // Browser autoplay policy might defer audio until gesture
      }
    }

    // Direct postMessage fallback
    sendPostMessageCommand("playVideo");
    sendPostMessageCommand("unMute");
    sendPostMessageCommand("setVolume", [100]);
  }, [sendPostMessageCommand]);

  // Pause video
  const pauseVideo = useCallback(() => {
    if (playerRef.current) {
      try {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } catch {
        // ignore
      }
    }
    sendPostMessageCommand("pauseVideo");
  }, [sendPostMessageCommand]);

  // Toggle audio manually
  const toggleSound = () => {
    if (isMuted) {
      // Unmute
      if (playerRef.current) {
        try {
          playerRef.current.unMute();
          playerRef.current.setVolume(100);
          playerRef.current.playVideo();
        } catch {
          // ignore
        }
      }
      sendPostMessageCommand("unMute");
      sendPostMessageCommand("setVolume", [100]);
      sendPostMessageCommand("playVideo");
      setIsMuted(false);
    } else {
      // Mute
      if (playerRef.current) {
        try {
          playerRef.current.mute();
        } catch {
          // ignore
        }
      }
      sendPostMessageCommand("mute");
      setIsMuted(true);
    }
  };

  // Initialize YouTube Iframe API
  useEffect(() => {
    let isCancelled = false;

    const initPlayer = () => {
      if (isCancelled || !window.YT?.Player) return;
      if (playerRef.current) return;

      try {
        playerRef.current = new window.YT.Player("shark-tank-yt-player", {
          events: {
            onReady: (event: YTEvent) => {
              if (isCancelled) return;
              setIsPlayerReady(true);
              // When ready, if currently visible, trigger play with sound
              if (isInViewRef.current) {
                try {
                  event.target.playVideo();
                  event.target.unMute();
                  event.target.setVolume(100);
                  setIsMuted(false);
                  setIsPlaying(true);
                } catch {
                  // Autoplay policy waiting for gesture
                }
              }
            },
            onStateChange: (event: YTEvent) => {
              if (isCancelled) return;
              // 1 = PLAYING, 2 = PAUSED
              if (event.data === 1) {
                setIsPlaying(true);
              } else if (event.data === 2) {
                setIsPlaying(false);
              }

              if (event.target && typeof event.target.isMuted === "function") {
                setIsMuted(event.target.isMuted());
              }
            },
          },
        });
      } catch (err) {
        console.warn("YouTube Player initialization:", err);
      }
    };

    if (typeof window !== "undefined") {
      if (window.YT?.Player) {
        initPlayer();
      } else {
        const SCRIPT_ID = "youtube-iframe-api-singleton";
        if (!document.getElementById(SCRIPT_ID)) {
          const tag = document.createElement("script");
          tag.id = SCRIPT_ID;
          tag.src = "https://www.youtube.com/iframe_api";
          document.head.appendChild(tag);
        }

        const interval = setInterval(() => {
          if (window.YT?.Player) {
            clearInterval(interval);
            initPlayer();
          }
        }, 100);

        const timeout = setTimeout(() => {
          clearInterval(interval);
        }, 8000);

        return () => {
          isCancelled = true;
          clearInterval(interval);
          clearTimeout(timeout);
          if (playerRef.current && typeof playerRef.current.destroy === "function") {
            try {
              playerRef.current.destroy();
            } catch {
              // ignore
            }
            playerRef.current = null;
          }
        };
      }
    }

    return () => {
      isCancelled = true;
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
  }, []);

  // IntersectionObserver to control playback based on screen visibility
  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Visible when at least 25% of the video is in viewport
          const visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
          setIsInView(visible);

          if (visible) {
            playWithAudio();
          } else {
            pauseVideo();
          }
        }
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1.0],
        rootMargin: "0px",
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [playWithAudio, pauseVideo]);

  // First user interaction listener on window (scroll, click, touch, key) to unlock audio if blocked by browser policy
  useEffect(() => {
    const handleGesture = () => {
      if (isInViewRef.current) {
        playWithAudio();
      }
    };

    window.addEventListener("click", handleGesture, { once: true, passive: true });
    window.addEventListener("touchstart", handleGesture, { once: true, passive: true });
    window.addEventListener("scroll", handleGesture, { once: true, passive: true });
    window.addEventListener("keydown", handleGesture, { once: true, passive: true });

    return () => {
      window.removeEventListener("click", handleGesture);
      window.removeEventListener("touchstart", handleGesture);
      window.removeEventListener("scroll", handleGesture);
      window.removeEventListener("keydown", handleGesture);
    };
  }, [playWithAudio]);

  // Tab visibility listener (pause on hidden tab, resume with sound when returned)
  useEffect(() => {
    const handleTabVisibility = () => {
      if (document.hidden) {
        pauseVideo();
      } else if (isInViewRef.current) {
        playWithAudio();
      }
    };

    document.addEventListener("visibilitychange", handleTabVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleTabVisibility);
    };
  }, [pauseVideo, playWithAudio]);

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* Video Framing Card */}
      <div
        ref={containerRef}
        className="relative w-full aspect-video rounded-[24px] sm:rounded-[32px] overflow-hidden bg-black shadow-[0_20px_50px_rgba(0,0,0,0.25)] border-4 border-[#f5f5f7] transition-all duration-300"
      >
        {/* YouTube IFrame */}
        <iframe
          ref={iframeRef}
          id="shark-tank-yt-player"
          className="w-full h-full border-0 absolute inset-0"
          src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&mute=0&rel=0&playsinline=1&controls=1&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />

        {/* Floating Sound Toggle (Icon only, no text) */}
        <div className="absolute top-4 right-4 z-30 pointer-events-auto">
          <button
            onClick={toggleSound}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            title={isMuted ? "Unmute audio" : "Mute audio"}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-all shadow-lg border border-white/15 hover:scale-105 active:scale-95 cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-white/90" />
            ) : (
              <Volume2 className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-4 text-center text-xs sm:text-sm text-[#6e6e73] px-2">
        <p>
          Featured on <span className="font-semibold text-[#1d1d1f]">Shark Tank India Season 4</span> &bull; Episode 42
        </p>
      </div>
    </div>
  );
}
