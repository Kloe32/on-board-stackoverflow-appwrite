import { db } from "../name";
import createAnswerCollection from "./answer.collection";
import createCommentCollection from "./comment.collection";
import createQeustionCollection from "./question.collection";
import getOrCreateStorage from "./storage.collection";
import createVoteCollection from "./vote.collection";

import { tables } from "./config";

export default async function getOrCreateDB() {
  try {
    await tables.get({ databaseId: db });
    console.log("Database Connected!");
  } catch (error) {
    try {
      await tables.create({ databaseId: db, name: db });
      console.log("Database Created!");
      await Promise.all([
        createAnswerCollection(),
        createCommentCollection(),
        createQeustionCollection(),
        createVoteCollection(),
      ]);
      console.log("Collections Created!");
      console.log("Database Connected!");
    } catch (error) {
      console.log("Error Creating Database or Collection -->", error);
    }
  }
  return tables;
}
