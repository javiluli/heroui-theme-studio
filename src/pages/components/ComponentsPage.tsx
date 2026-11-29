import type { ReactNode } from "react";
import ComponentGallery from "./ComponentGallery";
import { ComponentIndex } from "./components/ComponentIndex";

export default function ComponentsPage({ editor }: { editor: ReactNode }) {
  return (
    <div className="studio-grid catalog-grid mx-auto grid max-w-studio grid-cols-1 items-start gap-5 p-4">
      {editor}
      <ComponentIndex />
      <main id="main-content" tabIndex={-1} className="catalog-main min-w-0">
        <h1 className="sr-only">Components</h1>
        <ComponentGallery />
      </main>
    </div>
  );
}
