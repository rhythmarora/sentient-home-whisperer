import { Link } from "react-router-dom";
import { ArrowRight, Lightbulb, PanelTop, Thermometer, Music, SlidersHorizontal, Cable } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { brandLogos } from "@/data/brandLogos";
import controlRoom from "@/assets/command-control-center.webp.asset.json";
import livingRoom from "@/assets/rooms/living-room.jpg";
import { OFFICE_STREET, OFFICE_PIN } from "@/lib/business";

const PATH = "/home-automation-cost-bangalore";
const title = "Home Automation in Bangalore — 2027 Cost & Planning Guide";
const description = "Plan wired home automation in Bangalore for 2027: KNX and Crestron, lighting, curtains, climate and AV integration, reference scopes and the decisions that shape cost.";
const enquiry = "/contact?interest=home-automation";

const functions = [
  { icon: Lightbulb, title: "Lighting", text: "Switching, dimming and scenes for reading, dining, entertaining and winding down. Start with the lighting circuit schedule and the fixtures you intend to use." },
  { icon: PanelTop, title: "Curtains & blinds", text: "Coordinate daylight and privacy. Confirm the number of motors, window sizes, tracks, power provision and which supplier is responsible for each." },
  { icon: Thermometer, title: "Climate", text: "Bring compatible air-conditioning controls into the daily routine. The AC make, control interface and number of independent zones determine the integration." },
  { icon: Music, title: "Audio & video", text: "Bring music and cinema controls into home scenes. Speakers, displays, amplifiers and video distribution are a separate AV scope unless explicitly included." },
  { icon: SlidersHorizontal, title: "Everyday control", text: "Choose tactile keypads, touch panels and carefully scoped app control. A useful scene should be easy for family and guests to operate—not just impressive in a demonstration." },
  { icon: Cable, title: "Infrastructure", text: "Plan control cabling, electrical panels, network connections and service access before interiors are finished. Document what happens if the internet or a controller is unavailable." },
];
const configurations = [
  { name: "Focused living spaces", for: "An apartment or a defined group of rooms where lighting and curtains are the priority.", scope: ["A room-by-room lighting circuit and dimming schedule.", "Curtain or blind control where motors are specified.", "Physical keypads and a small set of agreed scenes.", "Wired control infrastructure, programming and handover."], planning: "Count circuits, motors and keypad locations—not just bedrooms. Reserve panel space and verify dimmer compatibility before ordering fixtures." },
  { name: "Integrated whole home", for: "A residence where lighting, shading, climate and entertainment should work together.", scope: ["Coordinated lighting and shading across the agreed rooms.", "Integration of compatible climate systems.", "Keypads and selected touch panels, with agreed app functions.", "AV integration and arrival, evening and away scenes as specified."], planning: "Agree the boundary between automation, AV, AC and security suppliers. Document each integration and the experience it must deliver." },
  { name: "Large residence & custom control", for: "A villa or substantial residence with multiple floors, more zones and a bespoke operating brief.", scope: ["A detailed control and panel schedule for every floor.", "Custom scenes and interfaces where the brief requires them.", "Coordination with AV, access and other compatible systems.", "Documented commissioning, training and an ongoing service proposal."], planning: "Allow space for serviceable equipment, floor-wise distribution and network design. Agree backup power, manual control and failure behaviour in the engineering brief." },
];
const drivers = [
  ["Circuit count, not square feet alone", "Two equally sized homes can have very different lighting schedules. Separate switched circuits, dimmed circuits and the type of dimming all affect the scope."],
  ["Keypads and finishes", "The number of control points, their materials and engraving, and the mix of keypads and touch panels shape both the experience and investment."],
  ["Integration depth", "Controlling one AC zone is different from coordinating several systems. List the exact equipment and interfaces rather than assuming everything connects."],
  ["New build or retrofit", "Early design allows cabling and panel space to be coordinated with the architect. A finished home needs a survey to establish feasible wired pathways and any making-good work."],
  ["Programming and commissioning", "Define the scenes, test each agreed function and train the household. Installation alone does not describe a complete automation handover."],
  ["Support and documentation", "Ask for labelled drawings, project backups where applicable, warranty responsibilities and service terms. Confirm what is included and what is chargeable later."],
];
const faqs = [
  ["How much does home automation cost in Bangalore in 2027?", "Qubix quotes wired automation against the actual lighting circuits, curtain motors, climate zones, interfaces and integrations in your home. This guide explains the scope rather than publishing an unverified starting price. A written proposal sets out the investment, inclusions, exclusions and GST treatment."],
  ["Is KNX a brand?", "KNX is a home and building control standard with a multi-manufacturer ecosystem, not a single equipment brand. It supports several communication methods. This guide focuses on wired KNX design, with the actual manufacturers and models identified in the proposal."],
  ["Do you recommend wireless automation products?", "Wireless products can work very well. Qubix does not promote wireless automation products; our approach here is wired-first. That is a design choice, not a claim that all wireless systems perform poorly."],
  ["Does wired automation mean no Wi-Fi in the home?", "No. A home can have Wi-Fi for phones and other devices while its core automation uses wired infrastructure. App control and remote services have their own network requirements; ask which functions work locally and which require internet access."],
  ["Can KNX and Crestron be used together?", "They can form part of a coordinated design where compatible interfaces and the project brief support it. They are not automatically interchangeable. The proposal should identify the control responsibilities, interfaces and functions to be tested."],
  ["Can a completed home be automated?", "Start with a site survey. Existing conduits, wiring, panel space and accessible routes determine what a wired retrofit can achieve. We do not use this guide to recommend wireless alternatives."],
];

export function HomeAutomationCost() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: title, description, mainEntityOfPage: `https://qubixhifi.com${PATH}`, author: { "@type": "Organization", name: "Qubix", url: "https://qubixhifi.com" }, publisher: { "@type": "Organization", name: "Qubix", url: "https://qubixhifi.com" } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://qubixhifi.com/" }, { "@type": "ListItem", position: 2, name: "2027 Home Automation Guide", item: `https://qubixhifi.com${PATH}` }] },
    ],
  };
  return (
    <Layout>
      <SEO title={title} description={description} path={PATH} type="article" jsonLd={jsonLd} />
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-5">2027 cost &amp; planning guide · Bangalore</p>
          <h1 className="font-display text-4xl md:text-6xl font-medium leading-[1.08] mb-6 max-w-4xl">Home automation.<br />Designed into your home.</h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">Lighting, curtains, climate and entertainment—coordinated around the way you live. A practical guide to planning wired home automation with KNX and Crestron, and understanding what shapes the investment.</p>
          <div className="flex flex-wrap gap-4 mt-7">
            <Link to={enquiry} className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-body text-sm font-medium rounded-sm">Discuss my automation project <ArrowRight className="w-4 h-4" /></Link>
            <a href="#automation-configurations" className="inline-flex items-center px-6 py-3 border border-border font-body text-sm">Explore reference scopes</a>
          </div>
          <figure className="mt-8">
            <img src={controlRoom.url} alt="Qubix command and control experience zone" className="w-full aspect-video md:aspect-[21/9] object-cover rounded-sm" />
            <figcaption className="font-body text-xs text-muted-foreground mt-3">Start with the experience you want to control, then design the infrastructure behind it.</figcaption>
          </figure>
        </div>
      </section>

      <section className="py-12 px-6 border-y border-border bg-card/30">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div><p className="font-body text-xs tracking-wider uppercase text-primary mb-3">The Qubix approach</p><h2 className="font-display text-3xl md:text-4xl font-medium mb-4">Wired-first. By design.</h2><p className="font-body text-sm text-muted-foreground leading-relaxed">Wireless products can work very well. Qubix does not promote wireless automation products. We focus on wired control infrastructure, coordinated with the architecture, electrical design and long-term service needs of your home.</p></div>
          <div><h2 className="font-display text-2xl font-medium mb-4">How to use this guide</h2><p className="font-body text-sm text-muted-foreground leading-relaxed">These are reference scopes, not fixed packages or guaranteed inclusions. Investment is quoted individually after reviewing your drawings and requirements. Compare the circuit schedule, equipment and delivery responsibilities—not a headline price per square foot.</p></div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="automation-platforms">
        <div className="max-w-5xl mx-auto">
          <h2 id="automation-platforms" className="font-display text-3xl md:text-5xl font-medium mb-8">Two foundations. One considered home.</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <article className="border border-border bg-card/30 p-6 md:p-8"><img src={brandLogos.KNX} alt="KNX logo" loading="lazy" className="h-14 w-40 object-contain object-left brightness-0 invert mb-6" /><h3 className="font-display text-2xl mb-3">KNX · a control standard</h3><p className="font-body text-sm text-muted-foreground leading-relaxed">A multi-manufacturer ecosystem for building control. Our focus is wired KNX: specify compatible devices, the control cabling, panels and programming as one coordinated design. KNX also supports other communication methods; the name alone does not mean a system is wired.</p><a href="https://www.knx.org/knx-technology" target="_blank" rel="noopener noreferrer" className="inline-flex mt-5 font-body text-xs text-primary underline">Explore the KNX standard</a></article>
            <article className="border border-border bg-card/30 p-6 md:p-8"><img src={brandLogos.Crestron} alt="Crestron logo" loading="lazy" className="h-14 w-40 object-contain object-left brightness-0 invert mb-6" /><h3 className="font-display text-2xl mb-3">Crestron · coordinated control</h3><p className="font-body text-sm text-muted-foreground leading-relaxed">A home-control platform spanning lighting, shades, climate and entertainment. The choice between Crestron Home and a custom control solution follows your brief. We specify the wired equipment and compatible integrations rather than treating every product as interchangeable.</p><Link to="/brands/crestron-home" className="inline-flex items-center gap-2 mt-5 font-body text-xs text-primary">Discover Crestron Home <ArrowRight className="w-4 h-4" /></Link></article>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-card/30" aria-labelledby="automation-functions"><div className="max-w-5xl mx-auto"><h2 id="automation-functions" className="font-display text-3xl md:text-5xl font-medium mb-8">What are you actually automating?</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{functions.map((f) => <div key={f.title} className="p-6 border border-border"><f.icon className="w-6 h-6 text-primary mb-4" /><h3 className="font-display text-2xl mb-3">{f.title}</h3><p className="font-body text-sm text-muted-foreground leading-relaxed">{f.text}</p></div>)}</div></div></section>

      <section id="automation-configurations" className="scroll-mt-28 py-16 px-6" aria-labelledby="automation-scopes"><div className="max-w-5xl mx-auto"><p className="font-body text-xs uppercase tracking-wider text-primary mb-3">Choose the scope before the equipment</p><h2 id="automation-scopes" className="font-display text-3xl md:text-5xl font-medium mb-8">Three reference configurations</h2><div className="space-y-5">{configurations.map((c, i) => <article key={c.name} aria-label={c.name} className="border border-border bg-card/30 p-6 md:p-8"><div className="grid md:grid-cols-2 gap-8"><div><p className="font-body text-xs tracking-wider text-primary mb-3">0{i + 1} · Individually quoted</p><h3 className="font-display text-2xl md:text-3xl mb-3">{c.name}</h3><p className="font-body text-sm text-muted-foreground leading-relaxed">{c.for}</p></div><ul className="font-body text-sm text-foreground/90 leading-relaxed list-disc pl-5 space-y-2">{c.scope.map((s) => <li key={s}>{s}</li>)}</ul></div><p className="mt-6 pt-5 border-t border-border font-body text-sm text-muted-foreground leading-relaxed"><span className="text-foreground">Planning priority: </span>{c.planning}</p></article>)}</div></div></section>

      <section className="py-16 px-6 bg-card/30" aria-labelledby="automation-cost-drivers"><div className="max-w-5xl mx-auto"><h2 id="automation-cost-drivers" className="font-display text-3xl md:text-5xl font-medium mb-8">What shapes the cost</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{drivers.map(([name, text]) => <div key={name} className="border border-border p-6"><h3 className="font-display text-xl mb-3">{name}</h3><p className="font-body text-sm text-muted-foreground leading-relaxed">{text}</p></div>)}</div></div></section>

      <section className="py-16 px-6"><div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center"><img src={livingRoom} alt="Living-room design inspiration for coordinated lighting and entertainment" loading="lazy" className="w-full aspect-video object-cover" /><div><h2 className="font-display text-3xl md:text-4xl mb-5">Before comparing quotations</h2><ul className="font-body text-sm text-muted-foreground leading-relaxed list-disc pl-5 space-y-3"><li>Get a room-by-room circuit, motor, keypad and climate-zone schedule.</li><li>Ask for exact models, integration interfaces and a scene list.</li><li>Separate control equipment from light fixtures, curtain motors, AC and AV equipment.</li><li>Confirm cabling, panels, electrical work and making-good responsibilities.</li><li>Include commissioning, training, documentation and service terms.</li><li>State GST, exclusions and any optional remote services in writing.</li></ul></div></div></section>

      <section className="py-16 px-6 bg-card/30" aria-labelledby="automation-faq"><div className="max-w-3xl mx-auto"><h2 id="automation-faq" className="font-display text-3xl md:text-5xl mb-10">Common questions</h2><dl className="space-y-8">{faqs.map(([q, a]) => <div key={q}><dt className="font-display text-xl font-medium mb-2">{q}</dt><dd className="font-body text-sm text-muted-foreground leading-relaxed">{a}</dd></div>)}</dl></div></section>

      <section className="py-16 px-6"><div className="max-w-5xl mx-auto"><p className="font-body text-xs tracking-wider uppercase text-primary mb-3">Bangalore · by appointment</p><h2 className="font-display text-3xl md:text-5xl mb-5">Bring your floor plan. Start with your life.</h2><p className="font-body text-base text-muted-foreground leading-relaxed max-w-3xl mb-7">Discuss your project at our centrally located Bangalore CBD Experience Center and workspace—over 10,000 sq ft of technology experiences. Find us at {OFFICE_STREET}, Bangalore {OFFICE_PIN}.</p><Link to={enquiry} className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-body text-sm font-medium rounded-sm">Discuss my automation project <ArrowRight className="w-4 h-4" /></Link><div className="flex flex-wrap gap-x-8 gap-y-3 mt-8 font-body text-sm"><Link to="/experience-center" className="inline-flex items-center gap-2">Visit the Experience Center <ArrowRight className="w-4 h-4" /></Link><Link to="/home-theatre-cost-bangalore" className="inline-flex items-center gap-2">2027 Home Theatre Cost Guide <ArrowRight className="w-4 h-4" /></Link></div></div></section>
    </Layout>
  );
}
