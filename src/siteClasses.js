export const studioWidth = "mx-auto w-[min(calc(100%-2*var(--gutter)),var(--container))]";
export const sectionSpacing = "py-(--section-space)";
export const sectionRule = "border-t border-(color:--line)";
export const anchorOffset = "scroll-mt-(--header-height)";

const eyebrowType = "m-0 font-caption text-[12px] leading-[1.5] font-medium tracking-[.22em]";
export const eyebrow = `${eyebrowType} text-[#a3a19d]`;
export const paperEyebrow = `${eyebrowType} text-(--paper-accent)`;
export const studioLabel = "m-0 font-caption text-[11px] leading-[1.5] font-medium tracking-[.12em] uppercase";

export const pageHero = "block h-auto max-h-none min-h-[clamp(690px,88svh,920px)] pt-[clamp(86px,11svh,140px)] pb-[clamp(88px,9vw,124px)] at-most-700:min-h-[clamp(540px,78svh,680px)] at-most-700:pt-[clamp(88px,16svh,138px)] at-most-700:pb-[96px]";
export const heroTitle = "max-w-[900px] text-(length:--hero-title-size) leading-[1.02] font-light tracking-[-.06em] text-(--ivory) wrap-anywhere at-most-600:leading-[1.08]";
export const outlinedTitle = "mt-[.035em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.76)]";
export const heroIntro = "m-0 min-h-[3lh] w-[min(100%,500px)] font-light text-[clamp(.9375rem,.86rem+.3vw,1.125rem)] leading-[1.8] text-[#b0aeaa] [&_em]:text-white at-most-900:min-h-0 at-most-600:leading-[1.75]";
export const sectionTitle = "text-(length:--section-title-size) leading-[1.12] font-light tracking-[-.055em] [&_em]:text-(--orange)";

export const primaryButton = "inline-flex items-center justify-center bg-(--orange) text-[11px] font-semibold tracking-[.05em] text-white uppercase [transition:background_.3s,transform_.3s] [&:hover]:[transform:translateY(-2px)] [&_svg]:w-[18px] at-most-600:max-w-full at-most-600:gap-[10px] at-most-600:text-center";
export const primaryButtonSize = "min-h-[56px] gap-[22px] px-[25px] at-most-600:px-[18px]";

export const paperSection = "grid items-center bg-(--paper) py-(--section-space) text-(--paper-ink) [&_h2]:text-balance [&_h2_em]:text-(--paper-accent) min-[1100px]:min-h-[clamp(670px,48vw+142px,892px)]";
export const paperHeading = "mt-[16px] text-[min(var(--section-title-size),4.5rem)] leading-[1.08] font-light tracking-[-.055em] wrap-anywhere";
