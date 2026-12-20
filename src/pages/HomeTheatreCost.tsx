import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { CinemaEnquiryForm } from "@/pages/HomeTheatre";
import { cinemaTiers, CINEMA_GUIDE_YEAR } from "@/data/cinemaTiers";
import { OFFICE_STREET, OFFICE_PIN } from "@/lib/business";
import { brandLogos } from "@/data/brandLogos";
import purpleRoom from "@/assets/cinema/purple-room-hero.jpg";
import mediaRoom from "@/assets/rooms/living-room.jpg";
import privateTheatre from "@/assets/rooms/private-theatre.jpg";
import cinemaRoom from "@/assets/cinema/cine-room.jpg";
import auditorium from "@/assets/cinema/case-study-auditorium.jpg";

const tierImages = {
  D: { src: mediaRoom, alt: "Living-room cinema inspiration" },
  C: { src: privateTheatre, alt: "Dedicated private theatre inspiration" },
  B: { src: cinemaRoom, alt: "Reference cinema seating and interiors inspiration" },
  A: { src: auditorium, alt: "Private auditorium design inspiration" },
  S: { src: purpleRoom, alt: "Immersive cinema design inspiration" },
};
const guideBrands = ["Wharfedale", "PMC", "REL (Subwoofer)", "Trinnov", "Meyer Sound", "Sony BRAVIA", "Christie", "SIM2"];

const PATH = "/home-theatre-cost-bangalore";
const lowest = cinemaTiers[0];
const highest = cinemaTiers[cinemaTiers.length - 1];

const drivers = [
  {
    title: "The room itself",
    body: "Size, ceiling height and how much sound must be kept in — and out. Isolating a room from the rest of the home is building work, and it scales with the room.",
  },
  {
    title: "Acoustic treatment",
    body: "Soundproofing stops sound leaving the room; acoustic treatment shapes how it sounds inside. Reference rooms need both, designed together.",
  },
  {
    title: "Sound system",
    body: "The speaker layout, the number of subwoofers, amplification and the processor that calibrates them to your room.",
  },
  {
    title: "Picture",
    body: "A large display suits a media room. A dedicated cinema moves to laser projection and an acoustically transparent screen with speakers behind it.",
  },
  {
    title: "Seating and interiors",
    body: "The number of seats and rows, the finish of walls and ceilings, lighting scenes and the joinery that conceals the equipment.",
  },
  {
    title: "Quiet air and power",
    body: "Air-conditioning has to be silent in a cinema, and larger systems need a ventilated equipment room of their own.",
  },
];

const questions = [
  {
    q: "How much does a home theatre cost in Bangalore?",
    a: `For ${CINEMA_GUIDE_YEAR}, Qubix reference configurations start from ${lowest.from} for a media room or living cinema and reach ${highest.from} – ${highest.to} for a Meyer Sound Constellation room. Dedicated private cinemas start from ${cinemaTiers[1].from}.`,
  },
  {
    q: "What is included in these figures?",
    a: "The configurations describe the intended design, acoustic work, sound and picture system, seating and control for each reference room. They are not a fixed bill of quantities. The written proposal confirms equipment, building work, installation, calibration, exclusions and tax treatment for your project.",
  },
  {
    q: "Do I need a dedicated room?",
    a: "No. A media room is a different brief from a dedicated cinema: it stays part of daily life, with concealed equipment and a display or motorised screen. It is also where our configurations begin.",
  },
  {
    q: "How long does a home theatre take to build?",
    a: "From brief to handover, a dedicated cinema typically takes 14–20 weeks, including design, the civil and acoustic build, installation and calibration.",
  },
  {
    q: "Can I experience a room before deciding?",
    a: `Yes. The Purple Room Cinema is at our Experience Center at ${OFFICE_STREET}, Bangalore ${OFFICE_PIN}. Visits are private and by appointment.`,
  },
];

export function HomeTheatreCost() {
  const title = `Home Theatre Cost in Bangalore — ${CINEMA_GUIDE_YEAR} Guide`;
  const description = `What a custom home theatre costs in Bangalore in ${CINEMA_GUIDE_YEAR}: five Qubix reference configurations from ${lowest.from} media rooms to ${highest.to} Constellation cinemas, with the sound, picture, acoustics and seating in each.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description,
        mainEntityOfPage: `https://qubixhifi.com${PATH}`,
        author: { "@type": "Organization", name: "Qubix", url: "https://qubixhifi.com" },
        publisher: { "@type": "Organization", name: "Qubix", url: "https://qubixhifi.com" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://qubixhifi.com/" },
          { "@type": "ListItem", position: 2, name: "Home Theatre", item: "https://qubixhifi.com/home-theatre" },
          { "@type": "ListItem", position: 3, name: "Cost Guide", item: `https://qubixhifi.com${PATH}` },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO title={title} description={description} path={PATH} type="article" jsonLd={jsonLd} />

      <section className="pt-32 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-5">
            {CINEMA_GUIDE_YEAR} cost guide · Bangalore
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-medium leading-[1.08] mb-6">
            What a home theatre costs in Bangalore.
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            A custom home theatre from Qubix starts from {lowest.from} for a media room and goes beyond{" "}
            {highest.from} for a Meyer Sound Constellation cinema. Below are five reference configurations —
            what goes into each, and where its investment begins.
          </p>
          <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-3xl mt-4">
            These are indicative {CINEMA_GUIDE_YEAR} figures for complete rooms, not equipment packages. Every
            cinema is designed around its room, so your figure follows a conversation and a site visit.
          </p>
          <figure className="mt-8">
            <img
              src={purpleRoom}
              alt="Cinema interiors with a large screen and immersive lighting"
              className="w-full aspect-[16/9] md:aspect-[21/9] object-cover rounded-sm"
            />
            <figcaption className="font-body text-xs text-muted-foreground mt-3">
              A room-first approach: picture, sound, seating and lighting designed together.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pb-16 px-6" aria-labelledby="cost-summary">
        <div className="max-w-4xl mx-auto">
          <h2 id="cost-summary" className="font-display text-2xl md:text-3xl font-medium mb-6">
            At a glance
          </h2>
          <div className="overflow-x-auto border border-border rounded-sm">
            <table className="w-full text-left font-body text-sm">
              <caption className="sr-only">
                Indicative {CINEMA_GUIDE_YEAR} starting investment for Qubix home theatre reference configurations in Bangalore
              </caption>
              <thead>
                <tr className="border-b border-border bg-card">
                  <th scope="col" className="px-4 py-3 font-medium text-muted-foreground">Tier</th>
                  <th scope="col" className="px-4 py-3 font-medium text-muted-foreground">Room</th>
                  <th scope="col" className="px-4 py-3 font-medium text-muted-foreground whitespace-nowrap">Starting from</th>
                </tr>
              </thead>
              <tbody>
                {cinemaTiers.map((t) => (
                  <tr key={t.id} className="border-b border-border last:border-b-0">
                    <th scope="row" className="px-4 py-4 font-display text-xl font-medium text-primary align-top">
                      <a href={`#tier-${t.id.toLowerCase()}`} className="hover:underline">{t.id}</a>
                    </th>
                    <td className="px-4 py-4 align-top">
                      <span className="block text-foreground">{t.name}</span>
                      <span className="block text-muted-foreground">{t.scope}</span>
                    </td>
                    <td className="px-4 py-4 align-top text-foreground whitespace-nowrap">
                      {t.from} – {t.to}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-card/30" aria-labelledby="cost-tiers">
        <div className="max-w-5xl mx-auto">
          <h2 id="cost-tiers" className="font-display text-3xl md:text-5xl font-medium mb-10">
            The five reference configurations
          </h2>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
            Images illustrate room styles, not the exact configuration or a completed project at the stated price.
          </p>
          <div className="space-y-6">
            {cinemaTiers.map((t) => (
              <article
                key={t.id}
                id={`tier-${t.id.toLowerCase()}`}
                aria-label={`Tier ${t.id}: ${t.name}`}
                className="scroll-mt-28 border border-border bg-card rounded-sm overflow-hidden"
              >
                <div className="grid md:grid-cols-[2fr_3fr] border-b border-border">
                  <img
                    src={tierImages[t.id].src}
                    alt={tierImages[t.id].alt}
                    loading="lazy"
                    className="w-full aspect-video md:aspect-auto md:h-[280px] object-cover"
                  />
                <div className="flex flex-col justify-center gap-5 p-6 md:p-8">
                  <div>
                    <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-2">Tier {t.id}</p>
                    <h3 className="font-display text-2xl md:text-3xl font-medium">{t.name}</h3>
                    <p className="font-body text-sm text-muted-foreground mt-1">{t.scope}</p>
                  </div>
                  <div>
                    <p className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1">
                      Indicative starting investment
                    </p>
                    <p className="font-display text-2xl md:text-3xl text-foreground">
                      {t.from} – {t.to}
                    </p>
                  </div>
                </div>
                </div>
                <div className="px-6 md:px-8 pt-6">
                  <h4 className="font-body text-xs tracking-wider uppercase text-primary mb-2">Best suited for</h4>
                  <p className="font-body text-sm text-foreground/90 leading-relaxed">{t.bestFor}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
                  <div>
                    <h4 className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-3">Sound &amp; picture</h4>
                    <ul className="space-y-2 font-body text-sm text-foreground/90 leading-relaxed list-disc pl-5">
                      {t.system.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-3">Acoustics, seating &amp; room</h4>
                    <ul className="space-y-2 font-body text-sm text-foreground/90 leading-relaxed list-disc pl-5">
                      {t.room.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="grid lg:grid-cols-3 gap-6 p-6 md:p-8 border-t border-border bg-background/30">
                  <div>
                    <h4 className="font-display text-xl font-medium mb-3">The layout, explained</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{t.layoutExplanation}</p>
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-medium mb-3">Plan for the room</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{t.planningNote}</p>
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-medium mb-3">What makes it different</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{t.experience}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6 border-b border-border" aria-labelledby="guide-technology">
        <div className="max-w-5xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Sound &amp; picture</p>
          <h2 id="guide-technology" className="font-display text-3xl md:text-4xl font-medium mb-4">
            Technology behind the experience
          </h2>
          <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-3xl mb-8">
            Selected brands from our cinema ecosystem. These are examples, not a fixed equipment list for every tier;
            the final selection follows your room, performance goals and investment.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {guideBrands.map((brand) => (
              <div key={brand} className="border border-border bg-card/30 h-28 flex items-center justify-center p-6">
                <img src={brandLogos[brand]} alt={`${brand} logo`} loading="lazy" className="w-full max-w-[150px] max-h-14 object-contain brightness-0 invert" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="cost-drivers">
        <div className="max-w-5xl mx-auto">
          <h2 id="cost-drivers" className="font-display text-3xl md:text-5xl font-medium mb-4">
            What moves the figure
          </h2>
          <p className="font-body text-base text-muted-foreground leading-relaxed max-w-3xl mb-10">
            Two cinemas with the same speaker count can differ widely. These are the decisions that matter most.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {drivers.map((d) => (
              <div key={d.title} className="border border-border rounded-sm p-6">
                <h3 className="font-display text-xl font-medium mb-2">{d.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-card/30" aria-labelledby="cost-questions">
        <div className="max-w-3xl mx-auto">
          <div className="border border-border p-6 md:p-8 mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-medium mb-4">Before comparing quotations</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
              Compare the complete scope, not just the speaker count. Ask for these points in writing:
            </p>
            <ul className="list-disc pl-5 space-y-2 font-body text-sm text-foreground/90 leading-relaxed">
              <li>Finished room dimensions, ceiling height, seats, rows and viewing distance.</li>
              <li>Exact equipment models, screen size and the proposed speaker layout.</li>
              <li>Acoustic treatment versus sound isolation, with the building work clearly identified.</li>
              <li>Seating, interiors, wiring, electrical work and air-conditioning responsibilities.</li>
              <li>Installation, calibration, handover, warranty and ongoing support.</li>
              <li>GST treatment and any exclusions or site-dependent costs.</li>
            </ul>
            <p className="font-body text-xs text-muted-foreground leading-relaxed mt-4">
              The ranges above are indicative. Your project proposal—not this reference guide—defines the final inclusions and investment.
            </p>
          </div>
          <h2 id="cost-questions" className="font-display text-3xl md:text-5xl font-medium mb-10">
            Common questions
          </h2>
          <dl className="space-y-8">
            {questions.map((f) => (
              <div key={f.q}>
                <dt className="font-display text-xl font-medium mb-2">{f.q}</dt>
                <dd className="font-body text-sm text-muted-foreground leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 lg:py-20 px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-5">Your room</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium mb-5">
              Find where your cinema sits.
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
              Tell us about your room and we will suggest the configuration that suits it — or bring your floor
              plan to our Experience Center at {OFFICE_STREET}, Bangalore {OFFICE_PIN}.
            </p>
            <div className="flex flex-col gap-3 font-body text-sm">
              <Link to="/home-automation-cost-bangalore" className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                Explore the 2027 Home Automation Guide <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/home-theatre" className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                How we design a home theatre <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/experience-center" className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                Visit the Experience Center <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div id="cost-enquiry" className="scroll-mt-28">
            <CinemaEnquiryForm sourceForm="Home Theatre Cost Guide Form" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
