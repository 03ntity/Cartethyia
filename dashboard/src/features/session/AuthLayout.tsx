import type { ReactNode } from "react";

interface AuthLayoutProps {
  readonly title: string;
  readonly description: string;
  /** Optional icon shown inside the logo chip (e.g. the banned shield). */
  readonly icon?: ReactNode;
  /** Extra classes for the logo chip when it is not the default brand mark. */
  readonly logoClassName?: string;
  readonly children: ReactNode;
}

/**
 * Shared auth frame for login, setup, and banned surfaces.
 *
 * A clean, centered card on the console background: brand mark, title and
 * description above the form body. No key art and no external source links —
 * the surface stays focused on the single action it asks for.
 */
export default function AuthLayout({
  title,
  description,
  icon,
  logoClassName = "",
  children,
}: AuthLayoutProps): ReactNode {
  return (
    <main className="auth-viewport">
      <div className="card-solid auth-window">
        <div className="auth-header">
          <div className={`auth-logo ${logoClassName}`.trim()} aria-hidden="true">
            {icon}
          </div>
          <h1 className="auth-title">{title}</h1>
          <p className="auth-desc">{description}</p>
        </div>

        <div className="auth-form-body">{children}</div>
      </div>
    </main>
  );
}
