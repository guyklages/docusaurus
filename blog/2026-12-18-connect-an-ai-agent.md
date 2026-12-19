---
slug: connect-an-ai-agent
title: Connect an AI agent to this site
authors: [guyklages]
tags: [ai, mcp]
---

*This site has a read-only MCP server, so an AI agent such as Claude can search my portfolio and read my pages directly instead of guessing from its training data.*

## What is MCP?

The Model Context Protocol (MCP) is an open standard that lets an AI agent call tools on a remote server. This site's server exposes three tools. All of them are read-only, so an agent can't change anything.

| Tool | What it does |
|------|--------------|
| `list_pages` | Lists pages on the site. Optionally filter by a prefix such as `/portfolio` or `/blog`. |
| `search_site` | Searches the full text of every page and returns snippets with page paths. |
| `get_page` | Returns the Markdown of one page. Long pages come back in chunks. |

## Server details

| Setting | Value |
|---------|-------|
| URL | `https://guyklages.com/mcp` |
| Transport | Streamable HTTP (stateless) |
| Authentication | None |
| Access | Read-only |

## Connect your agent

### Claude Code

```bash
claude mcp add --transport http guyklages https://guyklages.com/mcp
```

### Claude Desktop and claude.ai

Click **Plugins**, then the **Add** dropdown, then choose **Add custom connector**, and enter `https://guyklages.com/mcp`.

### Cursor and other clients

Add the server to the client's MCP configuration. The exact file and keys vary by client, so check its documentation. The core entry looks like this:

```json
{
  "mcpServers": {
    "guyklages": {
      "url": "https://guyklages.com/mcp"
    }
  }
}
```

## Try it

After connecting, ask your agent:

- "List the pages in Guy Klages's portfolio."
- "Search guyklages.com for webhook documentation."
- "Get the page /portfolio/kb-articles and summarize it."

## How it works

The server is a single Vercel function, written in TypeScript with the official MCP SDK, that runs next to the site. Each time I publish, the build also writes a snapshot of every page's Markdown, and the server reads that snapshot. The tools always match what's live, with up to a five-minute delay.

If your agent can't use MCP, `https://guyklages.com/llms.txt` lists the main pages.
