export default function ImageSlot({
  label,
  rounded = "rounded-2xl",
  className = "",
}: {
  label: string;
  rounded?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center border border-dashed border-neutral-200 bg-neutral-25 p-4 text-center text-[13px] leading-snug text-ink-200 ${rounded} ${className}`}
    >
      {label}
    </div>
  );
}
