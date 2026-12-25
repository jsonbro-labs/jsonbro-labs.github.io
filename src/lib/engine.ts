// The JSONBro core, compiled to WebAssembly from engine/. It runs while the site is built, for
// the example that is already on the page, and in the browser once somebody changes it.

export interface Repair {
  offset: number;
  length: number;
  line: number;
  column: number;
  serious: boolean;
  message: string;
}
export interface Line {
  text: string;
  tokens: [kind: string, start: number, end: number][];
}
/** The first repairs and lines, as many as the page shows, and how many there are. */
export type Report =
  | { repairCount: number; repairs: Repair[]; text: string; lineCount: number; lines: Line[] }
  | { error: string };

interface Exports {
  memory: WebAssembly.Memory;
  room(length: number): number;
  repair(): number;
  report_at(): number;
}

export function engine(instance: WebAssembly.Instance): (text: string) => Report {
  const { memory, room, repair, report_at } = instance.exports as unknown as Exports;
  return (text) => {
    const bytes = new TextEncoder().encode(text);
    // Both calls can make memory grow, which replaces its buffer: ask for that afterwards.
    const start = room(bytes.length);
    new Uint8Array(memory.buffer, start, bytes.length).set(bytes);
    const length = repair();
    return JSON.parse(new TextDecoder().decode(new Uint8Array(memory.buffer, report_at(), length)));
  };
}
