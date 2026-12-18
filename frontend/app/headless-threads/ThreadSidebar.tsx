"use client"; // ADDED: client component
// Doc: https://docs.copilotkit.ai/google-adk-js/headless-threads ("List and manage threads with useThreads", ThreadSidebar.tsx), verbatim
import { useThreads } from "@copilotkit/react-core/v2"; // [!code highlight]

export // ADDED: App.tsx uses ThreadSidebar, but the page's ThreadSidebar.tsx does not export it
function ThreadSidebar({
  onSelectThread,
}: {
  onSelectThread: (threadId: string) => void;
}) {
  const { // [!code highlight:6]
    threads,
    isLoading,
    renameThread,
    archiveThread,
    deleteThread,
  } = useThreads({ agentId: "default" });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {threads.map((thread) => (
        <div key={thread.id}>
          <button onClick={() => onSelectThread(thread.id)}>
            {thread.name ?? "New conversation"}
          </button>
          <button onClick={() => renameThread(thread.id, "Renamed")}>
            Rename
          </button>
          <button onClick={() => archiveThread(thread.id)}>
            Archive
          </button>
        </div>
      ))}
    </div>
  );
}
