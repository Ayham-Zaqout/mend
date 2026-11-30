export default function EmptyState({ icon: Icon, title, description, children, className = "" }) {
  return (
    <div className={`flex flex-col items-center gap-2 px-6 py-12 text-center ${className}`}>
      {Icon && (
        <div className="mb-1 grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
          <Icon size={22} aria-hidden="true" />
        </div>
      )}
      <p className="text-base font-bold text-foreground">{title}</p>
      {description && <p className="max-w-sm text-sm text-foreground-muted">{description}</p>}
      {children && <div className="mt-3 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}
