// ADDED: the Fixed Schema page ("Not available for ADK JS yet") describes the agent ("The agent's
// `display_flight` tool receives data from the primary LLM (origin / destination / airline / price)" and
// "returns an operations container with createSurface + updateComponents + updateDataModel") but shows no
// ADK JS agent or tool. This is that agent in ADK JS, on the quickstart's model. The schema
// (flight_schema.json) is the card tree the page draws under "Compositional schemas", from the showcase demo.
import { Agent, FunctionTool } from "@google/adk";
import { z } from "zod";
import flightSchema from "./flight_schema.json";

const CATALOG_ID = "copilotkit://flight-fixed-catalog"; // the catalogId of ../a2ui/catalog.ts
const SURFACE_ID = "flight-fixed-schema";

const displayFlight = new FunctionTool({
  name: "display_flight",
  description: "Show a flight card for the given trip.",
  parameters: z.object({
    origin: z.string().describe("Origin airport code, e.g. 'SFO'"),
    destination: z.string().describe("Destination airport code, e.g. 'JFK'"),
    airline: z.string().describe("Airline name, e.g. 'United'"),
    price: z.string().describe("Price string, e.g. '$289'"),
  }),
  execute: ({ origin, destination, airline, price }) =>
    JSON.stringify({
      a2ui_operations: [
        { version: "v0.9", createSurface: { surfaceId: SURFACE_ID, catalogId: CATALOG_ID } },
        { version: "v0.9", updateComponents: { surfaceId: SURFACE_ID, components: flightSchema } },
        {
          version: "v0.9",
          updateDataModel: { surfaceId: SURFACE_ID, path: "/", value: { origin, destination, airline, price } },
        },
      ],
    }),
});

export const flightAgent = new Agent({
  name: "a2ui_fixed_assistant",
  model: "gemini-3.8-flash",
  instruction:
    "You help users find flights. When asked about a flight, call display_flight with origin (3-letter code), " +
    "destination (3-letter code), airline, and price (e.g. '$289'). Keep any chat reply to one short sentence.",
  tools: [displayFlight],
});
