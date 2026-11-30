"use client";

import Link from "next/link";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/useLang";

/** A header link shown as an icon. The text goes to the screen reader label and the tooltip. */
export default function NavIcon({ href, k, children }: { href: string; k: MessageKey; children: React.ReactNode }) {
  const label = useT()(k);
  return (
    <Link href={href} aria-label={label} title={label} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-line/40 hover:text-ink">
      {children}
    </Link>
  );
}
