---
title: "Launchpad - Agentic IDP"
description: A case study on using AI to help engineering teams onboard applications, review delivery plans, and prepare changes for code review.
---

# Launchpad - Agentic IDP

**An AI-assisted internal developer platform for application onboarding and delivery planning.**

Onboarding an application starts with understanding how it works today and agreeing on how it should be delivered. Launchpad helps engineering teams gather that context, turn it into a plan they can review, and prepare changes after the plan is approved.

## My contributions

I contributed to Launchpad’s engineering and documentation at HackerRank. I worked on showing onboarding progress in the project catalog so teams could see where an application was in the process. I also helped build the documentation site and explain how teams move from discovery through approval and code review.

## How application onboarding works

| Stage | What happens |
| --- | --- |
| Start with the application | The team selects a repository and describes what it wants to accomplish. |
| Gather context | Launchpad examines the application’s existing setup and asks the team to clarify open decisions. |
| Review the plan | Launchpad drafts a proposal that the team can revise. Reviewers can assess the proposed changes and resolve open questions before approving the plan. |
| Prepare changes | After approval, Launchpad prepares the agreed changes and opens a pull request for the team to review. The team follows its usual merge and deployment process. |

## Example onboarding journey

Suppose a team wants to bring an existing service onto a standard delivery workflow. It starts by identifying the repository and telling Launchpad what it wants to preserve about the current setup. Launchpad can surface decisions that need input, such as which environment the team wants to target first. The team can clarify those decisions and review the resulting plan before approving implementation. The pull request then gives reviewers a concrete set of changes to compare with what they agreed to.

## Where people make decisions

The team reviews two different things during onboarding. The plan shows the proposed scope and gives reviewers a chance to correct assumptions. The pull request shows the actual changes, which the team can inspect alongside its usual checks before merging. Showing the current stage helps the team see when the next decision is theirs.

[Back to AI Agents and Platform](/#ai-agents-and-platform) · [My platform engineering experience](/#experience)
