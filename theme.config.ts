// Design tokens for the premium_orange template.
// Frozen after user validation — no LLM provider may edit this file (design lock).
export const theme = {
  name: "premium_orange",
  gradients: {
    primary: "linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)",
    text: "linear-gradient(135deg, #c4b5fd 0%, #93c5fd 100%)",
  },
  radius: "0.9rem",
} as const;

export type Theme = typeof theme;
