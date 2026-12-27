// Stands in for the real contact destination during tests. GET returns what was received.
import http from "node:http";
const received = [];
http
  .createServer((req, res) => {
    if (req.method !== "POST") return res.end(JSON.stringify(received));
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      received.push(JSON.parse(body));
      res.end("ok");
    });
  })
  .listen(3211);
