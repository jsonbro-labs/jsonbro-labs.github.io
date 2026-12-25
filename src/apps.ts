// What the pages of the three apps say. Everything here is from their READMEs.
import guiHistory from "./assets/shots/gui-history.webp";
import guiThemes from "./assets/shots/gui-themes.webp";
import tuiHistory from "./assets/shots/tui-history.webp";
import tuiThemes from "./assets/shots/tui-themes.webp";
import vscodeSidebar from "./assets/shots/vscode-sidebar.webp";
import type { SHOTS } from "./shots";

interface App {
  /** The title of the page: what comes before the highlighted word, and the word. */
  title: [string, string];
  description: string;
  lead: string;
  format: string;
  picture: string;
  compare: string;
  more: {
    title: [string, string];
    text: string;
    shot?: { src: ImageMetadata; alt: string; bare?: boolean };
    commands?: { label: string; code: string }[];
  }[];
  /** Keys pressed together have a space between them, and "|" is between alternatives. */
  keys: { note?: string; columns: string[]; rows: [what: string, ...keys: string[]][] };
}

export const APPS: Record<keyof typeof SHOTS, App> = {
  vscode: {
    title: ["JSON in your", "editor"],
    description: "JSONBro for VS Code formats, draws and compares JSON inside your editor, and repairs it when it’s broken.",
    lead: "Your editor tells you it’s invalid and stops there. JSONBro repairs it, shows you what it repaired, and gets out of the way.",
    format:
      "Paste on the left, read on the right. Repairs are listed above the output, and clicking one takes you to its line. Search in keys only, values only, or both.",
    picture:
      "The same document as a tree or a graph. Walk it with the arrow keys, fold what you don’t need, and copy any path, value or whole subtree.",
    compare:
      "It compares structure, not lines. Reordered keys are not changes, and list items are matched by content. Apply the changes you want, then save the result.",
    more: [
      {
        title: ["It knows your", "files."],
        text: "Right-click a .json, .jsonl, .ndjson or .txt file to open it or send it to either side of a comparison. The sidebar keeps your recent files, documents and comparisons, and you can pin the ones that matter.",
        shot: { src: vscodeSidebar, alt: "The JSONBro sidebar in VS Code, with quick actions, recent files and both histories beside a comparison." },
      },
    ],
    keys: {
      columns: ["Windows and Linux", "Mac"],
      rows: [
        ["Format JSON", "Ctrl Alt J", "⌘ ⌥ J"],
        ["Visualise JSON", "Ctrl Alt V", "⌘ ⌥ V"],
        ["Compare two documents", "Ctrl Alt D", "⌘ ⌥ D"],
        ["Open a JSON file", "Ctrl Alt O", "⌘ ⌥ O"],
        ["Run the current action", "Ctrl Enter", "⌘ Enter"],
        ["Find", "Ctrl F", "⌘ F"],
      ],
    },
  },
  gui: {
    title: ["JSON in a window of its", "own"],
    description: "JSONBro for the desktop formats, draws and compares JSON in its own window, and repairs it when it’s broken.",
    lead: "Open, paste, drop or type. JSONBro for the desktop repairs what’s broken as you go, and leaves your files alone unless you save over them.",
    format:
      "It formats as you type. Repairs are underlined in the input and listed below it, and what you select on one side is selected on the other.",
    picture:
      "An indented tree or a graph of cards, with all of the selected value at the side. JSON inside of a string opens as a document of its own.",
    compare:
      "Every change is listed by path, and selecting one shows where it is in both documents. Apply some, reject others, and save the merged result.",
    more: [
      {
        title: ["It", "remembers."],
        text: "Recent files, documents and comparisons are at the side of the window. ⌘K finds any command, or any file you had open before. The history is shared with the terminal version, so what you opened in one is there in the other.",
        shot: { src: guiHistory, alt: "The history at the side of the window, with one document pinned." },
      },
      {
        title: ["Make it", "yours."],
        text: "18 themes, or one of your own. Pick the fonts, the sizes and the spacing, and take all of your settings to another computer.",
        shot: { src: guiThemes, alt: "The window in four themes: JSONBro Light, Catppuccin Mocha, Gruvbox Light and Solarized Dark.", bare: true },
      },
    ],
    keys: {
      note: "F1 shows all of them.",
      columns: ["Windows and Linux", "Mac"],
      rows: [
        ["Format, Visual, Diff", "Ctrl 1 | 2 | 3", "⌘ 1 | 2 | 3"],
        ["Every command by name", "Ctrl K", "⌘ K"],
        ["Open, save", "Ctrl O | S", "⌘ O | S"],
        ["Search", "Ctrl F", "⌘ F"],
        ["Tree or graph", "Ctrl G", "⌘ G"],
        ["History, settings", "Ctrl B | ,", "⌘ B | ,"],
      ],
    },
  },
  tui: {
    title: ["JSON in your", "terminal"],
    description: "JSONBro for the terminal formats, draws and compares JSON from the keyboard, and repairs it when it’s broken.",
    lead: "You curl an API and get one line, 400 KB long, with one wrong quote in it. Pipe it in here instead.",
    format:
      "The repaired text, with folding, line numbers and search. Press r for the list of repairs, and s to put the source beside it.",
    picture:
      "A tree or a graph, drawn in characters. Press t to switch. What you selected, folded and searched for stays as it was.",
    compare:
      "Give it two files. Changes are listed by path, a applies one and x rejects it, and then you save the result.",
    more: [
      {
        title: ["Files, pairs and", "pipes."],
        text: "Start it with whatever you have. With nothing at all it opens empty, and you can paste.",
        commands: [
          { label: "Read a file", code: "jsonbro response.json" },
          { label: "Compare two", code: "jsonbro before.json after.json" },
          { label: "Pipe something in", code: "curl -s https://example.com/api | jsonbro" },
        ],
      },
      {
        title: ["Your terminal’s", "colors."],
        text: "It uses the ones you already have, or one of four themes: Catppuccin Mocha, Gruvbox Dark, Dracula and GitHub Light. Any single color can be changed too.",
        shot: { src: tuiThemes, alt: "The same document in the four themes.", bare: true },
      },
      {
        title: ["It", "remembers."],
        text: "Press H for recent files, documents and comparisons. Pin them, rename them, or remove several together. Start with --no-history and it neither reads nor writes any of it.",
        shot: { src: tuiHistory, alt: "The history open over a document in the terminal, with one document pinned." },
      },
    ],
    keys: {
      note: "The bottom line shows the ones that matter where you are, and ? shows all of them.",
      columns: ["Keys"],
      rows: [
        ["Format, Visual, Diff", "1 | 2 | 3"],
        ["Open, paste, edit in your $EDITOR", "o | p | e"],
        ["Save, copy", "w | y"],
        ["Search, next, previous", "/ then n | N"],
        ["Fold or unfold", "Space"],
        ["Give one pane all the room", "z"],
        ["History, quit", "H | q"],
      ],
    },
  },
};
