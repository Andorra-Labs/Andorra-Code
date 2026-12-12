# Example Graphs

Approved multi-agent example graphs live in this directory as `schemaVersion: 4` JSON exports (or are linked via raw/blob GitHub URLs in [`../catalog.json`](../catalog.json)). Users can import any graph with 1 click from Andorra Code's **Discover** popup or directly from the Graph Editor's **Discover Graphs** menu action.

## Authoring portable example graphs

1. Export a validated `schemaVersion: 4` graph from Andorra Code's Graph Editor (`Export JSON`).
2. Prefer `"modelRouting": "auto"` (or omit machine-specific provider IDs) so imported graphs run immediately regardless of which providers a user has configured.
3. Keep files under 512 KiB and place them at `graphs/<slug>.json`.

## Adding an example graph to `catalog.json`

Add an entry to the `graphs` array in [`../catalog.json`](../catalog.json):

```json
{
  "id": "feature-development",
  "name": "Feature Development",
  "description": "Orchestrator, parallel implementers, test fixer, reviewer loop, and summarizer.",
  "publisher": "Andorra",
  "official": true,
  "path": "graphs/feature-development.json",
  "nodeCount": 5,
  "tags": ["multi-agent", "review"]
}
```

External GitHub graph file link example:

```json
{
  "id": "community-triage",
  "name": "Bug Triage Graph",
  "description": "Reproduce, isolate root cause, and propose a minimal fix.",
  "publisher": "Community Author",
  "url": "https://github.com/owner/repo/blob/main/graphs/bug-triage.json",
  "nodeCount": 3,
  "tags": ["debugging"]
}
```

Validate before pushing:

```sh
node scripts/validate-catalog.mjs
```
