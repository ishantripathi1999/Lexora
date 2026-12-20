import mongoose from "mongoose";
import type { ConversationRecord } from "@/features/assistant/server/types";
const conversationSchema = new mongoose.Schema<ConversationRecord>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    title: {
      type: String,
      default: "New Chat",
    },
  },
  { timestamps: true },
);

const Conversation =
  (mongoose.models.Conversation as
    | mongoose.Model<ConversationRecord>
    | undefined) ??
  mongoose.model<ConversationRecord>("Conversation", conversationSchema);
export default Conversation;
