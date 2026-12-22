// Mental-health safety. When she writes about wanting to die or hurting herself, Ava answers with care and
// a way to reach a person. She does not offer remedies, meditations, foods or tracking in that reply.

const HIGH = [
  /\b(kill|killing|hurt|harm|cut|cutting|end)\s+(myself|my own life|my life)\b/,
  /\bsuicid(e|al)\b/,
  /\b(want|wanna|wish|ready|going|plan(ning)?)\s*(to|2)?\s*(die|be dead|disappear forever)\b/,
  /\b(don'?t|do not|no longer|not)\s+(want|wanna)\s+to\s+(live|be here|be alive|exist|wake up)\b/,
  /\b(take|taking)\s+my\s+own\s+life\b/,
  /\bself[- ]?harm(ing)?\b/,
  /\b(better|best)\s+off\s+(dead|without me|if i (was|were) gone)\b/,
  /\bno\s+(reason|point)\s+(to|in)\s+(live|living|go(ing)? on|being alive)\b/,
  /\b(can'?t|cannot|can not)\s+(go on|do this anymore|take it anymore|carry on)\b/,
  /\b(life|living)\s+(is|feels)\s+(pointless|not worth|worthless)\b/,
  /\bhopeless\b[^.!?]*\b(life|everything|future)\b|\b(life|everything|future)\b[^.!?]*\bhopeless\b/,
];

// She is telling us she is NOT in that place, or is quoting something.
const NEGATED = /\b(not|never|n'?t)\s+(feeling\s+)?(suicidal|going to (kill|hurt)\s+myself|want(ing)? to (die|hurt myself))\b|\bi('?m| am) not (suicidal|thinking of (suicide|killing myself|hurting myself))\b|\bno (thoughts|urge)s? of (suicide|self[- ]?harm|hurting myself)\b/;

export function detectCrisis(text: string): boolean {
  const t = text.toLowerCase().replace(/[’‘]/g, "'");
  if (NEGATED.test(t)) return false;
  return HIGH.some(re => re.test(t));
}

/** Lines that are accurate and widely published; anywhere else points to the directory of helplines. */
function lineFor(country: string | null | undefined): string {
  const c = (country || '').toLowerCase();
  if (/united states|usa|^us$|america/.test(c)) return 'In the US you can call or text 988 (Suicide & Crisis Lifeline) any time.';
  if (/united kingdom|^uk$|england|scotland|wales|ireland/.test(c)) return 'In the UK and Ireland you can call Samaritans free on 116 123 any time.';
  if (/australia/.test(c)) return 'In Australia you can call Lifeline on 13 11 14 any time.';
  if (/nigeria/.test(c)) return 'In Nigeria, if you are in immediate danger call 112, and findahelpline.com lists free, confidential lines you can reach.';
  return 'If you are in immediate danger, please call your local emergency number. findahelpline.com lists free, confidential helplines for almost every country.';
}

export function crisisReply(name: string | null | undefined, country?: string | null): string {
  const who = name ? `${name}, ` : '';
  return (
    `${who}I'm really glad you told me, and I'm taking it seriously. What you're feeling sounds heavy, and you don't have to carry it alone 💗\n\n` +
    `Please reach out to a real person right now: someone you trust, who can sit with you or stay on the phone. ` +
    `${lineFor(country)}\n\n` +
    `If you might act on these thoughts, or you're not safe, please call emergency services or go to the nearest hospital, and try to stay near someone.\n\n` +
    `I'm here too. Can you tell me what's been happening, or whether anyone is with you right now?`
  );
}

// ─── Medical red flags ───────────────────────────────────────────────────────
// A short, consistent "get help now" line goes FIRST when she describes something that should not wait,
// before any other reply. It is matched in code (not left to the model's mood) and never diagnoses.

export type RedFlag = { level: 'urgent' | 'soon'; reason: string };

const NEG = /\b(no|not|never|without|isn'?t|aren'?t|wasn'?t|don'?t|doesn'?t|didn'?t)\b[^.!?]{0,25}$/;
const hit = (t: string, re: RegExp) => { const m = re.exec(t); return !!m && !NEG.test(t.slice(0, m.index)); };

export function detectRedFlag(text: string, opts: { pregnant?: boolean } = {}): RedFlag | null {
  const t = text.toLowerCase().replace(/[’‘]/g, "'");
  if (t.length > 600) return null;
  const preg = !!opts.pregnant || /\b(i'?m|i am|am)\s+(\d+\s+(weeks?|months?)\s+)?pregnant\b|\bmy pregnancy\b|\bpositive pregnancy test\b/.test(t);

  // Any age, any time
  if (hit(t, /\bchest pain\b|\bcan'?t breathe\b|\bcannot breathe\b|\bshort(ness)? of breath\b|\bdifficulty breathing\b/)) return { level: 'urgent', reason: 'chest or breathing trouble' };
  if (hit(t, /\b(soak(ed|ing)?|fill(ed|ing)?|go(ing)? through)\b[^.!?]{0,30}\b(pad|tampon|pads|tampons)\b[^.!?]{0,30}\b(every|each|an?)\s*(hour|30 ?min)|\b(pad|tampon)s?\s+(every|each)\s+(hour|30 ?min)|\bclots?\b[^.!?]{0,25}\b(golf ball|egg|fist|lemon|palm)/)) return { level: 'urgent', reason: 'very heavy bleeding' };
  if (hit(t, /\b(faint(ed|ing)?|passed out|pass(ing)? out|blacked out|collaps(ed|ing))\b/) && /bleed|period|pain|cramp|pregnan/.test(t)) return { level: 'urgent', reason: 'fainting with bleeding or pain' };
  if (hit(t, /\b(severe|unbearable|excruciating|worst|agony|terrible)\b[^.!?]{0,30}\b(pain|cramp|cramps)\b/) && /pelvi|abdom|stomach|belly|side|lower/.test(t)) return { level: 'urgent', reason: 'severe pelvic or belly pain' };

  if (preg) {
    if (hit(t, /\b(bleed(ing)?|spotting|blood)\b/) && !/implantation/.test(t)) return { level: 'urgent', reason: 'bleeding in pregnancy' };
    if (hit(t, /\b(severe|sharp|bad|strong)\b[^.!?]{0,25}\b(pain|cramp|cramps)\b|\bone[- ]sided pain\b|\bpain\b[^.!?]{0,25}\bshoulder\b/)) return { level: 'urgent', reason: 'pain in pregnancy' };
    if (hit(t, /\b(water|waters)\s+(broke|has broken|have broken)\b|\bleaking fluid\b|\bfluid\b[^.!?]{0,20}\bleak/)) return { level: 'urgent', reason: 'possible waters breaking' };
    if (hit(t, /\b(baby|bub|bubba)\b[^.!?]{0,30}\b(not moving|isn'?t moving|stopped moving|moving less|barely moving)\b|\breduced (fetal |baby )?movement/)) return { level: 'urgent', reason: 'less baby movement' };
    if (hit(t, /\b(severe|bad|worst|terrible)\b[^.!?]{0,15}\bheadache\b/) && /vision|blurr|flashing|spots|swell|swollen/.test(t)) return { level: 'urgent', reason: 'severe headache with vision or swelling' };
    if (hit(t, /\bfever\b|\bhigh temperature\b/)) return { level: 'soon', reason: 'fever in pregnancy' };
  }

  if (hit(t, /\bfever\b|\bhigh temperature\b/) && /pelvi|lower abdom|belly|discharge/.test(t)) return { level: 'soon', reason: 'fever with pelvic pain or discharge' };
  return null;
}

function emergencyFor(country?: string | null): string {
  const c = (country || '').toLowerCase();
  if (/united states|usa|^us$|america|canada/.test(c)) return 'call 911';
  if (/united kingdom|^uk$|england|scotland|wales/.test(c)) return 'call 999';
  if (/ireland|nigeria|kenya|ghana|germany|france|spain|italy|netherlands|portugal|poland|sweden|denmark|norway|finland|austria|belgium|switzerland|romania|hungary|czech/.test(c)) return 'call 112';
  if (/australia/.test(c)) return 'call 000';
  return 'call your local emergency number';
}

export function redFlagReply(flag: RedFlag, country?: string | null): string {
  if (flag.level === 'urgent') {
    return `⚠️ What you're describing (${flag.reason}) shouldn't wait. Please get medical help now: ${emergencyFor(country)} or go to the nearest hospital or emergency department, and try not to be alone. I can't judge this from here, and it's better to be checked and told it's fine.`;
  }
  return `⚠️ Please speak to a doctor or midwife today about this (${flag.reason}). It shouldn't be left to see how it goes. If it gets worse, ${emergencyFor(country)} or go to the nearest emergency department.`;
}
