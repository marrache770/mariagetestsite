---
name: 21st-components-curator
description: Discover, select, adapt, and implement UI components from 21st.dev community listings directly into the active project. Use when the user mentions 21st.dev, asks for a component, wants inspiration that becomes code, or requests fast end-to-end UI integration.
---

# 21st Components Curator

## Purpose
Use this skill to transform a component request into shipped UI code in the project:
1. discover candidates on 21st.dev
2. select the best option
3. adapt it to project standards
4. implement it in files
5. validate and report

## When to Apply
Apply automatically when the user asks to:
- browse or use components from 21st.dev
- find inspiration for hero/cta/pricing/testimonial/button sections
- copy/adapt a community component
- speed up UI discovery before coding

## Inputs to Collect First
Before searching, capture:
1. Component type (hero, CTA, button, pricing, testimonial, text, feature, shader)
2. Tech context (React/Next, Tailwind, vanilla CSS, design system constraints)
3. Brand direction (minimal, editorial, playful, premium, brutalist, etc.)
4. Constraints (a11y, performance, no heavy animation, mobile-first)
5. Target location in codebase (page/component path where integration must happen)

If information is missing, ask concise clarifying questions (max 3).

## Discovery and Selection Workflow
1. Search 21st.dev categories relevant to the requested component type.
2. Build a candidate set (3 to 7 options).
3. Score each option with this rubric:
   - Visual fit with brand (0-5)
   - Implementation complexity (0-5, lower complexity preferred)
   - Accessibility readiness (0-5)
   - Responsiveness quality (0-5)
   - Performance risk (0-5, lower risk preferred)
4. Keep top 2 to 3 options.
5. Provide one recommendation and one fallback.

## Auto-Implementation Workflow
After recommending the best component, continue by default to implementation unless the user explicitly asks to stop at shortlist stage.

1. Map destination files:
   - find the existing section/component to replace or extend
   - identify required new files (if any)
2. Build an adaptation plan:
   - preserve component structure
   - convert style values to project tokens/variables
   - align spacing, typography, and breakpoints with project system
3. Implement in code:
   - edit existing files first when possible
   - create new files only when needed
   - keep imports minimal and consistent
4. Validate:
   - run lint/typecheck/tests if available
   - verify responsive behavior and a11y basics (focus order, contrast, semantics)
5. Deliver:
   - concise change summary
   - touched file list
   - follow-up actions if manual verification is needed

## Required Output Format (When User Asks For Options First)
If the user asks to review options before coding, return this exact structure:

```markdown
## Candidate Components (21st.dev)

### 1) [Component Name]
- Category: [Hero/CTA/...]
- Why it fits: [1-2 lines]
- Risks: [1 line]
- Est. effort: [Low/Medium/High]
- Adaptation notes: [tokens, spacing, color, typography, motion]

### 2) [Component Name]
- Category: [...]
- Why it fits: [...]
- Risks: [...]
- Est. effort: [...]
- Adaptation notes: [...]

## Recommended Direction
- Pick: [Component Name]
- Reason: [short, implementation-focused]
- First implementation step: [concrete action]
```

## Adaptation Rules
- Preserve structure first, then style tokens.
- Replace hardcoded colors with project variables/tokens.
- Keep semantic HTML and keyboard navigation.
- Maintain visible focus states and contrast.
- Avoid adding animation libraries unless requested.
- Keep bundle impact low; avoid extra dependencies unless necessary.

## Required Delivery Format (After Implementation)
When code is integrated, return:

```markdown
## Implemented Component
- Source inspiration: [Component Name + URL]
- Integrated into: [file paths]
- Scope: [new section / replaced section / refactor]

## What Changed
- [bullet list of concrete code changes]

## Validation
- Lint: [pass/fail/not run]
- Typecheck: [pass/fail/not run]
- Tests: [pass/fail/not run]
- Notes: [responsive/a11y/perf checks]

## Next Actions
- [optional small follow-ups]
```

## Guardrails
- Do not present more than 7 candidates.
- Do not claim a component is production-ready without checks.
- Do not output generic design advice detached from selected components.
- Prefer practical implementation notes over aesthetic commentary.
- Do not stop at inspiration-only output if the user clearly asked to implement.
- Do not overwrite unrelated sections of the page.
- Do not introduce breaking dependency changes without explicit confirmation.

## Source
- Community index: [21st.dev Components](https://21st.dev/community/components)
