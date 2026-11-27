import { cn } from "cn";

type Status = "draft" | "scheduled" | "published" | "archived";

const STATUS_CLASS: Record<Status, string> = {
  draft: "border-[#FF8A5C]/40 bg-[#FF8A5C]/15 text-[#A8431B]",
  scheduled: "border-[#FFD84D]/60 bg-[#FFD84D]/40 text-[#7A5A00]",
  published: "border-[#132B3F] bg-[#132B3F] text-[#FFF4DE]",
  archived: "border-[#132B3F]/15 bg-[#132B3F]/8 text-[#132B3F]/60",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.68rem] font-bold tracking-[0.12em] uppercase",
        STATUS_CLASS[status],
      )}
    >
      {status}
    </span>
  );
}
