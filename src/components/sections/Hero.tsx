import CtaButton from "@/components/CtaButton";
import ImageSlot from "@/components/ImageSlot";
import HeroVideoPlayer from "@/components/HeroVideoPlayer";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { heroVideoId } from "@/lib/content";

export default function Hero() {
  return (
    <section className="px-6 pt-24 pb-20">
      <div className="mx-auto max-w-[700px] text-center">
        <div className="mb-7 flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          <span className="text-[13px] font-semibold tracking-[0.14em] text-ink-400 uppercase">
            Excellere Digital
          </span>
        </div>
        <h1 className="mb-5 text-[32px] leading-[1.18] font-extrabold tracking-tight sm:text-[42px]">
          Você não precisa de mais um gestor de tráfego. Precisa de{" "}
          <span className="accent">um motor de aquisição</span>.
        </h1>
        <p className="mb-9 text-lg leading-relaxed text-ink-400">
          Tráfego pago, site que converte e presença que sustenta a confiança — rodando juntos,
          pro mesmo objetivo: cliente novo todo mês, sem depender de indicação ou de sorte.
        </p>
        <div className="mb-9 aspect-video w-full overflow-hidden rounded-[20px]">
          {heroVideoId ? (
            <HeroVideoPlayer
              videoId={heroVideoId}
              title="Caio explica: motor de aquisição vs. gestor de tráfego"
            />
          ) : (
            <ImageSlot label="VSL 2–3min: Caio explica 'motor' vs. 'gestor de tráfego' (fallback: GIF do motor)" />
          )}
        </div>
        <CtaButton source="hero">
          Quero meu diagnóstico gratuito
          <WhatsAppIcon />
        </CtaButton>
        <p className="mt-3.5 mb-6 text-sm text-ink-200">
          Call de 1 hora direto comigo, sem intermediários.
        </p>
        <a href="#motor" className="text-[15px] font-semibold text-ink-400">
          Ver como o motor funciona ↓
        </a>
      </div>
    </section>
  );
}
