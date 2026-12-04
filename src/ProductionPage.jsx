import { useEffect, useRef, useState } from "react";
import { Direction } from "./SiteChrome";
import { OFFICIAL_PRODUCTION, PRODUCTION } from "./siteLinks";
import adventure from "./assets/production/adventure.webp";
import threshold from "./assets/production/threshold.webp";
import board from "./assets/production/threshold-storyboard.webp";
import { anchorOffset, eyebrow, heroIntro, heroTitle, outlinedTitle, pageHero, paperEyebrow, paperHeading, paperSection, primaryButton, primaryButtonSize, sectionRule, sectionSpacing, studioLabel, studioWidth } from "./siteClasses";

const filmHeading = "mt-[13px] text-(length:--section-title-size) leading-[1.08] font-[450] tracking-[-.068em] wrap-anywhere [&_em]:font-[450]";
const filmSectionHeading = "flex items-end justify-between gap-[clamp(25px,4vw,68px)] at-most-820:grid at-most-820:gap-[17px]";
const filmSectionCopy = "mb-[3px] max-w-[350px] text-(length:--body-size) leading-[1.65] text-[#bcb9b0] at-most-820:max-w-[52ch]";
const filmLabel = `${studioLabel} text-(--orange)`;
const filmDot = "inline-block size-[7px] flex-none rounded-[50%] bg-(--orange)";
const studyImage = "absolute inset-0 size-full object-cover object-[50%_64%]";
const studyTag = "absolute top-[16px] z-1 bg-[#151310e8] px-[9px] py-[6px] font-caption text-[10px] leading-[1.4] font-medium tracking-[.08em] text-white uppercase at-most-600:top-[8px] at-most-600:px-[7px] at-most-600:py-[4px] at-most-600:text-[9px]";
const formatAction = "w-fit cursor-pointer items-center border-b border-(color:--orange) pb-[5px] text-[14px] font-[650] [&_svg]:w-[14px]";
const dialogControl = "grid min-h-[44px] min-w-[44px] place-items-center border-none [background:transparent] text-white [&_svg]:size-[20px] [&_svg]:fill-current [&_svg]:stroke-current [&_svg]:[stroke-width:1.5]";
const productionMedia = new URL("assets/", OFFICIAL_PRODUCTION).href;
const formats = [
  {
    id: "founder",
    title: "Founder films",
    category: "Biographical film",
    videos: [
      { title: "Orbital Glory", id: "9zsCr82LVVg", previewSrc: "Orbit%20Movie%20Shoots/Orbit%20Flim_English.mp4", previewPoster: "images/yt_orbital_glory_16x9.jpg" },
      { title: "BookMyTrip", id: "EH49IjLwOJs", previewSrc: "Orbit%20Movie%20Shoots/Book_My_Trip.mp4", previewPoster: "images/yt_book_my_trip.jpg" },
    ],
    copy: "A turning point, a first prototype, the decision that changed a company. We build founder stories around the moments that shaped a life.",
  },
  {
    id: "microdramas",
    previewId: "04AvNLyQMP8",
    title: "Microdramas",
    category: "Vertical series",
    videos: [
      { title: "Project A Episode 1", id: "0jfTe0--g_w", previewSrc: "images/microdrama_projecta_ep01.mp4", previewPoster: "images/microdrama_projecta_ep01.jpg" },
      { title: "Project A Episode 2", id: "nvAV3QX90Os", previewSrc: "images/microdrama_projecta_ep02.mp4", previewPoster: "images/microdrama_projecta_ep02.jpg" },
      { title: "Project A Episode 3", id: "04AvNLyQMP8", previewSrc: "images/microdrama_projecta_ep03.mp4", previewPoster: "images/microdrama_projecta_ep03.jpg" },
      { title: "Horror Microdrama Ep01", id: "24oSFoStEQU", previewSrc: "images/microdrama_horror.mp4", previewPoster: "images/microdrama_horror.jpg" },
    ],
    copy: "Character-led episodes built for a vertical screen. Each cut carries the tension forward, from the opening beat to the cliffhanger.",
  },
  {
    id: "adventure",
    title: "CG adventures",
    category: "Animated feature",
    videos: [
      { title: "CG Adventures", id: "30TNzJ6TKh0", previewSrc: "images/yt_kingdom_games.mp4", previewPoster: "images/yt_kingdom_games.jpg" },
    ],
    copy: "We design the characters, environments and action together so even the widest shot belongs to the story.",
  },
  {
    id: "advertising",
    title: "AI advertising",
    category: "Brand & commercial",
    videos: [
      { title: "Shoe Advertisement", id: "A9MP96mh6ew", previewSrc: "images/Shoe_Advertise_v1.mp4", previewPoster: "images/commercial_shoe_frame.jpg" },
      { title: "Perfume Advertisement", id: "j5WGkg7lyaU", previewSrc: "images/Perfume_Advertise_v1.mp4", previewPoster: "images/commercial_perfume_frame.jpg" },
      { title: "Car", id: "1W7MZ3NZYv4", previewSrc: "images/Car_Advertise_v1.mp4", previewPoster: "images/commercial_car_frame.jpg" },
      { title: "Luxury Lipstick Commercial", id: "1WOoYc6RVwE", previewSrc: "images/Luxury%20Lipstick%20Commercial_v1.mp4", previewPoster: "images/commercial_lipstick_frame.jpg" },
      { title: "Wrap Food", id: "bTgLbrLVquk", previewSrc: "images/ad_wrap.mp4", previewPoster: "images/ad_wrap.jpg" },
      { title: "DigiBank", id: "1Rs0v8Ub4FQ", previewSrc: "images/ad_digisbank.mp4", previewPoster: "images/ad_digisbank.jpg" },
      { title: "Crunchova", id: "tfxc8rjP-1k", previewSrc: "images/ad_crunchova.mp4", previewPoster: "images/ad_crunchova.jpg" },
    ],
    copy: "From a carefully lit product close-up to a full brand film, we develop a visual treatment around the idea at the heart of the campaign.",
  },
];
function SceneStudy() {
  // The comparison slider passes its live percentage to the Tailwind clip and divider utilities.
  const [split, setSplit] = useState(46);
  const frame = useRef(null);
  const animation = useRef(0);
  const interacted = useRef(false);

  function stopAnimation() {
    interacted.current = true;
    cancelAnimationFrame(animation.current);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (interacted.current) return;

        const start = performance.now();
        function reveal(now) {
          const progress = Math.min((now - start) / 1600, 1);
          const eased = (1 - Math.cos(Math.PI * progress)) / 2;
          setSplit(Math.round(46 - 30 * Math.sin(Math.PI * eased)));
          if (progress < 1) animation.current = requestAnimationFrame(reveal);
        }
        animation.current = requestAnimationFrame(reveal);
      },
      { threshold: 0.35 },
    );
    observer.observe(frame.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation.current);
    };
  }, []);
  return (
    <section
      className={`${sectionSpacing} ${sectionRule} ${anchorOffset} [border-bottom:none] bg-(--ink) text-[#f5f3ed]`}
      id="scene-study"
      aria-labelledby="study-title"
    >
      <div className={studioWidth}>
        <div className={filmSectionHeading}>
          <div>
            <p className={filmLabel}>Scene study</p>
            <h2 id="study-title" className={filmHeading}>
              Inside the <em>frame.</em>
            </h2>
          </div>
          <p className={filmSectionCopy}>
            Before the final image, there’s a decision about scale, light and where the eye should
            land.
          </p>
        </div>
        <figure className="mt-[36px] at-most-600:mt-[22px]">
          <div
            ref={frame}
            className="relative isolate aspect-[2.3/1] overflow-hidden bg-[#030303] has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-(--orange) at-most-600:aspect-[1.45]"
            style={{ "--split": split + "%" }}
          >
            <img
              className={studyImage}
              src={threshold}
              alt="Final frame of a traveller approaching a monumental ring in the desert."
              width="1672"
              height="941"
              loading="lazy"
            />
            <img
              className={`${studyImage} [clip-path:inset(0_calc(100%-var(--split))_0_0)]`}
              src={board}
              alt="Pencil storyboard of the same shot."
              width="1672"
              height="941"
              loading="lazy"
            />
            <span aria-hidden="true" className={`${studyTag} left-[16px] at-most-600:left-[8px]`}>
              Storyboard
            </span>
            <span aria-hidden="true" className={`${studyTag} right-[16px] at-most-600:right-[8px]`}>
              Final frame
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-(--split) z-2 w-[2px] bg-white [transform:translateX(-50%)]">
              <span className="absolute top-1/2 left-1/2 grid size-[46px] place-content-center rounded-[50%] border border-(color:--orange) bg-(--orange) whitespace-pre text-white [font:500_24px/1_sans-serif] [transform:translate(-50%,-50%)]">‹ ›</span>
            </span>
            <input
              className="absolute inset-0 z-3 m-0 block size-full cursor-ew-resize touch-pan-y opacity-0"
              type="range"
              min="0"
              max="100"
              value={split}
              aria-label="Compare storyboard and final frame"
              aria-valuetext={split + "% storyboard"}
              aria-describedby="study-tip"
              onPointerDown={stopAnimation}
              onFocus={stopAnimation}
              onChange={(event) => {
                stopAnimation();
                setSplit(Number(event.target.value));
              }}
            />
          </div>
          <figcaption className="flex justify-between gap-[16px] py-[14px] font-caption text-[11px] leading-[1.5] font-normal text-[#bcb9b0] at-most-600:flex-col at-most-600:gap-[5px]">
            <span className="flex items-center gap-[9px]">
              <i className={filmDot} /> The Threshold <b className="font-normal text-[#a9a499]">/</b> Concept scene
            </span>
            <span id="study-tip">Drag to compare · Use ← → with keyboard</span>
          </figcaption>
        </figure>
        <div className={`${sectionRule} mt-[28px] grid grid-cols-[minmax(0,.36fr)_minmax(0,1fr)] items-baseline gap-[30px] pt-[26px] at-most-600:mt-[12px] at-most-600:grid-cols-[1fr] at-most-600:gap-[12px]`}>
          <span className={`${studioLabel} text-[#bcb9b0]`}>Script Expert</span>
          <blockquote className="m-0 max-w-[860px] tracking-[-.035em] [font:italic_500_clamp(26px,2.65vw,42px)/1.32_'Playfair_Display',Georgia,serif]">
            “Alone traveller crosses the salt flats. At the edge of the light, a gate breaks the
            horizon.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
let youtubeApi;
function loadYoutubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeApi) {
    youtubeApi = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      script.onerror = () => {
        youtubeApi = undefined;
        script.remove();
        reject(new Error("YouTube sound controls are unavailable"));
      };
      document.head.appendChild(script);
    });
  }
  return youtubeApi;
}

const embedBase = "https://www.youtube-nocookie.com/embed/";

function VideoPreview({ video, cover = false }) {
  return (
    <video
      className={`pointer-events-none absolute inset-0 size-full ${cover ? "object-cover" : "object-contain"}`}
      src={productionMedia + video.previewSrc}
      poster={productionMedia + video.previewPoster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onCanPlay={({ currentTarget: preview }) => {
        if (preview.paused) void preview.play().catch(() => {});
      }}
      disablePictureInPicture
      aria-hidden="true"
    />
  );
}

function FilmDialog({ video, onClose }) {
  const dialog = useRef(null);
  const host = useRef(null);
  const player = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    const container = host.current;
    const overflow = document.body.style.overflow;
    if (!element.open) element.showModal();
    document.body.style.overflow = "hidden";
    const frame = document.createElement("iframe");
    frame.title = video.title;
    frame.allow = "autoplay; encrypted-media; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.src = embedBase + video.id + "?autoplay=1&mute=0&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&playsinline=1&enablejsapi=1&origin="
      + encodeURIComponent(window.location.origin);
    container.appendChild(frame);
    const close = () => element.close();
    window.addEventListener("hashchange", close);
    let active = true;
    loadYoutubeApi().then(YT => {
      if (!active) return;
      player.current = new YT.Player(frame, { events: {
        onReady: ({ target }) => {
          if (!active) return;
          setMuted(target.isMuted());
          setReady(true);
        },
        onStateChange: ({ data }) => {
          if (!active) return;
          setPlaying(data === YT.PlayerState.PLAYING);
        },
      } });
    }).catch(() => {});
    return () => {
      active = false;
      window.removeEventListener("hashchange", close);
      document.body.style.overflow = overflow;
      player.current?.destroy();
      player.current = null;
      container.replaceChildren();
    };
  }, [video]);

  function togglePlayback() {
    if (!player.current) return;
    if (playing) player.current.pauseVideo();
    else player.current.playVideo();
  }

  function toggleSound() {
    if (!player.current) return;
    const next = !player.current.isMuted();
    if (next) player.current.mute();
    else player.current.unMute();
    setMuted(next);
  }

  return (
    <dialog className="fixed inset-0 m-auto max-h-[calc(100dvh-16px)] w-[min(96vw,1050px,145dvh)] rounded-none border-none bg-[#101010] p-0 text-white backdrop:bg-[#000c]" ref={dialog} aria-labelledby="film-dialog-title"
      onClose={onClose} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <header className="flex items-center gap-[12px] px-[14px] py-[8px] at-most-440:flex-wrap at-most-440:justify-end at-most-440:gap-[4px]">
        <h2 id="film-dialog-title" className="mr-auto min-w-0 wrap-anywhere at-most-440:basis-full">{video.title}</h2>
        <button type="button" className={dialogControl} disabled={!ready} onClick={togglePlayback}
          aria-label={playing ? "Pause video" : "Play video"}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button type="button" className={dialogControl} disabled={!ready} onClick={toggleSound}
          aria-label={muted ? "Unmute video" : "Mute video"}>
          {muted ? <MutedIcon /> : <SoundIcon />}
        </button>
        <button className="min-h-[44px] min-w-[44px] text-[26px]" type="button" autoFocus aria-label="Close video" onClick={() => dialog.current.close()}>×</button>
      </header>
      <div className="aspect-video rounded-none border-none bg-black [&_iframe]:block [&_iframe]:size-full [&_iframe]:border-none" ref={host} />
    </dialog>
  );
}

function VideoGallery({ format, onOpen }) {
  return (
    <section className={`${studioWidth} ${sectionSpacing} bg-(--ink) text-(--ivory)`}>
      <a className={`${formatAction} mb-[24px] inline-flex gap-[8px]`} href={PRODUCTION + "/" + format.id}>
        <span aria-hidden="true">←</span> Back to production slate
      </a>
      <h1 className={filmHeading}>{format.title}</h1>
      <div className="mt-[36px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,350px),1fr))] gap-[clamp(28px,4vw,64px)]">
        {format.videos.map(video => (
          <article className="min-w-0 rounded-none border-none" key={video.id}>
            <div className={`relative w-full cursor-pointer overflow-clip bg-black ${format.id === "microdramas" ? "aspect-[9/16]" : "aspect-video"}`} onClick={() => onOpen(video)}>
              <VideoPreview video={video} />
            </div>
            <h2 className="mt-[12px] text-[clamp(18px,2vw,28px)]"><button className="inline-flex max-w-full items-center gap-[12px] text-left" type="button" aria-haspopup="dialog" onClick={() => onOpen(video)}>{video.title} <Direction diagonal /></button></h2>
          </article>
        ))}
      </div>
    </section>
  );
}

function PlayIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 7 8 5-8 5V7Z" /></svg>;
}

function PauseIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h3v12H7zm7 0h3v12h-3z" /></svg>;
}

function SoundIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm4.5 5a3 3 0 0 1 0 4m2.5-7a7 7 0 0 1 0 10" /></svg>;
}

function MutedIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm5 6 4 4m0-4-4 4" /></svg>;
}

function ProductionProcess() {
  return (
    <section className={paperSection} aria-labelledby="production-process-title">
      <div className={`${studioWidth} grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center gap-[clamp(28px,6vw,92px)] at-most-760:grid-cols-[1fr]`}>
        <div>
          <p className={paperEyebrow}>AI PRODUCTION WORKFLOW</p>
          <h2 id="production-process-title" className={paperHeading}>How a film <em>takes shape.</em></h2>
          <ol className="mt-[30px] list-[decimal-leading-zero] ps-[34px] [&_li]:border-t [&_li]:border-(color:--paper-rule) [&_li]:pt-[11px] [&_li]:pb-[12px] [&_li]:pl-[4px] [&_li::marker]:text-(--paper-accent) [&_li::marker]:[font:500_12px_'DM_Mono',monospace] [&_h3]:text-[20px] [&_h3]:font-[650] [&_h3]:tracking-[-.03em] [&_p]:mt-[2px] [&_p]:leading-[1.6] [&_p]:text-(--paper-muted)">
            <li>
              <h3>Plan the story</h3>
              <p>Work out the story, visual direction, and key shots before production begins.</p>
            </li>
            <li>
              <h3>Build the world</h3>
              <p>Use AI tools, animation, and visual effects to develop characters, environments, and performances.</p>
            </li>
            <li>
              <h3>Finish the film</h3>
              <p>Shape the edit and refine the shots until they work together as a sequence.</p>
            </li>
          </ol>
        </div>
        <figure>
          <img className="aspect-[3/2] h-auto w-full object-cover" src={adventure} alt="A cloaked figure crossing a stone bridge above a waterfall" width="768" height="512" loading="lazy" />
          <figcaption className="pt-[12px] font-caption text-[11px] leading-[1.5] font-normal tracking-[.1em] text-(--paper-muted) uppercase">CG adventure concept artwork</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function ProductionPage({ category }) {
  const format = formats.find(item => item.id === category);
  const [selected, setSelected] = useState(null);
  return <>
    {selected && <FilmDialog video={selected} onClose={() => setSelected(null)} />}
    {format ? <VideoGallery format={format} onOpen={setSelected} /> : (
    <div className="bg-[var(--ink)] text-[#f5f3ed]">
      <section className={`${pageHero} relative isolate items-center bg-[#0b0d14] after:pointer-events-none after:absolute after:inset-0 after:-z-1 after:size-full after:bg-[linear-gradient(180deg,#080a10e6_0%,#0e122424_23%,transparent_55%,#07080ddb_100%),linear-gradient(90deg,#080a10eb_0%,#10162a99_32%,transparent_64%)] at-most-600:items-end at-most-600:after:bg-[linear-gradient(180deg,#080a1083,transparent_18%,#10162a11_33%,#0b0e1abd_49%,#0b0d14_66%)]`} aria-labelledby="production-title">
        <img
          className="pointer-events-none absolute inset-0 -z-2 size-full object-cover object-[62%_52%] at-most-820:object-[66%_center] at-most-600:h-[67%] at-most-600:object-[78%_50%]"
          src={threshold}
          alt=""
          width="1672"
          height="941"
          fetchPriority="high"
        />
        <div className={studioWidth}>
          <p className={eyebrow}>
            <span className="text-(--orange)">DIGIKORE AI</span> / FILM STUDIO
          </p>
          <h1 className={`${heroTitle} my-[24px]`} id="production-title">
            AI content
            <span className={`${outlinedTitle} block`}>production.</span>
          </h1>
          <p className={heroIntro}>
            We bring scripts to screen with <em>AI, animation and visual effects.</em> Feature films,
            vertical series and brand stories, shaped shot by shot.
          </p>
          <a className={`${primaryButton} ${primaryButtonSize} mt-[32px] [&_svg]:[transform:rotate(45deg)]`} href={PRODUCTION + "/work"}>
            Explore the work <Direction />
          </a>
        </div>
        <div className={`${studioWidth} ${sectionRule} absolute bottom-0 left-1/2 flex items-center justify-between gap-[18px] py-[21px] font-caption text-[10px] leading-[1.7] font-normal tracking-[.09em] text-[#e3d8c8] uppercase [transform:translateX(-50%)] at-most-600:flex-wrap at-most-600:gap-x-[14px] at-most-600:gap-y-[6px] at-most-600:py-[14px] at-most-600:tracking-[.045em]`}>
          <span className="inline-flex items-center gap-[10px] at-most-600:gap-[5px]">
            <i className={filmDot} /> Concept still <b className="font-normal text-[#c6a68d]">/</b> <strong className="font-medium text-[#fff7eb]">The Threshold</strong>
          </span>
          <a className="inline-flex items-center gap-[10px] at-most-600:gap-[5px]" href={PRODUCTION + "/scene-study"}>
            Inside the frame <span className="text-[15px]" aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <SceneStudy />
      <section className={`${studioWidth} ${sectionSpacing} ${sectionRule} ${anchorOffset} [border-bottom:none]`} aria-labelledby="slate-title" id="work">
        <div className={`${filmSectionHeading} pb-[36px]`}>
          <div>
            <p className={filmLabel}>Production formats</p>
            <h2 id="slate-title" className={filmHeading}>
              The production <em>slate.</em>
            </h2>
          </div>
          <p className={filmSectionCopy}>
            Explore the four formats we produce, from a founder’s first breakthrough to an imagined
            world.
          </p>
        </div>
        <div className="grid grid-cols-12 gap-x-[clamp(20px,3vw,48px)] gap-y-[clamp(45px,5vw,78px)] at-most-820:grid-cols-2 at-most-600:grid-cols-1">
          {formats.map((format) => {
            const video = format.videos.find(item => item.id === format.previewId) ?? format.videos[0];
            return (
            <article id={format.id} key={format.id} className={`${anchorOffset} ${sectionRule} col-[span_5] min-w-0 rounded-none pt-[15px] [border-bottom:none] [border-inline:none] first:col-[span_7] last:col-[span_7] at-most-820:col-auto at-most-820:first:col-auto at-most-820:last:col-auto at-most-600:col-[1] at-most-600:first:col-[1] at-most-600:last:col-[1]`} onClick={e => { if (!e.target.closest("a,button")) setSelected(video); }}>
              <div className="relative m-0 h-[clamp(210px,23.5vw,370px)] overflow-hidden rounded-none border-none bg-black at-most-820:h-[clamp(180px,28vw,245px)] at-most-600:aspect-[1.62] at-most-600:h-auto">
                <VideoPreview video={video} cover={format.id !== "microdramas"} />
              </div>
              <p className="mt-[23px] font-caption text-[10px] leading-[1.5] font-medium tracking-[.12em] text-(--orange) uppercase at-most-600:mt-[17px]">{format.category}</p>
              <h3 className="mt-[6px] mb-[12px] text-[clamp(32px,3.5vw,56px)] leading-[1.1] font-[460] tracking-[-.055em]">
                <button className="block cursor-pointer text-left" type="button" aria-haspopup="dialog" onClick={() => setSelected(video)}>
                  {format.title}
                </button>
              </h3>
              <p className="m-0 max-w-[59ch] text-(length:--body-size) leading-[1.7] text-[#bcb9b0]">{format.copy}</p>
              <a className={`${formatAction} mt-[18px] flex gap-[14px]`} href={PRODUCTION + "/videos/" + format.id}
                aria-label={`Explore other videos in ${format.title}`}>
                Explore other videos <Direction diagonal />
              </a>
              {/* {format.id === "advertising" && (
                <a className={`${formatAction} mt-[18px] flex gap-[14px]`} href={PRODUCTION + "/contact"}>
                  Discuss a campaign <Direction diagonal />
                </a>
              )} */}
            </article>
          );})}
        </div>
      </section>
      <ProductionProcess />
    </div>)}
  </>;
}
