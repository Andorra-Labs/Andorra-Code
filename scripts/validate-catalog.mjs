#!/usr/bin/env node
import { lstat, readdir, readFile, realpath } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CATALOG_PATH = process.argv[2] ? resolve(process.argv[2]) : join(ROOT, 'catalog.json');
const BASE_DIR = dirname(CATALOG_PATH);

const ID_RE = /^[\w-]+$/;
const REPO_RE = /^[\w.-]+\/[\w.-]+$/;
const RESERVED_IDS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_GRAPH_BYTES = 512 * 1024;

function fail(errors, message) {
  errors.push(message);
}

function isSafeRelativePath(value) {
  if (typeof value !== 'string' || !value.trim() || value.startsWith('/') || value.includes('\\') || value.includes('\0')) {
    return false;
  }
  const parts = value.split('/');
  return parts.every(part => part && part !== '.' && part !== '..');
}

function isContained(base, target) {
  const rel = relative(base, target);
  return !isAbsolute(rel) && rel !== '..' && !rel.startsWith('../') && !rel.startsWith('..\\');
}

function isValidHttpsUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

function isValidGithubBundleUrl(value) {
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:' || parsed.hostname !== 'github.com' || parsed.username || parsed.password || parsed.search) {
      return false;
    }
    const match = parsed.pathname.match(/^\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:\/tree\/([^/]+)\/(.+))?\/?$/);
    if (!match) return false;
    const ref = decodeURIComponent(match[3] ?? parsed.hash.slice(1));
    if (ref.startsWith('-')) return false;
    return true;
  } catch {
    return false;
  }
}

function isValidGithubGraphUrl(value) {
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.search) return false;
    if (parsed.hostname === 'raw.githubusercontent.com') {
      return /^\/[\w.-]+\/[\w.-]+\/[^/]+\/.+\.json$/i.test(parsed.pathname);
    }
    if (parsed.hostname === 'github.com') {
      return /^\/[\w.-]+\/[\w.-]+\/blob\/[^/]+\/.+\.json$/i.test(parsed.pathname);
    }
    return false;
  } catch {
    return false;
  }
}

async function hasSkillMarkdown(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const item of entries) {
    if (item.name === '.git' || item.isSymbolicLink()) continue;
    if (item.isFile() && item.name === 'SKILL.md') return true;
    if (item.isDirectory() && await hasSkillMarkdown(join(dir, item.name))) return true;
  }
  return false;
}

async function validateEntry(kind, entry, seenIds, errors) {
  const label = `${kind}[${entry?.id ?? '?'}]`;
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    fail(errors, `${kind} entry must be an object`);
    return;
  }
  if (typeof entry.id !== 'string' || !ID_RE.test(entry.id) || entry.id.length > 100 || RESERVED_IDS.has(entry.id)) {
    fail(errors, `${label}: invalid id`);
  } else if (seenIds.has(entry.id)) {
    fail(errors, `${label}: duplicate id "${entry.id}"`);
  } else {
    seenIds.add(entry.id);
  }

  if (typeof entry.name !== 'string' || !entry.name.trim() || entry.name.length > 128) {
    fail(errors, `${label}: name must be a non-empty string (<= 128 chars)`);
  }
  if (typeof entry.description !== 'string' || !entry.description.trim() || entry.description.length > 300) {
    fail(errors, `${label}: description must be a non-empty string (<= 300 chars)`);
  }
  if (typeof entry.publisher !== 'string' || !entry.publisher.trim() || entry.publisher.length > 80) {
    fail(errors, `${label}: publisher must be a non-empty string (<= 80 chars)`);
  }
  if (entry.official !== undefined && typeof entry.official !== 'boolean') {
    fail(errors, `${label}: official must be a boolean`);
  }
  if (entry.tags !== undefined) {
    if (!Array.isArray(entry.tags) || entry.tags.length > 8 || entry.tags.some(t => typeof t !== 'string' || !t.trim() || t.length > 32)) {
      fail(errors, `${label}: tags must be an array of up to 8 non-empty strings (<= 32 chars)`);
    }
  }
  if (entry.homepage !== undefined && !isValidHttpsUrl(entry.homepage)) {
    fail(errors, `${label}: homepage must be a valid https:// URL`);
  }

  const hasPath = entry.path !== undefined;
  const hasUrl = entry.url !== undefined;
  if (hasPath === hasUrl) {
    fail(errors, `${label}: must specify exactly one of "path" or "url"`);
    return;
  }

  if (kind === 'skills' && entry.skillset !== undefined && typeof entry.skillset !== 'boolean') {
    fail(errors, `${label}: skillset must be a boolean`);
  }
  if ((kind === 'plugins' || kind === 'skills') && entry.externalOnly !== undefined && typeof entry.externalOnly !== 'boolean') {
    fail(errors, `${label}: externalOnly must be a boolean`);
  }
  if (kind === 'graphs' && entry.nodeCount !== undefined && (!Number.isSafeInteger(entry.nodeCount) || entry.nodeCount < 1)) {
    fail(errors, `${label}: nodeCount must be a positive integer`);
  }

  if (hasPath) {
    if (!isSafeRelativePath(entry.path)) {
      fail(errors, `${label}: unsafe relative path "${entry.path}"`);
      return;
    }
    const target = resolve(BASE_DIR, entry.path);
    if (!isContained(BASE_DIR, target)) {
      fail(errors, `${label}: path escapes repository root`);
      return;
    }
    let canonicalBase;
    try {
      canonicalBase = await realpath(BASE_DIR);
    } catch {
      fail(errors, `${label}: could not resolve repository root`);
      return;
    }
    let current = BASE_DIR;
    let stats;
    for (const part of entry.path.split('/')) {
      current = join(current, part);
      try {
        stats = await lstat(current);
      } catch {
        fail(errors, `${label}: local path does not exist: ${entry.path}`);
        return;
      }
      if (stats.isSymbolicLink()) {
        fail(errors, `${label}: symbolic links are not allowed`);
        return;
      }
    }
    try {
      const canonicalTarget = await realpath(target);
      if (!isContained(canonicalBase, canonicalTarget)) {
        fail(errors, `${label}: path escapes repository root`);
        return;
      }
    } catch {
      fail(errors, `${label}: could not resolve local path: ${entry.path}`);
      return;
    }
    if (kind === 'plugins') {
      if (!stats.isDirectory()) {
        fail(errors, `${label}: plugin path must be a directory`);
        return;
      }
      try {
        const manifestPath = join(target, 'andorra-plugin.json');
        const manifestStat = await lstat(manifestPath);
        if (manifestStat.isSymbolicLink() || !manifestStat.isFile()) {
          fail(errors, `${label}: andorra-plugin.json must be a regular file`);
          return;
        }
        const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
        if (!manifest || typeof manifest.name !== 'string' || !manifest.name.trim()) {
          fail(errors, `${label}: andorra-plugin.json must contain a non-empty name`);
        }
      } catch (error) {
        fail(errors, `${label}: missing or invalid andorra-plugin.json (${error.message})`);
      }
    } else if (kind === 'skills') {
      if (!stats.isDirectory()) {
        fail(errors, `${label}: skill path must be a directory`);
        return;
      }
      if (!await hasSkillMarkdown(target)) {
        fail(errors, `${label}: skill directory must contain at least one SKILL.md`);
      }
    } else if (kind === 'graphs') {
      if (!stats.isFile() || !entry.path.toLowerCase().endsWith('.json')) {
        fail(errors, `${label}: graph path must be a .json file`);
        return;
      }
      if (stats.size > MAX_GRAPH_BYTES) {
        fail(errors, `${label}: graph JSON exceeds 512 KiB`);
        return;
      }
      try {
        const graph = JSON.parse(await readFile(target, 'utf8'));
        if (!graph || typeof graph !== 'object' || graph.schemaVersion !== 4) {
          fail(errors, `${label}: graph JSON must have schemaVersion: 4`);
        }
      } catch (error) {
        fail(errors, `${label}: invalid graph JSON (${error.message})`);
      }
    }
  } else {
    if (kind === 'graphs') {
      if (!isValidGithubGraphUrl(entry.url)) {
        fail(errors, `${label}: graph url must be a raw.githubusercontent.com or github.com/blob JSON URL`);
      }
    } else if (entry.externalOnly === true) {
      if (!isValidHttpsUrl(entry.url)) {
        fail(errors, `${label}: externalOnly url must be a valid https:// URL`);
      }
    } else if (!isValidGithubBundleUrl(entry.url)) {
      fail(errors, `${label}: url must be a valid https://github.com/owner/repo URL (or set externalOnly: true)`);
    }
  }
}

async function main() {
  const errors = [];
  let raw;
  try {
    raw = JSON.parse(await readFile(CATALOG_PATH, 'utf8'));
  } catch (error) {
    console.error(`Failed to read ${CATALOG_PATH}: ${error.message}`);
    process.exit(1);
  }

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    fail(errors, 'Catalog root must be a JSON object');
  } else {
    if (raw.schemaVersion !== 1) fail(errors, 'schemaVersion must be 1');
    if (typeof raw.repository !== 'string' || !REPO_RE.test(raw.repository)) {
      fail(errors, 'repository must be "owner/repo"');
    }
    if (typeof raw.ref !== 'string' || !raw.ref.trim() || raw.ref.includes('/') || raw.ref.startsWith('-')) {
      fail(errors, 'ref must be a single-segment git ref');
    }
    for (const kind of ['plugins', 'skills', 'graphs']) {
      if (!Array.isArray(raw[kind])) {
        fail(errors, `${kind} must be an array`);
      } else {
        const seen = new Set();
        for (const entry of raw[kind]) {
          await validateEntry(kind, entry, seen, errors);
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Catalog validation failed with ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  const counts = `plugins=${raw.plugins.length}, skills=${raw.skills.length}, graphs=${raw.graphs.length}`;
  console.log(`Catalog valid (${CATALOG_PATH}): ${counts}`);
}

await main();
