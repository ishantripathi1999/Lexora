import AssistantMark from "@/components/common/AssistantMark";
import ChatBox from "@/features/assistant/components/ChatBox";
import type { MessageResponse } from "@/features/assistant/types";
import dbConnect from "@/lib/mongodb";
import Conversation from "@/models/conversation.model";
import Message from "@/models/message.model";
import { getSession } from "@/utils/getSession";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export default async function AssistantPage() {
  await connection();
  const session = await getSession();
  const user = session?.user?.id;

  if (!user) {
    redirect("/signin");
  }

  await dbConnect();

  const userInitial =
    session?.user?.name?.trim().charAt(0).toUpperCase() ?? "!";

  const conversations = await Conversation.find({ user }).lean();

  const conversation = conversations[0]
    ? conversations[0]
    : (await Conversation.create({ user })).toObject();
  const conversationId = conversation._id.toString();

  const messages = await Message.find({ conversationId })
    .sort({ createdAt: 1, _id: 1 })
    .lean();

  const messagesData: MessageResponse[] = messages.map((msg) => ({
    id: msg._id.toString(),
    conversationId: msg.conversationId.toString(),
    role: msg.role,
    content: msg.content,
    createdAt: msg.createdAt.toISOString(),
  }));

  return (
    <main className="h-[calc(100dvh-2.5rem)] min-h-[650px] px-3 pb-3 sm:px-5 sm:pb-5">
      <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-border/80 bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklch,var(--primary)_7%,transparent),transparent_45%),linear-gradient(145deg,color-mix(in_oklch,var(--card),var(--background)_20%),var(--background))] shadow-[0_24px_70px_rgba(0,0,0,0.14)]">
        <header className="flex items-center justify-between gap-4 border-b border-border/80 bg-background/55 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <AssistantMark />
            <div className="min-w-0">
              <h1 className="truncate font-heading text-[18px] font-semibold tracking-[-0.3px] text-foreground sm:text-[20px]">
                Lexora Assistant
              </h1>
              <p className="truncate text-[12px] text-muted-foreground sm:text-[13px]">
                Ask about your saved documents and writing history
              </p>
            </div>
          </div>
        </header>
        <ChatBox
          conversationId={conversationId}
          messagesData={messagesData}
          userInitial={userInitial}
        />
      </section>
    </main>
  );
}
