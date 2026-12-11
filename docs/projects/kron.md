---
title: "Kron: DevOps Agent"
description: A case study on building a Slack-first DevOps assistant with Google ADK, Portkey, retrieval-augmented generation, and evidence-based Jenkins triage.
---

# Kron: DevOps Agent

**A Slack-first internal assistant for operational questions and CI failure investigation.**

I designed and shipped Kron at HackerRank to help engineers find operational knowledge and make sense of failed builds. An engineer can ask a question where the conversation is already happening, instead of piecing together a Jenkins run, a previous Slack discussion, and a repository by hand. Kron can use indexed knowledge for recurring questions and retrieve current build evidence when a specific failure needs investigation.

::: info About this case study
This write-up describes the application design and implementation. Diagrams are simplified, examples are illustrative, and private deployment details and operational data are omitted.
:::

## What I built

Kron combines a Python service, a Google Agent Development Kit (ADK) runtime, a Portkey-backed model adapter, and Python tools that retrieve operational evidence. I designed the request and tool boundaries so that the LLM can work with useful context without owning the rules for executing a request.

| Workflow | What the application does |
| --- | --- |
| Investigate a failed Jenkins build | Looks up the requested run, finds the failing stage when available, extracts useful log evidence, and explains the likely cause and next check. |
| Search operational knowledge | Retrieves relevant material from selected Slack history and GitHub repositories that have been indexed ahead of time. |
| Look up something current | Uses a scoped live tool, such as the Jenkins API for run details or GitHub search for repository-specific context. |
| Respond in the engineer’s workflow | Supports Slack and a web interface, with a CLI entry point for development and testing. |

## Architecture and request lifecycle

The interface, request control, model access, and tool execution are separate layers. A Slack-specific detail, such as which thread to reply in, does not need to leak into the Jenkins workflow.

```mermaid
flowchart TD
    accTitle: Kron request lifecycle
    accDescr: A message passes through an adapter and orchestrator to ADK. Model calls go through Portkey, and governed Python tools return evidence for the response.
    U["Engineer in Slack or web"] --> A["Request adapter"]
    A --> O["Python orchestrator"]
    O --> C["Google ADK coordinator"]
    C <-->|"Model turns"| M["Portkey and model provider"]
    C -->|"Tool request"| T["Governed Python tools"]
    T -->|"Bounded evidence"| C
    C --> R["Progress and final response"]
```

1. **Normalize the request.** Slack, web, and CLI adapters hand the orchestrator a consistent request. In Slack, the adapter tracks the conversation and publishes progress and the final result in the relevant thread.
2. **Admit and bound the work.** The orchestrator sets a deadline, manages concurrency and cancellation, and creates a budget for tool calls and returned data.
3. **Choose the workflow.** In automatic mode, an ADK coordinator delegates to specialists. A user-selected specialist can be used directly where supported. The available tools are attached by the application.
4. **Run the model and tool loop.** ADK handles model turns and tool events. The model adapter uses Portkey for inference requests. Python tools acquire evidence, such as an excerpt from a build log, and pass bounded results back into the run.
5. **Return what the evidence supports.** The model explains the result, distinguishes observations from hypotheses, and gives the next useful check. Missing data should be surfaced as a limitation rather than filled with a guess.

### What ADK and Portkey each own

ADK runs the conversation, coordinator, and specialist tool loop. Portkey is the model gateway used by the adapter. Keeping model access separate lets me reason about inference failures without changing the Slack interface or how Jenkins collects evidence.

A single incoming message can produce several model calls. Retries at the model gateway and at the application layer can therefore multiply work. The application has deadline-aware handling for provider throttling and can temporarily back off after a rate-limit error. The important distinction is between retrying a model call and retrying an agent run that may already have called a tool. For the latter, I would check whether any side effect occurred before replaying it.

## Two retrieval paths for two kinds of questions

```mermaid
flowchart TD
    accTitle: Persistent knowledge versus live build evidence
    accDescr: Slack and GitHub content is indexed ahead of time for knowledge questions. A separate live Jenkins workflow ranks temporary excerpts for the requested build.
    subgraph KB["Historical knowledge"]
        S["Selected Slack and GitHub content"] --> I["Background sync and indexing"]
        I --> P["Chroma and local snapshots"]
        P --> K["Semantic results and keyword hits"]
    end
    subgraph CI["Specific build failure"]
        J["Read-only Jenkins API"] --> L["Build metadata and bounded logs"]
        L --> H["Temporary ranking of log chunks"]
    end
    K --> E["Evidence available to the agent"]
    H --> E
    E --> F["Evidence-based answer"]
```

### Persistent knowledge: “Have we seen this before?”

When enabled, background jobs sync selected Slack channels and GitHub repositories and build searchable collections. The retrieval implementation uses local ONNX embeddings with Chroma for semantic results. It also returns separate keyword hits from local snapshots. Those are valuable for exact error codes, configuration keys, and names that are easy to miss with semantic similarity alone.

Querying an index is faster than re-ingesting documents during a chat. It also means an index can be stale. The GitHub sync path favors preserving existing knowledge over replacing it with a partial snapshot after a failed fetch. Index metadata helps distinguish “nothing matches this question” from “the most recent material hasn’t been indexed yet.” A separate live GitHub lookup can answer questions that depend on current repository content.

### Live build evidence: “What failed in this specific run?”

For CI triage, Kron resolves a Jenkins build and collects its status, stage or flow-node information when available, and bounded console-log segments. The workflow normalizes and chunks those logs, then ranks candidate excerpts using failure signals and lexical relevance, including BM25 where available. This index is temporary and scoped to the investigated build. It is separate from the persistent embedding index.

The model receives selected evidence rather than the full console output. That saves context and reduces irrelevant input. The trade-off is that an important line can fall outside an available log window or the retrieved chunks. A useful result should say what it inspected and what it could not verify.

### Example: from a failed build to a useful next step

> **Illustrative request:** “Why did build 42 fail?”

| Step | Illustrative result |
| --- | --- |
| Resolve the run | Build 42 failed in the test stage. |
| Locate decisive evidence | The log shows a test expected a successful response but received an error from a test dependency. |
| Separate fact and hypothesis | The failed assertion is observed. The underlying reason the dependency returned an error is not yet established. |
| Offer the next check | Compare the dependency’s status and configuration with the previous successful run. |

The useful outcome is not merely a shorter log. It is a narrower investigation with enough evidence for an engineer to verify the conclusion.

## Controls and operational trade-offs

| Decision | Why it matters |
| --- | --- |
| **Default-deny tool registration and request allowlists** | ADK can request a tool, but application code decides whether it is available and within budget. Permission to call a tool is separate from permission to access a particular resource. |
| **Read-only Jenkins investigation** | Triage collects evidence; it does not rerun jobs or change CI configuration. Workflows that can write need separate controls. |
| **Budgets and timeouts** | Limit tool calls, data volume, and time spent on a request. A timeout ends the caller’s wait, but doesn’t necessarily cancel work already running downstream. |
| **Progress and streaming** | Give a person feedback during longer investigations. Terminal failures and incomplete evidence still need a clear final message. |
| **Structured logs and Prometheus metrics** | Distinguish queue time, request failures, tool errors, and retrieval latency. Correlation IDs help follow one request through the runtime. |
| **Separate ingestion from request handling** | Indexing can be expensive and has different failure modes from chat traffic. Before scaling replicas, decide which process owns indexing and how replicas see a consistent version. |

Operational telemetry and answer quality answer different questions. A successful HTTP response can still blame the wrong stage. To improve the system, I would evaluate historical CI cases with known outcomes: check whether Kron found the right build, surfaced decisive evidence, and drew a conclusion the evidence supports. I would also include stale knowledge, insufficient evidence, and permission-boundary cases. Those are evaluation priorities, not claims about a deployed quality gate.

## What I learned

- **Start with the user’s decision.** For a broken CI run, the job is to help someone decide what to inspect next. A general-purpose chat interface is useful only if it leads to that decision.
- **Keep fresh facts separate from historical guidance.** Yesterday’s runbook can help explain today’s failure, but it cannot replace the current build evidence.
- **Use predictable code for predictable work.** Status lookup, stage selection, log limits, retry budgets, and authorization belong in the system. Use the model where it helps most: interpreting evidence and explaining uncertainty.
- **Make boundaries explicit before broadening capabilities.** A tool that reads information and a tool that changes something have different failure modes. Their access, review, and retry policies should reflect that.

[Back to AI Agents and Platform](/#ai-agents-and-platform) · [My platform engineering experience](/#experience)
