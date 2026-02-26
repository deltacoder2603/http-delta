export function tuneServer(server, opts = {}) {
  server.keepAliveTimeout = opts.keepAliveTimeout ?? 60_000;
  server.headersTimeout = opts.headersTimeout ?? 65_000;
  server.requestTimeout = opts.requestTimeout ?? 0;
  server.maxRequestsPerSocket = opts.maxRequestsPerSocket ?? 0;

  server.on("connection", (socket) => {
    socket.setNoDelay(true);
    socket.setKeepAlive(true, 60_000);
  });
}