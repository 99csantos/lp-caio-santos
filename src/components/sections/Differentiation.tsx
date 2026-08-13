import Image from "next/image";

export default function Differentiation() {
  return (
    <section className="px-6 py-[88px]">
      <div className="mx-auto max-w-[680px] text-center">
        <h2 className="mb-6 text-[26px] font-extrabold tracking-tight sm:text-[30px]">
          A diferença: aqui, quem pensa a estratégia
          <br />é quem <span className="accent">atende</span> você.
        </h2>

        <p className="mb-10 text-[17px] leading-[1.7] text-ink-600">
          Na maioria das agências, você contrata uma <b>estrutura cheia de camadas</b> e, no fim, é
          atendido por quem só executa tarefas. <b>Ninguém pensa no seu negócio</b>.
          <br />
          Pensam na próxima entrega da lista. Aqui é o contrário.
          <br />
          <br />
          <b className="text-brand-700">
            Eu entro no negócio, penso a estratégia e acompanho a execução.
          </b>{" "}
          Sem SDR, sem &quot;gerente de contas&quot; que repassa recado, sem telefone sem fio.
        </p>

        <figure className="m-0 mx-auto flex max-w-[420px] flex-col items-center gap-5">
          {/* Print real da conversa em 853x1844: resolução sobrando pra exibir
              grande sem perder nitidez no texto das mensagens. */}
          <Image
            src="/depoimento-claudio.png"
            alt="Print da conversa no WhatsApp com Claudio, gestor de pousadas: 'Estamos com muita procura nas duas Pousadas, não achei que o resultado seria assim tão rápido' e 'Como te disse, não imaginei que a repercussão e o retorno fosse ser assim tão imediato'"
            width={853}
            height={1844}
            quality={90}
            sizes="(max-width: 640px) 90vw, 420px"
            className="h-auto w-full rounded-2xl"
          />
          <figcaption className="flex flex-col gap-1">
            <p className="m-0 text-[19px] font-semibold text-ink-900 italic">
              &quot;Não achei que o resultado seria assim tão rápido.&quot;
            </p>
            <p className="m-0 text-sm text-ink-200">— Claudio, gestor de pousadas</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
