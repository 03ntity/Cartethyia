import type { ReactElement } from "react";

/**
 * The Varinx mark: a punched routing tag carrying a converging V (many lines in,
 * one route out). Drawn inline so it takes the surface's ink through
 * `currentColor` and its paper through `--vx-mark-paper`; the static files in
 * `public/` (`varinx-mark.svg`, `favicon.svg`) carry the same two paths.
 */
export function VarinxMark({ size = 28, className = "" }: { readonly size?: number; readonly className?: string }): ReactElement {
  return (
    <svg
      className={`vx-mark ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M19 5h40v54H19L5 45V19L19 5Zm-1 22.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"
      />
      <path
        fill="none"
        stroke="var(--vx-mark-paper, #f5f6f3)"
        strokeWidth={7.5}
        strokeLinejoin="miter"
        strokeMiterlimit={10}
        d="M29.5 15.5 40.5 46.5 51.5 15.5"
      />
    </svg>
  );
}
