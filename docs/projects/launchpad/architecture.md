---
title: "Launchpad architecture"
description: How the project portal, agent workspace, and existing delivery systems fit together.
---

# Launchpad architecture

```mermaid
flowchart TD
    accTitle: Launchpad public architecture overview
    accDescr: The project portal presents project progress and approvals. An agent workspace reads the application repository and prepares approved changes for code review. Existing delivery systems report status to the portal.
    T["Application team"] --> P["Project portal"]
    P --> S["Project records"]
    P --> W["Agent workspace"]
    W --> R["Application repository"]
    R --> D["CI and deployment"]
    D -.->|"Delivery status"| P
```

## Project records and the working session

The portal coordinates the onboarding around a project attached to an application repository and an owning team. It records milestones such as plan publication and approvals so the owner, reviewers, and collaborators can return to the same project and see where it stands. That shared view makes it possible for a reviewer to pick up a published plan without reconstructing the agent conversation.

The agent does its work in an isolated workspace. That is where it inspects the repository, drafts the plan, and prepares approved changes. The workspace session can be replaced when it expires, while the saved conversation and project milestones let the team resume the onboarding. For example, a team that pauses after publishing a plan can come back to that plan and its review status even if the original working session has ended.

## Delivery ownership

The approved plan sets the scope for the agent’s work. The resulting pull request gives the application team the diff, check results, and a place to resolve feedback. The team uses its existing merge and deployment processes, and Launchpad follows the status those systems report. This keeps the project view useful through rollout while preserving the team’s familiar review and delivery steps.

## Access and approvals

Project access determines who can open the workspace or manage the application’s settings. Approval determines when the agent can start implementing a published plan. The delivery systems handle deployment under their own controls. Each decision belongs to the part of the workflow responsible for it.

## Design trade-offs

- **Inference gives teams a starting point.** Repository evidence can answer many questions, but an old deployment file may reflect historical behavior. A reviewable plan gives the application team a chance to correct that interpretation before it becomes a change.
- **Versioned review makes scope changes visible.** Requiring another review after a material change adds a handoff. It gives everyone a record of which proposal was approved, even if the work spans several sessions.
- **Delivery status needs direct evidence.** A merged change and a completed rollout answer different questions. The catalog can give the team both milestones when the underlying systems provide them.
