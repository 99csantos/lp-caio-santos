import LogosMarquee from "@/components/sections/LogosMarquee";
import { socialCases } from "@/lib/content";

export default function SocialProof() {
  return (
    <section className="px-6 py-20">
      <LogosMarquee />

      <div className="mx-auto max-w-[1140px] text-center">
        <h2 className="mb-12 text-[26px] font-extrabold tracking-tight sm:text-[28px]">
          Não prometemos, provamos.
          <br />
          Resultados que já entregamos.
        </h2>

        <div className="grid grid-cols-1 gap-6 text-left md:grid-cols-2 lg:grid-cols-3">
          {socialCases.map((c) => (
            <article
              key={c.title}
              className="flex h-full flex-col rounded-[20px] border border-neutral-100 bg-white p-8 shadow-[0_2px_4px_-2px_rgba(22,27,31,0.04),0_16px_40px_-16px_rgba(22,27,31,0.12)]"
            >
              <p className="m-0 text-[11px] font-bold tracking-[0.08em] text-brand-700 uppercase">
                {c.tag}
              </p>

              {/* min-h alinha os números entre os cards, mesmo com títulos de
                  1 ou 2 linhas. */}
              <h3 className="m-0 mt-4 min-h-[54px] text-[22px] leading-tight font-extrabold text-ink-900">
                {c.title}
              </h3>

              <hr className="my-6 border-0 border-t border-neutral-100" />

              {/* Resultado principal — o elemento que carrega o card. */}
              <p className="m-0 text-[56px] leading-[0.95] font-extrabold tracking-tight text-brand-700">
                {c.headline.value}
              </p>
              <p className="m-0 mt-3 text-[19px] leading-snug font-bold text-ink-900">
                {c.headline.label}
              </p>

              <p className="m-0 mt-4 min-h-[98px] text-[15px] leading-relaxed text-ink-400">
                {c.text}
              </p>

              <div className="mt-2 grid grid-cols-3 gap-4">
                {c.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[15px] leading-tight font-bold text-ink-900">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[13px] leading-tight text-ink-200">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* mt-auto encosta a prova no rodapé; o min-h iguala a altura do
                  depoimento e do selo, pra linha divisória cair no mesmo ponto
                  nos três cards. */}
              <div className="mt-auto min-h-[92px] border-t border-neutral-100 pt-6">
                {c.quote ? (
                  <figure className="m-0 flex gap-3">
                    <span
                      aria-hidden="true"
                      className="font-accent text-[34px] leading-none text-brand-500/45"
                    >
                      &ldquo;
                    </span>
                    <div>
                      <blockquote className="m-0 text-[15px] leading-snug text-ink-800 italic">
                        {c.quote}
                      </blockquote>
                      <figcaption className="mt-2 text-[13px] text-ink-200">
                        — {c.quoteAuthor}
                      </figcaption>
                    </div>
                  </figure>
                ) : (
                  <span className="inline-flex rounded-full border border-brand-500 px-4 py-2 text-[11px] font-bold tracking-[0.08em] text-brand-700 uppercase">
                    {c.badge}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
