import Link from "next/link";
import { Menu, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { PublicModeToggle } from "./public-mode-toggle";

export function Nav() {
  return (
    <header className="public-nav-wrap">
      <div className="public-nav">
        <Logo withWord />
        <nav className="public-nav-links" aria-label="Main navigation">
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>
        <div className="public-nav-actions">
          <PublicModeToggle />
          <Link href="/login" className="public-login">Log in</Link>
          <Link href="/login" className="public-nav-cta">Get started <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <details className="public-mobile-nav">
            <summary aria-label="Open navigation"><Menu size={19} aria-hidden="true" /></summary>
            <nav aria-label="Mobile navigation">
              <Link href="/#how-it-works">How it works</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/login">Log in</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
