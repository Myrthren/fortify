import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Search, Send, ChartNoAxesCombined } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const steps = [
  { icon: Search, title: "Find prospects", detail: "Search for businesses that match the customers you want to reach." },
  { icon: Send, title: "Prepare outreach", detail: "Review research and edit a draft before you send anything." },
  { icon: ChartNoAxesCombined, title: "Keep momentum", detail: "Track leads, conversations and the next step in one place." },
];

export default function HomePage() {
  return (
    <div className="premium-public">
      <Nav />
      <main>
        <section className="premium-hero">
          <div className="premium-hero-copy">
            <p className="premium-kicker">PROSPECTING, WITH CONTEXT</p>
            <h1>Find your next <em>customer.</em></h1>
            <p className="premium-hero-description">Find prospects, prepare outreach in your own voice, and know who to follow up with.</p>
            <div className="premium-actions">
              <Link href="/login" className="premium-button premium-button-primary">Get started <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link href="#how-it-works" className="premium-button premium-button-secondary">See how it works <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <p className="premium-hero-note">Start free · Sign in with Discord</p>
          </div>
          <div className="premium-hero-art" aria-hidden="true"><span className="premium-wave premium-wave-one" /><span className="premium-wave premium-wave-two" /></div>
        </section>

        <section id="how-it-works" className="premium-section premium-process">
          <header className="premium-section-heading">
            <p className="premium-kicker">FROM RESEARCH TO REPLY</p>
            <h2>One place for the work<br />that wins customers.</h2>
          </header>
          <div className="premium-step-grid">
            {steps.map(({ icon: Icon, title, detail }, index) => (
              <article key={title} className="premium-step">
                <span className="premium-step-index" aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="premium-context">
          <div className="premium-context-inner">
            <div className="premium-context-copy">
              <p className="premium-kicker">BUILT AROUND YOUR BUSINESS</p>
              <h2>Context carries through.</h2>
              <p>Tell Fortify who you serve and how you speak. Use that context as you research leads and prepare messages.</p>
              <Link href="/pricing" className="premium-inline-link">Explore the plans <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="premium-context-list" aria-label="What you control">
              {[
                ["Research", "See why a prospect fits your business"],
                ["Review", "Edit every message before outreach"],
                ["Progress", "Keep the next action visible"],
              ].map(([label, text]) => (
                <div key={label}><span>{label}</span><strong>{text}</strong><Check size={16} aria-hidden="true" /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="premium-final">
          <div>
            <p className="premium-kicker">START WITH THE FREE PLAN</p>
            <h2>Make the next move.</h2>
          </div>
          <Link href="/login" className="premium-button premium-button-primary">Get started <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
