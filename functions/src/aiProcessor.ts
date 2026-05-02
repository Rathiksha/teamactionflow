import * as admin from "firebase-admin";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY || "AIzaSyCdRpFhWXNF8PxsT8GDmqzbj-2oek9DIpo";
const genAI = new GoogleGenerativeAI(apiKey);

export async function processMessageWithAI(messageId: string, messageData: any) {
  const db = admin.firestore();
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `
      Analyze the following chat message from a team communication platform.
      Determine if it contains a commitment or a request.
      If it does, extract the task details.
      
      Message: "${messageData.text}"
      Sender ID: "${messageData.senderId}"
      
      Return a JSON object with the following structure (do NOT wrap it in markdown block like \`\`\`json):
      {
        "intentType": "commitment" | "request" | "question" | "blocker" | "general",
        "hasTask": boolean,
        "taskDetails": {
          "title": "string (what needs to be done)",
          "assignee": "string (who will do it, can be self-assignment)",
          "deadline": "ISO 8601 string or null",
          "priority": "low" | "medium" | "high" | "critical",
          "projectTag": "string or null"
        } | null
      }
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    const aiAnalysis = JSON.parse(responseText);

    // Update message with AI processing flag
    await db.collection("messages").doc(messageId).update({
      aiProcessed: true,
      intentType: aiAnalysis.intentType,
    });

    // If a task is detected, create it
    if (aiAnalysis.hasTask && aiAnalysis.taskDetails) {
      await db.collection("tasks").add({
        title: aiAnalysis.taskDetails.title,
        assigneeId: aiAnalysis.taskDetails.assignee || messageData.senderId,
        creatorId: messageData.senderId,
        deadline: aiAnalysis.taskDetails.deadline,
        priority: aiAnalysis.taskDetails.priority,
        projectTag: aiAnalysis.taskDetails.projectTag,
        status: "todo", // initially todo, UI shows as unconfirmed if needed
        sourceMessageId: messageId,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

  } catch (error) {
    console.error("AI Processing failed:", error);
    await db.collection("messages").doc(messageId).update({
      aiProcessed: true,
      aiError: "Failed to process message with AI"
    });
  }
}
