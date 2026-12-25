// The pictures of the apps, with what is on them. They are crops of the ones in the READMEs.
import guiDiff from "./assets/shots/gui-diff.webp";
import guiFormat from "./assets/shots/gui-format.webp";
import guiGraph from "./assets/shots/gui-graph.webp";
import guiTree from "./assets/shots/gui-tree.webp";
import tuiDiff from "./assets/shots/tui-diff.webp";
import tuiFormat from "./assets/shots/tui-format.webp";
import tuiGraph from "./assets/shots/tui-graph.webp";
import tuiTree from "./assets/shots/tui-tree.webp";
import vscodeDiff from "./assets/shots/vscode-diff.webp";
import vscodeFormat from "./assets/shots/vscode-format.webp";
import vscodeGraph from "./assets/shots/vscode-graph.webp";
import vscodeTree from "./assets/shots/vscode-tree.webp";

export const VIEWS = [
  { value: "format", name: "Format" },
  { value: "tree", name: "Tree" },
  { value: "graph", name: "Graph" },
  { value: "diff", name: "Compare" },
];

const alt = (app: string) => ({
  format: `${app} with a broken order on one line, the same order formatted, and a list of the 69 repairs.`,
  tree: `${app} with an order drawn as a tree, beside its text.`,
  graph: `${app} with the same order drawn as a graph, from the order to its customer and items.`,
  diff: `${app} with two versions of an order side by side, and the 11 changes between them listed by path.`,
});
const set = (app: string, format: ImageMetadata, tree: ImageMetadata, graph: ImageMetadata, diff: ImageMetadata) => {
  const about = alt(app);
  return {
    format: { src: format, alt: about.format },
    tree: { src: tree, alt: about.tree },
    graph: { src: graph, alt: about.graph },
    diff: { src: diff, alt: about.diff },
  };
};

export const SHOTS = {
  vscode: set("JSONBro in VS Code", vscodeFormat, vscodeTree, vscodeGraph, vscodeDiff),
  gui: set("The JSONBro window", guiFormat, guiTree, guiGraph, guiDiff),
  tui: set("JSONBro in a terminal", tuiFormat, tuiTree, tuiGraph, tuiDiff),
};
