# Skill Mix Product Brief

## Product Name

**Skill Mix**

Build, remix, test, and share AI agent skills.

## One-Liner

Skill Mix is a developer tool for combining multiple AI agent skills into one clean, conflict-aware, installable skill.

## The Problem

AI agent skills are powerful, but they are still awkward to create and maintain. People copy long instruction files, merge them by hand, accidentally introduce conflicting rules, and rarely test whether the resulting skill behaves well.

Tech communities, AI builders, and power users need a better way to:

- Understand what a skill actually does.
- Combine skills without creating messy instructions.
- Detect conflicts between workflows, trigger rules, tools, and constraints.
- Generate high-quality `SKILL.md` files.
- Test whether a remixed skill behaves as intended.
- Share useful skill packs with others.

## Target Users

### Primary Users

- Developers building custom AI agent workflows.
- Tech community members sharing reusable agent skills.
- Power users who want specialized assistants for coding, design, writing, research, docs, or operations.

### Secondary Users

- Teams standardizing internal AI workflows.
- Educators teaching prompt engineering and agent design.
- Open-source maintainers publishing skill packs.

## Core Use Case

A user selects or imports multiple skills, such as:

- `impeccable` for frontend polish.
- `accessibility-auditor` for WCAG review.
- `performance-tuner` for frontend optimization.

Skill Mix analyzes them, identifies overlaps and conflicts, then generates a new merged skill:

- `frontend-master`

The output includes:

- A polished `SKILL.md`.
- Trigger rules.
- Workflow steps.
- Tool requirements.
- Conflict warnings.
- Quality score.
- Test prompts.
- Installable folder structure.

## Product Principles

1. **Useful before clever**
   The app should help users produce a better skill, not just generate impressive text.

2. **Conflicts should be visible**
   If two skills disagree, the user should see the issue clearly before exporting.

3. **Great skills are structured**
   Skill Mix should encourage clear triggers, scoped workflows, examples, and safety constraints.

4. **The output must be portable**
   A generated skill should work outside the app as a real folder with a valid `SKILL.md`.

5. **Design for builders**
   The interface should feel like a focused developer tool, not a marketing page.

## MVP Scope

### 1. Skill Import

Users can add source skills through:

- Paste raw `SKILL.md` content.
- Upload a `.md` file.
- Choose from bundled sample skills.

Future:

- Import from GitHub URL.
- Import local skill folders.
- Import from a community registry.

### 2. Skill Parser

The app extracts structured metadata from each source skill:

- Name.
- Description.
- Trigger rules.
- Required tools.
- Workflow steps.
- Constraints.
- Examples.
- Assets or references mentioned.

The parser should support imperfect markdown and make best-effort guesses.

### 3. Conflict Detector

The app flags potential issues:

- Overlapping triggers.
- Contradictory behavior rules.
- Conflicting tool usage.
- Duplicate workflow steps.
- Overly broad scope.
- Missing examples.
- Missing safety boundaries.
- Instructions that are too vague to test.

Each warning should include:

- Severity.
- Source skills involved.
- Explanation.
- Suggested resolution.

### 4. Remix Builder

Users configure the merge:

- New skill name.
- New skill description.
- Primary skill.
- Supporting skills.
- Merge style:
  - **Strict**: preserve original behavior and reduce ambiguity.
  - **Balanced**: merge similar workflows and remove duplication.
  - **Creative**: synthesize a stronger combined workflow.
- Output density:
  - Compact.
  - Detailed.

### 5. Generated Skill Preview

The app displays:

- Final `SKILL.md`.
- Source skill summary.
- Conflict report.
- Quality score.
- Suggested test prompts.

Users can edit the generated markdown before export.

### 6. Export

Users can:

- Copy the generated `SKILL.md`.
- Download a skill folder as `.zip`.
- Export a `manifest.json` with metadata.

## V1 Plus Features

### Skill Simulator

Users enter a task, and Skill Mix predicts:

- Whether the remixed skill should trigger.
- Which parts of the workflow would activate.
- Which tools might be required.
- Whether the task is ambiguous.

### Skill Quality Score

Score a skill across:

- Clear trigger rules.
- Scope control.
- Workflow specificity.
- Tool clarity.
- Example coverage.
- Safety and fallback behavior.
- Portability.

### Skill Diff

Show how the generated skill differs from the source skills:

- Added instructions.
- Removed duplication.
- Resolved conflicts.
- Preserved unique behavior.

### Skill Packs

Allow users to bundle related skills:

- Frontend Pro Pack.
- Research Pack.
- Writing Pack.
- Security Review Pack.
- Startup Operator Pack.

## Future Vision

Skill Mix can become a community platform for agent capabilities:

- Public skill gallery.
- Ratings and reviews.
- Forking and remix history.
- Versioned skill releases.
- Team/private registries.
- Automated skill benchmarks.
- One-click install instructions for supported AI coding tools.

## Key Screens

### 1. Studio

The main workspace.

Layout:

- Left panel: source skills.
- Center panel: remix controls and conflict map.
- Right panel: generated `SKILL.md` preview.

### 2. Skill Inspector

A detailed parsed view of one skill.

Sections:

- Summary.
- Triggers.
- Workflow.
- Tools.
- Constraints.
- Examples.
- Warnings.

### 3. Conflict Review

A focused view for resolving warnings.

Each conflict should show:

- Problem.
- Sources.
- Suggested fix.
- Accept / edit / ignore action.

### 4. Simulator

Task input plus prediction output.

The user can see whether the skill would activate and how it would behave.

### 5. Export

Final packaging screen.

Options:

- Copy markdown.
- Download folder.
- Download zip.
- View install instructions.

## Suggested Tech Stack

### Frontend

- Next.js.
- TypeScript.
- Tailwind CSS.
- Monaco Editor for markdown editing.
- React Hook Form or TanStack Form for configuration.
- Zustand or Jotai for local studio state.

### Backend

- Next.js API routes or server actions.
- PostgreSQL for saved projects.
- Prisma or Drizzle.
- Object storage for uploaded files if needed.

### AI Layer

- Model calls for:
  - Markdown analysis.
  - Conflict detection.
  - Skill generation.
  - Simulator predictions.
- Structured output schemas for reliable parsing.
- Deterministic non-AI checks where possible.

### Export Layer

- Generate folder structure:

```text
skill-name/
  SKILL.md
  manifest.json
  examples/
    test-prompts.md
```

## Data Model Draft

### Skill

- `id`
- `name`
- `description`
- `rawMarkdown`
- `parsedMetadata`
- `createdAt`
- `updatedAt`

### RemixProject

- `id`
- `name`
- `sourceSkillIds`
- `primarySkillId`
- `mergeStyle`
- `outputDensity`
- `generatedMarkdown`
- `conflictReport`
- `qualityScore`
- `createdAt`
- `updatedAt`

### Conflict

- `id`
- `projectId`
- `severity`
- `type`
- `sourceSkillIds`
- `message`
- `suggestedFix`
- `status`

### Simulation

- `id`
- `projectId`
- `task`
- `shouldTrigger`
- `matchedRules`
- `predictedWorkflow`
- `warnings`
- `createdAt`

## MVP Build Milestones

### Milestone 1: Static Studio

- Create app shell.
- Build three-panel studio layout.
- Add sample skills.
- Display raw and parsed skill content.

### Milestone 2: Parser

- Parse pasted markdown into structured sections.
- Show extracted metadata in the inspector.
- Add validation warnings for missing sections.

### Milestone 3: Conflict Detection

- Add deterministic checks for obvious issues.
- Add AI-assisted conflict analysis.
- Show severity, explanation, and suggested fixes.

### Milestone 4: Remix Generation

- Generate a merged `SKILL.md`.
- Allow user editing.
- Add quality score and test prompt suggestions.

### Milestone 5: Export

- Copy markdown.
- Generate downloadable skill folder.
- Include `manifest.json` and test prompts.

### Milestone 6: Simulator

- Add task input.
- Predict triggering and workflow.
- Show ambiguity warnings.

## MVP Definition of Done

The MVP is done when a user can:

1. Add at least two skills.
2. Inspect their parsed structure.
3. See conflicts and warnings.
4. Generate a merged skill.
5. Edit the generated `SKILL.md`.
6. Export a usable skill folder.
7. Run a simple simulation prompt against the merged skill.

## Example Bundled Skills

Ship the MVP with sample skills:

- `frontend-polisher`
- `accessibility-reviewer`
- `performance-auditor`
- `technical-writer`
- `debugging-partner`
- `product-strategist`

## Example Remix Outputs

### Frontend Master

Combines frontend polish, accessibility, and performance review.

### Launch Writer

Combines technical writing, product strategy, and landing page critique.

### Debug Coach

Combines debugging, testing, and code review workflows.

## Risks

### Risk: Generated skills become vague

Mitigation:

- Enforce structure.
- Require examples.
- Add quality scoring.
- Prefer explicit trigger and workflow sections.

### Risk: AI conflict detection misses subtle contradictions

Mitigation:

- Combine deterministic checks with model analysis.
- Show confidence levels.
- Let users manually mark conflicts.

### Risk: Product feels too niche

Mitigation:

- Position it as a builder tool for AI workflows.
- Include practical templates.
- Make exports portable and useful immediately.

## Positioning

Skill Mix is not just a prompt generator.

It is a workflow design tool for agent capabilities.

## Tagline Options

- Build better agent skills.
- Remix workflows for AI agents.
- Turn scattered instructions into reliable AI skills.
- Compose, test, and ship agent skills.
- The studio for AI agent workflows.

## Preferred Tagline

**Compose, test, and ship agent skills.**
