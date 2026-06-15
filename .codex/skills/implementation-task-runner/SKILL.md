---
name: implementation-task-runner
description: Detect and execute one implementation task from this repository's docs/implementation-tasks.md. Use when the user asks Codex to continue the implementation plan, do the next task, perform a documented task, or infer which implementation task is current without updating the task status in the documentation.
---

# Implementation Task Runner

Use this skill to perform exactly one documented implementation task from `docs/implementation-tasks.md`.

## Required Inputs

- Read `AGENTS.md` before making changes.
- Read `docs/implementation-tasks.md` completely.
- Read any referenced project docs needed to understand the selected task.
- Inspect the current repository state before choosing the task.

## Detect The Current Task

1. Parse the numbered tasks in `docs/implementation-tasks.md`.
2. For each task, identify:
   - objective,
   - included scope,
   - expected files or folders,
   - acceptance criteria,
   - dependencies.
3. Inspect the codebase and compare it with each task's acceptance criteria.
4. Select the current task using this order:
   - If the user explicitly names a task number or title, select that task.
   - Otherwise, select the first task whose acceptance criteria are not fully satisfied.
   - If dependencies for that task are not satisfied, select the earliest unmet dependency instead.
5. Base the decision on repository evidence, not on checkbox state or assumptions.
6. Tell the user which task was selected and why before editing files.

## Analyze The Selected Task

- Read the selected task section again before implementation.
- Read relevant architecture, flow, UI, and guideline docs from `docs/`.
- Identify the smallest coherent implementation slice that satisfies the selected task.
- Reuse documented architecture and existing project patterns.
- Do not invent features outside the selected task.
- Do not add dependencies unless the task documentation already requires them.
- If the task is large, split it into small steps and propose the plan before editing.

## Execute The Task

- Implement only the selected task.
- Create or modify only files needed for that task.
- Keep changes aligned with React, TypeScript, Vite, and Material UI guidance in the docs.
- Preserve the one-screen MVP unless the documentation explicitly changes.
- Keep state local unless the selected task requires another approach.
- Keep API calls in services, not in pure UI components.
- Keep calculated state derived instead of duplicated.
- Add focused tests only when the task scope and repo setup make them practical.
- Run the most relevant available verification command after changes.
- If verification cannot run, explain why.

## Do Not Change Task State

- Do not edit `docs/implementation-tasks.md` to mark progress.
- Do not tick, untick, rename, reorder, delete, or add implementation tasks.
- Do not add status labels such as done, current, blocked, or in progress.
- Do not create a separate task-status file.
- Report completion in the conversation only.

## Completion Report

At the end, report:

- selected task number and title,
- files changed,
- verification performed,
- any unresolved risk or follow-up needed for the next task.
