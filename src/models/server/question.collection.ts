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
        type: "varchar",
        size: 100,
        require: true,
      },
      {
        key: "content",
        type: "mediumtext",
        require: true,
      },
      {
        key: "authorId",
        type: "varchar",
        size: 50,
        require: true,
      },
      {
        key: "tags",
        type: "varchar",
        size: 50,
        require: true,
        undefined: true,
        array: true,
      },
      {
        key: "attachmentId",
        type: "varchar",
        size: 50,
        require: false,
      },
    ],
  });
  console.log("Question Collection Table is Created!");
}
