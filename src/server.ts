// Server entry: the same as TanStack Start's default, plus gzip compression of the pages it renders.
//
// Page speed: a rendered page is ~175 KB of HTML but only ~23 KB gzipped. Doing it here means it works on any host
// that runs the Node server -- no web-server (nginx) change needed. Static files (/assets, /img, fonts) are served
// by Nitro before this runs, already pre-compressed at build time, so they are not touched here.
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

const COMPRESSIBLE =
  /^(text\/|application\/(json|javascript|xml|ld\+json|x-ndjson)|image\/svg\+xml)/i;

function compress(request: Request, response: Response): Response {
  const accept = request.headers.get("accept-encoding") ?? "";
  const type = response.headers.get("content-type") ?? "";
  if (
    !response.body ||
    request.method === "HEAD" ||
    response.status === 204 ||
    response.status === 304 ||
    response.headers.has("content-encoding") ||
    !COMPRESSIBLE.test(type) ||
    !/\bgzip\b/i.test(accept)
  )
    return response;

  const headers = new Headers(response.headers);
  headers.set("content-encoding", "gzip");
  headers.delete("content-length");
  headers.append("vary", "Accept-Encoding");
  return new Response(response.body.pipeThrough(new CompressionStream("gzip")), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default createServerEntry({
  async fetch(...args: Parameters<typeof handler.fetch>) {
    const response = await handler.fetch(...args);
    return compress(args[0], response);
  },
});
