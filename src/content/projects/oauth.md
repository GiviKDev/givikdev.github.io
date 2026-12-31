---
title: "GiviKDev.OAuth"
description: "An OAuth 2.1 facade for ASP.NET Core that bridges MCP servers with enterprise identity providers that lack compatible discovery, registration, or resource-indicator behaviour."
updated: "2026-12-31"
---

ASP.NET Core · NuGet · MIT

## Problem

An MCP client may expect dynamic registration when its identity
provider only accepts previously registered clients.
Reimplementing identity management creates unnecessary risk.

## Approach

Compose a core proxy with MCP metadata support and an Entra adapter.
Keep token issuance with the upstream identity provider and
token validation with the resource server. The registration facade
returns a preconfigured client identifier.

## Implementation and evidence

Three composable NuGet packages, endpoint handler interfaces,
architecture and scope documentation, automated test projects,
and a published security policy.

## Code and documentation

- [Repository](https://github.com/GiviKDev/oauth)
- [NuGet](https://www.nuget.org/packages/GiviKDev.OAuth)
- [Architecture](https://github.com/GiviKDev/oauth/blob/main/docs/005-architecture.md)
- [Scope and boundaries](https://github.com/GiviKDev/oauth/blob/main/docs/003-scope.md)
- [Tests](https://github.com/GiviKDev/oauth/tree/main/tests)
