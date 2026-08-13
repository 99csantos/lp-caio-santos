const waPhone = "5511991518804";

export const waLink = `https://api.whatsapp.com/send?phone=${waPhone}`;

/** Abre o WhatsApp com a mensagem já digitada, pronta pro visitante enviar. */
export function waLinkWithMessage(message: string) {
  return `${waLink}&text=${encodeURIComponent(message)}`;
}

export const contactEmail = "csantos@excelleredigital.com.br";

// ID do vídeo do YouTube pra VSL do hero (a parte depois de "v=" na URL, ou no link de compartilhar).
// Deixe vazio pra manter o placeholder até o vídeo estar no ar como "não listado".
export const heroVideoId = "r97HwpXIOIs";

// Logos do carrossel infinito. `scale` limita o tamanho de marcas que ficam
// visualmente maiores que as outras no mesmo espaço.
export const logos: { name: string; img: string; scale?: string }[] = [
  { name: "Quanthor", img: "/logos/quanthor.png" },
  { name: "Via Spe", img: "/logos/via-spe.png" },
  { name: "Cris", img: "/logos/cris-dark.png", scale: "68%" },
  { name: "CW Media", img: "/logos/ca-media-dark.png", scale: "68%" },
  { name: "Rute Crespo", img: "/logos/rute-crespo-dark.png" },
  { name: "Contém Brownie", img: "/logos/contem-brownie.png" },
  { name: "Beauty Sis", img: "/logos/beauty-sis-pink.png" },
  { name: "PizzArt's", img: "/logos/pizzarts.png" },
  { name: "Movimento 024", img: "/logos/movimento-024.png" },
  { name: "Metodista Livre", img: "/logos/metodista-livre.webp" },
  { name: "Grupo DS Mota", img: "/logos/ds-mota.png" },
  { name: "Erica Nogueira", img: "/logos/erica-nogueira-dark.png" },
  { name: "Sossego da Pampulha", img: "/logos/sossego-pampulha.png" },
  { name: "MakeOne", img: "/logos/makeone-dark.svg" },
  { name: "Ministério Oásis", img: "/logos/oasis-dark.png" },
  { name: "Wanderley Arquiteto", img: "/logos/wanderley-arquiteto.png" },
  { name: "Accordous", img: "/logos/accordous.png" },
  { name: "Nuv Arquitetura", img: "/logos/nuv-arquitetura-dark.png", scale: "68%" },
];

export type SocialCase = {
  tag: string;
  title: string;
  /** Resultado principal: o número que carrega o card. */
  headline: { value: string; label: string };
  /** Uma frase de consequência. Não deve competir com o headline. */
  text: string;
  stats: { value: string; label: string }[];
  badge?: string;
  quote?: string;
  quoteAuthor?: string;
};

export const socialCases: SocialCase[] = [
  {
    tag: "Hospitalidade · Aquisição",
    title: "Case Pousadas em BH",
    headline: { value: "+100", label: "conversas geradas" },
    text: "A procura cresceu tão rápido que a operação precisou reorganizar a central de reservas.",
    stats: [
      { value: "+100", label: "conversas geradas" },
      { value: "Demanda", label: "aumento rápido" },
      { value: "Operação", label: "precisou reestruturar" },
    ],
    quote: "Não achei que o resultado seria assim tão rápido.",
    quoteAuthor: "Claudio, Gestor de Pousadas",
  },
  {
    tag: "Igreja · Posicionamento",
    title: "Case Igreja",
    headline: { value: "44,9 mil", label: "visualizações orgânicas" },
    text: "Uma presença digital mais ativa gerou alcance e interação sem investimento em mídia.",
    stats: [
      { value: "44,9 mil", label: "visualizações" },
      { value: "6,8 mil", label: "pessoas alcançadas" },
      { value: "1,6 mil", label: "interações" },
    ],
    badge: "100% orgânico",
  },
  {
    tag: "Conteúdo · Eventos",
    title: "Case de Eventos por Temporada",
    headline: { value: "119,5 mil", label: "visualizações orgânicas" },
    text: "Uma estratégia recorrente de conteúdo transformou eventos sazonais em uma fonte contínua de alcance e engajamento.",
    stats: [
      { value: "119,5 mil", label: "visualizações" },
      { value: "3,6 mil", label: "interações" },
      { value: "+228%", label: "alcance orgânico" },
    ],
    badge: "R$ 0 em mídia paga",
  },
];

export const mapSecondary = [
  {
    title: "Site que converte",
    desc: "não só impressiona: conduz o visitante até o próximo passo. Copy de conversão, design, analytics e integrações.",
  },
  {
    title: "Posicionamento e presença",
    desc: "pra você ser lembrado antes de precisar vender, gerando demanda antes mesmo do anúncio.",
  },
  {
    title: "Funil",
    desc: "a jornada do primeiro contato até a venda, pra parar de perder lead no meio do caminho.",
  },
  {
    title: "IA sob demanda",
    desc: "automações que eliminam o trabalho repetitivo da operação.",
  },
];

export const qualifyYes = [
  "Você vende algo com ticket que justifica investir em aquisição.",
  "Depende demais de indicação e quer previsibilidade.",
  "Já tentou tráfego solto e se frustrou — porque faltava o resto do motor.",
  "Quer alguém que pense o negócio, não só ligue campanha.",
  "Está pronto pra crescer e tem operação pra atender a demanda que vamos gerar.",
];

export const qualifyNo = [
  "Procura o fornecedor mais barato, não o que dá resultado.",
  'Quer "postar bonito" sem ligar pra venda.',
  "Espera milagre em uma semana, sem método nem otimização.",
  "Não quer investir em mídia de forma alguma.",
];

export const cases = [
  {
    tag: "Aquisição",
    title: "Pousadas em BH",
    body: "Desafio: criar demanda além da indicação. Resultado: +100 conversas geradas e uma central de reservas que precisou ser reestruturada pra absorver o volume.",
  },
  {
    tag: "Posicionamento",
    title: "Igreja Metodista Livre",
    body: "44,9 mil visualizações · 6,8 mil pessoas alcançadas · 1,6 mil interações — 100% orgânico, sem um real em mídia.",
  },
  {
    tag: "Posicionamento",
    title: "Presença do zero",
    body: "119,5 mil visualizações · +228% de alcance orgânico · R$0 em mídia paga — cerca de 70 publicações em sete meses viraram uma operação recorrente de conteúdo.",
  },
];

export const faqData = [
  {
    q: "Já tentei tráfego e não deu certo.",
    a: "Quase sempre é anúncio sem site que converte e sem presença que sustenta confiança. É exatamente o que o motor resolve: o sistema completo, não só o combustível.",
  },
  {
    q: "Vocês entram só no tráfego ou também no site e nas redes?",
    a: "Tráfego é a frente principal. Site e presença entram junto quando sua operação ainda não tem essa base pronta — e as demais frentes entram sob medida, conforme o diagnóstico apontar.",
  },
  {
    q: "Funciona pro meu tipo de negócio?",
    a: "Se você vende algo com ticket que justifique investir em aquisição, sim. E o diagnóstico gratuito confirma isso antes de você gastar um real.",
  },
  {
    q: "O diagnóstico é mesmo gratuito? Qual a pegadinha?",
    a: "Nenhuma. Você me conta sua operação, eu te falo se faz sentido investir em tráfego agora e como. Valores, só depois — e só se fizer sentido seguir.",
  },
  {
    q: "Por que começar pelo diagnóstico em vez de já contratar?",
    a: "Porque atira certo. Você sai sabendo onde está o vazamento do seu funil, mesmo que a gente não feche nada. É valor antes de compromisso.",
  },
  {
    q: "Quanto tempo até ver resultado?",
    a: "Depende da sua operação e do ponto de partida — por isso o diagnóstico vem primeiro. Nos cases de aquisição, os primeiros resultados apareceram rápido; um cliente inclusive não esperava ser tão rápido.",
  },
  {
    q: "Preciso ter site e redes prontos pra começar?",
    a: "Não. Se faltar base, a gente monta junto. O motor se adapta ao que você já tem.",
  },
];
