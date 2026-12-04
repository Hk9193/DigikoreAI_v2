import { DialogButton } from "./SiteDialogs";
import { useEffect, useRef, useState } from "react";
import tpnGoldStar from "./assets/partners/tpn-gold-star.avif";
import logo from "./assets/digikore-studios-logo.webp";
import { ABOUT, HOME, DUBBING, PRODUCTION } from "./siteLinks";
import { primaryButton, studioLabel, studioWidth } from "./siteClasses";
export function Direction({ diagonal = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] flex-none">
      <path d={diagonal ? "M5 19 19 5M7 5h12v12" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}
const services = [
  { href: DUBBING, name: "Lip Sync Dubbing & Localization" },
  { href: PRODUCTION, name: "AI Content Production" },
];
const puneDirections = "https://maps.app.goo.gl/WtK5j2jGdGB66NyNA";
const puneMapEmbed = "https://www.google.com/maps/embed?origin=mfe&pb=!1m4!3m2!1m1!4s16946874509571598408!6i16";

function Wordmark({ footer = false }) {
  return (
    <a className={footer
      ? "block w-[min(158px,100%)] max-w-full shrink-0 [&:hover]:underline [&:hover]:underline-offset-[3px]"
      : "block w-[150px] max-w-full shrink-0 at-most-1080:w-[clamp(120px,28vw,146px)]"} href={HOME} aria-label="Digikore Studios home">
      <img className="block h-auto w-full" src={logo} alt="Digikore Studios Ltd" width="987" height="379" />
    </a>
  );
}
export function SiteHeader({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  function closeMenus() {
    setMenuOpen(false);
  }
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1080px)");
    media.addEventListener("change", closeMenus);
    window.addEventListener("hashchange", closeMenus);
    return () => {
      media.removeEventListener("change", closeMenus);
      window.removeEventListener("hashchange", closeMenus);
    };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const outside = (event) => {
      if (!header.current?.contains(event.target)) closeMenus();
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      closeMenus();
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);
  return (
    <header
      className="studio-header fixed inset-x-0 top-0 z-30 border-b border-[rgba(255,255,255,.08)] bg-[linear-gradient(180deg,rgba(3,3,3,.58),rgba(3,3,3,0))] text-white [backdrop-filter:blur(14px)]"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onClick={(event) => {
        if (event.target.closest("a, .studio-book")) closeMenus();
      }}
    >
      <div className={`${studioWidth} relative flex min-h-(--header-height) items-center justify-between`}>
        <Wordmark />
        <button
          className="studio-menu-toggle hidden at-most-1080:grid at-most-1080:size-[44px] at-most-1080:flex-none at-most-1080:cursor-pointer at-most-1080:content-center at-most-1080:justify-items-center at-most-1080:gap-[6px] at-most-1080:border-none at-most-1080:[background:transparent] at-most-1080:[&[aria-expanded=true]>span:first-child]:[transform:translateY(4px)_rotate(45deg)] at-most-1080:[&[aria-expanded=true]>span:last-child]:[transform:translateY(-4px)_rotate(-45deg)]"
          type="button"
          ref={toggle}
          aria-expanded={menuOpen}
          aria-controls="studio-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(open => !open)}
        >
          <span className="at-most-1080:h-[2px] at-most-1080:w-[23px] at-most-1080:bg-white" />
          <span className="at-most-1080:h-[2px] at-most-1080:w-[23px] at-most-1080:bg-white" />
        </button>
        <nav
          id="studio-navigation"
          className={`flex items-center gap-[4px] at-most-1080:absolute at-most-1080:end-0 at-most-1080:top-full at-most-1080:max-h-[calc(100dvh-var(--header-height)-max(12px,env(safe-area-inset-bottom)))] at-most-1080:w-[min(100%,26rem)] at-most-1080:flex-col at-most-1080:items-stretch at-most-1080:gap-0 at-most-1080:overflow-y-auto at-most-1080:overscroll-contain at-most-1080:border at-most-1080:border-[rgba(255,255,255,.12)] at-most-1080:bg-[#070910] at-most-1080:px-[clamp(12px,3vw,20px)] at-most-1080:pt-[12px] at-most-1080:pb-[20px] ${menuOpen ? "at-most-1080:flex" : "at-most-1080:hidden"}`}
          aria-label="Main navigation"
        >
          {[{ href: HOME, name: "Home" }, ...services, { href: ABOUT, name: "About Us" }].map(link => (
            <a
              className="relative border border-transparent px-[11px] py-[10px] text-[14px] leading-[18px] font-bold text-[rgba(255,255,255,.68)] after:absolute after:inset-x-[11px] after:bottom-[3px] after:h-px after:origin-left after:bg-(--orange) after:[transform:scaleX(0)] after:[transition:transform_.28s_ease] [&:hover]:text-white [&:hover]:after:[transform:scaleX(1)] aria-[current=page]:text-white aria-[current=page]:after:[transform:scaleX(1)] at-most-1080:my-[3px] at-most-1080:min-h-[44px] at-most-1080:px-[14px] at-most-1080:py-[12px] at-most-1080:text-left"
              key={link.href} href={link.href} aria-current={link.href === page ? "page" : undefined}>{link.name}</a>
          ))}
          <DialogButton className="studio-book ml-[14px] inline-flex min-h-[42px] items-center justify-between gap-[23px] bg-(--orange) px-[20px] text-[11px] font-[750] text-white uppercase [&:hover]:underline at-most-1080:mt-[9px] at-most-1080:ml-0 at-most-1080:min-h-[44px] at-most-1080:gap-[12px]">
            Book a consultation <Direction />
          </DialogButton>
        </nav>
      </div>
    </header>
  );
}
export function ConsultationCta() {
  return (
    <section className="bg-black py-[clamp(88px,10vw,150px)] text-center at-most-600:py-(--section-space)" aria-label="Consultation call to action">
      <div className={`${studioWidth} relative grid justify-items-center gap-[28px]`}>
        <p className="m-0 max-w-[720px] font-studio text-[clamp(1.75rem,calc(.9375rem+3.6vw),3.75rem)] leading-[1.08] font-light tracking-[-.055em] text-balance text-white">Ready to bring your next story to global audiences?</p>
        <DialogButton className={`${primaryButton} min-h-[52px] gap-[22px] px-[24px]`}>
          BOOK A CONSULTATION <Direction />
        </DialogButton>
      </div>
    </section>
  );
}
function DubbingFooterArt() {
  const tracks = [
    "SPEAK · VOICE · DUB · LOCALIZE · SYNC",
    "VOICE · DIGIKORE · STORY · PERFORM",
    "LOCALIZE · PERFORM · DIGIKORE · SPEAK",
    "DIGIKORE · STORY · VOICE · DUB · AI",
    "AI · LOCALIZE · SYNC · PERFORM · STORY",
    "VOICE · STORY · DIGIKORE · SPEAK · SYNC",
    "DIGIKORE · DUB · LOCALIZE · VOICE · SYNC",
  ];
  return (
    <div className="relative isolate grid min-h-[clamp(290px,32vw,500px)] place-items-center overflow-hidden px-[clamp(8px,3vw,24px)] pt-[46px] pb-[72px] text-center [background:radial-gradient(ellipse_min(43vw,365px)_min(18vw,155px)_at_50%_48%,#381609,#190b06_52%,transparent),#000] after:pointer-events-none after:absolute after:top-[49%] after:left-1/2 after:h-[clamp(14px,2vw,30px)] after:w-[min(84%,760px)] after:rounded-[50%] after:border-t after:border-[#d76c31] after:[mask-image:linear-gradient(90deg,transparent,#0009_20%,#000_58%,transparent)] after:[transform:translateX(-50%)_rotate(-2deg)]">
      <div className="pointer-events-none absolute top-1/2 left-1/2 w-[min(96%,760px)] overflow-hidden font-caption text-[clamp(8px,.7vw,12px)] leading-[1.95] font-medium tracking-[.19em] whitespace-nowrap text-[rgb(255_132_69_/_50%)] [mask-image:radial-gradient(ellipse_closest-side,#000_40%,transparent_99%)] [transform:translate(-50%,-50%)_perspective(620px)_rotateY(-12deg)_rotateZ(-2deg)]" aria-hidden="true">
        {tracks.map(track => <span className="block even:[transform:translateX(-7%)]" key={track}>{track} · {track}</span>)}
      </div>
      <div className="relative z-1">
        <p className={`${studioLabel} tracking-[.28em] text-[#c6bcb6]`}>SPEAK TO THE WORLD</p>
        <h2 className="mt-[12px] font-studio text-[clamp(1.75rem,4vw,4.125rem)] leading-[1.02] font-light tracking-[-.065em] text-white">Every word.<em className="block font-display text-[1em] leading-[1.04] font-medium tracking-[-.055em] text-[#ff9168] italic">Perfectly in sync.</em></h2>
      </div>
    </div>
  );
}

export function SiteFooter({ page }) {
  const root = page;
  const dubbing = page === DUBBING;
  const footerLink = "text-[14px] leading-[1.65] not-italic [&:hover]:underline [&:hover]:underline-offset-[3px]";
  const footerHeading = `${studioLabel} mb-[9px] text-[#bcb9b0]`;
  const footerButton = "mb-[6px] inline-flex items-center gap-[28px] border-b pb-[9px] font-bold";
  return (
    <footer className={`text-[#f5f3ed] ${dubbing ? "bg-black" : "bg-(--ink)"}`} id={page !== DUBBING ? "contact" : undefined}>
      <div className={studioWidth}>
        <div className={dubbing
          ? "relative border-b border-(color:--line)"
          : "flex items-end justify-between gap-[32px] border-b border-[#ffffff26] pt-(--section-space) pb-[clamp(32px,4vw,48px)] [main+footer_&]:border-(color:--line) at-most-740:flex-col at-most-740:items-start at-most-740:gap-[20px]"}>
          {page === DUBBING ? <DubbingFooterArt /> : (
          <div>
            <p className={studioLabel}>Project enquiries</p>
            <h2 className="mt-[12px] text-[clamp(2.125rem,6.3vw,5.875rem)] leading-[1.12] font-[450] tracking-[-.065em]">
              Let’s make <em className="font-[450] text-(--orange)">{page === PRODUCTION ? "a film." : "your next story."}</em>
            </h2>
          </div>
          )}
          <div className={`grid justify-items-start gap-[8px] ${dubbing ? "[justify-content:end] pb-[20px] at-most-600:[justify-content:start]" : ""}`}>
            <DialogButton className={footerButton} kind="catalogue">Explore Details <Direction /></DialogButton>
            <DialogButton className={footerButton}>Book a consultation <Direction /></DialogButton>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)_minmax(0,.67fr)_minmax(0,2.15fr)] gap-[24px] py-[45px] [&>div]:flex [&>div]:min-w-0 [&>div]:flex-col [&>div]:items-start [&>div]:gap-[6px] [&>div]:wrap-anywhere at-most-920:grid-cols-2 at-most-920:gap-y-[32px] at-most-767:gap-x-[20px] at-most-767:gap-y-[28px]">
          <div className="at-most-767:col-span-full">
            <div className="mt-[-13px] grid w-full max-w-[276px] grid-cols-[minmax(0,1.49fr)_minmax(0,1fr)] items-center gap-[12px] at-most-767:gap-[16px]">
              <Wordmark footer />
              <img className="block h-auto w-full max-w-[106px] object-contain" src={tpnGoldStar} alt="TPN Trusted Partner Network – Gold Star" />
            </div>
            <a className={footerLink} href="mailto:info@digikore.com">info@digikore.com</a>
            <a className={footerLink} href="https://digikorevfx.com/" target="_blank" rel="noopener noreferrer">digikorevfx.com</a>
          </div>
          <div>
            <h3 className={footerHeading}>Services</h3>
            {services.map((service) => (
              <a className={footerLink} href={service.href} key={service.href}>
                {service.name}
              </a>
            ))}
          </div>
          <div>
            <h3 className={footerHeading}>Studio</h3>
            <a className={footerLink} href={ABOUT}>About Digikore</a>
            <a className={footerLink} href="https://www.linkedin.com/company/digikore-studios-limited/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            {/* <a href="https://digikoreai.com/blog/index.html">Blog</a> */}
          </div>
          <div className="at-most-767:col-span-full">
            <div className="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] items-start gap-[16px] at-most-767:grid-cols-1 at-most-767:gap-[12px]">
              <div className="flex min-w-0 flex-col items-start gap-[6px]">
                <h3 className={footerHeading}>Location</h3>
                <address className="text-[14px] leading-[1.65] not-italic">
                  Lalwani Triumph, Opposite Axis Bank,
                  <br />
                  Sakore Nagar, Viman Nagar,
                  <br />
                  Pune, India 411014
                </address>
                <a className={`${footerLink} inline-flex items-center gap-[6px] [&_svg]:size-[14px] [&_svg]:text-(--orange)`} href={puneDirections} target="_blank" rel="noopener noreferrer">
                  Get directions <Direction diagonal />
                </a>
              </div>
              <iframe
                className="block h-[160px] w-full max-w-[320px] rounded-[4px] border border-[#ffffff26] bg-[#111] at-most-767:h-[180px] at-most-767:max-w-none at-most-767:rounded-none"
                src={puneMapEmbed}
                title="Map of Digikore Studios’ Pune office"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-[24px] border-t border-[#ffffff26] pt-[24px] pb-[30px] text-[12px] leading-[1.6] [main+footer_&]:border-(color:--line) at-most-740:gap-x-[20px] at-most-740:gap-y-[12px]">
          <span>© 2026 Digikore Studios Ltd. All rights reserved.</span>
          <a className="[&:hover]:underline [&:hover]:underline-offset-[3px]" href={root}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
