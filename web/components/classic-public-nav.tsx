import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { Logo } from "./logo";
import { PublicModeToggle } from "./public-mode-toggle";

export function ClassicPublicNav() {
  return <header className="classic-public-header sticky top-0 z-40">
    <div className="classic-public-topbar">
      <div className="classic-public-brand"><Logo withWord/></div>
      <nav className="classic-public-primary" aria-label="Main navigation"><Link href="/#how-it-works">How it works</Link><Link href="/pricing">Pricing</Link></nav>
      <div className="classic-public-account"><PublicModeToggle /><Link href="/login" className="classic-public-login">Log in</Link><Link href="/login" className="btn-primary">Get started <ArrowUpRight size={14}/></Link><details className="classic-public-mobile"><summary aria-label="Open navigation"><Menu size={19}/></summary><nav><Link href="/#how-it-works">How it works</Link><Link href="/pricing">Pricing</Link><Link href="/login">Log in</Link></nav></details></div>
    </div>
  </header>;
}
