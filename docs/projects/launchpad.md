---
title: "Launchpad - Agentic IDP"
description: A case study on evidence-based application onboarding, versioned plan approvals, and delivery tracking in an AI-assisted internal developer platform.
---

# Launchpad - Agentic IDP

**An AI-assisted internal developer platform for application onboarding and delivery planning.**

Application onboarding involves understanding how a service runs, deciding what it needs from the platform, and translating those decisions into repository changes. Some answers already live in code and deployment configuration. Others, such as which environment to onboard first, depend on what the team wants to accomplish. Launchpad brings that information together in a reviewable delivery plan and prepares a pull request once the plan is approved.

## My contributions

I contributed to Launchpad’s engineering and documentation at HackerRank. I worked on the project catalog so teams could see the current onboarding stage, follow the resulting pull request, and distinguish a merged change from a confirmed deployment. I also contributed the documentation site and wrote guides for following a project, steering discovery, reviewing a plan, and checking delivery progress.

## From repository to delivery

The team works through a draft and formal review before Launchpad prepares a pull request. The published plan records what reviewers agreed to, and the pull request shows what would land in the application repository.

```mermaid
flowchart TD
    accTitle: Launchpad application onboarding workflow
    accDescr: Repository discovery leads to a draft that the project owner can revise. After publication and approval, Launchpad prepares a pull request for the team to review.
    A["Choose a repository and goal"] --> B["Gather evidence and draft a plan"]
    B --> C["Project owner reviews the draft"]
    C -->|"Request revisions"| B
    C -->|"Ready to publish"| D["Reviewers assess the published plan"]
    D -->|"Approve the plan"| E["Launchpad prepares a pull request"]
    E --> F["Team reviews and follows delivery"]
```

### Discovery starts with repository evidence

The team chooses an application repository and describes the desired outcome. Launchpad examines the application and its existing delivery setup, proposes decisions based on what it finds, and lets the team correct assumptions as the plan takes shape. An existing deployment target can suggest where a service belongs, while the team may want to onboard a single environment first.

| Question | What the answer changes |
| --- | --- |
| Which environments should this onboarding cover? | The scope of the proposed delivery changes. |
| Who needs to reach the application? | The access requirements the plan needs to account for. |
| Does the application need private runtime settings? | Which configuration references belong in the plan. |
| Which dependencies are already provided by the platform? | What the application can reuse and what still needs to be arranged. |
| Which external services does the application call directly? | What access the running application needs to do its job. |

Those decisions help Launchpad choose a supported delivery approach. A long-running service and a scheduled job can have different needs even when both produce a similar build artifact. The plan should make clear why the proposed approach fits the application’s behavior and which assumptions the team can verify.

### The project owner and reviewers assess the plan

The draft gives the project owner a chance to correct the scope, clarify requirements, and ask for revisions. The proposal covers the intended outcome, delivery approach, access needs, cost assumptions, risks, and implementation steps. Once the owner confirms the draft is ready, Launchpad publishes a version for formal review.

The plan review gives the designated reviewers a shared version where they can leave feedback and record their decisions. Reviewers approve that specific version before implementation begins. If the scope changes after publication, the revised plan needs its own approvals. Reviewers can refer back to the approved proposal when checking whether the resulting pull request stays within the agreed scope.

### Implementation ends in a reviewable change

Once the required approvals are in place, Launchpad prepares changes in the application repository, runs the relevant checks, and opens a pull request. The team can compare the diff and check results with the approved plan, ask for revisions, and merge through its usual process. A missed requirement can surface during implementation too. If it changes the approved scope, the team can revisit the plan before moving forward.

The build summary helps a reviewer find what changed, which checks ran, and where to see the pull request. The repository’s regular checks and review process still apply. After merge, the project can show that a change is ready for deployment before there is a signal confirming rollout.

## Supported delivery profiles

Launchpad uses the repository and the team’s intended outcome to choose a supported approach. The plan explains what that approach prepares, which shared capabilities it relies on, and what the application itself needs. If the requested setup falls outside the supported paths, the team can address that gap during planning.

### Containerized service

A web service, API, or long-running worker can use a container build and deployment configuration for the selected environments. The plan identifies how callers will reach the service and which dependencies it needs.

### Serverless application

A scheduled or event-driven function can use a plan that covers packaging, its trigger, and the access it needs. For example, a reporting job that reads an existing data source can reuse it as a dependency.

### Private static site

Documentation or a frontend that builds into static files can use a publication path with access appropriate to its intended audience. The plan identifies what the build produces and how authorized readers reach it.

## Architecture at a glance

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

### Project records and the working session

The portal coordinates the onboarding around a project attached to an application repository and an owning team. It records milestones such as plan publication and approvals so the owner, reviewers, and collaborators can return to the same project and see where it stands. That shared view makes it possible for a reviewer to pick up a published plan without reconstructing the agent conversation.

The agent does its work in an isolated workspace. That is where it inspects the repository, drafts the plan, and prepares approved changes. The workspace session can be replaced when it expires, while the saved conversation and project milestones let the team resume the onboarding. For example, a team that pauses after publishing a plan can come back to that plan and its review status even if the original working session has ended.

### Setting up an onboarding

1. **Identify the team and repository.** Choose the application repository and confirm that Launchpad can read it. That repository supplies the evidence for discovery and is where approved changes will be proposed.
2. **Describe the intended outcome.** Explain what the application does, who uses it, and what this onboarding should deliver. Mention any constraints that change the scope, such as starting with one environment or preserving an existing schedule.
3. **Start discovery.** Launchpad creates the project and prepares the workspace. The team can follow the findings as the agent examines the repository, then correct assumptions or review the draft when it is ready.

### Handoff to the existing delivery process

The approved plan sets the scope for the agent’s work. The resulting pull request gives the application team the diff, check results, and a place to resolve feedback. The team uses its existing merge and deployment processes, and Launchpad follows the status those systems report. This keeps the project view useful through rollout while preserving the team’s familiar review and delivery steps.

### Access and project configuration

Project access determines who can open the workspace or manage the application’s settings. Approval determines when the agent can start implementing a published plan. The delivery systems handle deployment under their own controls. Each decision belongs to the part of the workflow responsible for it.

When an application needs private runtime settings, its plan can identify the required settings and how the application should receive them. Launchpad’s project configuration view lets authorized users manage settings for their application. The onboarding description, review conversation, and plan can refer to those settings by name without exposing their values.

## How the catalog shows progress

An onboarding can span several work sessions and involve people who never participated in the original conversation. I worked on surfacing progress in the catalog so a teammate can tell whether to return to discovery, review a plan, inspect a pull request, or follow up on deployment.

| What the catalog shows | What the team can act on |
| --- | --- |
| Discovery or planning is underway | Return to the project to clarify a decision or check the draft. |
| The plan is in review | Read the published proposal and record a decision if you’re a reviewer. |
| Implementation is underway | Check progress against the approved scope. |
| A pull request is open | Review the proposed changes and their checks in the repository. |
| The pull request is merged | Follow deployment and look for confirmation from the delivery system. |

The catalog keeps completed milestones visible across work sessions. For example, the project still shows a published plan awaiting review even if the working session has ended. After merge, Launchpad can show deployment status when it observes a signal from the delivery system. Until that confirmation is available, the merge tells the team the repository changed.

### Resuming work and resolving blockers

The project view is the starting point when someone returns to an onboarding. It shows the current stage and gives the team a way back to the working conversation, published plan, or pull request. If the temporary workspace has expired, the team can resume from the existing project and continue with the saved context.

| What the team encounters | Where to start |
| --- | --- |
| The repository can’t be opened | Check that the project points to the intended repository and that Launchpad has read access. |
| The agent inferred the wrong requirement | Correct the assumption in the working conversation or request a draft revision. |
| Implementation is waiting for approval | Open the published plan and check which required review is still pending. |
| The workspace is unavailable | Return to the project and try resuming the existing onboarding. If it stays unavailable, share the project reference with the platform support team. |
| The pull request merged and deployment is still pending | Follow the team’s delivery process and check for a rollout signal before treating the application as deployed. |

## Example onboarding journey

Imagine a team bringing a background reporting job onto a standard delivery workflow. The repository includes a schedule and a reference to a shared data source. A reviewer still needs to know whether the team wants to start in a test environment and what the job needs to access there.

1. **Check the assumptions.** Launchpad identifies the schedule and data dependency. The owner confirms that the first rollout should cover the test environment only and that the job needs no inbound endpoint.
2. **Review the proposal.** The draft describes the schedule, intended environment, dependency, and proposed changes. The team can check those choices before asking reviewers to approve the plan.
3. **Inspect the pull request.** The reviewers compare the actual change with the approved scope and check that it introduces the intended schedule and access. If the change includes an additional environment, they have a clear discrepancy to resolve.
4. **Follow delivery.** After merge, the team checks whether the rollout actually completed. The catalog can surface the deployment signal when it becomes available.

## Design trade-offs

- **Inference gives teams a starting point.** Repository evidence can answer many questions, but an old deployment file may reflect historical behavior. A reviewable plan gives the application team a chance to correct that interpretation before it becomes a change.
- **Versioned review makes scope changes visible.** Requiring another review after a material change adds a handoff. It gives everyone a record of which proposal was approved, even if the work spans several sessions.
- **Delivery status needs direct evidence.** A merged change and a completed rollout answer different questions. The catalog can give the team both milestones when the underlying systems provide them.

[Back to AI Agents and Platform](/#ai-agents-and-platform) · [My platform engineering experience](/#experience)
