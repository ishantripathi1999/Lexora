import { NextResponse } from "next/server";
import generateResult from "@/features/write/server/generateResult";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import * as z from "zod";
import dbConnect from "@/lib/mongodb";
import History from "@/models/history.model";
import { inputSchema } from "@/features/write/server/schema";
import { createPrompt } from "@/features/write/server/utils";
import runAssistant from "@/features/assistant/server/runAssistant";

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
    const body = await request.json();
    const { prompt } = body;
    const { id: user } = session.user;

    const data = await runAssistant(prompt, user);

    return NextResponse.json(
      {
        success: true,
        data,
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
        message: "An unexpected error occurred while generating response",
      },
      { status: 500 },
    );
  }
}
