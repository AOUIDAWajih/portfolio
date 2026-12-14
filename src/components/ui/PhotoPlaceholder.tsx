// Emplacement de photo en attendant le portrait : silhouette neutre, même encombrement que l'image.
export default function PhotoPlaceholder({
  className = "",
  label = "Photo coming soon",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-end justify-center overflow-hidden rounded-[28px] border border-dashed border-[#26352A]/25 bg-gradient-to-b from-[#26352A]/[0.04] to-[#26352A]/[0.14] ${className}`}
    >
      <svg viewBox="0 0 200 240" className="h-[88%] w-[78%] text-[#26352A]/20" fill="currentColor" aria-hidden="true">
        <circle cx="100" cy="82" r="46" />
        <path d="M10 240c0-62 40-96 90-96s90 34 90 96z" />
      </svg>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#26352A]/60">
        {label}
      </span>
    </div>
  );
}
