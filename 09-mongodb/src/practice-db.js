// Starts a MongoDB server for practice. The data disappears when you stop it.
import { MongoBinary, MongoMemoryReplSet } from "mongodb-memory-server-core";

// The first run downloads MongoDB, which can take several minutes.
console.log("Preparing MongoDB...");
await MongoBinary.getPath();

// "npm test" only needs the download, because each test file starts its own server.
if (!process.argv.includes("--download-only")) {
  const server = await MongoMemoryReplSet.create({
    replSet: { name: "rs0", count: 1 },
    instanceOpts: [{ port: 27017 }],
  });
  console.log(`Ready: ${server.getUri("shop")}`);
  console.log("Press Ctrl+C to stop.");

  process.once("SIGINT", async () => {
    await server.stop();
    process.exit(0);
  });
}
