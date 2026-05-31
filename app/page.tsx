import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problema } from "@/components/Problema";
import { OQueE } from "@/components/OQueE";
import { Casos } from "@/components/Casos";
import { ComoFunciona } from "@/components/ComoFunciona";
import { Beneficios } from "@/components/Beneficios";
import { Comparacao } from "@/components/Comparacao";
import { CtaFinal } from "@/components/CtaFinal";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problema />
        <OQueE />
        <Casos />
        <ComoFunciona />
        <Beneficios />
        <Comparacao />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
