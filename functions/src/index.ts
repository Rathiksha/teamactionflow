import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { processMessageWithAI } from "./aiProcessor";

admin.initializeApp();

export const onMessageCreated = functions.firestore
  .document("messages/{messageId}")
  .onCreate(async (snap, context) => {
    const messageData = snap.data();
    const messageId = context.params.messageId;

    if (messageData.aiProcessed) {
      return null;
    }

    try {
      await processMessageWithAI(messageId, messageData);
    } catch (error) {
      console.error("Error processing message with AI:", error);
    }

    return null;
  });
