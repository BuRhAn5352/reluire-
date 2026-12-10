export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif leading-none tracking-[0.08em] ${className}`} aria-label="Reluire">
      <span className="text-[1.45em] italic text-crimson">R</span>
      <span className="text-primary">ELUIRE</span>
    </span>
  );
}
