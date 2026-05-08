const STORAGE_KEY = "speak-builder-v1";
const BACKUP_STORAGE_KEY = "speak-builder-v1-backup";
const WORDS_PER_MIN = 125;
const EDITOR_FONT_MIN = 14;
const EDITOR_FONT_MAX = 22;
const EDITOR_FONT_DEFAULT = 16;
const LOCAL_AUTOSAVE_MS = 2000;
const FILE_AUTOSAVE_MS = 10000;
const BACKUP_INTERVAL_MS = 30000;

const SECTION_DEFS = [
  { id: "hook", title: "Hook", prompt: "Open with a bold image, question, or statement." },
  { id: "problem", title: "Problem", prompt: "Explain the issue, who it affects, and what is at stake." },
  { id: "personal", title: "Personal Connection", prompt: "Show where this issue intersects with your own world." },
  { id: "bigidea", title: "Big Idea", prompt: "State one clear message you want your audience to remember." },
  { id: "evidence", title: "Evidence / Examples", prompt: "Use concrete examples, facts, or stories to prove your point." },
  { id: "shift", title: "Shift in Thinking", prompt: "Reframe the issue with a fresh perspective." },
  { id: "action", title: "Call to Action", prompt: "Tell the audience what to change, do, or notice next." },
  { id: "finish", title: "Memorable Finish", prompt: "Close with a line that lands and echoes your core idea." }
];

const MODE_TIPS = {
  ted: "Aim for one unforgettable idea with emotional arc.",
  youtube: "Use direct language and practical examples for broad clarity.",
  podcast: "Sound conversational, reflective, and audience-aware."
};

const SECTION_DEVICE_SUGGESTIONS = {
  hook: ["Rhetorical question", "Anecdote", "Contrast", "Short sentence for impact"],
  problem: ["Statistics", "Cause and effect", "Loaded language", "Real-world example"],
  personal: ["Anecdote", "Personal pronouns", "Emotive language", "Inclusive language"],
  bigidea: ["Parallel structure", "Rule of three", "High modality", "Contrast"],
  evidence: ["Expert evidence", "Statistics", "Real-world example", "Analogy"],
  shift: ["Juxtaposition", "Hypothetical scenario", "Low modality", "Cause and effect"],
  action: ["Imperative verbs", "Direct address", "Call to action", "Repetition"],
  finish: ["Memorable final line", "Repetition", "Metaphor", "Rule of three"]
};

const LENGTH_TARGETS = {
  3: { total: 375, parts: [11, 19, 16, 11, 31, 0, 13, 7] },
  4: { total: 500, parts: [10, 17, 15, 10, 38, 0, 10, 7] },
  5: { total: 625, parts: [10, 15, 14, 10, 34, 12, 9, 6] },
  6: { total: 750, parts: [10, 14, 13, 10, 30, 11, 7, 5] },
  7: { total: 875, parts: [10, 14, 12, 10, 29, 11, 8, 6] }
};

const STEMS = {
  hook: [
    "Picture a world where ____.",
    "Imagine waking up to ____.",
    "Three seconds from now, ____.",
    "Hidden in plain sight is ____.",
    "Quick question: when did ____ become normal?",
    "Most people miss the moment when ____.",
    "One small scene says everything: ____.",
    "Before this talk ends, you might rethink ____.",
    "Strange truth: ____.",
    "Right now, across our community, ____."
  ],
  problem: [
    "At the centre of this issue sits ____.",
    "Behind the headlines, the real cost is ____.",
    "Across schools and screens, a pattern appears: ____.",
    "Left unchecked, ____ reshapes everyday life by ____.",
    "Beneath the surface, ____ affects who gets heard.",
    "Without change, the next consequence will be ____.",
    "More than an inconvenience, ____ functions like ____.",
    "From one angle it looks minor; in reality, ____.",
    "At stake here is not just ____, but also ____.",
    "For students, families, and teachers, ____ keeps growing."
  ],
  personal: [
    "During a regular day at school, ____ made me stop.",
    "In one ordinary moment, ____ suddenly felt different.",
    "From my own experience, the turning point was ____.",
    "A conversation I cannot forget began with ____.",
    "Watching this happen up close taught me ____.",
    "Over time, one detail kept repeating: ____.",
    "Among friends, I noticed ____ long before adults did.",
    "My perspective shifted the day ____.",
    "Closest to home, the impact looked like ____.",
    "That moment did not just surprise me; it revealed ____."
  ],
  bigidea: [
    "Here is the idea worth remembering: ____.",
    "At the heart of this talk is a simple claim: ____.",
    "Better question than 'Who is to blame?' is 'How might we ____?'",
    "Real progress starts when ____.",
    "Perhaps the real challenge is not ____, but ____.",
    "One belief needs replacing: ____ with ____.",
    "What changes everything is this: ____.",
    "Call this the key shift: ____.",
    "Strongest takeaway from this issue is ____.",
    "If one sentence survives today, let it be ____."
  ],
  evidence: [
    "Consider one clear example: ____.",
    "Data points tell a consistent story: ____.",
    "Take a school-level case: ____.",
    "Zoom out to the community, and ____.",
    "Compare two outcomes: with ____, versus without ____.",
    "Recent evidence suggests ____ because ____.",
    "Look at cause and effect: when ____, then ____.",
    "Another pattern appears in ____, where ____.",
    "A useful benchmark is ____, which shows ____.",
    "Stack these examples together, and the message is ____."
  ],
  shift: [
    "Maybe we have been asking the wrong question.",
    "What if the opposite is closer to the truth: ____?",
    "Instead of seeing ____ as ____, try seeing it as ____.",
    "From a different angle, the issue becomes ____.",
    "Perhaps the problem is not ____; perhaps it is ____.",
    "Reframed this way, responsibility moves from ____ to ____.",
    "New lens, new conclusion: ____.",
    "Counterintuitive as it sounds, ____ might be the starting point.",
    "Once assumptions change, options open: ____.",
    "Turn the idea around, and suddenly ____ makes sense."
  ],
  action: [
    "Start with one change today: ____.",
    "Next time ____ happens, choose to ____.",
    "For the next seven days, try ____.",
    "Replace one habit: ____ with ____.",
    "Challenge one norm by doing ____.",
    "In your classroom, your feed, your group chat, ____.",
    "Choose courage over comfort by ____.",
    "Commit to one practical step: ____.",
    "Before sharing, laughing, or scrolling past, pause and ____.",
    "Let this talk become action through ____."
  ],
  finish: [
    "Here is the line I hope stays with you: ____.",
    "Long after this room empties, remember ____.",
    "Future headlines will be shaped by ____.",
    "History shifts when ordinary people decide to ____.",
    "Silence protects the problem; ____ begins the solution.",
    "One choice, repeated daily, can ____.",
    "Change rarely starts loud; often, it starts with ____.",
    "When the next moment comes, let your answer be ____.",
    "Different future, same starting point: ____.",
    "Maybe that is how real change begins: ____."
  ]
};

const DEVICES = [
  { name: "Rhetorical question", desc: "Ask a pointed question to provoke thought.", example: "What kind of future are we choosing by staying silent?", tags: ["pathos", "logos"] },
  { name: "Anecdote", desc: "Use a short personal or observed story.", example: "Last term, one comment in class changed how my friend saw herself.", tags: ["pathos", "ethos"] },
  { name: "Direct address", desc: "Speak to the audience using 'you'.", example: "You do not need a stage to change someone's day.", tags: ["pathos"] },
  { name: "Contrast", desc: "Show difference clearly: 'not this, but this'.", example: "Not a lack of talent, but a lack of opportunity.", tags: ["logos"] },
  { name: "Rule of three", desc: "Group ideas in threes for rhythm and recall.", example: "Notice it, name it, then challenge it.", tags: ["pathos", "logos"] },
  { name: "Repetition", desc: "Repeat a key phrase to make it stick.", example: "We can choose better. We can speak better. We can do better.", tags: ["pathos"] },
  { name: "Anaphora", desc: "Repeat opening words across consecutive lines.", example: "When we ignore it, harm grows. When we laugh, harm grows. When we share it, harm grows.", tags: ["pathos"] },
  { name: "Emotive language", desc: "Select words that trigger feeling and urgency.", example: "A quiet epidemic is draining hope from young people.", tags: ["pathos"] },
  { name: "Inclusive language", desc: "Use 'we', 'us', and shared responsibility framing.", example: "We all shape the culture we say we want.", tags: ["pathos", "ethos"] },
  { name: "High modality", desc: "Use certainty words like 'must' and 'will'.", example: "Schools must treat this as a wellbeing priority.", tags: ["ethos"] },
  { name: "Low modality", desc: "Use caution words like 'might' and 'could'.", example: "A small conversation today could prevent a bigger crisis tomorrow.", tags: ["ethos"] },
  { name: "Statistics", desc: "Add relevant numbers to support claims.", example: "Nearly 1 in 3 teens report online harassment in a typical month.", tags: ["logos", "ethos"] },
  { name: "Expert evidence", desc: "Reference a credible source or authority.", example: "Psychologists at Headspace warn that chronic stress disrupts learning.", tags: ["ethos", "logos"] },
  { name: "Real-world example", desc: "Use practical case studies or local examples.", example: "One school cut lunchtime incidents by half after peer-mentor training.", tags: ["logos", "ethos"] },
  { name: "Hypothetical scenario", desc: "Invite audience to imagine a plausible case.", example: "Imagine opening your phone and seeing your worst moment trending.", tags: ["pathos", "logos"] },
  { name: "Analogy", desc: "Compare unfamiliar ideas to familiar situations.", example: "Unchecked rumors spread like smoke in a crowded room.", tags: ["logos"] },
  { name: "Metaphor", desc: "Use figurative comparison without 'like' or 'as'.", example: "Silence is the oxygen that keeps cruelty burning.", tags: ["pathos"] },
  { name: "Simile", desc: "Compare using 'like' or 'as' for vividness.", example: "Pressure follows students like a shadow they cannot step out of.", tags: ["pathos"] },
  { name: "Imperative verbs", desc: "Use command language for action and focus.", example: "Pause. Check the source. Speak up.", tags: ["pathos"] },
  { name: "Short sentence for impact", desc: "Drop one brief line to land a key point.", example: "Enough is enough.", tags: ["pathos"] },
  { name: "Parallel structure", desc: "Keep grammatical patterns consistent for flow.", example: "We need safer classes, safer chats, safer communities.", tags: ["logos", "pathos"] },
  { name: "Cause and effect", desc: "Explain what leads to what, and why.", example: "When harmful jokes go unchallenged, exclusion becomes normal.", tags: ["logos"] },
  { name: "Problem-solution structure", desc: "Define issue first, then propose response.", example: "Problem: students feel unheard. Solution: student-led wellbeing councils.", tags: ["logos"] },
  { name: "Call to action", desc: "End with a concrete next step for listeners.", example: "This week, challenge one harmful comment instead of laughing along.", tags: ["pathos", "logos"] },
  { name: "Juxtaposition", desc: "Place opposites together to sharpen meaning.", example: "Connected online, isolated in real life.", tags: ["logos", "pathos"] },
  { name: "Hyperbole", desc: "Use controlled exaggeration for emphasis.", example: "One cruel post can feel like the whole world is watching.", tags: ["pathos"] },
  { name: "Alliteration", desc: "Repeat starting consonant sounds for memorability.", example: "Small shifts spark serious social change.", tags: ["pathos"] },
  { name: "Personal pronouns", desc: "Use first/second person to build voice and connection.", example: "I changed when I realised you were facing the same pressure.", tags: ["pathos", "ethos"] },
  { name: "Loaded language", desc: "Use high-impact terms to frame values clearly.", example: "Normalised cruelty is still cruelty.", tags: ["pathos"] },
  { name: "Memorable final line", desc: "Close with a line designed to echo afterward.", example: "The future listens to the voices that choose courage over comfort.", tags: ["pathos"] }
];

/** Year 9 — simpler language; topic: the folly of war (why repeating violence wastes lives and hope). */
const EXEMPLAR_BLOCKS_Y9 = [
  {
    id: "hook",
    title: "Hook",
    runs: [
      { text: "Turn on the news. " },
      {
        text: "How many times will we watch the same story—bombs, tears, promises—and still call it surprising?",
        device: "Rhetorical question",
        appeals: "Pathos · Logos",
        explain: "Gets listeners thinking without needing fancy vocabulary."
      },
      { text: " " },
      {
        text: "War costs everything.",
        device: "Short sentence for impact",
        appeals: "Pathos",
        explain: "Stops the rush of words so the next idea lands harder."
      }
    ]
  },
  {
    id: "problem",
    title: "The problem",
    runs: [
      { text: "War does not only break buildings. " },
      {
        text: "It breaks childhoods, hospitals, and trust between neighbours.",
        device: "Rule of three",
        appeals: "Pathos",
        explain: "Three examples in a row create rhythm and pile up the harm."
      },
      { text: " People flee homes they loved. " },
      {
        text: "Money pours into weapons while schools wait for books.",
        device: "Contrast",
        appeals: "Logos · Pathos",
        explain: "Shows two truths side by side so the waste feels obvious."
      }
    ]
  },
  {
    id: "personal",
    title: "Personal connection",
    runs: [
      { text: "At my school last year we raised money for refugee kids. " },
      {
        text: "I saw photos of classrooms with no roof—and I realised war had stolen their ordinary Tuesday.",
        device: "Anecdote",
        appeals: "Pathos · Ethos",
        explain: "A small real story proves you care and have noticed the issue."
      },
      { text: " That stays with " },
      {
        text: "you",
        device: "Direct address",
        appeals: "Pathos",
        explain: "'You' pulls the audience into the feeling, not just the facts."
      },
      { text: "." }
    ]
  },
  {
    id: "bigidea",
    title: "Big idea",
    runs: [
      { text: "Here is the idea I want you to carry: " },
      {
        text: "calling war 'the answer' is the mistake we keep paying for.",
        device: "Loaded language",
        appeals: "Pathos · Logos",
        explain: "Names the core claim in plain words so people can repeat it."
      },
      { text: " Peace is not weakness. " },
      {
        text: "Peace is courage with a longer view.",
        device: "Contrast",
        appeals: "Ethos · Pathos",
        explain: "Flips a stereotype so listeners rethink what strength means."
      }
    ]
  },
  {
    id: "evidence",
    title: "Evidence / examples",
    runs: [
      { text: "History is full of wars that were supposed to be 'short' or 'final'. " },
      {
        text: "Many dragged on for years and left the same problems—just with more graves.",
        device: "Real-world example",
        appeals: "Logos · Pathos",
        explain: "Uses a pattern everyone has heard of instead of heavy statistics."
      },
      { text: " After each wave of fighting, " },
      {
        text: "communities must rebuild trust brick by brick.",
        device: "Cause and effect",
        appeals: "Logos",
        explain: "Shows consequence: violence creates work that peace could have saved."
      }
    ]
  },
  {
    id: "shift",
    title: "Shift in thinking",
    runs: [
      { text: "Maybe we should stop asking only who won. " },
      {
        text: "Maybe we should ask what we lost—and whether another path was possible.",
        device: "Hypothetical scenario",
        appeals: "Logos",
        explain: "Opens a new question so the audience questions old habits."
      }
    ]
  },
  {
    id: "action",
    title: "Call to action",
    runs: [
      {
        text: "Learn one fact about a conflict from people who live there—not only from memes.",
        device: "Imperative verbs",
        appeals: "Ethos · Logos",
        explain: "A clear 'do this' step that students can actually try."
      },
      { text: " " },
      {
        text: "Speak up when jokes treat war like a game.",
        device: "Direct address",
        appeals: "Pathos",
        explain: "Second-person command ties ethics to everyday behaviour."
      }
    ]
  },
  {
    id: "finish",
    title: "Memorable finish",
    runs: [
      { text: "War repeats its lesson until we finally listen: " },
      {
        text: "every explosion echoes longer than the speech that started it.",
        device: "Metaphor",
        appeals: "Pathos · Logos",
        explain: "Ends with an image that ties folly to lasting damage."
      },
      { text: " " },
      {
        text: "Choose the harder peace—not the easy shout.",
        device: "Memorable final line",
        appeals: "Pathos · Ethos",
        explain: "Short, repeatable closing line you could say out loud after the talk."
      }
    ]
  }
];

/** Present-tense model talk (historical voice); stretch / Year 12 standard. */
const EXEMPLAR_BLOCKS_Y12 = [
  {
    id: "hook",
    title: "Hook",
    runs: [
      { text: "We are in Rome—in smoke, stone, and the hour of selling—and still, " },
      {
        text: "when a girl draws her first breath, does the Senate pause?",
        device: "Rhetorical question",
        appeals: "Pathos · Logos",
        explain: "Makes the audience answer inwardly and signals stakes before facts."
      },
      { text: " We slide from cradle vow to marriage tablet like " },
      {
        text: "cargo the Tiber carries but never asks to name",
        device: "Simile",
        appeals: "Pathos",
        explain: "Compares an abstract social path to something concrete and impersonal."
      },
      { text: ". " },
      {
        text: "Listen.",
        device: "Short sentence for impact",
        appeals: "Pathos",
        explain: "A sudden short line changes pace and pulls attention."
      }
    ]
  },
  {
    id: "problem",
    title: "The problem",
    runs: [
      { text: "Behind every bronze statue of a civic father, an invisible engine turns: " },
      {
        text: "women who lend, teach, heal, and bargain law from wax tablets—yet the law speaks of us as echoes in a man's mouth",
        device: "Juxtaposition",
        appeals: "Pathos · Logos",
        explain: "Sets real contribution against legal silence so the gap feels unjust."
      },
      { text: ". When tutors stop at our brothers' doors, " },
      {
        text: "ignorance trails us like smoke from a badly drawn flue",
        device: "Simile",
        appeals: "Pathos · Logos",
        explain: "Links cause (unequal education) to effect (limits on women's options)."
      },
      { text: ". This is not theatre; " },
      {
        text: "it is arithmetic with human faces on the numbers",
        device: "Contrast",
        appeals: "Logos",
        explain: "Reframes emotion as rational consequence—harder to dismiss."
      },
      { text: "." }
    ]
  },
  {
    id: "personal",
    title: "Personal connection",
    runs: [
      { text: "Yesterday I watched my aunt trace a loan my uncle will sign—and " },
      {
        text: "every steady stroke was hers",
        device: "Anecdote",
        appeals: "Pathos · Ethos",
        explain: "A small true-feeling scene proves you live inside the issue."
      },
      { text: ". You know that hush: wax softening, lamp smoke, " },
      {
        text: "we ghost-write our own daring",
        device: "Metaphor",
        appeals: "Pathos",
        explain: "Abstract courage made visible through a single image."
      },
      { text: "." }
    ]
  },
  {
    id: "bigidea",
    title: "Big idea",
    runs: [
      { text: "We do not beg marble for mercy; " },
      {
        text: "we ask Rome to admit what it already eats for breakfast: our judgment",
        device: "Inclusive language",
        appeals: "Pathos · Ethos",
        explain: "'We' builds shared stake; challenges the city without alienating listeners."
      },
      { text: ". The honest question is not whether women reason—" },
      {
        text: "it is whether a republic can keep pretending half its thinkers are furniture",
        device: "Rhetorical question",
        appeals: "Logos · Pathos",
        explain: "One memorable claim: intelligence is present; denial is the structural bug."
      },
      { text: "." }
    ]
  },
  {
    id: "evidence",
    title: "Evidence / examples",
    runs: [
      { text: "Cato grumbles about luxury; " },
      {
        text: "Pliny's letters fill with matrons who run estates wider than some towns",
        device: "Expert evidence",
        appeals: "Ethos · Logos",
        explain: "Named cultural reference signals you know the world you're speaking from."
      },
      { text: ". Where literacy follows careful accounts in a household, " },
      {
        text: "the next generation argues better—pattern, not miracle",
        device: "Cause and effect",
        appeals: "Logos",
        explain: "Shows consequence so the claim feels evidence-led, not sentimental."
      },
      { text: ". Treat the domus like " },
      {
        text: "a small republic: silence half its citizens, harvest half its wisdom",
        device: "Analogy",
        appeals: "Logos",
        explain: "Maps a familiar political idea onto the family so the logic transfers."
      },
      { text: "." }
    ]
  },
  {
    id: "shift",
    title: "Shift in thinking",
    runs: [
      { text: "Perhaps the scandal is not female ambition but " },
      {
        text: "male convenience wearing the mask of 'the way things are'",
        device: "Loaded language",
        appeals: "Pathos · Logos",
        explain: "Reframes blame from individuals to comfortable systems."
      },
      { text: ". " },
      {
        text: "What if 'natural order' is only the paperwork no one has bothered to rewrite?",
        device: "Hypothetical scenario",
        appeals: "Logos",
        explain: "Invites the audience to question assumptions without a shouting match."
      }
    ]
  },
  {
    id: "action",
    title: "Call to action",
    runs: [
      {
        text: "Notice whose hands steady the roof-beam above your sleep",
        device: "Direct address",
        appeals: "Pathos",
        explain: "'Your' pulls the listener into the scene."
      },
      { text: ". " },
      {
        text: "Ask one magistrate one precise question about tutela—then ask it again",
        device: "Imperative verbs",
        appeals: "Pathos · Logos",
        explain: "Commands + specificity turn inspiration into a doable next step."
      },
      { text: ". " },
      {
        text: "Let repetition drill until marble remembers",
        device: "Repetition",
        appeals: "Pathos",
        explain: "Echoing the idea of asking 'again' performs persistence in language."
      },
      { text: "." }
    ]
  },
  {
    id: "finish",
    title: "Memorable finish",
    runs: [
      { text: "Rome does not rise on a single throat—" },
      {
        text: "it rises on every voice it finally lets into the count",
        device: "Memorable final line",
        appeals: "Pathos · Logos",
        explain: "Ends with image + claim listeners can repeat after the talk."
      },
      { text: "." }
    ]
  }
];

const EXEMPLAR_META = {
  y9: {
    titleRowHtml:
      "<strong>The folly of war</strong> — Year 9 model (straightforward language, same sections as your draft).",
    introHtml:
      "A <strong>practice script</strong> only. Hover numbered marks to see each device. Write your own speech on your own topic—this shows structure and rhetoric."
  },
  y12: {
    titleRowHtml:
      "<strong>The half-heard half of Rome</strong> — Year 12 stretch (present tense, ancient city).",
    introHtml:
      "A <strong>model script</strong> only—deliberately unusual topic. Hover numbered marks for devices. Not a history essay: it shows structure and rhetoric."
  }
};

const modeSelect = document.getElementById("modeSelect");
const lengthSelect = document.getElementById("lengthSelect");
const sectionsContainer = document.getElementById("sectionsContainer");
const totalWordsEl = document.getElementById("totalWords");
const timeEstimateEl = document.getElementById("timeEstimate");
const statusText = document.getElementById("statusText");
const plannerList = document.getElementById("plannerList");
const stemsBox = document.getElementById("stemsBox");
const devicesBox = document.getElementById("devicesBox");
const saveDraftBtn = document.getElementById("saveDraftBtn");
const resetBtn = document.getElementById("resetBtn");
const exportBtn = document.getElementById("exportBtn");
const exemplarAccordion = document.getElementById("exemplarAccordion");
const exemplarIntro = document.getElementById("exemplarIntro");
const exemplarLevelSelect = document.getElementById("exemplarLevelSelect");
const annotTooltipEl = document.getElementById("annotTooltip");

let autosaveTimer = null;
let fileAutosaveTimer = null;
let backupTimer = null;
let isDirty = false;
let lastLocalSaveAt = 0;
let fileHandle = null;
let state = loadState();

function normalizeKey(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** Expand or collapse all 8 exemplar section panels (paragraphs) at once. */
function applyExemplarSectionsExpandedUI() {
  if (!exemplarAccordion) return;
  const expanded = state.exemplarSectionsExpanded !== false;
  exemplarAccordion.querySelectorAll(".exemplar-block").forEach((wrap) => {
    const head = wrap.querySelector(".exemplar-block-head");
    wrap.classList.toggle("open", expanded);
    if (head) head.setAttribute("aria-expanded", expanded ? "true" : "false");
  });
  const btn = document.getElementById("exemplarExpandCollapseBtn");
  if (btn) {
    btn.textContent = expanded ? "Collapse all" : "Expand all";
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
  }
  if (!expanded) hideAnnotTooltip();
}

function applyEditorFont() {
  let px = Number(state.editorFontPx);
  if (!Number.isFinite(px)) px = EDITOR_FONT_DEFAULT;
  px = Math.min(EDITOR_FONT_MAX, Math.max(EDITOR_FONT_MIN, Math.round(px)));
  state.editorFontPx = px;
  const panel = document.querySelector(".panel-right");
  if (panel) panel.style.setProperty("--editor-fs", `${px}px`);
  const label = document.getElementById("fontSizeLabel");
  if (label) label.textContent = `${px}px`;
  const lo = document.getElementById("fontSmaller");
  const hi = document.getElementById("fontLarger");
  if (lo) lo.disabled = px <= EDITOR_FONT_MIN;
  if (hi) hi.disabled = px >= EDITOR_FONT_MAX;
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const defaults = {
    mode: "ted",
    length: "5",
    sections: {},
    exemplarLevel: "y9",
    editorFontPx: EDITOR_FONT_DEFAULT,
    exemplarSectionsExpanded: true
  };
  if (!raw) {
    return { ...defaults };
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed.exemplarLevel || !["y9", "y12"].includes(parsed.exemplarLevel)) {
      parsed.exemplarLevel = "y9";
    }
    const fp = Number(parsed.editorFontPx);
    if (!Number.isFinite(fp) || fp < EDITOR_FONT_MIN || fp > EDITOR_FONT_MAX) {
      parsed.editorFontPx = EDITOR_FONT_DEFAULT;
    } else {
      parsed.editorFontPx = Math.round(fp);
    }
    if (typeof parsed.exemplarSectionsExpanded !== "boolean") {
      if (typeof parsed.exemplarCollapsed === "boolean") {
        parsed.exemplarSectionsExpanded = !parsed.exemplarCollapsed;
      } else {
        parsed.exemplarSectionsExpanded = true;
      }
    }
    delete parsed.exemplarCollapsed;
    return parsed;
  } catch {
    return { ...defaults };
  }
}

function saveState(showStatus = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  lastLocalSaveAt = Date.now();
  isDirty = false;
  if (showStatus) {
    statusText.textContent = `Saved locally ${new Date().toLocaleTimeString()} (autosave every 2s)`;
  }
}

function scheduleAutosave() {
  if (autosaveTimer) clearTimeout(autosaveTimer);
  isDirty = true;
  autosaveTimer = setTimeout(() => saveState(true), LOCAL_AUTOSAVE_MS);
}

function saveBackupSnapshot() {
  const snapshot = {
    timestamp: new Date().toISOString(),
    data: state
  };
  localStorage.setItem(BACKUP_STORAGE_KEY, JSON.stringify(snapshot));
}

function getDraftPayload() {
  return {
    exportedAt: new Date().toISOString(),
    app: "Speak Builder",
    state
  };
}

async function saveDraftToFile(showStatus = true) {
  if (!fileHandle) return false;
  try {
    const writable = await fileHandle.createWritable();
    await writable.write(JSON.stringify(getDraftPayload(), null, 2));
    await writable.close();
    if (showStatus) {
      statusText.textContent = `Saved to file ${new Date().toLocaleTimeString()} (autosave every 10s)`;
    }
    return true;
  } catch (error) {
    statusText.textContent = "File autosave failed. Click Save Draft... to reconnect.";
    return false;
  }
}

function downloadDraftFallback() {
  const blob = new Blob([JSON.stringify(getDraftPayload(), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  const dateTag = new Date().toISOString().replace(/[:.]/g, "-");
  a.href = URL.createObjectURL(blob);
  a.download = `speak-builder-draft-${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(a.href);
}

async function promptSaveDraft() {
  const hasPicker = typeof window.showSaveFilePicker === "function";
  const secure = typeof window.isSecureContext === "boolean" ? window.isSecureContext : true;

  if (!hasPicker || !secure) {
    const hint = !secure
      ? "Serve this folder over http://localhost (Live Preview / Live Server) so the Mac save dialog can open—not opening the file straight from disk."
      : "This browser has no file save dialog (try Chrome, Edge, or Arc on Mac).";
    downloadDraftFallback();
    statusText.textContent = `${hint} A copy went to Downloads (${new Date().toLocaleTimeString()}).`;
    return;
  }

  try {
    fileHandle = await window.showSaveFilePicker({
      suggestedName: `speak-builder-draft-${new Date().toISOString().slice(0, 10)}.json`
    });
    const ok = await saveDraftToFile(true);
    if (!ok) {
      statusText.textContent = "Could not write that file. Pick another location or try again.";
    }
    return;
  } catch (error) {
    if (error && error.name === "AbortError") return;
    console.warn("Save Draft picker", error);
    const sec =
      error && (error.name === "SecurityError" || error.name === "NotAllowedError")
        ? " Open the site over http://127.0.0.1 or localhost (not file://)."
        : "";
    statusText.textContent = `Save dialog failed.${sec}`;
  }
}

function startBackgroundSaves() {
  if (fileAutosaveTimer) clearInterval(fileAutosaveTimer);
  if (backupTimer) clearInterval(backupTimer);

  fileAutosaveTimer = setInterval(() => {
    if (!fileHandle || !isDirty) return;
    saveDraftToFile(false);
  }, FILE_AUTOSAVE_MS);

  backupTimer = setInterval(() => {
    if (Date.now() - lastLocalSaveAt > BACKUP_INTERVAL_MS) saveState(false);
    saveBackupSnapshot();
  }, BACKUP_INTERVAL_MS);
}

function countWords(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function getTargets(lengthValue) {
  return LENGTH_TARGETS[lengthValue] || LENGTH_TARGETS[5];
}

function sectionTargetWords(index) {
  const targets = getTargets(state.length);
  const ratio = targets.parts[index] || 0;
  return Math.round((targets.total * ratio) / 100);
}

function renderPlanner() {
  const targets = getTargets(state.length);
  plannerList.innerHTML = "";
  SECTION_DEFS.forEach((section, idx) => {
    const item = document.createElement("li");
    const target = sectionTargetWords(idx);
    item.textContent = `${section.title}: ${target} words (${Math.round((target / WORDS_PER_MIN) * 60)} sec)`;
    plannerList.appendChild(item);
  });
  const modeTip = document.createElement("li");
  modeTip.textContent = MODE_TIPS[state.mode];
  modeTip.className = "muted";
  plannerList.appendChild(modeTip);
}

function renderStems() {
  stemsBox.innerHTML = "";
  Object.entries(STEMS).forEach(([key, stems]) => {
    const box = document.createElement("div");
    box.className = "stems-item";
    const title = document.createElement("h4");
    title.textContent = key[0].toUpperCase() + key.slice(1);
    const ul = document.createElement("ul");
    stems.forEach((stem) => {
      const li = document.createElement("li");
      li.textContent = stem;
      ul.appendChild(li);
    });
    box.append(title, ul);
    stemsBox.appendChild(box);
  });
}

function renderDevices() {
  devicesBox.innerHTML = "";
  DEVICES.forEach((device) => {
    const box = document.createElement("div");
    box.className = "device-item";
    box.dataset.deviceKey = normalizeKey(device.name);

    const head = document.createElement("div");
    head.className = "device-head";
    const title = document.createElement("div");
    title.className = "device-title";
    title.textContent = device.name;

    const tags = document.createElement("div");
    tags.className = "device-tags";
    device.tags.forEach((tagName) => {
      const tag = document.createElement("span");
      tag.className = `tag ${tagName}`;
      tag.textContent = tagName[0].toUpperCase() + tagName.slice(1);
      tags.appendChild(tag);
    });

    const desc = document.createElement("div");
    desc.className = "device-desc";
    desc.textContent = device.desc;
    const example = document.createElement("div");
    example.className = "device-example";
    example.textContent = `Example: ${device.example}`;

    head.append(title, tags);
    box.append(head, desc, example);
    devicesBox.appendChild(box);
  });
}

function openTab(tab) {
  const targetBtn = document.querySelector(`.tab[data-tab="${tab}"]`);
  if (!targetBtn) return;
  document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b === targetBtn));
  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.toggle("active", content.id === `tab-${tab}`);
  });
}

let exemplarAnnotCounter = 0;

function positionAnnotTooltip(anchorEl) {
  if (!annotTooltipEl || annotTooltipEl.hidden) return;
  const rect = anchorEl.getBoundingClientRect();
  const margin = 8;
  let top = rect.bottom + margin;
  let left = rect.left;
  annotTooltipEl.style.visibility = "hidden";
  annotTooltipEl.removeAttribute("hidden");
  const tipRect = annotTooltipEl.getBoundingClientRect();
  if (left + tipRect.width > window.innerWidth - margin) {
    left = window.innerWidth - tipRect.width - margin;
  }
  if (left < margin) left = margin;
  if (top + tipRect.height > window.innerHeight - margin) {
    top = rect.top - tipRect.height - margin;
  }
  if (top < margin) top = margin;
  annotTooltipEl.style.left = `${left}px`;
  annotTooltipEl.style.top = `${top}px`;
  annotTooltipEl.style.visibility = "visible";
}

function showAnnotTooltip(anchorEl, device, appeals, explain) {
  if (!annotTooltipEl) return;
  annotTooltipEl.innerHTML = `<strong>${device}</strong><span class="annot-pe">${appeals}</span>${explain}`;
  annotTooltipEl.hidden = false;
  positionAnnotTooltip(anchorEl);
}

function hideAnnotTooltip() {
  if (!annotTooltipEl) return;
  annotTooltipEl.hidden = true;
  annotTooltipEl.textContent = "";
}

function bindAnnotSpan(span) {
  const device = span.dataset.device;
  const appeals = span.dataset.appeals;
  const explain = span.dataset.explain;
  const open = () => showAnnotTooltip(span, device, appeals, explain);
  const close = () => hideAnnotTooltip();
  span.addEventListener("mouseenter", open);
  span.addEventListener("mouseleave", close);
  span.addEventListener("focus", open);
  span.addEventListener("blur", close);
}

function renderExemplar() {
  if (!exemplarAccordion) return;
  exemplarAccordion.innerHTML = "";
  exemplarAnnotCounter = 0;

  const level = state.exemplarLevel === "y12" ? "y12" : "y9";
  const blocks = level === "y12" ? EXEMPLAR_BLOCKS_Y12 : EXEMPLAR_BLOCKS_Y9;
  const meta = EXEMPLAR_META[level];

  if (exemplarIntro && meta) {
    exemplarIntro.innerHTML = meta.introHtml;
  }

  const titleRow = document.createElement("div");
  titleRow.className = "exemplar-title-row muted";
  titleRow.style.marginBottom = "6px";
  titleRow.style.fontSize = "0.8rem";
  titleRow.innerHTML = meta ? meta.titleRowHtml : "";
  exemplarAccordion.appendChild(titleRow);

  blocks.forEach((block) => {
    const wrap = document.createElement("div");
    wrap.className = "exemplar-block";

    const head = document.createElement("button");
    head.type = "button";
    head.className = "exemplar-block-head";
    head.setAttribute("aria-expanded", "false");
    head.innerHTML = `<span>${block.title}</span><span class="exemplar-chev" aria-hidden="true">▸</span>`;
    head.addEventListener("click", () => {
      const isOpen = wrap.classList.toggle("open");
      head.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    const body = document.createElement("div");
    body.className = "exemplar-block-body";

    block.runs.forEach((run) => {
      if (!run.device) {
        body.appendChild(document.createTextNode(run.text));
        return;
      }
      exemplarAnnotCounter += 1;
      const span = document.createElement("span");
      span.className = "exemplar-annot";
      span.tabIndex = 0;
      span.dataset.device = run.device;
      span.dataset.appeals = run.appeals;
      span.dataset.explain = run.explain;
      span.appendChild(document.createTextNode(run.text));
      const sup = document.createElement("sup");
      sup.className = "exemplar-annot-num";
      sup.textContent = String(exemplarAnnotCounter);
      span.appendChild(sup);
      bindAnnotSpan(span);
      body.appendChild(span);
    });

    wrap.append(head, body);
    exemplarAccordion.appendChild(wrap);
  });

  applyExemplarSectionsExpandedUI();
}

function focusDeviceByName(deviceName) {
  openTab("devices");
  const key = normalizeKey(deviceName);
  const card = devicesBox.querySelector(`.device-item[data-device-key="${key}"]`);
  if (!card) return;
  devicesBox.querySelectorAll(".device-item.device-focus").forEach((item) => {
    item.classList.remove("device-focus");
  });
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  // Force reflow so repeated clicks retrigger animation.
  void card.offsetWidth;
  card.classList.add("device-focus");
}

function ensureSectionValues() {
  SECTION_DEFS.forEach((s) => {
    if (typeof state.sections[s.id] !== "string") state.sections[s.id] = "";
  });
}

function renderSections() {
  ensureSectionValues();
  sectionsContainer.innerHTML = "";
  const tpl = document.getElementById("sectionTemplate");
  SECTION_DEFS.forEach((section, idx) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    const target = sectionTargetWords(idx);
    const h3 = node.querySelector("h3");
    const meta = node.querySelector(".section-meta");
    const prompt = node.querySelector(".prompt");
    const deviceChips = node.querySelector(".section-device-chips");
    const textarea = node.querySelector("textarea");
    const count = node.querySelector(".section-count");
    const tip = node.querySelector(".section-tip");

    h3.textContent = section.title;
    meta.textContent = `Target ${Math.max(20, target - 15)}-${target + 15} words`;
    prompt.textContent = section.prompt;
    const suggestions = SECTION_DEVICE_SUGGESTIONS[section.id] || [];
    deviceChips.innerHTML = "";
    suggestions.forEach((name) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "section-device-chip";
      chip.textContent = name;
      chip.addEventListener("click", () => focusDeviceByName(name));
      deviceChips.appendChild(chip);
    });
    tip.textContent = MODE_TIPS[state.mode];
    textarea.value = state.sections[section.id] || "";
    textarea.dataset.sectionId = section.id;

    const update = () => {
      state.sections[section.id] = textarea.value;
      const words = countWords(textarea.value);
      count.textContent = `${words} words`;
      updateTotals();
      scheduleAutosave();
    };

    textarea.addEventListener("input", update);
    textarea.addEventListener("blur", () => saveState(true));
    update();
    sectionsContainer.appendChild(node);
  });
}

function updateTotals() {
  const target = getTargets(state.length).total;
  const total = SECTION_DEFS.reduce((sum, s) => sum + countWords(state.sections[s.id] || ""), 0);
  totalWordsEl.textContent = `${total} / ${target}`;
  timeEstimateEl.textContent = `~${(total / WORDS_PER_MIN).toFixed(1)} min spoken`;
}

function setupTabs() {
  const tabRow = document.getElementById("tabRow");
  tabRow.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-tab]");
    if (!btn) return;
    openTab(btn.dataset.tab);
  });
}

function clearDraft() {
  if (!window.confirm("Clear all sections?")) return;
  state.sections = {};
  renderSections();
  saveState(true);
}

function exportToWord() {
  const modeLabel = modeSelect.options[modeSelect.selectedIndex].text;
  const html = `
    <html>
      <head><meta charset="utf-8"><title>Speak Builder Export</title></head>
      <body>
        <h1>${modeLabel} Draft</h1>
        <p><strong>Length target:</strong> ${state.length} minutes</p>
        ${SECTION_DEFS.map((s) => `
          <h2>${s.title}</h2>
          <p>${(state.sections[s.id] || "").replace(/\n/g, "<br>")}</p>
        `).join("")}
      </body>
    </html>
  `;
  const blob = new Blob(["\ufeff", html], { type: "application/msword" });
  const a = document.createElement("a");
  const dateTag = new Date().toISOString().slice(0, 10);
  a.href = URL.createObjectURL(blob);
  a.download = `speak-builder-${state.mode}-${dateTag}.doc`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(a.href);
}

function bindTopControls() {
  modeSelect.value = state.mode;
  lengthSelect.value = state.length;

  modeSelect.addEventListener("change", () => {
    state.mode = modeSelect.value;
    renderPlanner();
    renderSections();
    saveState(true);
  });

  lengthSelect.addEventListener("change", () => {
    state.length = lengthSelect.value;
    renderPlanner();
    renderSections();
    updateTotals();
    saveState(true);
  });

  resetBtn.addEventListener("click", clearDraft);
  saveDraftBtn.addEventListener("click", promptSaveDraft);
  exportBtn.addEventListener("click", exportToWord);

  if (exemplarLevelSelect) {
    exemplarLevelSelect.value = state.exemplarLevel || "y9";
    exemplarLevelSelect.addEventListener("change", () => {
      state.exemplarLevel = exemplarLevelSelect.value;
      renderExemplar();
      saveState(true);
    });
  }

  const exemplarExpandCollapseBtn = document.getElementById("exemplarExpandCollapseBtn");
  applyExemplarSectionsExpandedUI();
  if (exemplarExpandCollapseBtn) {
    exemplarExpandCollapseBtn.addEventListener("click", () => {
      state.exemplarSectionsExpanded = !state.exemplarSectionsExpanded;
      applyExemplarSectionsExpandedUI();
      saveState(true);
    });
  }

  const fontSmaller = document.getElementById("fontSmaller");
  const fontLarger = document.getElementById("fontLarger");
  applyEditorFont();
  if (fontSmaller) {
    fontSmaller.addEventListener("click", () => {
      state.editorFontPx = (state.editorFontPx || EDITOR_FONT_DEFAULT) - 1;
      applyEditorFont();
      saveState(true);
    });
  }
  if (fontLarger) {
    fontLarger.addEventListener("click", () => {
      state.editorFontPx = (state.editorFontPx || EDITOR_FONT_DEFAULT) + 1;
      applyEditorFont();
      saveState(true);
    });
  }
}

function init() {
  setupTabs();
  bindTopControls();
  renderPlanner();
  renderStems();
  renderDevices();
  renderExemplar();
  renderSections();
  updateTotals();
  startBackgroundSaves();
  window.addEventListener("beforeunload", () => {
    saveState(false);
    saveBackupSnapshot();
  });
  statusText.textContent = "Autosave on: local every 2s, backup every 30s.";
}

init();
