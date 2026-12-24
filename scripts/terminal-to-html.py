#!/usr/bin/env python3
"""Turn a colored tmux capture of the terminal app into the HTML used on the page.

    tmux new-session -d -s shot -x 84 -y 26 "jsonbro --no-history needs-repair.json"
    tmux send-keys -t shot r
    tmux capture-pane -t shot -p -e | python3 scripts/terminal-to-html.py > screen.html
    tmux kill-session -t shot

Paste the result into the <pre class="screen"> in index.html.
"""
import html
import re
import sys

# Not in IBM Plex Mono, so a fallback font draws them: hold them to one column.
FALLBACK = "▾▸▲⏎"


def classes(style):
    names = [name for name in ("bold", "dim", "reverse") if style.get(name)]
    names += [f"{layer}{style[layer]}" for layer in ("fg", "bg") if style.get(layer)]
    return " ".join(names)


def apply(style, codes):
    codes = [int(code or 0) for code in codes.split(";")]
    while codes:
        code = codes.pop(0)
        if code == 0:
            style.clear()
        elif code in (1, 2, 7):
            style[{1: "bold", 2: "dim", 7: "reverse"}[code]] = True
        elif code == 22:
            style.pop("bold", None)
            style.pop("dim", None)
        elif code in (39, 49):
            style.pop("fg" if code == 39 else "bg", None)
        elif code in (38, 48) and codes[:1] == [5]:
            style["fg" if code == 38 else "bg"] = codes[1]
            codes = codes[2:]


def convert(text):
    style, out = {}, []
    for part in re.split(r"(\x1b\[[\d;]*m)", text.rstrip("\n")):
        if part.startswith("\x1b"):
            apply(style, part[2:-1])
        elif part:
            body = html.escape(part, quote=False)
            body = re.sub(f"([{FALLBACK}])", r"<i>\1</i>", body)
            name = classes(style)
            out.append(f'<span class="{name}">{body}</span>' if name and part.strip() else body)
    return "".join(out)


if __name__ == "__main__":
    print(convert(sys.stdin.read()))
