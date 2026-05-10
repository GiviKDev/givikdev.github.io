---
layout: ../../layouts/Prose.astro
title: "Comparison - AI-Driven Development"
description: "How AI-Driven Development relates to TDD, BDD, SDD, and adjacent approaches."
---

[← AI-Driven Development](/ai-driven-development/)

# Comparison

Not a replacement for existing practices. A different scope.

| Dimension | TDD | BDD | SDD | This |
|-----------|-----|-----|-----|------|
| Verifies | Code units | User behavior | N/A (generates) | End-to-end arcs |
| Oracle | Assertions | Acceptance tests | N/A | OTel traces + criteria |
| Executed by | Developer | Test runner | AI agent | AI agent |
| Direction | Test → Code | Behavior → Code | Spec → Code | Code → Walk → Verify |
| Automated | Yes | Yes | N/A | Not yet |

**Closest compound description:** AI-driven acceptance testing with distributed trace verification through the product's callable surface.

## Key Distinctions

- **vs TDD** - complementary. TDD tests code units. Journeys test end-to-end arcs. Use both.
- **vs BDD** - closest ancestor. BDD verifies the response. This also verifies the internal execution path via traces.
- **vs SDD** - opposite direction. SDD generates code from specs. This verifies running code through journeys.

---

[Full comparison with detailed analysis →](https://github.com/GiviKDev/ai-driven-development/blob/main/docs/009-comparison.md)
