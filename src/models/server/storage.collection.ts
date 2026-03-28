import { Permission } from "node-appwrite";
import { questionAttachmentBucket } from "../name";

import { storage } from "./config";

export default async function getOrCreateStorage() {
  try {
    await storage.getBucket({ bucketId: questionAttachmentBucket });
    console.log("Storage Connected");
  } catch (error) {
    try {
      await storage.createBucket({
        bucketId: questionAttachmentBucket,
        name: questionAttachmentBucket,
        permissions: [
          Permission.read("any"),
          Permission.read("user"),
          Permission.write("user"),
          Permission.delete("user"),
          Permission.update("user"),
        ],
        fileSecurity: false,
        allowedFileExtensions: ["jpg", "png", "gif", "jpeg", "webp", "heic"],
      });
      console.log("Storage Created!");
      console.log("Storage Connected!");
    } catch (error) {
      console.log("Error Getting or Creating Storage -->", error);
    }
  }
}
