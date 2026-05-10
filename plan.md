# Skill Mix Implementation Plan

## Summary

Skill Mix is a developer-focused studio for building, remixing, testing, and exporting AI agent skills. The MVP should deliver the full core loop: import source skills, parse their structure, inventory any supporting scripts/assets, detect conflicts, configure a remix, generate an editable `SKILL.md`, simulate basic trigger behavior, and export a portable skill folder.

This project starts as a frontend-first Next.js app with browser-local persistence. The first version should use deterministic parsing, scoring, conflict checks, and generation. AI-backed analysis and generation should be added later behind stable service interfaces.

## Product Direction

The app should feel like a focused builder tool, not a marketing site. The first screen should be the actual Studio workspace.

Primary users:

- Developers building custom AI agent workflows.
- Tech community members sharing reusable agent skills.
- Power users creating specialized assistants for coding, design, writing, research, docs, or operations.

Core value:

- Make skills easier to understand.
- Make conflicts visible before export.
- Generate cleaner, structured, portable skill folders, including helper scripts when the source skill uses them.
- Help users test whether a remixed skill behaves as intended.

## MVP Scope

The MVP is done when a user can:

1. Add at least two source skills.
2. Inspect their parsed structure.
3. See conflicts and quality warnings.
4. Configure a merged skill.
5. Generate and edit the final `SKILL.md`.
6. Export a usable skill folder with markdown, manifest, examples, and any preserved scripts/assets.
7. Run a simple simulation prompt against the merged skill.

Out of scope for the MVP:

- User accounts.
- Public skill gallery.
- Ratings, reviews, forks, or remix history.
- Database-backed saved projects.
- GitHub URL import.
- Local folder import.
- Team/private registries.
- Automated benchmark suites.

## Tech Stack

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Zustand for Studio state.
- Browser `localStorage` for persistence.
- Monaco Editor for markdown editing if setup is straightforward; otherwise start with a polished textarea behind an editor component abstraction.
- Client-side export utilities for markdown, JSON, and zip generation.

No database or backend is required for the first implementation unless the AI layer is introduced later.

## App Structure

### Studio

The Studio is the main workspace and should use a three-panel layout:

- Left panel: source skills, sample skills, paste/import controls.
- Center panel: skill inspector, remix controls, conflict review, simulator.
- Right panel: generated `SKILL.md` preview/editor and export actions.

The layout should prioritize dense, scannable builder workflows over decorative sections.

### Skill Inspector

Shows parsed structure for the selected source skill:

- Summary.
- Trigger rules.
- Workflow steps.
- Required tools.
- Constraints.
- Examples.
- Assets or references mentioned.
- Script files, runtime assumptions, and execution notes.
- Parser warnings.

### Package Transfer Mapper

Some agent ecosystems treat a skill as more than one markdown file. Claude-style skills, for example, can pair instructions with scripts, references, examples, and assets. Skill Mix should therefore treat every imported skill as a package first, then generate target-specific transfer guidance.

For each source skill, show:

- `SKILL.md` or equivalent instruction entrypoint.
- Scripts and helper programs.
- Examples and test prompts.
- Assets, templates, references, or fixtures.
- Runtime needs such as Node, Python, shell tools, browser access, or network access.
- Whether each file is instruction-critical, execution-critical, optional, or documentation-only.

Transfer modes:

- **GPT/Codex**: preserve `SKILL.md`, package scripts beside it, and document when the agent should call those scripts through available tools.
- **Claude**: preserve the original package layout as much as possible, including scripts and references.
- **Generic Agent**: flatten the core instructions into markdown, then attach scripts/assets as implementation resources with clear invocation notes.

The app should warn when a skill depends on a script that the target AI cannot execute directly. The right conversion is not to paste script code into `SKILL.md`; it is to keep the script as a resource and add clear instructions for when and how it should be used.

### Conflict Review

Shows warnings and conflicts with:

- Severity.
- Type.
- Source skills involved.
- Explanation.
- Suggested fix.
- Status: unresolved, accepted, edited, ignored.

### Remix Builder

Lets users configure:

- New skill name.
- New skill description.
- Primary skill.
- Supporting skills.
- Merge style: Strict, Balanced, Creative.
- Output density: Compact, Detailed.

### Generated Skill Preview

Displays:

- Editable final `SKILL.md`.
- Source skill summary.
- Conflict report.
- Quality score.
- Suggested test prompts.

### Simulator

Lets users enter a task and shows:

- Whether the remixed skill should trigger.
- Matched trigger rules.
- Likely workflow sections.
- Tool hints.
- Ambiguity warnings.

### Export

Exports this folder structure:

```text
skill-name/
  SKILL.md
  manifest.json
  scripts/
  examples/
    test-prompts.md
  assets/
```

Export actions:

- Copy generated `SKILL.md`.
- Download `SKILL.md`.
- Download `manifest.json`.
- Download `.zip`.

## Domain Model

### Skill

- `id`
- `name`
- `description`
- `rawMarkdown`
- `files`
- `scriptInventory`
- `runtimeRequirements`
- `transferNotes`
- `parsedMetadata`
- `createdAt`
- `updatedAt`

### ParsedSkillMetadata

- `name`
- `description`
- `triggers`
- `tools`
- `workflowSteps`
- `constraints`
- `examples`
- `assets`
- `references`
- `scripts`
- `runtimeRequirements`
- `warnings`

### SkillFile

- `path`
- `kind`: instruction, script, example, asset, reference, manifest, fixture
- `language`
- `role`: instruction-critical, execution-critical, optional, documentation-only
- `summary`
- `portable`

### TransferProfile

- `target`
- `supportedFileKinds`
- `scriptExecutionModel`
- `conversionWarnings`
- `exportNotes`

### RemixProject

- `id`
- `name`
- `description`
- `sourceSkillIds`
- `primarySkillId`
- `mergeStyle`
- `outputDensity`
- `generatedMarkdown`
- `conflictReport`
- `qualityScore`
- `testPrompts`
- `createdAt`
- `updatedAt`

### Conflict

- `id`
- `severity`
- `type`
- `sourceSkillIds`
- `message`
- `suggestedFix`
- `status`

### SimulationResult

- `task`
- `shouldTrigger`
- `matchedRules`
- `predictedWorkflow`
- `toolHints`
- `warnings`

### ExportManifest

- `name`
- `description`
- `version`
- `sourceSkills`
- `mergeStyle`
- `qualityScore`
- `generatedAt`

## Deterministic Services

### Markdown Parser

The parser should accept imperfect markdown and extract best-effort metadata. It should recognize common headings and synonyms rather than requiring one exact format.

It should extract:

- Name.
- Description.
- Trigger rules.
- Workflow steps.
- Required tools.
- Constraints.
- Examples.
- Assets and references.
- Script paths, script languages, and runtime requirements.

It should warn on:

- Missing trigger rules.
- Missing examples.
- Missing constraints.
- Missing workflow.
- Overly short or vague descriptions.
- Unclear tool requirements.
- Script dependencies without invocation instructions.
- Scripts that are mentioned in markdown but missing from the package.

### Conflict Detector

The MVP detector should use deterministic checks for obvious issues:

- Overlapping triggers.
- Duplicate workflow steps.
- Conflicting tool usage instructions.
- Conflicting script/runtime requirements.
- Overly broad source scopes.
- Missing examples.
- Missing safety or fallback boundaries.
- Instructions too vague to test.
- Non-portable script assumptions.

Each conflict should include a severity, explanation, source skill IDs, and suggested fix.

### Skill Generator

The generator should create a clean `SKILL.md` from the selected source skills and remix configuration.

Output structure:

```markdown
# Skill Name

## Description

## When To Use

## Workflow

## Tools And Requirements

## Constraints

## Examples

## Package Resources

## Transfer Notes

## Fallbacks
```

Merge styles:

- Strict: preserve original behavior and reduce ambiguity.
- Balanced: merge similar workflows and remove duplication.
- Creative: synthesize a stronger combined workflow while keeping clear scope.

Output density:

- Compact: concise, direct, minimal examples.
- Detailed: more explicit workflow steps, examples, and fallback behavior.

### Quality Scorer

Score across:

- Clear trigger rules.
- Scope control.
- Workflow specificity.
- Tool clarity.
- Example coverage.
- Safety and fallback behavior.
- Portability.

The score should be visible but explainable. Users should see which criteria lowered the score.

### Simulator

The simulator should use parsed trigger rules and keyword matching for the MVP.

It should return:

- `shouldTrigger`
- matched trigger rules
- predicted workflow steps
- tool hints
- ambiguity warnings

## AI-Ready Architecture

Keep parsing, conflict detection, skill generation, scoring, and simulation behind service interfaces. The MVP implementations should be deterministic, but the UI should not care whether the service is local or model-backed.

Future AI-backed services:

- Markdown analysis.
- Conflict detection.
- Skill generation.
- Simulator prediction.
- Quality scoring explanation.

Use structured outputs when AI is introduced.

## Build Milestones

### Milestone 1: Static Studio

- Scaffold the Next.js app.
- Add the three-panel workspace.
- Add bundled sample skills.
- Add local Studio state.
- Display raw skill content and basic project configuration.

### Milestone 2: Parser And Inspector

- Parse pasted/sample markdown into metadata.
- Show parsed sections in the inspector.
- Add parser warnings for missing or weak sections.

### Milestone 3: Conflict Detection

- Add deterministic conflict checks.
- Display severity, explanation, sources, and suggested fixes.
- Let users accept, edit, or ignore warnings.

### Milestone 4: Remix Generation

- Add remix controls.
- Generate a merged `SKILL.md`.
- Allow direct editing of generated markdown.
- Add quality score and suggested test prompts.

### Milestone 5: Export

- Copy markdown.
- Download `SKILL.md`.
- Download `manifest.json`.
- Download zip folder.
- Preserve scripts/assets in the exported folder.
- Include `examples/test-prompts.md`.

### Milestone 6: Simulator

- Add task input.
- Predict trigger behavior.
- Show matched rules, workflow steps, tool hints, and ambiguity warnings.

## Bundled Sample Skills

Ship the MVP with:

- `frontend-polisher`
- `accessibility-reviewer`
- `performance-auditor`
- `technical-writer`
- `debugging-partner`
- `product-strategist`

Each bundled skill should be realistic enough to exercise parsing, conflict detection, generation, and simulation.

## Test Plan

Parser tests:

- Well-structured `SKILL.md`.
- Missing headings.
- Imperfect markdown.
- Multiple trigger formats.
- Empty examples or constraints.

Conflict detector tests:

- Overlapping triggers.
- Duplicate workflow steps.
- Missing safety boundaries.
- Vague or overly broad instructions.
- Conflicting tool requirements.

Generator tests:

- Strict, Balanced, and Creative merge styles.
- Compact and Detailed output density.
- Primary skill behavior preserved.
- Supporting skill behavior included without obvious duplication.

Export tests:

- Valid `SKILL.md`.
- Valid `manifest.json`.
- Zip includes expected folder structure.
- Skill names normalize safely for folders and files.

UI acceptance tests:

- User can add at least two skills.
- User can inspect parsed metadata.
- User can see conflicts.
- User can generate and edit markdown.
- User can export the result.
- User can run a simple simulation.

## Implementation Defaults

- Start with local-only state.
- Keep the first build fully usable without API keys.
- Prefer deterministic behavior over hidden AI magic in the MVP.
- Keep UI components small and workflow-oriented.
- Avoid landing-page structure.
- Design for scanning, comparison, and repeated editing.
- Use service boundaries so AI and backend persistence can be introduced later without rewriting the Studio.
