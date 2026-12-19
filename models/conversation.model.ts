import mongoose from "mongoose";
import type { Conversation } from "@/features/assistant/types";

const conversationSchema = new mongoose.Schema<Conversation>(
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
  (mongoose.models.Conversation as mongoose.Model<Conversation> | undefined) ??
  mongoose.model<Conversation>("Conversation", conversationSchema);
export default Conversation;
