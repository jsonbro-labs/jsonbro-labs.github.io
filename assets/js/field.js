// Fills the hero with JSON: broken in the background, repaired inside the mark.
//
// Both layers have to line up to the character, so every repair here keeps the length of what
// it repairs. That is why unquoted keys are written with a space on each side.
const RECORDS = [
  `{ id :'ord_8Fh2KpQ', status :'confirmed', paid :True, refund :None, items :['KB-8871','MS-2140',],}`,
  `{ user :'ada', admin :True, langs :['en','it','ro',], theme :'dark', lastSeen :None,}`,
  `{ host :'api-03'; port :8443; tls :True; tags :['edge','eu-south',]; load :0.72,}`,
  `{ sku :'HS-9007', name :'Studio Headphones', price :219.99, inStock :False,}`,
  `{ commit :'4fa38f0', branch :'develop', green :True, files :[12,4,31,], reviewer :None,}`,
  `{ lat :44.4949, lon :11.3426, city :'Bologna', sensors :[{ t :21.4, rh :0.48,},{ t :20.9, rh :0.51,},],}`,
  `{ event :'login', ok :False, retries :3, ip :'10.0.4.17', agent :'curl/8.7.1',}`,
  `{ bro :True, shades :'on', broken :None,}`,
];

const COLUMNS = 230;
const ROWS = 58;

const repair = (text) =>
  text
    .replaceAll("'", '"')
    .replace(/ (\w+) :/g, '"$1":')
    .replaceAll("True", "true")
    .replaceAll("False", "false")
    .replaceAll("None", "null")
    .replaceAll(";", ",")
    .replace(/,([\]}])/g, " $1");

/** Marks, for every character, whether it was repaired. A repaired word counts as a whole. */
function findRepairs(before, after) {
  const marks = Array.from(after, (character, at) => character !== before[at]);
  for (const { 0: word, index } of after.matchAll(/\b(?:true|false)\b/g)) {
    marks.fill(true, index, index + word.length);
  }
  return marks;
}

/** A row of text, with the repaired characters in bold. */
function repairedRow(text, marks) {
  const row = document.createDocumentFragment();
  let start = 0;
  for (let end = 1; end <= text.length; end++) {
    if (end < text.length && marks[end] === marks[start]) continue;
    const run = text.slice(start, end);
    row.append(marks[start] ? Object.assign(document.createElement("b"), { textContent: run }) : run);
    start = end;
  }
  return row;
}

function fill(hero) {
  const once = RECORDS.join(",") + ",";
  const broken = once.repeat(Math.ceil((COLUMNS * ROWS) / once.length));
  const repaired = repair(broken);
  const marks = findRepairs(broken, repaired);
  const before = [];
  const after = document.createDocumentFragment();
  for (let at = 0; at < COLUMNS * ROWS; at += COLUMNS) {
    const end = at + COLUMNS;
    before.push(broken.slice(at, end));
    after.append(repairedRow(repaired.slice(at, end), marks.slice(at, end)), "\n");
  }
  hero.querySelector("[data-broken]").textContent = before.join("\n");
  hero.querySelector("[data-repaired]").replaceChildren(after);
}

/** Lets the mark lean towards the pointer. This only writes where to; CSS does the moving. */
function follow(hero) {
  let width = 1;
  let height = 1;
  let frame = 0;
  new ResizeObserver(([entry]) => {
    ({ inlineSize: width, blockSize: height } = entry.borderBoxSize[0]);
  }).observe(hero);

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const { pageX, pageY } = event;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      hero.style.setProperty("--look-x", ((pageX / width) * 2 - 1).toFixed(3));
      hero.style.setProperty("--look-y", ((pageY / height) * 2 - 1).toFixed(3));
    });
  });
}

const hero = document.querySelector("[data-hero]");
fill(hero);
follow(hero);
