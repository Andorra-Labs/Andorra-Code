# Official Skills & Skillsets

Approved Andorra Code skills and multi-skill **skillsets** (including official skillsets published under **Andorra**) live in this directory or are linked from external GitHub repositories in [`../catalog.json`](../catalog.json). Every entry is **100% opt-in** and installed only when a user chooses it in **Discover** or via `/skills`.

## Skill & skillset layout

- **Single skill:** `skills/<slug>/SKILL.md` with YAML frontmatter (`name` and `description`), plus optional reference files beside it.
- **Skillset (multi-skill pack):** `skills/<skillset-slug>/` containing one or more nested subdirectories with `SKILL.md` files (e.g., `skills/andorra-frontend/design-review/SKILL.md`, `skills/andorra-frontend/a11y/SKILL.md`). Andorra Code installs every `SKILL.md` in the folder as an individual toggleable skill while keeping sibling files accessible.

```markdown
---
name: example-skill
description: Apply the project's review checklist before opening a pull request.
---

Review changed files against the checklist in `references/checklist.md`.
```

## Adding a skill or skillset to `catalog.json`

Add an entry to the `skills` array in [`../catalog.json`](../catalog.json). Entries with `"publisher": "Andorra"` (or `"official": true`) are pinned at the top of **Discover** alongside Andorra Code's built-in skills.

In-repo official Andorra skillset example:

```json
{
  "id": "andorra-web-skillset",
  "name": "Andorra Web Skillset",
  "description": "Curated skills for frontend architecture, accessibility, and browser QA.",
  "publisher": "Andorra",
  "official": true,
  "skillset": true,
  "path": "skills/andorra-web-skillset",
  "tags": ["frontend", "qa"]
}
```

External GitHub repository link example:

```json
{
  "id": "partner-skills",
  "name": "Partner Skill Pack",
  "description": "Approved skills hosted in an external GitHub repository.",
  "publisher": "Partner Org",
  "skillset": true,
  "url": "https://github.com/partner-org/skills-repo",
  "tags": ["productivity"]
}
```

Validate before pushing:

```sh
node scripts/validate-catalog.mjs
```
