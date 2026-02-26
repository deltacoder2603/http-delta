import { monitorEventLoopDelay } from "node:perf_hooks";

export function monitorEventLoop(opts = {}) {
  const threshold = opts?.threshold ?? 50;

  const h = monitorEventLoopDelay({ resolution: 20 });
  h.enable();

  setInterval(() => {
    const lag = Math.round(h.mean / 1e6);

    if (lag > threshold) {
      console.warn(`[http-delta] event loop lag detected: ${lag}ms`);
    }

    h.reset();
  }, opts?.interval ?? 5000);

  return h;
}