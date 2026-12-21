import { useRef, useState } from "react";
import { z } from "zod";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Sparkles,
  Armchair,
  Projector,
  Tv,
  Volume2,
  Speaker,
  Film,
  Trophy,
  Gamepad2,
  Music,
  Mic2,
  Heart,
  Check,
  ArrowRight,
  Phone,
  MapPin,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import caseStudyAuditorium from "@/assets/cinema/case-study-auditorium.jpg";
import purpleRoomHero from "@/assets/cinema/purple-room-hero.jpg";
import privateTheatre from "@/assets/rooms/private-theatre.jpg";
import cinemaScreen from "@/assets/experiences/cinema.jpg";
import cinemaSeating from "@/assets/cinema/cine-room.jpg";
import pmcDolbyAtmos from "@/assets/brands/pmc-dolby-atmos.png";
import mediaRoom from "@/assets/rooms/living-room.jpg";
import loungeCinema from "@/assets/rooms/bar-lounge.jpg";
import { brandLogos } from "@/data/brandLogos";
import thxCertificate from "@/assets/credentials/rhythm-thx-video-calibration.png";
import meyerCertificate from "@/assets/credentials/rhythm-meyer-constellation.png";
import cediaCertified from "@/assets/credentials/cedia-certified.png.asset.json";
import cediaRp22 from "@/assets/credentials/cedia-rp22.webp.asset.json";
import cediaCpd from "@/assets/credentials/cedia-cpd.webp.asset.json";
import pvaLogo from "@/assets/credentials/pva-logo.png.asset.json";
import { submitLead, BELOW_MINIMUM_BUDGET, SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_HREF, SUPPORT_WHATSAPP_HREF } from "@/lib/leads";
import { OFFICE_STREET, OFFICE_PIN, OFFICE_MAPS_URL } from "@/lib/business";
import { LeadErrorNotice } from "@/components/forms/LeadErrorNotice";
import { NAME_MESSAGE, PHONE_MESSAGE, nameProblem, phoneProblem } from "@/lib/contactChecks";
import { FormPrivacyNote } from "@/components/forms/FormPrivacyNote";

const pillars = [
  {
    title: "THX-trained team",
    body: "Our cinema designers are THX-trained — sightlines, acoustics and calibration are engineered, not estimated.",
  },
  {
    title: "One team, end to end",
    body: "Room design, acoustics, interiors, equipment integration and calibration — coordinated as one project, not separate purchases.",
  },
  {
    title: "Built and calibrated in-house",
    body: "Your room is measured and tuned by our team, with handover and ongoing support after the first film.",
  },
];

const credentials = [
  "THX Certified Professional",
  "CEDIA Certified",
  "CEDIA RP22 Designer",
  "CEDIA CPD Educator",
  "PVA Certified",
  "Meyer Sound Constellation Certified",
  "Trinnov Certified",
];

const credentialImages: Record<string, { src: string; certificate?: boolean; originalColors?: boolean }> = {
  "THX Certified Professional": { src: thxCertificate, certificate: true },
  "CEDIA Certified": { src: cediaCertified.url, originalColors: true },
  "CEDIA RP22 Designer": { src: cediaRp22.url, originalColors: true },
  "CEDIA CPD Educator": { src: cediaCpd.url, originalColors: true },
  "PVA Certified": { src: pvaLogo.url },
  "Meyer Sound Constellation Certified": { src: meyerCertificate, certificate: true },
  "Trinnov Certified": { src: brandLogos.Trinnov },
};

function CredentialTicker() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  const renderItems = () => credentials.map((c) => (
    <li key={c} className="flex w-60 shrink-0 flex-col items-center justify-center gap-4 border border-border bg-background/60 rounded-sm px-5 py-5">
      <div className="flex h-24 w-full items-center justify-center">
        <img
          src={credentialImages[c].src}
          alt={credentialImages[c].certificate ? `${c} — Rhythm Arora certificate` : `${c} organization logo`}
          loading="lazy"
          className={`max-h-full w-full object-contain ${credentialImages[c].certificate || credentialImages[c].originalColors ? "" : c === "PVA Certified" ? "max-w-40 bg-foreground" : "max-w-40 brightness-0 invert"}`}
        />
      </div>
      <span className="font-body text-xs font-medium tracking-[0.08em] uppercase text-foreground leading-relaxed">{c}</span>
    </li>
  ));

  return (
    <>
      <div ref={ref} className={`overflow-hidden ${reducedMotion ? "overflow-x-auto" : ""}`} onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}>
        <div className={`flex w-max ${reducedMotion ? "" : "cinema-credential-ticker"}`} style={{ animationPlayState: inView && !paused && !interacting ? "running" : "paused" }}>
          <ul aria-label="Cinema credentials" className="flex gap-4 pr-4">{renderItems()}</ul>
          {!reducedMotion && <ul aria-hidden="true" className="flex gap-4 pr-4">{renderItems()}</ul>}
        </div>
      </div>
      {!reducedMotion && (
        <button type="button" onClick={() => setPaused(!paused)} className="mt-5 font-body text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          {paused ? "Resume credentials ticker" : "Pause credentials ticker"}
        </button>
      )}
    </>
  );
}

const stages = [
  {
    n: "01",
    title: "Brief & feasibility",
    short: "We start with how you watch — not what you want to buy.",
    detail:
      "A 90-minute consultation covers content type (movies, sport, gaming, concerts), seating count, day/night use, family vs. enthusiast preference, and architectural constraints. We return a feasibility note with room shape, seat count, screen size, and indicative investment band — before any design fee.",
  },
  {
    n: "02",
    title: "Acoustic shell",
    short: "The room is the most important speaker.",
    detail:
      "Decoupled walls, floating floor where possible, double-leaf construction for isolation, and a calibrated mix of absorption, diffusion and bass-trapping. We model RT60, modal response, and STC ratings before a single panel goes up. We model every cinema in EASE before construction begins — speaker placement, reflection paths, modal response, and RT60 are simulation-validated, not guessed.",
  },
  {
    n: "03",
    title: "Sightlines & seating geometry",
    short: "Every seat is the best seat.",
    detail:
      "Seat-to-screen ratios per THX/SMPTE, riser heights modelled in 3D, head-clearance and viewing-angle verified for every row. We design around the chair you'll buy — not a generic template. All sightlines are validated in photoreal 3D before a panel is ordered. You see your cinema before it is built.",
  },
  {
    n: "04",
    title: "Speaker & screen layout",
    short: "Reference-grade hardware, placed by the millimetre.",
    detail:
      "Speaker positions are derived from the room model, not the wall. Immersive sound with PMC, Meyer Sound or Wharfedale, supported by REL bass and Trinnov calibration. Projection from Christie or SIM2, or a Sony BRAVIA display, selected to suit the room.",
  },
  {
    n: "05",
    title: "Calibration & certification",
    short: "Measured. Tuned. Documented.",
    detail:
      "Trinnov room correction, Lumagen video processing, and a full measurement pass with calibrated mics and Spyder/Calman for video. You receive a signed calibration report — frequency response, decay, gamma, colour, the lot. Every Qubix cinema is delivered to CEDIA RP22 (audio) and RP32 (video) — the published industry standards. Ask your other shortlisted vendors which standards they design to.",
  },
  {
    n: "06",
    title: "Handover & care",
    short: "We don't disappear after the screen lights up.",
    detail:
      "We don't disappear after the screen lights up. Annual recalibration. Firmware and content-format management. Remote diagnostics. AV concierge for new releases and upgrades. Some Qubix cinemas have been under our care for over a decade.",
  },
];

const roomTypes = [
  {
    label: "Dedicated cinema",
    image: caseStudyAuditorium,
    imageAlt: "Dedicated cinema with tiered red recliners and acoustic wall finishes",
    body: "A fully isolated, acoustically engineered room. Reference projection, tiered seating, Atmos immersion.",
  },
  {
    label: "Media room",
    image: mediaRoom,
    imageAlt: "Family media room with a large display and comfortable lounge seating",
    body: "A multipurpose space — large screen by night, family room by day. Concealed speakers, motorised screen.",
  },
  {
    label: "Lounge cinema",
    image: loungeCinema,
    imageAlt: "Entertainment lounge with a home bar and relaxed seating",
    body: "A relaxed entertainment lounge — bar, gaming, casual film nights. Optimised for ambience over absolute reference.",
  },
];

const team = [
  {
    name: "Rhythm Arora",
    role: "Director, Qubix HiFi",
    creds: "CEDIA CPD Educator · CEDIA RP22 & RP32 Designer · THX-trained · PVA Certified · Meyer Sound Constellation · Trinnov · Crestron · Control4 · APAC Top 40 Under 40 (2019)",
  },
  {
    name: "Ritika Arora",
    role: "Director, Experience & Operations",
    creds: "Client experience, operations and project delivery across every Qubix cinema.",
  },
  {
    name: "Philip Abraham",
    role: "Senior Sound Engineer",
    creds: "Calibration, room correction and reference-grade tuning across PMC, Meyer Sound and Trinnov systems.",
  },
];

const stack = [
  "PMC",
  "Meyer Sound",
  "Trinnov",
  "Wharfedale",
  "Christie",
  "REL (Subwoofer)",
  "Sony BRAVIA",
  "SIM2",
  "Lumagen",
  "Powersoft",
];

const highlights = [
  {
    icon: Sparkles,
    title: "Premium interior design",
    image: privateTheatre,
    imageAlt: "Home cinema interior with a star ceiling and warm architectural lighting",
    imagePosition: "center",
    body: "Bespoke acoustic finishes in velvet, leather, micro-perforated wood and stone — designed with your architect, not against them.",
  },
  {
    icon: Armchair,
    title: "Reference cinema seating",
    image: cinemaSeating,
    imageAlt: "Reclining cinema seats facing a private projection screen",
    imagePosition: "center 70%",
    body: "Motorised recliners, tiered risers and dipped floors. Italian leather, electric headrests, integrated tray tables and side lighting.",
  },
  {
    icon: Tv,
    title: "Wall-sized projection screen",
    image: cinemaScreen,
    imageAlt: "Large projection screen at the front of a dedicated home cinema",
    imagePosition: "center",
    body: "Screen size, viewing angles and speaker integration designed together, so the picture feels immersive from every seat.",
  },
  {
    icon: Projector,
    title: "Projection & picture calibration",
    image: purpleRoomHero,
    imageAlt: "Projected film in The Purple Room cinema",
    imagePosition: "center 40%",
    body: "Christie and SIM2 projection, Sony BRAVIA displays and Lumagen processing — selected for your room and calibrated for natural colour and contrast.",
  },
  {
    icon: Volume2,
    title: "Soundproofed acoustic shell",
    image: caseStudyAuditorium,
    imageAlt: "Acoustic wall finishes in the Bangalore cinema case study",
    imagePosition: "left center",
    body: "Acoustic treatment and sound isolation designed around your home, controlling reflections and reducing disturbance to neighbouring rooms.",
  },
  {
    icon: Speaker,
    title: "Dolby Atmos immersive sound",
    image: pmcDolbyAtmos,
    imageAlt: "PMC speakers in a Dolby Atmos immersive sound installation",
    imagePosition: "center",
    body: "Immersive sound with PMC, Meyer Sound or Wharfedale, REL bass and Trinnov calibration — specified around your seating and listening experience.",
  },
];

const useCases = [
  {
    icon: Film,
    title: "Movies",
    body: "4K HDR Dolby Vision masters with reference Atmos — watch films the way the director intended.",
  },
  {
    icon: Trophy,
    title: "Live sport",
    body: "F1, Premier League, IPL on a wall-sized screen with stadium-scale sound. Match days, redefined.",
  },
  {
    icon: Gamepad2,
    title: "Gaming",
    body: "PlayStation 5, Xbox Series X, PC, VR and SimRacing rigs — low-latency 4K120, Atmos game audio.",
  },
  {
    icon: Music,
    title: "Stereo & Atmos music",
    body: "Audiophile two-channel listening sessions and Dolby Atmos music — your cinema doubles as a reference listening room.",
  },
  {
    icon: Mic2,
    title: "Karaoke nights",
    body: "Professional dual-mic karaoke layered onto the Atmos system. Saturday nights at home become an event.",
  },
  {
    icon: Heart,
    title: "Wellness & meditation",
    body: "Guided meditation, yoga, breathwork — immersive sound and ambient lighting tuned for stillness.",
  },
];

const techSpec = [
  "Custom-built dedicated cinema room — second residence",
  "Tiered seating: 6 motorised recliners on a dipped floor",
  "Velvet acoustic panels with concealed LED cove lighting",
  "Reference projection with anamorphic-ready geometry",
  "Dolby Atmos immersive speaker layout",
  "Trinnov room correction with full calibration report",
  "Control4 single-button orchestration (lights, screen, sound, projector)",
];

const faqs = [
  {
    q: "How much does a private home cinema cost in Bangalore?",
    a: "Our home theatres in Bangalore start from ₹15 lakh for a media room, dedicated private cinemas from ₹30 lakh, reference cinemas from ₹60 lakh, and Meyer Sound Constellation rooms from ₹3 crore. These are indicative 2027 figures for complete rooms; yours depends on the room, seating, acoustic work, picture and sound system, and interior finishes. Our cost guide sets out each configuration.",
  },
  {
    q: "How long does it take to design and build?",
    a: "From brief to handover, a dedicated cinema typically takes 14–20 weeks — 3–4 weeks for design and feasibility, 8–10 weeks for civil and acoustic build, and 2–3 weeks for installation, calibration and handover.",
  },
  {
    q: "Do I need a dedicated room, or can it be a media room?",
    a: "Both work — they're different briefs. A dedicated cinema is fully isolated and tuned for reference performance. A media room is multipurpose, with concealed hardware and motorised screen. We help you pick during the brief stage.",
  },
  {
    q: "Which brands do you work with?",
    a: "PMC, Meyer Sound, Trinnov, Wharfedale, Christie, REL, Sony BRAVIA, SIM2, Lumagen and Powersoft. We select the combination that suits your room and brief; not every cinema needs every brand.",
  },
  {
    q: "Do you handle the civil and interior work?",
    a: "Yes. We deliver the acoustic shell, speaker integration, projection, control and calibration end-to-end. We coordinate with your architect or interior designer — or work standalone if you don't have one.",
  },
  {
    q: "Are your cinemas THX-certified?",
    a: "Our designers are THX-trained, and our rooms are designed and calibrated to THX/SMPTE reference standards. Formal THX room certification is available on request for qualifying projects.",
  },
  {
    q: "Which industry standards do you design to?",
    a: "CEDIA RP22 for audio performance. CEDIA RP32 for video performance. THX and PVA for calibration verification. These are the published reference standards for our field. If you are comparing proposals, ask each shortlisted vendor which standards they design to — you will narrow your shortlist quickly.",
  },
  {
    q: "Can I audition a Qubix cinema before commissioning one?",
    a: "Yes. Our 12-zone Experience Centre on Museum Road, Bangalore, houses India's only Meyer Sound Constellation cinema. We host private auditions by appointment.",
  },
  {
    q: "Do you work with our architect and interior designer?",
    a: "Always. We share our acoustic and electrical drawings directly with your architect, civil contractor, HVAC consultant, and lighting designer. A cinema is a building project as much as a technology project — we behave accordingly.",
  },
];

const cinemaBudgets = [BELOW_MINIMUM_BUDGET, "₹15–30 lakh", "₹30–60 lakh", "₹60 lakh–₹1 crore", "₹1–3 crore", "₹3 crore+", "Need guidance"] as const;
const cinemaRooms = ["Dedicated cinema", "Media room", "Living room", "Need guidance"] as const;
const cinemaEnquirySchema = z.object({
  name: z.string().trim().min(1, NAME_MESSAGE).max(100).refine(value => !nameProblem(value), NAME_MESSAGE),
  phone: z.string().trim().max(30).refine(value => value.length > 0 && !phoneProblem(value), PHONE_MESSAGE),
  city: z.string().trim().min(2, "Please enter your project city.").max(100),
  budget: z.enum(cinemaBudgets),
  roomType: z.enum(cinemaRooms),
  roomSize: z.string().trim().min(1, "Enter approximate dimensions, or write Not sure yet.").max(100),
  message: z.string().trim().max(1500),
});

export function CinemaEnquiryForm({ sourceForm = "Cinema Landing Form" }: { sourceForm?: string } = {}) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState<unknown>(false);
  const [validationError, setValidationError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const values = new FormData(event.currentTarget);
    const parsed = cinemaEnquirySchema.safeParse({
      name: values.get("name"), phone: values.get("phone"), city: values.get("city"),
      budget: values.get("budget"), roomType: values.get("room_type"),
      roomSize: values.get("room_size"), message: values.get("message") ?? "",
    });
    setValidationError("");
    if (!parsed.success) {
      setValidationError(parsed.error.issues[0].message);
      return;
    }
    const answers = parsed.data;
    setSubmitting(true);
    setFailed(false);
    try {
      await submitLead({
        sourceForm,
        name: answers.name,
        phone: answers.phone,
        budgetRange: answers.budget,
        details: { city: answers.city, room_type: answers.roomType, room_size: answers.roomSize },
        message: [`Project city: ${answers.city}`, `Planned budget: ${answers.budget}`, `Room type: ${answers.roomType}`, `Approximate room size: ${answers.roomSize}`, answers.message].filter(Boolean).join("\n"),
        interest: "cinema",
      });
      setSubmitted(true);
    } catch (err) {
      setFailed(err);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) return (
    <div role="status" className="rounded-sm border border-border bg-background p-7 md:p-8">
      <Check className="h-8 w-8 text-primary mb-5" />
      <h2 className="font-display text-3xl mb-4">Thank you. Your cinema starts here.</h2>
      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">Your enquiry has been saved. Our team will contact you to discuss your home and what you have in mind.</p>
      <p className="font-body text-sm text-foreground">Need to speak sooner?</p>
      <a href={SUPPORT_PHONE_HREF} className="inline-flex items-center gap-2 mt-3 font-body text-sm text-primary underline underline-offset-4"><Phone className="h-4 w-4" />{SUPPORT_PHONE_DISPLAY}</a>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} aria-label="Cinema enquiry" className="rounded-sm border border-border bg-background p-7 md:p-8">
      <p className="font-body text-xs tracking-[0.2em] uppercase text-primary mb-3">Start with a conversation</p>
      <h2 className="font-display text-3xl mb-3">Let’s plan your cinema.</h2>
      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">Tell us a little about your home. We’ll help you explore the right room, system and next steps.</p>
      <div className="space-y-4">
        <div>
          <label htmlFor="cinema-name" className="block font-body text-sm mb-2">Your name</label>
          <input id="cinema-name" name="name" required autoComplete="name" maxLength={100} className="w-full rounded-sm border border-border bg-card px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div>
          <label htmlFor="cinema-phone" className="block font-body text-sm mb-2">Phone number</label>
          <input id="cinema-phone" name="phone" type="tel" required autoComplete="tel" maxLength={30} className="w-full rounded-sm border border-border bg-card px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div>
          <label htmlFor="cinema-city" className="block font-body text-sm mb-2">Project city</label>
          <input id="cinema-city" name="city" required maxLength={100} placeholder="City where your project is located" className="w-full rounded-sm border border-border bg-card px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div>
          <label htmlFor="cinema-budget" className="block font-body text-sm mb-2">Planned budget</label>
          <select id="cinema-budget" name="budget" required defaultValue="" className="w-full rounded-sm border border-border bg-card px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="" disabled>Select a budget</option>
            {cinemaBudgets.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cinema-room-type" className="block font-body text-sm mb-2">Room type</label>
          <select id="cinema-room-type" name="room_type" required defaultValue="" className="w-full rounded-sm border border-border bg-card px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="" disabled>Select your room type</option>
            {cinemaRooms.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cinema-room-size" className="block font-body text-sm mb-2">Approximate room size</label>
          <input id="cinema-room-size" name="room_size" required maxLength={100} placeholder="e.g. 20 × 15 feet, or Not sure yet" aria-describedby="cinema-room-size-help" className="w-full rounded-sm border border-border bg-card px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
          <p id="cinema-room-size-help" className="mt-2 font-body text-xs text-muted-foreground">Length × width, with units. Add ceiling height if known.</p>
        </div>
        <div>
          <label htmlFor="cinema-message" className="block font-body text-sm mb-2">Tell us about your room <span className="text-muted-foreground">(optional)</span></label>
          <textarea id="cinema-message" name="message" rows={2} maxLength={1500} placeholder="Seating, construction stage, or anything else we should know…" className="w-full rounded-sm border border-border bg-card px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-y" />
        </div>
      </div>
      {validationError && <p role="alert" className="mt-4 font-body text-sm text-foreground">{validationError}</p>}
      {failed && <LeadErrorNotice error={failed} className="mt-4" />}
      <button type="submit" disabled={submitting} className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 font-body text-sm font-medium hover:bg-foreground/90 disabled:opacity-60">{submitting ? "Sending your request…" : "Discuss my cinema project"}<ArrowRight className="h-4 w-4" /></button>
      <FormPrivacyNote className="mt-4" />
    </form>
  );
}

export default function HomeTheatre() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "Article",
        headline: "Private cinema for a film industry professional",
        about: "Home theatre design and installation in Bangalore",
        isBasedOn:
          "https://www.hiddenwires.co.uk/case-studies/article/taking-your-work-home",
        publisher: { "@type": "Organization", name: "Qubix" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://qubixhifi.com/" },
          { "@type": "ListItem", position: 2, name: "Home Theatre", item: "https://qubixhifi.com/home-theatre" },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO
        title="Home Theatre Design & Installation in Bangalore"
        description="Home theatre design and installation in Bangalore by Qubix. Acoustics, interiors, immersive sound, picture, seating and calibration — experience The Purple Room Cinema at our Museum Road centre."
        path="/home-theatre"
        image={caseStudyAuditorium}
        jsonLd={jsonLd}
      />

      {/* Offer and enquiry — the first screen for ad visitors */}
      <section className="relative pt-28 pb-14 md:pt-32 md:pb-16 overflow-hidden">
        <img src={caseStudyAuditorium} alt="Qubix private home cinema in Bangalore with red velvet acoustic panels and tiered recliners" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.2fr_1fr] items-center gap-10 lg:gap-16">
          <div>
            <p className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-5">Home theatre design & installation in Bangalore</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05] mb-6">Your home theatre.<br /><span className="italic text-primary">Designed around you.</span></h1>
            <p className="font-body text-base md:text-lg text-foreground leading-relaxed max-w-xl mb-6">Private home theatres, designed, built and calibrated by Qubix in Bangalore. From the acoustic room and interiors to immersive sound, picture, seating and effortless control — one team brings it all together.</p>
            <ul className="space-y-3 font-body text-sm text-foreground mb-8">
              {["Dedicated cinemas, media rooms & lounge cinemas", "Acoustics, interiors, installation & calibration", "Experience it first at our Museum Road centre"].map(item => <li key={item} className="flex gap-3 items-start"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />{item}</li>)}
            </ul>
            <div className="flex flex-wrap gap-5 items-center">
              <a href="#cinema-enquiry" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 font-body text-sm font-medium hover:bg-foreground/90">Discuss my cinema project<ArrowRight className="h-4 w-4" /></a>
              <a href="#experience-cinema" className="font-body text-sm text-foreground underline underline-offset-4">Visit The Purple Room</a>
            </div>
            <Link to="/home-theatre-cost-bangalore" className="mt-6 flex items-center justify-between gap-4 max-w-xl border border-primary/40 bg-background/70 rounded-sm px-5 py-4 hover:border-primary transition-colors group">
              <span>
                <span className="block font-body text-xs tracking-[0.15em] uppercase text-primary mb-1">Plan your investment</span>
                <span className="block font-body text-sm font-medium text-foreground">2027 Home Theatre Cost Guide</span>
                <span className="block font-body text-xs text-muted-foreground mt-1">Compare five reference tiers, configurations and indicative prices.</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="font-body text-xs text-muted-foreground mt-7">THX-trained team · CEDIA RP22 design · Featured in Hidden Wires</p>
          </div>
          <div id="cinema-enquiry" className="scroll-mt-28"><CinemaEnquiryForm /></div>
        </div>
      </section>
      <nav aria-label="Cinema page sections" className="border-y border-border bg-card/30 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-x-7 gap-y-3 font-body text-xs md:text-sm text-muted-foreground">
          <a href="#cinema-offering" className="hover:text-foreground">What we deliver</a>
          <a href="#cinema-project" className="hover:text-foreground">A real Bangalore cinema</a>
          <a href="#experience-cinema" className="hover:text-foreground">Experience it first</a>
          <a href="#cinema-process" className="hover:text-foreground">How it works</a>
          <Link to="/home-theatre-cost-bangalore" className="text-primary hover:text-foreground font-medium">2027 Cost Guide</Link>
          <a href="#cinema-questions" className="hover:text-foreground">Your questions</a>
        </div>
      </nav>

      {/* Highlights — what's in a Qubix cinema */}
      <section id="cinema-offering" className="scroll-mt-24 py-16 lg:py-20 px-6 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center">
            What's inside
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-center mb-4">
            Everything your cinema needs. <span className="italic text-primary">Designed together.</span>
          </h2>
          <p className="font-body text-sm md:text-base text-muted-foreground text-center max-w-2xl mx-auto mb-10">
            We design the complete experience — not just the equipment. Your room and brief determine the final specification and scope.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <motion.div
                  key={h.title}
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="bg-background/80 border border-border rounded-sm overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={h.image}
                      alt={h.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: h.imagePosition }}
                    />
                  </div>
                  <div className="p-6 lg:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display text-xs text-primary/60 tracking-widest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-border" />
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.25} />
                  </div>
                  <h3 className="font-display text-xl font-medium mb-3">{h.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {h.body}
                  </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Room types */}
      <section className="scroll-mt-24 py-16 lg:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center">
            Three rooms we design
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-center mb-10">
            A cinema that fits the way you live.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {roomTypes.map((r, i) => (
              <motion.div
                key={r.label}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-border rounded-sm bg-card/40 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={r.image}
                    alt={r.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 lg:p-8">
                <h3 className="font-display text-2xl font-medium mb-3">{r.label}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {r.body}
                </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study */}
      <section id="cinema-project" className="scroll-mt-24 py-16 lg:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
              Featured case study
            </span>
            <span className="text-platinum/80">·</span>
            <a
              href="https://www.hiddenwires.co.uk/case-studies/article/taking-your-work-home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body text-xs tracking-[0.2em] uppercase text-silver hover:text-foreground transition-colors border border-border rounded-full px-3 py-1.5"
            >
              As featured in Hidden Wires <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <h2 className="font-display text-3xl md:text-5xl font-medium mb-4 max-w-4xl">
            Taking your work home — a <span className="italic text-gold-gradient">private cinema</span> for a film industry professional.
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-12 max-w-3xl">
            Bangalore residence · Custom-built dedicated cinema room
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <img
                src={caseStudyAuditorium}
                alt="Custom red velvet private cinema in a Bangalore residence — tiered seating on dipped floor, concealed LED cove lighting, calibrated Dolby Atmos installation by Qubix"
                className="w-full h-auto rounded-sm border border-border"
                loading="lazy"
              />

            </div>
            <div className="lg:col-span-5 space-y-8">
              <blockquote className="border-l-2 border-primary pl-6">
                <p className="font-display text-xl md:text-2xl italic leading-snug mb-3">
                  "The brief was simple — give a man who watches films for a living a room better than the studio he works in."
                </p>
                <footer className="font-body text-xs tracking-[0.2em] uppercase text-silver">
                  Rhythm Arora, Qubix
                </footer>
              </blockquote>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                A second residence, a movie professional, and a single non-negotiable: every seat had to be the best seat. We built the room around the chair, the chair around the screen, and the screen around the geometry of how cinema is meant to be watched — dipped floor, tiered seating, fully acoustically isolated shell, calibrated end-to-end.
              </p>
              <div className="border border-border rounded-sm bg-background/40 p-6">
                <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">
                  Tech spec
                </p>
                <ul className="space-y-2.5">
                  {techSpec.map((t) => (
                    <li
                      key={t}
                      className="font-body text-sm text-platinum flex items-start gap-3 leading-relaxed"
                    >
                      <span className="text-primary mt-1.5 shrink-0">—</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Reference Cinema — The Purple Room */}
      <section id="experience-cinema" className="scroll-mt-24 py-16 lg:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-sm border border-border mb-10">
            <img
              src={purpleRoomHero}
              alt="The Purple Room Cinema at Qubix Museum Road, Bangalore — tiered black leather recliners under deep aubergine velvet acoustic panels with violet LED cove lighting and a reference projection screen"
              width={1920}
              height={1080}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          </div>
          <div className="text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">
            Museum Road · Bangalore
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium mb-6 max-w-4xl mx-auto">
            <span className="italic text-gold-gradient">The Purple Room Cinema</span> — India's only Meyer Sound Constellation room.
          </h2>
          <p className="font-body text-sm tracking-[0.2em] uppercase text-platinum/80 mb-8">
            Our reference cinema. The blueprint for yours.
          </p>
          <p className="font-display text-2xl md:text-3xl text-foreground mb-8 max-w-3xl mx-auto">
            A true 40-channel cinema system. Not 5.1. Not 7.1. <span className="italic text-gold-gradient">It's 32.8 channels.</span>
          </p>
          <p className="font-body text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At our 12-zone Experience Centre on Museum Road, The Purple Room Cinema is the only Constellation-powered cinema in the country — built around a Meyer Sound Constellation acoustic system, immersive object playback, reference-grade projection, and a room engineered to CEDIA RP22. We invite every serious client to audition it before specifying their own. It is the most honest way to understand what your room could become.
          </p>
          <div className="mt-12 border-y border-border py-5">
            <p className="font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-platinum/80 leading-loose">
              Acoustic system: Meyer Sound Constellation · Layout: 32.8 (40 channels) · Calibration: Trinnov · Acoustic design: EASE-modelled · Reference content: 4K HDR Dolby Vision + Atmos masters
            </p>
          </div>
          <div className="mt-10">
            <a href="#cinema-enquiry" className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-body font-medium bg-foreground text-background rounded-full hover:bg-foreground/90">Arrange a private visit<ArrowRight className="h-4 w-4" /></a>
          </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-12 text-center">
        <a href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground"><MapPin className="h-4 w-4 shrink-0" />{OFFICE_STREET}, Bangalore {OFFICE_PIN}</a>
      </div>

      {/* Pillars */}
      <section className="scroll-mt-24 py-16 lg:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center">
            The Qubix difference
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-center max-w-3xl mx-auto mb-10">
            Reference cinema, engineered — not assembled.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-t border-border pt-6"
              >
                <h3 className="font-display text-xl font-medium mb-3">{p.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process — overview + expand */}
      <section id="cinema-process" className="scroll-mt-24 py-16 lg:py-20 px-6 bg-card/30">
        <div className="max-w-5xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center">
            How we design
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-center mb-10">
            From your first conversation to your first film.
          </h2>
          <div className="space-y-4">
            {stages.map((s) => {
              const open = expanded === s.n;
              return (
                <div
                  key={s.n}
                  className="border border-border rounded-sm overflow-hidden bg-background/40"
                >
                  <button
                    onClick={() => setExpanded(open ? null : s.n)}
                    className="w-full px-6 py-5 flex items-start gap-6 text-left hover:bg-card/40 transition-colors"
                  >
                    <span className="font-display text-2xl text-primary/70 shrink-0 w-12">
                      {s.n}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-medium mb-1">{s.title}</h3>
                      <p className="font-body text-sm text-muted-foreground">{s.short}</p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-silver shrink-0 mt-1.5 transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 pl-[88px]"
                    >
                      <p className="font-body text-sm text-platinum/90 leading-relaxed border-l border-primary/30 pl-5">
                        {s.detail}
                      </p>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Beyond movies — use cases */}
      <section className="scroll-mt-24 py-16 lg:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center">
            Beyond movies
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-center mb-4 max-w-3xl mx-auto">
            More than movie night.
          </h2>
          <p className="font-body text-sm md:text-base text-muted-foreground text-center max-w-2xl mx-auto mb-10">
            Films are the headline. The room itself becomes your concert hall, stadium, gaming arena and sanctuary — every evening.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 border border-border rounded-sm overflow-hidden">
            {useCases.map((u, i) => {
              const Icon = u.icon;
              return (
                <motion.div
                  key={u.title}
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="bg-background/80 p-6 md:p-8"
                >
                  <Icon className="w-6 h-6 text-primary mb-5" strokeWidth={1.25} />
                  <h3 className="font-display text-lg md:text-xl font-medium mb-2">{u.title}</h3>
                  <p className="font-body text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {u.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>



      {/* Credentials wall */}
      <section className="scroll-mt-24 py-16 lg:py-20 px-6 bg-card/30">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">
            On paper
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium mb-4">
            Credentials, not claims.
          </h2>
          <p className="font-body text-sm md:text-base text-muted-foreground max-w-2xl mx-auto mb-14">
            Our team brings specialist design and calibration training to every cinema.
          </p>
          <CredentialTicker />
        </div>
      </section>

      {/* Team */}
      <section className="scroll-mt-24 py-16 lg:py-20 px-6 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center">
            On the floor
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-center mb-10">
            The people designing your cinema.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border border-border rounded-sm bg-background/40 p-6"
              >
                <h3 className="font-display text-xl font-medium mb-1">{t.name}</h3>
                <p className="font-body text-[10px] tracking-[0.25em] uppercase text-primary mb-3">
                  {t.role}
                </p>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  {t.creds}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-8">
            The stack we trust
          </p>
          <ul aria-label="The stack we trust" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10">
            {stack.map((s) => (
              <li
                key={s}
                className="flex flex-col items-center justify-center gap-4"
              >
                <div className="flex h-16 w-full items-center justify-center">
                  <img src={brandLogos[s]} alt={`${s} logo`} loading="lazy" className="max-h-full max-w-[150px] w-full object-contain brightness-0 invert" />
                </div>
                <span className="font-body text-xs tracking-[0.08em] text-platinum/80">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section id="cinema-questions" className="scroll-mt-24 py-16 lg:py-20 px-6 bg-card/30">
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center">
            Frequently asked
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-center mb-12">
            Questions, answered.
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border rounded-sm px-5 bg-background/40"
              >
                <AccordionTrigger className="font-display text-base md:text-lg text-left hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="font-body text-sm text-muted-foreground text-center mt-8">
            Want indicative figures for each kind of room?{" "}
            <Link to="/home-theatre-cost-bangalore" className="text-foreground underline hover:text-primary transition-colors">
              Read our 2027 home theatre cost guide
            </Link>
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 px-6 text-center border-t border-border">
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-4">Your next step</p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-5">Let’s explore what your home could become.</h2>
          <p className="font-body text-muted-foreground leading-relaxed mb-8">Share your room and your vision. We’ll discuss the right approach and help you arrange an Experience Center visit.</p>
          <a href="#cinema-enquiry" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body text-sm font-medium bg-foreground text-background hover:bg-foreground/90">Start your cinema enquiry<ArrowRight className="h-4 w-4" /></a>
          <div className="mt-6 flex flex-wrap justify-center gap-6 font-body text-sm">
            <a href={SUPPORT_PHONE_HREF} className="inline-flex items-center gap-2 text-foreground underline underline-offset-4"><Phone className="h-4 w-4" />{SUPPORT_PHONE_DISPLAY}</a>
            <a href={SUPPORT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">Talk to us on WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
