import CtaButton from "@/components/CtaButton";
import { mapSecondary } from "@/lib/content";

export default function Solution() {
  return (
    <section id="motor" className="bg-neutral-25 px-6 py-[88px]">
      <div className="mx-auto max-w-[700px]">
        <h2 className="mb-4 text-center text-[28px] font-extrabold tracking-tight sm:text-[34px]">
          O MAP: seu Motor de Aquisição <span className="accent">Previsível</span>.
        </h2>
        <p className="mb-11 text-center text-[17px] leading-relaxed text-ink-400">
          Você não precisa contratar cinco fornecedores soltos. Precisa de um sistema onde cada
          peça alimenta a próxima — com o tráfego no centro e o resto entrando sob medida,
          conforme sua operação pede.
        </p>

        <div className="mb-7 rounded-[20px] border-2 border-brand-500 bg-white p-7">
          <span className="mb-3.5 inline-block rounded-full bg-brand-200 px-3 py-1.5 text-xs font-bold tracking-wide text-brand-700 uppercase">
            Carro-chefe
          </span>
          <h3 className="mb-2 text-xl font-extrabold">Aquisição (tráfego pago)</h3>
          <p className="m-0 text-[16px] leading-relaxed text-ink-600">
            Meta Ads e Google Ads planejados, operados e otimizados pra transformar investimento
            em fluxo constante de oportunidades. Estratégia de campanha, criativos, testes e
            otimização contínua.
          </p>
        </div>

        <p className="mb-[18px] text-[15px] font-semibold text-ink-400">
          As frentes abaixo entram quando sua operação ainda não tem essa base pronta:
        </p>
        <div className="mb-10 flex flex-col gap-3.5">
          {mapSecondary.map((item) => (
            <div
              key={item.title}
              className="flex gap-3.5 rounded-2xl border border-neutral-200 bg-white px-5 py-[18px]"
            >
              <span className="flex-none text-base font-bold text-brand-500">→</span>
              <div>
                <div className="mb-1 text-base font-bold">{item.title}</div>
                <div className="text-[15px] leading-snug text-ink-400">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <CtaButton source="solucao">Quero montar meu motor de aquisição</CtaButton>
        </div>
      </div>
    </section>
  );
}
