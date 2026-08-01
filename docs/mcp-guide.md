# MCP Guide

MCP is the connective layer that allows AI tools to access external systems through a standard protocol.

Use MCP when an agent needs reliable context from repositories, files, databases, browsers, or other approved systems.

## Setup principle

Start with the smallest useful set of servers. Do not connect every system by default.

## Priority order

1. **GitHub MCP** for repo, issue, pull request, and project context.
2. **Filesystem MCP** for controlled local file access.
3. **Supabase or Postgres MCP** when agents need schema, sample data, or database assumptions.
4. **Browser automation or Playwright MCP** when agents need to validate flows in the browser.

External design-tool integrations are not part of the Product Lab baseline. Add one only when a project's evidence and approved prototype strategy demonstrate that it will reduce a material learning risk.

## Do not connect by default

- Production data unless there is a clear need and appropriate access control.
- Sensitive customer data.
- Unreviewed private files.
- Systems where the agent can take destructive action without guardrails.
