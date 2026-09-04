import { cn } from "@/lib/utils";

export default function Eyebrow({
  children,
  className,
  tone = "emerald",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "emerald" | "teal" | "muted";
}) {
  const toneClass =
    tone === "emerald"
      ? "text-emerald-bright"
      : tone === "teal"
        ? "text-teal"
        : "text-ink-faint";

  return (
    <span
      className={cn(
        "font-mono-label inline-flex items-center gap-2 text-[11px] font-medium",
        toneClass,
        className,
      )}
    >
      <span className="h-[5px] w-[5px] rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}
