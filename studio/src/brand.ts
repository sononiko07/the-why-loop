import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const C = {
  night: "#0E1A2B",
  night2: "#13243A",
  ring: "#1A2C46",
  spark: "#FFC83D",
  signal: "#3FD0E0",
  paper: "#F4F1EA",
  muted: "#B9C3D1",
};

export const HEAD = "SpaceGrotesk";
export const BODY = "InterTWL";

let loaded = false;
export const loadBrandFonts = () => {
  if (loaded) return;
  loaded = true;
  loadFont({ family: HEAD, url: staticFile("fonts/SpaceGrotesk-700.woff2"), weight: "700" });
  loadFont({ family: HEAD, url: staticFile("fonts/SpaceGrotesk-500.woff2"), weight: "500" });
  loadFont({ family: BODY, url: staticFile("fonts/Inter-500.woff2"), weight: "500" });
  loadFont({ family: BODY, url: staticFile("fonts/Inter-700.woff2"), weight: "700" });
};
