"use client";

import { useState } from "react";
import { faqData } from "@/lib/content";

export default function Faq({ multiOpen = false }: { multiOpen?: boolean }) {
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });

  function toggle(i: number) {
    setOpen((prev) => {
      const wasOpen = !!prev[i];
      const next = multiOpen ? { ...prev } : {};
      next[i] = !wasOpen;
      return next;
    });
  }

  return (
    <section className="bg-neutral-25 px-6 py-[88px]">
      <div className="mx-auto max-w-[680px]">
        <h2 className="mb-10 text-center text-[26px] font-extrabold tracking-tight sm:text-[30px]">
          Perguntas que você deve estar fazendo agora.
        </h2>
        <div className="flex flex-col gap-3">
          {faqData.map((item, i) => {
            const isOpen = !!open[i];
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-[22px] py-5 text-left text-base font-bold text-ink-900 hover:bg-neutral-25"
                >
                  <span>{item.q}</span>
                  <span className="flex-none text-xl font-normal text-brand-500">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-[22px] pb-5 text-[15px] leading-relaxed text-ink-400">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
