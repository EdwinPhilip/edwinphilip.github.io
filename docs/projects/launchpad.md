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

## Onboarding journey

1. [Start an onboarding](/projects/launchpad/journey/start-an-onboarding) with a repository, owning team, and desired outcome.
2. [Follow your project](/projects/launchpad/journey/follow-your-project) to see progress and resume an existing session.
3. [Discover and clarify](/projects/launchpad/journey/discover-and-clarify) delivery requirements from repository evidence and team input.
4. [Review and approve the plan](/projects/launchpad/journey/review-and-approve) before implementation begins.
5. [Build and deliver](/projects/launchpad/journey/build-and-deliver) through the application repository’s normal review and delivery process.

## Explore Launchpad

- [Architecture](/projects/launchpad/architecture) shows how the portal, workspace, project records, and delivery systems fit together.
- [Project features](/projects/launchpad/features) explains the catalog, workspace, configuration, and plan review.
- [Delivery profiles](/projects/launchpad/delivery-profiles) compares containerized services, serverless applications, and private static sites.

[Back to AI Agents and Platform](/#ai-agents-and-platform) · [My platform engineering experience](/#experience)
