import http from "node:http";

let patched = false;

const TEXT_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8"
};

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8"
};

export function patchResponse() {
  if (patched) return;
  patched = true;

  const proto = http.ServerResponse.prototype;

  proto.fastText = function fastText(text) {
    const buf = Buffer.isBuffer(text)
      ? text
      : Buffer.from(String(text));

    this.writeHead(200, {
      ...TEXT_HEADERS,
      "Content-Length": buf.length
    });

    this.end(buf);
  };

  proto.fastJson = function fastJson(obj) {
    const body = JSON.stringify(obj);
    const len = Buffer.byteLength(body);

    this.writeHead(200, {
      ...JSON_HEADERS,
      "Content-Length": len
    });

    this.end(body);
  };

  proto.fastEmpty = function fastEmpty(code = 204) {
    this.statusCode = code;
    this.setHeader("Content-Length", "0");
    this.end();
  };
}