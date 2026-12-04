import lionsgate from "./assets/partners/lionsgate.avif";
import cbs from "./assets/partners/cbs-films.avif";
import disney from "./assets/partners/disney.avif";
import prime from "./assets/partners/prime-video.avif";
import marvel from "./assets/partners/marvel-studios.avif";
import netflix from "./assets/partners/netflix.avif";
import universal from "./assets/partners/universal.avif";

const clients = [
  ["Lionsgate", lionsgate],
  ["CBS Films", cbs],
  ["Disney", disney],
  ["Prime Video", prime],
  ["Marvel Studios", marvel],
  ["Netflix", netflix],
  ["Universal", universal],
];

export default function ClientMarquee() {
  return (
    <section className="relative bg-black py-[clamp(48px,5vw,72px)]" aria-label="Studio clients">
      <div className="group overflow-clip [container-type:inline-size] [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:[mask-image:none]" role="group" aria-label="Client logos">
        <div className="flex w-max animate-[client-scroll_38s_linear_infinite] [.group:hover_&]:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          {[false, true].map(duplicate => (
            <ul className="m-0 flex min-w-[100cqi] flex-none list-none items-center justify-around gap-[clamp(24px,5vw,72px)] px-[clamp(12px,2.5vw,36px)] motion-reduce:w-full motion-reduce:min-w-0 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:aria-hidden:hidden" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {clients.map(([name, src]) => (
                <li key={name}><img className="block h-[clamp(20px,3vw,28px)] w-auto object-contain" src={src} alt={duplicate ? "" : name} /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
