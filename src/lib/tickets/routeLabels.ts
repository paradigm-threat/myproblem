/** Consumer-facing labels for machine solution-route keys. */
const LABELS: Record<string, string> = {
  "hire-electrician": "Hire an electrician",
  "diy-with-caution": "DIY options and safety considerations",
  "more-evidence-needed": "More information needed",
  "permit-or-ahj": "Permits and local requirements",
  other: "Other approaches",
  "vet-path": "Veterinary path",
  "lost-found": "Lost and found",
  "tnr-trap-night": "TNR / trap night",
  rehome: "Rehome",
  "colony-safety-relocate": "Colony safety / relocate",
};

export function routeLabel(key: string): string {
  const k = String(key || "").trim();
  if (!k) return "Approach";
  if (LABELS[k]) return LABELS[k];
  return k
    .split(/[-_]/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
