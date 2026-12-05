import Image from 'next/image';

const projectDetails = [
  { label: 'Project Type', value: 'Academic Team Project' },
  { label: 'Team Size', value: '4 Members' },
  { label: 'My Role', value: 'UI/UX Designer & Product Research' },
  { label: 'Additional Contribution', value: 'Frontend Development' },
  { label: 'Design Tool', value: 'Figma' },
];

export function CaseStudyHeader() {
  return (
    <header className="mt-10 flex flex-col gap-12">
      <div className="flex flex-col gap-8">
        <h1 className="font-serif-display text-5xl leading-tight text-[#f5efe5] md:text-7xl">AI Recruiter Voice Agent</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          Exploring a smarter way to approach initial candidate screening through AI-powered voice interviews.
        </p>
        <dl className="grid gap-x-8 gap-y-5 border-y border-white/15 py-7 sm:grid-cols-3">
          {projectDetails.map((item) => (
            <div key={item.label}>
              <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure className="flex flex-col gap-4">
        <div className="relative aspect-[7/5] w-full overflow-hidden border border-[#e2d9ce] bg-[#fffaf1] shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)]">
          <Image
            src="/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png"
            alt="Recruiter Dashboard screen of the AI Recruiter Voice Agent"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain p-3"
          />
        </div>
        <figcaption className="font-hand text-xl text-[#e6c7a8]">
          Recruiter Dashboard, the main starting point of the recruiter experience.
        </figcaption>
      </figure>
    </header>
  );
}
