import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  icon?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = ButtonBaseProps &
  (
    | { href: string; external?: boolean; onClick?: never; type?: never }
    | { href?: undefined; external?: never; onClick?: () => void; type?: "button" | "submit" }
  );

const base =
  "group clip-corner relative inline-flex items-center justify-center gap-2 font-semibold transition-[background-color,border-color,box-shadow,filter,transform] duration-[var(--dur)] ease-[var(--ease-premium)] active:scale-[0.98]";

const variants: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary:
    "btn-sheen overflow-hidden bg-emerald-fill text-on-emerald shadow-[0_0_0_1px_rgba(0,201,141,0.45),0_0_28px_-8px_rgba(43,224,166,0.5)] hover:brightness-[1.06] hover:shadow-[0_0_0_1px_rgba(0,201,141,0.7),0_0_38px_-6px_rgba(43,224,166,0.7)]",
  secondary:
    "border border-line-strong text-ink hover:border-emerald/50 hover:bg-white/[0.04]",
};

const sizes: Record<NonNullable<ButtonBaseProps["size"]>, string> = {
  md: "rounded-md px-6 py-3 text-sm",
  lg: "rounded-md px-7 py-3.5 text-sm",
};

export default function Button({
  variant = "primary",
  size = "lg",
  icon = true,
  className,
  children,
  href,
  external,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {children}
      {icon && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
