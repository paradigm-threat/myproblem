"use client";

import { useEffect } from "react";

/** Client redirect to a path + optional hash (old marketing URLs). */
export function HashSectionRedirect({
  hash,
  path = "/",
}: {
  hash: string;
  path?: string;
}) {
  useEffect(() => {
    const id = hash.replace(/^#/, "");
    const base = path.endsWith("/") && path !== "/" ? path.slice(0, -1) : path;
    window.location.replace(id ? `${base}#${id}` : base);
  }, [hash, path]);

  return (
    <p className="site" style={{ padding: "2rem 0" }}>
      Redirecting…
    </p>
  );
}
