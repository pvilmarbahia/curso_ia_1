---
name: github-issue-transition
description: Manage a GitHub issue workflow using the GitHub MCP and local git without editing code. Use when the user provides an issue number and a target change type of doing or done, asks to move an issue to doing/done, asks to start work from an issue, or asks to finish an issue after validating its rules.
---

# GitHub Issue Transition

Use this skill to modify one GitHub issue status and, when starting work, prepare the local branch for that issue. Do not edit source code.

## Required Parameters

- `issue_number`: GitHub issue number.
- `change_type`: exactly `doing` or `done`.

If either parameter is missing or `change_type` has another value, stop and ask for the missing value.

## Repository And Issue Context

1. Determine the GitHub `owner` and `repo` from the local git remote or from explicit user context.
2. Use the GitHub MCP for all issue operations.
3. Read the issue with `issue_read` before changing anything.
4. Read issue comments when validation rules or context may be in comments.
5. Use `list_issue_fields` to find a status field.
6. Prefer a custom field named `Status`; accept `Estado` if that is the configured field.
7. Match field options case-insensitively for `Doing` and `Done`.
8. If no compatible status field or option exists, stop and report the blocker.

## Local Git Rules

- Do not edit code, docs, config, tests, or generated files.
- Do not commit, push, merge, rebase, stash, or reset.
- Do not discard local changes.
- Run `git status --short` before switching branches.
- If the worktree is dirty, stop and ask the user before changing branches.
- For `doing`, create a local branch from local `dev` named `issue-<issue_number>`.
- To create the branch, switch to local `dev` first and then create the branch.
- If local `dev` does not exist, stop and report the blocker.
- If `issue-<issue_number>` already exists, switch to it only after confirming it is the intended branch; otherwise stop.

## Change Type: doing

1. Read the issue with GitHub MCP.
2. Confirm the issue exists and is not closed.
3. Change the issue status field to `Doing` with `issue_write`.
4. Create and switch to local branch `issue-<issue_number>` from local `dev`.
5. Do not modify issue body, title, labels, assignees, milestone, or code unless the user explicitly asks.

## Change Type: done

1. Read the issue with GitHub MCP.
2. Read comments if the issue references validation, acceptance criteria, review notes, or completion rules.
3. Extract validation rules from the issue body and relevant comments.
4. Verify each validation rule using repository evidence and appropriate local commands.
5. Do not mark the issue as `Done` if any validation rule is missing, ambiguous, or failing.
6. If all validation rules pass, change the issue status field to `Done` with `issue_write`.
7. Do not close the issue unless the user explicitly asks.
8. Do not edit code to make validation pass.

## Validation Guidance For done

- Treat checklist items, acceptance criteria, test requirements, review requirements, and explicit "validation" sections as validation rules.
- Prefer existing project commands such as tests, lint, typecheck, or build when available.
- If no command exists, verify manually from files and explain the evidence.
- If validation requires external systems or unavailable credentials, stop and report the blocker.
- If validation fails, leave the issue unchanged and report the failed rule.

## Completion Report

Report:

- issue number and title,
- requested `change_type`,
- issue status update performed or blocker found,
- local branch action performed for `doing`,
- validation evidence for `done`,
- confirmation that no code was edited.
