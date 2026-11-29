export const OPTIONS = [
  { id: "design", label: "Design" },
  { id: "frontend", label: "Frontend" },
  { id: "marketing", label: "Marketing" },
];

export const VARIANTS = [
  { key: "primary", label: "Primary" },
  { key: "secondary", label: "Secondary" },
] as const;

export type Variant = (typeof VARIANTS)[number]["key"];
