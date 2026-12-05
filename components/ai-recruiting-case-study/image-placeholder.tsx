type ImagePlaceholderProps = {
  label: string;
  aspectClassName?: string;
};

export function ImagePlaceholder({ label, aspectClassName = 'aspect-[4/3]' }: ImagePlaceholderProps) {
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
