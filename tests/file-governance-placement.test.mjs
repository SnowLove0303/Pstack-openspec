import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateProjectArtifactPlacement } from '../scripts/check-universal-portability.mjs';

describe('Axiom 94: Project Artifact File Governance (No Thread-Dir Leakage)', () => {
  it('blocks project-related reports or scripts placed in Antigravity brain thread directories', () => {
    const res = validateProjectArtifactPlacement([
      { path: '.gemini/antigravity/brain/40fda7f7-a4ec-4d3a-bec5-37d96944ac3b/audit-report.md' },
      { path: '.gemini/antigravity/brain/40fda7f7-a4ec-4d3a-bec5-37d96944ac3b/scratch/validate.mjs', projectScoped: true },
    ]);
    assert.equal(res.valid, false);
    assert.equal(res.violations.length, 2);
    assert.ok(res.violations.every((v) => v.code === 'THREAD_DIR_PROJECT_ARTIFACT_BLOCKED'));
  });

  it('blocks project-related files placed in other harness session directories', () => {
    const res = validateProjectArtifactPlacement([
      { path: '.codex/sessions/2026-12-01/migration-plan.md', projectScoped: true },
      { path: '.claude/projects/app/spec.md' },
    ]);
    assert.equal(res.valid, false);
    assert.equal(res.violations.length, 2);
  });

  it('allows project artifacts inside project directories and non-project ephemeral scratch', () => {
    const res = validateProjectArtifactPlacement([
      { path: 'docs/audit/report.md', projectScoped: true },
      { path: 'scripts/validate.mjs', projectScoped: true },
      { path: '.gemini/antigravity/brain/40fda7f7-a4ec-4d3a-bec5-37d96944ac3b/scratch/oneoff.mjs', projectScoped: false },
    ]);
    assert.equal(res.valid, true);
    assert.equal(res.violations.length, 0);
  });
});
