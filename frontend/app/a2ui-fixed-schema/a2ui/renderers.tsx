"use client";
// ADDED: dummy, not from the doc (FINDINGS.md #25). The page's "Implement the React renderers" step has no code.
import type { CatalogRenderers } from "@copilotkit/a2ui-renderer";
import type { definitions } from "./definitions";

const s = (v: unknown) => (typeof v === "string" ? v : ""); // the s() helper the page describes

export const renderers: CatalogRenderers<typeof definitions> = {
  Title: ({ props }) => <h3 className="text-lg font-semibold">{s(props.text)}</h3>,
  Airport: ({ props }) => <span className="font-mono text-2xl font-semibold">{s(props.code)}</span>,
  Arrow: () => <span className="px-3 text-2xl">→</span>,
  AirlineBadge: ({ props }) => <span className="rounded-full border px-3 py-1 text-sm">{s(props.name)}</span>,
  PriceTag: ({ props }) => <span className="text-lg font-semibold">{s(props.amount)}</span>,
};
