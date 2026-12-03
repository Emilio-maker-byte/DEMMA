// End a mentorship + the "mentorship ended" notices
// =====================================================================
// Needs students_data.js, mentors_data.js and mentorship_requests.js.
//
// On mentorship.html / student_mentorship.html (an element with
// id="end-area" and data-side="mentor" or "student"):
//   "End mentorship" -> asks why (both people see the reason) -> Cancel / End.
//   After ending, the page says it ended and offers Undo.
//   If the OTHER person ended it, the page says so and shows their reason.
//
// On the home pages (an element with id="end-notices" and data-side):
//   shows a card for each ended mentorship until it's dismissed, so both
//   the person who ended it and the person it ended with are told.
// =====================================================================
(function () {
  const esc = str => String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const firstOf = name => String(name).split(" ")[0];

  // ---------- Mentorship page ----------
  const area = document.getElementById("end-area");
  if (area) {
    const side = area.dataset.side;
    const $ = id => document.getElementById(id);
    const name = new URLSearchParams(location.search).get("with") || "";
    const people = side === "mentor" ? STUDENTS : MENTORS;
    const found = people.find(p => p.name === name);
    const partner = found ? { id: found.id, name: found.name } : null;

    if (!partner) {
      area.hidden = true; // no real person in the link: nothing to end
    } else {
      const first = firstOf(partner.name);
      const h1 = document.querySelector(".intro h1");
      const sub = $("intro-sub");
      const startedHTML = h1.innerHTML;
      const startedSub = sub.textContent;
      const reasonBox = $("end-reason");

      function show() {
        const ended = loadMentorship(side)[partner.id] === "ended";
        const notice = ended ? endNoticeFor(side, partner) : null;
        const byMe = !notice || notice.endedBy === side;

        document.body.classList.toggle("ended", ended);
        $("end-btn").hidden = ended;
        $("end-confirm").hidden = true;
        $("end-undo").hidden = !(ended && byMe);
        $("end-summary").hidden = !ended;

        if (!ended) {
          h1.innerHTML = startedHTML;
          sub.textContent = startedSub;
          return;
        }
        h1.textContent = byMe
          ? `Your mentorship with ${first} has ended.`
          : `${first} ended your mentorship.`;
        sub.textContent = byMe
          ? `${first} has been notified.`
          : `Sorry it didn't work out. You can find another ${side === "student" ? "mentor" : "mentee"} anytime.`;
        $("end-summary").innerHTML = notice && notice.reason
          ? `<span class="end-summary-label">${byMe ? "Your reason" : "Their reason"}</span>“${esc(notice.reason)}”`
          : "";
        $("end-summary").hidden = !(notice && notice.reason);
      }

      function closeConfirm() {
        $("end-confirm").hidden = true;
        $("end-btn").hidden = false;
        $("end-error").hidden = true;
        reasonBox.removeAttribute("aria-invalid");
      }

      $("end-btn").addEventListener("click", () => {
        $("end-btn").hidden = true;
        $("end-confirm").hidden = false;
        reasonBox.focus();
      });

      $("end-cancel").addEventListener("click", () => { closeConfirm(); $("end-btn").focus(); });

      reasonBox.addEventListener("input", () => {
        reasonBox.removeAttribute("aria-invalid");
        $("end-error").hidden = true;
      });

      $("end-yes").addEventListener("click", () => {
        const reason = reasonBox.value.trim();
        if (!reason) { // ask for a reason so the other person knows why
          reasonBox.setAttribute("aria-invalid", "true");
          $("end-error").hidden = false;
          reasonBox.focus();
          return;
        }
        endMentorship(side, partner, reason);
        reasonBox.value = "";
        show();
        $("end-undo").focus();
      });

      $("end-undo").addEventListener("click", () => {
        undoEndMentorship(side, partner);
        show();
        $("end-btn").focus();
      });

      show();
    }
  }

  // ---------- Home page notices ----------
  const box = document.getElementById("end-notices");
  if (box) {
    const side = box.dataset.side;
    const me = DEMO_USER[side];

    function render() {
      const mine = loadNotices().filter(n => n[side].id === me.id && !n.seen[side]);
      box.hidden = !mine.length;
      box.innerHTML = mine.map(n => {
        const partner = side === "mentor" ? n.student : n.mentor;
        const first = firstOf(partner.name);
        const byMe = n.endedBy === side;
        const page = MENTORSHIP_PAGE[side](partner.name);
        return `
          <div class="end-notice" role="status">
            <p class="end-notice-title">${byMe
              ? `You ended your mentorship with ${esc(partner.name)}`
              : `${esc(partner.name)} ended your mentorship`}</p>
            <p class="end-notice-text">${byMe
              ? `${esc(first)} has been notified.`
              : `${esc(first)} shared why:`}</p>
            ${n.reason ? `<p class="end-notice-reason">“${esc(n.reason)}”</p>` : ""}
            <div class="end-notice-actions">
              <a href="${page}">View</a>
              <button type="button" data-id="${n.id}">Dismiss</button>
            </div>
          </div>`;
      }).join("");
    }

    box.addEventListener("click", e => {
      const btn = e.target.closest("button[data-id]");
      if (!btn) return;
      const notices = loadNotices();
      const n = notices.find(x => String(x.id) === btn.dataset.id);
      if (n) n.seen[side] = true;
      saveNotices(notices);
      render();
    });

    render();
  }
})();
