"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRightLeft,
  BookOpen,
  Box,
  Check,
  Clipboard,
  Code2,
  Download,
  FileArchive,
  FileText,
  FlaskConical,
  GitMerge,
  Gauge,
  Layers3,
  ListChecks,
  Package,
  Plus,
  Search,
  Settings2,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

type SkillFile = {
  path: string;
  kind: "Instruction" | "Script" | "Reference" | "Example" | "Asset" | "Manifest";
  role: "Critical" | "Support" | "Optional";
  language: string;
  summary: string;
  portable: boolean;
};

type SourceSkill = {
  name: string;
  description: string;
  status: string;
  warnings: number;
  triggers: string[];
  tools: string[];
  constraints: string[];
  examples: string[];
  files: SkillFile[];
  runtimeRequirements: string[];
  transferNotes: string[];
};

const sourceSkills: SourceSkill[] = [
  {
    name: "frontend-polisher",
    description: "Refines layout, hierarchy, copy, and product UI craft.",
    status: "Parsed",
    warnings: 2,
    triggers: ["frontend polish", "UI review", "responsive fixes"],
    tools: ["Browser preview", "Screenshot review"],
    constraints: ["Preserve product intent", "Avoid marketing-page structure"],
    examples: ["Polish this dashboard", "Make this form easier to scan"],
    files: [
      {
        path: "SKILL.md",
        kind: "Instruction",
        role: "Critical",
        language: "Markdown",
        summary: "Trigger rules, UI review workflow, and design constraints.",
        portable: true,
      },
      {
        path: "scripts/capture-viewports.mjs",
        kind: "Script",
        role: "Support",
        language: "Node",
        summary: "Captures desktop and mobile screenshots for visual verification.",
        portable: true,
      },
      {
        path: "references/product-ui.md",
        kind: "Reference",
        role: "Support",
        language: "Markdown",
        summary: "Product UI heuristics used during critique and polish passes.",
        portable: true,
      },
    ],
    runtimeRequirements: ["Node 18+", "Browser automation access"],
    transferNotes: [
      "Keep the screenshot script as a package resource instead of pasting it into SKILL.md.",
      "For GPT/Codex, describe when to run the script and let the host tool execute it.",
    ],
  },
  {
    name: "accessibility-reviewer",
    description: "Audits WCAG basics, keyboard flow, labels, and contrast.",
    status: "Parsed",
    warnings: 3,
    triggers: ["accessibility audit", "keyboard flow", "contrast review"],
    tools: ["Browser preview", "DOM inspection"],
    constraints: ["Keep findings actionable", "Prioritize blockers first"],
    examples: ["Check this settings page for accessibility"],
    files: [
      {
        path: "SKILL.md",
        kind: "Instruction",
        role: "Critical",
        language: "Markdown",
        summary: "WCAG-oriented review steps and prioritization rules.",
        portable: true,
      },
      {
        path: "scripts/contrast-check.ts",
        kind: "Script",
        role: "Critical",
        language: "TypeScript",
        summary: "Computes contrast ratios for foreground/background pairs.",
        portable: false,
      },
      {
        path: "examples/audit-prompts.md",
        kind: "Example",
        role: "Support",
        language: "Markdown",
        summary: "Starter prompts for keyboard, labels, and contrast audits.",
        portable: true,
      },
    ],
    runtimeRequirements: ["TypeScript runner", "DOM or rendered HTML access"],
    transferNotes: [
      "Flag the contrast checker as execution-critical because the markdown references numeric contrast output.",
      "When the target AI cannot run TypeScript, export it with setup notes or convert it to JavaScript.",
    ],
  },
  {
    name: "performance-auditor",
    description: "Looks for render cost, bundle weight, and UX latency.",
    status: "Ready",
    warnings: 1,
    triggers: ["frontend performance", "slow UI", "bundle review"],
    tools: ["Build output", "Browser profiling"],
    constraints: ["Measure before recommending broad rewrites"],
    examples: ["Find why this page feels slow"],
    files: [
      {
        path: "SKILL.md",
        kind: "Instruction",
        role: "Critical",
        language: "Markdown",
        summary: "Measurement-first performance review workflow.",
        portable: true,
      },
      {
        path: "scripts/analyze-bundle.mjs",
        kind: "Script",
        role: "Support",
        language: "Node",
        summary: "Summarizes build output and highlights large bundles.",
        portable: true,
      },
      {
        path: "assets/report-template.json",
        kind: "Asset",
        role: "Optional",
        language: "JSON",
        summary: "Report shape used for repeatable performance findings.",
        portable: true,
      },
    ],
    runtimeRequirements: ["Node 18+", "Local build artifacts"],
    transferNotes: [
      "Export the bundle analyzer with the skill folder and mention expected build output paths.",
      "If no script execution is available, fall back to reading build logs manually.",
    ],
  },
];

const transferTargets = [
  {
    name: "GPT / Codex",
    readiness: "High",
    execution: "Scripts stay as resources and are invoked through available local tools.",
    exportNote: "Keep SKILL.md concise, ship scripts beside it, and add manifest runtime notes.",
  },
  {
    name: "Claude",
    readiness: "Native",
    execution: "Preserve the source package layout, including helper scripts and references.",
    exportNote: "Avoid flattening the folder when scripts are part of the skill behavior.",
  },
  {
    name: "Generic Agent",
    readiness: "Manual",
    execution: "Instructions are portable, script execution depends on the host environment.",
    exportNote: "Add a transfer checklist that explains required runtimes and fallback behavior.",
  },
];

const conflicts = [
  {
    severity: "High",
    title: "Overlapping frontend triggers",
    source: "frontend-polisher + accessibility-reviewer",
    detail: "Both skills trigger on broad UI review requests.",
    action: "Merge trigger language",
  },
  {
    severity: "Medium",
    title: "Tool guidance is underspecified",
    source: "performance-auditor",
    detail: "Mentions diagnostics without naming when to run them.",
    action: "Require a measurement step",
  },
  {
    severity: "Low",
    title: "Examples missing",
    source: "accessibility-reviewer",
    detail: "Only one concrete task example was found.",
    action: "Add two examples",
  },
];

const workflowSteps = [
  "Read product context and active UI surface",
  "Audit structure, accessibility, and performance constraints",
  "Prioritize issues by user impact",
  "Apply scoped improvements",
  "Verify responsive behavior and export guidance",
];

const processSteps = [
  {
    title: "Import",
    detail: "Add source skills from pasted SKILL.md text, uploaded markdown, bundled samples, or package folders.",
  },
  {
    title: "Parse",
    detail: "Extract triggers, tools, workflow steps, constraints, examples, scripts, assets, and references.",
  },
  {
    title: "Inventory",
    detail: "Classify package files by role so scripts stay attached to the skill instead of disappearing.",
  },
  {
    title: "Compare",
    detail: "Flag overlap, contradictions, vague scope, missing examples, weak boundaries, and runtime gaps.",
  },
  {
    title: "Remix",
    detail: "Choose the primary skill, supporting skills, merge style, and output density.",
  },
  {
    title: "Transfer",
    detail: "Choose the target AI profile and generate notes for markdown, scripts, assets, and fallbacks.",
  },
  {
    title: "Export",
    detail: "Ship a portable skill folder with SKILL.md, manifest.json, and test prompts.",
  },
];

const parameterRows = [
  ["Primary skill", "The anchor skill. Its intent and workflow get precedence when sources overlap."],
  ["Supporting skills", "Skills that contribute extra triggers, checks, tools, examples, or constraints."],
  ["Merge style", "Strict preserves source behavior, Balanced removes duplication, Creative synthesizes more."],
  ["Output density", "Compact keeps the skill brief. Detailed adds fuller workflows, examples, and fallbacks."],
  ["Target AI", "Controls how scripts, references, and assets are packaged for Claude, GPT/Codex, or generic agents."],
  ["Conflict status", "Tracks whether each warning is unresolved, accepted, edited, or ignored."],
  ["Test prompts", "Example tasks used to check whether the remixed skill triggers and behaves correctly."],
];

const evaluationRows = [
  ["Trigger clarity", "Can a user tell exactly when the skill should activate?"],
  ["Scope control", "Does it avoid trying to do too many unrelated jobs?"],
  ["Workflow specificity", "Are the steps concrete enough to follow and test?"],
  ["Tool clarity", "Does it say which tools are needed and when to use them?"],
  ["Example coverage", "Are there realistic prompts that show intended behavior?"],
  ["Resource portability", "Are scripts and assets preserved with clear runtime notes?"],
  ["Safety and fallback", "Does it explain limits, ambiguity handling, and when not to act?"],
  ["Portability", "Can the exported folder work outside Skill Mix as a normal skill?"],
];

const generatedSkill = `# Frontend Master

## Description

Use this skill to review and improve frontend product interfaces with attention to craft, accessibility, and performance.

## When To Use

- The user asks for frontend polish, UI review, responsive fixes, or product interface improvement.
- The task involves visual hierarchy, usability, accessibility, or perceived performance.

## Workflow

1. Understand the product surface and user workflow.
2. Inspect layout, hierarchy, interaction states, and copy.
3. Check accessibility risks and performance-sensitive UI choices.
4. Make scoped changes that preserve the product's intent.
5. Verify the result across desktop and mobile.

## Tools And Requirements

- Browser verification for local UI changes.
- Prefer deterministic checks before model-assisted judgement.

## Package Resources

- scripts/capture-viewports.mjs: optional Node helper for screenshot checks.
- references/product-ui.md: product interface review guidance.

## Transfer Notes

- For GPT/Codex, keep helper scripts in the exported folder and reference them from the workflow.
- For Claude-style skill packages, preserve the folder layout instead of flattening scripts into markdown.

## Constraints

- Do not turn product UI into a marketing page.
- Keep changes scoped to the requested surface.
- Preserve existing design system conventions when present.
`;

const workspaceModes = ["Guide", "Inspect", "Package", "Conflicts", "Remix", "Simulate"];

export default function Home() {
  const [selectedSkillName, setSelectedSkillName] = useState(sourceSkills[0].name);
  const [activeMode, setActiveMode] = useState(workspaceModes[0]);
  const [markdown, setMarkdown] = useState(generatedSkill);
  const [sidePanel, setSidePanel] = useState<"search" | "settings" | "export" | null>(null);
  const [importPanel, setImportPanel] = useState<"upload" | "paste" | "samples" | null>(null);
  const [toast, setToast] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [skillName, setSkillName] = useState("frontend-master");
  const [primarySkill, setPrimarySkill] = useState("frontend-polisher");
  const [mergeStyle, setMergeStyle] = useState("Balanced");
  const [outputDensity, setOutputDensity] = useState("Detailed");
  const [transferTarget, setTransferTarget] = useState("GPT / Codex");
  const [conflictStatuses, setConflictStatuses] = useState<Record<string, string>>({});
  const [simulationTask, setSimulationTask] = useState(
    "Polish this dashboard and check if it works on mobile.",
  );

  const selectedSkill = useMemo(
    () => sourceSkills.find((skill) => skill.name === selectedSkillName) ?? sourceSkills[0],
    [selectedSkillName],
  );

  const filteredSkills = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return sourceSkills;
    }

    return sourceSkills.filter((skill) =>
      [skill.name, skill.description, ...skill.triggers, ...skill.tools]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [searchQuery]);

  const selectedTarget = useMemo(
    () => transferTargets.find((target) => target.name === transferTarget) ?? transferTargets[0],
    [transferTarget],
  );

  const packageFileCount = sourceSkills.reduce((total, skill) => total + skill.files.length, 0);
  const scriptCount = sourceSkills.reduce(
    (total, skill) => total + skill.files.filter((file) => file.kind === "Script").length,
    0,
  );

  function showToast(message: string) {
    setToast(message);
  }

  function downloadText(filename: string, content: string, type = "text/plain") {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`${filename} downloaded`);
  }

  async function copyMarkdown() {
    await navigator.clipboard.writeText(markdown);
    showToast("SKILL.md copied");
  }

  function generateSkill() {
    setMarkdown(`# ${toTitleCase(skillName)}

## Description

Use this skill to combine ${primarySkill} with supporting skills using a ${mergeStyle.toLowerCase()} merge.

## When To Use

- The user asks for a workflow that overlaps the selected source skills.
- The task benefits from a ${outputDensity.toLowerCase()} response with clear triggers and constraints.

## Workflow

${workflowSteps.map((step, index) => `${index + 1}. ${step}.`).join("\n")}

## Tools And Requirements

- Prefer the primary skill's tool guidance when sources disagree.
- Surface conflicts before exporting the generated skill.

## Package Resources

${sourceSkills
  .flatMap((skill) =>
    skill.files
      .filter((file) => file.kind !== "Instruction")
      .map((file) => `- ${file.path}: ${file.summary}`),
  )
  .join("\n")}

## Transfer Notes

- Target profile: ${transferTarget}.
- ${selectedTarget.execution}
- Preserve helper scripts as files and document invocation steps in the manifest.

## Constraints

- Keep the skill portable.
- Keep trigger rules specific enough to test.
- Include examples that match real user tasks.
`);
    showToast("Generated skill refreshed");
  }

  function updateConflict(title: string, status: string) {
    setConflictStatuses((current) => ({ ...current, [title]: status }));
    showToast(`Conflict marked ${status.toLowerCase()}`);
  }

  const manifest = JSON.stringify(
    {
      name: skillName,
      description: "A remixed frontend agent skill.",
      version: "0.1.0",
      sourceSkills: sourceSkills.map((skill) => skill.name),
      primarySkill,
      mergeStyle,
      outputDensity,
      transferTarget,
      qualityScore: 82,
      packageFiles: sourceSkills.flatMap((skill) =>
        skill.files.map((file) => ({
          sourceSkill: skill.name,
          path: file.path,
          kind: file.kind,
          role: file.role,
          portable: file.portable,
        })),
      ),
      runtimeRequirements: Array.from(
        new Set(sourceSkills.flatMap((skill) => skill.runtimeRequirements)),
      ),
      generatedAt: new Date().toISOString(),
    },
    null,
    2,
  );

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">
            <GitMerge size={18} strokeWidth={2.4} />
          </div>
          <div>
            <p className="eyebrow">Skill Mix</p>
            <h1>Compose, test, and transfer agent skill packages.</h1>
          </div>
        </div>

        <div className="topbar-actions">
          <button className="ghost-button" onClick={() => setSidePanel("search")}>
            <Search size={16} />
            Search
          </button>
          <button
            className="ghost-button icon-only"
            aria-label="Project settings"
            onClick={() => setSidePanel("settings")}
          >
            <Settings2 size={17} />
          </button>
          <button className="primary-button" onClick={() => setSidePanel("export")}>
            <Download size={16} />
            Export
          </button>
        </div>
      </header>

      <section className="workspace" aria-label="Skill Mix studio">
        <aside className="source-rail" aria-label="Source skills">
          <div className="rail-header">
            <div>
              <p className="eyebrow">Sources</p>
              <h2>3 skills loaded</h2>
            </div>
            <button
              className="icon-button"
              aria-label="Add skill"
              onClick={() => setImportPanel("samples")}
            >
              <Plus size={17} />
            </button>
          </div>

          <div className="import-row">
            <button onClick={() => setImportPanel("upload")}>
              <Upload size={15} />
              Upload
            </button>
            <button onClick={() => setImportPanel("paste")}>
              <FileText size={15} />
              Paste
            </button>
          </div>

          <div className="skill-list">
            {sourceSkills.map((skill) => (
              <button
                className={`skill-item ${skill.name === selectedSkill.name ? "selected" : ""}`}
                key={skill.name}
                onClick={() => {
                  setSelectedSkillName(skill.name);
                  setActiveMode("Inspect");
                }}
              >
                <span className="skill-item-header">
                  <Box size={16} />
                  <strong>{skill.name}</strong>
                </span>
                <span className="skill-description">{skill.description}</span>
                <span className="skill-meta">
                  <span>{skill.status}</span>
                  <span>
                    {skill.files.length} files, {skill.warnings} warnings
                  </span>
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="center-column" aria-label="Remix workspace">
          <div className="workbench-header">
            <div>
              <p className="eyebrow">Project</p>
              <h2>Frontend Master remix</h2>
            </div>
            <div className="score-row" aria-label="Project status">
              <span>
                <strong>82</strong>
                Quality
              </span>
              <span>
                <strong>{conflicts.length}</strong>
                Conflicts
              </span>
              <span>
                <strong>{packageFileCount}</strong>
                Files
              </span>
              <span>
                <strong>{scriptCount}</strong>
                Scripts
              </span>
            </div>
          </div>

          <nav className="mode-switch" aria-label="Workspace mode">
            {workspaceModes.map((mode) => (
              <button
                className={mode === activeMode ? "active" : ""}
                key={mode}
                onClick={() => setActiveMode(mode)}
              >
                {mode}
              </button>
            ))}
          </nav>

          <div className="workbench-scroll">
            {activeMode === "Guide" && (
              <section className="sheet guide-sheet">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">How it works</p>
                    <h2>From source skills to exportable skill</h2>
                  </div>
                  <BookOpen size={18} />
                </div>

                <div className="guide-grid">
                  <article className="guide-card span-full">
                    <div className="guide-card-head">
                      <ListChecks size={16} />
                      <h3>Pipeline</h3>
                    </div>
                    <ol className="process-list">
                      {processSteps.map((step) => (
                        <li key={step.title}>
                          <strong>{step.title}</strong>
                          <span>{step.detail}</span>
                        </li>
                      ))}
                    </ol>
                  </article>

                  <article className="guide-card">
                    <div className="guide-card-head">
                      <Layers3 size={16} />
                      <h3>Parameters you control</h3>
                    </div>
                    <div className="parameter-table">
                      {parameterRows.map(([name, detail]) => (
                        <div key={name}>
                          <strong>{name}</strong>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </article>

                  <article className="guide-card">
                    <div className="guide-card-head">
                      <Gauge size={16} />
                      <h3>How evaluation works</h3>
                    </div>
                    <div className="evaluation-list">
                      {evaluationRows.map(([name, detail]) => (
                        <div key={name}>
                          <strong>{name}</strong>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                </div>
              </section>
            )}

            {activeMode === "Inspect" && (
              <section className="sheet inspector-sheet">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Skill inspector</p>
                    <h2>{selectedSkill.name}</h2>
                  </div>
                  <span className="pill">{selectedSkill.status}</span>
                </div>

                <p className="lead-copy">{selectedSkill.description}</p>

                <div className="package-summary">
                  <span>
                    <FileArchive size={15} />
                    {selectedSkill.files.length} package files
                  </span>
                  <span>
                    <Code2 size={15} />
                    {selectedSkill.files.filter((file) => file.kind === "Script").length} scripts
                  </span>
                  <span>
                    <ArrowRightLeft size={15} />
                    {transferTarget}
                  </span>
                </div>

                <div className="metadata-grid">
                  <MetadataBlock title="Triggers" items={selectedSkill.triggers} />
                  <MetadataBlock title="Tools" items={selectedSkill.tools} />
                  <MetadataBlock title="Constraints" items={selectedSkill.constraints} />
                  <MetadataBlock title="Examples" items={selectedSkill.examples} />
                  <MetadataBlock title="Runtime" items={selectedSkill.runtimeRequirements} />
                  <MetadataBlock title="Transfer notes" items={selectedSkill.transferNotes} />
                </div>
              </section>
            )}

            {activeMode === "Package" && (
              <section className="sheet package-sheet">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Package transfer</p>
                    <h2>{selectedSkill.name}</h2>
                  </div>
                  <FileArchive size={18} />
                </div>

                <div className="target-grid">
                  {transferTargets.map((target) => (
                    <button
                      className={target.name === transferTarget ? "target-card active" : "target-card"}
                      key={target.name}
                      onClick={() => setTransferTarget(target.name)}
                    >
                      <span>
                        <strong>{target.name}</strong>
                        <small>{target.readiness}</small>
                      </span>
                      <p>{target.exportNote}</p>
                    </button>
                  ))}
                </div>

                <div className="transfer-map">
                  <article>
                    <div className="section-heading tight">
                      <div>
                        <p className="eyebrow">Inventory</p>
                        <h3>Files to preserve</h3>
                      </div>
                      <Code2 size={16} />
                    </div>
                    <div className="file-list">
                      {selectedSkill.files.map((file) => (
                        <div className="file-row" key={file.path}>
                          <span className="file-kind">{file.kind}</span>
                          <strong>{file.path}</strong>
                          <p>{file.summary}</p>
                          <small>
                            {file.role} / {file.language} / {file.portable ? "portable" : "needs conversion"}
                          </small>
                        </div>
                      ))}
                    </div>
                  </article>

                  <article className="transfer-notes-card">
                    <div className="section-heading tight">
                      <div>
                        <p className="eyebrow">Target profile</p>
                        <h3>{selectedTarget.name}</h3>
                      </div>
                      <ArrowRightLeft size={16} />
                    </div>
                    <p>{selectedTarget.execution}</p>
                    <ul>
                      {selectedSkill.transferNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </article>
                </div>
              </section>
            )}

            {activeMode === "Conflicts" && (
              <section className="sheet">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Conflict review</p>
                    <h2>Resolve before export</h2>
                  </div>
                  <AlertTriangle size={18} />
                </div>

                <div className="conflict-list">
                  {conflicts.map((conflict) => (
                    <article className="conflict-item" key={conflict.title}>
                      <div className="conflict-main">
                        <span className={`severity ${conflict.severity.toLowerCase()}`}>
                          {conflict.severity}
                        </span>
                        <h3>{conflict.title}</h3>
                        <p>{conflict.detail}</p>
                        <small>{conflict.source}</small>
                      </div>
                      <div className="conflict-actions">
                        <span>{conflictStatuses[conflict.title] ?? "Unresolved"}</span>
                        <button onClick={() => updateConflict(conflict.title, "Accepted")}>
                          {conflict.action}
                        </button>
                        <button onClick={() => updateConflict(conflict.title, "Ignored")}>
                          Ignore
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {activeMode === "Remix" && (
              <section className="sheet">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Remix builder</p>
                    <h2>Output settings</h2>
                  </div>
                  <Layers3 size={18} />
                </div>

                <div className="control-grid">
                  <label>
                    Skill name
                    <input value={skillName} onChange={(event) => setSkillName(event.target.value)} />
                    <span className="field-help">Used for the exported folder and SKILL.md title.</span>
                  </label>
                  <label>
                    Primary skill
                    <select value={primarySkill} onChange={(event) => setPrimarySkill(event.target.value)}>
                      <option>frontend-polisher</option>
                      <option>accessibility-reviewer</option>
                      <option>performance-auditor</option>
                    </select>
                    <span className="field-help">The source that wins when instructions compete.</span>
                  </label>
                  <label>
                    Merge style
                    <select value={mergeStyle} onChange={(event) => setMergeStyle(event.target.value)}>
                      <option>Strict</option>
                      <option>Balanced</option>
                      <option>Creative</option>
                    </select>
                    <span className="field-help">Controls how aggressively Skill Mix combines sources.</span>
                  </label>
                  <label>
                    Output density
                    <select value={outputDensity} onChange={(event) => setOutputDensity(event.target.value)}>
                      <option>Compact</option>
                      <option>Detailed</option>
                    </select>
                    <span className="field-help">Controls how much explanation, examples, and fallback behavior to include.</span>
                  </label>
                  <label>
                    Target AI
                    <select value={transferTarget} onChange={(event) => setTransferTarget(event.target.value)}>
                      {transferTargets.map((target) => (
                        <option key={target.name}>{target.name}</option>
                      ))}
                    </select>
                    <span className="field-help">Controls how scripts, assets, and references transfer with the skill.</span>
                  </label>
                </div>

                <div className="workflow-card">
                  <div>
                    <p className="eyebrow">Parsed workflow</p>
                    <h3>5 normalized steps</h3>
                  </div>
                  <ol className="workflow-list">
                    {workflowSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </section>
            )}

            {activeMode === "Simulate" && (
              <section className="sheet">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Simulator</p>
                    <h2>Trigger preview</h2>
                  </div>
                  <FlaskConical size={18} />
                </div>

                <div className="task-input">
                  <span>Task</span>
                  <textarea
                    aria-label="Simulation task"
                    value={simulationTask}
                    onChange={(event) => setSimulationTask(event.target.value)}
                  />
                </div>

                <div className="simulation-result">
                  <Check size={18} />
                  <div>
                    <strong>Should trigger</strong>
                    <p>Matched frontend polish, responsive review, and UI audit rules.</p>
                  </div>
                </div>
              </section>
            )}
          </div>
        </section>

        <aside className="document-bench" aria-label="Generated skill preview">
          <div className="document-head">
            <div>
              <p className="eyebrow">Generated skill</p>
              <h2>SKILL.md</h2>
            </div>
            <button className="primary-button compact-button" onClick={generateSkill}>
              <Sparkles size={15} />
              Generate
            </button>
          </div>

          <div className="document-toolbar">
            <button className="tool-button" onClick={copyMarkdown}>
              <Clipboard size={14} />
              Copy
            </button>
            <button className="tool-button" onClick={() => setSidePanel("export")}>
              <Download size={14} />
              Zip
            </button>
            <span>Portable folder ready</span>
          </div>

          <textarea
            aria-label="Generated SKILL.md editor"
            className="markdown-editor"
            spellCheck={false}
            value={markdown}
            onChange={(event) => setMarkdown(event.target.value)}
          />
        </aside>
      </section>

      {importPanel && (
        <div className="overlay" role="presentation">
          <section className="floating-panel import-panel" aria-label="Import skill">
            <PanelHeader title="Import skill" eyebrow="Sources" onClose={() => setImportPanel(null)} />

            <div className="mini-tabs">
              {(["upload", "paste", "samples"] as const).map((mode) => (
                <button
                  className={importPanel === mode ? "active" : ""}
                  key={mode}
                  onClick={() => setImportPanel(mode)}
                >
                  {toTitleCase(mode)}
                </button>
              ))}
            </div>

            {importPanel === "upload" && (
              <div className="drop-zone">
                <Upload size={22} />
                <strong>Upload skill package</strong>
                <p>Drop a SKILL.md file or a folder export with scripts, references, and examples.</p>
                <button className="ghost-button" onClick={() => showToast("File picker UI ready")}>
                  Choose file
                </button>
              </div>
            )}

            {importPanel === "paste" && (
              <div className="paste-panel">
                <label>
                  Raw SKILL.md
                  <textarea defaultValue={"# New Skill\n\n## Description\n\nPaste a skill here."} />
                </label>
                <button className="primary-button" onClick={() => showToast("Pasted skill staged")}>
                  Parse pasted skill
                </button>
              </div>
            )}

            {importPanel === "samples" && (
              <div className="sample-list">
                {["technical-writer", "debugging-partner", "product-strategist"].map((sample) => (
                  <button key={sample} onClick={() => showToast(`${sample} sample staged`)}>
                    <FileText size={15} />
                    <span>{sample}</span>
                    <small>Bundled sample</small>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {sidePanel && (
        <div className="overlay side-overlay" role="presentation">
          <section className="side-sheet" aria-label={`${sidePanel} panel`}>
            {sidePanel === "search" && (
              <>
                <PanelHeader title="Search workspace" eyebrow="Command" onClose={() => setSidePanel(null)} />
                <label>
                  Find skills, tools, triggers
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Try frontend, browser, contrast"
                  />
                </label>
                <div className="search-results">
                  {filteredSkills.map((skill) => (
                    <button
                      key={skill.name}
                      onClick={() => {
                        setSelectedSkillName(skill.name);
                        setActiveMode("Inspect");
                        setSidePanel(null);
                      }}
                    >
                      <strong>{skill.name}</strong>
                      <span>{skill.description}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {sidePanel === "settings" && (
              <>
                <PanelHeader title="Project settings" eyebrow="Local studio" onClose={() => setSidePanel(null)} />
                <div className="settings-list">
                  {[
                    ["Autosave locally", "Persist the studio state in this browser."],
                    ["Show conflict hints", "Keep suggested resolutions visible."],
                    ["Compact editor", "Use a denser markdown editing surface."],
                  ].map(([name, detail], index) => (
                    <button
                      className={index === 0 ? "setting-row active" : "setting-row"}
                      key={name}
                      onClick={() => showToast(`${name} toggled`)}
                    >
                      <span>
                        <strong>{name}</strong>
                        <small>{detail}</small>
                      </span>
                      <span className="toggle-dot" />
                    </button>
                  ))}
                </div>
              </>
            )}

            {sidePanel === "export" && (
              <>
                <PanelHeader title="Export package" eyebrow="Portable skill" onClose={() => setSidePanel(null)} />
                <div className="package-card">
                  <Package size={20} />
                  <div>
                    <strong>{skillName}/</strong>
                    <p>
                      Includes SKILL.md, manifest.json, scripts, assets, and examples/test-prompts.md.
                    </p>
                  </div>
                </div>
                <div className="export-checklist">
                  {[
                    "SKILL.md generated",
                    "Manifest metadata ready",
                    `${scriptCount} helper scripts inventoried`,
                    `${transferTarget} transfer notes ready`,
                  ].map((item) => (
                    <span key={item}>
                      <Check size={14} />
                      {item}
                    </span>
                  ))}
                </div>
                <div className="export-actions">
                  <button
                    className="primary-button"
                    onClick={() => downloadText("SKILL.md", markdown, "text/markdown")}
                  >
                    Download SKILL.md
                  </button>
                  <button
                    className="ghost-button"
                    onClick={() => downloadText("manifest.json", manifest, "application/json")}
                  >
                    Download manifest
                  </button>
                  <button
                    className="ghost-button"
                    onClick={() => showToast("Zip will include scripts and assets")}
                  >
                    Prepare zip
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {toast && (
        <button className="toast" onClick={() => setToast("")}>
          <Check size={15} />
          {toast}
        </button>
      )}
    </main>
  );
}

function MetadataBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="metadata-block">
      <div>
        <ListChecks size={15} />
        <h3>{title}</h3>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function PanelHeader({
  eyebrow,
  title,
  onClose,
}: {
  eyebrow: string;
  title: string;
  onClose: () => void;
}) {
  return (
    <div className="panel-title-row">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <button className="icon-button" aria-label="Close panel" onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  );
}

function toTitleCase(value: string) {
  return value
    .split("-")
    .join(" ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}
