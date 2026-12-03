// Real editing for profile_page.html and mentor_profile_page.html
// =====================================================================
// Saved in this browser (localStorage), so edits stay after a refresh.
// Mark the page up with:
//   <body data-profile="student">           -> which profile (save key)
//   data-edit="bio" data-section="about"    -> text that can be edited
//     (add data-multiline for a big box; data-label="About me" names it)
//   data-edit-btn="about"                   -> button that edits that section
//   data-add-btn="links" + data-add-list="links" + <template id="links-row">
//                                           -> "+ Add" a link to a list
//       in the template, [data-field="title"] / [data-field="sub"] get filled
// =====================================================================
(function () {
  const page = document.body.dataset.profile || "student";
  const KEY = "demma-profile-" + page;
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  };
  const save = data => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (e) { /* storage blocked: edits last until you leave the page */ }
  };
  let data = load();

  // Small "Saved!" message at the bottom of the screen
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.append(toast);
  }
  toast.setAttribute("role", "status");
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  // ---------- Saved text replaces the page's starting text ----------
  const fields = [...document.querySelectorAll("[data-edit]")];
  fields.forEach(el => {
    if (typeof data[el.dataset.edit] === "string") el.textContent = data[el.dataset.edit];
  });

  // ---------- Edit a section in place ----------
  document.querySelectorAll("[data-edit-btn]").forEach(btn => {
    const section = btn.dataset.editBtn;
    const targets = fields.filter(el => el.dataset.section === section);
    const card = btn.closest(".card");
    let editing = null; // { inputs, bar }

    btn.addEventListener("click", e => {
      e.preventDefault();
      if (editing) return;
      const inputs = targets.map(el => {
        const box = document.createElement(el.hasAttribute("data-multiline") ? "textarea" : "input");
        box.className = "edit-input" + (el.hasAttribute("data-multiline") ? " big" : "");
        box.value = el.textContent.trim();
        box.setAttribute("aria-label", el.dataset.label || el.dataset.edit);
        box.placeholder = el.dataset.label || "";
        el.hidden = true;
        el.after(box);
        return box;
      });

      const bar = document.createElement("div");
      bar.className = "edit-bar";
      bar.innerHTML = `
        <p class="edit-error" role="alert" hidden>Please fill in every box (or press Cancel).</p>
        <div class="edit-actions">
          <button type="button" class="edit-cancel">Cancel</button>
          <button type="button" class="edit-save">Save</button>
        </div>`;
      card.append(bar);
      btn.hidden = true;
      editing = { inputs, bar };
      inputs[0].focus();

      const close = () => {
        inputs.forEach(box => box.remove());
        targets.forEach(el => { el.hidden = false; });
        bar.remove();
        btn.hidden = false;
        editing = null;
        btn.focus();
      };

      bar.querySelector(".edit-cancel").addEventListener("click", close);
      bar.querySelector(".edit-save").addEventListener("click", () => {
        const empty = inputs.filter(box => !box.value.trim());
        inputs.forEach(box => box.toggleAttribute("data-invalid", empty.includes(box)));
        bar.querySelector(".edit-error").hidden = !empty.length;
        if (empty.length) { empty[0].focus(); return; }
        targets.forEach((el, i) => {
          el.textContent = inputs[i].value.trim();
          data[el.dataset.edit] = el.textContent;
        });
        save(data);
        close();
        showToast("✓ Saved");
      });
      inputs.forEach(box => box.addEventListener("input", () => box.removeAttribute("data-invalid")));
    });
  });

  // ---------- "+ Add" a link to a list ----------
  document.querySelectorAll("[data-add-btn]").forEach(btn => {
    const name = btn.dataset.addBtn;
    const list = document.querySelector(`[data-add-list="${name}"]`);
    const template = document.getElementById(`${name}-row`);
    const esc = str => String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const added = () => (data[name] = data[name] || []);

    // A link typed without https:// still opens
    const fullUrl = url => /^https?:\/\//i.test(url) ? url : "https://" + url;

    function renderAdded() {
      list.querySelectorAll(".added-row").forEach(row => row.remove());
      added().forEach((item, i) => {
        const row = template.content.firstElementChild.cloneNode(true);
        row.classList.add("added-row");
        row.querySelector('[data-field="title"]').textContent = item.title;
        row.querySelector('[data-field="sub"]').textContent = item.url || "Added by you";
        const open = row.querySelector('[data-field="open"]');
        if (open) {
          if (item.url) { open.href = fullUrl(item.url); open.target = "_blank"; open.rel = "noopener"; }
          else open.remove();
        }
        row.querySelector('[data-field="delete"]').addEventListener("click", () => {
          added().splice(i, 1);
          save(data);
          renderAdded();
          showToast("Removed");
        });
        list.append(row);
      });
    }

    btn.addEventListener("click", e => {
      e.preventDefault();
      if (list.querySelector(".add-form")) return;
      const form = document.createElement("form");
      form.className = "add-form";
      form.noValidate = true;
      form.innerHTML = `
        <input class="edit-input" name="title" placeholder="Title (e.g. My portfolio)" aria-label="Title" />
        <input class="edit-input" name="url" placeholder="Link (optional, e.g. github.com/you)" aria-label="Link" />
        <p class="edit-error" role="alert" hidden>Add a title first.</p>
        <div class="edit-actions">
          <button type="button" class="edit-cancel">Cancel</button>
          <button type="submit" class="edit-save">Add</button>
        </div>`;
      list.prepend(form);
      const title = form.elements.title;
      title.focus();
      title.addEventListener("input", () => title.removeAttribute("data-invalid"));
      form.querySelector(".edit-cancel").addEventListener("click", () => { form.remove(); btn.focus(); });
      form.addEventListener("submit", ev => {
        ev.preventDefault();
        if (!title.value.trim()) {
          title.setAttribute("data-invalid", "");
          form.querySelector(".edit-error").hidden = false;
          title.focus();
          return;
        }
        added().push({ title: title.value.trim(), url: form.elements.url.value.trim() });
        save(data);
        form.remove();
        renderAdded();
        showToast("✓ Added");
        btn.focus();
      });
    });

    renderAdded();
  });
})();
