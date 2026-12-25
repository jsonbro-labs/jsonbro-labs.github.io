// Draws what the engine reports. The same code writes the page and updates it, so the two
// can't look different.
import type { Line, Repair, Report } from "./engine";

/**
 * Longer inputs get no marks. Safari takes seconds to lay out a copy of a long text without
 * spaces, although the text field itself is fast.
 */
const MOST_MARKED = 50_000;

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (sign) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]!);

const count = (many: number, thing: string) => `${many.toLocaleString("en")} ${thing}${many === 1 ? "" : "s"}`;

const isJson = (text: string) => {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
};

/** The input again, with a mark under everything that was repaired. */
function marks(text: string, repairs: Repair[]): string | null {
  if (text.length > MOST_MARKED) return null;
  let html = "";
  let end = 0;
  const inOrder = repairs.map((repair, at) => ({ ...repair, at }));
  for (const { offset, length, at } of inOrder.sort((a, b) => a.offset - b.offset)) {
    if (offset < end) continue;
    html += escape(text.slice(end, offset));
    end = offset + length;
    html += `<mark data-mark="${at}">${escape(text.slice(offset, end))}</mark>`;
  }
  // A last line break takes up no room unless something follows it.
  return `${html}${escape(text.slice(end))}\u200b`;
}

function line({ text, tokens }: Line): string {
  let html = "";
  let end = 0;
  for (const [kind, from, to] of tokens) {
    html += `${escape(text.slice(end, from))}<span class="${kind}">${escape(text.slice(from, to))}</span>`;
    end = to;
  }
  return html + escape(text.slice(end));
}

const list = (repairs: Repair[]) =>
  repairs
    .map(
      ({ line, column, message, serious }, at) =>
        `<li><button type="button" data-repair="${at}"${serious ? ' class="serious"' : ""}><span>${line}:${column}</span> ${escape(message)}</button></li>`,
    )
    .join("");

export interface Drawing {
  /** Null if the text is too long for them. */
  marks: string | null;
  output: string;
  /** All of the output, to copy. */
  text: string;
  repairs: string;
  status: string;
}

export function draw(text: string, report: Report): Drawing {
  if ("error" in report) return { marks: marks(text, []), output: "", text: "", repairs: "", status: report.error };
  const { repairCount, repairs, text: formatted, lineCount, lines } = report;
  const more = lineCount - lines.length;
  return {
    marks: marks(text, repairs),
    output: lines.map(line).join("\n") + (more > 0 ? `\n\n… and ${count(more, "more line")}` : ""),
    text: formatted,
    repairs: list(repairs),
    // The engine doesn't report the smallest repairs, so no report doesn't mean valid.
    status: repairCount
      ? count(repairCount, "repair") + (repairCount > repairs.length ? `. These are the first ${repairs.length}.` : "")
      : isJson(text)
        ? "Valid JSON. Nothing to repair."
        : "Repaired, but too small to list, such as a trailing comma.",
  };
}

export const SAMPLES = [
  {
    name: "From Python",
    text: `{'order': 4021, 'paid': True, 'coupon': None,\n 'items': ['KB-8871', 'MS-2140',]}`,
  },
  {
    name: "With comments",
    text: `// Local settings\n{\n  port: 8080, // same as staging\n  hosts: ["localhost" "127.0.0.1"]\n  debug: false,\n}`,
  },
  {
    name: "Cut off",
    text: `{"at":"2026-08-15T06:00:01Z","level":"error","event":"payment.failed","details":{"order":4021,"reason":"card decl`,
  },
  {
    name: "Long numbers",
    text: `{id: 9007199254740993123, limit: 1e400}`,
  },
];
