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
  <img src="https://img.shields.io/badge/status-early%20development-orange?style=flat-square" alt="Status: early development">
</p>

---

**Andorra Code** is an agentic coding tool for building repeatable multi-agent workflows as graphs. Design a workflow once, routing complex steps to cloud frontier models and routine steps to fast or local models, then run it again and again with consistent results.

Along the way, **Andorra One**, our own proprietary trained System One decision model, handles routine decisions so your main models focus on the hard work and your subscriptions and quotas go further.

> [!NOTE]
> Andorra Code is in active development. Features, commands, and APIs may change without notice.

## Get started

Andorra Code is available as both a **desktop app** and a **terminal app** (`andorra` / `andorracode`).

### Desktop app

Download the desktop app for macOS (Apple silicon), Windows, or Linux at [code.andorralabs.com/download](https://code.andorralabs.com/download).

### Terminal app

**macOS and Linux** (bundles its own Node.js 22 runtime):

```sh
curl -fsSL https://updates.andorralabs.com/cli/install.sh | sh
```

**Any platform via npm** (requires [Node.js](https://nodejs.org) 22.19 or newer):

```sh
npm install -g @andorra-labs/code
```

Then run Andorra Code inside any project directory:

```sh
cd /path/to/your/project
andorra
```

On first launch, type `/providers` to connect a model. Bring your Claude, Codex, or Antigravity subscription, add an API key, or point it at a local model server. Run `andorra update` anytime to upgrade to the latest release.

## Example graphs

Build and edit graphs visually with the local **Graph Builder** (`andorra graph` or `/graph`), or describe one in natural language using `/graph-manager`:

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

## Plugins and extensions

Coming soon. This section will cover how to install, use, and build plugins and extensions for Andorra Code.

## Documentation & feedback

- **Website & accounts:** [code.andorralabs.com](https://code.andorralabs.com)
- **Documentation:** [code.andorralabs.com/docs](https://code.andorralabs.com/docs)
- **Bug reports:** Run `/bug-report` inside Andorra Code (issues on this GitHub repository are not monitored)

## About this repository

This repository is the public home for Andorra Code's overview, example graphs, and guides. Andorra Code is closed source, and pull requests are not accepted here.
