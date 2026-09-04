export default function GrainOverlay() {
  return (
    <div
      className="bg-grain pointer-events-none fixed inset-0 z-[90] opacity-[0.025] mix-blend-overlay"
      aria-hidden="true"
    />
  );
}
