import { cn } from "./ultils";
export default function Badge({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-neutral-800/70 ring-1 ring-white/10", className)}>
      {label}
    </span>
  );
}