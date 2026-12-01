import { useEffect } from 'react'
import { ArrowLeft, Github } from 'lucide-react'
import { BrainBackdrop } from '../components/BrainBackdrop'
import { Reveal } from '../components/Reveal'
import { returnToPortfolioHome } from '../projectNavigation'

const features = [
  ['Conversational requirements gathering', 'Asks about symptoms, fixture type and measurements, and carries those details through product selection and follow-up questions.'],
  ['Text-based RAG', 'OpenAI text embeddings rank catalogue records. A separate local knowledge index retrieves reviewed technical passages for guidance with source links.'],
  ['CLIP-based image retrieval', 'A pretrained CLIP model running on CPU embeds uploaded photos and ranks catalogue images by cosine similarity. Text can reorder visually plausible candidates when both inputs are available.'],
  ['Candidate comparison', 'Product cards show matched attributes and unknowns. Verified dimension conflicts can rule out candidates, while missing specifications remain unverified.'],
  ['Specialist handoff', 'Offers a copyable summary. When ticket collection is enabled, users can review and consent to a SQLite ticket, with separate consent for photo attachment. A local staff dashboard supports review.'],
]

const technologies = ['Python', 'Streamlit', 'OpenAI API', 'CLIP', 'PyTorch', 'Transformers', 'SQLite', 'Docker', 'unittest']

export function PartLensPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'PartLens AI Case Study | Mandhagini Madhavan'
    window.scrollTo(0, 0)
    return () => { document.title = previousTitle }
  }, [])

  return (
    <div className="insightforge-page relative min-h-screen overflow-x-hidden bg-ink text-white">
      <BrainBackdrop />
      <a href="#case-study" className="sr-only z-[100] bg-white px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to case study</a>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-ink/80 backdrop-blur-xl">
        <div className="page-shell flex h-20 items-center justify-between">
          <a href="/" className="insightforge-heading text-sm font-semibold tracking-[0.22em] text-white" aria-label="Return to portfolio homepage">MM.</a>
          <a href="/" onClick={(event) => { event.preventDefault(); returnToPortfolioHome() }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-violet/25 bg-violet/[0.06] px-4 text-sm text-white/72 transition hover:border-violet/55 hover:text-white"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</a>
        </div>
      </header>
      <main id="case-study" className="relative z-10">
        <section className="relative flex min-h-[82vh] items-center pb-24 pt-36">
          <div className="page-shell">
            <Reveal className="max-w-5xl">
              <p className="insightforge-eyebrow">Working prototype · 2026</p>
              <h1 className="insightforge-heading mt-8 text-5xl font-semibold leading-tight tracking-[-0.055em] sm:text-7xl lg:text-[6.2rem]">PartLens <span className="text-gold">AI</span></h1>
              <p className="mt-8 max-w-4xl text-lg leading-8 text-white/65 sm:text-xl">A conversational assistant that helps customers narrow down bathroom spare parts using symptoms, measurements and photos.</p>
              <a href="https://github.com/MandhaginiMadhavan/partlens-ai" target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 text-sm font-semibold transition hover:border-violet/55 hover:bg-violet/[0.09]"><Github size={17} aria-hidden="true" /> View GitHub</a>
            </Reveal>
          </div>
        </section>
        <section className="border-y border-white/[0.07] bg-surface/55 py-20 sm:py-24">
          <Reveal className="page-shell">
            <p className="insightforge-eyebrow">Business problem</p>
            <h2 className="insightforge-heading mt-4 text-3xl font-semibold sm:text-4xl">Finding the right spare part</h2>
            <p className="mt-5 max-w-3xl leading-8 text-white/60">Bathroom fittings can look alike while using different connections. A customer may have only a photo, a symptom or incomplete measurements. PartLens narrows the search and carries the evidence into a specialist handoff when needed. This could reduce repeat enquiries and incorrect orders. Those business outcomes have yet to be measured.</p>
          </Reveal>
        </section>
        <section className="py-20 sm:py-24">
          <div className="page-shell">
            <Reveal><h2 className="insightforge-heading text-3xl font-semibold sm:text-4xl">What I Built</h2></Reveal>
            <div className="mt-12 grid gap-x-12 lg:grid-cols-2">
              {features.map(([title, description]) => (
                <Reveal key={title} className="border-t border-white/[0.09] py-7">
                  <h3 className="insightforge-heading text-base font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{description}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10 max-w-[45rem]">
              <figure>
                <img src="/assets/partlens-catalogue-recommendations.jpg" width={720} height={505} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl border border-violet/25" alt="PartLens displays three shower-head candidates with product IDs, matched attributes and a reminder to check fit before ordering." />
                <figcaption className="mt-3 text-sm leading-6 text-white/60">Catalogue recommendations for a fictional replacement enquiry.</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
        <section className="border-y border-white/[0.07] bg-surface/60 py-20 sm:py-24">
          <Reveal className="page-shell">
            <h2 className="insightforge-heading text-3xl font-semibold sm:text-4xl">System Architecture</h2>
            <div className="insightforge-architecture mt-12">
              <div className="insightforge-flow-node is-gold">Streamlit chat → intent routing and requirement gathering</div>
              <div className="insightforge-flow-connector" aria-hidden="true"><span /></div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="insightforge-flow-node">Text → catalogue embeddings and a separate reviewed knowledge index</div>
                <div className="insightforge-flow-node">Photo → local CLIP embeddings and cosine-similarity ranking</div>
              </div>
              <div className="insightforge-flow-connector" aria-hidden="true"><span /></div>
              <div className="insightforge-flow-node">Technical guidance or candidate cards with attribute checks and fit caveats</div>
              <p className="mt-6 text-sm leading-6 text-white/60">Separate support path: specialist request → copyable summary or consent form → optional SQLite ticket → local staff dashboard.</p>
            </div>
          </Reveal>
        </section>
        <section className="py-20 sm:py-24">
          <Reveal className="page-shell">
            <h2 className="insightforge-heading text-3xl font-semibold sm:text-4xl">Technologies &amp; Verification</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">{technologies.map((technology) => <li key={technology} className="skill-tag">{technology}</li>)}</ul>
            <p className="mt-6 font-medium text-gold">67 automated tests passed on the published repository revision.</p>
            <p className="mt-6 max-w-3xl leading-8 text-white/60">The prototype ranks candidates for review. The current catalogue lacks verified fit dimensions and manufacturer compatibility data. The retrieval checks use catalogue examples and a small control set, so accuracy on new customer photos remains unvalidated.</p>
          </Reveal>
        </section>
      </main>
    </div>
  )
}
