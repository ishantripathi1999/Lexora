import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import * as z from "zod";
import runAssistant from "@/features/assistant/server/services/runAssistant";
import { userMessageSchema } from "@/features/assistant/server/schemas";
import type { UserMessageInput } from "@/features/assistant/server/types";
import Message from "@/models/message.model";
import dbConnect from "@/lib/mongodb";
import Conversation from "@/models/conversation.model";

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }
    await dbConnect();
    const body = await request.json();
    const { conversationId, clientId, content }: UserMessageInput =
      userMessageSchema.parse(body);
    const { id: user } = session.user;

    const conversation = await Conversation.findOne({
      user,
      _id: conversationId,
    }).lean();

    if (!conversation) {
      return Response.json(
        { success: false, message: "Conversation does not exist" },
        { status: 404 },
      );
    }

    const lastInteractionId = conversation.lastInteractionId;

    const existingUserMessage = await Message.findOne({
      role: "user",
      conversationId,
      clientId,
    }).lean();
    if (existingUserMessage) {
      const existingAssistantMessage = await Message.findOne({
        role: "assistant",
        conversationId,
        clientId,
      }).lean();
      if (existingAssistantMessage) {
        return NextResponse.json(
          {
            success: true,
            data: {
              userMessage: existingUserMessage,
              assistantMessage: existingAssistantMessage,
            },
          },
          { status: 201 },
        );
      }
    }

    const data = await runAssistant(content, user, lastInteractionId);

    const inserted = await Message.insertMany(
      [
        { conversationId, role: "user", content, clientId },
        { conversationId, role: "assistant", content: data.blocks, clientId },
      ],
      { ordered: true },
    );

    await Conversation.findByIdAndUpdate(conversationId, {
      lastInteractionId: data.lastInteractionId,
    });

    return NextResponse.json(
      {
        success: true,
        data: { userMessage: inserted[0], assistantMessage: inserted[1] },
      },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Input Invalid",
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while getting results",
      },
      { status: 500 },
    );
  }
}
