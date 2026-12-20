import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import * as z from "zod";
import runAssistant from "@/features/assistant/server/services/runAssistant";
import { userMessageSchema } from "@/features/assistant/server/schemas";
import type { UserMessageInput } from "@/features/assistant/server/types";
import Message from "@/models/message.model";
import dbConnect from "@/lib/mongodb";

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

    const data = await runAssistant(content, user);

    const inserted = await Message.insertMany(
      [
        { conversationId, role: "user", content, clientId },
        { conversationId, role: "assistant", content: data.blocks },
      ],
      { ordered: true, lean: true },
    );

    return NextResponse.json(
      {
        success: true,
        data: { userMessage: inserted[0], assistantMessage: inserted[1] },
      },
      { status: 201 },
    );
  } catch (error) {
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
