import { Button, Link } from "@heroui/react";
import { Code2, Github } from "lucide-react";
import type { MouseEvent } from "react";
import { HeroUILogo } from "../components/HeroUILogo";

export const views = [
  { id: "components", label: "Components" },
  { id: "native", label: "Native" },
] as const;

export type StudioPage = (typeof views)[number]["id"];

export function StudioHeader({
  page,
  onNavigate,
  onExport,
}: {
  page: StudioPage;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, page: StudioPage) => void;
  onExport: () => void;
}) {
  const docsPlatform = page === "native" ? "native" : "react";

  return (
    <header className="border-b border-separator">
      <div className="mx-auto flex max-w-studio flex-wrap items-center justify-between gap-x-5 gap-y-3 p-4">
        <div>
          <p className="font-semibold">HeroUI Theme Studio</p>
          <p className="text-xs text-muted">
            Unofficial theme generator for HeroUI v3
          </p>
        </div>
        <nav className="studio-nav flex flex-wrap gap-1" aria-label="Preview">
          {views.map(({ id, label }) => (
            <a
              key={id}
              href={`?view=${id}`}
              aria-current={page === id ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-(--radius) px-3 text-sm font-medium hover:bg-surface aria-[current=page]:bg-default aria-[current=page]:text-default-foreground"
              onClick={(event) => onNavigate(event, id)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-1">
          <Link
            className="grid size-10 place-items-center"
            href="https://github.com/javiluli/heroui-theme-studio"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
          >
            <Github size={17} aria-hidden="true" />
          </Link>
          <Link
            className="grid size-10 place-items-center"
            href={`https://heroui.com/en/docs/${docsPlatform}/components`}
            target="_blank"
            rel="noreferrer"
            aria-label="HeroUI documentation"
          >
            <HeroUILogo />
          </Link>
          <Button variant="primary" onPress={onExport} aria-haspopup="dialog">
            <Code2 size={17} aria-hidden="true" /> Export CSS
          </Button>
        </div>
      </div>
    </header>
  );
}
