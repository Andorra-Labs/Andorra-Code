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

You don't have to build a graph by hand. Describe the graph you want and the agent builds it for you:

1. In Andorra Code, type `/graph-manager`.
2. Describe your graph in plain language: the steps, what each step should do, and which model should run it. For example:

   ```text
   /graph-manager Build a graph that plans a change with my cloud model, writes the code
   with my local model, then has the cloud model review the result and send it back for
   fixes until the review passes.
   ```

3. Answer any questions the agent asks, then run the graph it builds.

Use `/graph-manager` again to change or remove a graph: describe what should be different and the agent edits it.

Example graphs are coming soon.

## Plugins and extensions

Coming soon. This section will cover how to install, use, and build plugins and extensions for Andorra Code.

## Reporting bugs

We welcome your feedback. To report a bug, run `/bug-report` in Andorra Code. Issues on this GitHub repository are not monitored.

## About this repository

This repository is only the landing page and documentation for Andorra Code. The source code is not published here, and pull requests are not accepted.

## License

Andorra Code is closed source.
