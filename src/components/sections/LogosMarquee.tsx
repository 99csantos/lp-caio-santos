/* eslint-disable @next/next/no-img-element */
import { logos } from "@/lib/content";

// A faixa é duplicada e a animação anda exatamente -50%, então o ponto de
// emenda coincide com o início e o loop fica contínuo.
const loop = [...logos, ...logos];

export default function LogosMarquee() {
  return (
    <>
      <h2 className="accent mx-auto mb-2.5 max-w-[1206px] text-center text-[28px] leading-tight">
        Empresas que confiam na Excellere.
      </h2>
      <div className="logo-marquee mb-10 overflow-hidden">
        <div className="animate-logo-scroll flex w-max gap-4">
          {loop.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="flex h-16 w-[140px] flex-none items-center justify-center p-2"
            >
              <img
                src={logo.img}
                alt={logo.name}
                style={{ maxWidth: logo.scale ?? "100%", maxHeight: logo.scale ?? "100%" }}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
