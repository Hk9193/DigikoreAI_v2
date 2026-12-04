import { activateVideo, useAutoplayVideo } from "./playback";
import { DialogButton } from "./SiteDialogs";
import { useEffect, useRef, useState } from "react";
import heroFace from "./assets/ai-face-hero.png";
import { SiteHeader, SiteFooter, ConsultationCta } from "./SiteChrome";
import dubbingHero from "./assets/dubbing/hero.webp";
import demoVideo from "./assets/dubbing/showcase-collage.mp4";
import brandStoryPoster from "./assets/dubbing/brand-story.webp";
import horrorPoster from "./assets/dubbing/films/horror.webp";
import loneStarPoster from "./assets/dubbing/films/lone-star.webp";
import strangerPoster from "./assets/dubbing/films/stranger.webp";
import orbitPoster from "./assets/dubbing/films/orbit.webp";
import originalPoster from "./assets/dubbing/films/narcos-original.webp";
import englishVoice from "./assets/dubbing/films/narcos-voice.mp3";
import voiceWave from "./assets/dubbing/films/narcos-wave.webp";
import syncedPoster from "./assets/dubbing/films/narcos-master.webp";
import lineFaceWatermark from "./assets/line-face-watermark.png";
import localizationLineArt from "./assets/localization-line-art.jpg";
import AboutPage from "./AboutPage";
import ClientMarquee from "./ClientMarquee";
import HomePage from "./HomePage";
import ProductionPage from "./ProductionPage";
import { ABOUT, HOME, DUBBING, PRODUCTION } from "./siteLinks";
import { anchorOffset, eyebrow, heroIntro, heroTitle, outlinedTitle, pageHero, paperEyebrow, paperSection, primaryButton, primaryButtonSize, sectionRule, sectionSpacing, sectionTitle, studioWidth } from "./siteClasses";

const playButton = "absolute top-1/2 left-1/2 grid size-[66px] cursor-pointer place-items-center rounded-[50%] border border-[rgba(255,255,255,.7)] [background:transparent] p-0 [transform:translate(-50%,-50%)] [transition:border-color_.3s,transform_.3s] [&:hover]:border-(color:--orange) [&_svg]:w-[22px] [&_svg]:[transform:translateX(1px)] at-most-600:size-[58px]";
const serviceItem = "grid min-h-[160px] grid-cols-[44px_minmax(0,1fr)] items-center gap-[clamp(10px,1.4vw,23px)] border-b border-(color:--line) py-[24px] [transition:background_.3s] [&:hover]:bg-[rgba(255,255,255,.025)] at-most-600:min-h-0 at-most-600:gap-[12px]";
const serviceNumber = "m-0 inline-flex size-[44px] items-center justify-center self-center rounded-[50%] border border-[rgba(255,255,255,.22)] font-dm text-[13px] leading-none font-normal text-[rgba(255,255,255,.88)]";
const serviceName = "mb-[10px] text-[24px] leading-[1.25] font-normal tracking-[-.02em] at-most-600:text-[20px]";
const serviceCopy = "m-0 max-w-[430px] text-(length:--body-size) leading-[1.7] text-[#b0aeaa]";
const pulseRule = "h-px w-[70px] bg-[#282828]";
const stageMedia = "absolute inset-0 block size-full object-cover";
const filmLabel = "absolute whitespace-nowrap";
const orbit = "absolute rounded-[50%] border at-most-600:hidden";
const lipSyncLabel = "absolute flex items-center font-dm text-[7px] leading-none font-normal tracking-[.18em] whitespace-nowrap at-most-600:hidden";
const showcaseVideos = [
  {
    title: "Horror",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/horror.mp4",
    poster: horrorPoster,
    language: "English → French → German",
    segments: [
      { label: "English", start: 0.0, end: 17.5 },
      { label: "French", start: 17.5, end: 35.0 },
      { label: "German", start: 35.0, end: 52.73 },
    ],
  },
  {
    title: "3D Animated",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/brand-story.mp4",
    poster: brandStoryPoster,
    language: "English → French → Japanese → Korean → Vietnamese",
    segments: [
      { label: "English", start: 0.0, end: 7.8 },
      { label: "French", start: 7.8, end: 15.7 },
      { label: "Japanese", start: 15.7, end: 23.6 },
      { label: "Korean", start: 23.6, end: 31.4 },
      { label: "Vietnamese", start: 31.4, end: 39.23 },
    ],
  },
  {
    title: "Inverted Angle ",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/lone-star.mp4",
    poster: loneStarPoster,
    language: "English → French",
    segments: [
      { label: "English", start: 0.0, end: 9.3 },
      { label: "French", start: 9.3, end: 18.6 },
    ],
  },
  {
    title: "Continuous Monologue",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/stranger.mp4",
    poster: strangerPoster,
    language: "English → Japanese → Korean → Spanish",
    segments: [
      { label: "English", start: 0.0, end: 7.8 },
      { label: "Japanese", start: 7.8, end: 15.7 },
      { label: "Korean", start: 15.7, end: 23.6 },
      { label: "Spanish", start: 23.6, end: 32.73 },
    ],
  },
  {
    title: "Orbital Glory",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/orbit.mp4",
    poster: orbitPoster,
    language: "English • Hindi • Bengali • Spanish • French • Arabic • Indonesian • Mandarin • Portuguese • Russian",
    segments: [
      { label: "English", start: 0.0, end: 7.3 },
      { label: "Hindi", start: 7.3, end: 13.8 },
      { label: "Bengali", start: 13.8, end: 21.2 },
      { label: "Spanish", start: 21.2, end: 29.5 },
      { label: "French", start: 29.5, end: 35.3 },
      { label: "Arabic", start: 35.3, end: 43.2 },
      { label: "Indonesian", start: 43.2, end: 51.2 },
      { label: "Mandarin", start: 51.2, end: 57.2 },
      { label: "Portuguese", start: 57.2, end: 65.2 },
      { label: "Russian", start: 65.2, end: 73.2 },
    ],
  },
  {
    title: "OTT Show",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/ott.mp4",
    poster: null,
    language: "Hindi • Telugu • Tamil • Malayalam • Kannada",
    segments: [
      { label: "Hindi", start: 0.0, end: 20.2 },
      { label: "Telugu", start: 20.2, end: 38.8 },
      { label: "Tamil", start: 38.8, end: 57.4 },
      { label: "Malayalam", start: 57.4, end: 75.4 },
      { label: "Kannada", start: 75.4, end: 94.53 },
    ],
  },
  {
    title: "Comedy",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/Friends.mp4",
    poster: null,
    language: "English • Turkish • Italian • Persian",
    segments: [
      { label: "English", start: 0.0, end: 11.0 },
      { label: "Turkish", start: 11.0, end: 22.1 },
      { label: "Italian", start: 22.1, end: 33.1 },
      { label: "Persian", start: 33.1, end: 44.17 },
    ],
  },
];
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}
function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm4.5 5a3 3 0 0 1 0 4m2.5-7a7 7 0 0 1 0 10" />
    </svg>
  );
}
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 7 8 5-8 5V7Z" />
    </svg>
  );
}

function stopAtSegmentEnd(video, segment) {
  if (!segment || video.currentTime < segment.end - 0.05) return false;
  video.pause();
  if (video.currentTime !== segment.end) video.currentTime = segment.end;
  return true;
}

function VideoTile({ index, title, language, segments, src = demoVideo, poster }) {
  const videoRef = useRef(null);
  const activeSegmentRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [activeSegment, setActiveSegment] = useState(null);

  useEffect(() => {
    if (!playing || !activeSegment) return;
    const video = videoRef.current;
    let frame;
    // The browser can go longer than 50 ms between timeupdate events.
    const checkSegment = () => {
      const segment = activeSegmentRef.current;
      if (video.paused || !segment || stopAtSegmentEnd(video, segment)) return;
      frame = requestAnimationFrame(checkSegment);
    };
    frame = requestAnimationFrame(checkSegment);
    return () => cancelAnimationFrame(frame);
  }, [playing, activeSegment]);

  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    const hadActiveSegment = activeSegmentRef.current !== null;
    activeSegmentRef.current = null;
    setActiveSegment(null);
    if (hadActiveSegment) video.currentTime = 0;
    void video.play().catch(() => setPlaying(false));
  };
  const playSegment = (segment) => {
    const video = videoRef.current;
    if (!video) return;
    document.querySelectorAll("video").forEach((otherVideo) => {
      if (otherVideo !== video) otherVideo.pause();
    });
    activeSegmentRef.current = segment;
    setActiveSegment(segment);
    video.currentTime = segment.start;
    void video.play().catch(() => setPlaying(false));
  };
  const featured = index >= 4;
  const lead = index === 4;
  const wide = index === 0 || index === 3;
  return (
    <article className={`min-w-0 ${featured ? "col-auto" : wide ? "col-[span_8] at-most-900:col-auto" : "col-[span_4] at-most-900:col-auto"} ${lead ? "min-[1025px]:flex min-[1025px]:flex-col" : ""}`}>
      <div className={`relative isolate overflow-hidden border bg-black ${featured ? "aspect-video rounded-none border-[rgba(255,255,255,.14)]" : wide ? "aspect-video border-white/15" : "aspect-[16/10] border-white/15 at-most-900:aspect-video"} ${lead ? "min-[1025px]:aspect-auto min-[1025px]:flex-1" : ""}`}>
        <video
          className={`absolute inset-0 block size-full ${featured ? "object-contain" : "object-cover [article:nth-child(2n):not(:nth-child(3n))_&]:object-[68%_center] [article:nth-child(3n)_&]:object-[82%_center] at-most-900:object-contain"}`}
          ref={videoRef}
          playsInline
          controls={playing}
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={event => event.preventDefault()}
          onTimeUpdate={event => stopAtSegmentEnd(event.currentTarget, activeSegmentRef.current)}
          onPlay={event => {
            if (!event.currentTarget.paused) {
              activateVideo(event.currentTarget);
              setPlaying(true);
            }
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          preload="metadata"
          poster={poster}
          aria-label={`${title} lip-sync dubbing showcase`}
        >
          <source src={src} type="video/mp4" />
        </video>
        {!playing && (
          <button
            className={playButton}
            type="button"
            onClick={playVideo}
            aria-label={`Play ${title}`}
          >
            <PlayIcon />
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[16px] gap-y-[8px] px-[2px] pt-[18px] pb-[9px] at-most-900:flex-col at-most-900:items-start at-most-600:pt-[15px]">
        <h3 className="m-0 text-[20px] font-medium at-most-600:text-[19px]">{title}</h3>
        {segments ? (
          <div className="m-0 flex flex-wrap justify-end gap-[6px] at-most-900:justify-start" aria-label={`${title} language segments`}>
            {segments.map((segment) => (
              <button
                className="cursor-pointer rounded-[999px] border border-[rgba(255,255,255,.2)] [background:transparent] px-[10px] py-[7px] font-dm text-[10px] leading-none font-normal text-[#8e8d89] [transition:border-color_.25s,background_.25s,color_.25s] [&:is(:hover,[aria-pressed=true])]:border-(color:--orange) [&:is(:hover,[aria-pressed=true])]:[background:color-mix(in_srgb,var(--orange)_16%,transparent)] [&:is(:hover,[aria-pressed=true])]:text-white pointer-coarse:min-h-[44px] at-most-900:min-h-[32px] at-most-900:pointer-coarse:min-h-[44px]"
                type="button"
                key={segment.label}
                onClick={() => playSegment(segment)}
                aria-pressed={activeSegment?.label === segment.label}
              >
                {segment.label}
              </button>
            ))}
          </div>
        ) : (
          <p className="m-0 flex items-center gap-[8px] font-dm text-[11px] leading-[1.5] font-normal text-[#8e8d89]">
            <span className="size-[5px] rounded-[50%] bg-(--orange) [box-shadow:0_0_9px_color-mix(in_srgb,var(--orange)_80%,transparent)]" /> {language}
          </p>
        )}
      </div>
    </article>
  );
}
const dubbingStages = [
  { badge: "01 • ORIGINAL (SPANISH)", title: "Original Performance (Spanish)", src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/narcos-original.mp4", poster: originalPoster,
    caption: "Unaltered Spanish scene with original facial expressions, pacing, and natural lip movement." },
  { badge: "02 • HUMAN VOICE (ENGLISH)", title: "Human Voice Dubbing (English)", src: englishVoice, poster: voiceWave, audio: true,
    caption: "Studio recorded English voice performance matching emotional tone, cadence, and intent before visual sync." },
  { badge: "03 • AI LIP SYNC (ENGLISH)", title: "AI Lip-Synced Master (English)", src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/narcos-master.mp4", poster: syncedPoster,
    caption: "Frame accurate mouth and jaw alignment fused with the English human voice so every word looks natively spoken." },
];

function DubbingStage({ stage }) {
  const media = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const Element = stage.audio ? "audio" : "video";

  function togglePlayback() {
    if (!media.current.paused) return media.current.pause();
    setFailed(false);
    media.current.play().catch(error => { if (error.name !== "AbortError") setFailed(true); });
  }

  return <article className="min-w-0 rounded-none border border-[#34312e] bg-[#111] p-[clamp(12px,1.25vw,22px)] last:border-[#9c593e] last:[box-shadow:0_0_27px_#ff916813] at-most-900:w-[min(100%,520px)] at-most-900:last:w-[min(100%,660px)]">
    <p className="mb-[12px] font-caption text-[11px] leading-[1.5] font-medium tracking-[.08em] text-[#ddd7cf] [article:last-child_&]:text-[#ff9168]">{stage.badge}</p>
    <div className="relative isolate aspect-video overflow-hidden rounded-[8px] bg-black">
      {stage.audio && <img className={stageMedia} src={stage.poster} alt="" />}
      <Element ref={media} className={stage.audio ? "pointer-events-none absolute size-px opacity-0" : stageMedia} src={stage.src} muted={muted} controls={playing} preload="metadata"
        {...(stage.audio ? {} : { poster: stage.poster, playsInline: true, disablePictureInPicture: true })}
        controlsList="nodownload noplaybackrate" aria-label={stage.title}
        onContextMenu={e => e.preventDefault()} onPlay={e => {
          if (!e.currentTarget.paused) {
            activateVideo(e.currentTarget);
            setPlaying(true);
          }
        }} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      {!playing && <button className={`${playButton} z-1`} type="button" onClick={togglePlayback} aria-label={`Play ${stage.title}`}>
        <PlayIcon />
      </button>}
    </div>
    <div className="mt-[10px] mb-[16px] flex flex-wrap gap-[8px]">
      <button className="rounded-[6px] border border-[#68615a] px-[12px] py-[6px] text-[13px] text-white [&:hover]:border-[#ff9168] pointer-coarse:min-h-[44px]" type="button" aria-label={(muted ? "Unmute " : "Mute ") + stage.title} onClick={() => setMuted(!muted)}>{muted ? "Unmute" : "Mute"}</button>
    </div>
    {failed && <p role="status">Playback could not start. Please try again.</p>}
    <h3 className="text-[clamp(18px,1.6vw,26px)] leading-[1.25] wrap-anywhere">{stage.title}</h3>
    <p className="mt-[8px] text-[14px] leading-[1.55] text-[#bfbcb8]">{stage.caption}</p>
  </article>;
}

function FeatureFilm() {
  const { videoRef: film, hasFrame } = useAutoplayVideo();
  const [muted, setMuted] = useState(true);
  return (
    <section className="relative isolate mb-[clamp(48px,7vw,100px)] h-svh max-h-[1080px] min-h-[720px] overflow-hidden bg-[#030303] [box-shadow:inset_0_1px_var(--line),inset_0_-1px_var(--line)] at-most-900:min-h-[680px] at-most-600:h-[72svh] at-most-600:min-h-[500px]" aria-label="Featured lip-sync dubbing film">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-4 grid grid-cols-2 grid-rows-3 gap-px bg-black *:bg-[#101010]">
        <div />
        <div />
        <div className="col-span-full" />
        <div className="col-span-full" />
      </div>
      <video
        ref={film}
        className={`absolute inset-0 -z-3 size-full object-cover transition-opacity duration-[450ms] ease-out motion-reduce:transition-none ${hasFrame ? "opacity-100" : "opacity-0"}`}
        src={demoVideo}
        autoPlay
        loop
        muted={muted}
        playsInline
        preload="auto"
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        onContextMenu={event => event.preventDefault()}
      />
      <div className="pointer-events-none absolute inset-0 -z-2 bg-[linear-gradient(180deg,rgba(2,2,2,.48),transparent_28%,transparent_62%,rgba(2,2,2,.82)),linear-gradient(90deg,rgba(2,2,2,.62),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 z-1 font-caption text-[clamp(10px,.7vw,12px)] leading-[1.4] font-medium tracking-[.12em] text-[rgb(255_255_255_/_76%)] [text-shadow:0_1px_4px_#000]">
        <span className={`${filmLabel} top-[8%] left-(--page-edge)`}>MIRROR SCENE</span>
        <span className={`${filmLabel} top-[8%] right-(--page-edge)`}>INVERTED ANGLE</span>
        <span className={`${filmLabel} top-[63%] left-[53%] at-most-600:top-[51%] at-most-480:right-(--page-edge)`}>CROWD ISOLATION</span>
        <span className={`${filmLabel} right-[calc(var(--page-edge)+145px)] bottom-[89px] at-most-900:bottom-[80px] at-most-600:right-(--page-edge) at-most-600:bottom-[48px]`}>RUNNING SCENE</span>
      </div>
      <div className={`${studioWidth} pointer-events-none absolute bottom-[72px] left-1/2 z-2 [transform:translateX(-50%)] at-most-900:bottom-[64px] at-most-600:right-[20px] at-most-600:bottom-[105px]`}>
        <p className={eyebrow}>WATCH THE PERFORMANCE</p>
        <h2 className="mt-[22px] text-[clamp(2.25rem,calc(.875rem+5.7vw),6rem)] leading-[1.08] font-light tracking-[-.055em] text-white">
          One scene.
          <br />
          <em className="text-(--orange) italic">Every language.</em>
        </h2>
      </div>
      <button
        className="absolute right-(--page-edge) bottom-[72px] z-5 flex cursor-pointer items-center gap-[12px] border border-[rgba(255,255,255,.38)] bg-[rgba(3,3,3,.36)] px-[17px] py-[14px] font-dm text-[10px] leading-none font-medium tracking-[.14em] uppercase [backdrop-filter:blur(10px)] [&_svg]:w-[19px] [&_svg]:text-(--orange) at-most-900:bottom-[64px] at-most-600:right-auto at-most-600:bottom-[32px] at-most-600:left-(--page-edge)"
        type="button"
        onClick={() => {
          const video = film.current;
          if (muted) activateVideo(video);
          if (video.paused) void video.play().catch(() => {});
          setMuted(value => !value);
        }}
        aria-label={muted ? "Turn featured film sound on" : "Mute featured film"}
      >
        <SoundIcon />
        {muted ? "Sound on" : "Sound off"}
      </button>
    </section>
  );
}
function HeroLipSync() {
  return (
    <div className="pointer-events-none absolute top-[52%] right-[25%] z-0 w-[clamp(160px,15vw,230px)] text-(--orange) opacity-0 [filter:drop-shadow(0_0_16px_color-mix(in_srgb,var(--orange)_20%,transparent))] before:absolute before:[inset:24%_8%_16%] before:rounded-[50%] before:bg-[color-mix(in_srgb,var(--orange)_8%,transparent)] before:[filter:blur(28px)] at-most-900:top-[47%] at-most-900:right-[7%] at-most-900:w-[145px] at-most-600:top-[17%] at-most-600:right-[3%] at-most-600:w-[112px]" aria-hidden="true">
      <div className={`${lipSyncLabel} top-[4%] left-[9%] text-[rgba(255,255,255,.48)]`}>
        <span className="mr-[7px] size-[4px] rounded-[50%] bg-(--orange) [box-shadow:0_0_8px_var(--orange)]" /> VOICE MAPPED
      </div>
      <svg className="relative block w-full overflow-visible [&_circle]:fill-(--orange) [&_circle]:stroke-none" viewBox="0 0 260 176">
        <defs>
          <linearGradient id="lip-stroke" x1="24" y1="88" x2="236" y2="88">
            <stop stopColor="var(--orange)" />
            <stop offset=".52" stopColor="var(--orange)" />
            <stop offset="1" stopColor="var(--orange)" />
          </linearGradient>
          <radialGradient id="lip-fill">
            <stop stopColor="var(--orange)" stopOpacity=".18" />
            <stop offset="1" stopColor="var(--orange)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse className="[fill:url(#lip-fill)] stroke-[rgba(255,255,255,.1)] [stroke-dasharray:2_8]" cx="130" cy="88" rx="104" ry="68" />
        <path
          className="origin-center animate-[lip-breathe_3.8s_ease-in-out_infinite] fill-[rgba(3,3,3,.62)] [stroke:url(#lip-stroke)] [stroke-width:2] motion-reduce:animate-none"
          d="M20 91C49 75 70 44 103 38c13-2 20 8 27 8s15-10 28-8c32 6 53 37 82 53-25 31-64 48-110 48S45 122 20 91Z"
        />
        <path
          className="fill-[color-mix(in_srgb,var(--orange)_8%,transparent)] stroke-[rgba(255,255,255,.72)] [stroke-width:1]"
          d="M31 91c33-5 60-10 99-10s66 5 99 10c-28 11-59 24-99 24S59 102 31 91Z"
        />
        <path className="fill-none stroke-[rgba(255,255,255,.28)] [stroke-width:1]" d="M20 91c42-1 69-26 110-10 41-16 68 9 110 10" />
        <path
          className="animate-[lip-signal_4s_linear_infinite] fill-none stroke-(--orange) [stroke-dasharray:5_4] [stroke-width:1.4] motion-reduce:animate-none"
          d="M4 91h30l8-7 9 14 10-22 12 29 11-20 11 6h22l8-9 9 18 12-31 12 39 11-22 10 5h20l9-8 9 16 9-8h25"
        />
        <circle cx="20" cy="91" r="3" />
        <circle cx="240" cy="91" r="3" />
      </svg>
      <div className={`${lipSyncLabel} right-[7%] bottom-[1%] text-[rgba(255,255,255,.42)]`}>
        <span className="text-(--orange)">PHONEME</span>
        <i className="mx-[7px] h-px w-[20px] bg-[rgba(255,255,255,.25)]" />
        PERFECT SYNC
      </div>
    </div>
  );
}
function scrollToRoute(hash) {
  const parts = hash.split("/");
  const fragment =
    hash.startsWith("#/") && parts.length > 2
      ? parts[2]
      : hash.startsWith("#/")
        ? ""
        : hash.slice(1);
  const target = fragment ? document.getElementById(fragment) : null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduceMotion ? "instant" : "smooth";
  if (!target) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  target.scrollIntoView({ block: "start", behavior });
}
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const route = hash.split("/").slice(0, 2).join("/");
  const legacyDubbing = ["#examples", "#contact", "#about", "#services"].includes(hash);
  const page = [PRODUCTION, DUBBING, ABOUT].includes(route) ? route : legacyDubbing ? DUBBING : HOME;
  const production = page === PRODUCTION;
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    const revisit = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (anchor && anchor.getAttribute("href") === window.location.hash) {
        event.preventDefault();
        scrollToRoute(window.location.hash);
      }
    };
    window.addEventListener("hashchange", update);
    document.addEventListener("click", revisit);
    return () => {
      window.removeEventListener("hashchange", update);
      document.removeEventListener("click", revisit);
    };
  }, []);
  useEffect(() => {
    document.title = page === ABOUT ? "About Us | Digikore Studios" : page === HOME ? "Digikore AI | Film Production & Localization" : production
      ? "AI Content Production | Digikore Studios"
      : "Lip Sync Dubbing & Localization | Digikore Studios";
    const frame = requestAnimationFrame(() => scrollToRoute(hash));
    return () => cancelAnimationFrame(frame);
  }, [hash, page, production]);
  return (
    <>
      <SiteHeader page={page} />
      <main id="top" className="overflow-hidden bg-[#030303] pt-(--header-height)">
        {page === HOME ? <HomePage /> : page === ABOUT ? <AboutPage /> : production ? (
          <ProductionPage category={hash.startsWith(PRODUCTION + "/videos/") ? hash.split("/")[3] : undefined} />
        ) : (
          <>
            <section className={`${pageHero} relative isolate items-center overflow-clip bg-[#020202] before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(90deg,#020202_0%_22%,transparent_66%_100%),linear-gradient(0deg,#030303_0%,transparent_27%)] at-most-600:before:bg-[linear-gradient(90deg,#020202_0%_22%,transparent_66%_100%),linear-gradient(0deg,#030303_1%,transparent_35%)]`}>
              <img className={`absolute -z-2 object-cover opacity-[.74] [filter:saturate(.75)_contrast(1.08)] at-most-900:opacity-[.55] at-most-600:opacity-[.45] ${dubbingHero ? "top-0 right-0 size-full object-[78%_center]" : "top-0 right-[-2%] h-full w-[74%] object-[62%_center] at-most-900:right-[-25%] at-most-900:w-full at-most-600:top-[2%] at-most-600:right-[-75%] at-most-600:h-[76%] at-most-600:w-[150%]"}`} src={dubbingHero || heroFace} alt="" />
              <div className="pointer-events-none absolute inset-0 z-2 opacity-[.12] bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%270%200%20180%20180%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter%20id=%27n%27%3E%3CfeTurbulence%20type=%27fractalNoise%27%20baseFrequency=%27.85%27%20numOctaves=%274%27%20stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20filter=%27url(%23n)%27%20opacity=%27.35%27/%3E%3C/svg%3E')]" />
              <div className={`${orbit} right-[7%] size-[610px] border-[rgba(255,255,255,.07)]`} />
              <div className={`${orbit} right-[14%] size-[420px] border-[color-mix(in_srgb,var(--orange)_12%,transparent)]`} />
              <HeroLipSync />
              <div className={`${studioWidth} relative z-3`}>
                <p className={eyebrow}>
                  <span className="text-(--orange)">AI POWERED</span> / GLOBAL CONTENT
                </p>
                <h1 className={`${heroTitle} my-[24px]`}>
                  Lip sync dubbing
                  <span className={`${outlinedTitle} block`}>&amp; localization.</span>
                </h1>
                <p className={heroIntro}>
                  One story. <em>Many languages.</em> Take your content beyond borders with
                  AI-powered lip sync dubbing that makes every performance feel native.
                </p>
                <div className="mt-[32px] flex items-center gap-[38px] at-most-600:flex-col at-most-600:items-start at-most-600:gap-[24px]">
                  <a className={`${primaryButton} ${primaryButtonSize}`} href={DUBBING + "/examples"}>
                    Explore what we’re building <ArrowIcon />
                  </a>
                  <div className="flex items-center gap-[13px]">
                    <strong className="font-dm text-[25px] [line-height:normal] font-normal text-(--orange)">50+</strong>
                    <span className="font-dm text-[12px] leading-[1.6] font-normal tracking-[.12em] text-[#aaa9a5] uppercase">
                      Languages
                      <br />
                      and growing
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute right-(--page-edge) bottom-[32px] z-3 flex origin-bottom-right items-center gap-[14px] font-dm text-[8px] [line-height:normal] font-normal tracking-[.18em] text-[#777] [transform:rotate(90deg)_translateX(-100%)] at-most-600:hidden">
                <span className="h-px w-[38px] bg-(--orange)" /> SCROLL TO DISCOVER
              </div>
            </section>

            <section className={`${studioWidth} ${sectionSpacing} ${sectionRule} ${anchorOffset} mb-[clamp(48px,7vw,100px)] [border-bottom:none] grid min-h-0 grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-center gap-[clamp(35px,6vw,100px)] at-most-900:grid-cols-[1fr] at-most-900:gap-[44px]`} id="services">
              <div>
                <p className={eyebrow}>TWO WAYS TO WORK WITH US</p>
                <h2 className={`${sectionTitle} mt-[25px]`}>
                  Built around your
                  <br />
                  <em>production.</em>
                </h2>
              </div>
              <div className={sectionRule}>
                <article className={serviceItem}>
                  <span className={serviceNumber}>01</span>
                  <div>
                    <h3 className={serviceName}>Lip sync to your human dub</h3>
                    <p className={serviceCopy}>
                      You record with your own voice talent, and we match the lips to their
                      performance.
                    </p>
                  </div>
                </article>
                <article className={serviceItem}>
                  <span className={serviceNumber}>02</span>
                  <div>
                    <h3 className={serviceName}>Full AI lip sync dub</h3>
                    <p className={serviceCopy}>
                      We clone the original actors’ voices in the target language and match their
                      lips to it.
                    </p>
                  </div>
                </article>
              </div>
            </section>

            <FeatureFilm />

            <section className={`${studioWidth} ${sectionSpacing} ${sectionRule} ${anchorOffset} relative isolate grid min-h-[620px] grid-cols-2 grid-rows-[auto_auto] content-center gap-x-[clamp(36px,6vw,90px)] gap-y-[26px] bg-[#030303] [border-bottom:none] at-most-900:min-h-[540px] at-most-900:grid-cols-[minmax(0,.7fr)_minmax(0,1fr)] at-most-600:min-h-0 at-most-600:grid-cols-[1fr] at-most-600:gap-[20px]`} id="about">
              <img className="pointer-events-none absolute top-1/2 left-[-8%] z-0 h-full w-[62%] max-w-none border-none object-contain object-center pt-22 opacity-[.26] mix-blend-screen [filter:contrast(1.25)_brightness(.9)] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent_8%,#000_45%),linear-gradient(to_bottom,transparent,#000_16%_84%,transparent)] [transform:translateY(-50%)] at-most-900:left-[-22%] at-most-900:w-[75%] at-most-900:opacity-[.2] at-most-600:left-[-20%] at-most-600:h-full at-most-600:w-[120%] at-most-600:opacity-[.1]" src={lineFaceWatermark} alt="" aria-hidden="true" />
              <div className="absolute top-[36px] left-0 z-1 m-0 font-dm text-[10px] [line-height:normal] font-normal text-[#4f4e4b] at-most-900:hidden">01</div>
              <div className="relative z-1 col-start-2 row-start-1 m-0 [align-self:end] at-most-600:col-start-1">
                <p className={eyebrow}>BEYOND TRANSLATION</p>
                <div className="mt-[24px] flex w-[170px] items-center">
                  <span className={pulseRule} />
                  <i className="mx-[8px] size-[5px] rounded-[50%] bg-(--orange) [box-shadow:0_0_12px_var(--orange)]" />
                  <span className={pulseRule} />
                </div>
              </div>
              <div className="relative z-1 col-start-2 row-start-2 min-w-0 [align-self:start] at-most-600:col-start-1">
                <h2 className={`${sectionTitle} wrap-anywhere`}>
                  Stories shouldn’t
                  <br />
                  get lost in <em>translation.</em>
                </h2>
                <p className="mt-[24px] max-w-[560px] text-[18px] leading-[1.9] text-[#b0aeaa]">
                  Our AI lip dub re-syncs on-screen mouth movement to the new language, so the
                  performance looks native—not translated.
                </p>
              </div>
            </section>

            <section className={`${sectionSpacing} ${anchorOffset} relative isolate overflow-clip bg-black [border-block:none]`} id="examples">
              <div className={`${studioWidth} ${sectionRule} pt-(--section-space)`}>
                <div className="relative mb-[80px] grid grid-cols-[minmax(0,1fr)_minmax(0,340px)] items-end gap-x-[48px] at-most-900:grid-cols-[1fr] at-most-900:gap-0 at-most-600:mb-[50px]">
                  <p className={`${eyebrow} col-span-full`}>SEE IT IN ACTION</p>
                  <h2 className={`${sectionTitle} mt-[24px]`}>
                    Same emotion.
                    <br />
                    <em>A new language.</em>
                  </h2>
                  <p className="right-0 bottom-[5px] m-0 text-(length:--body-size) leading-[1.8] text-[#b0aeaa] at-most-900:mt-[22px] at-most-900:max-w-[520px]">
                    We dubbed these scenes in multiple languages for demonstration only. All rights to the original scenes belong to their respective owners.
                  </p>
                </div>
                <div className="grid grid-cols-12 gap-[26px] at-most-900:grid-cols-2 at-most-900:gap-x-[18px] at-most-900:gap-y-[24px] at-most-600:grid-cols-1 at-most-600:gap-[34px]">
                  {showcaseVideos.slice(0, 4).map((video, index) => (
                    <VideoTile key={`${video.title}-${video.language}`} index={index} {...video} />
                  ))}
                  <div className="col-span-full grid grid-cols-1 gap-[24px] min-[1025px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] min-[1025px]:gap-[26px]">
                    <VideoTile index={4} {...showcaseVideos[4]} />
                    <div className="grid gap-[24px]">
                      {showcaseVideos.slice(5).map((video, index) => (
                        <VideoTile key={video.title} index={index + 5} {...video} />
                      ))}
                    </div>
                  </div>
                </div>
                <h2 className="mt-[clamp(58px,7vw,100px)] font-studio text-[clamp(32px,5.4vw,72px)] leading-[1.05] font-light tracking-[-.05em] wrap-anywhere text-white">
                  Experience Natural Human Voice Acting with
                  <br />
                  <em className="block font-display text-[1em] leading-[1.04] font-medium tracking-[-.055em] text-[#ff5c24] italic">Flawless lip-sync.</em>
                </h2>
                <section className="mt-[clamp(24px,3vw,42px)] mb-[clamp(40px,6vw,88px)] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.45fr)] items-center gap-[clamp(8px,1vw,18px)] at-most-900:grid-cols-1 at-most-900:justify-items-center" aria-label="Dubbing workflow comparison">
                  <DubbingStage stage={dubbingStages[0]} />
                  <span className="text-center text-[50px] text-[#a7a09a]" aria-hidden="true">+</span>
                  <DubbingStage stage={dubbingStages[1]} />
                  <span className="text-center text-[50px] text-[#ff9168]" aria-hidden="true">=</span>
                  <DubbingStage stage={dubbingStages[2]} />
                </section>
                <div className={`${sectionRule} mt-[70px] flex items-center justify-between pt-[24px] at-most-600:mt-[55px] at-most-600:flex-col at-most-600:items-start at-most-600:gap-[24px]`}>
                  <span className="font-dm text-[10px] [line-height:normal] font-normal tracking-[.18em] text-[#777671]">MORE WORK ADDED REGULARLY</span>
                  <a className="flex items-center gap-[14px] text-[15px] font-semibold [&_svg]:w-[20px] [&_svg]:text-(--orange)" href={DUBBING + "/contact"}>
                    Start your project <ArrowIcon />
                  </a>
                </div>
              </div>
            </section>

            <section className={`${paperSection} ${anchorOffset} relative isolate overflow-hidden text-center`} id="contact" aria-labelledby="localization-contact-title">
              <img className="pointer-events-none absolute inset-0 -z-1 size-full object-cover object-[center_42%] opacity-[.085] mix-blend-multiply [filter:invert(1)] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" src={localizationLineArt} alt="" aria-hidden="true" />
              <div className={`${studioWidth} relative z-1`}>
                <p className={paperEyebrow}>YOUR STORY, EVERYWHERE</p>
                <h2 className="mx-auto my-[28px] max-w-[1020px] text-[clamp(2.125rem,calc(.875rem+5vw),5.625rem)] leading-[1.12] font-light tracking-[-.055em]" id="localization-contact-title">
                  Ready to localize your content <em>worldwide?</em>
                </h2>
                <p className="mx-auto mb-[36px] max-w-[640px] leading-[1.9] text-(--paper-muted)">
                  Break global distribution barriers with seamless AI dubbing and natural lip-sync
                  that sounds completely authentic to native audiences everywhere.
                </p>
                <DialogButton className={`${primaryButton} ${primaryButtonSize}`}>
                  Book a consultation <ArrowIcon />
                </DialogButton>
              </div>
            </section>
          </>
        )}
      </main>
      {page === DUBBING && <div className={`${studioWidth} border-t border-[rgba(255,255,255,.12)]`} aria-hidden="true" />}
      {(page === HOME || page === ABOUT || (page === PRODUCTION && hash === PRODUCTION)) && <ConsultationCta />}
      {page === HOME && <ClientMarquee />}
      <SiteFooter page={page} />
    </>
  );
}
