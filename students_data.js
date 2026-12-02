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
    message: "Hi Ricky! I saw you're a software engineer at Brightline and I'd love to hear how you got your first internship. I'm applying for summer software engineering roles now and could really use advice on my resume and technical interviews.",
    bio: "Junior studying computer science. I build small web apps for fun and I'm part of the campus coding club.",
    goals: ["Land an internship", "Improve my resume", "Prepare for interviews"],
    interests: ["Coding side projects", "Gaming", "Hiking & Outdoors"]
  },
  {
    id: "lorelai", name: "Lorelai G.", initials: "LG", tint: "#FFDCD1",
    major: "Business Administration", year: "Sophomore", sent: "Yesterday",
    message: "Hello Ricky! I'm a business major but I've started learning web development on the side. Could we chat about how someone without a CS degree can break into building web apps, and which skills teams look for first?",
    bio: "Sophomore in business administration. I run the marketing for our student entrepreneurship club and taught myself HTML and CSS to build its website.",
    goals: ["Switch career paths", "Build a portfolio", "Grow my network"],
    interests: ["Reading", "Photography", "Travel"]
  },
  {
    id: "ryan", name: "Ryan G.", initials: "RG", tint: "#D6E3FF",
    major: "Biology", year: "Senior", sent: "2 days ago",
    message: "Hi Ricky, I'm graduating this spring and I've been using Python and cloud tools for my lab's data pipelines. I'm curious about cloud and DevOps roles. Which skills or certifications would you learn first?",
    bio: "Senior biology major doing undergraduate research in a genetics lab. I write Python scripts to process our lab data and run them in the cloud.",
    goals: ["Get my first full-time job", "Switch career paths", "Prepare for interviews"],
    interests: ["Fitness", "Volunteering", "Music"]
  },
  {
    id: "kaiden", name: "Kaiden C.", initials: "KC", tint: "#E6DBFF",
    major: "Graphic Design", year: "Freshman", sent: "3 days ago",
    message: "Hey Ricky! I'm a design major who's getting into front-end web development. Would you be open to looking at a couple of websites I've built and telling me what to work on before applying for developer internships?",
    bio: "Freshman in graphic design. I love branding and recently started coding my own portfolio site.",
    goals: ["Build a portfolio", "Land an internship"],
    interests: ["Art & Drawing", "Movies & TV", "Photography"]
  },
  {
    id: "sam", name: "Sam C.", initials: "SC", tint: "#FFEAB8",
    major: "Psychology", year: "Junior", sent: "1 week ago",
    message: "Hi Ricky! I've been taking intro programming classes and really enjoy them. What does a typical day look like as a software engineer, and is it realistic to switch into the field from psychology?",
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
