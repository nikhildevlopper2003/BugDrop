import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Zap, Settings2, Sparkles } from "lucide-react";

const severityIcon = {
  LOW: Zap,
  MEDIUM: Settings2,
  HIGH: Sparkles,
  CRITICAL: Sparkles,
};

export default function BugCard({ bug, isOwner, onDelete }) {
  const Icon = severityIcon[bug.severity] || Zap;

  return (
    <Card className="group shadow-zinc-950/5">
      <CardHeader className="pb-3 text-center">
        <CardDecorator>
          <Icon className="size-6" aria-hidden />
        </CardDecorator>

        <h3 className="mt-6 font-medium">{bug.title}</h3>
      </CardHeader>

      <CardContent className="text-center space-y-2">
        <p className="text-sm text-muted-foreground">
          {bug.description}
        </p>

        <p className="text-xs">
          Severity: <span className="font-medium">{bug.severity}</span>
        </p>

        <p className="text-xs text-muted-foreground">
          Reported by {bug.createdBy?.name}
        </p>

        {isOwner && (
          <button
            onClick={() => onDelete(bug._id)}
            className="mt-2 text-xs text-red-500 hover:underline"
          >
            Delete
          </button>
        )}
      </CardContent>
    </Card>
  );
}

/* SAME decorator you provided */
const CardDecorator = ({ children }) => (
  <div className="mask-radial-from-40% mask-radial-to-60% relative mx-auto size-36 duration-200
    [--color-border:color-mix(in_oklab,var(--color-zinc-950)10%,transparent)]
    group-hover:[--color-border:color-mix(in_oklab,var(--color-zinc-950)20%,transparent)]
    dark:[--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)]
    dark:group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
    
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),
      linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)]
      bg-[size:24px_24px] dark:opacity-50"
    />

    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t">
      {children}
    </div>
  </div>
);
