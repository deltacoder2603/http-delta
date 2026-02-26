export function isHttpServer(obj) {
  return (
    obj &&
    typeof obj === "object" &&
    typeof obj.on === "function" &&
    typeof obj.emit === "function"
  );
}