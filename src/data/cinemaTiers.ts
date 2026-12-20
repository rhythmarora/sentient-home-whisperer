// Indicative 2027 home theatre reference configurations, confirmed by the owner.
// These are cinema examples only — not the whole-home investment tiers.
export interface CinemaTier {
  id: "D" | "C" | "B" | "A" | "S";
  name: string;
  scope: string;
  from: string;
  to: string;
  system: string[];
  room: string[];
}

export const CINEMA_GUIDE_YEAR = 2027;

export const cinemaTiers: CinemaTier[] = [
  {
    id: "D",
    name: "Media Room / Living Cinema",
    scope: "A multi-purpose luxury space",
    from: "₹15 lakh",
    to: "₹25 lakh",
    system: [
      "5.1.2 or 7.1.2 Dolby Atmos",
      "Architectural flush speakers",
      "85\"–100\" 4K display or ultra-short-throw laser",
    ],
    room: ["Blended acoustic panels", "Motorised blackout shades", "Single-app control"],
  },
  {
    id: "C",
    name: "Performance Private Cinema",
    scope: "A dedicated 4–6 seat cinema",
    from: "₹30 lakh",
    to: "₹50 lakh",
    system: [
      "7.2.4 Dolby Atmos layout",
      "Dedicated AV processor and amplification",
      "4K laser projection with a 120\"–140\" acoustically transparent screen",
    ],
    room: [
      "Isolated acoustic wall panels",
      "Single tier of 4–6 cinema recliners",
      "Step lighting and scene control",
    ],
  },
  {
    id: "B",
    name: "Reference Cinema",
    scope: "Audiophile and studio-grade precision",
    from: "₹60 lakh",
    to: "₹1.2 crore",
    system: [
      "9.4.4 or 9.4.6 immersive audio",
      "Balanced studio monitors (for example PMC CI series)",
      "Multi-subwoofer DSP calibration (for example REL and Trinnov)",
      "Native 4K laser cinema projector",
    ],
    room: [
      "Full room-within-a-room acoustic isolation",
      "Two tiers of motorised seating (6–8 seats)",
      "Custom stretch-fabric architectural walls",
    ],
  },
  {
    id: "A",
    name: "Masterpiece / Commercial DCI-Grade",
    scope: "A large private auditorium",
    from: "₹1.5 crore",
    to: "₹3 crore",
    system: [
      "9.4.6 or 11.4.8 high-SPL reference audio",
      "Trinnov Altitude32 processing",
      "Commercial-grade high-lumen projection (for example Christie or SIM2)",
      "Micro-perforated curved wide-aspect screen",
    ],
    room: [
      "Professional CEDIA RP22 Level 4 acoustic shell",
      "HVAC acoustic baffling and silent airflow",
      "Dedicated climate-controlled AV rack room",
      "Custom leather loungers and daybeds",
    ],
  },
  {
    id: "S",
    name: "Sovereign / Constellation",
    scope: "The pinnacle of acoustic science",
    from: "₹3 crore",
    to: "₹5 crore+",
    system: [
      "Meyer Sound Constellation active acoustic system",
      "Concert-hall and studio-mastering accuracy",
      "Custom multi-channel active amplification",
      "Reference laser or direct-view micro-LED display",
    ],
    room: [
      "Complete architectural build from raw concrete",
      "Reconfigurable room acoustics — cinema, live recital, intimate jazz",
      "Unlimited bespoke design and white-glove engineering",
    ],
  },
];
