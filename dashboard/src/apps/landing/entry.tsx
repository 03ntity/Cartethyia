import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { LandingPage } from "./page";
import { loadBrandFonts } from "../../shared/brand-fonts";
import "../../styles/base.css";
import "../../styles/landing.css";

/** Mounts the public Varinx landing page into the shared dashboard document. */
export function mountLanding(root: HTMLElement): void {
  document.title = "Varinx | One endpoint, any client, any provider";
  loadBrandFonts();
  createRoot(root).render(
    <StrictMode>
      <LandingPage />
    </StrictMode>,
  );
}
