import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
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
      <Container className="relative py-10 md:py-16 lg:py-20">
        {/* Mobile: brand full width, Company|Work paired, Contact full width.
            Reset at md so tablet and desktop are untouched. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-1 md:gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <span className="relative h-9 w-9 shrink-0 md:h-11 md:w-11">
                <BrandLogo size={44} />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-ink">
                360<span className="text-emerald-bright">Invo</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted md:mt-5">
              Engineering Intelligent Solutions for a Connected World.
            </p>
            <div className="mt-4 flex items-center gap-3 md:mt-6">
              {social.length > 0 && social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`360Invo on ${s.label}`}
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
              {/* space-y collapses on mobile because each row carries its own
                  44px min-height, which supplies the rhythm instead. */}
              <ul className="mt-3 space-y-0 md:mt-5 md:space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors hover:text-emerald-bright max-md:flex max-md:min-h-[44px] max-md:items-center"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h2 className="font-mono-label text-xs text-ink-faint">Contact</h2>
            <ul className="mt-3 space-y-0 md:mt-5 md:space-y-3">
              <li>
                <a
                  href={gmailComposeHref(siteConfig.email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-emerald-bright max-md:min-h-[44px]"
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
                  className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-emerald-bright max-md:min-h-[44px]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 max-md:text-center md:mt-16 md:gap-6 md:pt-8 lg:flex-row">
          <p className="text-xs text-ink-faint">© 2026 360Invo. All rights reserved.</p>
          <p className="font-mono-label text-xs text-ink-faint">
            Sense. Connect. Understand.{" "}
            <span className="text-emerald-bright">Respond.</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
