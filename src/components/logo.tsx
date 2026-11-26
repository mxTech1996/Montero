import { cn } from "@/lib/utils";

// A water droplet with a checkmark notched out of it — "a clean record,
// verified" — a hygiene/inspection mark distinct from Loyal's courthouse
// pictogram, Homelon2's roofline-over-sofa, and Auxida's mark.
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-8 w-auto text-primary", className)}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Montero logo</title>
      <path
        d="M50 6C50 6 18 52 18 71a32 32 0 0 0 64 0C82 52 50 6 50 6Z"
        fill="currentColor"
      />
      <path
        d="M36 70l12 12 20-26"
        stroke="hsl(var(--background))"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
