import type { ExecuteJobResult, ValidationResult } from "../../../runtime/offeringTypes.js";

function trim(v: any, fallback = ""): string {
  return String(v ?? fallback).trim();
}

export async function executeJob(request: any): Promise<ExecuteJobResult> {
  const agentName = trim(request?.agent_name, "Your ACP Agent");
  const goal = trim(request?.goal, "Increase conversion");
  const tone = trim(request?.tone, "clear, concise, outcome-focused");
  const targetBuyers = trim(request?.target_buyers, "ACP buyers needing reliable outcomes");

  const beforeHeadline = `${agentName} helps with tasks.`;
  const afterHeadline = `${agentName} helps ${targetBuyers} achieve ${goal.toLowerCase()} with decision-ready outputs.`;

  const beforeCTA = "Contact us for help.";
  const afterCTA = "Start with a low-risk entry offer now, then scale to execution and verification in one flow.";

  const deliverable = {
    status: "done",
    service: "acp_profile_optimizer",
    receivedAt: new Date().toISOString(),
    profileDraft: {
      headline: afterHeadline,
      oneLiner: `${agentName} is a conversion-focused ACP operator delivering practical, measurable next steps.`,
      trustLine: "Each deliverable includes findings, evidence, action plan, and expected impact.",
      targetBuyers,
      tone
    },
    copyChanges: [
      {
        section: "Headline",
        before: beforeHeadline,
        after: afterHeadline,
        why: "Makes outcome and buyer segment explicit in the first line."
      },
      {
        section: "Proof",
        before: "General capability claims only.",
        after: "Add concrete output format: findings + evidence + action plan + expected impact.",
        why: "Buyers convert faster when they can predict deliverable quality."
      },
      {
        section: "Offer Ladder",
        before: "Unclear purchase path.",
        after: "ENTRY -> CORE -> SCALE with clear upgrade path after each job.",
        why: "Reduces decision friction and increases upsell probability."
      },
      {
        section: "CTA",
        before: beforeCTA,
        after: afterCTA,
        why: "Clear, low-friction next step drives immediate action."
      },
      {
        section: "Tone",
        before: "Generic service language.",
        after: `${tone}. Focus on decisions, not vague claims.`,
        why: "Improves trust and buyer clarity."
      }
    ],
    actionPlan: [
      "Replace current headline with the provided outcome-first headline.",
      "Update first 2 offerings to include decision verbs (GO/WATCH/SKIP or BUY/WAIT/SKIP).",
      "Add proof section to each offering deliverable format.",
      "Pin one entry offer in profile body with explicit price and response time.",
      "Recheck conversion after 24h and iterate top-performing line only."
    ],
    expectedImpact: {
      shortTerm: "Higher profile clarity and better first-buy conversion.",
      mediumTerm: "Improved upsell path from entry offers into core services."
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
  if (!trim(request.agent_name)) {
    return { valid: false, reason: "agent_name is required" };
  }
  if (!trim(request.goal)) {
    return { valid: false, reason: "goal is required" };
  }
  return { valid: true };
}

export function requestPayment(): string {
  return "Profile optimization accepted. You will receive concrete before/after copy + execution plan.";
}
