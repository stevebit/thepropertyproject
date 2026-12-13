/**
 * Azure sets HOSTNAME to the container name. Next.js standalone binds to HOSTNAME.
 * Override it here so the process listens on all interfaces, on Azure's PORT.
 */
process.env.HOSTNAME = "0.0.0.0";
if (!process.env.PORT) {
  process.env.PORT = process.env.WEBSITES_PORT || "8080";
}

console.log("Listening on " + process.env.HOSTNAME + ":" + process.env.PORT);
require("./server.js");
