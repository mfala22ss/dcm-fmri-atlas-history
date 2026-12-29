/* The four strands. `ink` is the darker version used for text, so labels stay readable on the light ground. */
export const STRANDS = {
  signal: { name: "The signal", color: "#e5383b", ink: "#b81d27", ground: "#c9252d", on: "#ffffff" },
  software: { name: "The software", color: "#f5ab00", ink: "#855700", ground: "#f7b41a", on: "#14183d" },
  atlas: { name: "The atlases", color: "#0ea57f", ink: "#066a51", ground: "#067a5e", on: "#ffffff" },
  model: { name: "The model", color: "#3a5bf0", ink: "#2440c4", ground: "#2a47d2", on: "#ffffff" },
};
export const KEYS = Object.keys(STRANDS);
export const STAGE = { w: 1600, h: 900 };
export const PAPER = "#f1f4fa";
export const INK = "#14183d";
export const spring = { type: "spring", stiffness: 110, damping: 18 };
