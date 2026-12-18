import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { LandingPage } from "./page";
import { loadBrandFonts } from "../../shared/brand-fonts";
import "../../styles/base.css";
import "../../styles/app.css";
import "../../styles/landing.css";

/** Mounts the public landing story into the shared dashboard document. */
export function mountLanding(root: HTMLElement): void {
  document.title = "Varinx — The One-Stop AI Proxy Router";
  loadBrandFonts();
  createRoot(root).render(
    <StrictMode>
      <LandingPage />
    </StrictMode>,
  );
}
