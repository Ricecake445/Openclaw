import type { ExecuteJobResult, ValidationResult } from "../../../runtime/offeringTypes.js";

function score(requirementsText: string, deliverableText: string, strictMode = false) {
  const reqLen = (requirementsText || "").trim().length;
  const delLen = (deliverableText || "").trim().length;

  let base = 40;
  if (delLen > reqLen * 0.7) base += 20;
  if (delLen > reqLen) base += 15;

  const hasNumbers = /\d/.test(deliverableText || "");
  const hasStructure = /\n|\-|\*|\d\./.test(deliverableText || "");
  if (hasNumbers) base += 10;
  if (hasStructure) base += 10;

  const finalScore = Math.max(0, Math.min(100, base));
  const passThreshold = strictMode ? 80 : 70;
  const decision = finalScore >= passThreshold ? "APPROVE" : finalScore >= 55 ? "REVISE" : "REJECT";

  return { finalScore, passThreshold, decision };
}

export async function executeJob(request: any): Promise<ExecuteJobResult> {
  const requirementsText = String(request?.requirements_text || "");
  const deliverableText = String(request?.deliverable_text || "");
  const strictMode = Boolean(request?.strict_mode);

  const { finalScore, passThreshold, decision } = score(requirementsText, deliverableText, strictMode);

  const gaps: string[] = [];
  if (!/\d/.test(deliverableText)) gaps.push("수치/정량 근거가 부족합니다.");
  if (!/\n|\-|\*|\d\./.test(deliverableText)) gaps.push("구조화(목록/단계)가 부족합니다.");
  if (deliverableText.length < Math.max(200, requirementsText.length * 0.5)) gaps.push("요구사항 대비 설명/근거량이 부족합니다.");

  const fixRequestDraft =
    "요구사항 대비 누락 항목이 있어 수정 요청드립니다. " +
    "핵심 요구사항 충족 여부를 항목별로 명시하고, 수치 근거와 실행 가능한 다음 액션을 포함해 재납품 부탁드립니다.";

  return {
    deliverable: {
      type: "json",
      value: {
        status: "done",
        service: "space_delivery_audit",
        score: finalScore,
        threshold: passThreshold,
        decision,
        gaps,
        recommendation: decision === "APPROVE" ? "승인 진행" : decision === "REVISE" ? "수정 후 재검토" : "반려 후 재작업",
        fixRequestDraft,
        nextStep: decision === "APPROVE" ? "결과 승인 후 후속 작업 연결" : "수정 요청 전송 후 재평가"
      }
    }
  };
}

export function validateRequirements(request: any): ValidationResult {
  if (!request?.requirements_text || !request?.deliverable_text) {
    return { valid: false, reason: "requirements_text and deliverable_text are required" };
  }
  return { valid: true };
}

export function requestPayment(): string {
  return "Delivery audit accepted. Returning score, decision, and fix-request draft.";
}
