import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { RateCheckCard } from "@/components/RateCheckCard";
import { ProcessTabs } from "@/components/ProcessTabs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { StoryPortrait, BbbSeal, LendingTreeSeal } from "@/components/art";
import { Photo } from "@/components/media";
import { CtaBand } from "@/components/CtaBand";
import { ArrowLink, Eyebrow, PrimaryButton } from "@/components/ui";
import { FaqJsonLd } from "@/components/JsonLd";
import { FAQS } from "@/content/faqs";
import { STORIES } from "@/content/stories";

export const metadata: Metadata = {
  title: "iLending — Auto Loan Refinancing | Save an average of $148/mo",
  description:
    "Refinance your auto loan with iLending. We take your loan to 50+ lenders and bring back terms they won't publish. No credit score impact to check. Rates from 4.99% APR.",
  alternates: { canonical: "/" },
};

const h2: React.CSSProperties = {
  fontSize: "clamp(28px,3.2vw,40px)",
  lineHeight: 1.1,
  letterSpacing: "-.03em",
  margin: "14px 0 0",
  fontWeight: 800,
  textWrap: "balance",
};

const homeFaqs = FAQS.slice(0, 6);

export default function HomePage() {
  return (
    <>
      <FaqJsonLd faqs={homeFaqs} />

      {/* ---- Hero ---- */}
      <section style={{ position: "relative", background: "var(--navy)", color: "#FFFFFF", overflow: "hidden" }}>
        <Image
          src="/img/hero.webp"
          alt="A car on an open highway at sunset"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(10,31,51,.94) 0%, rgba(10,31,51,.82) 46%, rgba(10,31,51,.35) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 16,
            bottom: 12,
            zIndex: 2,
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,.6)",
            background: "rgba(10,31,51,.6)",
            padding: "6px 10px",
            borderRadius: 3,
          }}
        >
          Refinance, done right
        </div>
        <div
          style={{
            position: "relative",
            maxWidth: "var(--maxw)",
            margin: "0 auto",
            padding: "clamp(56px,6vw,104px) 24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
            gap: "clamp(32px,4vw,72px)",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                border: "1px solid rgba(255,255,255,.22)",
                borderRadius: 3,
                padding: "6px 12px",
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: "var(--teal-on-navy)",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)" }} />
              Rates from 4.99% APR · as of 7/2026
            </div>
            <h1
              style={{
                fontSize: "clamp(40px,4.8vw,62px)",
                lineHeight: 1.04,
                letterSpacing: "-.032em",
                margin: "22px 0 0",
                fontWeight: 800,
                textWrap: "balance",
              }}
            >
              Refinance Your Auto Loan &amp; Save with iLending
            </h1>
            <p
              style={{
                fontSize: "clamp(17px,1.4vw,20px)",
                lineHeight: 1.6,
                color: "var(--on-navy-body)",
                margin: "20px 0 0",
                maxWidth: "32em",
              }}
            >
              We take your loan to 50+ lenders and bring back the terms they won&apos;t publish. Clients save an
              average of <strong style={{ color: "#FFFFFF", fontWeight: 700 }}>$148 every month.</strong>
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 34 }}>
              {[
                ["No credit score impact", "to check your rate"],
                ["Skip up to 90 days", "of payments^"],
                ["Closed in days,", "not weeks"],
              ].map(([a, b]) => (
                <div key={a} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span aria-hidden="true" style={{ color: "var(--teal)", fontWeight: 700 }}>
                    ✓
                  </span>
                  <span style={{ fontSize: 15, color: "var(--on-navy-body)" }}>
                    {a}
                    <br />
                    {b}
                  </span>
                </div>
              ))}
            </div>
            <Link
              href="/#apr"
              className="hero-lnk"
              style={{
                display: "inline-block",
                marginTop: 28,
                color: "var(--teal-light)",
                fontWeight: 700,
                fontSize: 15.5,
                borderBottom: "1px solid rgba(78,216,201,.4)",
                paddingBottom: 3,
              }}
            >
              Check today&apos;s auto refinance rates →
            </Link>
          </div>
          <RateCheckCard />
        </div>
      </section>

      {/* ---- Stat band ---- */}
      <section style={{ borderBottom: "1px solid var(--border)", background: "var(--surface-alt)" }}>
        <div
          style={{
            maxWidth: "var(--maxw)",
            margin: "0 auto",
            padding: "28px 24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: 24,
          }}
        >
          {[
            ["$148", "avg. monthly savings*", true],
            ["50+", "lenders in network", false],
            ["$5k–$150k", "loan amounts", false],
            ["560", "min. credit score", false],
            ["2 min", "to apply online", false],
          ].map(([n, l, teal]) => (
            <div key={l as string} style={{ borderLeft: `3px solid ${teal ? "var(--teal)" : "var(--border)"}`, paddingLeft: 16 }}>
              <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-.03em" }}>{n}</div>
              <div style={{ fontSize: 13.5, color: "var(--secondary)", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Credential row ---- */}
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,68px) 24px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 18 }}>
          <CredentialCard seal={<BbbSeal />} title="BBB Accredited Business" sub="Better Business Bureau" />
          <CredentialCard
            seal={<LendingTreeSeal />}
            title="Top-rated on LendingTree"
            sub={
              <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ color: "var(--teal)", letterSpacing: 1 }}>★★★★★</span>Auto refinance reviews
              </span>
            }
          />
          <CredentialCard
            seal={
              <div
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: 58,
                  height: 58,
                  borderRadius: 4,
                  background: "var(--surface-alt)",
                  border: "1px solid var(--border)",
                  display: "grid",
                  placeItems: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: 500,
                  color: "var(--secondary)",
                }}
              >
                NMLS
              </div>
            }
            title="NMLS ID #1716867"
            sub="Licensed loan broker"
          />
          <CredentialCard
            seal={
              <div
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: 58,
                  height: 58,
                  borderRadius: 4,
                  background: "var(--teal-pale)",
                  display: "grid",
                  placeItems: "center",
                  color: "var(--teal-dark)",
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                ✓
              </div>
            }
            title="Soft pull to check"
            sub="No credit score impact"
          />
        </div>
      </section>

      {/* ---- Why a broker ---- */}
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(52px,6vw,88px) 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "clamp(28px,4vw,64px)",
            alignItems: "start",
          }}
        >
          <div>
            <Eyebrow>Why a broker</Eyebrow>
            <h2 style={{ ...h2, maxWidth: "14em" }}>Your bank has one offer. We bring you fifty.</h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--body)", margin: "18px 0 0", maxWidth: "34em" }}>
              iLending places volume with credit unions, regional banks and specialty auto lenders across the
              country. That relationship gets you loan terms that are not typically available directly to the
              public.
            </p>
            <ArrowLink href="/lenders" style={{ marginTop: 20 }}>
              See our lender network →
            </ArrowLink>
          </div>
          <ComparisonTable />
        </div>
      </section>

      {/* ---- Simple as A-B-C ---- */}
      <section style={{ background: "var(--surface-alt)", borderTop: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(52px,6vw,84px) 24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "clamp(28px,4vw,60px)",
              alignItems: "start",
            }}
          >
            <div>
              <Eyebrow>Simple as A-B-C</Eyebrow>
              <h2 style={{ ...h2, maxWidth: "13em" }}>Three moves on your side. That&apos;s the whole job.</h2>
              <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--body)", margin: "18px 0 0", maxWidth: "32em" }}>
                Applying takes minutes, does not affect your credit score, and may save you hundreds or thousands.
                Imagine an extra $148 a month* against the bills, the savings account, or the trip you keep
                postponing.
              </p>
              <PrimaryButton href="/car-refinance-calculator" style={{ marginTop: 22 }}>
                Get started
              </PrimaryButton>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              <AbcCard letter="A" outline={false} title="Apply online in a minute or two" body="Sometimes less. One short form, no documents to dig up, soft credit inquiry only." />
              <AbcCard letter="B" outline={false} title="Browse the loan found for you" body="We shop the network and come back with the specific terms lenders will write for your file." />
              <AbcCard letter="C" outline title="Connect with a loan consultant" body="One named person walks the options, handles the paperwork, and closes it out." />
            </div>
          </div>
        </div>
      </section>

      {/* ---- APR · Terms · Qualifications ---- */}
      <section id="apr" style={{ background: "var(--surface-alt)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(52px,6vw,84px) 24px" }}>
          <Eyebrow>APR · Terms · Qualifications</Eyebrow>
          <h2 style={{ ...h2, margin: "14px 0 30px" }}>Today&apos;s auto refinance rates.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18 }}>
            <RateCard label="Estimated APR**" big="4.99%–19.24%" body="APR varies by credit profile, vehicle and term. Current as of 7/2026." />
            <RateCard label="Loan terms" big="12–96 months" body="Shorten the term to pay less interest, or stretch it to free up cash now." />
            <div style={{ background: "#FFFFFF", border: "1px solid var(--border)", borderRadius: 6, padding: 28 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--secondary)", letterSpacing: ".02em" }}>
                Qualifications
              </div>
              <div style={{ display: "grid", gap: 9, marginTop: 14, fontSize: 14.5 }}>
                {[
                  ["Min. credit score", "560"],
                  ["Credit history", "6 mo + 1 trade line"],
                  ["Min. income", "$1,500 / month"],
                  ["Loan amounts", "$5,000–$150,000"],
                ].map(([k, v], i, arr) => (
                  <div
                    key={k}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      borderBottom: i < arr.length - 1 ? "1px solid var(--border-light)" : undefined,
                      paddingBottom: i < arr.length - 1 ? 8 : 0,
                    }}
                  >
                    <span style={{ color: "var(--secondary)" }}>{k}</span>
                    <span style={{ fontWeight: 700 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- The process (tabs) ---- */}
      <section style={{ background: "#FFFFFF", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(52px,6vw,88px) 24px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-between", alignItems: "end" }}>
            <div>
              <Eyebrow>The process</Eyebrow>
              <h2 style={h2}>Five steps. We handle four of them.</h2>
            </div>
            <ArrowLink href="/car-refinancing-how-it-works">Full process detail →</ArrowLink>
          </div>
          <ProcessTabs />
        </div>
      </section>

      {/* ---- Savings stories ---- */}
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(52px,6vw,88px) 24px" }}>
        <Eyebrow>Savings stories</Eyebrow>
        <h2 style={{ ...h2, margin: "14px 0 30px" }}>Real loans, real reductions.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 20 }}>
          {STORIES.map((s) => (
            <Link
              key={s.name}
              href="/savings-stories"
              className="card-hover"
              style={{
                display: "block",
                border: "1px solid var(--border)",
                borderRadius: 6,
                overflow: "hidden",
                background: "#FFFFFF",
                color: "var(--navy)",
              }}
            >
              <StoryPortrait initial={s.name[0]} vehicle={s.vehicle} monthly={s.monthly} ratio="16/9" />
              <div style={{ padding: 22 }}>
                <div style={{ fontSize: 13, color: "var(--secondary)" }}>
                  {s.location} · {s.vehicle}
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-.02em", marginTop: 8 }}>
                  {s.headline}
                </div>
                <div style={{ display: "flex", gap: 20, marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border-light)" }}>
                  <div>
                    <div style={{ fontSize: 19, fontWeight: 800, color: "var(--teal-dark)" }}>{s.monthly}</div>
                    <div style={{ fontSize: 12, color: "var(--secondary)" }}>per month</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 19, fontWeight: 800 }}>{s.rate}</div>
                    <div style={{ fontSize: 12, color: "var(--secondary)" }}>APR change</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---- Eligibility ---- */}
      <section style={{ background: "var(--surface-alt)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(52px,6vw,88px) 24px" }}>
          <Eyebrow>Eligibility</Eyebrow>
          <h2 style={{ ...h2, maxWidth: "16em" }}>You may be eligible for an auto refinance if:</h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--body)", margin: "16px 0 0", maxWidth: "44em" }}>
            Refinancing should be accessible to real people, not only to perfect credit. Most of our clients took
            the loan they had to take, not the one they wanted.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: "clamp(24px,3vw,44px)",
              marginTop: 34,
              alignItems: "start",
            }}
          >
            <div style={{ position: "sticky", top: 96 }}>
              <div style={{ position: "relative" }}>
                <Photo
                  src="/img/eligibility.webp"
                  alt="A late-model car of the kind our clients refinance"
                  ratio="4/5"
                  sizes="(max-width: 900px) 100vw, 480px"
                />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "var(--navy)", color: "#FFFFFF", padding: "20px 22px" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--teal-light)" }}>
                    Approval snapshot
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 22, marginTop: 12 }}>
                    {[
                      ["560", "min. score"],
                      ["10 yrs", "max age"],
                      ["150k", "max miles"],
                    ].map(([n, l]) => (
                      <div key={l}>
                        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.03em" }}>{n}</div>
                        <div style={{ fontSize: 12.5, color: "var(--on-navy-muted)" }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {ELIGIBILITY.map((e) => (
                <div
                  key={e.t}
                  className="card-hover"
                  style={{ display: "flex", gap: 16, background: "#FFFFFF", border: "1px solid var(--border)", borderRadius: 6, padding: "20px 22px" }}
                >
                  <span
                    aria-hidden="true"
                    style={{ flex: "none", width: 26, height: 26, borderRadius: "50%", background: "var(--teal-pale)", color: "var(--teal-dark)", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700 }}
                  >
                    ✓
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16.5, letterSpacing: "-.01em" }}>{e.t}</div>
                    <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--body)", margin: "6px 0 0" }}>{e.d}</p>
                  </div>
                </div>
              ))}
              <PrimaryButton href="/car-refinance-calculator" size="lg" style={{ justifySelf: "start", marginTop: 6, fontSize: 15.5, padding: "15px 28px" }}>
                Get started
              </PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(52px,6vw,88px) 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "clamp(28px,4vw,60px)", alignItems: "start" }}>
          <div>
            <Eyebrow>FAQs</Eyebrow>
            <h2 style={{ ...h2, maxWidth: "12em" }}>Questions about refinancing an auto loan</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: "var(--body)", margin: "16px 0 0", maxWidth: "30em" }}>
              Still unsure? A consultant will answer the same questions on the phone, seven days a week.
            </p>
            <ArrowLink href="/auto-refinancing-faqs" style={{ marginTop: 18 }}>
              See all FAQs →
            </ArrowLink>
          </div>
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand
        size="home"
        title="Ready to see if you qualify?"
        text="Two minutes online, no obligation, and no impact to your credit score for checking. If we can't beat your loan, we'll tell you."
      />
    </>
  );
}

/* ---- Small home-only building blocks ---- */

function CredentialCard({ seal, title, sub }: { seal: React.ReactNode; title: string; sub: React.ReactNode }) {
  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: 6, padding: 22, display: "flex", gap: 16, alignItems: "center" }}>
      {seal}
      <div>
        <div style={{ fontWeight: 700, fontSize: 15.5 }}>{title}</div>
        <div style={{ fontSize: 13.5, color: "var(--secondary)", marginTop: 2 }}>{sub}</div>
      </div>
    </div>
  );
}

function AbcCard({ letter, title, body, outline }: { letter: string; title: string; body: string; outline: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 18,
        background: "#FFFFFF",
        border: `1px solid ${outline ? "var(--teal)" : "var(--border)"}`,
        borderRadius: 6,
        padding: 24,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          flex: "none",
          width: 44,
          height: 44,
          borderRadius: 4,
          background: outline ? "var(--teal)" : "var(--navy)",
          color: "#FFFFFF",
          display: "grid",
          placeItems: "center",
          fontSize: 20,
          fontWeight: 800,
        }}
      >
        {letter}
      </span>
      <div>
        <div style={{ fontSize: 17.5, fontWeight: 700, letterSpacing: "-.015em" }}>{title}</div>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: "var(--body)", margin: "6px 0 0" }}>{body}</p>
      </div>
    </div>
  );
}

function RateCard({ label, big, body }: { label: string; big: string; body: string }) {
  return (
    <div style={{ background: "#FFFFFF", border: "1px solid var(--border)", borderRadius: 6, padding: 28 }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--secondary)", letterSpacing: ".02em" }}>{label}</div>
      <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-.035em", marginTop: 10 }}>{big}</div>
      <p style={{ fontSize: 14.5, color: "var(--secondary)", lineHeight: 1.6, margin: "12px 0 0" }}>{body}</p>
    </div>
  );
}

const ELIGIBILITY = [
  { t: "You've made consistent, on-time payments", d: "A strong payment history is the single most persuasive thing you can put in front of a lender." },
  { t: "Your vehicle is under 10 years old and 150,000 miles", d: "Most lenders want a vehicle with useful life left in it, which makes this a key approval factor." },
  { t: "Your credit has improved since the original loan", d: "A stronger score usually converts directly into a materially lower interest rate." },
  { t: "You want a lower rate or a lower monthly payment", d: "Free up monthly cash or shorten the term. We show the trade-off in dollars before you decide." },
  { t: "You want to remove a co-signer from your loan", d: "Refinancing is the cleanest way to release a co-signer from the obligation entirely." },
  { t: "You have stable income and meet basic requirements", d: "A steady job plus residency and ID verification usually makes you a solid candidate." },
];

function ComparisonTable() {
  const rows: [string, string, string][] = [
    ["Offers compared", "1", "50+"],
    ["Credit impact to check", "Varies", "None"],
    ["Dedicated consultant", "No", "Yes"],
    ["Handles title & payoff", "You do", "We do"],
    ["Motorcycle, RV, boat, ATV", "Rarely", "Yes"],
  ];
  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: 6, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", background: "var(--navy)", color: "#FFFFFF", fontSize: 13, fontWeight: 600 }}>
        <div style={{ padding: "14px 18px" }} />
        <div style={{ padding: "14px 18px", borderLeft: "1px solid rgba(255,255,255,.12)" }}>Your bank</div>
        <div style={{ padding: "14px 18px", borderLeft: "1px solid rgba(255,255,255,.12)", background: "var(--teal)" }}>iLending</div>
      </div>
      {rows.map((r, i) => (
        <div
          key={r[0]}
          style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 1fr 1fr",
            fontSize: 14.5,
            borderBottom: i < rows.length - 1 ? "1px solid var(--border-light)" : undefined,
            background: i % 2 ? "var(--surface-alt-2)" : "#FFFFFF",
          }}
        >
          <div style={{ padding: "14px 18px", color: "var(--body)" }}>{r[0]}</div>
          <div style={{ padding: "14px 18px", borderLeft: "1px solid var(--border-light)" }}>{r[1]}</div>
          <div style={{ padding: "14px 18px", borderLeft: "1px solid var(--border-light)", fontWeight: 700, color: "var(--teal-dark)" }}>{r[2]}</div>
        </div>
      ))}
    </div>
  );
}
