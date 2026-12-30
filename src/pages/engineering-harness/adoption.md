---
layout: ../../layouts/Prose.astro
title: "Adoption guide | Engineering Harness"
description: "Start with one check in one repository, test it against real settings and roll it out without weakening stricter local rules."
---

[← Engineering Harness](/engineering-harness/)

# Start with one repository

Pick a check the team already depends on. For a search
service, I would start with tenant isolation. Ask a maintainer
what should happen when that check fails or never runs.

## Compare intent with reality

1. Record the minimum shared rules and the service-specific
   isolation check in separate files.
2. Obtain a read-only snapshot of effective rules for the
   target repository and branch. Record when it was taken.
3. Run the [offline comparison](/engineering-harness/).
   The example accepts JSON fixtures. It does not connect
   to GitHub or change a live repository.
4. Inspect unexpected differences with the service owner.
   Keep stricter checks and review any proposed exceptions.
5. Validate enforcement with a deliberately failing test in
   a disposable repository before changing a production rule.

## Roll out carefully

Begin in report-only mode. Check for renamed jobs, skipped
workflows and conditions that would leave a required check
waiting forever. Agree on the owner, rollback and expiry for
each exception before enabling enforcement.

For a second repository, reuse the shared minimum and keep
its extra requirements local. An exception in one service
should not silently change every other service.

[Repository as code on GitHub](https://github.com/GiviKDev/engineering-harness/blob/main/docs/repository-as-code.md)
