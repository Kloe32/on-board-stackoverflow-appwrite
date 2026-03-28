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
        {
          key: "type",
          type: "enum",
          elements: ["question", "answer"],
          require: true,
        },
        {
          key: "voteStatus",
          type: "enum",
          elements: ["upvoted", "downvoted"],
          require: true,
        },
      ],
    });
    console.log("Vote Collection Created");
  } catch (error) {
    console.log("Error Creating Vote Collection -->", error);
  }
}
