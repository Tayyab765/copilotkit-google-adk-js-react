// ADDED: the ADK JS Fixed Schema page ("Not available for ADK JS yet") names this file but shows no code for it.
// Copied from the showcase a2ui-fixed-schema demo, as the same page shows it for other integrations.
import * as React from "react";

/**
 * ShadCN-style Separator primitive (inline-cloned for this demo).
 * Plain Tailwind classes; uses a div instead of Radix to keep dependencies minimal.
 */
export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function Separator({
  className = "",
  orientation = "horizontal",
  ...props
}: SeparatorProps) {
  const orientationClasses =
    orientation === "horizontal" ? "h-px w-full" : "h-full w-px";
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={`shrink-0 bg-neutral-200 ${orientationClasses} ${className}`}
      {...props}
    />
  );
}
