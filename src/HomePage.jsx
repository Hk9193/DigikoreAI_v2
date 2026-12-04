import { Direction } from "./SiteChrome";
import { useAutoplayVideo } from "./playback";
import { HOME, DUBBING, PRODUCTION } from "./siteLinks";
import threshold from "./assets/production/threshold.webp";
import face from "./assets/ai-face-hero.png";
import desertHero from "./assets/studio/desert-hero.mp4";
import { anchorOffset, eyebrow, heroIntro, heroTitle, outlinedTitle, pageHero, paperSection, primaryButton, primaryButtonSize, sectionRule, studioLabel, studioWidth } from "./siteClasses";

const poster = "h-[clamp(210px,24vw,380px)] overflow-hidden bg-[#1e2529] at-most-700:aspect-[1.8] at-most-700:h-auto";
const serviceCopy = "mt-[12px] max-w-[53ch] text-(length:--body-size) leading-[1.65] text-[#514d45]";

export default function HomePage() {
  const { videoRef, hasFrame } = useAutoplayVideo({ resumeOnRestore: true });

  return <div className="bg-[#080a10] text-[#f8f4ec]">
    <section className={`${pageHero} relative isolate overflow-clip bg-[#080b13] before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(circle_at_80%_20%,rgba(102,126,255,.16),transparent_30%),linear-gradient(90deg,#080b13_2%,#080b13f0_22%,#080b1370_49%,transparent_72%),linear-gradient(0deg,#080a10_1%,transparent_38%)] at-most-700:before:bg-[radial-gradient(circle_at_78%_15%,rgba(102,126,255,.18),transparent_38%),linear-gradient(0deg,#080b13_36%,#080b13f0_44%,#080b13a3_56%,transparent_75%)]`} aria-labelledby="home-title">
      <video
        ref={videoRef}
        className={`absolute inset-y-0 right-0 -z-2 h-full w-[78%] object-cover object-[55%_40%] [filter:saturate(.82)_contrast(1.04)] transition-opacity duration-[450ms] ease-out at-most-700:h-[62%] at-most-700:w-full at-most-700:object-[center_28%] motion-reduce:transition-none ${hasFrame ? "opacity-100" : "opacity-0"}`}
        src={desertHero}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className={`${studioWidth} flex-col justify-between gap-[44px]`}>
        <div className="max-w-[560px]">
          <p className={eyebrow}><span className="text-(--orange)">DIGIKORE AI</span> / FILM STUDIO</p>
          <h1 id="home-title" className={`${heroTitle} my-[24px]`}>Stories in <span className={`${outlinedTitle} block`}>motion.</span></h1>
          <p className={heroIntro}>We build cinematic worlds with <em>VFX and AI-powered animation</em>, then carry each performance across languages with <em>lip-sync</em> dubbing and localization.</p>
          <a className={`${primaryButton} ${primaryButtonSize} mt-[32px]`} href={HOME + "/services"}>Explore our services <Direction /></a>
        </div>
      </div>
    </section>
    <section id="services" className={`${paperSection} ${sectionRule} ${anchorOffset} [border-bottom:none]`}>
      <div className={studioWidth}>
        <div className="mb-[36px]"><p className={`${studioLabel} text-[#a23b19]`}>Our services</p>
          <h2 className="mt-[12px] text-(length:--section-title-size) leading-[1.11] font-light tracking-[-.06em] at-most-700:max-w-[12ch]">Where does your <em>story begin?</em></h2></div>
        <div className="grid grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] gap-[clamp(24px,3.5vw,64px)] at-most-700:grid-cols-[1fr] at-most-700:gap-[40px]">
          <article className="min-w-0"><a className="block [&:hover_h3]:underline [&:hover_h3]:underline-offset-[5px]" href={DUBBING}><div className={poster}><img className="block size-full object-cover object-[50%_40%]" src={face} alt="Digital facial contours used to illustrate lip sync." loading="lazy" /></div>
            <div className="flex items-center justify-between gap-[12px] pt-[18px] [&_svg]:size-[25px] [&_svg]:flex-none"><h3 className="m-0 text-[clamp(23px,2.3vw,39px)] leading-[1.16] font-[550] tracking-[-.05em]">Lip Sync Dubbing &amp; Localization</h3><Direction diagonal /></div>
            <p className={serviceCopy}>Bring us the finished scene. We align dialogue and lip movement so a new audience can follow every pause and expression.</p></a></article>
          <article className="min-w-0"><a className="block [&:hover_h3]:underline [&:hover_h3]:underline-offset-[5px]" href={PRODUCTION}><div className={poster}><img className="block size-full object-cover object-[right_65%]" src={threshold} alt="A lone traveler stands beneath a monumental circular portal in an orange desert." loading="lazy" /></div>
            <div className="flex items-center justify-between gap-[12px] pt-[18px] [&_svg]:size-[25px] [&_svg]:flex-none"><h3 className="m-0 text-[clamp(23px,2.3vw,39px)] leading-[1.16] font-[550] tracking-[-.05em]">AI Content Production</h3><Direction diagonal /></div>
            <p className={serviceCopy}>Bring us a script, a character or the seed of a campaign. We shape it into a film, an animated world or a vertical series.</p></a></article>
        </div>
      </div>
    </section>
  </div>;
}
