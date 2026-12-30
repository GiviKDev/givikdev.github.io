export const root = "/engineering-harness/";

export const groups = [
  {
    title: "Design",
    items: [
      ["principles", "Working principles", "What should the next engineer be able to learn from the repository?"],
      ["layers", "Six layers", "Find the missing feedback when an agent makes the same mistake twice."],
      ["comparison", "Choosing a check", "Choose a unit test, an integration test or a live user journey."],
    ],
  },
  {
    title: "Delivery",
    items: [
      ["repository-as-code", "Repository as Code", "Find three gaps in a search service's branch and deployment rules."],
      ["adoption", "Rolling out a rule", "Introduce a shared check without blocking unrelated work."],
      ["release", "Build once, promote by digest", "Keep components independent while testing their shared contracts."],
    ],
  },
  {
    title: "Verification",
    items: [
      ["journeys", "User journeys", "Prove a document is searchable by the right tenant and hidden from another."],
      ["observability", "Observability", "Use a trace to decide which lines of code deserve a closer look."],
    ],
  },
  {
    title: "Reference",
    items: [
      ["open-problems", "Open problems", "Where the verification method still needs work."],
      ["glossary", "Glossary", "Terms used in this guide and the open-source project."],
      ["reading", "Sources and influences", "Adobe, OpenAI, GitHub, Eclipse OtterDog and OpenGitOps."],
    ],
  },
];

export const chapters = groups.flatMap(group => group.items);
