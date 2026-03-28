import { Permission, Role } from "node-appwrite";

import { db, answerCollection } from "../name";
import { tables } from "./config";

export default async function createAnswerCollection() {
  try {
    await tables.createTable({
      databaseId: db,
      tableId: answerCollection,
      name: answerCollection,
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
          key: "questionId",
          type: "string",
          size: 50,
          required: true,
        },
        {
          key: "authorId",
          type: "string",
          size: 50,
          required: true,
        },
      ],
    });
    console.log("Answer Collection Created!");
  } catch (error) {
    console.log("Error Creating Answer Collection -->", error);
  }
}
