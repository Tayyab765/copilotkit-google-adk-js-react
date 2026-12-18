// CHANGED: agent names the guide pages use but no doc step registers with the quickstart runtime
// (app/api/copilotkit/[[...slug]]/route.ts). One spread per page group; each group file lists its
// agents and the doc page they come from.
import type { AbstractAgent } from "@ag-ui/client";
import { harnessAgents as ga } from "./agents-a";
import { harnessAgents as gb } from "./agents-b";
import { harnessAgents as gc } from "./agents-c";

export const harnessAgents: Record<string, AbstractAgent> = { ...ga, ...gb, ...gc };
