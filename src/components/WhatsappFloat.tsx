import { waLink } from "@/lib/content";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function WhatsappFloat() {
  return (
    <a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      className="fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.35)]"
      aria-label="Falar no WhatsApp"
    >
      <WhatsAppIcon className="h-7 w-7 text-white" />
    </a>
  );
}
