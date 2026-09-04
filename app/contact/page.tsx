import type { Metadata } from "next";
import { Mail } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/icons";
import { siteConfig, gmailComposeHref, whatsappHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description:
    "Start a conversation with 360.Invo about an embedded system, IoT product, mobile application, or Edge AI solution.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-abyss pb-24 pt-36 lg:pb-32 lg:pt-44">
      <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-15%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald/6 blur-[150px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div>
            <Reveal>
              <Eyebrow tone="muted">Get In Touch</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-display text-balance mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
                Have an Idea?
                <br />
                Let&apos;s Engineer It.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted lg:text-lg">
                Whether you are exploring a new product, developing an IoT solution,
                building an embedded system, or bringing AI to the edge, let&apos;s
                discuss what we can build together.
              </p>
            </Reveal>

            <Reveal delay={0.15} id="talk" className="scroll-mt-32">
              <div className="mt-10 rounded-3xl border border-line-strong bg-navy-elevated p-7">
                <span className="font-mono-label text-xs text-ink-faint">
                  Direct Contact
                </span>
                <div className="mt-5 flex flex-col gap-4">
                  <a
                    href={gmailComposeHref(siteConfig.email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-sm text-ink transition-colors hover:text-emerald-bright"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-emerald">
                      <Mail className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    {siteConfig.email}
                  </a>
                  <a
                    href={whatsappHref(siteConfig.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-sm text-ink transition-colors hover:text-emerald-bright"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-emerald">
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line-strong bg-navy-elevated p-7 lg:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
