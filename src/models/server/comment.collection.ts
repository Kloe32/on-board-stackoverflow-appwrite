import { Permission } from "node-appwrite";

import { db, commentCollection } from "../name";
import { tables } from "./config";

export default async function createCommentCollection() {
  try {
    await tables.createTable({
      databaseId: db,
      tableId: commentCollection,
      name: commentCollection,
      permissions: [
        Permission.read("any"),
        Permission.read("user"),
        Permission.write("user"),
        Permission.delete("user"),
        Permission.update("user"),
      ],
      columns: [
        {
          key: "content",
          type: "text",
          size: 10000,
          require: true,
        },
        {
          key: "type",
          type: "enum",
          element: ["answer", "question"],
          require: true,
        },
        {
          key: "authorId",
          type: "varchar",
          size: 50,
          require: true,
        },
        {
          key: "typeId",
          type: "varchar",
          size: 50,
          require: true,
        },
      ],
    });
    console.log("Comment Collection Created!");
  } catch (error) {
    console.log("Error Creating Comment Collection -->", error);
  }
}
