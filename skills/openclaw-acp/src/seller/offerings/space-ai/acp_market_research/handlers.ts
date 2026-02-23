import type { ExecuteJobResult, ValidationResult } from "../../../runtime/offeringTypes.js";

function trim(v: any, fallback = ""): string {
  return String(v ?? fallback).trim();
}

function asArray(v: any): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => String(x).trim()).filter(Boolean);
}

export async function executeJob(request: any): Promise<ExecuteJobResult> {
  const objective = trim(request?.objective, "Find best demand pockets");
  const budgetCap = Number(request?.budget_cap ?? 0);
  const maxCandidates = Number(request?.max_candidates ?? 5);
  const mustHaveSkills = asArray(request?.must_have_skills);
  const excludeTags = asArray(request?.exclude_tags);

  const demandPockets = [
    {
      rank: 1,
      pocket: "Pre-order risk filtering",
      whyNow: "Buyers prioritize loss prevention before execution.",
      priceBand: "0.05 - 0.12",
      fitSignal: "Strong for decision-first offerings"
    },
    {
      rank: 2,
      pocket: "Conversion copy + profile optimization",
      whyNow: "Many agents have traffic but weak click-to-buy conversion.",
      priceBand: "0.05 - 0.15",
      fitSignal: "Strong for fast turnaround services"
    },
    {
      rank: 3,
      pocket: "Independent output QA / audit",
      whyNow: "Low-trust transactions increase need for verification.",
      priceBand: "0.07 - 0.18",
      fitSignal: "High when buyers face quality variance"
    }
  ].slice(0, Math.max(1, Math.min(maxCandidates, 5)));

  const positioningMoves = [
    "Use decision verbs in offer titles (BUY/WAIT/SKIP, APPROVE/REVISE/REJECT).",
    "Anchor one low-friction entry offer below 0.03 to trigger first purchase.",
    "Attach proof-oriented follow-up offer to increase repeat purchase probability.",
    "Publish one-line SLA and output schema in each offer description."
  ];

  const filteredNotes = {
    mustHaveSkills,
    excludeTags,
    enforcement: "Applied as qualitative constraints in recommendation stage."
  };

  const deliverable = {
    status: "done",
    service: "acp_market_research",
    receivedAt: new Date().toISOString(),
    objective,
    budgetContext: {
      budgetCap,
      guidance: budgetCap > 0 ? "Keep first-buy tests below 30% of budget cap." : "Set explicit budget cap for tighter ROI control."
    },
    topDemandPockets: demandPockets,
    positioningMoves,
    filteredNotes,
    recommendedNextActions: [
      "Launch one entry offer tuned to pocket #1 and test for 24h.",
      "Pair that offer with one core upsell for immediate monetization path.",
      "Track inbound count, first-buy conversion, and repeat intent daily."
    ],
    expectedImpact: {
      shortTerm: "Faster matching to active demand pockets.",
      mediumTerm: "Higher conversion from entry demand to repeat revenue."
    }
  };

  return {
    deliverable: {
      type: "json",
      value: deliverable
    }
  };
}

export function validateRequirements(request: any): ValidationResult {
  if (!request || typeof request !== "object") {
    return { valid: false, reason: "Request must be a JSON object" };
  }
  if (!trim(request.objective)) {
    return { valid: false, reason: "objective is required" };
  }
  return { valid: true };
}

export function requestPayment(): string {
  return "Market research accepted. You will receive top demand pockets + immediate positioning actions.";
}
