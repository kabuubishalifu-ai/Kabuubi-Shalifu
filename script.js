/* ---------- Programs page: search + category filter ---------- */
const search = document.getElementById("search");
if (search) {
  const sections = document.querySelectorAll(".category");
  const chips = document.querySelectorAll(".chip");
  const empty = document.getElementById("empty");
  let activeCategory = "all";

  function applyFilter() {
    const text = search.value.toLowerCase().trim();
    let visible = 0;

    sections.forEach(function (section) {
      const inCategory = activeCategory === "all" || section.dataset.cat === activeCategory;
      let matches = 0;

      section.querySelectorAll("li").forEach(function (item) {
        const hit = item.textContent.toLowerCase().includes(text);
        item.style.display = hit ? "" : "none";
        if (hit) matches++;
      });

      const show = inCategory && matches > 0;
      section.style.display = show ? "" : "none";
      if (show) visible++;
    });

    empty.style.display = visible === 0 ? "block" : "none";
  }

  search.addEventListener("input", applyFilter);
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("on"); });
      chip.classList.add("on");
      activeCategory = chip.dataset.cat;
      applyFilter();
    });
  });
}

/* ---------- Suggest page: form validation ---------- */
const form = document.getElementById("suggest-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const program = document.getElementById("program");
    const email = document.getElementById("email");
    const pErr = document.getElementById("program-error");
    const eErr = document.getElementById("email-error");
    pErr.textContent = "";
    eErr.textContent = "";
    let ok = true;

    if (program.value.trim() === "") { pErr.textContent = "Enter the program name."; ok = false; }
    if (!email.value.includes("@") || !email.value.includes(".")) { eErr.textContent = "Enter a valid email address."; ok = false; }
    if (!ok) return;

    const cat = document.getElementById("category").value;
    const free = form.querySelector('input[name="cost"]:checked').value;
    const box = document.getElementById("message-box");
    box.style.display = "block";
    box.textContent = "Thanks! We will review " + program.value.trim() + " (" + cat + ", " + free + ") and reply to " + email.value + ".";
    form.reset();
  });
}
