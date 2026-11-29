"use client";

import { useEffect } from "react";

type Props = {
  lang: string;
  dir: "rtl" | "ltr";
};

/**
 * Sets <html lang/dir> for a page whose language differs from the root
 * layout (e.g. the Hebrew landing /il), and restores English on leave so
 * client navigation back to English pages is not left RTL.
 */
export function DocumentLang({ lang, dir }: Props) {
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", dir);
    return () => {
      html.setAttribute("lang", "en");
      html.removeAttribute("dir");
    };
  }, [lang, dir]);
  return null;
}
