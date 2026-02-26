import cluster from "node:cluster";
import os from "node:os";

export function enableCluster(opts = {}) {
  if (!cluster.isPrimary) return false;

  const workers = opts.workers ?? os.cpus().length;

  console.log(`[http-delta] starting ${workers} workers`);

  for (let i = 0; i < workers; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.warn(
      `[http-delta] worker ${worker.process.pid} died — restarting`
    );
    cluster.fork();
  });

  return true;
}