// Shared mentorship requests: used by match.html and messages.html
// =====================================================================
// Flow: coffee chat first, then the student asks to make it official and
// the mentor accepts or declines.
//
// Saved per side ("student" or "mentor") as { personId: status }:
//   sent      -> (student) I asked; waiting for the mentor to accept
//   incoming  -> (mentor) the student asked; I can accept or decline
//   accepted  -> official mentorship
//   declined  -> I declined their request
//   ended     -> (mentor) ended the mentorship on mentorship.html
// No entry means nobody has asked yet.
// =====================================================================
const MENTORSHIP_KEY = side => "demma-mentorship-" + side;

// Emma <-> Ricky's real chat (one conversation both sides use, in messages.html)
const SHARED_CHAT_KEY = "shared:emma-ricky";

// Only students send requests; mentors approve or decline them.
// Starting story (the same on every page):
//   - Ricky already has two mentees (Kaiden and Sam)
//   - Emma already has one mentor (Jordan)
//   - Emma added Ricky, they had a coffee chat in Messages, and she has asked
//     him to be her mentor: waiting for Ricky to accept or decline
// "none" = nobody has asked (saved instead of deleting, so the starting
// story doesn't come back after someone cancels).
const MENTORSHIP_SEED = {
  mentor: { emma: "incoming", kaiden: "accepted", sam: "accepted" },
  student: { ricky: "sent", jordan: "accepted" }
};

function loadMentorship(side) {
  try {
    const saved = JSON.parse(localStorage.getItem(MENTORSHIP_KEY(side)));
    // Saved choices win; demo people added later still show up
    if (saved && typeof saved === "object") return Object.assign({}, MENTORSHIP_SEED[side], saved);
  } catch (e) { /* storage blocked: fall back to the demo seed */ }
  return Object.assign({}, MENTORSHIP_SEED[side]);
}

function saveMentorship(side, states) {
  try { localStorage.setItem(MENTORSHIP_KEY(side), JSON.stringify(states)); }
  catch (e) { /* storage blocked: page still works, just won't remember */ }
}

// Where an official mentorship lives for each side
const MENTORSHIP_PAGE = {
  mentor: name => `mentorship.html?with=${encodeURIComponent(name)}`,
  student: name => `student_mentorship.html?with=${encodeURIComponent(name)}`
};

// People who already had a coffee chat before the demo starts.
// Emma <-> Ricky's chat is the shared one below; the others start with a
// couple of messages in messages.html.
const COFFEE_CHAT_SEED = { mentor: ["emma", "kaiden", "sam"], student: ["ricky", "jordan"] };

// ----- Emma and Ricky's coffee chat so far (starting story) -----
// Saved once, so every page (Messages, both coffee chat lists, the "New"
// counts) sees the same conversation. After that it's whatever they type.
function sharedChatSeed() {
  const ago = hours => new Date(Date.now() - hours * 3600000).toISOString();
  return {
    peerId: "shared",
    messages: [
      { id: "seed-1", sender: "student", createdAt: ago(50),
        text: "Hi Ricky! I'm a junior studying computer science, and I'd love to get to know more about your journey into software engineering and how you prepared for interviews when you were starting out." },
      { id: "seed-2", sender: "mentor", createdAt: ago(46),
        text: "Hi Emma, great to meet you! I got into software engineering through a campus coding club, and for interviews I practiced problems out loud with friends. Happy to share more. What are you working on right now?" },
      { id: "seed-3", sender: "student", createdAt: ago(26),
        text: "I'm applying for summer internships and building a portfolio site. Thanks so much for the advice on talking through problems out loud!" },
      { id: "seed-4", sender: "mentor", createdAt: ago(25),
        text: "That's a great plan. Send me your portfolio when it's ready and I'll take a look!" },
      { id: "seed-5", sender: "student", createdAt: ago(2),
        text: "I've really enjoyed getting to know you, Ricky! I just sent a request to make our mentorship official." }
    ],
    unreadFor: { mentor: true, student: false },
    seenAt: { student: ago(2) }
  };
}
(function saveSharedChatOnce() {
  try {
    const threads = JSON.parse(localStorage.getItem("demma-messages-v3")) || {};
    if (!threads[SHARED_CHAT_KEY]) {
      threads[SHARED_CHAT_KEY] = sharedChatSeed();
      localStorage.setItem("demma-messages-v3", JSON.stringify(threads));
    }
  } catch (e) { /* storage blocked */ }
})();

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch (e) { return fallback; }
}

// ----- Emma adding Ricky (swiping right on him) -----
// The swipe page saves when she added each mentor, so Ricky's request list
// can say "Just now" / "5 min ago".
const ADDED_AT_KEY = "demma-coffee-chat-added-at";
function rememberAdded(mentorId) {
  const at = readStore(ADDED_AT_KEY, {});
  at[mentorId] = new Date().toISOString();
  try { localStorage.setItem(ADDED_AT_KEY, JSON.stringify(at)); } catch (e) {}
}
function emmaAddedRicky() {
  return COFFEE_CHAT_SEED.student.includes(DEMO_USER.mentor.id) ||
    readStore("demma-coffee-chat-swipes", {})[DEMO_USER.mentor.id] === "chat";
}

// Coffee chat requests Ricky sees: the demo students, plus Emma once she has
// added him. Her card shows the first thing she wrote to him (if anything).
function coffeeRequests() {
  const others = STUDENTS.filter(s => s.id !== DEMO_USER.student.id);
  if (!emmaAddedRicky()) return others;
  const emma = STUDENTS.find(s => s.id === DEMO_USER.student.id);
  const thread = readStore("demma-messages-v3", {})[SHARED_CHAT_KEY];
  const first = thread && (thread.messages || []).find(m => m.sender === "student");
  const at = (first && first.createdAt) || readStore(ADDED_AT_KEY, {})[DEMO_USER.mentor.id];
  const ago = iso => {
    if (!iso) return "Just now";
    const mins = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
    const days = Math.round(hours / 24);
    return days === 1 ? "Yesterday" : `${days} days ago`;
  };
  return [Object.assign({}, emma, {
    sent: ago(at),
    message: first ? first.text : `${emma.name.split(" ")[0]} added you to her coffee chat list. Say hi to start your chat!`
  })].concat(others);
}

function coffeeChatPeople(side) {
  const threads = readStore("demma-messages-v3", {});
  if (side === "student") {
    // Only the mentors you added, plus the ones you already had a chat with
    const swipes = readStore("demma-coffee-chat-swipes", {});
    return MENTORS.filter(p => COFFEE_CHAT_SEED.student.includes(p.id) || swipes[p.id] === "chat");
  }
  const choices = readStore("demma-mentor-requests", {}); // mentor tapped Message on a student
  return coffeeRequests().filter(p =>
    COFFEE_CHAT_SEED.mentor.includes(p.id) ||
    choices[p.id] === "chat" ||
    threads[`mentor:${p.id}`] ||
    (p.id === DEMO_USER.student.id && threads[SHARED_CHAT_KEY] && threads[SHARED_CHAT_KEY].messages.length)
  );
}

// =====================================================================
// Ending a mentorship (mentorship.html / student_mentorship.html)
// =====================================================================
// Who is using each side of this demo. When one of them ends a mentorship
// with the other, it ends on both sides.
const DEMO_USER = {
  student: { id: "emma", name: "Emma K." },
  mentor: { id: "ricky", name: "Ricky" }
};
const OTHER_SIDE = { student: "mentor", mentor: "student" };

// Notices shown on both home pages: [{ id, mentor, student, endedBy,
// reason, at, prev, seen }] where mentor/student are { id, name }
const NOTICES_KEY = "demma-mentorship-notices";

function loadNotices() {
  try {
    const saved = JSON.parse(localStorage.getItem(NOTICES_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) { return []; }
}

function saveNotices(list) {
  try { localStorage.setItem(NOTICES_KEY, JSON.stringify(list)); }
  catch (e) { /* storage blocked */ }
}

// The pair a mentorship belongs to, seen from one side
function mentorshipPair(side, partner) {
  const me = DEMO_USER[side];
  return side === "mentor" ? { mentor: me, student: partner } : { mentor: partner, student: me };
}

const samePair = (n, pair) => n.mentor.id === pair.mentor.id && n.student.id === pair.student.id;

// The latest "ended" notice for this pair (who ended it and why)
function endNoticeFor(side, partner) {
  const pair = mentorshipPair(side, partner);
  return loadNotices().filter(n => samePair(n, pair)).pop() || null;
}

// End it: save "ended" for both people and leave both a notice
function endMentorship(side, partner, reason) {
  const other = OTHER_SIDE[side];
  const pair = mentorshipPair(side, partner);
  const mine = loadMentorship(side);
  const prev = { [side]: mine[partner.id] };
  mine[partner.id] = "ended";
  saveMentorship(side, mine);

  // The other person uses this demo too (Emma <-> Ricky): end it for them as well
  if (partner.id === DEMO_USER[other].id) {
    const theirs = loadMentorship(other);
    prev[other] = theirs[DEMO_USER[side].id];
    theirs[DEMO_USER[side].id] = "ended";
    saveMentorship(other, theirs);
  }

  const notices = loadNotices().filter(n => !samePair(n, pair));
  notices.push({
    id: Date.now(), mentor: pair.mentor, student: pair.student,
    endedBy: side, reason: reason, at: new Date().toISOString(),
    prev: prev, seen: { [side]: false, [other]: false }
  });
  saveNotices(notices);
}

// Undo right after ending: put both sides back the way they were
function undoEndMentorship(side, partner) {
  const pair = mentorshipPair(side, partner);
  const notice = endNoticeFor(side, partner);
  const prev = (notice && notice.prev) || { [side]: "accepted" };
  const restore = (s, id) => {
    if (!(s in prev)) return;
    const states = loadMentorship(s);
    states[id] = prev[s] === undefined ? "none" : prev[s];
    saveMentorship(s, states);
  };
  restore(side, partner.id);
  restore(OTHER_SIDE[side], DEMO_USER[side].id);
  saveNotices(loadNotices().filter(n => !samePair(n, pair)));
}

// =====================================================================
// "New" coffee chat requests (alumni Coffee Chats list + home card)
// =====================================================================
// A request is new until the mentor opens that student's profile or
// messages them. Shown as a light blue "New" pill (not red: new isn't bad).
const SEEN_REQUESTS_KEY = "demma-coffee-chat-seen";

function loadSeenRequests() {
  try { return JSON.parse(localStorage.getItem(SEEN_REQUESTS_KEY)) || {}; }
  catch (e) { return {}; }
}

function markRequestSeen(id) {
  const seen = loadSeenRequests();
  if (seen[id]) return;
  seen[id] = true;
  try { localStorage.setItem(SEEN_REQUESTS_KEY, JSON.stringify(seen)); }
  catch (e) { /* storage blocked */ }
}

// Has the mentor written to this student? (demo chats count)
function mentorMessaged(id) {
  let threads = {};
  try { threads = JSON.parse(localStorage.getItem("demma-messages-v3")) || {}; } catch (e) {}
  const isEmma = id === DEMO_USER.student.id;
  if (!isEmma && COFFEE_CHAT_SEED.mentor.includes(id)) return true;
  const thread = threads[isEmma ? SHARED_CHAT_KEY : "mentor:" + id];
  return !!(thread && Array.isArray(thread.messages) && thread.messages.some(m => m.sender === "mentor"));
}

// Ids of students whose request the mentor hasn't looked at yet
function newRequestIds() {
  const seen = loadSeenRequests();
  const requests = coffeeRequests();
  const talked = new Set(requests.filter(s => mentorMessaged(s.id)).map(s => s.id));
  return requests.filter(s => !seen[s.id] && !talked.has(s.id)).map(s => s.id);
}
