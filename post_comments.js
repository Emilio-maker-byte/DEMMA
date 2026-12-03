// Shared post comments: used by post.html and home_alumni.html
// (needs posts_data.js and students_data.js)
// =====================================================================
// One list of student comments on Ricky's posts, so the post page and the
// mentor's home always show the same thing.
//   post      -> which post (matches the id="post-#" sections in post.html)
//   student   -> id from students_data.js (avatar color + initials)
//   hoursAgo  -> used to find the most recent comment
//   sent      -> how the time is shown
// =====================================================================
// Post titles by id (from posts_data.js)
const POST_TITLES = Object.fromEntries(POSTS.map(p => [p.id, p.title]));

// Only a mentor's official mentees see their posts, so these are all from
// Ricky's mentees (Kaiden and Sam).
const POST_COMMENTS = [
  { id: "c1", post: "post-1", student: "sam", hoursAgo: 40, sent: "2 days ago",
    text: "JOIN! This sounds awesome." },
  { id: "c3", post: "post-2", student: "sam", hoursAgo: 72, sent: "3 days ago",
    text: "Can we join virtually if we can't make it in person?" },
  { id: "c5", post: "post-3", student: "kaiden", hoursAgo: 150, sent: "6 days ago",
    text: "Interested! Just sent you a message." },
  { id: "c6", post: "post-3", student: "sam", hoursAgo: 140, sent: "6 days ago",
    text: "Is this open to juniors too?" },
  { id: "c4", post: "post-1", student: "kaiden", hoursAgo: 2, sent: "2 hours ago",
    text: "JOIN! Would a designer be helpful on a hackathon team? I'd love to work on the UI." }
];

// ----- Comments people typed on post.html (saved in this browser) -----
// [{ id, post, role: "student" | "mentor", text, at }]
// A student's comment counts as Emma's, so it also shows up on Ricky's home.
const MY_COMMENTS_KEY = "demma-my-post-comments";

function loadMyComments() {
  try {
    const saved = JSON.parse(localStorage.getItem(MY_COMMENTS_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) { return []; }
}

function saveMyComments(list) {
  try { localStorage.setItem(MY_COMMENTS_KEY, JSON.stringify(list)); }
  catch (e) { /* storage blocked: shows until you leave the page */ }
}

// "Just now", "5 min ago", "3 hours ago", "2 days ago"
function timeAgo(iso) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "Yesterday" : `${days} days ago`;
}

// Every student comment: the demo ones + the ones typed as the student
function allPostComments() {
  const typed = loadMyComments()
    .filter(c => c.role === "student")
    .map(c => ({
      id: c.id, post: c.post, student: "emma", mine: true, text: c.text,
      hoursAgo: (Date.now() - new Date(c.at)) / 3600000, sent: timeAgo(c.at)
    }));
  return POST_COMMENTS.concat(typed);
}

// Student comments on one mentor's posts
function commentsForMentor(mentorId = "ricky") {
  return allPostComments().filter(c => (postById(c.post) || {}).mentor === mentorId);
}

// Newest comment on a mentor's posts (Ricky's by default)
function mostRecentComment(mentorId = "ricky") {
  return commentsForMentor(mentorId).sort((a, b) => a.hoursAgo - b.hoursAgo)[0];
}

// Comments on one post, oldest first (the order they appear on the post)
function commentsFor(postId) {
  return allPostComments().filter(c => c.post === postId).sort((a, b) => b.hoursAgo - a.hoursAgo);
}

// The student who wrote a comment (needs students_data.js)
function commentAuthor(comment) {
  return STUDENTS.find(s => s.id === comment.student) || { name: "A student", initials: "?", tint: "#C9EBDF" };
}

// The mentor's replies, saved in this browser: { commentId: ["reply", ...] }
const POST_ANSWERS_KEY = "demma-post-answers";

function loadPostAnswers() {
  try { return JSON.parse(localStorage.getItem(POST_ANSWERS_KEY)) || {}; }
  catch (e) { return {}; }
}

function savePostAnswers(value) {
  try { localStorage.setItem(POST_ANSWERS_KEY, JSON.stringify(value)); }
  catch (e) { /* storage blocked: still shows until you leave the page */ }
}
