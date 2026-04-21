import type { IndustrySlug } from "@/lib/pseo/types";

export type IntroPart =
  | { type: "text"; value: string }
  | { type: "link"; slug: IndustrySlug; label: string };

export type IntroBlock = {
  parts: IntroPart[];
};

export type HookEntry = {
  text: string;
  trigger: string;
};

export type WorkedExample = {
  context: string;
  hookLine: string;
  result: string;
};

export type IndustryRecord = {
  slug: IndustrySlug;
  title: string;
  industryLabel: string;
  metaDescription: string;
  introStyle: "pain" | "curiosity" | "authority" | "story";
  introBlocks: IntroBlock[];
  hooks: HookEntry[];
  workedExamples: WorkedExample[];
  relatedSlugs: IndustrySlug[];
};

export const industries: IndustryRecord[] = [
  {
    slug: "real-estate",
    title: "Real Estate Hooks That Stop the Scroll",
    industryLabel: "Real Estate",
    metaDescription:
      "Scroll-stopping hooks for listings, DMs, and ads—built from real phrasing agents use when speed matters more than polish.",
    introStyle: "pain",
    introBlocks: [
      {
        parts: [
          {
            type: "text",
            value:
              "You are not losing deals because your market is “too competitive.” You are losing them because your first line sounds like everyone else’s mail-merge template. The fix is not louder hype; it is a sharper opening that earns the next sentence.",
          },
        ],
      },
      {
        parts: [
          {
            type: "text",
            value:
              "If you also sell financing stories, borrow tension from ",
          },
          { type: "link", slug: "mortgage", label: "mortgage hooks" },
          {
            type: "text",
            value:
              "—buyers feel the payment before they feel the square footage. If your pipeline includes risk and “what if” moments, ",
          },
          { type: "link", slug: "insurance", label: "insurance hooks" },
          {
            type: "text",
            value:
              " can help you name the downside without sounding alarmist.",
          },
        ],
      },
    ],
    hooks: [
      {
        text: "If I showed you three comps that disagree, which one would you trust—and why?",
        trigger: "Listing consultation / pricing pushback",
      },
      {
        text: "You can tour six homes this weekend, or one home twice. Which saves you more regret?",
        trigger: "Buyer qualification / decision fatigue",
      },
      {
        text: "Most “motivated sellers” sound motivated. This one sounds quiet—here is what changed.",
        trigger: "Off-market / sensitive situation",
      },
      {
        text: "You are not buying paint colors. You are buying Tuesday mornings for the next ten years.",
        trigger: "Emotional framing without fluff",
      },
    ],
    workedExamples: [
      {
        context: "Stale listing, 34 days, price unchanged",
        hookLine: "The home is fine. The story is missing one sentence buyers need to hear first.",
        result: "Showings doubled after the headline led with constraint, not amenities.",
      },
      {
        context: "Investor outreach, cold DMs",
        hookLine: "I only message owners when the tax record and the street-level reality disagree.",
        result: "Reply rate climbed when the opener proved homework before the ask.",
      },
    ],
    relatedSlugs: ["mortgage", "insurance", "legal", "saas", "ecommerce"],
  },
  {
    slug: "mortgage",
    title: "Mortgage Hooks Buyers Actually Read",
    industryLabel: "Mortgage",
    metaDescription:
      "Openers for rate updates, pre-approvals, and follow-ups—written to reduce jargon and increase replies without overpromising.",
    introStyle: "curiosity",
    introBlocks: [
      {
        parts: [
          {
            type: "text",
            value:
              "Here is the uncomfortable part: most borrowers do not fear the rate. They fear feeling dumb while signing. Your first line should not prove you are smart; it should prove you will not waste their Saturday.",
          },
        ],
      },
      {
        parts: [
          {
            type: "text",
            value:
              "When you are ready to connect payment to place, pair these with ",
          },
          { type: "link", slug: "real-estate", label: "real estate hooks" },
          {
            type: "text",
            value:
              " so the story stays coherent across agents and LOs. If the conversation includes downside protection, keep ",
          },
          { type: "link", slug: "insurance", label: "insurance hooks" },
          {
            type: "text",
            value: " nearby—buyers bundle risk in their head even if you do not.",
          },
        ],
      },
    ],
    hooks: [
      {
        text: "If your payment moved $120/month, what would break first—your budget or your patience?",
        trigger: "Rate change / payment shock",
      },
      {
        text: "Pre-approval is not a trophy. It is a speed limit sign—do you want the fast lane or the safe lane?",
        trigger: "Pre-approval education",
      },
      {
        text: "I can explain this in lender language, plain language, or parent language. Pick one.",
        trigger: "Trust reset after a bad prior experience",
      },
      {
        text: "The best loan structure is the one you can explain at a dinner table without notes.",
        trigger: "Product selection / simplification",
      },
    ],
    workedExamples: [
      {
        context: "Rate spike week, inbound panic",
        hookLine: "Do you want the number first, or the plan first? Pick one; I will not give you both in the same breath.",
        result: "Calls stayed longer; fewer hang-ups once pacing replaced data-dumping.",
      },
      {
        context: "Realtor partner follow-ups",
        hookLine: "Send me the buyer’s fear in one sentence—I'll match the loan story to that sentence, not to the guideline PDF.",
        result: "Partner forwards increased when the hook invited collaboration, not compliance flexing.",
      },
    ],
    relatedSlugs: ["real-estate", "insurance", "saas", "ecommerce", "legal"],
  },
  {
    slug: "insurance",
    title: "Insurance Hooks That Sound Human",
    industryLabel: "Insurance",
    metaDescription:
      "First lines for claims, coverage reviews, and prospecting—built to acknowledge risk without catastrophizing or sounding like fine print.",
    introStyle: "authority",
    introBlocks: [
      {
        parts: [
          {
            type: "text",
            value:
              "Insurance marketing fails when it tries to out-yell fear. The better move is to name the specific worry—water in the basement, income interruption, a car you cannot afford to replace twice—and then show what “protected” feels like in plain scenes, not policy categories.",
          },
        ],
      },
      {
        parts: [
          {
            type: "text",
            value:
              "If your prospect is mid-transaction, connect to ",
          },
          { type: "link", slug: "real-estate", label: "real estate hooks" },
          {
            type: "text",
            value:
              " for continuity, then loop back to coverage as the bridge between “I bought it” and “I can keep it.” For payment-stress narratives, ",
          },
          { type: "link", slug: "mortgage", label: "mortgage hooks" },
          {
            type: "text",
            value: " keep the household math emotionally legible.",
          },
        ],
      },
    ],
    hooks: [
      {
        text: "If your policy was a seatbelt, what would it actually catch—fender benders, or life-changing hits?",
        trigger: "Coverage adequacy conversation",
      },
      {
        text: "Most people do not read exclusions until Tuesday becomes expensive. Want the Tuesday version or the calm version first?",
        trigger: "Transparency without fear tactics",
      },
      {
        text: "Cheaper is not a strategy. Transferable risk is. Which risk do you not want to own?",
        trigger: "Price shopping reset",
      },
      {
        text: "Claims are not “bad luck.” They are the moment your contract becomes a person on the phone.",
        trigger: "Claims expectations / service promise",
      },
    ],
    workedExamples: [
      {
        context: "Renewal calls, shoppers comparing quotes",
        hookLine: "Tell me the scenario you are trying to sleep through—I will map coverage to that scenario, not to the brochure order.",
        result: "Fewer “email me your quote” brush-offs; more scheduled reviews.",
      },
      {
        context: "Small business GL cross-sell",
        hookLine: "If a client lawsuit happened tomorrow, would your business checking account survive the first 72 hours?",
        result: "Owners engaged when the hook targeted cash-flow shock, not liability jargon.",
      },
    ],
    relatedSlugs: ["real-estate", "mortgage", "legal", "ecommerce", "saas"],
  },
  {
    slug: "legal",
    title: "Legal Hooks That Earn the Second Question",
    industryLabel: "Legal",
    metaDescription:
      "Openers for intake calls, conflict conversations, and fee-sensitive prospects—built to sound careful without sounding cold.",
    introStyle: "story",
    introBlocks: [
      {
        parts: [
          {
            type: "text",
            value:
              "A client does not hire you for your vocabulary. They hire you because they believe you can hold a messy story without flinching. The hook’s job is to prove steadiness in one breath—before you ever mention retainers, filings, or timelines.",
          },
        ],
      },
      {
        parts: [
          {
            type: "text",
            value:
              "When the same person is also shopping homes or loans, connect your tone to ",
          },
          { type: "link", slug: "real-estate", label: "real estate hooks" },
          { type: "text", value: " or " },
          { type: "link", slug: "mortgage", label: "mortgage hooks" },
          {
            type: "text",
            value:
              " so your firm does not feel like a different universe from the rest of their week.",
          },
        ],
      },
    ],
    hooks: [
      {
        text: "If you had to explain your risk in one sentence—without blaming anyone—what would it be?",
        trigger: "Intake / facts without adversarial framing",
      },
      {
        text: "Most people want a lawyer who can win. Smarter clients want a lawyer who can stop the bleeding before it becomes a war.",
        trigger: "Positioning against “scorched earth” competitors",
      },
      {
        text: "Tell me what “done” looks like in plain English. I will translate it into what the law can actually deliver.",
        trigger: "Expectation management",
      },
      {
        text: "If this went sideways, what would you regret not doing in the first 48 hours?",
        trigger: "Urgency without fear-mongering",
      },
    ],
    workedExamples: [
      {
        context: "Business dispute inquiry",
        hookLine: "Before we talk about suing, tell me what you need to protect this quarter—cash, reputation, or control.",
        result: "Higher-quality consults when the opener separated tactics from outcomes.",
      },
      {
        context: "Family law consult",
        hookLine: "I am not here to amplify the fight. I am here to keep the kids out of the crossfire while paperwork gets honest.",
        result: "Clients stayed on the call longer once the hook named a moral boundary.",
      },
    ],
    relatedSlugs: ["insurance", "saas", "ecommerce", "real-estate", "mortgage"],
  },
  {
    slug: "saas",
    title: "SaaS Hooks for Demos That Actually Book",
    industryLabel: "SaaS",
    metaDescription:
      "First lines for outbound, product pages, and demos—written to respect skeptical buyers who have seen every “10x” claim twice.",
    introStyle: "curiosity",
    introBlocks: [
      {
        parts: [
          {
            type: "text",
            value:
              "Your buyer has already been burned by shelfware. The opening line should not promise transformation; it should prove you understand the workflow crack where their week actually breaks. Curiosity wins when it feels like diligence, not hype.",
          },
        ],
      },
      {
        parts: [
          {
            type: "text",
            value:
              "If your prospect sells physical goods, bridge from ",
          },
          { type: "link", slug: "ecommerce", label: "ecommerce hooks" },
          {
            type: "text",
            value:
              ". If they run on contracts and risk, borrow clarity from ",
          },
          { type: "link", slug: "legal", label: "legal hooks" },
          { type: "text", value: " so the purchase feels less like a gamble." },
        ],
      },
    ],
    hooks: [
      {
        text: "If your team still does this in a spreadsheet, what breaks first—accuracy, speed, or trust?",
        trigger: "Problem discovery before feature dump",
      },
      {
        text: "Show me the report you hate generating. I will tell you if we remove it—or just rename it.",
        trigger: "Demo qualification with humor + empathy",
      },
      {
        text: "You do not need another dashboard. You need fewer Wednesday meetings pretending dashboards work.",
        trigger: "Anti-feature positioning",
      },
      {
        text: "Pick one workflow you refuse to onboard without a champion. I will map our rollout to that refusal.",
        trigger: "Enterprise honesty / change management",
      },
    ],
    workedExamples: [
      {
        context: "Outbound to ops leaders",
        hookLine: "If your “source of truth” is three tools and a Slack thread, what is the cost of being wrong once a month?",
        result: "More booked calls when the hook quantified ambiguity instead of pitching AI.",
      },
      {
        context: "Website hero tests",
        hookLine: "Stop promising “insights.” Tell me the decision you make every Monday with bad data.",
        result: "Higher scroll depth when the hero challenged vague value props.",
      },
    ],
    relatedSlugs: ["ecommerce", "legal", "mortgage", "insurance", "real-estate"],
  },
  {
    slug: "ecommerce",
    title: "Ecommerce Hooks for Carts That Hesitate",
    industryLabel: "Ecommerce",
    metaDescription:
      "Openers for PDPs, email flows, and retention—focused on objections that show up right before click, not after checkout.",
    introStyle: "pain",
    introBlocks: [
      {
        parts: [
          {
            type: "text",
            value:
              "Abandonment is rarely about price alone. It is about doubt that arrives in the last ten seconds: shipping math, return anxiety, “will this look cheap in person?” Your hook should name that doubt like a person in the room, then offer a clean next step that feels reversible.",
          },
        ],
      },
      {
        parts: [
          {
            type: "text",
            value:
              "If you sell subscriptions or software bundles, pair this page with ",
          },
          { type: "link", slug: "saas", label: "SaaS hooks" },
          {
            type: "text",
            value:
              ". If your shopper is financing, keep ",
          },
          { type: "link", slug: "mortgage", label: "mortgage hooks" },
          {
            type: "text",
            value: " nearby—monthly payment anxiety travels across categories.",
          },
        ],
      },
    ],
    hooks: [
      {
        text: "If this arrived late, what would you lose—time, money, or trust with someone you care about?",
        trigger: "Shipping / reliability objection",
      },
      {
        text: "You are not “just browsing.” You are comparing two futures. Which one feels less embarrassing to own?",
        trigger: "High-consideration goods",
      },
      {
        text: "Returns should feel like a door, not a trap. Want the policy in human language or legal language first?",
        trigger: "Return anxiety",
      },
      {
        text: "If the discount disappeared tomorrow, what would you still believe about this product?",
        trigger: "Discount dependency / value reframing",
      },
    ],
    workedExamples: [
      {
        context: "Cart recovery email series",
        hookLine: "If you are stuck on sizing, reply with what you usually buy from other brands—I will translate it to our chart.",
        result: "More replies when the hook offered a micro-conversation instead of a coupon.",
      },
      {
        context: "Homepage headline test",
        hookLine: "Most shoppers do not fear spending. They fear feeling dumb on the doorstep.",
        result: "Lift in add-to-cart when the headline validated social risk.",
      },
    ],
    relatedSlugs: ["saas", "insurance", "real-estate", "legal", "mortgage"],
  },
];

const bySlug = new Map(industries.map((row) => [row.slug, row]));

export function getIndustry(slug: string): IndustryRecord | undefined {
  return bySlug.get(slug as IndustrySlug);
}

export function getAllIndustries(): IndustryRecord[] {
  return industries;
}
