# Module 05 — Claude Code and AI-Assisted Development

[বাংলা revision and maintenance guide](../../FRONTEND-MASTERY-BN.md)

This module introduces a careful workflow for using Claude Code as a coding assistant. The developer remains responsible for reviewing changes, testing behaviour and protecting project data.

## Start here

- Module dashboard: [`index.html`](./index.html)
- Learning resources: [`resources.html`](./resources.html)
- Resource notes: [`RESOURCES.md`](./RESOURCES.md)
- Claude Code lesson hub: [`Code/index.html`](./Code/index.html), if present
- Reusable instruction template: [`Code/CLAUDE_TEMPLATE.md`](./Code/CLAUDE_TEMPLATE.md), if present

## Learning objectives

By the end of this module, you should be able to:

- Set up Claude Code using the official documentation.
- Understand project-level instructions and reusable context.
- Write clear prompts with scope, constraints and acceptance criteria.
- Review proposed file changes before accepting them.
- Use permissions carefully and avoid granting unnecessary access.
- Ask for tests, run the tests and inspect failures.
- Review diffs and protect existing work before making broad changes.
- Keep secrets, credentials and private data out of prompts and repositories.
- Document the work completed and the decisions made.

## Projects

The inventory identifies five project folders:

1. `Project/01_developer_portfolio`
2. `Project/02_agency_studio`
3. `Project/03_product_catalogue`
4. `Project/04_tech_summit`
5. `Project/05_editorial_portfolio`

Use these projects to practise controlled AI-assisted planning, implementation, review and refinement.

## A safe AI-assisted workflow

1. Inspect the repository and identify the exact task.
2. Ask the tool to explain its plan before broad edits.
3. Set clear file and behaviour boundaries.
4. Review the proposed changes.
5. Run relevant tests, linting and build checks.
6. Inspect `git diff` and `git status`.
7. Reject unrelated changes and investigate unexpected files.
8. Commit only after the result is understood and verified.

## Resources

- [`resources.html`](./resources.html) — curated resource page.
- [`RESOURCES.md`](./RESOURCES.md) — expanded documentation and learning references.
- `Resources/` — local resource folder.
- `Code/CLAUDE_TEMPLATE.md` — referenced by the module dashboard as a reusable project-instruction template; verify the file exists before relying on it.

For current installation and product behaviour, prefer Anthropic's official Claude Code documentation linked from the resource page.

## Completion checklist

- [ ] Review the setup and workflow lessons in `Code/`.
- [ ] Read and understand the project instruction template.
- [ ] Practise on the five project folders.
- [ ] Use scoped prompts and review proposed changes.
- [ ] Verify changes with tests and Git diffs.
- [ ] Check that secrets and credentials are not exposed.
- [ ] Record what the AI changed and what you personally verified.

> Inventory note: the module dashboard describes setup, safe permissions, project instructions, prompting and review of AI-generated changes. The inventory confirms five project folders. It does not provide a reliable numbered lesson count, so none is claimed here.
