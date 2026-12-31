---
title: "Build once, promote by digest"
description: "How I separate component releases while preserving evidence across environments."
updated: "2026-12-31"
sources: ["promotion","aws"]
links: ["standards/repository-as-code"]
---

If I rebuild the same commit for production, I have
to explain why the new build is equivalent to the
one we tested. A base image, a dependency or even
the build environment may have changed. I prefer
to remove that question from the release.

## One repository can have several release schedules

Take a .NET API, a TypeScript client and a Terraform
module in the same repository. The client team
should be able to fix a label without releasing
the API or applying infrastructure changes.

Each component has an owner, build command and
version. The shared rule is that a change must test
the components it affects. A change to an API
contract can require client tests even when the
client directory has no diff. If the impact is
unclear, I run the broader suite.

## Follow a release candidate

1. Build the API image once. Record its digest,
   source revision and test results together.
2. Deploy that digest to staging. Keep environment
   settings and secret references separate.
3. Run a [user journey](/standards/testing/journey-verification/)
   against the deployed service. Record the version
   that handled the request.
4. Promote the same digest after approval. Compare
   it with the image running in production and
   repeat a safe smoke test.

An identical image can behave differently under a
different identity or network policy. That is why
the last check belongs in the target environment.

## Know where the rule stops

I would version and promote the Terraform module
source, then generate a plan for each target state.
Reusing a staging plan in production would defeat
the review of what will actually change.

A rollback also depends on the data. Before deleting
a field, I deploy readers that tolerate both formats,
migrate existing records and verify the old version
can still run. Only then do I schedule removal and
close the rollback window.

[Delivery practices and release ownership](https://github.com/GiviKDev/engineering-harness/blob/main/docs/practices/012-delivery.md)
