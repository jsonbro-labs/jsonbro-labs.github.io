// What the pages share: the projects, where they live and how to install them.
import core from "./assets/logos/core.svg";
import intellij from "./assets/logos/intellij.svg";
import terminal from "./assets/logos/terminal.svg";
import vscode from "./assets/logos/vscode.svg";
import web from "./assets/logos/web.svg";
import zed from "./assets/logos/zed.svg";

export const ORG = "https://github.com/jsonbro-labs";
export const BRAND = `${ORG}/branding`;
// The extension's repository will be renamed to "vscode". GitHub redirects the old address.
const EXTENSION = `${ORG}/JSONBro`;
export const ISSUES = `${EXTENSION}/issues`;
export const MARKETPLACE = "https://marketplace.visualstudio.com/items?itemName=LucianDCrainic.jsonbro";

export const PROJECTS = {
  vscode: { name: "VS Code", icon: vscode, repo: EXTENSION },
  tui: { name: "Terminal", icon: terminal, repo: `${ORG}/tui` },
  core: { name: "Core", icon: core, repo: `${ORG}/core` },
  web: { name: "Web", icon: web, repo: `${ORG}/web` },
};
export type ProjectKey = keyof typeof PROJECTS;

/** Editors without a project yet. */
export const LATER = [
  { key: "zed", name: "Zed", icon: zed },
  { key: "intellij", name: "IntelliJ", icon: intellij },
];
