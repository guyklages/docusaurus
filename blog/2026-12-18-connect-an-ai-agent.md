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

After connecting, ask your agent anything you'd like to know. The following are some examples.

<div className="sticky-header">

| Example prompt                                        | <div style={{ width: '750px' }}>Agent response</div> |
|-------------------------------------------------------|------------------------------------------------------|
| "List the pages in Guy Klages's portfolio"            | Guy Klages's portfolio has 27 pages under /portfolio: <br/><br/> Overview and highlights <br/><br/> Portfolio: `/portfolio/` <br/> Five favorite samples: `/portfolio/five-favorite` <br/> Before and After: `/portfolio/before-and-after` <br/> Archive of all work samples: `/portfolio/archived-work` <br/><br/> Most impactful work <br/><br/> Automating: `/portfolio/most-impactful-automating` <br/> Software engineering: `/portfolio/most-impactful-software-engineering` <br/> . <br/> . <br/> . |
| "Search guyklages.com for webhook documentation"      | The main webhook documentation on guyklages.com is a set of six pages in the Atelio docs: <br/><br/> [Webhooks](https://guyklages.com/atelio/webhooks/webhook) &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; &nbsp; Introduction to webhooks as server-to-server "HTTP callbacks" <br/> [Webhook subscriptions](https://guyklages.com/atelio/webhooks/webhook-subscriptions) &emsp; Creating event subscriptions with POST to the webhooks API <br/> [Webhook requests](https://guyklages.com/atelio/webhooks/webhook-requests) &emsp;&emsp;&emsp; &nbsp; Configuring a callback URL, and accepting and handling events <br/> [Webhook events](https://guyklages.com/atelio/webhooks/webhook-events) &emsp;&emsp;&emsp;&emsp; &nbsp; Subscribing to one or more events <br/> [Webhook payloads](https://guyklages.com/atelio/webhooks/webhook-payloads) &emsp;&emsp;&emsp; Sample JSON payloads for each event <br/> [Testing webhooks](https://guyklages.com/atelio/webhooks/testing-webhooks) &emsp;&emsp;&emsp; &nbsp; Setting up a listener to test events |
| "Get the page /portfolio/kb-articles and summarize it" | [Knowledge Base articles](https://guyklages.com/portfolio/kb-articles) holds eight VMware KB articles, opening with an index table grouped by product. Most follow a symptoms, cause, and resolution pattern. <br/><br/> Product &emsp;&emsp; Article &emsp;&emsp; Summary <br/> UEM &emsp;&emsp; Replace a UEM license file &emsp;&emsp; Replace an expired license during an upgrade or by copying in the new `FlexEngine.lic` file. <br/> . <br/> . <br/> . |

</div>

## How it works

The server is a single Vercel function, written in TypeScript with the official MCP SDK, that runs next to the site. Each time I publish, the build also writes a snapshot of every page's Markdown, and the server reads that snapshot. The tools always match what's live, with up to a five-minute delay.

If your agent can't use MCP, `https://guyklages.com/llms.txt` lists the main pages.
