// The JSON behind every page: broken in the background, repaired inside the mark.
//
// The layers have to line up to the character, so every repair here keeps the length of what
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
const ROWS = 92;

const repair = (text: string) =>
  text
    .replaceAll("'", '"')
    .replace(/ (\w+) :/g, '"$1":')
    .replaceAll("True", "true")
    .replaceAll("False", "false")
    .replaceAll("None", "null")
    .replaceAll(";", ",")
    .replace(/,([\]}])/g, " $1");

/** Whether each character was repaired. A repaired word counts as a whole. */
function findRepairs(before: string, after: string) {
  const marks = Array.from(after, (character, at) => character !== before[at]);
  for (const { 0: word, index } of after.matchAll(/\b(?:true|false)\b/g)) {
    marks.fill(true, index, index + word.length);
  }
  return marks;
}

const rows = (text: string) =>
  Array.from({ length: ROWS }, (_, row) => text.slice(row * COLUMNS, (row + 1) * COLUMNS)).join("\n");

const once = `${RECORDS.join(",")},`;
const broken = once.repeat(Math.ceil((COLUMNS * ROWS) / once.length));
const repaired = repair(broken);
if (repaired.length !== broken.length) throw new Error("A repair changed the length of the JSON");
JSON.parse(`[${repair(RECORDS.join(","))}]`);

const marks = findRepairs(broken, repaired);
const pick = (wanted: boolean) =>
  Array.from(repaired, (character, at) => (marks[at] === wanted ? character : " ")).join("");

/** The repaired document in one piece, a few rows of it. */
export const REPAIRED = rows(repaired).split("\n").slice(0, 44).join("\n");

/** Three blocks of text of the same size. The last two, on top of each other, are the repaired
 * document: drawing the repairs apart takes one element instead of thousands. */
export const FIELD = { broken: rows(broken), kept: rows(pick(false)), repairs: rows(pick(true)) };
