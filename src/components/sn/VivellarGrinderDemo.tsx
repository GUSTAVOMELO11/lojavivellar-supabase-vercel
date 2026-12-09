import { GRINDER_DEMO_PHOTO } from "@/lib/vivellar-grinder-gallery";
import { useEffect, useRef } from "react";

const DEMO_URL = "/product-landings/moedor/demo-quadrado.mp4";

export function VivellarGrinderDemo() {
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
      if (!video.hasAttribute("src")) video.src = DEMO_URL;
      void video.play().catch(() => {
        // The product photo remains visible if autoplay or the network fails.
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
  }, []);

  return (
    <div className="demo-frame">
      <img
        {...GRINDER_DEMO_PHOTO}
        width="1000"
        height="1000"
        loading="lazy"
        decoding="async"
        alt="Moedor elétrico prateado e preto, ao lado de uma porção de carne saindo pelo bocal."
      />
      <video
        ref={previewRef}
        width="480"
        height="480"
        preload="none"
        loop
        muted
        playsInline
        controls
        disablePictureInPicture
        aria-label="Demonstração da moagem de carne em um modelo semelhante"
      />
    </div>
  );
}
