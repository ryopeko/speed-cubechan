import { translate, type Lang } from "@/i18n/messages";
import type { MarkStatus } from "./marks";

/** The hashtags a post to X gets, in the language of the page. */
export const HASHTAGS: Record<Lang, readonly string[]> = {
  ja: ["スピードキューブ", "キューブ", "ルービックキューブ"],
  en: ["speedcubing", "cubing", "rubikscube"],
};

/** The text of a post: `text`, then the hashtags on a line of their own. */
export const postText = (lang: Lang, text: string) =>
  `${text}\n${HASHTAGS[lang].map((tag) => `#${tag}`).join(" ")}`;

/** The X page that starts a post of `text` (with the hashtags) linking to `url`. */
export const xPostUrl = (lang: Lang, text: string, url: string) =>
  `https://x.com/intent/post?text=${encodeURIComponent(postText(lang, text))}&url=${encodeURIComponent(url)}`;

/** The text of a post sharing a pattern page, saying so when it is being practiced or learned. */
export function patternShareText(lang: Lang, name: string, status: MarkStatus): string {
  const key =
    status === "learned" ? "pattern.shareLearned" : status === "practicing" ? "pattern.sharePracticing" : "pattern.title";
  return translate(lang, key, { name });
}
