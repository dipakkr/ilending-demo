import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { MailerForm } from "@/components/MailerForm";

export const metadata: Metadata = {
  title: "Received a mailer?",
  description:
    "Enter the offer code printed on your iLending letter to retrieve the pre-qualified terms reserved for you.",
  alternates: { canonical: "/received-a-mailer" },
};

export default function ReceivedMailerPage() {
  return (
    <>
      <PageHero
        eyebrow="Mailer"
        title="Received a mailer from iLending?"
        intro="Enter the offer code printed on your letter to retrieve the pre-qualified terms reserved for you."
      />
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
        <MailerForm />
      </section>
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
