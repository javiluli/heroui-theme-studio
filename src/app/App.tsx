import {
  lazy,
  Suspense,
  useState,
  useEffect,
  type MouseEvent,
} from "react";
import { EditorPanel } from "../features/theme/components/EditorPanel";
import { ExportPanel } from "../features/theme/components/ExportPanel";
import { ImportCssPanel } from "../features/theme/components/ImportCssPanel";
import { exportThemeCss } from "../features/theme/export-css";
import { useThemeEditor } from "../features/theme/useThemeEditor";
import { StudioHeader, views, type StudioPage } from "./StudioHeader";
import { ViewLoadBoundary } from "./ViewLoadBoundary";

const ComponentsPage = lazy(() => import("../pages/components/ComponentsPage"));
const NativePage = lazy(() => import("../pages/native/NativePage"));

function currentPage(): StudioPage {
  const view = new URLSearchParams(window.location.search).get("view");
  return views.find(({ id }) => id === view)?.id ?? "components";
}

export function App() {
  const editor = useThemeEditor();
  const [page, setPage] = useState(currentPage);
  const [dialog, setDialog] = useState<"import" | "export" | null>(null);
  const platform = page === "native" ? "native" : "web";

  useEffect(() => {
    const onBack = () => setPage(currentPage());
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);

  function navigate(event: MouseEvent<HTMLAnchorElement>, next: StudioPage) {
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    if (page === next) return;
    window.history.pushState(null, "", event.currentTarget.href);
    setPage(next);
    window.scrollTo(0, 0);
  }

  const panel = (
    <EditorPanel
      platform={platform}
      editor={editor}
      onImportCss={() => setDialog("import")}
    />
  );

  return (
    <div className="grid min-h-dvh grid-cols-1 content-start bg-background text-foreground">
      <a
        href="#main-content"
        className="fixed top-2 left-2 z-50 -translate-y-[150%] rounded-(--radius) bg-surface p-3 focus:translate-y-0"
      >
        Skip to preview
      </a>
      <StudioHeader
        page={page}
        onNavigate={navigate}
        onExport={() => setDialog("export")}
      />
      <div className="@container">
        <ViewLoadBoundary
          key={page}
          fallback={
            <p className="p-4" role="alert">
              Could not load the preview. Reload the page to retry.
            </p>
          }
        >
          <Suspense
            fallback={
              <p className="p-4 text-sm text-muted" role="status">
                Loading preview…
              </p>
            }
          >
            {page === "components" && <ComponentsPage editor={panel} />}
            {page === "native" && (
              <NativePage
                editor={panel}
                theme={editor.theme}
                mode={editor.mode}
              />
            )}
          </Suspense>
        </ViewLoadBoundary>
      </div>
      {dialog === "export" && (
        <ExportPanel
          css={exportThemeCss(editor.theme, platform)}
          platform={platform}
          isOpen
          onClose={() => setDialog(null)}
        />
      )}
      {dialog === "import" && (
        <ImportCssPanel
          platform={platform}
          onApply={editor.importTheme}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
}
