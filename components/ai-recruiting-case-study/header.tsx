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
    <header className="mt-9 grid gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(280px,.95fr)] md:items-center">
      <div>
        <h1 className="font-serif-display text-4xl leading-tight text-[#f5efe5] md:text-6xl">AI Recruiter Voice Agent</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          Exploring a smarter way to approach initial candidate screening through AI-powered voice interviews.
        </p>
        <dl className="mt-8 grid gap-x-6 gap-y-4 border-y border-white/15 py-7 sm:grid-cols-2">
          {projectDetails.map((item) => (
            <div key={item.label}>
              <dt className="font-hand text-base text-[#D9B7A5]">{item.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure className="relative aspect-[4/3] overflow-hidden border border-[#e2d9ce] bg-[#f0e7db] p-3 shadow-[0_12px_24px_-20px_rgba(39,37,34,.5)]">
        <Image
          src="/project-covers/ai-recruiting.png"
          alt="AI Recruiter Voice Agent project cover"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-contain p-3"
        />
      </figure>
    </header>
  );
}
