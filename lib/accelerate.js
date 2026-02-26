import { tuneServer } from "./tune-server.js";
import { patchResponse } from "./fast-response.js";
import { isHttpServer } from "./utils.js";

export function accelerate(appOrServer, opts = {}) {
  const server = resolveServer(appOrServer);

  if (!server || !isHttpServer(server)) {
    throw new Error(
      "[http-delta] Could not detect HTTP server. Call accelerate() AFTER listen()."
    );
  }

  // Tune low-level server behavior
  tuneServer(server, opts);

  // Patch fast response helpers
  patchResponse();

  // Optional event loop monitor
  if (opts.monitor !== false) {
    import("./monitor.js").then(({ monitorEventLoop }) => {
      monitorEventLoop(opts.monitorOptions);
    });
  }

  if (opts.log !== false) {
    console.log("[http-delta] acceleration enabled");
  }

  return server;
}

function resolveServer(input) {
  // Fastify instance
  if (input?.server) return input.server;

  // Raw http.Server
  if (input?.keepAliveTimeout !== undefined) return input;

  return null;
}