import { Permission, Role } from "appwrite";
import { db, VotesCollection } from "../name";

import { tables } from "./config";

export default async function createVoteCollection() {
  try {
    await tables.createTable({
      databaseId: db,
      tableId: VotesCollection,
      name: VotesCollection,
      permissions: [
        Permission.read(Role.any()),
        Permission.read(Role.users()),
        Permission.write(Role.users()),
        Permission.delete(Role.users()),
        Permission.update(Role.users()),
      ],
      columns: [
        {
          key: "voteById",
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
    Promise.all([
      tables.createEnumColumn({
        databaseId: db,
        tableId: VotesCollection,
        key: "type",
        elements: ["question", "answer"],
        required: true,
      }),
      tables.createEnumColumn({
        databaseId: db,
        tableId: VotesCollection,
        key: "voteStatus",
        elements: ["upvoted", "downvoted"],
        required: true,
      }),
    ]);
    console.log("Vote Collection Created");
  } catch (error) {
    console.log("Error Creating Vote Collection -->", error);
  }
}
