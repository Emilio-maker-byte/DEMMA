// Opportunity posts: used by post.html, home_student.html and home_alumni.html
// =====================================================================
// A mentor's posts go to their OFFICIAL mentees only, so a student sees posts
// from the mentors who accepted them (see mentorship_requests.js).
//   mentor   -> id from mentors_data.js
//   daysAgo  -> for sorting newest first; "when" is how it's shown
// =====================================================================
const POSTS = [
  // ----- Ricky (Software Engineer) -----
  { id: "post-1", mentor: "ricky", daysAgo: 2, when: "2 days ago", likes: 12,
    title: "BroncoHacks Hackathon",
    body: "Hey guys, there's BroncoHacks coming up and I am a judge. Comment JOIN if you want more details on how to join the hackathon!" },
  { id: "post-2", mentor: "ricky", daysAgo: 5, when: "5 days ago", likes: 8,
    title: "Resume Review Workshop",
    body: "I'm hosting a resume review workshop this Friday at 4 PM in the career center. Bring a printed copy of your resume!" },
  { id: "post-3", mentor: "ricky", daysAgo: 7, when: "1 week ago", likes: 21,
    title: "Summer Internship Referrals",
    body: "My company is hiring summer software interns. Message me if you'd like a referral and I'll walk you through the process." },
  { id: "post-4", mentor: "ricky", daysAgo: 14, when: "2 weeks ago", likes: 5,
    title: "Mock Interview Night",
    body: "Sign up for a 20-minute mock interview next Wednesday evening. Great practice before career fair season." },
  { id: "post-5", mentor: "ricky", daysAgo: 21, when: "3 weeks ago", likes: 14,
    title: "LinkedIn Profile Tips",
    body: "A few quick LinkedIn tips: use a clear headshot, write a headline that says what you want to do next, and pin one project you're proud of. Drop your questions below!" },
  { id: "post-6", mentor: "ricky", daysAgo: 30, when: "1 month ago", likes: 18,
    title: "Career Fair Prep Q&A",
    body: "I'll be answering questions about the fall career fair: what to bring, how to talk to recruiters, and how to follow up after. Ask anything in the comments." },

  // ----- Jordan (Data Analyst): Emma's mentor at the start of the demo -----
  // Newest, so it's the first post on Emma's home
  { id: "post-10", mentor: "jordan", daysAgo: 0.5, when: "12 hours ago", likes: 15,
    title: "BroncoHacks Hackathon: Data Track",
    body: "BroncoHacks is coming up and I'm mentoring the data track this year! Comment JOIN if you'd like details on signing up or finding a team." },
  { id: "post-7", mentor: "jordan", daysAgo: 1, when: "1 day ago", likes: 9,
    title: "Data Analyst Internships at Summit Analytics",
    body: "Summit Analytics opens summer data analyst internships next month. Comment if you'd like me to look over your resume before you apply!" },
  { id: "post-8", mentor: "jordan", daysAgo: 4, when: "4 days ago", likes: 6,
    title: "SQL Study Group",
    body: "Starting a weekly SQL study group on Tuesdays at 6 PM over Zoom. We'll work through real interview questions together." },
  { id: "post-9", mentor: "jordan", daysAgo: 7, when: "1 week ago", likes: 11,
    title: "Free Tableau Workshop",
    body: "I'm running a free intro to Tableau workshop next Saturday. It's a great way to add a dashboard project to your portfolio." }
];

// A mentor's posts, newest first
function postsBy(mentorId) {
  return POSTS.filter(p => p.mentor === mentorId).sort((a, b) => a.daysAgo - b.daysAgo);
}

function postById(id) {
  return POSTS.find(p => p.id === id) || null;
}

// First few words + "..." for the list
function postSnippet(post, max = 62) {
  if (post.body.length <= max) return post.body;
  return post.body.slice(0, max).replace(/\s+\S*$/, "").replace(/[\s,.;:!?-]+$/, "") + "...";
}
