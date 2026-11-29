import { COMPONENT_CATEGORIES, categoryId } from "../ComponentGallery";
import { REACT_COMPONENT_SOURCES } from "../inspection/react-component-sources";

export function ComponentIndex() {
  const links = (
    <ul className="space-y-3">
      {COMPONENT_CATEGORIES.map(({ title, examples }) => (
        <li key={title}>
          <a
            className="font-medium hover:underline"
            href={`#${categoryId(title)}`}
          >
            {title}
          </a>
          <ul className="mt-1 space-y-1 text-muted">
            {examples.map(([slug]) => (
              <li key={slug}>
                <a
                  className="inline-flex min-h-6 items-center hover:text-foreground hover:underline"
                  href={`#example-${slug}`}
                >
                  {REACT_COMPONENT_SOURCES[slug].name}
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );

  return (
    <nav
      aria-label="Component index"
      className="component-index min-w-0 text-sm @min-[72rem]:sticky @min-[72rem]:top-4"
    >
      <details className="rounded-xl border border-separator bg-surface px-4 @min-[72rem]:hidden">
        <summary className="cursor-pointer py-3 font-medium">
          Component index
        </summary>
        <div className="studio-scrollbar scrollbar max-h-64 overflow-y-auto overscroll-contain pb-4">
          {links}
        </div>
      </details>
      <div className="studio-scrollbar scrollbar hidden max-h-[90dvh] overflow-y-auto overscroll-contain @min-[72rem]:block">
        <p className="mb-4 font-semibold">Component index</p>
        {links}
      </div>
    </nav>
  );
}
