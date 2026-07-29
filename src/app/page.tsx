import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Workshop } from "@/components/home/Workshop";
import { Delivery } from "@/components/home/Delivery";
import { CTA } from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Workshop />
      <Delivery />
      <CTA />
    </>
  );
}
