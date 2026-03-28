import { Permission, Role } from "node-appwrite";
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
          Permission.read(Role.any()),
          Permission.read(Role.users()),
          Permission.write(Role.users()),
          Permission.delete(Role.users()),
          Permission.update(Role.users()),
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
