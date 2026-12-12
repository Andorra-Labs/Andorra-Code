# Official Plugins

Approved Andorra Code plugins live in this directory or are linked from external GitHub repositories in [`../catalog.json`](../catalog.json). Every plugin is **100% opt-in** and installed only when a user clicks **Install** in the in-app **Discover** popup or installs it manually via `/plugins`.

## Plugin bundle format

An in-repo plugin is a directory under `plugins/<slug>/` containing an `andorra-plugin.json` manifest:

```json
{
  "name": "Example plugin",
  "description": "Writing guidance and a local helper",
  "skills": ["skills/writing"],
  "mcpServers": {
    "helper": {
      "transport": "stdio",
      "command": "node",
      "args": ["${PLUGIN_ROOT}/server.mjs"]
    }
  }
}
```

- Each skill directory referenced in `skills` must stay inside the plugin folder and contain a `SKILL.md` file (max 16 unique skills per plugin).
- A plugin may declare up to 8 MCP servers. Use `${PLUGIN_ROOT}` to reference files inside the installed plugin directory.

## Adding a plugin to `catalog.json`

Add an entry to the `plugins` array in [`../catalog.json`](../catalog.json) using **either** `path` (for an in-repo bundle) **or** `url` (for an approved external GitHub repository):

```json
{
  "id": "example-plugin",
  "name": "Example Plugin",
  "description": "Short summary shown in Discover.",
  "publisher": "Andorra",
  "official": true,
  "path": "plugins/example-plugin",
  "tags": ["workflow"]
}
```

External GitHub repository link example:

```json
{
  "id": "partner-plugin",
  "name": "Partner Plugin",
  "description": "Approved plugin maintained in an external repository.",
  "publisher": "Partner Org",
  "url": "https://github.com/partner-org/andorra-partner-plugin",
  "tags": ["integration"]
}
```

Set `"externalOnly": true` if a link should open the repository in a browser instead of running 1-click bundle install.

Validate before pushing:

```sh
node scripts/validate-catalog.mjs
```
