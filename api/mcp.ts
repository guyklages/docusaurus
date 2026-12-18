// api/mcp.ts
//
// Read-only MCP server for guyklages.com, served by Vercel at /api/mcp
// (rewritten from /mcp, see vercel.json) over stateless streamable HTTP.
//
// Content comes from /mcp-index.json, which plugins/search-index writes at
// the end of every `docusaurus build`, so the server is always in step with
// the published site. There are no write tools and no secrets.

import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {WebStandardStreamableHTTPServerTransport} from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import {z} from 'zod';

interface Page {
  title: string;
  url: string; // site path, e.g. /portfolio/guides-api-reference
  markdown: string;
}

const CACHE_MS = 5 * 60 * 1000;
const DEFAULT_PAGE_CHARS = 40_000;
let cache: {origin: string; at: number; pages: Page[]} | null = null;

async function loadPages(origin: string): Promise<Page[]> {
  if (cache && cache.origin === origin && Date.now() - cache.at < CACHE_MS) {
    return cache.pages;
  }
  const res = await fetch(`${origin}/mcp-index.json`);
  if (!res.ok) throw new Error(`Could not load site content (HTTP ${res.status}).`);
  const pages = (await res.json()) as Page[];
  cache = {origin, at: Date.now(), pages};
  return pages;
}

const normalize = (p: string) => '/' + p.trim().replace(/^https?:\/\/[^/]+/, '').replace(/^\/+|\/+$/g, '');

function snippet(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  const hit = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, hit - 80);
  const piece = text.slice(start, start + 240).replace(/\s+/g, ' ').trim();
  return (start > 0 ? '…' : '') + piece + (start + 240 < text.length ? '…' : '');
}

function buildServer(origin: string): McpServer {
  const server = new McpServer({name: 'guyklages-com', version: '1.0.0'});
  const readOnly = {readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false};
  const text = (t: string, isError = false) => ({content: [{type: 'text' as const, text: t}], ...(isError && {isError})});

  server.registerTool(
    'list_pages',
    {
      title: 'List pages',
      description:
        "List pages on Guy Klages's site (portfolio, solar, API docs, blog). Optionally filter by a URL prefix such as /portfolio or /blog.",
      inputSchema: {
        section: z.string().optional().describe('URL prefix to filter by, e.g. "/portfolio". Omit to list everything.'),
      },
      annotations: readOnly,
    },
    async ({section}) => {
      const prefix = section ? normalize(section) : '';
      const pages = (await loadPages(origin)).filter((p) => p.url.startsWith(prefix));
      if (!pages.length) return text(`No pages under "${prefix}".`, true);
      return text(pages.map((p) => `- ${p.title} — ${p.url}`).join('\n'));
    },
  );

  server.registerTool(
    'search_site',
    {
      title: 'Search the site',
      description: 'Full-text search across all pages. Returns the best matches with a short snippet and the page path to pass to get_page.',
      inputSchema: {
        query: z.string().min(1).describe('Words to look for, e.g. "webhook authentication".'),
        limit: z.number().int().min(1).max(20).default(8).describe('Maximum number of results.'),
      },
      annotations: readOnly,
    },
    async ({query, limit}) => {
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      const scored = (await loadPages(origin))
        .map((p) => {
          const title = p.title.toLowerCase();
          const body = p.markdown.toLowerCase();
          let score = 0;
          for (const t of terms) {
            if (title.includes(t)) score += 10;
            score += Math.min(body.split(t).length - 1, 20);
          }
          // Reward pages that contain every term.
          if (terms.every((t) => title.includes(t) || body.includes(t))) score += 5;
          return {p, score};
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
      if (!scored.length) return text(`No pages matched "${query}".`);
      return text(
        scored.map(({p}) => `## ${p.title}\nPath: ${p.url}\n${snippet(p.markdown, terms)}`).join('\n\n'),
      );
    },
  );

  server.registerTool(
    'get_page',
    {
      title: 'Get a page',
      description: 'Return the Markdown of one page. Use a path from list_pages or search_site, e.g. "/portfolio/kb-articles".',
      inputSchema: {
        path: z.string().min(1).describe('Page path or full guyklages.com URL (a #fragment is ignored).'),
        offset: z.number().int().min(0).default(0).describe('Character to start from, for long pages.'),
        max_chars: z.number().int().min(1000).max(100_000).default(DEFAULT_PAGE_CHARS).describe('Maximum characters to return.'),
      },
      annotations: readOnly,
    },
    async ({path, offset, max_chars}) => {
      const want = normalize(path.split('#')[0]);
      const page = (await loadPages(origin)).find((p) => normalize(p.url) === want);
      if (!page) return text(`No page at "${want}". Try list_pages or search_site.`, true);
      const slice = page.markdown.slice(offset, offset + max_chars);
      const end = offset + slice.length;
      const more = end < page.markdown.length ? `\n\n[Truncated. Call again with offset=${end} for the rest.]` : '';
      return text(`# ${page.title}\nURL: ${origin}${page.url}\n\n${slice}${more}`);
    },
  );

  return server;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id',
};

export async function POST(request: Request): Promise<Response> {
  // Stateless: a fresh server and transport per request, JSON responses only.
  const server = buildServer(new URL(request.url).origin);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  await server.connect(transport);
  const res = await transport.handleRequest(request);
  for (const [k, v] of Object.entries(CORS)) res.headers.set(k, v);
  return res;
}

const notAllowed = () =>
  new Response('This MCP server is stateless; use POST.', {status: 405, headers: {...CORS, Allow: 'POST, OPTIONS'}});

export const GET = notAllowed;
export const DELETE = notAllowed;
export const OPTIONS = () => new Response(null, {status: 204, headers: CORS});
