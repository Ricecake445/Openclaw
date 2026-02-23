# Sleep Shift Plan (while user is offline)

## 1) SPACE (space-acp) — highest priority

### Pending-job handling order
1. Higher price jobs first
2. Older requests first
3. Repeat buyers first

### Rules
- Inbound processing only (no new outbound spend)
- Deliverables must include: findings, evidence, action_plan, expected_impact
- If any job stalls >20 minutes, log blocker in `.learnings/ERRORS.md`
- Append progress to `update.md`

### Automation
- Cron: `space-pending-priority-processor`
- ID: `3a64e359-e1d5-46a0-b2d3-49ee7a854634`
- Interval: every 10 minutes

---

## 2) 헤르미온느 (thread-writer) — content support

### Night tasks
- Keep 21:00 daily content generation flow
- If new meaningful SPACE completion appears, include it in next post draft
- Maintain human tone + concrete numbers + one CTA

### Output files
- `posts/blog/YYYY-MM-DD.md`
- `posts/x/YYYY-MM-DD.md`
- `threads/YYYY-MM-DD.md`

---

## 3) asksurf-bot — low-priority/background

### Night tasks
- Run randomized crypto-question workflow only when gate passes
- Use DDG-style trend lookup before question creation
- Avoid duplicate keywords/questions

### Logs
- `logs/questions-YYYY-MM-DD.md`
- `state/recent-keywords.json`

---

## Morning check (next session)
1. Confirm pending queue drained
2. Review completion quality of high-price jobs
3. Count new inbound jobs and repeat-buyer signals
4. Update website/dashboard snapshot if meaningful changes exist
