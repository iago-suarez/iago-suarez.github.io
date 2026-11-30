import { useEffect, useRef, useState } from "react";
import heroVideo from "../../videos/hero.mp4";
import heroPoster from "../../images/hero-poster.jpg";

export default function Hero() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [videoSrc, setVideoSrc] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
  );

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!preference) return;
    const onChange = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setVideoSrc(null);
    if (reducedMotion || navigator.connection?.saveData) return;

    const controller = new AbortController();
    let objectUrl;
    let idleHandle;
    let timer;
    let cancelled = false;
    const download = async () => {
      try {
        // Fetch only after critical page resources load, then buffer the entire
        // short loop so playback never competes with the network or stalls.
        const response = await fetch(heroVideo, {
          signal: controller.signal,
          priority: "low",
        });
        if (!response.ok) throw new Error("Video download failed");
        const blob = await response.blob();
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setVideoSrc(objectUrl);
      } catch {
        // Keep the poster if offline, aborted, or the download fails.
      }
    };
    const schedule = () => {
      if (window.requestIdleCallback) {
        idleHandle = window.requestIdleCallback(download, { timeout: 2500 });
      } else {
        timer = window.setTimeout(download, 250);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      controller.abort();
      window.removeEventListener("load", schedule);
      if (idleHandle !== undefined) window.cancelIdleCallback?.(idleHandle);
      window.clearTimeout(timer);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    let cancelled = false;
    const updatePlayback = () => {
      if (!videoSrc || paused || reducedMotion || document.hidden) {
        video.pause();
      } else {
        video.play()?.catch(() => { if (!cancelled) setPaused(true); });
      }
    };
    updatePlayback();
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", updatePlayback);
      video.pause();
    };
  }, [videoSrc, paused, reducedMotion]);

  return (
    <section
      id="top"
      className="relative w-full min-h-[560px] md:h-[min(100vh,760px)] overflow-hidden"
    >
      <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        className="hero-video absolute inset-0 w-full h-full"
        src={reducedMotion ? undefined : videoSrc || undefined}
        poster={heroPoster}
        autoPlay={Boolean(videoSrc) && !paused && !reducedMotion}
        muted
        loop
        playsInline
        preload="none"
        onError={() => setVideoSrc(null)}
      />
      <div aria-hidden="true" className="hero-text-shade absolute inset-0"></div>
      <div aria-hidden="true" className="hero-edge-shade absolute inset-0"></div>
      <div className="relative z-10 w-full h-full min-h-[560px] flex items-center px-4 md:px-10 lg:px-20">
        <div className="max-w-2xl pt-16 animate-rise">
          <span className="inline-block font-label text-xs tracking-widest uppercase text-primary-200 mb-4">
            {"Qualcomm XR Labs Europe"}
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-semibold leading-[1.05] text-background-50">
            {"Staff ML Engineer"}
            <br />
            <span className="italic text-primary-300">{"Computer Vision"}</span>
            {" Researcher"}
          </h1>
          <p className="mt-5 text-base md:text-lg text-background-100/90 max-w-xl">
            {
              "Computer vision, 3D geometry, and deep learning. Building production-grade SLAM and SfM systems for the next generation of AR/VR headsets."
            }
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#publications"
              className="px-6 py-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm whitespace-nowrap cursor-pointer transition-colors"
            >
              {"View Publications"}
            </a>
            <a
              href="#education"
              className="px-5 py-3 rounded-full border border-background-50/40 text-background-50 hover:bg-background-50/15 backdrop-blur-sm text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              {"Education"}
            </a>
            <a
              href="#teaching"
              className="px-5 py-3 rounded-full border border-background-50/40 text-background-50 hover:bg-background-50/15 backdrop-blur-sm text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              {"Teaching"}
            </a>
            <a
              href="#presentations"
              className="px-5 py-3 rounded-full border border-background-50/40 text-background-50 hover:bg-background-50/15 backdrop-blur-sm text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              {"Presentations"}
            </a>
          </div>
        </div>
      </div>
      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center text-background-50 animate-bounce cursor-pointer"
      >
        <i className="ri-arrow-down-line text-2xl"></i>
      </a>
      {videoSrc && !reducedMotion && (
        <button
          type="button"
          className="hero-playback"
          aria-label={paused ? "Play background video" : "Pause background video"}
          onClick={() => setPaused(value => !value)}
        >
          {paused ? "Play video" : "Pause video"}
        </button>
      )}
    </section>
  );
}
