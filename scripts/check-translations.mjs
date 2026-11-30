/**
 * Translation consistency checker for MedBridge Global Health.
 *
 * 1. Extracts every translation key used in source code
 *    (useTranslations / getTranslations bindings and t(...) / t.raw(...) calls).
 * 2. Verifies each key exists in EVERY locale message file.
 * 3. Verifies structural consistency between the reference locale (en)
 *    and every other locale (missing / extra keys).
 *
 * Usage: node scripts/check-translations.mjs
 * Exit code 0 = consistent, 1 = problems found.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MESSAGES_DIR = path.join(ROOT, "messages");
const SOURCE_DIRS = ["app", "components", "lib", "i18n"];
const REFERENCE_LOCALE = "en";
const SOURCE_EXT = /\.(tsx?|jsx?|mjs|cjs)$/;

// Keys used outside the useTranslations mechanism (custom t() in layout metadata).
const EXTRA_REQUIRED_KEYS = [
  { namespace: "Metadata", key: "title" },
  { namespace: "Metadata", key: "description" },
  { namespace: "Metadata", key: "keywords" },
];

// ── load locales ────────────────────────────────────────────────────────────
const locales = fs
  .readdirSync(MESSAGES_DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""))
  .sort();

if (!locales.includes(REFERENCE_LOCALE)) {
  console.error(`FATAL: reference locale "${REFERENCE_LOCALE}.json" not found.`);
  process.exit(1);
}

const messages = {};
for (const locale of locales) {
  messages[locale] = JSON.parse(
    fs.readFileSync(path.join(MESSAGES_DIR, `${locale}.json`), "utf8"),
  );
}

// ── helpers ─────────────────────────────────────────────────────────────────
function getPath(obj, dotted) {
  let cur = obj;
  for (const part of dotted.split(".")) {
    if (cur == null || typeof cur !== "object" || !(part in cur)) return undefined;
    cur = cur[part];
  }
  return cur;
}

function flattenKeys(obj, prefix = "", out = new Set()) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flattenKeys(v, key, out);
    else out.add(key);
  }
  return out;
}

// ── collect source files ────────────────────────────────────────────────────
const sourceFiles = [];
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", ".git"].includes(entry.name)) continue;
      walk(full);
    } else if (SOURCE_EXT.test(entry.name)) {
      sourceFiles.push(full);
    }
  }
}
for (const dir of SOURCE_DIRS) walk(path.join(ROOT, dir));

// ── extract used keys ───────────────────────────────────────────────────────
// binding: const NAME = [await] useTranslations('Ns') | getTranslations('Ns')
const bindingRe =
  /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:await\s+)?(?:useTranslations|getTranslations)\(\s*(['"`])([^'"`]+)\2/g;
// call: NAME(...) | NAME.raw(...) | NAME.rich(...) with a literal string key
const callReFor = (name) =>
  new RegExp(
    `\\b${name}(?:\\.(?:raw|rich|markup))?\\(\\s*(['"\`])([^'"$\`]+)\\1`,
    "g",
  );

/** @returns {Map<string, Set<string>>} namespace -> keys used */
function collectUsedKeys() {
  const used = new Map(); // ns -> Set(keys)
  const add = (ns, key) => {
    if (!used.has(ns)) used.set(ns, new Set());
    used.get(ns).add(key);
  };

  for (const file of sourceFiles) {
    const src = fs.readFileSync(file, "utf8");
    const bindings = []; // {name, ns}
    let m;
    bindingRe.lastIndex = 0;
    while ((m = bindingRe.exec(src)) !== null) {
      bindings.push({ name: m[1], ns: m[3] });
    }
    if (bindings.length === 0) continue;

    // group by variable name (a file may rebind `t` in several components)
    const byName = new Map();
    for (const b of bindings) {
      if (!byName.has(b.name)) byName.set(b.name, new Set());
      byName.get(b.name).add(b.ns);
    }

    for (const [name, namespaces] of byName) {
      const re = callReFor(name);
      let c;
      while ((c = re.exec(src)) !== null) {
        const key = c[2];
        if (!key || key.includes("${")) continue; // dynamic key – cannot validate
        for (const ns of namespaces) add(ns, key);
      }
    }
  }

  for (const extra of EXTRA_REQUIRED_KEYS) add(extra.namespace, extra.key);
  return used;
}

const used = collectUsedKeys();

// ── validate ────────────────────────────────────────────────────────────────
const errors = [];
const warnings = [];

// 1. every used key must exist in every locale
for (const [ns, keys] of [...used.entries()].sort()) {
  for (const key of [...keys].sort()) {
    for (const locale of locales) {
      const nsObj = messages[locale][ns];
      if (nsObj == null) {
        errors.push(`[${locale}] missing namespace "${ns}" (used: ${ns}.${key})`);
        continue;
      }
      if (getPath(nsObj, key) === undefined) {
        errors.push(`[${locale}] missing key "${ns}.${key}"`);
      }
    }
  }
}

// 2. structural consistency vs reference locale (per namespace)
const refKeys = flattenKeys(messages[REFERENCE_LOCALE]);
for (const locale of locales) {
  if (locale === REFERENCE_LOCALE) continue;
  const locKeys = flattenKeys(messages[locale]);
  for (const k of refKeys) {
    if (!locKeys.has(k)) errors.push(`[${locale}] missing key "${k}" (exists in ${REFERENCE_LOCALE})`);
  }
  for (const k of locKeys) {
    if (!refKeys.has(k)) warnings.push(`[${locale}] extra key "${k}" (not in ${REFERENCE_LOCALE})`);
  }
}

// ── report ──────────────────────────────────────────────────────────────────
console.log(`Locales:        ${locales.join(", ")}`);
console.log(`Source files:   ${sourceFiles.length}`);
console.log(`Namespaces used:${used.size}`);
console.log(`Keys used:      ${[...used.values()].reduce((n, s) => n + s.size, 0)}`);

if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} warning(s) (extra keys):`);
  for (const w of warnings) console.log("  " + w);
}
if (errors.length) {
  console.error(`\n✖ ${errors.length} error(s):`);
  for (const e of errors) console.error("  " + e);
  process.exit(1);
}
console.log("\n✔ All translation keys are present and consistent across every locale.");
