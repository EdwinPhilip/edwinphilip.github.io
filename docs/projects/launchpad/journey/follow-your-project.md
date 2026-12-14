---
title: "Follow your project"
description: How to follow onboarding progress, resume work, and resolve common blockers.
---

# Follow your project

## Read the current stage

An onboarding can span several work sessions and involve people who never participated in the original conversation. I worked on surfacing progress in the catalog so a teammate can tell whether to return to discovery, review a plan, inspect a pull request, or follow up on deployment.

| What the catalog shows | What the team can act on |
| --- | --- |
| Discovery or planning is underway | Return to the project to clarify a decision or check the draft. |
| The plan is in review | Read the published proposal and record a decision if you’re a reviewer. |
| Implementation is underway | Check progress against the approved scope. |
| A pull request is open | Review the proposed changes and their checks in the repository. |
| The pull request is merged | Follow deployment and look for confirmation from the delivery system. |

The catalog keeps completed milestones visible across work sessions. For example, the project still shows a published plan awaiting review even if the working session has ended. After merge, Launchpad can show deployment status when it observes a signal from the delivery system. Until that confirmation is available, the merge tells the team the repository changed.

## Resuming work and resolving blockers

The project view is the starting point when someone returns to an onboarding. It shows the current stage and gives the team a way back to the working conversation, published plan, or pull request. If the temporary workspace has expired, the team can resume from the existing project and continue with the saved context.

| What the team encounters | Where to start |
| --- | --- |
| The repository can’t be opened | Check that the project points to the intended repository and that Launchpad has read access. |
| The agent inferred the wrong requirement | Correct the assumption in the working conversation or request a draft revision. |
| Implementation is waiting for approval | Open the published plan and check which required review is still pending. |
| The workspace is unavailable | Return to the project and try resuming the existing onboarding. If it stays unavailable, share the project reference with the platform support team. |
| The pull request merged and deployment is still pending | Follow the team’s delivery process and check for a rollout signal before treating the application as deployed. |
