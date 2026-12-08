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
  return <>
    <Nav />
    <main>
      <section className="border-b border-bg-border px-4 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">Fortify for growing businesses</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Find your next customer.<br />Know what to do next.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-text-muted">Fortify brings prospect research, outreach drafts and follow-ups into one workspace, with your business context behind the work.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3"><Link href="/login" className="btn-primary">Find your first prospect <ArrowRight size={16}/></Link><Link href="#example" className="btn-secondary">See an example</Link></div>
          <p className="mt-5 text-sm text-text-muted">Sign in with Discord to get started. Review your draft before sending it.</p>
        </div>
      </section>
      <section id="example" className="scroll-mt-20 border-b border-bg-border px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">Illustrative example</p>
            <h2 className="text-3xl font-bold tracking-tight">A result you can work with.</h2>
            <p className="mt-3 text-text-muted">See how a prospect, an outreach draft and a next action can sit together. This is sample content, not a customer outcome.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-bg-border bg-bg-card p-6">
              <div className="mb-5 flex items-center gap-2 text-sm text-text-muted"><Search size={17}/> Saved prospect</div>
              <h3 className="text-xl font-semibold">Northside Barbers</h3>
              <p className="mt-1 text-sm text-text-muted">Leeds · Local services</p>
              <div className="mt-6 border-t border-bg-border pt-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-text-muted">Research note</p>
                <p className="mt-2 text-sm leading-6">Review the business website and booking journey before contacting the owner.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-bg-border bg-bg-card p-6">
              <div className="mb-5 flex items-center gap-2 text-sm text-text-muted"><Send size={17}/> Outreach draft</div>
              <p className="font-medium">Subject: a booking idea for Northside</p>
              <p className="mt-3 text-sm leading-6 text-text-muted">Hi Sam, I work with local businesses on their online booking journey. I had an idea for Northside and would be happy to share it if useful.</p>
              <span className="mt-5 inline-flex rounded-full border border-bg-border px-3 py-1 text-xs text-text-muted">For your review</span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-bg-border bg-bg-card p-5 text-sm">
            <span className="flex items-center gap-2"><ChartNoAxesCombined size={17}/> Next action</span>
            <span className="text-text-muted">Review draft and record follow-up</span>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mb-10 max-w-2xl"><h2 className="text-3xl font-bold tracking-tight">A clear path from prospect to conversation.</h2><p className="mt-3 text-text-muted">Start with a prospect. Review the work Fortify prepares. Decide what happens next.</p></div>
        <div className="grid gap-4 md:grid-cols-3">{steps.map(({ icon: Icon, title, detail }, index) => <div key={title} className="rounded-2xl border border-bg-border bg-bg-card p-6"><div className="mb-6 flex items-center justify-between"><Icon size={22} className="text-[var(--accent)]"/><span className="text-sm text-text-muted">0{index + 1}</span></div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-text-muted">{detail}</p></div>)}</div>
      </section>
      <section className="border-y border-bg-border bg-bg-card/40 px-4 py-20 sm:px-6"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center"><div><h2 className="text-3xl font-bold tracking-tight">Your business context, carried through.</h2><p className="mt-4 text-text-muted">Set up who you serve and how you speak. Fortify uses that context as you research leads and prepare messages.</p></div><div className="space-y-4">{["See why a prospect fits", "Review and edit before outreach", "Keep the next action visible"].map(item => <div key={item} className="flex items-center gap-3 rounded-xl border border-bg-border bg-bg p-4"><Check size={17} className="text-[var(--accent)]"/><span>{item}</span></div>)}</div></div></section>
      <section className="px-4 py-20 text-center sm:px-6"><h2 className="text-3xl font-bold">Ready to find your next opportunity?</h2><p className="mx-auto mt-3 max-w-xl text-text-muted">Start with your business and build a clearer path from prospect to conversation.</p><Link href="/login" className="btn-primary mt-7">Get started <ArrowRight size={16}/></Link><p className="mt-5"><Link href="/pricing" className="text-sm text-text-muted underline underline-offset-4">View plans and pricing</Link></p></section>
    </main>
    <Footer />
  </>;
}
