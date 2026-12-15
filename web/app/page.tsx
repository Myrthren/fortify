import Link from "next/link";
import { ArrowRight, Check, Search, Send, ChartNoAxesCombined } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const steps = [
  { icon: Search, title: "Find prospects", detail: "Discover businesses that fit the customers you want to reach." },
  { icon: Send, title: "Prepare outreach", detail: "Research each prospect and draft a message you can review." },
  { icon: ChartNoAxesCombined, title: "Track progress", detail: "Keep your leads and next steps together in one place." },
];

export default function HomePage() {
  return <div className="premium-public">
    <Nav />
    <main>
      <section className="premium-hero">
        <div className="premium-hero-copy">
          <h1>Find your next<br className="premium-hero-break" />{" "}customer.</h1>
          <p>Find prospects, draft outreach in your own voice, and track who to follow up with.</p>
          <div className="premium-actions"><Link href="/login" className="premium-button premium-button-light">Get started <ArrowRight size={17}/></Link><Link href="#how-it-works" className="premium-button premium-button-outline">See how it works</Link></div>
          <span className="premium-login-note">Start free with Discord.</span>
        </div>
        <div className="premium-hero-art" aria-hidden="true">
          <div className="premium-wave premium-wave-one"/><div className="premium-wave premium-wave-two"/>
        </div>
      </section>
      <section id="how-it-works" className="premium-section premium-steps">
        <div className="premium-section-heading"><h2>How Fortify works</h2></div>
        <div className="premium-step-grid">{steps.map(({ icon: Icon, title, detail }) => <div key={title} className="premium-step"><div className="premium-step-top"><Icon size={22}/></div><h3>{title}</h3><p>{detail}</p></div>)}</div>
      </section>
      <section className="premium-context"><div className="premium-context-inner"><div><h2>Outreach that sounds like you</h2><p>Set up who you serve and how you speak. Fortify uses that context as you research leads and prepare messages.</p></div><div className="premium-context-list">{["See why a prospect fits", "Review and edit before outreach", "Keep the next action visible"].map((item) => <div key={item}><strong>{item}</strong><Check size={17}/></div>)}</div></div></section>
      <section className="premium-final"><h2>Start with the free plan</h2><Link href="/login" className="premium-button premium-button-light">Get started <ArrowRight size={17}/></Link><Link href="/pricing" className="premium-text-link">View plans and pricing</Link></section>
    </main>
    <Footer />
  </div>;
}
