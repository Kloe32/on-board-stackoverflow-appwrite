import { Permission, Role } from "node-appwrite";

import { db, commentCollection } from "../name";
import { tables } from "./config";

export default async function createCommentCollection() {
  try {
    await tables.createTable({
      databaseId: db,
      tableId: commentCollection,
      name: commentCollection,
      permissions: [
        Permission.read(Role.any()),
        Permission.read(Role.users()),
        Permission.write(Role.users()),
        Permission.delete(Role.users()),
        Permission.update(Role.users()),
      ],
      columns: [
        {
          key: "content",
          type: "string",
          size: 10000,
          required: true,
        },
        {
          key: "authorId",
          type: "string",
          size: 50,
          required: true,
        },
        {
          key: "typeId",
          type: "string",
          size: 50,
          required: true,
        },
      ],
    });
    (await tables.createEnumColumn({
      databaseId: db,
      tableId: commentCollection,
      key: "type",
      elements: ["answer", "question"],
      required: true,
    }),
      console.log("Comment Collection Created!"));
  } catch (error) {
    console.log("Error Creating Comment Collection -->", error);
  }
}
