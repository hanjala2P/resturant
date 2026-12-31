import dns from "node:dns";
import { MongoClient } from "mongodb";

const uri = process.env.URI;
const dbName = process.env.DB_NAME;

if (!uri) {
  throw new Error("Missing URI in environment variables");
}
if (!dbName) {
  throw new Error("Missing DB_NAME in environment variables");
}

// Optional: apply DNS_SERVERS from env if set
if (process.env.DNS_SERVERS) {
  const servers = process.env.DNS_SERVERS.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (servers.length > 0) {
    dns.setServers(servers);
  }
}

const globalForMongo = globalThis;

if (!globalForMongo._mongoClientPromise) {
  const client = new MongoClient(uri);
  globalForMongo._mongoClientPromise = client.connect();
}

export async function connectToMongoDB() {
  const client = await globalForMongo._mongoClientPromise;
  return client;
}

export const connect = async (collection) => {
  const client = await globalForMongo._mongoClientPromise;
  return client.db(dbName).collection(collection);
};