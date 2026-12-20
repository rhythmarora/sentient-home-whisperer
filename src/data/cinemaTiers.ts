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
  bestFor: string;
  layoutExplanation: string;
  planningNote: string;
  experience: string;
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
    bestFor: "Families who want films, sport and music in a room that remains part of everyday life.",
    layoutExplanation: "5.1.2 means five ear-level speaker channels, one subwoofer channel and two height channels. 7.1.2 adds two ear-level channels for a more enveloping surround layout.",
    planningNote: "Start with the sofa position, daylight and everyday circulation. Plan space for concealed speakers, blackout shades and the display before choosing equipment.",
    experience: "The priority is integration: a cinema experience without turning the living room into a dedicated theatre.",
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
    bestFor: "Movie-loving households ready to give a separate room to private screenings with family and friends.",
    layoutExplanation: "7.2.4 describes seven ear-level speaker channels, two subwoofers and four height channels, bringing sound around and above the seating area.",
    planningNote: "Allow for acoustic wall depth, a clear projector path and recliner movement. The screen and seating distance should be planned together, not fitted in afterwards.",
    experience: "Compared with Tier D, a dedicated room gives more control over light, sound and distractions, with cinema seating and a larger projected picture.",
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
    bestFor: "Listeners who value precise sound as much as the picture and want a reference room for repeated, focused viewing.",
    layoutExplanation: "9.4.4 or 9.4.6 describes nine ear-level speaker channels, four subwoofers and either four or six height channels. Multiple subwoofers are positioned and calibrated as a system.",
    planningNote: "A room-within-a-room reduces usable dimensions. Plan the acoustic shell, finished ceiling height, seating riser and equipment access before the architectural layout is finalised.",
    experience: "Compared with Tier C, the emphasis moves to room isolation, more detailed spatial sound and bass consistency across a larger seating area—not simply extra volume.",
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
    bestFor: "Owners planning a larger private auditorium, where cinematic scale and demanding performance goals drive the design.",
    layoutExplanation: "9.4.6 or 11.4.8 describes nine or eleven ear-level speaker channels, four subwoofers and six or eight height channels. The layout must suit the auditorium and its seating coverage.",
    planningNote: "Reserve space for quiet air-conditioning, a serviceable equipment room and the acoustic build. Projection, screen geometry and sightlines need coordinated architectural planning.",
    experience: "Compared with Tier B, the brief expands to auditorium-scale picture and sound, with greater attention to quiet building services and equipment infrastructure.",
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
    bestFor: "Owners who want one exceptional space to support cinema, live performance and different listening experiences.",
    layoutExplanation: "There is no single fixed speaker-count shorthand here. Constellation uses microphones, processing and loudspeakers to change the room's acoustic response; its design is specific to the space.",
    planningNote: "Bring the acoustic and technology design into the project from the architectural stage. Microphone and loudspeaker integration, quiet services and the intended performance uses shape the room together.",
    experience: "Beyond Tier A, the distinction is adaptable acoustics: the ambition is not only a larger cinema, but a room whose acoustic character can change for different uses.",
  },
];
