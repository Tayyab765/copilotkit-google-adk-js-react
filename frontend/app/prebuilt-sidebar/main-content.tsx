// ADDED: "`<MainContent />` and `<Suggestions />` are demo components" the page never shows. Stand-in.
"use client";

export function MainContent() {
  return (
    <main className="h-screen w-full overflow-y-auto">
      <div className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="mb-3 text-3xl font-semibold tracking-tight">Sidebar demo</h1>
        <p className="max-w-lg text-base leading-relaxed text-gray-500">
          This page&apos;s own content. The prebuilt <code>&lt;CopilotSidebar /&gt;</code> renders beside it.
        </p>
      </div>
    </main>
  );
}
