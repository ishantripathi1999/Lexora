import dbConnect from "@/lib/mongodb";
import { getSession } from "@/utils/getSession";
import { connection } from "next/server";
import History from "@/models/history.model";
import HistoryClient from "@/features/history/components/HistoryClient";
import { formatDate } from "@/utils/formatDate";
import { redirect } from "next/navigation";
import type { HistoryItem } from "@/features/history/types";

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ openHistoryId: string | undefined }>;
}) {
  await connection();
  const session = await getSession();
  const user = session?.user?.id;

  if (!user) {
    redirect("/signin");
  }

  const resolvedParams = await searchParams;

  const openHistoryId = resolvedParams.openHistoryId || "";

  await dbConnect();
  const history = await History.find({ user }).sort({ createdAt: -1 }).lean();

  const historyData = history.map((item) => ({
    id: item._id.toString(),
    title: item.title,
    original: item.original,
    response: item.response,
    operation: item.operation,
    date: formatDate(item.createdAt, "time"),
  }));

  let openHistoryData = historyData.find((his) => his.id === openHistoryId);
  let openHistory = true;
  if (!openHistoryData) {
    openHistoryData = {
      id: "",
      title: "",
      operation: "summarize",
      date: "",
      original: "",
      response: "",
    };
    openHistory = false;
  }

  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <header className="mb-7">
        <p className="mb-2 text-[13px] text-muted-foreground">Your activity</p>
        <h1 className="mb-[7px] font-heading text-[30px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
          History
        </h1>
        <p className="text-[15px] text-muted-foreground">
          A record of the ideas you have worked through.
        </p>
      </header>
      <HistoryClient
        key={openHistoryId}
        history={historyData}
        openHistoryData={openHistoryData}
        openHistory={openHistory}
      />
    </div>
  );
}
