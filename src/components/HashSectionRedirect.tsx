"use client";

import { useEffect } from "react";

/** Client redirect so old marketing URLs land on homepage hash sections. */
export function HashSectionRedirect({ hash }: { hash: string }) {
  useEffect(() => {
    const id = hash.replace(/^#/, "");
    window.location.replace(`/#${id}`);
  }, [hash]);

  return (
    <p className="site" style={{ padding: "2rem 0" }}>
      Redirecting…
    </p>
  );
}
