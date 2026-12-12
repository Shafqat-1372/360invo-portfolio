import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The 360Invo mark, on a transparent background.
 *
 * Two variants are rendered and CSS picks one, so the correct mark is painted
 * before hydration with no flash and no JS. The swap is necessary rather than
 * cosmetic: the brand navy scores 1.20:1 against the dark surface, so on the
 * dark theme the "360 INVO" lettering would be effectively invisible. The dark
 * variant lifts the navy to a readable blue and keeps the hue relationships.
 */
export default function BrandLogo({
  size,
  className,
  priority = false,
}: {
  /** Rendered size in px; the source is 512 square. */
  size: number;
  className?: string;
  priority?: boolean;
}) {
  const common = {
    width: size,
    height: size,
    sizes: `${size}px`,
    priority,
    "aria-hidden": true as const,
    className: cn("h-full w-full object-contain", className),
  };

  return (
    <>
      {/* Original brand colours — shown on the light theme. */}
      <Image
        src="/logo.png"
        alt=""
        {...common}
        className={cn(common.className, "hidden [:root[data-theme='light']_&]:block")}
      />
      {/* Lifted blue — shown on the dark theme. */}
      <Image
        src="/logo-dark.png"
        alt=""
        {...common}
        className={cn(common.className, "[:root[data-theme='light']_&]:hidden")}
      />
    </>
  );
}
