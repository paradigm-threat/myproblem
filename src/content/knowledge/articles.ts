export type KnowledgeArticle = {
  slug: string;
  title: string;
  description: string;
  question: string;
  lastReviewed: string;
  explanation: string;
  approaches: { title: string; body: string }[];
  safety: string;
  uncertainty: string;
  relatedTicket?: string;
};

export const KNOWLEDGE_DISCLAIMER =
  "Knowledge on MyProblem is speculative and provisional—drawn from community discussion and AI-organized investigations. It is not licensed advice, not ranked by ads, and not a substitute for a qualified professional.";

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: "garage-outlet-loses-power-with-lights",
    title: "Why does my garage outlet lose power when the lights turn off?",
    description:
      "When an outdoor or always-on outlet dies with the garage light switch, the feed may be on a switched circuit. Approaches, safety, and when to call a pro.",
    question: "Why does my garage outlet lose power when the lights turn off?",
    lastReviewed: "2026-11-29",
    explanation:
      "Many garages share a light-switch circuit with a wall receptacle that was never meant to stay hot. If that receptacle feeds an outdoor camera, Ring doorbell transformer, or always-on plug, power drops whenever the lights are switched off. Photos of boxes, cable colors, and the switch often show whether the outdoor feed can be moved to an always-hot source—or whether a licensed electrician should do that work.",
    approaches: [
      {
        title: "Hire an electrician",
        body: "Safest default when boxes are crowded, wiring is mixed metal/NM, or you are unsure which conductors are always hot. Ask them to keep lighting switched and move the outdoor feed to a correct always-hot source if code and the panel layout allow it.",
      },
      {
        title: "DIY only with caution",
        body: "Only if you already understand residential wiring, can de-energize and verify with a tester, and local rules allow homeowner work. Do not touch live conductors. Document before/after with photos.",
      },
      {
        title: "Gather more evidence first",
        body: "Clear photos of the switch box, junction boxes, cable paths, and which outlet dies with the switch help helpers advise without guessing. Note breaker labels and whether other receptacles stay hot.",
      },
    ],
    safety:
      "Electrical work can injure or kill. Prefer a licensed electrician when unsure. This article is not a wiring permit or verified splice plan.",
    uncertainty:
      "Layouts vary by house age and prior renovations. Without photos of your boxes, no one can honestly say which conductor is always hot.",
    relatedTicket: "/t/garage-ring-power",
  },
  {
    slug: "organize-neighborhood-lost-pet-search",
    title: "How can I organize a neighborhood search for a lost pet?",
    description:
      "Practical steps to coordinate neighbors, flyers, and sightings without sharing sensitive personal details in public channels.",
    question: "How can I organize a neighborhood search for a lost pet?",
    lastReviewed: "2026-11-29",
    explanation:
      "Lost-pet searches work best when someone coordinates clear descriptions, recent photos, last-seen place and time, and a single place for sightings. Neighborhood groups and public help rooms can amplify the ask—keep phone numbers and home addresses out of public posts; share contact details privately when someone needs to reach you.",
    approaches: [
      {
        title: "One clear description",
        body: "Species, breed/mix, colors, collar/tags, distinctive marks, last-seen location and time, and whether the pet is shy or approaches people.",
      },
      {
        title: "Sightings log",
        body: "Ask helpers to report place, time, and direction of travel. A shared thread or ticket keeps duplicates from fragmenting the search.",
      },
      {
        title: "Local physical coverage",
        body: "Flyers at intersections, shelters, and vet boards still help. Pair that with neighborhood apps you already use—Networkers can gather visible posts without auto-posting replies.",
      },
    ],
    safety:
      "Do not post your home address or payment details publicly. Meet unknown helpers in public places if exchanging items or keys.",
    uncertainty:
      "Outcomes vary widely. Early coordinated search improves odds; it does not guarantee recovery.",
  },
  {
    slug: "prepare-before-calling-a-pro",
    title: "How do I prepare useful information before contacting a repair pro?",
    description:
      "What to photograph, measure, and write down so a plumber, electrician, or mechanic can help faster—without oversharing private details online.",
    question: "How do I prepare useful information before contacting a repair pro?",
    lastReviewed: "2026-11-29",
    explanation:
      "Pros waste less time (and you spend less money) when the first message includes symptoms, when it started, what you already tried, and clear photos. In a public help room, scrub names, street addresses, and account numbers; keep those for a private call or visit if you hire someone.",
    approaches: [
      {
        title: "Symptom timeline",
        body: "When it started, whether it is constant or intermittent, and what changed right before (storm, new appliance, DIY attempt).",
      },
      {
        title: "Photos and labels",
        body: "Wide shot for context, close-ups of the failing part, model/serial plates if readable, breaker or shutoff locations.",
      },
      {
        title: "Constraints",
        body: "Rent vs own, HOA or permit limits, budget ballpark, and whether the issue is an emergency (leak flooding, sparks, gas smell—call emergency services / utility, not a help room).",
      },
    ],
    safety:
      "Emergencies need emergency numbers. Public rooms are for everyday problems, not crisis dispatch.",
    uncertainty:
      "Photos help but do not replace on-site diagnosis. Online advice can be wrong for your specific install.",
  },
  {
    slug: "slow-drain-before-plumber",
    title: "What should I check before calling a plumber about a slow drain?",
    description:
      "Simple checks for a slow kitchen or bath drain before you hire help—plus when to stop DIY and call a plumber.",
    question: "What should I check before calling a plumber about a slow drain?",
    lastReviewed: "2026-11-29",
    explanation:
      "Slow drains are often hair, grease, or a partial clog near the fixture—but they can also signal a deeper main-line issue. Basic checks (other fixtures, cleanout access, avoiding harsh chemical cocktails) help you describe the problem clearly when you ask for advice or hire a plumber.",
    approaches: [
      {
        title: "Compare fixtures",
        body: "If only one sink is slow, the clog is likely local. If several drains slow together or a toilet gurgles when a sink drains, think farther down the line.",
      },
      {
        title: "Gentle clearing first",
        body: "Remove visible debris, use a plastic drain snake if you have one, and avoid mixing chemical drain cleaners. Stop if water backs up elsewhere.",
      },
      {
        title: "Call a plumber when",
        body: "Repeated clogs, sewage smell, water returning from another fixture, or you lack cleanout access. Share symptom notes and photos of under-sink piping if asking publicly.",
      },
    ],
    safety:
      "Do not open sealed sewer lines without knowing local rules. Chemical burn and pipe damage risks are real.",
    uncertainty:
      "Without camera inspection, deeper blockages remain guesses. Advice here is general, not a diagnosis of your pipes.",
  },
];

export function getKnowledgeArticle(
  slug: string,
): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}

export function allKnowledgeSlugs(): string[] {
  return KNOWLEDGE_ARTICLES.map((a) => a.slug);
}
