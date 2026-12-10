import Image from 'next/image';
import Link from 'next/link';

function HeroStationery() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <span className="hero-flower-sticker absolute left-[1.5%] top-[12%] hidden xl:block" />
      <span className="hero-wood-heart absolute bottom-[10%] left-[2.5%] hidden xl:block">♥</span>
      <span className="hero-camera-sticker absolute bottom-[8%] right-[2.5%] hidden xl:block">
        <i />
      </span>
      <div className="sticky-note note-yellow note-edge absolute right-[1.5%] top-[12%] hidden w-36 rotate-6 p-4 xl:block">
        <span className="tape tape-pink -top-3 left-6 rotate-6" />
        <p className="font-hand text-lg leading-tight">
          made with curiosity <span className="flower-sticker" />
        </p>
      </div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section id="top" className="grid-paper relative overflow-hidden px-5 pb-16 pt-24 md:px-8 md:pb-20 md:pt-28">
      <HeroStationery />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-10 py-4 md:grid-cols-[1.08fr_.92fr] md:gap-12">
          <div className="reveal is-visible" style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
            <p className="hero-kraft-label">
              FIELD NOTES <span aria-hidden="true">/</span> A PERSONAL JOURNAL
            </p>
            <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-[#8a5e4b] uppercase">
              UX/UI DESIGN · PRODUCT DESIGN · INTERACTION DESIGN
            </p>
            <p className="hero-availability mt-3 inline-flex items-center gap-2 rounded-full border border-[#a8b8a0] bg-[#e9efe6] px-3 py-1.5 text-xs font-medium tracking-wide text-[#4f6550]">
              <span className="size-2 rounded-full bg-[#728c70]" aria-hidden="true" />
              Open to junior opportunities · always learning
            </p>
            <h1 className="mt-4 font-hand text-[clamp(3.3rem,6.8vw,6rem)] leading-[0.9] text-[#34312f]">
              Hi, I&apos;m Tanvi!
            </h1>
            <p className="mt-5 max-w-xl font-serif-display text-2xl leading-snug md:text-3xl">
              I pay attention to small friction points in everyday tools and work on making screens easier to follow.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed md:text-lg">
              With a background in engineering, data, and frontend web development, I&apos;m building toward UX/UI and product design where structure meets clear visual communication.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-3 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
              >
                Explore my work <span aria-hidden="true">↘</span>
              </a>
              <a
                href="/Tanvi_Bhadane_UX_UI_Resume.pdf"
                download="Tanvi-Bhadane-UX-UI-Resume.pdf"
                className="inline-flex min-h-11 items-center border border-[#cfc3b4] bg-[#fffdf8] px-5 py-3 text-sm tracking-wide !text-[#34312f] transition-colors hover:border-[#b77c64]"
              >
                Download UX/UI resume
              </a>
            </div>
            <p className="mt-5 font-hand text-base">
              Pune, India <span aria-hidden="true">·</span> collecting ideas
            </p>
          </div>

          <aside
            className="reveal is-visible relative mx-auto w-full max-w-[24rem] md:max-w-none"
            style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            aria-label="Portrait and notes about Tanvi"
          >
            <div className="hero-sage-paper" aria-hidden="true" />
            <figure className="hero-polaroid paper-edge relative mx-auto w-[min(100%,19rem)] rotate-2 p-3 pb-5 sm:w-[min(100%,21rem)]">
              <span className="tape tape-pink -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden bg-black" role="img" aria-label="Portrait of Tanvi standing in a tropical garden">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-25%20at%202.45.13%20PM-MijdvnBVpu60pFux97sAx1Wvqe4MaB.jpeg"
                  alt="Tanvi standing in a tropical garden"
                  fill
                  priority
                  sizes="(max-width: 640px) 80vw, 352px"
                  className="object-cover object-center"
                  unoptimized
                />
              </div>
              <figcaption className="pt-3 text-center font-hand text-lg text-[#34312f]">
                a curious mind, collecting little details
              </figcaption>
            </figure>
            <div className="mt-4 flex flex-wrap justify-center gap-2 md:mt-0 md:block">
              <span className="hero-floating-label hero-label-design md:absolute md:-left-7 md:top-[22%]">Design &amp; Creativity</span>
              <span className="hero-floating-label hero-label-tech md:absolute md:right-2 md:top-[44%]">Technology Explorer</span>
              <span className="hero-floating-label hero-label-curious md:absolute md:-left-4 md:bottom-[18%]">Curious by Nature</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function HomeAboutPreview() {
  return (
    <section aria-labelledby="home-about-heading" className="theme-divider border-t px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <article className="paper-card paper-edge reveal relative p-6 md:p-10">
          <span className="tape tape-pink -top-3 left-10 -rotate-2" aria-hidden="true" />
          <span className="paper-clip -right-2 -top-3" aria-hidden="true" />
          <p className="font-hand text-lg text-[#8a5e4b]">a little about me</p>
          <h2 id="home-about-heading" className="mt-2 font-serif-display text-3xl text-[#34312f] md:text-4xl">
            Curiosity, technology and making things clearer for people.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed md:text-base">
            It started with building projects in my IT diploma and engineering degree, then creating visual communication as Design Lead at I2IC and noticing during internships that the hardest part of any product is understanding how people use it. That led me toward <strong className="font-semibold text-[#34312f]">UX/UI Design, Product Design, and Interaction Design</strong>, backed by my background in data and web development.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed md:text-base">
            When I&apos;m not sketching layouts or exploring data, you&apos;ll find me with a ukulele, capturing sunsets, reading mythology, or cheering on Rohit Sharma during a cricket match.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#e2dbd0] pt-5">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center gap-2 border border-[#34312f]/20 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide text-[#34312f] transition-colors hover:bg-[#D9B7A5]"
            >
              Read more about me <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/resume"
              className="inline-flex min-h-11 items-center gap-1.5 border-b border-[#34312f]/40 pb-0.5 text-sm text-[#34312f] transition-colors hover:text-[#8a5e4b]"
            >
              View Experience &amp; Resume <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
