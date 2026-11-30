const styles = {
  pending: { label: "Saved locally", classes: "bg-warning-soft text-warning-ink" },
  confirmed: { label: "Confirmed", classes: "bg-success-soft text-success-ink" },
  cancelled: { label: "Cancelled", classes: "bg-danger-soft text-danger-ink" },
  completed: { label: "Completed", classes: "bg-surface-muted text-foreground-muted" },
};

export default function StatusBadge({ status }) {
  const { label, classes } = styles[status] ?? styles.completed;
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold ${classes}`}>
      {label}
    </span>
  );
}
