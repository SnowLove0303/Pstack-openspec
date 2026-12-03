import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateAgentHandoffStateMachine } from '../scripts/check-problem-brainstorm.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('Axiom 98: blocks ambiguous third-person prose handoffs and missing retry locks', () => {
  const proseHandoff = validateAgentHandoffStateMachine({
    state: 'AWAITING_CALLER_COGNITIVE_ACTION',
    targetActor: 'agent',
    forbiddenActions: [],
    requiredCognitiveArtifact: '',
  });
  assert.equal(proseHandoff.valid, false);
  assert.ok(proseHandoff.violations.some((v) => v.code === 'AMBIGUOUS_THIRD_PERSON_AGENT_HANDOFF_BLOCKED'));
  assert.ok(proseHandoff.violations.some((v) => v.code === 'MISSING_MECHANICAL_RETRY_LOCK_BLOCKED'));
  assert.ok(proseHandoff.violations.some((v) => v.code === 'MISSING_HANDOFF_RESUME_ARTIFACT_BLOCKED'));
});

test('Axiom 98: blocks blind mechanical retry while AWAITING_CALLER_COGNITIVE_ACTION (spin-loop circuit breaker)', () => {
  const spinAttempt = validateAgentHandoffStateMachine(
    {
      state: 'AWAITING_CALLER_COGNITIVE_ACTION',
      targetActor: 'CALLING_AGENT_YOU',
      forbiddenActions: ['RETRY_MECHANICAL_STEP'],
      requiredCognitiveArtifact: '.harness/cognitive-decision.json',
    },
    {
      action: 'RETRY_MECHANICAL_STEP',
      hasValidCognitiveArtifact: false,
    }
  );
  assert.equal(spinAttempt.valid, false);
  assert.ok(spinAttempt.violations.some((v) => v.code === 'AGENT_IDENTITY_DRIFT_SPIN_BLOCKED'));
});

test('Axiom 98: accepts valid first-person handoff and user-proxy resumption with cognitive artifact', () => {
  const codeAuditResume = validateAgentHandoffStateMachine(
    {
      state: 'AWAITING_CALLER_COGNITIVE_ACTION',
      targetActor: 'CALLING_AGENT_YOU',
      forbiddenActions: ['RETRY_MECHANICAL_STEP'],
      requiredCognitiveArtifact: '.harness/ortho-audit-decision.json',
    },
    {
      action: 'RESUME_WITH_COGNITIVE_ARTIFACT',
      hasValidCognitiveArtifact: true,
      actorProvenance: 'agent_proxy',
    }
  );
  assert.equal(codeAuditResume.valid, true);
  assert.equal(codeAuditResume.violations.length, 0);

  const dataPipelineResume = validateAgentHandoffStateMachine(
    {
      state: 'AWAITING_CALLER_COGNITIVE_ACTION',
      targetActor: 'AGENT_USER_PROXY',
      forbiddenActions: ['RETRY_MECHANICAL_STEP'],
      requiredCognitiveArtifact: '.harness/user-proxy-fields.json',
    },
    {
      action: 'RESUME_WITH_COGNITIVE_ARTIFACT',
      hasValidCognitiveArtifact: true,
      actorProvenance: 'agent_proxy',
    }
  );
  assert.equal(dataPipelineResume.valid, true);
  assert.equal(dataPipelineResume.violations.length, 0);
});

test('Axiom 98: enforces supreme constitutional parity across GEMINI.md, operating-invariants-full.md, and both SKILL.md mirrors', () => {
  const files = [
    'GEMINI.md',
    'skills/pstack-openspec/references/operating-invariants-full.md',
    'skills/pstack-openspec/SKILL.md',
    'skills/ai-harness-openspec/SKILL.md',
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    assert.ok(content.includes('AWAITING_CALLER_COGNITIVE_ACTION'), `${rel} missing AWAITING_CALLER_COGNITIVE_ACTION`);
    assert.ok(content.includes('CALLING_AGENT_YOU'), `${rel} missing CALLING_AGENT_YOU`);
    assert.ok(content.includes('RETRY_MECHANICAL_STEP'), `${rel} missing RETRY_MECHANICAL_STEP`);
    assert.ok(content.includes('AGENT_IDENTITY_DRIFT_SPIN_BLOCKED'), `${rel} missing AGENT_IDENTITY_DRIFT_SPIN_BLOCKED`);
  }
});
