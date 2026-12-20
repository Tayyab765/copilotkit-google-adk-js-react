// CHANGED: this page's doc code does not compile as published (see FINDINGS.md), and in `next dev` one
// compile error breaks every route of the app. The doc's code, verbatim, is in ./_doc/ (not routed, not
// built); this stub keeps the other pages reachable. The page is ❌ and is not filmed.
export default function Page() {
  return <p>Not buildable from the doc as published: see _doc/ and FINDINGS.md.</p>;
}
