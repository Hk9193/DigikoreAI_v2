import founder from "./assets/studio/abhishek-more.webp";
import steve from "./assets/studio/steve-bannerman.webp";
import emilio from "./assets/studio/emilio-hernandez.webp";
import mohit from "./assets/studio/mohit-salunke.webp";
import satyajeet from "./assets/studio/satyajeet-kumar.webp";
import parag from "./assets/studio/parag-patil.webp";
import vedant from "./assets/studio/vedant-shimpi.webp";
import { eyebrow, heroTitle, outlinedTitle, paperEyebrow, paperHeading, paperSection, sectionSpacing, studioLabel, studioWidth } from "./siteClasses";

const founderProfile = {
  name: "Abhishek More",
  role: "Founder and CEO",
  photo: founder,
  bio: "Abhishek is the visionary entrepreneur and business force behind Digikore. He is a pioneer, a dreamer and techno-creative leader, developing disruptive ideas and a passion for achieving results. His contributions as an entrepreneur and investor, driving innovation and success at all levels, are pillars to the success of Digikore.",
};

const leadership = [
  {
    name: "Steve Bannerman",
    role: "Chief Consultant",
    photo: steve,
    bio: "Steve Bannerman is a veteran of Amazon/MGM Studios, Local Hero Post, and lead by FAKI where he led post-production and VFX teams on projects like Argentina 1985, Big Little Lies and Captain Fantastic. He has held executive roles at tech companies like Apple and GenArts, and is known for blending storytelling with innovation in cloud and AI tools.",
  },
  {
    name: "Emilio Hernandez",
    role: "VFX Supervisor",
    photo: emilio,
    bio: "For over 20 years, Emilio Hernandez has been turning imagination into breathtaking reality. Whether it's the mythical action of X-Men: Apocalypse, the eerie worlds of Alien: Covenant, or the high-octane thrills of Argent Power, his artistry has left an indelible mark on the big screen. Today, as VFX Supervisor at Digikore Studios, Montreal, Emilio blends creative flair with technical mastery, guiding teams through the intricate dance of 3D animation, compositing, and post-production. With his global experience, meticulous eye, and unwavering dedication, he doesn't just deliver visuals: he crafts cinematic moments that linger long after the credits roll.",
  },
  {
    name: "Mohit Salunke",
    role: "Head of Production",
    photo: mohit,
    bio: "Mohit has spearheaded VFX work on over 100 Feature Films and Series over the past 14 years. His in-depth knowledge and hands-on experience in all disciplines of the VFX process, including Technical and Creative aspects, empower him to smoothly navigate client expectations and effectively lead internal creative and production teams.",
  },
  {
    name: "Satyajeet Kumar",
    role: "Executive Producer",
    photo: satyajeet,
    bio: "Satyajeet Kumar is a seasoned media and entertainment executive with 25+ years of leadership in Animation, Visual Effects (VFX), and Intellectual Property (IP). Renowned for driving global business development and strategic partnerships, he has been instrumental in expanding India's presence in the AVGC (Animation, VFX, Comics, and Gaming) ecosystem. As co-creator of the Emmy award-winning series Sabrina: The Secret of the Teenage Witch, Satyajeet brings proven creative vision alongside deep business expertise. Throughout his career, he has led international collaborations, spearheaded growth initiatives, and championed industry-focused training and research programs that continue to foster innovation and talent worldwide.",
  },
  {
    name: "Parag Patil",
    role: "Head of Tech",
    photo: parag,
    bio: "With deep expertise in CG, VFX, and post-production, he drives business growth through emerging technologies, strategic consulting, and operational excellence. He has led global IT operations, optimized workflows, and built high-performing teams to enhance efficiency and reduce costs. A specialist in Lean processes, solution design, and change management, he delivers innovation and impact at scale.",
  },
  {
    name: "Vedant Shimpi",
    role: "Head of AI & Localization",
    photo: vedant,
    bio: "Vedant is an AI, Engineering & Localization Expert specializing in artificial intelligence, advanced technology solutions, and cinematic lip-sync dubbing. At Digikore Studios Ltd, he spearheads AI innovation, technology development, and next-generation localization services, leading multidisciplinary engineering and creative teams. Combining technical excellence with a deep understanding of cinematic storytelling, he drives innovative AI-powered solutions that break language barriers, preserve artistic authenticity, and transform how content reaches global audiences. His vision is to bridge artificial intelligence and human creativity, shaping the future of global entertainment.",
  },
];

function LeaderCard({ person, featured = false }) {
  return (
    <article className={`overflow-hidden border ${featured ? "mb-[clamp(24px,3vw,44px)] grid grid-cols-[minmax(0,46fr)_minmax(0,54fr)] items-center border-[rgb(255_92_36_/_35%)] bg-[#0a0a0a] at-most-640:grid-cols-1" : "border-[#282828] bg-[#111]"}`}>
      <div className={`relative aspect-[3/2] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_bottom,#0003,transparent_23%,transparent_80%,#0005)] ${featured ? "at-most-640:aspect-[4/3]" : ""}`}><img className="block size-full object-cover" src={person.photo} alt={person.name} width="480" height="320" loading="lazy" /></div>
      <div className={featured ? "p-[clamp(22px,4vw,60px)]" : "p-[clamp(20px,2vw,30px)]"}>
        <p className={`${studioLabel} mb-[8px] text-(--orange)`}>{person.role}</p>
        <h3 className={`m-0 leading-[1.12] tracking-[-.045em] text-white ${featured ? "text-[clamp(34px,4.2vw,68px)]" : "text-[clamp(25px,2vw,34px)]"}`}>{person.name}</h3>
        <p className="mt-[14px] text-(length:--body-size) leading-[1.65] text-[#c4c1bb]">{person.bio}</p>
      </div>
    </article>
  );
}

const studioLocation = "relative min-w-0 pt-[21px] pr-[14px] before:absolute before:top-[-4px] before:left-0 before:size-[7px] before:rounded-[50%] before:bg-(--paper-accent) at-most-680:pt-0 at-most-680:pr-0 at-most-680:pl-[18px] at-most-680:before:top-[.7em] at-most-680:before:left-[-4px]";
const cityName = "text-[clamp(24px,3.6vw,50px)] leading-[1.12] font-normal tracking-[-.045em]";

export default function AboutPage() {
  return <div className="font-studio [&_em]:[font:inherit]">
    <section className="bg-black pt-[clamp(24px,3vw,44px)] pb-[clamp(32px,4vw,64px)] text-(--ivory)" aria-labelledby="about-title">
      <header className={studioWidth}>
        <p className={eyebrow}><span className="text-(--orange)">DIGIKORE</span> / STUDIOS LTD</p>
        <h1 id="about-title" className={`${heroTitle} mt-[8px]`}>About <span className={`${outlinedTitle} inline`}>us.</span></h1>
      </header>
      <div className="h-[clamp(175px,24vw,480px)] [background:linear-gradient(to_right,#000,transparent_17%),linear-gradient(to_left,#000,transparent_17%),linear-gradient(to_bottom,#000,transparent_20%),linear-gradient(to_top,#000,transparent_20%),#000_url('/src/assets/studio/about-hero.avif')_center/cover_no-repeat]" aria-hidden="true" />
      <p className={`${studioWidth} mt-[clamp(12px,1.5vw,24px)] text-[clamp(16px,1.24vw,19px)] leading-[1.65] text-[#e1dfda]`}>Digikore Studios Ltd. opened in Pune in 2000. For more than 25 years, our artists have helped filmmakers tell stories for feature films and episodic television. Today, our teams in Pune, Montreal and Los Angeles deliver Hollywood-grade visual effects and AI-powered production for major studios and streaming platforms. Our lip-sync dubbing and localization artists carry each performance into a new language, matching the dialogue to the actor’s timing and expression. Our TPN Gold Star status reflects the security practices we bring to our clients’ work.</p>
    </section>
    <section className={`${sectionSpacing} bg-(--ink) text-(--ivory)`} aria-labelledby="team-title">
      <div className={studioWidth}>
        <h2 id="team-title" className="mb-[34px] text-(length:--section-title-size) leading-[1.1] font-light tracking-[-.06em]">Studio <em className="text-(--orange)">leadership.</em></h2>
        <LeaderCard person={founderProfile} featured />
        <div className="grid auto-rows-[1fr] grid-cols-3 gap-[clamp(16px,2vw,32px)] at-most-1000:grid-cols-2 at-most-640:auto-rows-auto at-most-640:grid-cols-1">
          {leadership.map(person => <LeaderCard key={person.name} person={person} />)}
        </div>
      </div>
    </section>
    <section className={paperSection} aria-labelledby="studio-locations-title">
      <div className={studioWidth}>
        <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] [align-items:end] gap-[clamp(20px,5vw,72px)] at-most-680:grid-cols-[1fr]">
          <div>
            <p className={paperEyebrow}>AROUND THE WORLD</p>
            <h2 id="studio-locations-title" className={paperHeading}>One studio. <em>3 Countries.</em></h2>
          </div>
          <p className="max-w-[40ch] text-[clamp(16px,1.65vw,20px)] leading-[1.6] text-(--paper-muted)">Digikore started in Pune in 2000. Today, our teams in India, Canada, and the US work together across visual effects, AI production, and localization.</p>
        </div>
        <ul className="mt-[clamp(26px,5vw,64px)] grid list-none grid-cols-3 border-t border-(color:--paper-rule) at-most-680:grid-cols-[1fr] at-most-680:gap-[23px] at-most-680:border-s at-most-680:[border-top:none]">
          <li className={studioLocation}><h3 className={cityName}>Pune</h3><p className="mt-[7px] text-(--paper-muted)">India · Where Digikore began</p></li>
          <li className={studioLocation}><h3 className={cityName}>Montreal</h3><p className="mt-[7px] text-(--paper-muted)">Canada</p></li>
          <li className={studioLocation}><h3 className={cityName}>Los Angeles</h3><p className="mt-[7px] text-(--paper-muted)">United States</p></li>
        </ul>
      </div>
    </section>
  </div>;
}
