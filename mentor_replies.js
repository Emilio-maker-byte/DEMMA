// Mentor replies on the student side of Messages (used by messages.html)
// =====================================================================
// When a student messages a mentor, the mentor answers what the student
// actually wrote, using that mentor's own info from mentors_data.js
// (role, company, years, major, careers, hobbies, how often they meet).
//
// How a reply is picked:
//   1. Find what the message is about (scheduling, resume, internships,
//      interviews, a typical day, their career path, skills, thanks, hi...)
//   2. Fill that topic's reply with the mentor's details
//   3. Echo the student's own words when they say "learn more about X"
//   4. Add a line if they mention a hobby the mentor shares
// Edit the TOPICS list below to change or add replies.
// =====================================================================
(function () {
  const lower = s => String(s || "").toLowerCase();
  // Lowercase for the middle of a sentence, but keep acronyms: "UX Designer" -> "UX designer"
  const soft = s => String(s || "").split(" ").map(w => /^[A-Z]{2,}/.test(w) ? w : w.toLowerCase()).join(" ");
  const pick = (list, n) => list[n % list.length];

  // "learn more about your journey into data" -> "my journey into data"
  const SWAP = { your: "my", yours: "mine", you: "me", "you're": "I'm", yourself: "myself",
    my: "your", mine: "yours", me: "you", i: "you", "i'm": "you're", myself: "yourself" };
  function swapPronouns(phrase) {
    return phrase.split(/\s+/).map(w => {
      const key = w.toLowerCase().replace(/[^a-z']/g, "");
      return SWAP[key] ? w.toLowerCase().replace(key, SWAP[key]) : w;
    }).join(" ");
  }

  // The thing they want to know about, in their own words (or "")
  function topicOf(text) {
    const m = String(text).match(/(?:learn(?: more)? about|know(?: more)? about|hear(?: more)? about|curious about|interested in|questions? about|advice (?:on|about)|help with|tips (?:on|for)|talk about|chat about)\s+([^.?!\n]+)/i);
    if (!m) return "";
    let phrase = m[1].split(/,|\band\b|\bso\b|\bbecause\b/)[0].trim();
    phrase = phrase.split(/\s+/).slice(0, 8).join(" ").replace(/\s+(too|as well)$/i, "");
    return swapPronouns(phrase);
  }

  // Skills to suggest for the mentor's field
  function skillsFor(career) {
    const c = lower(career);
    if (/software|web|cloud|devops|mobile|engineer/.test(c)) return "one programming language really well and finishing a couple of small projects you can show";
    if (/data|analy|econom|financ/.test(c)) return "SQL, Excel, and one tool like Tableau or Python, plus a project with a real dataset";
    if (/ux|ui|design|illustrat|brand/.test(c)) return "two or three case studies that show your process, not just the final screens";
    if (/market|social|pr|communication/.test(c)) return "clear writing, basic analytics, and a small portfolio of campaigns or posts";
    if (/account|cpa|bank|audit|tax/.test(c)) return "Excel and reading financial statements comfortably";
    if (/nurs|health|physician|pharma|chem|bio|science/.test(c)) return "lab or clinical experience and staying curious about research";
    if (/teach|education|curat|edit|law|legal/.test(c)) return "real practice in the field, even volunteering, and writing about what you learn";
    return "the skills that show up in job posts you like, and one project that proves them";
  }

  const FREQUENCY = {
    "Weekly": "once a week", "Every two weeks": "every couple of weeks", "Monthly": "about once a month",
    "Once a semester": "a few times a semester", "As needed": "whenever it's helpful"
  };

  // ---------- Topics: first match wins (order matters) ----------
  // Each reply gets: m (mentor), s (student first name), t (their topic or ""),
  // f (mentor's main field), n (how many times this mentor has replied)
  const TOPICS = [
    { test: /\b(thank|thanks|appreciate)/,
      reply: (m, s, t, f, n) => pick([
        `You're so welcome, ${s}! Message me anytime. I'm happy to keep helping.`,
        `Of course, ${s}! I'm glad it helped. Let me know how it goes!`
      ], n) },
    { test: /\b(call|meet|meeting|zoom|schedule|available|availability|free time|time to talk|this week|next week|coffee chat)\b/,
      reply: (m, s, t, f, n, text) => {
        const when = /next week/i.test(text) ? "next week" : /weekend/i.test(text) ? "this weekend" : "later this week";
        return `I'd love that! I usually meet with students ${FREQUENCY[m.frequency] || "every couple of weeks"}, so let's find a time. Would a 20-minute Zoom ${when} work for you?`;
      } },
    { test: /\b(resume|résumé|cv|portfolio|linkedin|cover letter)\b/,
      reply: (m, s, t, f, n, text) => {
        const item = (lower(text).match(/resume|résumé|cv|portfolio|linkedin|cover letter/) || ["resume"])[0];
        const lookFor = {
          portfolio: "two or three strong projects, each with a short story about your process",
          linkedin: "a headline that says what you want to do next and one pinned project",
          "cover letter": "a short, specific story about why that company and role"
        }[item] || "clear results (numbers help!) and projects that match the role";
        return `Absolutely, I'd be glad to look at your ${item}! Send it over whenever it's ready. As a ${soft(m.role)}, the first thing I look for is ${lookFor}.`;
      } },
    { test: /\b(intern|internship|internships|job|jobs|position|apply|applying|application|hiring|referral|recruit)/,
      reply: (m, s, t, f) => `Happy to help with that! At ${m.company} we usually open internships in the fall and early spring. The best thing you can do now is focus on ${skillsFor(f)}. Want me to keep an eye out and let you know when something opens?` },
    { test: /\binterview/,
      reply: m => `For ${soft(m.role)} interviews, practice talking through your thinking out loud. It matters as much as the final answer. I'd be happy to do a mock interview with you! What kind of interview are you getting ready for?` },
    { test: /(typical day|day[- ]to[- ]day|day look like|your day|what do you do|your work|your job|day at work|work like)/,
      reply: (m, s, t, f) => `A typical day for me as a ${soft(m.role)} at ${m.company} is a mix of focused work, team check-ins, and ${soft(f)} projects. My favorite part is seeing something I worked on actually help people. What part of ${soft(f)} are you most curious about?` },
    { test: /(journey|path|how did you|get into|got into|get started|got started|break into|background|switch(?:ing)? (?:careers?|fields?|majors?|paths?)|first job|career change|why did you)/,
      reply: (m, s, t, f) => `Great question! I studied ${m.major} and found my way into ${soft(f)} through classes and a lot of small projects. I've been at ${m.company} for ${m.years} year${m.years === 1 ? "" : "s"} now. What got you interested in ${soft(f)}?` },
    { test: /(skill|learn|class|classes|course|tool|language|study|focus on|get better|improve|start with|recommend)/,
      reply: (m, s, t, f) => `If you're interested in ${t || soft(f)}, I'd focus on ${skillsFor(f)}. Start small: one project you finish beats three you don't. What have you tried so far?` },
    { test: /^\s*(hi|hello|hey|good (morning|afternoon|evening))\b[\s!.,]*\w{0,12}[\s!.]*$/,
      reply: (m, s) => `Hi ${s}! Great to hear from you. I'm a ${soft(m.role)} at ${m.company}. What would you like to chat about?` }
  ];

  // ---------- Everyday chat: games, music, food, stress... ----------
  // The reply names the exact thing the student mentioned ("Super Smash Bros")
  // and changes depending on whether the mentor shares that hobby.

  // Title Case for names typed in lowercase: "super smash bro" -> "Super Smash Bro"
  const title = str => str.replace(/\b([a-z])/g, c => c.toUpperCase());

  // What exactly are they talking about?
  function thingOf(text, fallback) {
    const tidy = x => x.replace(/\b(with (you|me|us)|sometime|together|too|later|this weekend|tonight|lol|haha)\b.*$/i, "")
      .trim().split(/\s+/).slice(0, 4).join(" ").replace(/[\s,;:-]+$/, "");
    // "games like super smash bro", "shows like Severance"
    let m = text.match(/\b(?:games?|shows?|movies?|songs?|music|bands?|artists?|food|sports?|books?|anime|teams?)\s+(?:like|such as)\s+([^.?!,\n]+)/i);
    if (m && tidy(m[1])) return title(tidy(m[1]));
    // A Capitalized Name in the middle of a sentence: "playing Super Smash Bros"
    const words = text.split(/\s+/);
    let best = "", run = [];
    words.forEach((w, i) => {
      const clean = w.replace(/[^\w'&]/g, "");
      const startOfSentence = i === 0 || /[.!?]$/.test(words[i - 1]);
      if (/^[A-Z0-9]/.test(clean) && !startOfSentence && !/^(I|I'm|I've|I'd|Hi|Hey)$/.test(clean)) run.push(clean);
      else { if (run.join(" ").length > best.length) best = run.join(" "); run = []; }
      if (/[.!?,]$/.test(w)) { if (run.join(" ").length > best.length) best = run.join(" "); run = []; }
    });
    if (run.join(" ").length > best.length) best = run.join(" ");
    if (best.length > 2) return best;
    // "I love boba", "watching anime", "go to the beach"
    m = text.match(/\b(?:play|playing|played|watch|watching|watched|listen(?:ing)? to|love|loving|into|eat|eating|try|trying|go to|going to|went to|visit|visiting|read|reading|cook|cooking|bake|baking)\s+(?:some\s+|the\s+|a\s+|an\s+)?([a-z0-9][^.?!,\n]{1,40})/i);
    if (m && tidy(m[1])) return tidy(m[1]);
    return fallback;
  }

  // test: words that start this kind of chat. hobby: the mentor shares it if
  // one of their hobbies has this word. noun: what to call it if nothing
  // more specific was said. yes/no: replies when they do / don't share it.
  const CASUAL = [
    { test: /\b(games?|gaming|gamer|smash|minecraft|valorant|fortnite|league of legends|pok[eé]mon|mario|zelda|nintendo|switch|xbox|playstation|ps5|steam|roblox|overwatch)\b/,
      hobby: "gaming", noun: "games",
      yes: (x, s, text) => `Oh, I love ${x}! I still play when I get the chance. We should play a round sometime after one of our chats. ${/smash/i.test(text) ? "Who do you main?" : "What's your favorite part?"}`,
      no: x => `Ha, I haven't played ${x} in a while, but I've heard it's a blast! It's great to have something fun to unwind with outside of classes. How long have you been playing?` },
    { test: /\b(basketball|soccer|football|baseball|volleyball|tennis|pickleball|gym|work ?out|running|run|hike|hiking|climb|climbing|swim|swimming|yoga|sports?)\b/,
      hobby: "sports hiking outdoors", noun: "sports",
      yes: x => `No way, I'm into ${x} too! It's my favorite way to clear my head after a long day. How often do you get to go?`,
      no: x => `That's awesome! ${title(x)} sounds like a great way to stay active and take a break from school. How did you get into it?` },
    { test: /\b(music|songs?|band|concert|album|spotify|guitar|piano|drums|sing|singing|playlist|listen|listening|listened)\b/,
      hobby: "music", noun: "music",
      yes: x => `Great taste! I listen to ${x} all the time, especially while I work. Any song I should add to my playlist?`,
      no: x => `Love that! I'm always looking for something new to listen to while I work. What would you recommend from ${x}?` },
    { test: /\b(food|eat|eating|lunch|dinner|boba|coffee|tea|pizza|ramen|sushi|tacos?|burgers?|cook|cooking|bake|baking|restaurant)\b/,
      hobby: "cooking baking", noun: "food",
      yes: x => `Yum, ${x} is the best! I cook a lot in my free time too. Do you have a favorite spot near campus?`,
      no: x => `Ooh, now I want ${x}! Good food is the best study break. Do you have a favorite spot near campus?` },
    { test: /\b(movies?|films?|shows?|netflix|anime|series|tv|binge|watch|watched|watching)\b/,
      hobby: "movies film", noun: "shows",
      yes: x => `Oh, ${x} is so good! I watch a lot to wind down after work. What should I watch next?`,
      no: x => `I've heard great things about ${x}! I need a new show to watch, so maybe I'll start it. What do you like about it?` },
    { test: /\b(books?|reading|read|novels?)\b/,
      hobby: "reading", noun: "books",
      yes: x => `I love a good book! ${title(x)} sounds great. I try to read a little every night. Any favorites you'd recommend?`,
      no: x => `That's great! Reading is such a good habit. What do you like about ${x}?` },
    { test: /\b(travel|traveling|trip|vacation|visit|visiting|flight|abroad)\b/,
      hobby: "travel", noun: "traveling",
      yes: x => `I love traveling too! ${title(x)} sounds amazing. Where's the next place on your list?`,
      no: x => `That sounds amazing! Getting away is such a good reset. What are you most looking forward to?` },
    { test: /\b(draw|drawing|paint|painting|art|sketch|sketching|photography|photos?|camera)\b/,
      hobby: "art drawing photography", noun: "art",
      yes: x => `That's so cool! I'm into ${x} too. It's a great creative outlet. Do you have any pieces you'd want to share?`,
      no: x => `That's really cool! Creative work like ${x} is a great skill, and it shows up in more careers than people think. What do you like to make?` },
    { test: /\b(dogs?|cats?|pupp(y|ies)|kittens?|pets?)\b/,
      hobby: "pets", noun: "pets",
      yes: x => x === "pets" ? `Aww, I love pets! They make every day better. What's their name?` : `Aww, ${x} sounds adorable! I love animals. How long have you had them?`,
      no: x => x === "pets" ? `Aww, that's adorable! What's their name?` : `Aww, ${x} sounds adorable! Pets make every day better. How long have you had them?` },
    { test: /\b(stress|stressed|tired|exhausted|overwhelmed|nervous|anxious|worried|burn(?:ed|t)? ?out|midterms?|finals|exams?|test tomorrow)\b/,
      hobby: "", noun: "it",
      no: (x, s) => `That sounds like a lot, ${s}, and it's completely normal to feel that way. When I was in school, breaking things into small pieces and taking real breaks helped me most. Is there anything I can help you think through?` },
    { test: /\b(excited|so happy|stoked|pumped|got (?:an|the|my)|accepted|passed|aced)\b/,
      hobby: "", noun: "that",
      no: (x, s) => `That's amazing news, ${s}! Congrats, you should be proud. Tell me more!` },
    { test: /\b(weekend|plans|holiday|spring break|summer break|winter break)\b/,
      hobby: "", noun: "your plans",
      no: (x, s) => `That sounds fun! It's important to take time to recharge. I'm hoping to get outside and relax a bit myself. Anything you're looking forward to?` }
  ];

  function casualReply(m, s, text) {
    const msg = lower(text);
    const c = CASUAL.find(x => x.test.test(msg));
    if (!c) return "";
    const hobbies = lower((m.hobbies || []).join(" "));
    const shares = c.yes && c.hobby && c.hobby.split(" ").some(w => hobbies.includes(w));
    const word = (msg.match(c.test) || [])[0];
    const x = thingOf(text, c.noun === "games" || c.noun === "sports" || c.noun === "food" ? (word && !/^(play|run|eat|read)$/.test(word) ? word : c.noun) : c.noun);
    return (shares ? c.yes : c.no)(x, s, text);
  }

  // "Get my first full-time job" -> "getting your first full-time job"
  const ING = { get: "getting", land: "landing", prepare: "preparing", build: "building", improve: "improving",
    switch: "switching", grow: "growing", find: "finding", choose: "choosing", explore: "exploring", start: "starting", plan: "planning" };
  function goalPhrase(goal) {
    const words = lower(goal).split(" ");
    words[0] = ING[words[0]] || words[0];
    return swapPronouns(words.join(" "));
  }

  // Shared hobby? Add a friendly line.
  function hobbyLine(m, text) {
    const t = lower(text);
    const hit = (m.hobbies || []).find(h =>
      h.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3).some(w => t.includes(w)));
    return hit ? ` Also, I love ${hit.toLowerCase()} too!` : "";
  }

  // mentor: a MENTORS entry. text: what the student sent.
  // history: the conversation so far (to vary wording and greet only once).
  window.mentorReplyTo = function (mentor, text, history = [], studentName = "Emma") {
    const m = mentor;
    const s = String(studentName).split(" ")[0];
    const msg = lower(text);
    // The mentor's field: the career the student mentioned, or their main one
    const careerHit = (m.careers || []).find(c =>
      c.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3).some(w => msg.includes(w)));
    const f = careerHit || (m.careers && m.careers[0]) || m.role || "my field";
    const t = topicOf(text);
    const n = history.filter(x => x.sender === "mentor").length;
    const firstReply = n === 0;

    // Career topics first; everyday chat ("want to play Smash?") next
    const CAREER_FIRST = TOPICS.slice(0, 7);      // thanks ... career path
    const LATER = TOPICS.slice(7);                // skills, hi
    const goodNews = /\b(got|landed|accepted|passed|aced|won)\b.*\b(internship|job|offer|interview|exam|test|class|scholarship|hackathon)|\b(got in|i'm in|so excited|so happy)\b/.test(msg);
    const topic = goodNews ? null : CAREER_FIRST.find(x => x.test.test(msg));
    const casual = topic ? "" : goodNews
      ? `That's amazing news, ${s}! Congrats, you worked hard for that and should be really proud. Tell me everything!`
      : casualReply(m, s, text);
    const later = topic || casual ? null : LATER.find(x => x.test.test(msg));
    let reply;
    if (topic) {
      reply = topic.reply(m, s, t, f, n, text);
    } else if (casual) {
      reply = casual;
    } else if (later) {
      reply = later.reply(m, s, t, f, n, text);
    } else if (t) {
      reply = pick([
        `I'd love to share more about ${t}! As a ${soft(m.role)} at ${m.company}, it's something I think about a lot. What would be most helpful to know first?`,
        `Great question about ${t}. Short answer: it really depends on what you enjoy, but I'm happy to walk you through how it works at ${m.company}. What made you curious about it?`
      ], n);
    } else if (msg.includes("?")) {
      reply = pick([
        `Good question! From my experience as a ${soft(m.role)}, it really comes down to practice and asking for feedback early. Can you tell me a bit more about what you're working on?`,
        `That's a great thing to ask. I'd say start with what excites you most about ${soft(f)}, and build from there. What are you thinking?`
      ], n);
    } else {
      reply = pick([
        `Thanks for sharing that, ${s}! I'm happy to help with things like ${(m.goals || []).slice(0, 2).map(goalPhrase).join(" or ") || "your next steps"}. What's on your mind?`,
        `That's really cool, ${s}. Tell me more! What would you like to get out of our chats?`
      ], n);
    }

    // Greet on the very first reply (unless it already says hi)
    if (firstReply && !/^(hi|you're so welcome|of course)/i.test(reply)) {
      reply = `Hi ${s}, great to meet you! ` + reply;
    }
    if (!casual) reply += hobbyLine(m, text);

    // Never send the exact same thing twice in a row
    const last = [...history].reverse().find(x => x.sender === "mentor");
    if (last && last.text === reply) {
      reply = `Good point, ${s}. Let me think about the best advice for that and get back to you. Is there anything specific you'd like me to focus on?`;
    }
    return reply;
  };
})();
