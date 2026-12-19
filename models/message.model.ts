import mongoose from "mongoose";
import type { Message } from "@/features/assistant/types";

const messageSchema = new mongoose.Schema<Message>(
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
  (mongoose.models.Message as mongoose.Model<Message> | undefined) ??
  mongoose.model<Message>("Message", messageSchema);
export default Message;
