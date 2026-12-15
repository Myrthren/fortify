import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Search, Send, ChartNoAxesCombined } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const steps = [
  { icon: Search, title: "Find prospects", detail: "Discover businesses that fit the customers you want to reach." },
  { icon: Send, title: "Prepare outreach", detail: "Research each prospect and draft a message you can review." },
  { icon: ChartNoAxesCombined, title: "Track progress", detail: "Keep your leads and next steps together in one place." },
];

export default function HomePage() {
  return <div className="premium-public" data-public-mode="dark">
    <Nav />
    <main>
      <section className="premium-hero">
        <div className="premium-hero-copy">
          <p className="premium-eyebrow">FORTIFY · LEADS TO CONVERSATIONS</p>
          <h1>Find the right customers.<br /><span>Make your next move.</span></h1>
          <p>Find prospects, prepare relevant outreach and keep track of the opportunities you create. One clearer path from research to action.</p>
          <div className="premium-actions"><Link href="/login" className="premium-button premium-button-light">Get started <ArrowRight size={17}/></Link><Link href="#how-it-works" className="premium-button premium-button-outline">See how it works</Link></div>
          <span className="premium-login-note">Start free with Discord.</span>
        </div>
        <div className="premium-hero-art" aria-hidden="true">
          <div className="premium-wave premium-wave-one"/><div className="premium-wave premium-wave-two"/>
          <div className="premium-visual-card">
            <div className="premium-visual-top"><Image src="/fortify-logo.png" alt="" width={28} height={28}/><span>YOUR NEXT OPPORTUNITY</span><span>01 / 03</span></div>
            <div className="premium-visual-main"><span>Research → Outreach → Progress</span><strong>A better way to find your next customer.</strong></div>
            <div className="premium-visual-bottom"><span>Find prospects</span><span>Review the message</span><span>Track the next step</span></div>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="premium-section premium-steps">
        <div className="premium-section-heading"><span className="premium-eyebrow">01 / THE PROCESS</span><h2>One clear path to your next customer.</h2><p>Start with a prospect. Review the work Fortify prepares. Decide what happens next.</p></div>
        <div className="premium-step-grid">{steps.map(({ icon: Icon, title, detail }, index) => <div key={title} className="premium-step"><div className="premium-step-top"><Icon size={22}/><span>0{index + 1}</span></div><h3>{title}</h3><p>{detail}</p></div>)}</div>
      </section>
      <section className="premium-context"><div className="premium-context-inner"><div><span className="premium-eyebrow">02 / BUILT AROUND YOU</span><h2>Your business context, carried through.</h2><p>Set up who you serve and how you speak. Fortify uses that context as you research leads and prepare messages.</p></div><div className="premium-context-list">{["See why a prospect fits", "Review and edit before outreach", "Keep the next action visible"].map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><Check size={17}/></div>)}</div></div></section>
      <section className="premium-final"><span className="premium-eyebrow">START WITH A PROSPECT</span><h2>Ready to find your next opportunity?</h2><p>Build a clearer path from prospect to conversation.</p><Link href="/login" className="premium-button premium-button-light">Get started <ArrowRight size={17}/></Link><Link href="/pricing" className="premium-text-link">View plans and pricing</Link></section>
    </main>
    <Footer />
  </div>;
}
