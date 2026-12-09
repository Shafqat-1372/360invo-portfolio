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
  "group clip-corner relative inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 active:scale-[0.98]";

const variants: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary:
    "bg-emerald text-abyss shadow-[0_0_0_1px_rgba(14,164,114,0.5),0_0_28px_-8px_rgba(34,185,129,0.55)] hover:brightness-110 hover:shadow-[0_0_0_1px_rgba(14,164,114,0.7),0_0_34px_-6px_rgba(34,185,129,0.7)]",
  secondary:
    "border border-line-strong text-ink hover:border-emerald/50 hover:bg-white/[0.03]",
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
