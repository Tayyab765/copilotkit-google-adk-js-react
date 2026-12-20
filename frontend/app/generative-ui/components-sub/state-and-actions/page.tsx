"use client";
import { useState } from "react"; // ADDED: for the small cart
// Doc: generative-ui/components/state-and-actions, CartState and CartActions, verbatim. ADDED: the `Cart` type
// and a small cart in the page's state (the page never defines them: "give the state its value from your app").
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { useGenerativeUIState, useGenerativeUIFunction } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "./catalog";

type Cart = { items: { productId: string; quantity: number }[]; addItem: (id: string, q: number) => void }; // ADDED: never defined on the page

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
// Components and surfaces setup (step 3). ADDED: the cart passed to them (the page gives none).
export default function Page() {
  const [items, setItems] = useState<Cart["items"]>([]); // ADDED: a small cart
  const cart: Cart = {
    items,
    addItem: (productId, quantity) =>
      setItems((prev) => {
        const hit = prev.find((i) => i.productId === productId);
        return hit ? prev.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i)) : [...prev, { productId, quantity }];
      }),
  };
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: shopUI }}>
      <CartState cart={cart} />
      <CartActions cart={cart} />
      <CopilotChat agentId="genui-components" />{/* CHANGED: agentId genui-components: the doc names no agent, the quickstart runtime has no "default", and the root quickstart provider (agent="my_agent") otherwise wins; genui-components = the quickstart ADK JS agent with step 2's system prompt (harness/agents-components.ts)*/}
    </CopilotKitProvider>
  );
}
