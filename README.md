<p align="center">
  <a href="https://andorracode.com"><img src="assets/andorra-logo.png" alt="Andorra logo" width="140"></a>
</p>

<h1 align="center">Andorra Code</h1>

<p align="center">
  <img src="https://img.shields.io/badge/status-early%20development-orange?style=flat-square" alt="Status: early development">
  <a href="https://github.com/Andorra-Labs/Andorra-Code"><img src="https://img.shields.io/badge/GitHub-Andorra--Labs%2FAndorra--Code-181717?style=flat-square&logo=github" alt="GitHub"></a>
  <a href="https://andorracode.com"><img src="https://img.shields.io/badge/website-andorracode.com-2563eb?style=flat-square" alt="Website"></a>
</p>

**Andorra Code is an agentic coding tool for building repeatable agentic graphs that mix cloud and local models.** Design a workflow once, send the hard steps to your cloud subscription and the routine ones to a model on your own machine, then run it again and again with consistent results. JEV cuts token use along the way, so your subscription stretches even further.

> [!NOTE]
> Andorra Code is in early development. Features, commands, and APIs may change without notice.

## Get started

Andorra Code comes as a terminal app (TUI) and a desktop app (GUI).

### Desktop app

Download the desktop app from [andorracode.com](https://andorracode.com).

### Terminal app

1. Install Andorra Code with npm. This needs [Node.js](https://nodejs.org) 22.19 or newer and works on Windows, macOS and Linux:

   ```sh
   npm install -g @andorra-labs/code
   ```

   This gives you the `andorra` command and its alias `andorracode`.

2. Navigate to your project directory and run Andorra Code:

   ```sh
   cd /path/to/your/project
   andorra
   ```

3. On first launch, type `/providers` to add a model provider, then describe the work you want done.

To update the terminal app to the latest release, run `andorra update`.

## Website

Documentation, accounts and membership are at [andorracode.com](https://andorracode.com).

## Graph examples

Use `/graph-manager` to build, change or remove a graph. Describe the graph and the agent builds it. For example:

```text
/graph-manager Build a feature-development graph:

1. Orchestrator (Claude Opus 5.5): read the task, explore the repo, write a plan and
   split it into independent work items.
2. Implementer subagents (local Qwen3.8 27B, up to 4 in parallel): each takes one work
   item, writes the code and runs the tests for the files it touched.
3. Test fixer (local Qwen3.8 27B): once every work item is done, run the full test
   suite and fix failures. Retry up to 3 times, then escalate to the orchestrator.
4. Code reviewer (Claude Sonnet 5.5): review the combined diff against the plan. Send
   any findings back to the orchestrator, which reassigns them to implementers. Loop
   until the review passes.
5. Summarizer (Claude Haiku 5.5): update the changelog and the documentation to match
   the change, then write up what changed and what was tested.
```

## Plugins and extensions

Coming soon. This section will cover how to install, use, and build plugins and extensions for Andorra Code.

## Reporting bugs

We welcome your feedback. To report a bug, run `/bug-report` in Andorra Code. Issues on this GitHub repository are not monitored.

## About this repository

This repository is only the landing page and documentation for Andorra Code. The source code is not published here, and pull requests are not accepted.

## License

Andorra Code is closed source.
