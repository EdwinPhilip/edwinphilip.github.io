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

The project view gives the team a place to find an onboarding and see what needs attention. The working conversation is where the team can inspect the agent’s findings and steer its work. The published plan records the proposal reviewers evaluate. The pull request shows the changes that would actually land in the application repository.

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

Reviewers approve a specific version before implementation begins. If the scope changes after publication, the revised plan needs its own approvals. That gives reviewers a concrete reference for both decisions: whether the proposed work makes sense and whether the resulting pull request stays within the agreed scope.

### Implementation ends in a reviewable change

Once the required approvals are in place, Launchpad prepares changes in the application repository, runs the relevant checks, and opens a pull request. The team can compare the diff and check results with the approved plan, ask for revisions, and merge through its usual process. A missed requirement can surface during implementation too. If it changes the approved scope, the team can revisit the plan before moving forward.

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
