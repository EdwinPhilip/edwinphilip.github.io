---
title: "Delivery profiles"
description: The delivery paths Launchpad supports for services, functions, and static sites.
---

# Delivery profiles

Launchpad uses the repository and the team’s intended outcome to choose a supported approach. The plan explains what that approach prepares, which shared capabilities it relies on, and what the application itself needs. If the requested setup falls outside the supported paths, the team can address that gap during planning.

## Containerized service

```mermaid
flowchart TD
    accTitle: Containerized service delivery
    accDescr: A container build produces an image that is used in the selected environments.
    A["Application repository"] --> B["Build image"]
    B --> C["Deploy service"]
    C --> D["Selected environments"]
```

A web service, API, or long-running worker can use a container build and deployment configuration for the selected environments. The plan identifies how callers will reach the service and which dependencies it needs.

## Serverless application

```mermaid
flowchart TD
    accTitle: Serverless application delivery
    accDescr: A scheduled or event trigger invokes the deployed function.
    A["Application repository"] --> B["Package and deploy function"]
    B --> C["Running function"]
    D["Schedule or event"] --> C
```

A scheduled or event-driven function can use a plan that covers packaging, its trigger, and the access it needs. For example, a reporting job that reads an existing data source can reuse it as a dependency.

## Private static site

```mermaid
flowchart TD
    accTitle: Private static site delivery
    accDescr: A build produces static files that are published for the intended audience.
    A["Site repository"] --> B["Build static files"]
    B --> C["Publish site"]
    C --> D["Authorized readers"]
```

Documentation or a frontend that builds into static files can use a publication path with access appropriate to its intended audience. The plan identifies what the build produces and how authorized readers reach it.
