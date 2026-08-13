"use client";

import { useLeadForm } from "@/components/lead-form/LeadFormProvider";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function StickyCtaBar() {
  const { open } = useLeadForm();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 hidden justify-center border-t border-neutral-200 bg-white px-5 py-3.5 max-[760px]:flex">
      <button
        onClick={() => open("sticky-mobile")}
        className="flex w-full max-w-[420px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-500 py-3.5 text-[15px] font-bold text-white hover:bg-brand-600"
      >
        Quero meu diagnóstico gratuito
        <WhatsAppIcon />
      </button>
    </div>
  );
}
