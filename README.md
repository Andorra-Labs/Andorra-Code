<p align="center">
  <a href="https://code.andorralabs.com">
    <img src="assets/andorra-logo.png" alt="Andorra Code logo" width="128">
  </a>
</p>

<h1 align="center">Andorra Code</h1>

<p align="center">
  <strong>The coding agent you design.</strong><br>
  Build repeatable multi-agent graphs across cloud and local models, powered by Andorra's Harness.
</p>

<p align="center">
  <a href="https://code.andorralabs.com"><img src="https://img.shields.io/badge/website-code.andorralabs.com-020015?style=flat-square" alt="Website"></a>
  <a href="https://code.andorralabs.com/docs"><img src="https://img.shields.io/badge/docs-code.andorralabs.com%2Fdocs-2563eb?style=flat-square" alt="Documentation"></a>
  <a href="https://code.andorralabs.com/download"><img src="https://img.shields.io/badge/download-Desktop%20%26%20CLI-181717?style=flat-square" alt="Download"></a>
  <a href="https://code.andorralabs.com"><img src="https://img.shields.io/badge/status-Closed%20Beta-orange?style=flat-square" alt="Status: Closed Beta"></a>
</p>

<p align="center">
  <a href="#get-started">Get Started</a> ·
  <a href="#official-plugins-skills--graphs">Official Plugins &amp; Skills</a> ·
  <a href="#example-graphs">Example Graphs</a> ·
  <a href="#documentation--feedback">Documentation</a>
</p>

---

**Andorra Code** is an agentic coding tool for building repeatable multi-agent workflows as graphs. Design a workflow once, routing complex steps to cloud frontier models and routine steps to fast or local models, then run it again and again with consistent results.

Along the way, **Andorra One**, our own proprietary trained System One decision model, handles routine decisions so your main models focus on the hard work and your subscriptions and quotas go further.

| Capability | What it gives you |
| --- | --- |
| **Multi-agent graphs** | Visually compose planners, parallel implementers, test fixers, reviewers, and summarizers in the Graph Builder or with `/graph-manager`. |
| **Cloud + local model routing** | Mix Claude, Codex, Antigravity, API keys, and local model servers per node in the same workflow. |
| **Andorra One** | Proprietary System One decision model that offloads routine routing and loop decisions to save tokens and preserve quota. |
| **Curated Discover catalog** | Browse official **Andorra** skills, approved plugins, and example graphs in-app with 100% opt-in 1-click install and import. |

> [!NOTE]
> Andorra Code is currently in **Closed Beta** and active development. Features, commands, and APIs may change without notice. During Closed Beta, all tiers get unlimited **Andorra One** usage — sign up at [code.andorralabs.com](https://code.andorralabs.com).

## Get started

Andorra Code is available as both a **desktop app** and a **terminal app** (`andorra` / `andorracode`) for macOS (Apple silicon), Windows, and Linux.

1. Sign up for the Closed Beta at [code.andorralabs.com](https://code.andorralabs.com).
2. Download the desktop app or follow the terminal app install instructions at [code.andorralabs.com/download](https://code.andorralabs.com/download).

Once installed, open the desktop app or run `andorra` inside any project directory. On first launch, type `/providers` to connect a model — bring your Claude, Codex, or Antigravity subscription, add an API key, or point it at a local model server. Run `andorra update` anytime to upgrade to the latest release.

## Official Plugins, Skills & Graphs

This repository hosts Andorra Labs' curated directory of approved **plugins**, **skills & skillsets**, and **example graphs**, indexed in [`catalog.json`](catalog.json). Entries may live directly in this repository or link to approved external GitHub repositories.

Andorra Code's desktop app reads [`catalog.json`](catalog.json) to populate the in-app **Discover** popup:

- **100% opt-in:** Nothing from this catalog is ever installed automatically. You choose what to install or import.
- **Official Andorra first:** Built-in Andorra Code skills and opt-in **Andorra** skillsets appear at the top of **Discover**.
- **1-click Install & Import:** Install approved plugins and skills directly from **Customize → Discover** (or the sidebar **Discover** shortcut), and import example graphs directly into your workspace or Graph Editor.

### Directory layout

| Directory | Contents | Guide |
| --- | --- | --- |
| [`plugins/`](plugins/) | Approved Andorra plugins (`andorra-plugin.json` bundles of skills and optional MCP servers) and external plugin references. | [plugins/README.md](plugins/README.md) |
| [`skills/`](skills/) | Approved standalone skills (`SKILL.md`), official **Andorra** skillsets, and external skill repository links. | [skills/README.md](skills/README.md) |
| [`graphs/`](graphs/) | Approved `schemaVersion: 4` example multi-agent graphs ready for 1-click import. | [graphs/README.md](graphs/README.md) |
| [`catalog.json`](catalog.json) | Machine-readable v1 index consumed by Andorra Code's **Discover** popup. | [scripts/validate-catalog.mjs](scripts/validate-catalog.mjs) |

### Approved catalog

Approved plugins, skills/skillsets, and example graphs will appear here and in the in-app **Discover** popup as they are published.

- **Official Skills & Skillsets (`Andorra`):** Watch this repository for upcoming opt-in skillsets published under `Andorra`. Andorra Code also ships built-in skills (such as `/graph-manager`, `/doctor`, `/diagram`, and `/mockup`) visible at the top of **Discover**.
- **Approved Plugins:** *None published yet — check [`catalog.json`](catalog.json) or open **Discover** in Andorra Code for the latest list.*
- **Example Graphs:** *None published yet — see [Example graphs](#example-graphs) below or [`graphs/`](graphs/).*

### Installing from the terminal

You can also install any plugin or skill directly from the terminal app with `/plugins` or `/skills` using a GitHub URL (including subdirectory URLs like `https://github.com/Andorra-Labs/Andorra-Code/tree/main/plugins/<name>`).

## Example graphs

Build and edit graphs visually with the local **Graph Builder** (`andorra graph` or `/graph`), import approved example graphs in 1 click from **Discover**, or describe one in natural language using `/graph-manager`:

```text
/graph-manager Build a feature-development graph:

1. Orchestrator (Claude Opus 5.5): read the task, explore the repo, write a plan,
   and split it into independent work items.
2. Implementer subagents (local Qwen3.8 27B, up to 4 in parallel): each takes one
   work item, writes the code, and runs tests for the files it touched.
3. Test fixer (local Qwen3.8 27B): once every work item is done, run the full test
   suite and fix failures. Retry up to 3 times, then escalate to the orchestrator.
4. Code reviewer (Claude Sonnet 5.5): review the combined diff against the plan.
   Send findings back to the orchestrator, which reassigns them to implementers.
   Loop until the review passes.
5. Summarizer (Claude Haiku 5.5): update the changelog and documentation to match
   the change, then write up what changed and what was tested.
```

## Documentation & feedback

- **Website & accounts:** [code.andorralabs.com](https://code.andorralabs.com)
- **Documentation:** [code.andorralabs.com/docs](https://code.andorralabs.com/docs)
- **Bug reports & security:** Run `/bug-report` inside Andorra Code to send a private report (issues on this GitHub repository are not monitored; see [SECURITY.md](SECURITY.md))

## License & about this repository

This repository is the public home for Andorra Code's overview, official plugins and skills catalog, example graphs, and guides. Andorra Code is closed source, and external pull requests are not accepted here.

© 2026 Andorra Labs, LLC. All rights reserved. See [LICENSE.md](LICENSE.md) and our [Terms of Use](https://code.andorralabs.com/terms).
