---
title: "Repository as Code"
description: "How I share a minimum standard, preserve stricter team rules and check effective settings."
updated: "2026-12-31"
differences:
  gitops: "My checker compares a snapshot and reports a proposed change. I deliberately leave the decision to apply it with the repository owner. That keeps the example usable offline and means it cannot detect drift after the snapshot."
sources: ["rules","otterdog","gitops"]
---

I worked with seven teams across roughly 30
repositories on versioning and release checks.
Copying a good workflow solves the first rollout.
The harder question comes six months later. When
we change the standard, how do we know which
services adopted it and which ones still need help?

## What I mean by Everything as Code

I version the repeatable decisions that control how
software changes. Each one needs an owner and a
way to check what actually happened.

| Decision | Reviewed source | Evidence |
| --- | --- | --- |
| Who may read an index? | Terraform roles | A denied read with the wrong identity |
| What can merge? | Repository rules | A failing check blocks the target branch |
| What may an agent call? | Tool permissions | A disallowed operation is rejected |
| Which version runs? | Release manifest | The running artifact matches the recorded digest |

Git stores the rules and references to secrets.
Credentials, customer data and live infrastructure
state stay in their protected stores.

## Share the minimum and keep local ownership

I prefer a reusable workflow or an inherited
package when the tool supports it. Otherwise I
compare the desired configuration with what the
host reports. An agent can prepare migration
pull requests for unusual layouts. I still want a
repeatable check to tell me if the migration worked.

Here is the synthetic search service from the
[policy example](https://github.com/GiviKDev/engineering-harness/tree/main/harness).
The platform baseline requires a build, a dependency
check, one review and production approval. The
search team adds tenant isolation, a second review
and staging approval.

| Control | Observed on main | Proposed change |
| --- | --- | --- |
| Reviews | One | Require two |
| Required checks | Build, dependencies, accessibility | Add tenant isolation |
| Protected environments | Staging | Add production |

The interesting entry is accessibility. Neither
manifest mentions it. Replacing the live list with
the computed minimum would remove a protection.
The checker proposes only the missing controls.

## Reproduce the difference

From the root of the [Engineering Harness repository](https://github.com/GiviKDev/engineering-harness),
run both commands with Node.js.

```sh
node harness/check.mjs harness/baseline.json harness/repository.json harness/drift.json
node harness/check.mjs harness/baseline.json harness/repository.json harness/compliant.json
```

The first exits with code 1 and lists three changes.
The second exits with code 0 and an empty change
list. Incomplete input exits with code 2. These are
offline fixtures. The checker has no credentials
and makes no changes to GitHub.

## What a live rollout needs

Pin the baseline to a trusted revision. Read the
effective rules, including inherited settings and
bypass permissions. Stop if visibility is incomplete.
Have the service owner review the proposed changes
before a separate authorized identity applies them.
Read back the result and check periodically. A host
setting can change without a single Git commit.

[How I roll out and retire a rule](https://github.com/GiviKDev/engineering-harness/blob/main/docs/repository-as-code.md)
