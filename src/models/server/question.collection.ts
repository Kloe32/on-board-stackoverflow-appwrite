import { Permission, Role } from "node-appwrite";

import { db, questionCollection } from "../name";
import { tables } from "./config";

export default async function createQuestionCollection() {
  await tables.createTable({
    databaseId: db,
    tableId: questionCollection,
    name: questionCollection,
    permissions: [
      Permission.read(Role.any()),
      Permission.read(Role.users()),
      Permission.write(Role.users()),
      Permission.delete(Role.users()),
      Permission.update(Role.users()),
    ],
    columns: [
      {
        key: "title",
        type: "string",
        size: 100,
        required: true,
      },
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
        key: "tags",
        type: "string",
        size: 50,
        required: true,
        undefined: true,
        array: true,
      },
      {
        key: "attachmentId",
        type: "string",
        size: 50,
        required: false,
      },
    ],
  });
  console.log("Question Collection Table is Created!");
}
