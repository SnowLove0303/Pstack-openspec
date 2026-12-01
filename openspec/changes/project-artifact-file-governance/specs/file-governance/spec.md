## ADDED Requirements

### Requirement: Project-Related Artifacts Must Reside Inside the Project Directory
All project-related outputs (source code, scripts, audit/analysis reports, OpenSpec assets, fixtures, and deliverables) SHALL be placed in appropriate directories within the target project workspace and SHALL NOT be placed inside conversation/thread directories (such as `.gemini/antigravity/brain/<conversation-id>/`).

#### Scenario: Project report placed in thread directory is blocked
- **WHEN** an artifact classified as project-related targets `.gemini/antigravity/brain/<conversation-id>/audit-report.md`
- **THEN** `validateProjectArtifactPlacement` SHALL fail with `THREAD_DIR_PROJECT_ARTIFACT_BLOCKED`.

#### Scenario: Project report placed in project docs directory is allowed
- **WHEN** an artifact classified as project-related targets `<projectRoot>/docs/audit-report.md`
- **THEN** `validateProjectArtifactPlacement` SHALL pass.

#### Scenario: Non-project ephemeral scratch in thread directory is allowed
- **WHEN** an artifact is explicitly non-project ephemeral conversation scratch (`projectScoped: false`)
- **THEN** `validateProjectArtifactPlacement` SHALL allow it.
