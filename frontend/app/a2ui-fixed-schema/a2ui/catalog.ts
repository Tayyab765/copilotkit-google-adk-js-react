"use client";
// ADDED: dummy, not from the doc (FINDINGS.md #25). The page's "Wire the catalog" step has no code, only
// the createCatalog(..., { includeBasicCatalog: true }) call in its prose. The catalogId is made up.
import { createCatalog } from "@copilotkit/a2ui-renderer";
import { definitions } from "./definitions";
import { renderers } from "./renderers";

export const catalog = createCatalog(definitions, renderers, {
  catalogId: "flight-catalog",
  includeBasicCatalog: true,
});
