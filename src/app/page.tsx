import Hero from "@/components/sections/Hero";
import Agitation from "@/components/sections/Agitation";
import SocialProof from "@/components/sections/SocialProof";
import Solution from "@/components/sections/Solution";
import Differentiation from "@/components/sections/Differentiation";
import Qualification from "@/components/sections/Qualification";
import Offer from "@/components/sections/Offer";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import StickyCtaBar from "@/components/StickyCtaBar";

export default function Home() {
  return (
    <div className="max-w-full overflow-x-hidden">
      <Hero />
      <Agitation />
      <SocialProof />
      <Solution />
      <Differentiation />
      <Qualification />
      <Offer />
      <Faq />
      <FinalCta />
      <Footer />
      <WhatsappFloat />
      <StickyCtaBar />
    </div>
  );
}
