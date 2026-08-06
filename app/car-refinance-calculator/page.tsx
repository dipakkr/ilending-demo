import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { Calculator } from "@/components/Calculator";

export const metadata: Metadata = {
  title: "Car refinance calculator — estimate your new payment",
  description:
    "See the auto loan payment you'd likely qualify for at today's rates. Nothing is submitted, nothing is stored, and your credit is untouched.",
  alternates: { canonical: "/car-refinance-calculator" },
};

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Tools"
        title="Car refinance calculator"
        intro="Enter your current loan and see the payment you'd likely qualify for at today's rates. Nothing is submitted, nothing is stored, and your credit is untouched."
      />
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(40px,5vw,72px) 24px" }}>
        <Suspense fallback={null}>
          <Calculator />
        </Suspense>
      </section>
    </>
  );
}
