"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Cube from "./Cube";
import ShareButton from "./ShareButton";
import Tabs from "./Tabs";
import { applyMoves, formatMove, invertMoves, parseAlg, SOLVED, type Move } from "@/lib/cube";
import type { Pattern } from "@/data/patterns";
import type { MessageKey } from "@/i18n/messages";
import { useLang, useT } from "@/i18n/useLang";
import { sharePath, siteUrl } from "@/lib/site";
import { emitDopa, onDopaChange, useDopa } from "@/lib/dopa";
import { useMarks } from "@/lib/marks";
import { patternShareText } from "@/lib/share";

type Mode = "alg" | "setup";
type Speed = "slow" | "normal" | "fast" | "dopa";

/** Quarter-turn time and the pause after each move, in ms. */
const SPEEDS: Record<Speed, { label: MessageKey; turn: number; pause: number }> = {
  slow: { label: "player.speedSlow", turn: 700, pause: 900 },
  normal: { label: "player.speedNormal", turn: 300, pause: 500 },
  fast: { label: "player.speedFast", turn: 180, pause: 150 },
  // Dopa Mode only: between normal and fast.
  dopa: { label: "player.speedDopa", turn: 240, pause: 320 },
};

const turnTime = (move: Move, turn: number) => turn * (move.amount === 2 ? 2 : 1);

/**
 * Shows one case in 3D with its algorithm and setup.
 * "alg" starts from the case and solves it; "setup" starts solved and builds the case.
 */
export default function CasePlayer({
  pattern,
  showAnswer = true,
  sharePagePath,
}: {
  pattern: Pattern;
  showAnswer?: boolean;
  /** When given, a share button for this page (e.g. "/patterns/oll-1/") sits at the right end of the mode tabs. */
  sharePagePath?: string;
}) {
  const t = useT();
  const lang = useLang();
  const { statusOf } = useMarks();
  const { algMoves, setupMoves, caseState } = useMemo(() => {
    const algMoves = parseAlg(pattern.alg);
    const setupMoves = invertMoves(algMoves);
    return { algMoves, setupMoves, caseState: applyMoves(SOLVED, setupMoves) };
  }, [pattern.alg]);

  const [mode, setMode] = useState<Mode>("alg");
  const [position, setPosition] = useState(0);
  const [speed, setSpeed] = useState<Speed>("slow");
  const [playing, setPlaying] = useState(false);
  /** Where playback started; the first move there plays without waiting. */
  const [playFrom, setPlayFrom] = useState(0);

  const start = mode === "alg" ? caseState : SOLVED;
  const moves = mode === "alg" ? algMoves : setupMoves;
  const done = position >= moves.length;
  const isPlaying = playing && !done;

  // Auto play: after each move finishes turning, pause, then make the next one.
  useEffect(() => {
    if (!isPlaying) return;
    const { turn, pause } = SPEEDS[speed];
    const delay = position === playFrom ? 200 : turnTime(moves[position - 1], turn) + pause;
    const timer = setTimeout(() => setPosition((p) => p + 1), delay);
    return () => clearTimeout(timer);
  }, [isPlaying, position, playFrom, moves, speed]);

  // Dopa Mode: on switching it on, start auto play from the top at the dopa
  // speed (after the opening effect); on switching it off, restore the speed.
  const dopa = useDopa();
  const speedBeforeDopa = useRef<Speed>("slow");
  useEffect(() => {
    if (!showAnswer) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const off = onDopaChange((on) => {
      clearTimeout(timer);
      if (on) {
        setSpeed((s) => {
          if (s !== "dopa") speedBeforeDopa.current = s;
          return "dopa";
        });
        setPlaying(false);
        setPosition(0);
        timer = setTimeout(() => {
          setPlayFrom(0);
          setPlaying(true);
        }, 1200);
      } else {
        setSpeed((s) => (s === "dopa" ? speedBeforeDopa.current : s));
      }
    });
    return () => {
      off();
      clearTimeout(timer);
    };
  }, [showAnswer]);

  // Dopa Mode: celebrate each move once it has finished turning, and the end.
  const lastPosition = useRef(position);
  useEffect(() => {
    const stepped = position === lastPosition.current + 1;
    lastPosition.current = position;
    if (!stepped || !showAnswer) return;
    const move = moves[position - 1];
    const finished = position === moves.length;
    const turned = turnTime(move, SPEEDS[speed].turn);
    // Not cleared on the next step, so quick clicks still get every burst.
    setTimeout(() => emitDopa({ kind: "move", label: formatMove(move) }), turned);
    if (finished) setTimeout(() => emitDopa({ kind: "done" }), turned + 450);
  }, [position, moves, speed, showAnswer]);

  /** Any manual control stops playback first. */
  const go = (to: number) => {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(moves.length, to)));
  };

  const togglePlay = () => {
    if (isPlaying) return setPlaying(false);
    const from = done ? 0 : position;
    setPosition(from);
    setPlayFrom(from);
    setPlaying(true);
  };

  return (
    <div className="flex flex-col gap-3">
      <Cube
        start={start}
        moves={moves}
        position={showAnswer ? position : 0}
        quarterTurnMs={SPEEDS[speed].turn}
      />

      {showAnswer && (
        <>
          <div className="flex items-center justify-between gap-2">
            <Tabs
              options={[
                ["alg", t("player.alg")],
                ["setup", t("player.setup")],
              ]}
              value={mode}
              onChange={(m) => {
                setMode(m);
                go(0);
              }}
            />
            {sharePagePath && (
              <ShareButton
                url={siteUrl(sharePath(sharePagePath, lang))}
                title={patternShareText(lang, pattern.name, statusOf(pattern.id))}
              />
            )}
          </div>

          <p className="text-muted">
            {t(mode === "alg" ? "player.algNote" : "player.setupNote")}
          </p>

          <ol className="flex flex-wrap gap-1.5" aria-label={t("player.steps")}>
            {moves.map((m, i) => (
              <li
                key={i}
                aria-current={i === position - 1 ? "step" : undefined}
                className={`min-w-[2.4em] rounded-md border px-2 py-0.5 text-center font-mono ${
                  i === position - 1
                    ? "border-accent bg-accent font-bold text-white"
                    : i < position
                      ? "border-line bg-surface opacity-40"
                      : i === position
                        ? "border-dashed border-accent bg-surface text-accent"
                        : "border-line bg-surface"
                }`}
              >
                {formatMove(m)}
              </li>
            ))}
          </ol>

          {/* On phones the three step buttons share one row with shortened labels. */}
          <div className="grid grid-cols-[1fr_1fr_1.4fr] gap-2 sm:flex sm:flex-wrap">
            <button className="btn whitespace-nowrap" onClick={() => go(0)} disabled={position === 0}>
              <Responsive short={t("player.toStartShort")} long={t("player.toStartLong")} />
            </button>
            <button
              className="btn whitespace-nowrap"
              onClick={() => go(position - 1)}
              disabled={position === 0}
            >
              <Responsive short={t("player.backShort")} long={t("player.backLong")} />
            </button>
            <button
              className="btn-primary whitespace-nowrap"
              onClick={() => go(position + 1)}
              disabled={done}
            >
              {done ? t("player.end") : t("player.turn", { move: formatMove(moves[position]) })}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button className="btn min-w-[9em]" onClick={togglePlay}>
              {t(isPlaying ? "player.pause" : done ? "player.replay" : "player.play")}
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">{t("player.speed")}</span>
              <Tabs
                options={(Object.keys(SPEEDS) as Speed[])
                  .filter((k) => k !== "dopa" || dopa)
                  .map((k) => [k, t(SPEEDS[k].label)] as const)}
                value={speed}
                onChange={setSpeed}
              />
            </div>
          </div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
            <span>
              {t("player.progress", { position, total: moves.length })}
              {done && t(mode === "alg" ? "player.solved" : "player.built")}
            </span>
            <span className="flex items-center gap-1.5 text-sm">
              <span className="inline-block size-3 rounded-sm bg-accent" /> {t("player.current")}
            </span>
            <span className="flex items-center gap-1.5 text-sm">
              <span className="inline-block size-3 rounded-sm border border-dashed border-accent" /> {t("player.upcoming")}
            </span>
          </p>

          <dl className="rounded-xl border border-line bg-surface p-3">
            <dt className="text-sm text-muted">{t("player.alg")}</dt>
            <dd className="mb-2 font-mono wrap-anywhere">{pattern.alg}</dd>
            <dt className="text-sm text-muted">{t("player.setup")}</dt>
            <dd className="font-mono wrap-anywhere">{setupMoves.map(formatMove).join(" ")}</dd>
          </dl>
        </>
      )}
    </div>
  );
}

/** On phones the step buttons share one row, so they get the shorter label. */
function Responsive({ short, long }: { short: string; long: string }) {
  return (
    <>
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{long}</span>
    </>
  );
}
