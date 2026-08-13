import Image from "next/image";
import CtaButton from "@/components/CtaButton";

const steps = [
  "Você me conta sua operação: oferta, ticket, público, momento.",
  "Eu analiso o cenário e te mostro como estruturaria o MAP pro seu negócio.",
  "Você sai sabendo onde está o buraco no seu funil — o que corrigir primeiro.",
  "Se fizer encaixe dos dois lados, seguimos. Se não, você sai com clareza mesmo assim.",
];

export default function Offer() {
  return (
    <section className="bg-neutral-25 px-6 py-[88px]">
      <div className="mx-auto max-w-[680px]">
        <h2 className="mb-4 text-center text-[26px] font-extrabold tracking-tight sm:text-[32px]">
          Antes de gastar R$1 em mídia, descubra onde está o{" "}
          <span className="accent">vazamento</span>.
        </h2>
        <p className="mb-9 text-center text-[17px] leading-relaxed text-ink-400">
          O primeiro passo não é uma proposta.
          <br />É um diagnóstico gratuito de 60 minutos, direto comigo.
        </p>

        <Image
          src="/map-excellere.png"
          alt="O motor de aquisição em funcionamento: campanha ativa gerando impressões e cliques, lead capturado no site, conversa respondida em 1 minuto, oportunidade qualificada e venda fechada — com custo por lead, ROI e faturamento medidos"
          width={1402}
          height={1122}
          priority={false}
          sizes="(max-width: 680px) 100vw, 680px"
          className="mb-10 h-auto w-full rounded-[20px]"
        />

        <div className="mb-7 rounded-[20px] border border-neutral-200 bg-white p-8">
          <p className="mb-[18px] text-center text-[15px] font-bold text-ink-900">
            O que acontece na conversa
          </p>
          <div className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <div key={step} className="flex gap-3.5">
                <span className="flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full border-[1.5px] border-brand-500 text-[13px] font-bold text-brand-700">
                  {i + 1}
                </span>
                <span className="text-base leading-snug text-ink-600">{step}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 border-t border-neutral-150 pt-5 text-center text-[15px] leading-relaxed text-ink-400">
            Esse tipo de diagnóstico estratégico, feito por quem tem +8 anos de mercado,
            normalmente é o que você paga numa consultoria. Aqui ele é o ponto de partida.
            <br />
            <b>De graça, antes de qualquer compromisso.</b>
          </p>
        </div>

        <div className="mb-5 rounded-2xl border border-brand-300 bg-brand-100 px-7 py-6">
          <p className="m-0 text-center text-[15px] leading-relaxed text-ink-500">
            Risco zero, de verdade. Você não paga nada pra descobrir se faz sentido. Mesmo que a
            gente não feche nada depois, você sai da conversa com um mapa claro do que está
            travando suas vendas. É valor antes de compromisso, não o contrário.
          </p>
        </div>

        <p className="mb-8 text-center text-sm text-ink-200">
          Atendimento 1:1 comigo, sem equipe repassando recado.
          <br />
          Minha agenda de diagnósticos é naturalmente limitada por semana.
        </p>

        <div className="text-center">
          <CtaButton source="oferta">Quero meu diagnóstico gratuito agora</CtaButton>
          <p className="mt-3.5 text-sm text-ink-200">
            Call de 1 hora · Direto comigo · Sem SDR · Sem compromisso.
          </p>
        </div>
      </div>
    </section>
  );
}
