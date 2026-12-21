// ADDED: dummy, not from the doc (FINDINGS.md #25). The page's "Declare the component definitions" step has no code.
// The five names and DynString ("a string or a { path } object") come from the page's prose.
import type { CatalogDefinitions } from "@copilotkit/a2ui-renderer";
import { z } from "zod/v3"; // the renderer reads zod v3 schemas; "zod" installs v4

const DynString = z.union([z.string(), z.object({ path: z.string() })]);

export const definitions = {
  Title: { description: "Card heading.", props: z.object({ text: DynString }) },
  Airport: { description: "Airport code.", props: z.object({ code: DynString }) },
  Arrow: { description: "Arrow between two airports.", props: z.object({}) },
  AirlineBadge: { description: "Airline name.", props: z.object({ name: DynString }) },
  PriceTag: { description: "Price.", props: z.object({ amount: DynString }) },
} as unknown as CatalogDefinitions; // cast: comparing the two installed zod v3 type copies hangs tsc
