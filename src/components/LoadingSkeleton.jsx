import React from "react";

export default function LoadingSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="h-10 bg-gray-200 animate-pulse rounded"></div>
      ))}
    </div>
  );
}
