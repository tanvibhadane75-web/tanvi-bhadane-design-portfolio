type ImagePlaceholderProps = {
  label: string;
  src?: string;
  aspectClassName?: string;
};

export function ImagePlaceholder({ label, src, aspectClassName = 'aspect-[4/3]' }: ImagePlaceholderProps) {
  if (src) {
    return (
      <div
        className={`${aspectClassName} overflow-hidden border border-[#b9a898] bg-[#fffaf1] transition-shadow duration-300 hover:shadow-[0_18px_30px_-22px_rgba(0,0,0,.7)]`}
      >
        <img src={src} alt={label} loading="lazy" className="h-full w-full object-contain p-2" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={`${aspectClassName} flex items-center justify-center border border-dashed border-[#b9a898] bg-[#fffaf1] p-6 text-center`}
    >
      <p className="font-hand text-lg leading-snug text-[#8a5e4b]">Image placeholder: {label}</p>
    </div>
  );
}
