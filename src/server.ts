import { RPCHandler } from "@orpc/server/fetch";
import { router } from "./router.ts";

const handler = new RPCHandler(router);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

Deno.serve({ port: 3000 }, async (request: Request) => {
  // Handle CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const url = new URL(request.url);

  // Handle RPC requests
  if (url.pathname.startsWith("/rpc")) {
    const { matched, response } = await handler.handle(request, {
      prefix: "/rpc",
      context: {},
    });

    if (matched) {
      // Add CORS headers to response
      const newHeaders = new Headers(response.headers);
      for (const [key, value] of Object.entries(corsHeaders)) {
        newHeaders.set(key, value);
      }
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders,
      });
    }
  }

  return new Response("Not Found", { status: 404 });
});

console.log("Server running on http://localhost:3000");
