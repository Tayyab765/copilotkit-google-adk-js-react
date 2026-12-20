"use client";
// Doc: generative-ui/components/surfaces "Add a page target" (FeaturedProducts) verbatim, and the
// "When a component fails" provider. The page never defines `Product` or `ProductRow`.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import for the identifiers the page uses
import "@copilotkit/react-core/v2/styles.css";
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "../catalogs/catalog"; // CHANGED: doc "./catalog"; the Catalogs page's app/catalog.tsx lives in the catalogs route

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <GenerativeUISurface
      id="featured"
      ui={shopUI}
      description="The Featured Products row of the home page. When the customer asks to see products here, show them as a ProductGrid with one ProductCard for each product. When they ask for the featured products again, delete this surface."
      components={["ProductGrid", "ProductCard"]}
      fallback={<ProductRow products={products} />}
    />
  );
}

export default function Page() {
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit"
      generativeUI={{
        ui: shopUI,
        errorBoundary: {
          onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
          fallback: ({ retry }) => <button onClick={retry}>Try again</button>,
        },
      }}
    >
      {/* ADDED: mounts the page's FeaturedProducts (the page passes no products) and the setup's chat */}
      <FeaturedProducts products={[]} />
      <CopilotChat agentId="genui-components" />{/* CHANGED: agentId genui-components: the doc names no agent, the quickstart runtime has no "default", and the root quickstart provider (agent="my_agent") otherwise wins; genui-components = the quickstart ADK JS agent with step 2's system prompt (harness/agents-components.ts)*/}
    </CopilotKitProvider>
  );
}
