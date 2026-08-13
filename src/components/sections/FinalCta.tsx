import CtaButton from "@/components/CtaButton";

export default function FinalCta() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-[640px] text-center">
        <h2 className="mb-6 text-[26px] leading-[1.28] font-extrabold tracking-tight sm:text-[32px]">
          Você pode continuar esperando a próxima indicação cair. Ou construir a{" "}
          <span className="accent">máquina</span> que traz clientes toda semana.
        </h2>
        <p className="mb-3 text-[17px] leading-relaxed text-ink-600">
          Uma hora. Direto comigo. Sem custo, sem SDR, sem compromisso.
        </p>
        <p className="mb-9 text-[17px] leading-relaxed text-ink-600">
          No pior cenário, você sai com um mapa claro do que está travando suas vendas. No
          melhor, começa a construir o motor que faz seu negócio parar de depender de sorte.
        </p>
        <CtaButton source="cta-final">Quero agendar meu diagnóstico gratuito</CtaButton>
      </div>
    </section>
  );
}
