import { useEffect, useRef } from "react";

type Props = {
  videoUrl: string;
  videoLabel: string;
} & ({
  photo: { src: string; srcSet: string; sizes: string };
  photoSize: number;
  photoAlt: string;
} | { photo?: never; photoSize?: never; photoAlt?: never });

export function VivellarLazyDemo({ videoUrl, videoLabel, photo, photoSize, photoAlt }: Props) {
  const previewRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = previewRef.current;
    if (!video || typeof IntersectionObserver !== "function") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const network = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (motion.matches || network?.saveData || /^(slow-)?2g$/.test(network?.effectiveType ?? "")) {
      return;
    }

    let visible = false;
    let pausedByViewer = false;
    function syncPlayback() {
      if (!video) return;
      if (!visible || document.hidden || motion.matches) {
        if (!video.paused) video.pause();
        return;
      }
      if (pausedByViewer) return;
      if (!video.hasAttribute("src")) video.src = videoUrl;
      void video.play().catch(() => {
        // Native controls allow manual playback when autoplay is unavailable.
      });
    }
    const showVideo = () => {
      video.setAttribute("data-started", "true");
    };
    const keepPhoto = () => {
      video.removeAttribute("data-started");
    };
    const onPause = () => {
      if (visible && !document.hidden && !motion.matches && video.hasAttribute("data-started")) {
        pausedByViewer = true;
      }
    };
    const onPlay = () => {
      pausedByViewer = false;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting && entry.intersectionRatio >= 0.25;
        syncPlayback();
      },
      { threshold: 0.25 },
    );
    video.muted = true;
    video.addEventListener("playing", showVideo);
    video.addEventListener("error", keepPhoto);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    document.addEventListener("visibilitychange", syncPlayback);
    motion.addEventListener("change", syncPlayback);
    io.observe(video);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      motion.removeEventListener("change", syncPlayback);
      video.removeEventListener("playing", showVideo);
      video.removeEventListener("error", keepPhoto);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      if (!video.paused) video.pause();
    };
  }, [videoUrl]);

  return (
    <div className="demo-frame">
      {photo && <img
        {...photo}
        width={photoSize}
        height={photoSize}
        loading="lazy"
        decoding="async"
        alt={photoAlt}
      />}
      <video
        ref={previewRef}
        src={photo ? undefined : videoUrl}
        width="480"
        height="480"
        preload="none"
        loop
        muted
        playsInline
        controls
        disablePictureInPicture
        aria-label={videoLabel}
      />
    </div>
  );
}
