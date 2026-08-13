"use client";

import { useLeadForm } from "@/components/lead-form/LeadFormProvider";

export default function CtaButton({
  source,
  children,
  className = "",
  size = "lg",
}: {
  source: string;
  children: React.ReactNode;
  className?: string;
  size?: "lg" | "md";
}) {
  const { open } = useLeadForm();

  const sizing =
    size === "lg"
      ? "px-9 py-[18px] text-[17px]"
      : "px-7 py-3.5 text-[15px]";

  return (
    <button
      onClick={() => open(source)}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 font-bold text-white shadow-[0_8px_20px_-8px_var(--color-brand-500)] hover:bg-brand-600 transition-colors ${sizing} ${className}`}
    >
      {children}
    </button>
  );
}
