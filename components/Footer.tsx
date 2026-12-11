import Link from "next/link";
import Image from "next/image";
import { X, Mail } from "lucide-react";
import Container from "@/components/Container";
import { LinkedInIcon, GitHubIcon, WhatsAppIcon } from "@/components/icons";
import { siteConfig, gmailComposeHref, whatsappHref, socialProfiles } from "@/data/site";

const footerNav = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Technologies", href: "/technologies" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Insights", href: "/insights" },
    ],
  },
];

// Icons are matched to the confirmed profiles in data/site.ts. An entry with
// no URL is dropped entirely rather than rendered as a dead "#" link.
const socialIcons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  "Twitter / X": X,
};

const social = socialProfiles
  .filter((s): s is { label: string; href: string } => Boolean(s.href))
  .map((s) => ({ ...s, icon: socialIcons[s.label] }));

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-navy">
      <div className="bg-grid grid-mask pointer-events-none absolute inset-0 opacity-[0.25]" aria-hidden="true" />
      <Container className="relative py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-line-strong">
                <Image src="/logo.jpg" alt="360.Invo logo" fill sizes="44px" className="object-cover" />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-ink">
                360<span className="text-emerald-bright">.</span>Invo
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
              Engineering Intelligent Solutions for a Connected World.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {social.length > 0 && social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`360.Invo on ${s.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-emerald hover:text-emerald-bright"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="font-mono-label text-xs text-ink-faint">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors hover:text-emerald-bright"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-mono-label text-xs text-ink-faint">Contact</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={gmailComposeHref(siteConfig.email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-emerald-bright"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref(siteConfig.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-emerald-bright"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 lg:flex-row">
          <p className="text-xs text-ink-faint">© 2026 360.Invo. All rights reserved.</p>
          <p className="font-mono-label text-xs text-ink-faint">
            Sense. Connect. Understand.{" "}
            <span className="text-emerald-bright">Respond.</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
