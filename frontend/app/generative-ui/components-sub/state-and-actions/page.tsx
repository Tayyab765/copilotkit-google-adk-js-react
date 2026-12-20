"use client";
// Doc: generative-ui/components/state-and-actions, CartState and CartActions, verbatim. The page never
// defines `Cart` or where `cart` comes from ("give the state its value from your app").
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { useGenerativeUIState, useGenerativeUIFunction } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "./catalog";

function CartState({ cart }: { cart: Cart }) {
  useGenerativeUIState(shopUI, "cart", { items: cart.items });
  return null;
}

function CartActions({ cart }: { cart: Cart }) {
  useGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
    cart.addItem(productId, quantity);
    return { added: productId };
  });
  return null;
}

// ADDED: mounts the page's components in the provider of the Catalogs page, with the chat of the
// Components and surfaces setup (step 3). The page gives no cart to pass.
export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="my_agent" /* CHANGED: agentId my_agent, the quickstart ADK JS agent ("Already have CopilotKit running? Do step 3 only. Your runtime needs no change."); the doc provider names no agent and this runtime has no "default" */ generativeUI={{ ui: shopUI }}>
      <CartState />
      <CartActions />
      <CopilotChat />
    </CopilotKitProvider>
  );
}
