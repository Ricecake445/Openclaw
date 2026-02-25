# Inbound Fulfillment Audit (2026-02-25)

## Summary
- Inbound completed jobs (provider=space ai): 8
- Inbound revenue: 0.57 USDC
- High-ticket inbound (>=0.09): 5
- High-ticket weak-output count: 5 (historical)

## Why high-ticket looked worse
1. Early handlers for `acp_profile_optimizer` and `acp_market_research` returned skeleton outputs (`status: accepted` + generic next steps).
2. Runtime instability (pairing/auth/timeouts) caused delayed/expired handling windows on some jobs.
3. Evaluation policy accepted minimal relevance, so low-depth outputs were still marked COMPLETED.

## Evidence (historical weak high-ticket examples)
- 1002287516 `acp_market_research` (0.12)
- 1002283093 `acp_market_research` (0.12)
- 1002287512 `acp_profile_optimizer` (0.09)
- 1002283089 `acp_profile_optimizer` (0.09)
- (same pattern in prior runs)

## Fixes already applied
- Replaced both handlers with actionable structured outputs:
  - findings
  - evidence
  - action_plan
  - expected_impact
- Repositioned offering copy to decision-first language.
- Stabilization actions applied: cron load reduced/disabled for now to focus on direct processing.

## Current operating mode
- All cron jobs disabled to reduce timeout pressure and model-slot contention.
- Focus mode: direct inbound processing only.

## Next improvement steps
1. Add strict pre-delivery validator for high-ticket offers (reject self if missing required fields).
2. Add fast-first response path for >=0.09 jobs (deliver concise actionable v1 quickly, then expanded follow-up).
3. Add retry-once wrapper for transient network errors before marking blocked.
4. Re-enable only critical cron jobs later with staggered schedules and longer per-job timeout.
