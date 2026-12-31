// Keep bibliographic facts separate from each author's page-specific judgment.
export const sources = {
  openai: {
    author: "OpenAI",
    title: "Harness engineering: leveraging Codex in an agent-first world",
    url: "https://openai.com/index/harness-engineering/",
    note: "The team gives Codex an isolated application and telemetry for each change. It uses few blocking merge checks where corrections are cheap."
  },
  long: {
    author: "Anthropic",
    title: "Effective harnesses for long-running agents",
    url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
    note: "A Claude agent picks up work from Git history and a progress file, then tests the application through a browser. The native dialog example shows what the browser checks missed."
  },
  adobe: {
    author: "Adobe",
    title: "Five Control Layers",
    url: "https://opensource.adobe.com/ai-repo-harness-guide/03-Five-Control-Layers/",
    note: "Adobe groups controls by their role in guiding an agent, providing feedback, managing context, limiting permissions and maintaining the harness."
  },
  rethink: {
    author: "Anthropic",
    title: "Harness design for long-running application development",
    url: "https://www.anthropic.com/research/harness-design-long-running-apps",
    note: "The team removed explicit context resets after changing models. It is a useful example of testing whether a workaround still earns its place."
  },
  evals: {
    author: "Anthropic",
    title: "Demystifying evals for AI agents",
    url: "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    note: "The distinction between a transcript and an outcome matters when an agent reports success. The examples also show how repeated trials change the question being measured."
  },
  sampling: {
    author: "OpenTelemetry",
    title: "Sampling",
    url: "https://opentelemetry.io/docs/concepts/sampling/",
    note: "Sampling determines which traces survive. Check the selection policy before inferring how often a slow path runs."
  },
  propagation: {
    author: "OpenTelemetry",
    title: "Context propagation",
    url: "https://opentelemetry.io/docs/concepts/context-propagation/",
    note: "Explains how a request stays connected across services and where a lost trace context can split the evidence."
  },
  rules: {
    author: "GitHub",
    title: "About rulesets",
    url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
    note: "Read the section on ruleset layering to understand what GitHub actually enforces when several rules apply."
  },
  otterdog: {
    author: "Eclipse Foundation",
    title: "OtterDog",
    url: "https://github.com/eclipse-csi/otterdog",
    note: "An implementation of configuration as code for managing GitHub organizations and repositories."
  },
  gitops: {
    author: "OpenGitOps",
    title: "GitOps principles",
    url: "https://opengitops.dev/",
    note: "Automatic pull and continuous reconciliation are part of this definition of GitOps."
  },
  promotion: {
    author: "Continuous Delivery",
    title: "Patterns",
    url: "https://continuousdelivery.com/implementing/patterns/",
    note: "Building a package once keeps its identity stable as it moves between environments."
  },
  aws: {
    author: "Amazon Builders’ Library",
    title: "Automating safe, hands-off deployments",
    url: "https://aws.amazon.com/builders-library/automating-safe-hands-off-deployments/",
    note: "Describes staged exposure, observation periods and automatic rollback during a deployment."
  },
  attributes: {
    author: "OpenTelemetry",
    title: "Generative AI attributes",
    url: "https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/",
    note: "Defines usage fields and their counting conventions. A token count alone cannot identify the issue a developer was working on."
  },
  aspireMcp: {
    author: "Aspire",
    title: "Aspire agent MCP command",
    url: "https://aspire.dev/reference/cli/commands/aspire-agent-mcp/",
    note: "The dashboard-only mode exposes three tools for reading traces, structured logs and the logs associated with a trace. These are the current interfaces for exploring the workflow."
  },
  traceDesign: {
    author: "GiviKDev",
    title: "Trace Analyzer MCP Server",
    url: "https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/docs/methods/trace-analyzer/README.md",
    note: "My design for listing, analyzing and comparing traces includes the trade-offs between Aspire, Jaeger, Tempo and file exports. It describes proposed behavior."
  },
  registrationWalk: {
    author: "GiviKDev",
    title: "User registration, sample walk report",
    url: "https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/plugins/journey-verification/journeys/user-registration.md#sample-walk-report",
    note: "The example records five successful client steps and one failed database budget. It separates the observed count from the proposed fix."
  },
  traceQuality: {
    author: "GiviKDev",
    title: "Open problems in observability tooling",
    url: "https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/docs/practices/016-open-problems.md#trace-quality-analyzer",
    note: "I proposed evaluating trace coverage, naming, attributes and context propagation. The open question is how to detect what the instrumentation missed."
  },
  verificationRoadmap: {
    author: "GiviKDev",
    title: "Engineering Harness roadmap",
    url: "https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/docs/practices/017-roadmap.md",
    note: "The roadmap separates the published agent and skills from the planned read-only integration, missing-span experiment and CI checks."
  },
  usage: {
    author: "GiviKDev",
    title: "Agent Usage design decisions",
    url: "https://github.com/GiviKDev/agent-usage/blob/main/docs/architecture.md",
    note: "The prototype separates observed calls from the links that assign them to work items."
  }
};

export type SourceId = keyof typeof sources;
