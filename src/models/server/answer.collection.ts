import { Permission } from "node-appwrite";

import { db, answerCollection } from "../name";
import { tables } from "./config";

export default async function createAnswerCollection() {
  try {
    await tables.createTable({
      databaseId: db,
      tableId: answerCollection,
      name: answerCollection,
      permissions: [
        Permission.read("any"),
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
          key: "questionId",
          type: "varchar",
          size: 50,
          require: true,
        },
        {
          key: "authorId",
          type: "varchar",
          size: 50,
          require: true,
        },
      ],
    });
    console.log("Answer Collection Created!")
  } catch (error) {
    console.log("Error Creating Answer Collection -->", error);
  }
}
