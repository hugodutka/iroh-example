// client.js (CommonJS)
const { Iroh } = require("@number0/iroh");

const ALPN = Buffer.from("myapp/ws/0");

(async () => {
  const node = await Iroh.memory(); // protocols not required on pure client
  const endpoint = node.node.endpoint();

  // Supply the server’s NodeAddr JSON (from server output)
  const nodeAddr = JSON.parse(process.env.NODE_ADDR_JSON);

  const conn = await endpoint.connect(nodeAddr, ALPN); // QUIC connection
  const bi = await conn.openBi(); // open bidi stream

  await bi.send.writeAll(Buffer.from("hello from client"));
  await bi.send.finish();

  const out = await bi.recv.readToEnd(64 * 1024);
  console.log("client got:", out.toString());

  await conn.closed();
})();
