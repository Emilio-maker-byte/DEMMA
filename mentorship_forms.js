// Form checks for mentorship.html and student_mentorship.html
// =====================================================================
// Every form on these pages:
//   1. Won't send while a required field is empty (or only spaces). It shows
//      a short message under the form instead. Write the message in the
//      form's data-error="..." attribute.
//   2. When it goes through, the box it belongs to gets class "done", which
//      shows the green "✓ Sent!" message (see the .done rules in the CSS).
//   3. Each green message gets an "Undo" button that takes it back, with
//      the text still filled in so it can be fixed.
// The box a form belongs to is named in its action, e.g. action="#posted".
// =====================================================================
(function () {
  const isEmpty = field => field.type === "radio"
    ? !field.form.querySelector(`input[name="${field.name}"]:checked`)
    : !field.value.trim();

  // Red outline on an empty box (or on the whole row of days / times)
  function markField(field, bad) {
    const group = field.type === "radio" ? field.closest('[role="radiogroup"]') : null;
    if (group) bad ? group.setAttribute("data-invalid", "") : group.removeAttribute("data-invalid");
    else if (bad) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  document.querySelectorAll('form[action^="#"]').forEach(form => {
    const box = document.getElementById(form.getAttribute("action").slice(1)) || form;
    form.noValidate = true; // we show our own message instead of the browser's

    // Message under the form: "Add a title and details before posting."
    const error = document.createElement("p");
    error.className = "form-error";
    error.setAttribute("role", "alert");
    error.hidden = true;
    form.querySelector('button[type="submit"]').before(error);

    // Clear the warning as soon as they start fixing it
    form.addEventListener("input", e => {
      markField(e.target, false);
      if (!form.querySelector('[aria-invalid="true"], [data-invalid]')) error.hidden = true;
    });

    form.addEventListener("submit", e => {
      e.preventDefault(); // stay on the page (keeps ?with=Name in the address)
      const empty = [...form.querySelectorAll("[required]")].filter(isEmpty);
      // (a whole group of radio buttons counts as one empty field)
      form.querySelectorAll("[required]").forEach(f => markField(f, empty.includes(f)));

      if (empty.length) {
        error.textContent = form.dataset.error || "Please fill this in first.";
        error.hidden = false;
        empty[0].focus();
        return;
      }
      error.hidden = true;
      box.classList.add("done");
    });
  });

  // "Undo" on every green confirmation message
  document.querySelectorAll(".confirm-msg").forEach(msg => {
    const undo = document.createElement("button");
    undo.type = "button";
    undo.className = "undo-btn";
    undo.textContent = "Undo";
    msg.append(" ", undo);
    undo.addEventListener("click", () => {
      const box = msg.closest(".done");
      if (box) box.classList.remove("done");
    });
  });
})();
