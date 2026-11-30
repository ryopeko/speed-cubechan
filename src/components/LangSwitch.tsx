"use client";

import { useEffect } from "react";
import { GlobeIcon } from "@/components/HeaderIcons";
import { LANG_PENDING_ATTR } from "@/i18n/lang";
import { LANGS } from "@/i18n/messages";
import { setLang, useLang, useT } from "@/i18n/useLang";

/** A globe button in the header that switches to the other language. Also shows the page once it is in the picked language. */
export default function LangSwitch() {
  const lang = useLang();
  const t = useT();
  const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
  // The label is written in the language it switches to.
  const label = t("lang.switch");

  // Hydration renders English; this runs again after the re-render in the
  // picked language, which is when the page can be shown.
  useEffect(() => {
    if (document.documentElement.lang === lang) document.documentElement.removeAttribute(LANG_PENDING_ATTR);
  }, [lang]);

  return (
    <button
      type="button"
      lang={next}
      aria-label={label}
      title={label}
      onClick={() => setLang(next)}
      className="grid size-9 cursor-pointer place-items-center rounded-lg text-muted hover:bg-line/40 hover:text-ink"
    >
      <GlobeIcon />
    </button>
  );
}
