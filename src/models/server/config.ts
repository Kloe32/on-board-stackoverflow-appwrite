import env from "@/src/env";
import { Avatars, Client, Databases, Storage, Users,TablesDB } from "node-appwrite";

let client = new Client();

client
  .setEndpoint(env.appwrite.endpoint) // Your API Endpoint
  .setProject(env.appwrite.projectId) // Your project ID
  .setKey(env.appwrite.apiKey); // Your secret API key

const tables = new TablesDB(client);
const avatars = new Avatars(client);
const storage = new Storage(client);
const users = new Users(client);

export { client, tables, avatars, storage, users };
