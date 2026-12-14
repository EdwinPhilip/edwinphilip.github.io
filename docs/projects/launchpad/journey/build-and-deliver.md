---
title: "Build and deliver"
description: How Launchpad prepares approved changes and reports progress through rollout.
---

# Build and deliver

## Inspect the pull request

Once the required approvals are in place, Launchpad prepares changes in the application repository, runs the relevant checks, and opens a pull request. The team can compare the diff and check results with the approved plan, ask for revisions, and merge through its usual process. A missed requirement can surface during implementation too. If it changes the approved scope, the team can revisit the plan before moving forward.

The build summary helps a reviewer find what changed, which checks ran, and where to see the pull request. The repository’s regular checks and review process still apply. After merge, the project can show that a change is ready for deployment before there is a signal confirming rollout.

## Example onboarding journey

Imagine a team bringing a background reporting job onto a standard delivery workflow. The repository includes a schedule and a reference to a shared data source. A reviewer still needs to know whether the team wants to start in a test environment and what the job needs to access there.

1. **Check the assumptions.** Launchpad identifies the schedule and data dependency. The owner confirms that the first rollout should cover the test environment only and that the job needs no inbound endpoint.
2. **Review the proposal.** The draft describes the schedule, intended environment, dependency, and proposed changes. The team can check those choices before asking reviewers to approve the plan.
3. **Inspect the pull request.** The reviewers compare the actual change with the approved scope and check that it introduces the intended schedule and access. If the change includes an additional environment, they have a clear discrepancy to resolve.
4. **Follow delivery.** After merge, the team checks whether the rollout actually completed. The catalog can surface the deployment signal when it becomes available.
