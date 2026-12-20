import mongoose from "mongoose";
import type { MessageRecord } from "@/features/assistant/server/types";

const messageSchema = new mongoose.Schema<MessageRecord>(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    clientId: {
      type: String,
    },
  },
  { timestamps: true },
);

const Message =
  (mongoose.models.Message as mongoose.Model<MessageRecord> | undefined) ??
  mongoose.model<MessageRecord>("Message", messageSchema);
export default Message;
