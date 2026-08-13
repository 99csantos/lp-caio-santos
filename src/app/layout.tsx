import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { LeadFormProvider } from "@/components/lead-form/LeadFormProvider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Excellere Digital — Motor de Aquisição Previsível (MAP)",
  description:
    "Tráfego pago, site que converte e presença que sustenta a confiança — rodando juntos pro mesmo objetivo: cliente novo todo mês, sem depender de indicação ou de sorte.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased bg-white text-ink-900">
        <LeadFormProvider>{children}</LeadFormProvider>
      </body>
    </html>
  );
}
