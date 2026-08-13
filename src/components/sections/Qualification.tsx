import { qualifyNo, qualifyYes } from "@/lib/content";

export default function Qualification() {
  return (
    <section className="bg-neutral-25 px-6 py-[88px]">
      <div className="mx-auto max-w-[640px]">
        <h2 className="mb-11 text-center text-[26px] font-extrabold tracking-tight sm:text-[30px]">
          O MAP é pra você? Vamos ser honestos.
        </h2>

        <p className="mb-4 text-center text-base font-bold text-brand-700">É pra você se:</p>
        <div className="mb-9 flex flex-col gap-3">
          {qualifyYes.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white px-[18px] py-4"
            >
              <span className="mt-0.5 flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full bg-brand-500 text-xs text-white">
                ✓
              </span>
              <span className="text-base leading-snug text-ink-800">{item}</span>
            </div>
          ))}
        </div>

        <p className="mb-4 text-center text-base font-bold text-ink-400">Não é pra você se:</p>
        <div className="flex flex-col gap-3">
          {qualifyNo.map((item) => (
            <div key={item} className="flex items-start gap-3 px-[18px] py-4">
              <span className="mt-0.5 flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full bg-red-600 text-[11px] text-white">
                ✕
              </span>
              <span className="text-base leading-snug font-bold text-ink-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
