// Shared student list: used by alumni_coffee_chat_list.html and alumni_student_profile.html
// =====================================================================
// STUDENTS who asked this mentor for a coffee chat (placeholder info:
// fill in real requests here). Names match the students on match.html.
// The mentor is Ricky (Software Engineer: software engineering, web
// development, cloud / DevOps), so the messages ask about those careers.
//   initials  -> shown in the round avatar
//   tint      -> avatar color (any of the Demma pastel tints)
//   sent      -> when they reached out (shown as-is)
//   message   -> what they wrote to the mentor (the list shows a preview)
//   bio       -> a short "about me"
//   goals     -> what they'd like help with (same wording as the filter pages)
//   interests -> hobbies / interests
// =====================================================================
const STUDENTS = [
  {
    id: "emma", name: "Emma K.", initials: "EK", tint: "#C9EBDF",
    major: "Computer Science", year: "Junior", sent: "2 hours ago",
    message: "Hi Ricky! I'm a junior studying computer science, and I'd love to get to know more about your journey into software engineering, what your first internship was like, and how you prepared for interviews when you were starting out.",
    bio: "Junior studying computer science. I build small web apps for fun and I'm part of the campus coding club.",
    goals: ["Land an internship", "Improve my resume", "Prepare for interviews"],
    interests: ["Coding side projects", "Gaming", "Hiking & Outdoors"]
  },
  {
    id: "lorelai", name: "Lorelai G.", initials: "LG", tint: "#FFDCD1",
    major: "Business Administration", year: "Sophomore", sent: "Yesterday",
    message: "Hello Ricky! I'm a business major who recently got into web development. I'd love to learn more about your path, what your work at Brightline looks like, and how people from other backgrounds find their way into tech.",
    bio: "Sophomore in business administration. I run the marketing for our student entrepreneurship club and taught myself HTML and CSS to build its website.",
    goals: ["Switch career paths", "Build a portfolio", "Grow my network"],
    interests: ["Reading", "Photography", "Travel"]
  },
  {
    id: "ryan", name: "Ryan G.", initials: "RG", tint: "#D6E3FF",
    major: "Biology", year: "Senior", sent: "2 days ago",
    message: "Hi Ricky, I'm a senior in biology and I've started using Python and the cloud for my lab's research. I'd love to hear more about your experience with cloud and DevOps work, how you got into it, and what you enjoy most about it.",
    bio: "Senior biology major doing undergraduate research in a genetics lab. I write Python scripts to process our lab data and run them in the cloud.",
    goals: ["Get my first full-time job", "Switch career paths", "Prepare for interviews"],
    interests: ["Fitness", "Volunteering", "Music"]
  },
  {
    id: "kaiden", name: "Kaiden C.", initials: "KC", tint: "#E6DBFF",
    major: "Graphic Design", year: "Freshman", sent: "3 days ago",
    message: "Hey Ricky! I'm a design student who's getting into front-end development. I'd love to get to know more about how design and code come together in your work, and what you wish you'd known when you were first starting out.",
    bio: "Freshman in graphic design. I love branding and recently started coding my own portfolio site.",
    goals: ["Build a portfolio", "Land an internship"],
    interests: ["Art & Drawing", "Movies & TV", "Photography"]
  },
  {
    id: "sam", name: "Sam C.", initials: "SC", tint: "#FFEAB8",
    major: "Psychology", year: "Junior", sent: "1 week ago",
    message: "Hi Ricky! I'm a psychology major who's been enjoying my intro programming classes. I'd love to learn more about what a typical day looks like for you as a software engineer and what first drew you to the field.",
    bio: "Junior in psychology. I work as a research assistant studying how students learn online, and I'm minoring in computer science.",
    goals: ["Switch career paths", "Land an internship", "Grow my network"],
    interests: ["Reading", "Dancing", "Cooking & Baking"]
  }
];

// Mentor's choices, saved in this browser: { studentId: "chat" | "pass" }
const REQUESTS_KEY = "demma-mentor-requests";

function loadRequestChoices() {
  try { return JSON.parse(localStorage.getItem(REQUESTS_KEY)) || {}; }
  catch (e) { return {}; }
}

function saveRequestChoices(choices) {
  try { localStorage.setItem(REQUESTS_KEY, JSON.stringify(choices)); }
  catch (e) { /* storage blocked: page still works, just won't remember */ }
}
