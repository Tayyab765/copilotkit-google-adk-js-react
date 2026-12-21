// ADDED: dummy, not from the doc (FINDINGS.md #25). The page names a `display_flight` tool and draws the card's
// component tree, but shows neither for ADK JS. bookButton is the page's own "Action handlers" JSON.
import { FunctionTool } from "@google/adk";
import { z } from "zod";

const surfaceId = "flight";

const flightSchema = [
  { id: "root", component: "Card", child: "content" },
  { id: "content", component: "Column", children: ["title", "route", "meta", "bookButton"] },
  { id: "title", component: "Title", text: "Flight Details" },
  { id: "route", component: "Row", justify: "spaceBetween", align: "center", children: ["from", "arrow", "to"] },
  { id: "from", component: "Airport", code: { path: "/origin" } },
  { id: "arrow", component: "Arrow" },
  { id: "to", component: "Airport", code: { path: "/destination" } },
  { id: "meta", component: "Row", justify: "spaceBetween", align: "center", children: ["airline", "price"] },
  { id: "airline", component: "AirlineBadge", name: { path: "/airline" } },
  { id: "price", component: "PriceTag", amount: { path: "/price" } },
  {
    id: "bookButton",
    component: "Button",
    variant: "primary",
    child: "bookButtonLabel",
    action: {
      event: {
        name: "book_flight",
        context: {
          origin: { path: "/origin" },
          destination: { path: "/destination" },
          airline: { path: "/airline" },
          price: { path: "/price" },
        },
      },
    },
  },
  { id: "bookButtonLabel", component: "Text", text: "Book flight" },
];

export const displayFlight = new FunctionTool({
  name: "display_flight",
  description: "Show a flight card. The card is already on screen when this returns; call it once per flight.",
  parameters: z.object({
    origin: z.string(),
    destination: z.string(),
    airline: z.string(),
    price: z.string(),
  }),
  execute: (flight) => ({
    a2ui_operations: [
      { version: "v0.9", createSurface: { surfaceId, catalogId: "flight-catalog" } },
      { version: "v0.9", updateComponents: { surfaceId, components: flightSchema } },
      { version: "v0.9", updateDataModel: { surfaceId, path: "/", value: flight } },
    ],
  }),
});
