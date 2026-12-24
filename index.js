import { server as wisp } from "@mercuryworkshop/wisp-js/server";
import http from "node:http";

// Optional: uncomment to lock your proxy to only your Wispbyte server
// wisp.options.hostname_whitelist = [/^your\.wispbyte\.domain$/];
// wisp.options.port_whitelist =;

const port = Number(process.env.PORT) || 5001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Wisp proxy running");
});

server.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Wisp proxy listening on port ${port}`);
});
