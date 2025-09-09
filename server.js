// server.js (CommonJS)
const { Iroh } = require("@number0/iroh");

const ALPN = Buffer.from("myapp/ws/0");

(async () => {
  const node = await Iroh.memory({
    protocols: {
      [ALPN]: (err, endpoint) => ({
        accept: async (err2, conn) => {
          if (err2) throw err2;
          const bi = await conn.acceptBi(); // accept bidi stream
          const msg = await bi.recv.readToEnd(64 * 1024); // read one message
          console.log("server got:", msg.toString());
          await bi.send.writeAll(Buffer.from("hello from server")); // respond
          await bi.send.finish();
          await conn.closed(); // wait for close
        },
        shutdown: () => {},
      }),
    },
  });

  const addr = await node.net.nodeAddr();
  console.log("NODE_ADDR=" + JSON.stringify(addr)); // share this with the client
  console.log("Server ready. Ctrl+C to exit.");
})();
