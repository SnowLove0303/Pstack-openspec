#!/usr/bin/env node
/**
 * Ps-openspec Maintenance Harness Enforcement Guard (Axiom 93).
 *
 * Ensures every Ps-openspec maintenance proposal declaring or requiring a
 * Harness Enforcement Assessment provides concrete, non-prose-only values for:
 *   1. Reachability (`reachabilityPath`)
 *   2. Anti-Bypass (`antiBypassLayer`)
 *   3. Cross-Harness Parity (`crossHarnessMapping`)
 *   4. Falsifiable Verification (`falsifiableTest`)
 *
 * Exit code 0: All checked proposals satisfy Axiom 93.
 * Exit code 1: HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED.
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateHarnessEnforcementAssessment } from './check-problem-brainstorm.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, '..');

/**
 * Extracts the 4-dimension Harness Enforcement Assessment fields from a proposal markdown file.
 */
export function parseHarnessAssessmentFromProposal(markdown) {
  const sectionMatch = markdown.match(/##\s+Harness Enforcement Assessment[\s\S]*?(?=\n##\s+|$)/i);
  if (!sectionMatch) return null;
  const block = sectionMatch[0];

  const extract = (labelRegex) => {
    const lineMatch = block.match(new RegExp(`[-*]\\s*\\**${labelRegex}[^:]*:\\**\\s*(.+)`, 'i'));
    return lineMatch ? lineMatch[1].trim() : '';
  };

  return {
    reachabilityPath: extract('Reachability'),
    antiBypassLayer: extract('Anti-Bypass'),
    crossHarnessMapping: extract('Cross-Harness'),
    falsifiableTest: extract('Falsifiable'),
  };
}

export function runMaintenanceEnforcementGuard(argv = process.argv.slice(2)) {
  console.log('=== Ps-openspec Maintenance Harness Enforcement Guard (Axiom 93) ===');

  const proposalIdx = argv.indexOf('--proposal');
  const targetFiles = [];

  if (proposalIdx !== -1 && argv[proposalIdx + 1]) {
    targetFiles.push(resolve(argv[proposalIdx + 1]));
  } else {
    const changesDir = join(repoRoot, 'openspec', 'changes');
    if (existsSync(changesDir)) {
      for (const entry of readdirSync(changesDir, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name === 'archive') continue;
        const p = join(changesDir, entry.name, 'proposal.md');
        if (existsSync(p)) {
          const content = readFileSync(p, 'utf8');
          if (/##\s+Harness Enforcement Assessment/i.test(content)) {
            targetFiles.push(p);
          }
        }
      }
    }
  }

  if (proposalIdx !== -1 && targetFiles.length > 0 && !existsSync(targetFiles[0])) {
    console.error(`[FAIL] HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED: Proposal not found: ${targetFiles[0]}`);
    process.exit(1);
  }

  let checked = 0;
  const failures = [];

  for (const file of targetFiles) {
    const content = readFileSync(file, 'utf8');
    const parsed = parseHarnessAssessmentFromProposal(content);
    checked += 1;
    const res = validateHarnessEnforcementAssessment(parsed);
    if (!res.valid) {
      for (const v of res.violations) {
        failures.push(`${file}: [${v.code}] ${v.message}`);
      }
    }
  }

  if (failures.length > 0) {
    for (const f of failures) {
      console.error(`[FAIL] ${f}`);
    }
    process.exit(1);
  }

  console.log(`[PASS] Verified ${checked} Harness Enforcement Assessment proposal(s) with Exit Code 0.`);
  process.exit(0);
}

if (process.argv[1] && process.argv[1].endsWith('check-maintenance-enforcement.mjs')) {
  runMaintenanceEnforcementGuard();
}
