---
title: "Discover and clarify"
description: How repository evidence and team input shape the onboarding plan.
---

# Discover and clarify

## Start with repository evidence

The team chooses an application repository and describes the desired outcome. Launchpad examines the application and its existing delivery setup, proposes decisions based on what it finds, and lets the team correct assumptions as the plan takes shape. An existing deployment target can suggest where a service belongs, while the team may want to onboard a single environment first.

| Question | What the answer changes |
| --- | --- |
| Which environments should this onboarding cover? | The scope of the proposed delivery changes. |
| Who needs to reach the application? | The access requirements the plan needs to account for. |
| Does the application need private runtime settings? | Which configuration references belong in the plan. |
| Which dependencies are already provided by the platform? | What the application can reuse and what still needs to be arranged. |
| Which external services does the application call directly? | What access the running application needs to do its job. |

Those decisions help Launchpad choose a supported delivery approach. A long-running service and a scheduled job can have different needs even when both produce a similar build artifact. The plan should make clear why the proposed approach fits the application’s behavior and which assumptions the team can verify.

See [Delivery profiles](/projects/launchpad/delivery-profiles) for the paths Launchpad can propose.
