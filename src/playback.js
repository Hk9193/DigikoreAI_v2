import { useEffect, useRef, useState } from "react";

export function useAutoplayVideo({ resumeOnRestore = false } = {}) {
  const videoRef = useRef(null);
  const [hasFrame, setHasFrame] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    let started = false;

    const play = () => {
      if (!document.hidden && video.paused) void video.play().catch(() => {});
    };
    const start = () => {
      if (!started) play();
    };
    const restore = resumeOnRestore ? play : start;
    const show = () => {
      started = true;
      setHasFrame(true);
    };
    const hide = () => {
      started = false;
      setHasFrame(false);
    };

    video.addEventListener("playing", show);
    video.addEventListener("error", hide);
    video.addEventListener("canplay", start);
    document.addEventListener("visibilitychange", restore);
    window.addEventListener("pageshow", restore);
    if (!video.paused && video.readyState >= video.HAVE_FUTURE_DATA) show();
    else start();

    return () => {
      video.removeEventListener("playing", show);
      video.removeEventListener("error", hide);
      video.removeEventListener("canplay", start);
      document.removeEventListener("visibilitychange", restore);
      window.removeEventListener("pageshow", restore);
    };
  }, [resumeOnRestore]);

  return { videoRef, hasFrame };
}

// YouTube embeds need their API pause callback. Native videos can be paused directly.
let activeEmbed = null;

export function activateVideo(element, pauseEmbed = null) {
  const previous = activeEmbed;
  activeEmbed = pauseEmbed;
  if (previous && previous !== pauseEmbed) previous();
  for (const video of document.querySelectorAll("video, audio")) {
    if (video !== element && !video.paused) video.pause();
  }
}

export function releaseEmbed(pauseEmbed) {
  if (activeEmbed === pauseEmbed) activeEmbed = null;
}
