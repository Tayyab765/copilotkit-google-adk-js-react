// ADDED: dummy, not from the doc (FINDINGS.md #16). The page calls searchOrders(status) in both snippets and
// never defines it: "the signed-in user's orders by status". Sample orders in place of your own API.
const ORDERS = [
  { id: "1001", item: "Trail shoes", status: "open" },
  { id: "1002", item: "Rain jacket", status: "shipped" },
  { id: "1003", item: "Water bottle", status: "shipped" },
  { id: "1004", item: "Backpack", status: "delivered" },
];

export async function searchOrders(status: "open" | "shipped" | "delivered") {
  return ORDERS.filter((order) => order.status === status);
}
