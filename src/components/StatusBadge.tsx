import type { ReleaseStatus } from "@/data/products";

export function StatusBadge({
  status,
  version,
}: {
  status: ReleaseStatus;
  version?: string;
}) {
  const styleMap: Record<
    ReleaseStatus,
    { badge: string; dot: string }
  > = {
    Released: {
      badge: "bg-status-released-bg text-status-released",
      dot: "bg-status-released",
    },
    Beta: {
      badge: "bg-status-beta-bg text-status-beta",
      dot: "bg-status-beta",
    },
    "In Development": {
      badge: "bg-status-dev-bg text-status-dev",
      dot: "bg-status-dev",
    },
    Research: {
      badge: "bg-subtle text-ink-secondary",
      dot: "bg-ink-muted",
    },
    Archived: {
      badge: "bg-subtle text-ink-muted",
      dot: "bg-ink-muted",
    },
  };

  const { badge, dot } = styleMap[status];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-border/70 px-3 py-1 text-[13px] font-semibold backdrop-blur-md ${badge}`}
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
      <span>{status}</span>
      {version && (
        <span className="font-mono text-[13px] font-semibold">({version})</span>
      )}
    </span>
  );
}
