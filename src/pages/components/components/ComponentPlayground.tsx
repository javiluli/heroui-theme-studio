import { useId, useState, type ReactNode } from "react";
import { Button } from "@heroui/react";
import { Settings2 } from "lucide-react";
import {
  REACT_COMPONENT_SOURCES,
  type ReactComponentSlug,
} from "../inspection/react-component-sources";

export function ComponentPlayground({
  slug,
  children,
}: {
  slug: ReactComponentSlug;
  children: ReactNode;
}) {
  const entry = REACT_COMPONENT_SOURCES[slug];

  return (
    <section
      id={`example-${slug}`}
      tabIndex={-1}
      aria-labelledby={`example-${slug}-title`}
      className="@container/example min-w-0"
    >
      <h3 id={`example-${slug}-title`} className="mb-2 font-semibold">
        {entry.name}
      </h3>
      <div className="min-w-0 rounded-2xl bg-border/60 p-2 text-foreground">
        <div className="example-stage grid min-w-0 grid-cols-1 rounded-xl bg-background p-3">
          {children}
        </div>
        <details className="px-3 text-sm">
          <summary className="cursor-pointer py-2">Theme variables</summary>
          {entry.tokens.length > 0 ? (
            <ul className="flex flex-wrap gap-x-4 gap-y-1 pb-3 text-xs">
              {entry.tokens.map((token) => (
                <li key={token}>
                  <code className="wrap-anywhere">{token}</code>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pb-3 text-xs text-muted">
              This example inherits theme styles from its surroundings.
            </p>
          )}
        </details>
      </div>
    </section>
  );
}

export function PlaygroundControls({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <Button
        className="col-span-full justify-self-end"
        size="sm"
        variant={open ? "tertiary" : "ghost"}
        isIconOnly
        aria-label="Example settings"
        aria-expanded={open}
        aria-controls={id}
        onPress={() => setOpen((value) => !value)}
      >
        <Settings2 aria-hidden="true" />
      </Button>
      <div
        id={id}
        className="example-settings min-w-0 self-start overflow-clip"
        data-open={open || undefined}
        inert={!open}
      >
        <div className="example-settings-content grid gap-3 px-1 py-2">
          {children}
        </div>
      </div>
    </>
  );
}

export function PlaygroundPreview({ children }: { children: ReactNode }) {
  return (
    <div className="example-preview flex min-h-24 min-w-0 flex-wrap items-center justify-center gap-3 py-3">
      {children}
    </div>
  );
}
