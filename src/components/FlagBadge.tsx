"use client";

import React, { useState } from "react";

export function FlagBadge({
  iso,
  country,
  size = "md",
}: {
  iso: string;
  country: string;
  size?: "sm" | "md" | "lg";
}) {
  const [failed, setFailed] = useState(false);
  const dims =
    size === "sm"
      ? "w-5 h-3.5"
      : size === "lg"
      ? "w-9 h-6"
      : "w-7 h-5";

  if (failed) {
    return (
      <span
        className={`${dims} inline-flex items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)]`}
        title={country}
      >
        {iso.toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`https://flagcdn.com/w80/${iso.toLowerCase()}.png`}
      alt={`${country} flag`}
      onError={() => setFailed(true)}
      className={`${dims} rounded-[4px] object-cover border border-[var(--border-hairline)] shrink-0`}
    />
  );
}
