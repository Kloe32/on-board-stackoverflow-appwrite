import { db } from "../name";
import createAnswerCollection from "./answer.collection";
import createCommentCollection from "./comment.collection";
import createQuestionCollection from "./question.collection";
import createVoteCollection from "./vote.collection";

import { tables } from "./config";

export default async function getOrCreateDB() {
  let dbCreatedNow = false;

  try {
    await tables.get({ databaseId: db });
    console.log("Database Connected!");
    return tables;
  } catch (error) {
    const code = (error as { code?: number }).code;
    if (code !== 404) throw error;

    await tables.create({ databaseId: db, name: db });
    dbCreatedNow = true;
    console.log("Database Created!");
  }

  try {
    await Promise.all([
      createAnswerCollection(),
      createCommentCollection(),
      createQuestionCollection(),
      createVoteCollection(),
    ]);

    console.log("Collections Created!");
    console.log("Database Connected!");
    return tables;
  } catch (error) {
    if (dbCreatedNow) {
      try {
        await tables.delete({ databaseId: db });
        console.log(
          "Rollback: Database deleted due to collection setup failure.",
        );
      } catch (rollbackError) {
        console.log("Rollback failed:", rollbackError);
      }
    }
    throw error;
  }
}
