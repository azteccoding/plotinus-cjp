import { socialMetadata } from "@/app/social";
import { NOMBRE_DESPACHO, SEO_DESCRIPCION_DESPACHO } from "@/constants/constants";
import Hero from "@/components/Hero";
import Specialty from "@/components/Specialty";
import FounderTeaser from "@/components/FounderTeaser";
import PracticeAreas from "@/components/PracticeAreas";
import Process from "@/components/Process";
import QuoteStrip from "@/components/QuoteStrip";
import Contact from "@/components/Contact";

export const metadata = {
  ...socialMetadata(
    "/",
    NOMBRE_DESPACHO,
    SEO_DESCRIPCION_DESPACHO,
    "Monograma dorado de Consultoría Jurídica Plotinus",
  ),
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Specialty />
      <FounderTeaser />
      <PracticeAreas />
      <Process />
      <QuoteStrip />
      <Contact />
    </main>
  );
}
