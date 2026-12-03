// Real text on the mentorship pages (saved in this browser)
// =====================================================================
// Needs mentors_data.js and mentorship_requests.js (DEMO_USER).
//
// Quick questions (both pages, same data):
//   - Emma asks on student_mentorship.html  -> shows on Ricky's mentorship.html
//   - Ricky answers on mentorship.html       -> shows on Emma's page
//   - Ricky can edit or delete his answer; Emma can delete her question
// Opportunities (mentorship.html):
//   - Ricky's "Post an Opportunity" saves the post and lists it with Delete
//
// Page hooks: <div id="question-list" data-side="mentor|student">,
// <form id="ask-form">, <form id="posted"> + <ul id="posted-list">
// =====================================================================
(function () {
  const esc = str => String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (e) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { /* storage blocked: shows until you leave the page */ }
  };
  const ago = iso => {
    const mins = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
    return `${Math.round(hours / 24)} days ago`;
  };
  const CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

  // Shows "Please type..." under a box and outlines it; returns false if empty
  function checkFilled(form, fields, message) {
    let error = form.querySelector(".form-error");
    if (!error) {
      error = document.createElement("p");
      error.className = "form-error";
      error.setAttribute("role", "alert");
      form.querySelector('button[type="submit"]').before(error);
    }
    const empty = fields.filter(f => !f.value.trim());
    fields.forEach(f => empty.includes(f) ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid"));
    error.textContent = message;
    error.hidden = !empty.length;
    if (empty.length) empty[0].focus();
    fields.forEach(f => f.addEventListener("input", () => {
      f.removeAttribute("aria-invalid");
      if (!form.querySelector('[aria-invalid="true"]')) error.hidden = true;
    }, { once: true }));
    return !empty.length;
  }

  // ---------- Which mentor's questions ----------
  const withName = new URLSearchParams(location.search).get("with") || "";
  const listEl = document.getElementById("question-list");
  const side = listEl ? listEl.dataset.side : null;
  const mentorId = side === "student"
    ? ((MENTORS.find(m => m.name === withName) || {}).id || DEMO_USER.mentor.id)
    : DEMO_USER.mentor.id;
  const mentorFirst = side === "student" ? (withName.split(" ")[0] || "Your mentor") : "You";

  // ---------- Quick questions data ----------
  const QQ_KEY = "demma-quick-questions";
  const QQ_SEED = [
    { id: "q1", asker: "Kaiden C.", text: "How did you prepare for your first technical interview?",
      answer: "Lots of practice problems out loud with a friend. Talking through your thinking matters as much as the answer." },
    { id: "q2", asker: "Sam C.", text: "Is it worth doing an internship before senior year?",
      answer: "Definitely, if you can find one. Even a small role gives you something real to talk about next year." },
    { id: "q3", asker: "Kaiden C.", text: "What's one class you'd recommend taking before graduating?", answer: "" }
  ];
  // { asked: [{ id, mentor, text, at }], answers: { questionId: "text" } }
  const loadQQ = () => Object.assign({ asked: [], answers: {} }, read(QQ_KEY, {}));

  function questions() {
    const data = loadQQ();
    const answerOf = q => (q.id in data.answers ? data.answers[q.id] : q.answer || "");
    const typed = data.asked
      .filter(q => q.mentor === mentorId)
      .map(q => ({ id: q.id, asker: DEMO_USER.student.name, text: q.text, mine: true, at: q.at }))
      .reverse(); // newest first
    return typed.concat(QQ_SEED).map(q => Object.assign({}, q, { answer: answerOf(q) }));
  }

  // ---------- Draw the questions ----------
  const openIds = new Set(); // keep open the ones you were looking at

  function render(editId) {
    if (!listEl) return;
    const qs = questions();
    listEl.innerHTML = qs.map(q => {
      const who = side === "student" && q.mine ? "You" : q.asker;
      const answered = !!q.answer;
      const editing = side === "mentor" && (editId === q.id || !answered);
      let body = "";

      if (side === "mentor") {
        body = editing
          ? `<form class="answer-form" data-id="${esc(q.id)}" novalidate>
               <textarea class="field" placeholder="Type a quick answer..." aria-label="Answer ${esc(q.asker)}">${esc(q.answer)}</textarea>
               <div class="q-actions">
                 ${answered ? '<button type="button" class="text-link" data-act="cancel">Cancel</button>' : ""}
                 <button type="submit" class="pill-btn">${answered ? "Save Answer" : "Send Answer"}</button>
               </div>
             </form>`
          : `<p class="answer"><span class="asker">Your answer</span>${esc(q.answer)}</p>
             <div class="q-actions">
               <button type="button" class="text-link" data-act="edit" data-id="${esc(q.id)}">Edit</button>
               <button type="button" class="text-link danger" data-act="delete-answer" data-id="${esc(q.id)}">Delete answer</button>
             </div>`;
      } else {
        body = answered
          ? `<p class="answer"><span class="asker">${esc(mentorFirst)}</span>${esc(q.answer)}</p>`
          : `<p class="pending">Waiting for ${esc(mentorFirst)} to answer...</p>`;
        if (q.mine) {
          body += `<div class="q-actions"><button type="button" class="text-link danger" data-act="delete-question" data-id="${esc(q.id)}">Delete question</button></div>`;
        }
      }

      const open = openIds.has(q.id) || editId === q.id ? " open" : "";
      return `
        <details class="question${q.mine ? " mine" : ""}" data-id="${esc(q.id)}"${open}>
          <summary>
            <span class="question-text">
              <span class="asker">${esc(who)}${q.mine && q.at ? ` <span class="q-time">· ${esc(ago(q.at))}</span>` : ""}</span>
              <span class="question-body">${esc(q.text)}</span>
            </span>
            ${answered ? '<span class="answered-badge on">&#10003; Answered</span>' : ""}
            ${CHEVRON}
          </summary>
          ${body}
        </details>`;
    }).join("");
  }

  if (listEl) {
    // Remember which questions are open
    listEl.addEventListener("toggle", e => {
      const id = e.target.dataset.id;
      if (!id) return;
      e.target.open ? openIds.add(id) : openIds.delete(id);
    }, true);

    // Ricky sends / saves an answer
    listEl.addEventListener("submit", e => {
      e.preventDefault();
      const form = e.target.closest(".answer-form");
      const box = form.querySelector("textarea");
      if (!checkFilled(form, [box], "Type an answer first.")) return;
      const data = loadQQ();
      data.answers[form.dataset.id] = box.value.trim();
      write(QQ_KEY, data);
      openIds.add(form.dataset.id);
      render();
    });

    // Edit / Cancel / Delete answer / Delete question
    listEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      const id = btn.dataset.id || btn.closest("[data-id]").dataset.id;
      const data = loadQQ();
      if (btn.dataset.act === "edit") return render(id);
      if (btn.dataset.act === "cancel") return render();
      if (btn.dataset.act === "delete-answer") data.answers[id] = "";
      if (btn.dataset.act === "delete-question") {
        data.asked = data.asked.filter(q => q.id !== id);
        delete data.answers[id];
      }
      write(QQ_KEY, data);
      render();
    });

    render();
  }

  // ---------- Emma asks a question ----------
  const ask = document.getElementById("ask-form");
  if (ask) {
    ask.addEventListener("submit", e => {
      e.preventDefault();
      const box = ask.querySelector("textarea");
      if (!checkFilled(ask, [box], "Type your question first.")) return;
      const data = loadQQ();
      const id = "ask-" + Date.now();
      data.asked.push({ id, mentor: mentorId, text: box.value.trim(), at: new Date().toISOString() });
      write(QQ_KEY, data);
      box.value = "";
      openIds.add(id);
      render();
    });
  }

  // ---------- Ricky posts an opportunity to his mentees ----------
  const POSTS_KEY = "demma-mentee-opportunities";
  const postForm = document.getElementById("posted");
  const postList = document.getElementById("posted-list");

  function renderPosts() {
    if (!postList) return;
    const posts = read(POSTS_KEY, []).filter(p => p.mentor === DEMO_USER.mentor.id).reverse();
    postList.hidden = !posts.length;
    postList.innerHTML = posts.map(p => `
      <li class="posted-item">
        <span class="posted-title">${esc(p.title)}</span>
        <span class="posted-details">${esc(p.details)}</span>
        <span class="posted-meta">Sent to your mentees · ${esc(ago(p.at))}
          <button type="button" class="text-link danger" data-delete-post="${esc(p.id)}">Delete</button>
        </span>
      </li>`).join("");
  }

  if (postForm && postList) {
    postForm.addEventListener("submit", e => {
      e.preventDefault();
      const title = postForm.elements.title;
      const details = postForm.elements.details;
      if (!checkFilled(postForm, [title, details], "Add a title and details before posting.")) return;
      const posts = read(POSTS_KEY, []);
      posts.push({ id: "op-" + Date.now(), mentor: DEMO_USER.mentor.id, title: title.value.trim(), details: details.value.trim(), at: new Date().toISOString() });
      write(POSTS_KEY, posts);
      postForm.reset();
      renderPosts();
    });
    postList.addEventListener("click", e => {
      const btn = e.target.closest("[data-delete-post]");
      if (!btn) return;
      write(POSTS_KEY, read(POSTS_KEY, []).filter(p => p.id !== btn.dataset.deletePost));
      renderPosts();
    });
    renderPosts();
  }
})();
