// What the pages share: the projects, where they live and what to say about each in a line.
import core from "./assets/logos/core.svg";
import desktop from "./assets/logos/desktop.svg";
import intellij from "./assets/logos/intellij.svg";
import terminal from "./assets/logos/terminal.svg";
import vscode from "./assets/logos/vscode.svg";
import zed from "./assets/logos/zed.svg";

export const ORG = "https://github.com/jsonbro-labs";
export const BRAND = `${ORG}/branding`;
export const MARKETPLACE = "https://marketplace.visualstudio.com/items?itemName=LucianDCrainic.jsonbro";

/** Values as they are written in JSON. */
export type Facts = Record<string, string | number | null>;

/** The keys are the names of the repositories. `page` says where the page of each one is. */
export const PROJECTS = {
  vscode: {
    name: "VS Code",
    icon: vscode,
    status: "Released",
    about: "A workbench for JSON inside your editor. One panel, one shortcut, and your own color theme.",
    facts: { version: "3.0.0", needs: "VS Code 1.81", engine: "core, as WebAssembly", license: "MIT", price: 0 },
  },
  gui: {
    name: "Desktop",
    icon: desktop,
    status: "Released",
    about: "The same workbench in a window of its own, with a history, a command bar and 18 themes.",
    facts: { version: "0.1.0", "12 MB file": "0.7 seconds", engine: "core, in Rust", license: "MIT", price: 0 },
  },
  tui: {
    name: "Terminal",
    icon: terminal,
    status: "First version, no download yet",
    about: "The same three views, from the keyboard or the mouse. Give it a file, two files to compare, or pipe something in.",
    facts: { version: "0.1.0", "12 MB file": "0.2 seconds", engine: "core, in Rust", license: "MIT", price: 0 },
  },
  core: {
    name: "Core",
    icon: core,
    status: "Released",
    about: "The engine behind all of them, as a Rust library. It repairs, formats, searches and compares, and you can build on it too.",
    facts: { version: "0.1.0", "12 MB file": "170 milliseconds", needs: "Rust 1.93", license: "MIT", price: 0 },
  },
} satisfies Record<string, { name: string; icon: ImageMetadata; status: string; about: string; facts: Facts }>;

export type ProjectKey = keyof typeof PROJECTS;
export const KEYS = Object.keys(PROJECTS) as ProjectKey[];
export const repo = (id: ProjectKey) => `${ORG}/${id}`;
/** The name of a project's page. `/gui/` is the app itself, published from its own repository. */
export const slug = (id: ProjectKey) => (id === "gui" ? "desktop" : id);
export const page = (id: ProjectKey) => `/${slug(id)}/`;
/** The desktop app as a website. */
export const IN_BROWSER = "/gui/";
export const ISSUES = `${repo("core")}/issues`;

/** Editors without a project yet. */
export const LATER = [
  { key: "zed", name: "Zed", icon: zed },
  { key: "intellij", name: "IntelliJ", icon: intellij },
];
