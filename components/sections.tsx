'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import useSWR from 'swr';
import { achievements, certifications, contact, currently, extracurricularActivities, hero, profile, projects, resume, skills } from '@/lib/content';
import { BookOpen, Lightbulb, Music, Palette, Sunrise } from 'lucide-react';
import { PhotoWall } from '@/components/photo-wall';
import { OrigamiStar } from '@/components/origami-star';

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="section-label font-hand text-xl text-[#D9B7A5]">
      <span className="section-label-star" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Hero() {
  const quickLinks = [
    { href: '#projects', title: 'My projects', note: "Things I've made", tone: 'quick-link-peach' },
    { href: '#about', title: 'About me', note: 'My story', tone: 'quick-link-sage' },
    { href: '/Tanvi_Bhadane_CV_(2).pdf', title: 'My resume', note: 'Take a look', tone: 'quick-link-butter', external: true },
  ];

  return (
    <section id="top" className="grid-paper relative flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden px-5 pb-6 pt-20 md:px-8">
      <HeroStationery />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
        <div className="grid flex-1 items-center gap-8 py-5 md:grid-cols-[1.08fr_.92fr] md:gap-12 md:py-6">
          <div className="reveal is-visible" style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
            <p className="hero-kraft-label">FIELD NOTES <span aria-hidden="true">/</span> A PERSONAL JOURNAL</p>
            <p className="hero-availability mt-6 inline-flex items-center gap-2 rounded-full border border-[#a8b8a0] bg-[#e9efe6] px-3 py-1.5 text-xs font-medium tracking-wide text-[#4f6550]">
              <span className="size-2 rounded-full bg-[#728c70]" aria-hidden="true" />
              Open to junior opportunities
            </p>
            <h1 className="mt-4 font-hand text-[clamp(3.6rem,7.1vw,6.5rem)] leading-[0.9] text-[#34312f]">{hero.intro[0]}</h1>
            <p className="mt-5 max-w-xl font-serif-display text-2xl leading-snug text-[#625c55] md:text-3xl">{hero.intro[1]}</p>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#625c55] md:text-base">{hero.intro[2]}</p>
            <p className="mt-4 max-w-lg font-hand text-lg leading-snug text-[#8a6c57]">{hero.status}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex min-h-11 items-center gap-2 bg-[#34312f] px-5 py-3 text-sm tracking-wide text-white transition-colors hover:bg-[#b77c64]">
                Explore my work <span aria-hidden="true">↘</span>
              </a>
              <a href="/Tanvi_Bhadane_CV_(2).pdf" download="Tanvi-Bhadane-CV.pdf" className="inline-flex min-h-11 items-center border border-[#cfc3b4] bg-[#fffdf8] px-5 py-3 text-sm tracking-wide text-[#34312f] transition-colors hover:border-[#b77c64]">
                Download Resume
              </a>
            </div>
            <p className="mt-6 font-hand text-base text-[#8a6c57]">Pune, India <span aria-hidden="true">·</span> collecting ideas</p>
          </div>

          <aside className="reveal is-visible relative mx-auto w-full max-w-[25rem] md:max-w-none" style={{ '--reveal-delay': '220ms' } as React.CSSProperties} aria-label="Portrait and notes about Tanvi">
            <div className="hero-sage-paper" aria-hidden="true" />
            <figure className="hero-polaroid paper-edge relative mx-auto w-[min(100%,20rem)] rotate-2 p-3 pb-5 sm:w-[min(100%,22rem)]">
              <span className="tape tape-pink -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden bg-black" role="img" aria-label="Portrait of Tanvi standing in a tropical garden">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-25%20at%202.45.13%20PM-MijdvnBVpu60pFux97sAx1Wvqe4MaB.jpeg"
                  alt="Tanvi standing in a tropical garden"
                  fill
                  sizes="(max-width: 640px) 80vw, 352px"
                  className="object-cover object-center"
                  unoptimized
                />
              </div>
              <figcaption className="pt-3 text-center font-hand text-lg text-[#34312f]">a curious mind, collecting little details</figcaption>
            </figure>
            <div className="mt-4 flex flex-wrap justify-center gap-2 md:mt-0 md:block">
              <span className="hero-floating-label hero-label-design md:absolute md:-left-7 md:top-[22%]">Design &amp; Creativity</span>
              <span className="hero-floating-label hero-label-tech md:absolute md:right-2 md:top-[44%]">Technology Explorer</span>
              <span className="hero-floating-label hero-label-curious md:absolute md:-left-4 md:bottom-[18%]">Curious by Nature</span>
            </div>
          </aside>
        </div>

        <nav className="reveal is-visible mt-4 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Start here" style={{ '--reveal-delay': '360ms' } as React.CSSProperties}>
          {quickLinks.map((link, index) => (
            <a
              key={link.title}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className={`quick-link paper-edge group relative flex min-h-[66px] items-center justify-between gap-1 p-2 transition-transform hover:-translate-y-1 sm:min-h-[72px] sm:gap-4 sm:p-3 ${link.tone}`}
              aria-label={`${link.title}: ${link.note}${link.external ? ' (opens resume in a new tab)' : ''}`}
            >
              <span className="absolute right-2 top-1 font-hand text-xs opacity-70 sm:right-4 sm:top-2 sm:text-sm" aria-hidden="true">0{index + 1}</span>
              <span>
                <span className="block font-serif-display text-[15px] leading-tight text-[#34312f] sm:text-xl">{link.title}</span>
                <span className="mt-0.5 block font-hand text-xs leading-tight text-[#625c55] sm:mt-1 sm:text-base">{link.note}</span>
              </span>
              <span className="text-lg text-[#625c55] transition-transform group-hover:translate-x-1 sm:text-xl" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

function HeroStationery() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <span className="hero-flower-sticker absolute left-[3%] top-[12%] hidden md:block" />
      <span className="hero-wood-heart absolute bottom-[12%] left-[4%] hidden md:block">♥</span>
      <span className="hero-camera-sticker absolute bottom-[9%] right-[4%] hidden md:block"><i /></span>
      <div className="sticky-note note-yellow note-edge absolute right-[5%] top-[18%] hidden w-36 rotate-6 p-4 md:block">
        <span className="tape tape-pink -top-3 left-6 rotate-6" />
        <p className="font-hand text-lg leading-tight">made with curiosity <span className="flower-sticker" /></p>
      </div>
    </div>
  );
}

export function About({ headingTag = 'h2' }: { headingTag?: 'h1' | 'h2' } = {}) {
  const HeadingTag = headingTag;
  const littleMoreCards = [
    { icon: Lightbulb, title: 'Always curious', text: 'I love asking questions, exploring ideas and figuring out why things work the way they do.', tone: 'note-yellow' },
    { icon: Palette, title: 'A creative corner', text: 'From making posters in college to playing around with Figma and Canva, I enjoy turning ideas into simple visuals.', tone: 'note-blue' },
    { icon: Music, title: 'A little music', text: 'Singing, learning ukulele and finding little moments to enjoy music.', tone: 'note-pink' },
    { icon: Sunrise, title: 'Chasing sunsets', text: 'I love pretty skies, sunrises, sunsets and capturing little moments through my camera.', tone: 'note-lime' },
    { icon: BookOpen, title: 'Lost in stories', text: 'Books, mythology and stories that make me curious about different worlds and perspectives.', tone: 'note-terracotta' },
  ];

  return (
    <section id="about" className="grid-paper scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <header className="reveal is-visible relative">
          <SectionLabel>chapter two: pages from my journal</SectionLabel>
          <HeadingTag className="mt-3 font-serif-display text-4xl md:text-5xl">A little more about me...</HeadingTag>
          <p className="mt-4 max-w-2xl leading-relaxed">
            How an IT diploma, an engineering degree, and a love for visual storytelling led me toward UX/UI and product design.
          </p>
          <span className="flower-sticker absolute right-8 top-2 hidden rotate-12 md:block" aria-hidden="true" />
        </header>

        <div className="mt-14">
          <PhotoWall />
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12">
          <div className="relative contents lg:block">
            <article className="paper-card paper-edge relative p-6 md:p-9">
              <span className="tape tape-pink -top-3 left-10 -rotate-2" aria-hidden="true" />
              <span className="paper-clip -right-2 -top-3" aria-hidden="true" />
              <p className="font-hand text-lg text-[#8a5e4b]">a note about the path so far</p>
              <h3 className="mt-2 font-serif-display text-2xl md:text-3xl">Design, technology and figuring things out.</h3>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-serif-display text-lg text-[#34312f]">From IT diploma &amp; engineering to product thinking</h4>
                  <p className="mt-1.5 text-sm leading-relaxed md:text-base">
                    My path started with a Diploma in Information Technology and continued through my B.Tech in Electronics &amp; Telecommunication Engineering. Building academic and internship projects gave me hands-on familiarity with web interfaces and databases, while showing me that the hardest part of any product is making it clear and approachable for the person using it.
                  </p>
                </div>

                <div>
                  <h4 className="font-serif-display text-lg text-[#34312f]">Finding my footing in visual &amp; interface design</h4>
                  <p className="mt-1.5 text-sm leading-relaxed md:text-base">
                    Leading event posters and visual communication as Design Lead at I2IC (Institute to Industry Connect) sparked my interest in <em className="font-medium text-[#8a5e4b]">hierarchy, typography and layout</em>. From there, completing the Google Foundations of UX Design course and revisiting my college projects through user flows, wireframes and design systems helped turn that curiosity into structured UX/UI work.
                  </p>
                </div>

                <div>
                  <h4 className="font-serif-display text-lg text-[#34312f]">Data, frontend craft &amp; where I&apos;m headed</h4>
                  <p className="mt-1.5 text-sm leading-relaxed md:text-base">
                    Working as a Data Analyst Intern and Full Stack Web Developer Intern taught me how structured information and implementation constraints shape an interface. Today I&apos;m looking for junior opportunities in <strong className="font-semibold text-[#34312f]">UX/UI Design, Product Design, and Interaction Design</strong>, combining practical engineering awareness with genuine curiosity about how people read and use digital products.
                  </p>
                </div>
              </div>
            </article>
          </div>

          <div className="relative">
            <aside className="lg:mt-2" aria-labelledby="about-facts-title">
              <p className="font-hand text-lg text-[#8a5e4b]">little things about me</p>
              <h3 id="about-facts-title" className="mt-2 font-serif-display text-2xl md:text-3xl">A little more than just design</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">Some things I enjoy, little things I notice, and what makes me curious.</p>
              <ul className="mt-6 space-y-4">
                {littleMoreCards.map((card, index) => {
                  const Icon = card.icon;
                  return (
                    <li
                      key={card.title}
                      className={`note-edge ${card.tone} flex gap-4 p-4 transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${index % 2 ? 'rotate-1' : '-rotate-1'}`}
                    >
                      <span className="grid size-10 shrink-0 place-items-center border border-[#34312f]/10 bg-[#fffaf1]" aria-hidden="true">
                        <Icon className="size-5 text-[#34312f]" />
                      </span>
                      <span>
                        <span className="block font-hand text-xl leading-tight text-[#34312f]">{card.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-[#4a443e]">{card.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}


type Wish = {
  id: string;
  name: string;
  destination: string;
  message: string;
  createdAt: string;
};

type WishResponse = { wishes: Wish[] };

async function fetchWishes(url: string): Promise<WishResponse> {
  const response = await fetch(url, { cache: 'no-store' });
  const data = (await response.json().catch(() => ({}))) as { wishes?: Wish[]; error?: string };
  if (!response.ok) {
    throw new Error(data.error ?? 'Wishes are unavailable right now.');
  }
  return { wishes: Array.isArray(data.wishes) ? data.wishes : [] };
}

const starColors = ['#F4C7D3', '#D9CCEB', '#BFD7EA', '#F7E7A1', '#F6CBAE', '#FFF3DF'];

function hashText(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) hash = (hash * 31 + value.charCodeAt(index)) | 0;
  return Math.abs(hash);
}

function jarStarLayout(wishId: string) {
  const hash = hashText(wishId);
  return {
    x: 12 + (hash % 72),
    y: 14 + (Math.floor(hash / 72) % 60),
    rotate: (Math.floor(hash / 4320) % 60) - 30,
    color: starColors[Math.floor(hash / 7) % starColors.length],
  };
}

function containsDevanagari(value: string) {
  return /[\u0900-\u097f]/.test(value);
}

export function DreamWishJar() {
  const [form, setForm] = useState({ name: '', destination: '', message: '', website: '' });
  const [startedAt, setStartedAt] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDropping, setIsDropping] = useState(false);
  const [status, setStatus] = useState('');
  const [statusKind, setStatusKind] = useState<'success' | 'error' | ''>('');
  const [selectedWish, setSelectedWish] = useState<Wish | null>(null);
  const [isPicking, setIsPicking] = useState(false);
  const [pickedStarColor, setPickedStarColor] = useState(starColors[0]);
  const [newWishId, setNewWishId] = useState<string | null>(null);
  const [showAllWishes, setShowAllWishes] = useState(false);
  const { data: wishData, error: wishError, isLoading, mutate } = useSWR<WishResponse>('/api/wishes', fetchWishes, {
    revalidateOnFocus: false,
  });
  const wishes = wishData?.wishes ?? [];
  const jarWishes = wishes;
  const visibleWishes = showAllWishes ? wishes : wishes.slice(0, 6);
  const effectiveStatusKind: 'success' | 'error' | '' =
    statusKind || (wishError && !status ? 'error' : '');
  const submittingRef = useRef(false);
  const destinationInputRef = useRef<HTMLInputElement | null>(null);
  const wishTriggerRef = useRef<HTMLButtonElement | null>(null);
  const wishCloseRef = useRef<HTMLButtonElement | null>(null);
  const dialogWasOpen = useRef(false);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  useEffect(() => {
    if (!selectedWish) {
      if (dialogWasOpen.current) wishTriggerRef.current?.focus();
      dialogWasOpen.current = false;
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    wishCloseRef.current?.focus();
    dialogWasOpen.current = true;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedWish]);

  function revealWish(wish: Wish, trigger: HTMLButtonElement | null, color: string) {
    if (isPicking) return;
    if (trigger) wishTriggerRef.current = trigger;
    setPickedStarColor(color);
    setIsPicking(true);
    window.setTimeout(() => {
      setIsPicking(false);
      setSelectedWish(wish);
    }, 1100);
  }

  function pickLuckyStar(trigger: HTMLButtonElement | null) {
    if (jarWishes.length === 0) return;
    const chosenWish = jarWishes[Math.floor(Math.random() * jarWishes.length)];
    revealWish(chosenWish, trigger, starColors[Math.floor(Math.random() * starColors.length)]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    const trimmedDestination = form.destination.trim();
    if (!trimmedDestination) {
      setStatus('Please share a dream destination before folding your note.');
      setStatusKind('error');
      destinationInputRef.current?.focus();
      return;
    }
    if (trimmedDestination.length < 2) {
      setStatus('Please share a dream destination (at least 2 characters).');
      setStatusKind('error');
      destinationInputRef.current?.focus();
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus('');
    setStatusKind('');

    try {
      const response = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          destination: trimmedDestination,
          message: form.message.trim(),
          website: form.website,
          startedAt: startedAt || Date.now() - 1000,
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as { wish?: Wish; error?: string };

      if (!response.ok || !payload.wish) {
        throw new Error(payload.error ?? 'Your wish could not be tucked into the jar right now.');
      }

      const savedWish = payload.wish;
      await mutate(
        (current) => ({
          wishes: [savedWish, ...(current?.wishes ?? []).filter((wish) => wish.id !== savedWish.id)],
        }),
        { revalidate: false },
      );

      setForm({ name: '', destination: '', message: '', website: '' });
      setStartedAt(Date.now());
      setIsDropping(true);
      setNewWishId(savedWish.id);
      setStatus(
        'A little wish has found its place in the jar! May the roads lead you there someday, and may you get to see it with your own eyes. ☀️',
      );
      setStatusKind('success');
      window.setTimeout(() => setIsDropping(false), 1200);
      window.setTimeout(() => setNewWishId((current) => (current === savedWish.id ? null : current)), 4000);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Your wish could not be tucked into the jar right now.');
      setStatusKind('error');
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <section id="wish-jar" className="grid-paper theme-divider scroll-mt-24 border-y px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-2xl">
          <SectionLabel>a jar of someday places</SectionLabel>
          <h2 className="mt-3 font-serif-display text-4xl text-neutral-900 md:text-5xl">
            Somewhere on your someday list ✨
          </h2>
          <p className="wish-subtitle mt-3 text-base leading-relaxed md:text-lg">
            We all have that one place we keep dreaming about. A little town, a faraway country, or somewhere we&apos;ve only seen in pictures. What&apos;s yours? Leave your dream destination here. Who knows, someday you might find yourself there. 🌻
          </p>
        </div>

        <div className="mt-12 grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
          <div className="reveal jar-stage">
            <div className="relative">
              {isPicking ? <OrigamiStar className="picked-star" color={pickedStarColor} /> : null}
              <p className="absolute -left-2 top-8 z-10 rotate-[-5deg] border border-[#d8c9b4] bg-[#fffefb] px-3 py-1.5 font-hand text-lg text-[#34312f] shadow-sm md:-left-6">
                {jarWishes.length > 0 ? 'Click any star to read a dream ✨' : 'Waiting for its very first dream ✨'}
              </p>
              <div className={`jar-glass ${isDropping ? 'jar-shake' : ''}`}>
                <div className="jar-neck" />
                <div className="jar-lid" />
                {jarWishes.map((wish) => {
                  const star = jarStarLayout(wish.id);
                  const style = { left: `${star.x}%`, top: `${star.y}%`, '--star-rotate': `${star.rotate}deg` } as React.CSSProperties;
                  return (
                    <button
                      key={`jar-star-${wish.id}`}
                      type="button"
                      title="Click to read this dream destination"
                      className={`dream-star ${wish.id === newWishId ? 'dream-star-new' : ''}`}
                      style={style}
                      aria-label={`Read dream note: ${wish.destination}${wish.name ? ` shared by ${wish.name}` : ''}`}
                      onClick={(event) => revealWish(wish, event.currentTarget, star.color)}
                    >
                      <OrigamiStar color={star.color} />
                    </button>
                  );
                })}
                {isDropping ? <div className="wish-note wish-note-drop">someday note</div> : null}
              </div>
            </div>
            <div className="mt-7 flex flex-col items-center gap-3 text-center">
              <p className="theme-panel theme-divider inline-flex items-center gap-2 border px-3.5 py-1.5 font-hand text-lg">
                <span>
                  {jarWishes.length === 0
                    ? '0 paper stars in the jar yet'
                    : `${jarWishes.length} paper ${jarWishes.length === 1 ? 'star' : 'stars'} in the jar · click one to read`}
                </span>
              </p>
              <button
                type="button"
                onClick={(event) => pickLuckyStar(event.currentTarget)}
                disabled={isPicking || jarWishes.length === 0}
                className="inline-flex min-h-11 items-center gap-2 border border-[#34312f]/20 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5] disabled:cursor-not-allowed disabled:opacity-55"
              >
                Pick a lucky star <span aria-hidden="true">✨</span>
              </button>
              <p className="theme-ink-muted max-w-xs text-xs leading-relaxed">
                Every folded star inside the jar holds a real place someone hopes to visit someday.
              </p>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="reveal paper-card paper-edge relative border border-[#d7cabc] bg-[#fffaf1] p-6 shadow-[0_20px_40px_-24px_rgba(39,37,34,0.35)] md:p-8"
          >
            <span className="tape tape-pink -top-3 left-10 -rotate-2" aria-hidden="true" />
            <span className="paper-clip -right-2 -top-3" aria-hidden="true" />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-hand text-2xl !text-[#8a5e4b]">Write your someday place</p>
              <span className="text-xs font-medium uppercase tracking-wider !text-[#7a7066]">folded into a star</span>
            </div>

            <div className="mt-5 space-y-4">
              <label className="sr-only" aria-hidden="true">
                Website
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))} />
              </label>

              <label className="block">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium !text-[#2c2723]">
                    Your dream destination <span className="text-[#c8684e]">*</span>
                  </span>
                  <span className="text-xs !text-[#7a7066]">{form.destination.length}/120</span>
                </div>
                <input
                  ref={destinationInputRef}
                  type="text"
                  required
                  aria-invalid={statusKind === 'error' && form.destination.trim().length < 2}
                  value={form.destination}
                  onChange={(event) => {
                    const value = event.target.value;
                    setForm((current) => ({ ...current, destination: value }));
                    if (statusKind === 'error') {
                      setStatus('');
                      setStatusKind('');
                    }
                  }}
                  maxLength={120}
                  className="mt-2 w-full rounded-sm border border-[#cfc3b4] bg-[#fffefb] px-3.5 py-2.5 text-sm !text-[#2c2723] shadow-inner outline-none transition-colors placeholder:!text-[#8f8579] focus:border-[#8a5e4b] focus:ring-2 focus:ring-[#E9D18E]/60 md:text-base"
                  placeholder="The one place I hope to see someday..."
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium !text-[#2c2723]">
                  Your name <span className="font-normal !text-[#7a7066]">(optional)</span>
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  maxLength={60}
                  className="mt-2 w-full rounded-sm border border-[#d8d0c4] bg-[#fffefb] px-3.5 py-2.5 text-sm !text-[#2c2723] outline-none transition-colors placeholder:!text-[#8f8579] focus:border-[#8a5e4b] focus:ring-2 focus:ring-[#E9D18E]/60"
                  placeholder="What should I call you?"
                />
              </label>

              <label className="block">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium !text-[#2c2723]">
                    What makes you dream of this place? <span className="font-normal !text-[#7a7066]">(optional)</span>
                  </span>
                  <span className="text-xs !text-[#7a7066]">{form.message.length}/240</span>
                </div>
                <textarea
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  maxLength={240}
                  rows={3}
                  className="mt-2 w-full resize-none rounded-sm border border-[#cfc3b4] bg-[#fffefb] p-3.5 text-sm leading-relaxed !text-[#2c2723] shadow-inner outline-none transition-colors placeholder:!text-[#8f8579] focus:border-[#8a5e4b] focus:ring-2 focus:ring-[#E9D18E]/60"
                  placeholder="A little story behind your wish..."
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-[#734234]/25 bg-[#9c604e] px-5 py-3 text-sm font-semibold tracking-wide !text-[#fffaf1] shadow-sm transition-colors hover:bg-[#7d4939] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c2723] disabled:cursor-wait disabled:opacity-60"
              >
                {isSubmitting ? 'Folding your wish into a star...' : 'Leave my little wish ✨'}
              </button>

              <p
                role={effectiveStatusKind === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`min-h-5 text-sm font-medium leading-relaxed ${
                  effectiveStatusKind === 'error'
                    ? '!text-[#9e3f30]'
                    : effectiveStatusKind === 'success'
                      ? '!text-[#3e5e40]'
                      : '!text-[#6b6258]'
                }`}
              >
                {status ||
                  (wishError
                    ? 'The someday notes could not be loaded right now, so saving may also be unavailable.'
                    : '')}
              </p>
            </div>
          </form>
        </div>

        <div className="reveal mt-16 border-t border-[var(--line)] pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h3 className="font-serif-display text-2xl text-neutral-900 md:text-3xl">A jar full of someday places</h3>
              <p className="theme-ink-muted mt-2 text-sm leading-relaxed md:text-base">
                Different people, different dreams, and so many places waiting to be explored. Here&apos;s a little collection of places we hope to see someday.
              </p>
            </div>
            {wishes.length > 0 ? (
              <span className="theme-ink-muted font-hand text-lg">click any note to open it</span>
            ) : null}
          </div>

          {isLoading && wishes.length === 0 ? (
            <p className="mt-6 font-hand text-xl text-[#8a7a5c]">Gathering the little notes from the jar...</p>
          ) : wishError && wishes.length === 0 ? (
            <p role="alert" className="mt-6 font-hand text-xl text-[#9e3f30]">
              The someday notes couldn&apos;t be loaded right now because the jar couldn&apos;t reach its database. Please try again in a little while.
            </p>
          ) : wishes.length > 0 ? (
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleWishes.map((wish, index) => {
                const hasDevanagari = containsDevanagari(`${wish.destination} ${wish.message ?? ''} ${wish.name ?? ''}`);
                return (
                  <button
                    key={`${wish.id}-card`}
                    type="button"
                    onClick={(event) => {
                      wishTriggerRef.current = event.currentTarget;
                      setSelectedWish(wish);
                    }}
                    aria-label={`Read the wish for ${wish.destination}`}
                    className={`sticky-note note-edge w-full p-5 text-left ${['note-pink', 'note-blue', 'note-orange', 'note-yellow'][index % 4]} ${index % 2 ? 'rotate-2' : '-rotate-1'} ${hasDevanagari ? 'wish-note-devanagari' : ''}`}
                  >
                    <span className="block font-hand text-xl leading-tight" lang={containsDevanagari(wish.destination) ? 'hi' : undefined}>
                      {wish.destination}
                    </span>
                    <span className="mt-2 block text-sm text-neutral-700" lang={containsDevanagari(wish.message ?? '') ? 'hi' : undefined}>
                      {wish.message
                        ? `${wish.message.slice(0, 85)}${wish.message.length > 85 ? '…' : ''}`
                        : 'A place kept on the someday list.'}
                    </span>
                    {wish.name ? (
                      <span className="mt-3 block font-hand text-base text-neutral-600" lang={containsDevanagari(wish.name) ? 'hi' : undefined}>
                        from {wish.name}
                      </span>
                    ) : null}
                    <span className="mt-3 block text-xs uppercase tracking-widest text-neutral-500">open this note</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-6 font-hand text-xl text-[#7a7066]">
              No dreams tucked in here just yet. Maybe yours will be the first little note. ✨
            </p>
          )}
          {wishes.length > 6 ? (
            <button
              type="button"
              onClick={() => setShowAllWishes((current) => !current)}
              aria-expanded={showAllWishes}
              className="theme-link mt-6 inline-flex min-h-11 items-center border-b border-current pb-1 text-sm tracking-wide transition-colors"
            >
              {showAllWishes ? 'Show fewer notes' : `Show all ${wishes.length} someday places`}
            </button>
          ) : null}
        </div>
      </div>
      {selectedWish ? (
        <div className="wish-dialog-backdrop" onClick={() => setSelectedWish(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="wish-dialog-title"
            className={`wish-dialog paper-card paper-edge ${containsDevanagari(`${selectedWish.destination} ${selectedWish.message ?? ''} ${selectedWish.name ?? ''}`) ? 'wish-dialog-devanagari' : ''}`}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setSelectedWish(null);
              if (event.key === 'Tab') {
                event.preventDefault();
                wishCloseRef.current?.focus();
              }
            }}
          >
            <button ref={wishCloseRef} type="button" className="wish-dialog-close" onClick={() => setSelectedWish(null)} aria-label="Close wish">×</button>
            <p className="font-hand text-lg text-[#8a8580]">a someday place from the jar</p>
            <h3 id="wish-dialog-title" lang={containsDevanagari(selectedWish.destination) ? 'hi' : undefined} className="mt-2 font-serif-display text-3xl text-neutral-900">{selectedWish.destination}</h3>
            {selectedWish.message ? <p lang={containsDevanagari(selectedWish.message) ? 'hi' : undefined} className="mt-5 whitespace-pre-wrap leading-relaxed text-neutral-700">{selectedWish.message}</p> : null}
            <p lang={containsDevanagari(selectedWish.name) ? 'hi' : undefined} className="mt-6 font-hand text-xl text-neutral-600">{selectedWish.name ? `Shared by ${selectedWish.name}` : 'Left quietly in the jar.'}</p>
            {jarWishes.length > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedWish(null);
                  pickLuckyStar(wishTriggerRef.current);
                }}
                className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-neutral-900 pb-1 text-sm tracking-wide text-neutral-900 transition-colors hover:text-[#8a7a5c]"
              >
                Pick another star <span aria-hidden="true">✨</span>
              </button>
            ) : null}
          </section>
        </div>
      ) : null}
    </section>
  );
}

function CurrentlyContent({ embedded = false }: { embedded?: boolean }) {
  return (
    <div id="currently" className={embedded ? 'theme-divider scroll-mt-24 border-t pt-16' : 'mx-auto max-w-4xl'}>
      <div className="reveal">
        <p className="theme-accent font-hand text-xl">a note from right now</p>
        <h3 className="mt-2 font-serif-display text-3xl md:text-4xl">What I&apos;m currently up to.</h3>
      </div>

      <div className="relative mt-10">
        <span aria-hidden="true" className="theme-divider absolute bottom-2 left-[15px] top-2 border-l" />
        <ol className="space-y-10">
          {currently.map((item, i) => (
            <li key={item.index} className="reveal relative pl-12" style={{ '--reveal-delay': `${i * 130}ms` } as React.CSSProperties}>
              <span aria-hidden="true" className="absolute left-0 top-1.5 h-8 w-8 rounded-full border border-[#ddd0bb] bg-white" />
              <span aria-hidden="true" className="absolute left-[7px] top-[13px] h-2.5 w-2.5 rounded-full bg-[#e8dfd2] ring-4 ring-white" />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="theme-accent font-hand text-lg">{item.index}</span>
                <h4 className="theme-ink-primary font-serif-display text-2xl">{item.title}</h4>
                <span className="theme-ink-muted font-hand text-lg">· {item.note}</span>
              </div>
              <p className="mt-2 max-w-xl leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Currently() {
  return (
    <section className="scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <CurrentlyContent />
    </section>
  );
}

export function Skills() {
  const sheetTones = ['note-pink', 'note-blue', 'note-lime', 'note-yellow'] as const;
  const labelTones = ['bg-[#F5EFE5]', 'bg-[#E9D18E]', 'bg-[#A9BBD0]', 'bg-[#D9AEB2]'] as const;
  const labelTilts = ['-rotate-1', 'rotate-1', 'rotate-0', '-rotate-2'] as const;

  return (
    <section id="skills" className="scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>chapter three: the toolkit</SectionLabel>
            <h2 className="mt-3 font-serif-display text-4xl md:text-5xl">Things in my creative toolbox.</h2>
          </div>
          <p className="font-hand text-xl">No percentages, no bars. Just honest lists.</p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {skills.map((group, i) => (
            <article
              key={group.group}
              aria-labelledby={`skill-group-${i}`}
              className={`sticky-note note-edge reveal relative p-6 pt-8 shadow-[0_14px_28px_-18px_rgba(0,0,0,.55)] md:p-8 md:pt-10 ${sheetTones[i % sheetTones.length]} ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
              style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
            >
              <span className="tape tape-pink -top-3 left-10 -rotate-2" aria-hidden="true" />
              <span className="paper-clip -right-2 -top-3" aria-hidden="true" />
              <p className="font-hand text-base uppercase tracking-wide text-[#6f5d52]">toolkit sheet 0{i + 1}</p>
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                <h3 id={`skill-group-${i}`} className="font-serif-display text-2xl text-[#34312f] md:text-3xl">{group.group}</h3>
                <span className="font-hand text-lg text-[#625c55]">{group.note}</span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5" aria-label={`${group.group} skills`}>
                {group.items.map((item, itemIndex) => (
                  <li
                    key={item}
                    className={`border border-[#34312f]/10 px-3 py-1.5 font-hand text-lg leading-none text-[#34312f] shadow-[0_3px_8px_-6px_rgba(0,0,0,.45)] transition-transform hover:-translate-y-0.5 ${labelTones[(itemIndex + i) % labelTones.length]} ${labelTilts[(itemIndex + i) % labelTilts.length]}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {group.group === 'Design' ? (
                <div className="mt-6 grid gap-4 lg:grid-cols-2" role="group" aria-label="Design tools">
                  {[
                    {
                      name: 'Figma',
                      description: 'UI/UX Design, Wireframes & Design Systems.',
                      href: 'https://www.figma.com/',
                      logo: '',
                    },
                    {
                      name: 'Canva',
                      description: 'Graphic Design, Presentations and Creative Visuals.',
                      href: 'https://www.canva.com/',
                      logo: '/canva-icon.svg',
                    },
                  ].map((tool) => (
                    <a
                      key={tool.name}
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-32 items-start gap-4 border border-[#34312f]/10 bg-[#fffaf1] p-4 shadow-[0_8px_18px_-14px_rgba(39,37,34,.5)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg] hover:shadow-[0_14px_24px_-14px_rgba(39,37,34,.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c604e] motion-reduce:transition-none motion-reduce:hover:transform-none"
                      aria-label={`${tool.name} official website (opens in a new tab)`}
                    >
                      <span className="grid size-12 shrink-0 place-items-center border border-[#e2dbd0] bg-white p-2">
                        {tool.name === 'Figma' ? (
                          <svg viewBox="0 0 38 57" width="24" height="36" aria-hidden="true">
                            <path d="M19 19H9.5a9.5 9.5 0 0 1 0-19H19v19Z" fill="#F24E1E" />
                            <path d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19V0Z" fill="#FF7262" />
                            <path d="M19 38H9.5a9.5 9.5 0 0 1 0-19H19v19Z" fill="#A259FF" />
                            <path d="M19 19h9.5a9.5 9.5 0 0 1 0 19H19V19Z" fill="#1ABCFE" />
                            <path d="M19 38H9.5a9.5 9.5 0 0 0 0 19H19V38Z" fill="#0ACF83" />
                          </svg>
                        ) : <Image src={tool.logo} alt="" width={32} height={32} unoptimized />}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-serif-display text-xl text-[#34312f]">{tool.name}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-[#625c55]">{tool.description}</span>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs text-[#8a5e4b]">Visit site <span aria-hidden="true">↗</span></span>
                      </span>
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Certifications ──────────────────────────────────────── */

function CertificationsContent({ showHeader = false }: { showHeader?: boolean }) {
  return (
    <div className="mx-auto max-w-6xl">
      {showHeader ? (
        <div className="reveal relative flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-hand text-xl !text-[#D9B7A5]">always learning</p>
            <h3 className="mt-2 font-serif-display text-3xl md:text-4xl">
              Little Things I&apos;ve Learned.
            </h3>
            <p className="mt-3 font-hand text-xl text-[#8a8580]">Certifications &amp; continuous learning.</p>
          </div>
          <span className="hidden rotate-6 font-hand text-3xl text-[#D9AEB2] md:block" aria-hidden="true">✦</span>
        </div>
      ) : null}

      {/* Cards grid */}
      <div className={`${showHeader ? 'mt-10' : ''} grid gap-8 sm:grid-cols-2 lg:grid-cols-3`}>
        {certifications.map((cert, i) => (
          <article
            key={cert.id}
            className={`cert-card paper-card paper-edge reveal relative p-6 md:p-8 ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
            style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
            aria-label={`${cert.course} certificate from ${cert.platform}`}
          >
            {/* Tape + clip decorations */}
            <span className="tape tape-pink -top-3 left-10 -rotate-2" aria-hidden="true" />
            <span className="paper-clip -right-2 -top-3" aria-hidden="true" />

            {/* Platform badge */}
            <div className="flex items-center justify-between">
              <span className="cert-platform-badge inline-flex items-center gap-1.5 border border-[#A9BBD0]/60 bg-[#e8eff7] px-2.5 py-1 font-hand text-sm text-[#3d5a73]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <circle cx="6" cy="6" r="5.25" stroke="#3d5a73" strokeWidth="1.1" />
                  <path d="M4 6.5 L5.5 8 L8.5 4.5" stroke="#3d5a73" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {cert.platform}
              </span>
              <span className="font-hand text-base text-[#8a8580]">{cert.date}</span>
            </div>

            {/* UX / design illustration */}
            <div className="cert-illustration mt-5 flex items-center justify-center" aria-hidden="true">
              <svg width="68" height="52" viewBox="0 0 68 52" fill="none" className="text-[#b77c64]">
                <rect x="2" y="2" width="64" height="42" rx="4" stroke="currentColor" strokeWidth="1.4" />
                <rect x="2" y="2" width="64" height="10" rx="4" fill="currentColor" fillOpacity="0.12" />
                <circle cx="9" cy="7" r="1.5" fill="currentColor" fillOpacity="0.5" />
                <circle cx="14" cy="7" r="1.5" fill="currentColor" fillOpacity="0.5" />
                <circle cx="19" cy="7" r="1.5" fill="currentColor" fillOpacity="0.5" />
                <rect x="10" y="18" width="28" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.3" />
                <rect x="10" y="23" width="20" height="2" rx="1" fill="currentColor" fillOpacity="0.2" />
                <rect x="10" y="27" width="24" height="2" rx="1" fill="currentColor" fillOpacity="0.2" />
                <line x1="34" y1="44" x2="34" y2="51" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
                <path d="M56 15 L57.2 18.5 L61 18.5 L58 20.5 L59 24 L56 22 L53 24 L54 20.5 L51 18.5 L54.8 18.5 Z" fill="currentColor" fillOpacity="0.35" />
              </svg>
            </div>

            {/* Issued by */}
            <p className="mt-4 font-hand text-base text-[#8a5e4b]">by {cert.issuedBy}</p>

            {/* Course title */}
            <h4 className="mt-1 font-serif-display text-xl leading-snug text-[#34312f] md:text-2xl">
              {cert.course}
            </h4>

            {/* Personal note */}
            <p className="mt-3 font-hand text-lg italic text-[#625c55]">{cert.note}</p>

            {/* Ruled line */}
            <div className="rule-soft mt-5" />

            {/* CTA */}
            <div className="mt-5">
              <a
                href={cert.verifyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-verify-link group inline-flex items-center gap-2 border-b border-[#34312f] pb-1 text-sm tracking-wide text-[#34312f] transition-colors hover:text-[#8a5e4b]"
              >
                View Certificate
                <svg width="13" height="13" viewBox="0 0 13 13" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M2 11 L11 2 M5 2 H11 V8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </article>
        ))}

        {/* "More coming" placeholder card */}
        <div className="cert-placeholder paper-edge reveal relative flex min-h-[300px] flex-col items-center justify-center gap-4 border border-dashed border-[#d5cabb] bg-[#faf6ef] p-8 text-center rotate-1" style={{ '--reveal-delay': `${certifications.length * 90}ms` } as React.CSSProperties}>
          <span className="flower-sticker scale-150" aria-hidden="true" />
          <p className="font-hand text-xl text-[#8a8580]">more little lessons on the way</p>
          <p className="text-xs uppercase tracking-[0.14em] text-[#b6a88f]">always learning</p>
        </div>
      </div>

      {/* Closing note */}
      <p className="reveal mt-10 font-hand text-xl text-[#8a8580]">
        Learning never stops, even when the certificates do. <span aria-hidden="true">✿</span>
      </p>
    </div>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 border-t border-[var(--line)] px-5 py-24 md:px-8 md:py-32">
      <CertificationsContent showHeader />
    </section>
  );
}

function ProjectCover({ slug, title, image, note, index }: { slug: string; title: string; image: string; note: string; index: number }) {
  return (
    <div className={`project-visual paper-card paper-edge relative overflow-visible project-background-${index % 4}`}>
      <span className="tape tape-pink left-8 -top-3 -rotate-2" aria-hidden="true" />
      <a href={`/projects/${slug}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#9c604e]" aria-label={`Open the ${title} case study`}>
        <div className={`project-cover project-background-${index % 4} relative aspect-[16/10] w-full overflow-hidden`}>
          <Image
            src={image}
            alt={`${title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-contain p-2"
          />
        </div>
      </a>
      <p className="border-t border-[var(--line)] bg-white px-4 py-2.5 font-hand text-base text-neutral-600">{note}</p>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-white/15 bg-[#fbf8f2] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-2xl">
          <SectionLabel>chapter one: selected work</SectionLabel>
          <h2 className="mt-3 font-serif-display text-4xl text-neutral-900 md:text-5xl">Selected Work</h2>
          <p className="mt-3 leading-relaxed text-neutral-600">
            Three projects across UI/UX design, product research, data, and web development, starting with my featured case study.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {projects.map((project, i) => (
            <article
              key={project.number}
              className={`reveal grid items-center gap-8 border-b border-white/15 pb-12 last:border-b-0 md:grid-cols-12 md:gap-10 ${
                i === 0 ? 'border border-[#E9D18E]/25 bg-[#1d1a17]/70 p-5 md:p-8' : ''
              }`}
              style={{ '--reveal-delay': `${i * 60}ms` } as React.CSSProperties}
            >
              <div className={`${i % 2 === 1 ? 'md:order-2' : ''} md:col-span-7`}>
                <ProjectCover slug={project.slug} title={project.title} image={project.coverImage} note={project.coverNote} index={i} />
              </div>
              <div className={`${i % 2 === 1 ? 'md:order-1' : ''} md:col-span-5`}>
                <ProjectBody project={project} index={i} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


function ProjectBody({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const tagTones = ['bg-[#F5EFE5]', 'bg-[#E9D18E]', 'bg-[#A9BBD0]', 'bg-[#D9AEB2]'] as const;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-hand text-2xl text-[#d5cab6]">{project.number}</span>
        <span className="border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs tracking-wide text-[#D9B7A5]">
          {project.category}
        </span>
        {project.timeline ? (
          <span className="text-xs text-[#a59b8f]">{project.timeline}</span>
        ) : null}
        {index === 0 ? (
          <span className="border border-[#E9D18E]/40 bg-[#E9D18E]/15 px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
            Featured
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 font-serif-display text-2xl leading-snug text-neutral-900 md:text-3xl">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">{project.description}</p>
      <p className="mt-3 border-l-2 border-[#e8dfd2]/40 pl-3.5 text-sm leading-relaxed text-neutral-500">
        <span className="font-hand text-base text-[#D9B7A5]">my contribution: </span>
        {project.contribution}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Tools used in ${project.title}`}>
        {project.tags.map((tag) => (
          <li key={tag} className={`border border-[#34312f]/10 px-2.5 py-1 text-xs text-[#34312f] ${tagTones[(index + project.tags.indexOf(tag)) % tagTones.length]}`}>
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={`/projects/${project.slug}`}
          className="group inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-4 py-2 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#f5efe5]"
        >
          Explore Case Study
          <svg width="16" height="16" viewBox="0 0 16 16" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
            <path d="M2 8 H13 M9 3 L14 8 L9 13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 border-b border-[#e6c7a8]/60 pb-1 text-sm tracking-wide !text-[#e6c7a8] transition-colors hover:border-[#E9D18E] hover:!text-[#E9D18E]"
          >
            {project.linkLabel ?? 'View project'}
            <svg width="16" height="16" viewBox="0 0 16 16" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
              <path d="M2 8 H13 M9 3 L14 8 L9 13" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}

function ResumeCard({ showLearningLinks = false }: { showLearningLinks?: boolean }) {
  return (
    <div className="resume-paper paper-card paper-edge mt-12 overflow-hidden">
      <div className="relative border-b border-[var(--line)] px-7 py-10 md:px-12">
        <span className="tape -top-3 left-14 -rotate-3" aria-hidden="true" />
        <span className="paper-clip -right-3 top-5" aria-hidden="true" />
        <span className="resume-stamp">UX/UI CV · 2026</span>
        <div className="text-center">
          <p className="font-hand text-lg text-[#665e56]">Junior UX/UI Designer · Product Design · Interaction Design</p>
          <h3 className="mt-2 font-serif-display text-4xl text-neutral-900 md:text-5xl">{profile.name}</h3>
          <p className="mt-3 text-sm text-neutral-700">
            {profile.email} · {profile.phone} · {profile.location}
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            {profile.github.replace('https://', '')} · {profile.linkedin.replace('https://www.', '')}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-[170px_1fr]">
        <aside className="resume-index border-b border-[var(--line)] bg-[#fbf8f2] p-6 md:border-b-0 md:border-r md:p-7">
          <p className="font-hand text-lg text-[#665e56]">contents</p>
          <nav className="mt-4 space-y-3 text-sm" aria-label="Resume sections">
            <a href="#resume-summary" className="resume-index-link resume-index-yellow">Summary</a>
            <a href="#resume-projects" className="resume-index-link resume-index-blue">Design Work</a>
            <a href="#resume-experience" className="resume-index-link resume-index-orange">Internships</a>
            <a href="#resume-education" className="resume-index-link resume-index-terracotta">Education</a>
            <a href="#achievements" className="resume-index-link resume-index-yellow">Achievements</a>
            <a href="#activities" className="resume-index-link resume-index-blue">Activities</a>
            {showLearningLinks ? (
              <>
                <a href="#certifications" className="resume-index-link resume-index-terracotta">Certifications</a>
                <a href="#currently" className="resume-index-link resume-index-orange">Currently</a>
              </>
            ) : null}
          </nav>
          <p className="mt-10 rotate-[-4deg] font-hand text-base text-[#766c62]">printed with a little hope</p>
        </aside>

        <div className="resume-body px-7 py-8 md:px-12 md:py-10">
          <p className="mb-2 font-hand text-lg text-[#665e56]">a quick index of my design work, internships and education</p>

          <section id="resume-summary" className="resume-section resume-section-yellow reveal border-b border-[var(--line)] pb-8 pt-6">
            <h4 className="flex items-center gap-3 font-hand text-xl uppercase tracking-widest text-[#665e56]">
              <span aria-hidden="true" className="resume-section-mark" />
              Summary &amp; Core Focus
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              Engineering graduate (B.Tech ENTC, Diploma in IT) transitioning into UX/UI and Product Design. Experienced in mapping user flows, wireframing, building design systems and designing multi-role web interfaces in Figma and Google Stitch, supported by internship experience in frontend web development (Next.js, TypeScript, Tailwind CSS) and data analysis (Python, SQL, Excel).
            </p>
          </section>

          <ResumeBlock
            id="resume-projects"
            title="Selected UX/UI Projects"
            accent="blue"
            items={[
              {
                title: 'AI Recruiter Voice Agent · Academic Team Project (4 Members)',
                place: 'UI/UX Designer & Researcher | Product Development',
                detail: 'Created secondary research synthesis, system and user flows, paper sketches, wireframes, design system, 7 retrospective 1440px Figma screens and frontend UI.',
              },
              {
                title: 'NextGen School (LMS) · Multi-Role Web Platform',
                place: 'UI Designer & Frontend Developer | User Flow Design',
                detail: 'Designed role-separated user flows and visual hierarchy for Student, Teacher, Institution and Admin portals, and built interactive Next.js frontend screens.',
              },
              {
                title: 'Smart Biomedical Waste Management System (BioTrack)',
                place: 'UX/UI Design Case Study · Academic Project & Retrospective Stitch Redesign',
                detail: 'Created retrospective system/user flows, 8 low-fidelity wireframes, 8 high-fidelity screens (including a proposed mobile driver QR scanner) and a clinical design system in Google Stitch.',
              },
            ]}
          />

          <ResumeBlock id="resume-experience" title="Internships" items={resume.experience} accent="orange" />
          <ResumeBlock id="resume-education" title="Education" items={resume.education} accent="terracotta" last />
        </div>
      </div>
    </div>
  );
}

function AchievementsContent({ embedded = false }: { embedded?: boolean }) {
  return (
    <div id="activities" className={embedded ? 'scroll-mt-24 pt-16' : 'mx-auto max-w-5xl'}>
      <div className="reveal max-w-2xl">
        <p className="theme-accent font-hand text-xl">beyond the classroom</p>
        <h3 className="mt-2 font-serif-display text-3xl md:text-4xl">Achievements &amp; extracurricular activities</h3>
        <p className="mt-3 leading-relaxed text-neutral-600">A few milestones, teams and communities that have shaped my journey.</p>
      </div>
      <div className="resume-paper paper-card paper-edge mt-8 grid gap-8 overflow-hidden p-7 md:grid-cols-2 md:p-12">
        <ResumeBlock id="achievements" title="Achievements" items={achievements} accent="yellow" last />
        <ResumeBlock id="activities-list" title="Extracurricular activities" items={extracurricularActivities} accent="blue" last />
      </div>
    </div>
  );
}

export function ExperienceAndEducation() {
  return (
    <section id="resume" className="theme-divider scroll-mt-24 border-t px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl space-y-14">
        <div>
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>chapter four: experience &amp; education</SectionLabel>
              <h2 className="mt-3 font-serif-display text-4xl md:text-5xl">Experience &amp; Education</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/Tanvi_Bhadane_UX_UI_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-[var(--line)] bg-white px-4 py-3 text-sm tracking-wide !text-neutral-800 transition-colors hover:border-[#c8684e] hover:bg-[#fff9f4]"
              >
                View UX/UI PDF
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href="/Tanvi_Bhadane_UX_UI_Resume.pdf"
                download="Tanvi-Bhadane-UX-UI-Resume.pdf"
                className="group inline-flex min-h-11 items-center gap-3 border border-[#34312f]/20 bg-[#E9D18E] px-5 py-3 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors duration-300 hover:bg-[#D9B7A5]"
              >
                Download UX/UI Resume
                <svg width="15" height="15" viewBox="0 0 15 15" className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true">
                  <path d="M7.5 1 V10 M3 6.5 L7.5 11 L12 6.5 M2 13.5 H13" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <ResumeCard />
          <p className="reveal mt-4 text-center font-hand text-lg text-neutral-400">
            the full, formal version of me
          </p>
        </div>

        <AchievementsContent embedded />
      </div>
    </section>
  );
}

export function CertificationsAndLearning() {
  return (
    <section id="certifications" className="theme-divider scroll-mt-24 border-t px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl space-y-14">
        <div>
          <div className="reveal relative flex flex-wrap items-end justify-between gap-5">
            <div>
              <SectionLabel>chapter five: certifications &amp; learning</SectionLabel>
              <h2 className="mt-3 font-serif-display text-4xl md:text-5xl">Certifications &amp; Learning</h2>
              <p className="mt-3 font-hand text-xl text-[#8a8580]">Certifications, continuous study, and what I&apos;m exploring right now.</p>
            </div>
            <span className="hidden rotate-6 font-hand text-3xl text-[#D9AEB2] md:block" aria-hidden="true">✦</span>
          </div>

          <div className="mt-10">
            <CertificationsContent />
          </div>
        </div>

        <CurrentlyContent embedded />
      </div>
    </section>
  );
}

export function ExperienceEducationLearning() {
  return <ExperienceAndEducation />;
}

export function Resume() {
  return (
    <section id="resume" className="scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>chapter four: on paper</SectionLabel>
            <h2 className="mt-3 font-serif-display text-4xl text-neutral-900 md:text-5xl">My journey, so far</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/Tanvi_Bhadane_CV_(2).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--line)] bg-white px-4 py-3 text-sm tracking-wide text-neutral-800 transition-colors hover:border-[#c8684e] hover:bg-[#fff9f4]"
            >
              View printed PDF
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href="/Tanvi_Bhadane_CV_(2).pdf"
              download="Tanvi-Bhadane-CV.pdf"
              className="group inline-flex items-center gap-3 bg-neutral-900 px-5 py-3 text-sm tracking-wide text-white transition-colors duration-300 hover:bg-[#8a7a5c]"
            >
              Download PDF
              <svg width="15" height="15" viewBox="0 0 15 15" className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true">
                <path d="M7.5 1 V10 M3 6.5 L7.5 11 L12 6.5 M2 13.5 H13" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <ResumeCard />
        <p className="reveal mt-4 text-center font-hand text-lg text-neutral-400">
          the full, formal version of me
        </p>
      </div>
    </section>
  );
}

export function AchievementsAndActivities() {
  return (
    <section className="scroll-mt-24 border-t border-[var(--line)] bg-[#fbf8f2] px-5 py-24 md:px-8 md:py-32">
      <AchievementsContent />
    </section>
  );
}

function ResumeBlock({
  id,
  title,
  items,
  accent,
  last,
}: {
  id: string;
  title: string;
  items: { title: string; place: string; detail: string; link?: string; linkLabel?: string }[];
  accent: 'terracotta' | 'orange' | 'blue' | 'yellow';
  last?: boolean;
}) {
  return (
    <section id={id} className={`resume-section resume-section-${accent} reveal pt-8 ${last ? '' : 'border-b border-[var(--line)] pb-8'}`}>
      <h4 className="flex items-center gap-3 font-hand text-xl uppercase tracking-widest text-[#8a8580]">
        <span aria-hidden="true" className="resume-section-mark" />
        {title}
      </h4>
      <ul className="mt-4 space-y-5">
        {items.map((item) => (
          <li key={item.title + item.place}>
            <p className="font-medium text-neutral-900">{item.title}</p>
            <p className="text-sm text-neutral-600">{item.place}</p>
            {item.detail ? <p className="mt-0.5 text-sm leading-relaxed text-neutral-500">{item.detail}</p> : null}
            {item.link ? (
              <a className="mt-2 inline-flex items-center gap-1 border-b border-neutral-700 pb-0.5 text-xs text-neutral-700 hover:text-[#a9523d]" href={item.link} target="_blank" rel="noopener noreferrer">
                {item.linkLabel ?? 'View details'} <span aria-hidden="true">↗</span><span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function Contact() {
  const phoneDigits = profile.phone.replace(/\D/g, '');
  const phoneHref = `tel:+${phoneDigits}`;
  const whatsappHref = `https://wa.me/${phoneDigits}`;

  return (
    <section id="contact" className="scroll-mt-24 border-t border-[var(--line)] bg-[#fbf8f2] px-5 pb-16 pt-24 md:px-8 md:pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal font-hand text-2xl text-neutral-500">the last page (for now)</p>
        <h2 className="reveal mt-4 font-serif-display text-4xl leading-tight text-neutral-900 md:text-6xl">
          {contact.heading}
        </h2>
        <p className="reveal mt-6 text-lg leading-relaxed text-neutral-600">{contact.intro}</p>

        <div className="reveal mt-12 grid gap-5 text-left sm:grid-cols-2">
          <a
            href={`mailto:${profile.email}`}
            className="contact-card paper-card paper-edge group relative block bg-[#F5EFE5] p-6 sm:col-span-2 -rotate-1 transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e] motion-reduce:transition-none"
          >
            <span className="tape tape-pink -top-3 left-8 -rotate-2" aria-hidden="true" />
            <svg width="56" height="40" viewBox="0 0 56 40" fill="none" aria-hidden="true" className="text-[#b77c64]">
              <rect x="1" y="1" width="54" height="38" rx="3" stroke="currentColor" strokeWidth="1.4" fill="#fffaf1" />
              <path d="M2 3 L28 22 L54 3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            <span className="mt-5 block font-hand text-lg text-[#8a5e4b]">the quickest way</span>
            <span className="mt-1 block font-serif-display text-2xl text-neutral-900">Email Me</span>
            <span className="mt-2 block break-all text-sm text-neutral-600">{profile.email}</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card paper-card paper-edge group relative block bg-[#E9EFF6] p-6 rotate-1 transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e] motion-reduce:transition-none"
          >
            <span className="paper-clip -right-2 -top-3" aria-hidden="true" />
            <span className="flex items-center gap-2 font-hand text-lg text-[#3d5a73]">
              <LinkedInIcon className="size-5 shrink-0" />
              a professional note
            </span>
            <span className="mt-6 block font-serif-display text-2xl text-neutral-900">Connect on LinkedIn</span>
            <span className="mt-2 block break-all text-sm text-neutral-600">{profile.linkedin.replace('https://www.', '')}</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card paper-card paper-edge group relative block bg-[#FFF3DF] p-6 -rotate-1 transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e] motion-reduce:transition-none"
          >
            <span className="tape -top-3 left-10 rotate-3" aria-hidden="true" />
            <span className="block font-hand text-lg text-[#8a5e4b]">a little code</span>
            <span className="mt-6 block font-serif-display text-2xl text-neutral-900">Explore My GitHub</span>
            <span className="mt-2 block break-all text-sm text-neutral-600">{profile.github.replace('https://', '')}</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          {profile.phone ? (
            <div className="contact-card paper-card paper-edge relative bg-[#EAF3EC] p-6 sm:col-span-2 rotate-[0.4deg] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none">
              <span className="tape tape-pink -top-3 right-10 rotate-2" aria-hidden="true" />
              <span className="block font-serif-display text-2xl text-neutral-900">Call / WhatsApp Me</span>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={phoneHref}
                  className="inline-flex min-h-11 items-center text-lg text-neutral-900 underline decoration-[#b77c64] underline-offset-4 transition-colors hover:text-[#9c604e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e]"
                >
                  {profile.phone}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center border border-[#34312f]/25 bg-[#fffaf1] px-5 py-3 text-sm font-medium tracking-wide text-[#34312f] transition-colors hover:bg-[#E9D18E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e]"
                >
                  WhatsApp me
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          ) : null}
        </div>

        <p className="reveal mt-10 flex flex-wrap items-center justify-center gap-2 text-sm text-[#d5cec5]">
          <span>Portfolio:</span>
          <a
            href="https://v0-tanvi-bhadane.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="paper-edge inline-flex items-center gap-1.5 border border-[#e2dbd0] bg-[#fffaf1] px-3 py-1 font-hand text-base text-[#34312f] transition-colors"
          >
            v0-tanvi-bhadane.vercel.app
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <p className="reveal mt-10 font-hand text-2xl text-neutral-500">{contact.closingNote}</p>
        <p className="reveal mt-2 font-hand text-2xl text-[#34312f]">Tanvi ♡</p>
        <p className="reveal journal-signoff mt-10 font-hand text-xl text-[#a9523d]">Made with curiosity and a little chai. ♡</p>
      </div>
    </section>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center border border-[var(--line)] bg-white/95 text-neutral-600 shadow-sm transition-all duration-500 hover:text-neutral-900 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true">
        <path d="M7.5 13 V3 M3 7.5 L7.5 3 L12 7.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
