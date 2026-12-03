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

// Only students send requests; mentors approve or decline them.
// Demo starting point: Ricky already has two mentees (Kaiden and Sam) and
// Emma has asked him to be her mentor. Emma already has one mentor (Jordan).
const MENTORSHIP_SEED = {
  mentor: { emma: "incoming", kaiden: "accepted", sam: "accepted" },
  student: { jordan: "accepted" }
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

// People this side has coffee chatted with (the only ones who can be asked).
// Matches who shows up in messages.html.
const COFFEE_CHAT_SEED = { mentor: ["emma", "kaiden", "sam"], student: ["ricky", "jordan"] };

function coffeeChatPeople(side) {
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (e) { return fallback; }
  };
  const threads = read("demma-messages-v3", {});
  const people = side === "student" ? MENTORS : STUDENTS;
  const choices = side === "student"
    ? read("demma-coffee-chat-swipes", {})   // student swiped "chat" on a mentor
    : read("demma-mentor-requests", {});     // mentor tapped Message on a student
  return people.filter(p =>
    COFFEE_CHAT_SEED[side].includes(p.id) ||
    choices[p.id] === "chat" ||
    threads[`${side}:${p.id}`]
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
    if (prev[s] === undefined) delete states[id]; else states[id] = prev[s];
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
  if (COFFEE_CHAT_SEED.mentor.includes(id)) return true;
  let threads = {};
  try { threads = JSON.parse(localStorage.getItem("demma-messages-v3")) || {}; } catch (e) {}
  const thread = threads["mentor:" + id];
  return !!(thread && Array.isArray(thread.messages) && thread.messages.some(m => m.sender === "mentor"));
}

// Ids of students whose request the mentor hasn't looked at yet
function newRequestIds() {
  const seen = loadSeenRequests();
  const talked = new Set(STUDENTS.filter(s => mentorMessaged(s.id)).map(s => s.id));
  return STUDENTS.filter(s => !seen[s.id] && !talked.has(s.id)).map(s => s.id);
}
