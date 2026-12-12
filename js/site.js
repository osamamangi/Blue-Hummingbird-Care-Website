const meta = document.querySelector('meta[name="color-scheme"]');
const root = document.documentElement;

function systemScheme() {
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function renderedScheme() {
  const stored = localStorage.getItem("color-scheme");
  return stored === "dark" || stored === "light" ? stored : systemScheme();
}
function applyScheme(content) {
  if (meta) meta.content = content;
}
function syncThemeButton() {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;
  const next = renderedScheme() === "dark" ? "light" : "dark";
  button.setAttribute("aria-label", next === "dark" ? "Switch to dark theme" : "Switch to light theme");
}
document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
  const target = renderedScheme() === "dark" ? "light" : "dark";
  try {
    if (target === systemScheme()) localStorage.removeItem("color-scheme");
    else localStorage.setItem("color-scheme", target);
  } catch { /* storage may be blocked */ }
  applyScheme(target === systemScheme() ? "light dark" : target);
  syncThemeButton();
});
syncThemeButton();
addEventListener("storage", (event) => {
  if (event.key === "color-scheme") applyScheme(event.newValue || "light dark");
});

function setPressed(group, value) {
  group.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.text === value));
  });
}
const textGroup = document.querySelector("[data-text-size]");
const savedText = localStorage.getItem("text-size") || "md";
root.dataset.text = savedText;
if (textGroup) setPressed(textGroup, savedText);
textGroup?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-text]");
  if (!button) return;
  root.dataset.text = button.dataset.text;
  localStorage.setItem("text-size", button.dataset.text);
  setPressed(textGroup, button.dataset.text);
});

const contrast = document.querySelector("[data-contrast-toggle]");
function syncContrast() {
  const on = localStorage.getItem("contrast") === "high";
  root.dataset.contrast = on ? "high" : "normal";
  contrast?.setAttribute("aria-pressed", String(on));
}
syncContrast();
contrast?.addEventListener("click", () => {
  localStorage.setItem("contrast", localStorage.getItem("contrast") === "high" ? "normal" : "high");
  syncContrast();
});

const header = document.querySelector(".site-header");
let headerCompact = false;
function onScroll() {
  if (!headerCompact && scrollY > 120) headerCompact = true;
  else if (headerCompact && scrollY < 8) headerCompact = false;
  header?.classList.toggle("is-scrolled", headerCompact);
  document.querySelector(".utility")?.classList.toggle("is-hidden", headerCompact);
}
onScroll();
addEventListener("scroll", onScroll, { passive: true });

function mountPill(scroller) {
  const isPage = scroller === document.documentElement;
  const track = document.createElement("div");
  track.className = isPage ? "pill-scroll is-page" : "pill-scroll";
  track.setAttribute("aria-hidden", "true");
  const thumb = document.createElement("i");
  track.append(thumb);
  if (!isPage) {
    const wrap = document.createElement("div");
    wrap.className = "times-wrap";
    scroller.parentNode.insertBefore(wrap, scroller);
    wrap.append(scroller, track);
  } else {
    (document.querySelector(".page") || document.body).append(track);
  }
  const scrollEl = () => (isPage ? document.scrollingElement : scroller);
  function place() {
    const el = scrollEl();
    const overflow = el.scrollHeight - el.clientHeight;
    track.hidden = overflow <= 1;
    if (overflow <= 1) return;
    const trackH = track.clientHeight;
    const thumbH = Math.max(36, Math.round(trackH * (el.clientHeight / el.scrollHeight)));
    const travel = Math.max(1, trackH - thumbH);
    thumb.style.height = thumbH + "px";
    thumb.style.transform = "translateY(" + Math.round(travel * (el.scrollTop / overflow)) + "px)";
  }
  (isPage ? window : scroller).addEventListener("scroll", () => { if (!drag) place(); }, { passive: true });
  addEventListener("resize", place);
  if (!isPage && "ResizeObserver" in window) new ResizeObserver(place).observe(scroller);
  if (!isPage && "MutationObserver" in window) new MutationObserver(place).observe(scroller, { childList: true });
  let drag = null;
  function moveTo(clientY) {
    const el = scrollEl();
    const overflow = el.scrollHeight - el.clientHeight;
    const rect = track.getBoundingClientRect();
    const travel = Math.max(1, rect.height - thumb.offsetHeight);
    const y = Math.min(travel, Math.max(0, clientY - rect.top - drag.grab));
    thumb.style.transform = "translateY(" + y + "px)";
    el.scrollTop = (y / travel) * overflow;
  }
  track.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    const el = scrollEl();
    const thumbRect = thumb.getBoundingClientRect();
    const onThumb = event.clientY >= thumbRect.top && event.clientY <= thumbRect.bottom;
    drag = { grab: onThumb ? event.clientY - thumbRect.top : thumbRect.height / 2 };
    el.style.scrollBehavior = "auto";
    track.setPointerCapture(event.pointerId);
    moveTo(event.clientY);
  });
  track.addEventListener("pointermove", (event) => { if (drag) moveTo(event.clientY); });
  function endDrag() {
    if (!drag) return;
    drag = null;
    scrollEl().style.scrollBehavior = "";
  }
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  place();
}
root.classList.add("pill-scroll-on");
mountPill(document.documentElement);
document.querySelectorAll(".times").forEach(mountPill);

const menu = document.querySelector("#mobile-menu");
const menuButton = document.querySelector("[data-menu]");
menuButton?.addEventListener("click", () => {
  menu?.showModal();
  menuButton.setAttribute("aria-expanded", "true");
});
menu?.addEventListener("close", () => menuButton?.setAttribute("aria-expanded", "false"));
if (menu && !("closedBy" in HTMLDialogElement.prototype)) {
  let pressedOutside = false;
  const outside = (event) => {
    const rect = menu.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  };
  menu.addEventListener("pointerdown", (event) => { pressedOutside = outside(event); });
  menu.addEventListener("pointerup", (event) => { if (pressedOutside && outside(event)) menu.close(); });
}

addEventListener("pointerdown", (event) => {
  const button = event.target.closest?.(".close-x");
  if (!button) return;
  button.classList.add("is-held");
  button.classList.remove("is-pop");
});
const releaseClose = () => {
  document.querySelectorAll(".close-x.is-held, .legal-nav a.is-held").forEach((button) => button.classList.remove("is-held"));
};
addEventListener("pointerup", releaseClose);
addEventListener("pointercancel", releaseClose);
addEventListener("click", (event) => {
  const button = event.target.closest?.(".close-x");
  const dialog = button?.closest("dialog");
  if (!button || !dialog?.open) return;
  event.preventDefault();
  event.stopPropagation();
  if (button.dataset.closing === "1") return;
  button.dataset.closing = "1";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    button.classList.remove("is-pop");
    void button.offsetWidth;
    button.classList.add("is-pop");
  }
  window.setTimeout(() => {
    if (dialog.open) dialog.close();
    button.dataset.closing = "";
  }, reduce ? 0 : 280);
}, true);

const legalDialog = document.querySelector("#legal-dialog");
function renderLegal(article) {
  const title = article.querySelector("h1")?.textContent.trim() || "Legal";
  const sections = [];
  let current = null;
  let short = "";
  [...article.children].forEach((node) => {
    if (node.tagName === "H2") {
      current = { title: node.textContent.replace(/^\d+\.\s*/, ""), html: "" };
      sections.push(current);
    } else if (node.tagName === "P" && !current && node.querySelector("strong")) {
      short = node.textContent.replace(/^The short version\.\s*/i, "");
    } else if (current && node.tagName === "P") {
      current.html += node.innerHTML;
    }
  });
  const shell = document.createElement("div");
  shell.className = "legal-shell";
  shell.innerHTML = `
    <header class="legal-head">
      <img src="/assets/brand/logo-lockup.png" alt="Blue Hummingbird Care" width="220" height="116">
      <div>
        <p>Blue Hummingbird Care Ltd.</p>
        <h2 id="legal-title">${title}</h2>
        <p>Effective December 7, 2026</p>
      </div>
      <button class="close-x" type="button" data-legal-close aria-label="Close">×</button>
    </header>
    <div class="legal-main">
      <nav class="legal-nav" aria-label="On this page">
        <p>ON THIS PAGE</p>
        <div class="legal-indicator" hidden></div>
        ${sections.map((section, index) => `<a href="#legal-s${index}"><span class="legal-copy"><b>${String(index + 1).padStart(2, "0")}</b>${section.title}</span></a>`).join("")}
      </nav>
      <div class="legal-scroll">
        ${short ? `<article class="legal-short"><h3>The short version</h3><p>${short}</p></article>` : ""}
        ${sections.map((section, index) => `<article class="legal-card" id="legal-s${index}"><h3><b>${index + 1}</b>${section.title}</h3><p>${section.html}</p></article>`).join("")}
      </div>
    </div>
    <footer class="legal-foot">
      <button class="back" type="button" data-legal-top>↑ Back to top</button>
      <a class="btn btn-primary" href="/contact.html">Contact us</a>
    </footer>`;
  const scroll = shell.querySelector(".legal-scroll");
  const nav = shell.querySelector(".legal-nav");
  const indicator = nav.querySelector(".legal-indicator");
  const links = [...nav.querySelectorAll("a")];
  const cards = [...scroll.querySelectorAll(".legal-card")];
  let stick = false;
  let placed = false;
  const moveIndicator = (index) => {
    const link = links[index];
    if (!link || !indicator) return;
    const top = link.offsetTop;
    const height = link.offsetHeight;
    if (!height) return;
    if (!placed) indicator.style.transition = "none";
    indicator.hidden = false;
    indicator.style.transform = `translateY(${top}px)`;
    indicator.style.height = `${height}px`;
    if (!placed) {
      indicator.offsetHeight;
      indicator.style.transition = "";
      placed = true;
    }
  };
  const setCurrent = (index) => {
    links.forEach((link, item) => {
      const on = item === index;
      link.classList.toggle("is-current", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    moveIndicator(index);
  };
  const mark = () => {
    if (!legalDialog?.open || scroll.clientHeight === 0) return;
    const top = scroll.getBoundingClientRect().top;
    let active = 0;
    cards.forEach((card, index) => {
      if (card.getBoundingClientRect().top - top <= 48) active = index;
    });
    setCurrent(active);
  };
  links.forEach((link, index) => {
    link.addEventListener("pointerdown", () => {
      link.classList.add("is-held");
      link.classList.remove("is-pop");
    });
    link.addEventListener("click", (event) => {
      event.preventDefault();
      stick = true;
      setCurrent(index);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        link.classList.remove("is-pop");
        void link.offsetWidth;
        link.classList.add("is-pop");
      }
      const card = cards[index];
      if (!card) return;
      const top = card.getBoundingClientRect().top - scroll.getBoundingClientRect().top + scroll.scrollTop;
      scroll.scrollTo({ top, behavior: "smooth" });
    });
  });
  scroll.addEventListener("wheel", () => { stick = false; }, { passive: true });
  scroll.addEventListener("touchmove", () => { stick = false; }, { passive: true });
  scroll.addEventListener("keydown", () => { stick = false; });
  scroll.addEventListener("scroll", () => { if (!stick) mark(); }, { passive: true });
  shell.querySelector("[data-legal-top]").addEventListener("click", () => {
    stick = true;
    setCurrent(0);
    scroll.scrollTo({ top: 0, behavior: "smooth" });
  });
  shell.querySelector("[data-legal-close]").addEventListener("click", () => legalDialog.close());
  setCurrent(0);
  return shell;
}
document.querySelectorAll("[data-legal]").forEach((link) => {
  link.addEventListener("click", async (event) => {
    if (!legalDialog) return;
    event.preventDefault();
    try {
      const response = await fetch(link.href);
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const article = doc.querySelector("article");
      legalDialog.replaceChildren(article ? renderLegal(article) : document.createTextNode(""));
      legalDialog.showModal();
      requestAnimationFrame(() => legalDialog.querySelector(".legal-scroll")?.dispatchEvent(new Event("scroll")));
    } catch {
      location.href = link.href;
    }
  });
});

const cookie = document.querySelector(".cookie");
if (cookie && !localStorage.getItem("cookie-choice")) cookie.hidden = false;
cookie?.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-cookie]");
  if (!choice) return;
  localStorage.setItem("cookie-choice", choice.dataset.cookie);
  cookie.hidden = true;
});

const ENDPOINT = "https://formsubmit.co/ajax/info@bluehummingbirdcare.ca";
document.querySelectorAll("form[data-deliver]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    if (!form.reportValidity()) return;
    const statusFile = form.querySelector("input[type=file]")?.files?.[0];
    if (statusFile && statusFile.size > 5 * 1024 * 1024) {
      status.textContent = "Please choose a resume that is 5 MB or smaller.";
      return;
    }
    if (new FormData(form).get("_honey")) {
      status.textContent = "Sent. We will reply within one business day.";
      return;
    }
    const button = form.querySelector("[type=submit]");
    button.disabled = true;
    status.textContent = "Sending…";
    const data = new FormData(form);
    data.append("_subject", form.dataset.deliver);
    data.append("_template", "table");
    data.append("_captcha", "false");
    const email = form.querySelector("input[type=email]")?.value;
    if (email) data.append("_replyto", email);
    try {
      const response = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      status.textContent = "Sent. We will reply at info@bluehummingbirdcare.ca’s inbox, usually within one business day.";
      status.focus();
    } catch {
      status.textContent = "We could not send that just now. Please email info@bluehummingbirdcare.ca and we will help you directly.";
    } finally {
      button.disabled = false;
    }
  });
});

document.querySelectorAll(".upload").forEach((zone) => {
  const input = zone.querySelector("input[type=file]");
  const name = zone.querySelector("[data-file-name]");
  const show = () => { name.textContent = input.files?.[0]?.name || "Click to upload or drag and drop"; };
  zone.addEventListener("dragover", (event) => { event.preventDefault(); zone.classList.add("is-over"); });
  zone.addEventListener("dragleave", () => zone.classList.remove("is-over"));
  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    zone.classList.remove("is-over");
    const file = event.dataTransfer?.files?.[0];
    if (!file) return;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    show();
  });
  input.addEventListener("change", show);
});

document.querySelectorAll("select[name=service], select[name=position]").forEach((select) => {
  const pick = document.createElement("div");
  pick.className = "pick";
  select.before(pick);
  pick.append(select);
  select.classList.add("pick-native");
  select.tabIndex = -1;
  const face = document.createElement("button");
  face.type = "button";
  face.className = "pick-face";
  face.setAttribute("aria-haspopup", "listbox");
  face.setAttribute("aria-expanded", "false");
  const text = document.createElement("span");
  const caret = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  caret.setAttribute("viewBox", "0 0 20 20");
  caret.setAttribute("width", "20");
  caret.setAttribute("height", "20");
  caret.setAttribute("aria-hidden", "true");
  caret.innerHTML = '<path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  face.append(text, caret);
  const menu = document.createElement("ul");
  menu.className = "pick-menu";
  menu.hidden = true;
  menu.setAttribute("role", "listbox");
  [...select.options].filter((option) => option.value).forEach((option) => {
    const item = document.createElement("li");
    item.setAttribute("role", "option");
    item.dataset.value = option.value;
    item.textContent = option.textContent;
    menu.append(item);
  });
  pick.append(face, menu);
  pick.addEventListener("mousedown", (event) => event.stopPropagation());
  pick.addEventListener("click", (event) => event.stopPropagation());
  select.addEventListener("mousedown", (event) => event.preventDefault());
  select.addEventListener("click", (event) => event.preventDefault());
  function paint() {
    const chosen = select.value;
    const placeholder = [...select.options].find((option) => !option.value)?.textContent || "Select an option";
    text.textContent = chosen ? select.selectedOptions[0].textContent : placeholder;
    face.classList.toggle("is-empty", !chosen);
    menu.querySelectorAll("[role=option]").forEach((item) => {
      const on = item.dataset.value === chosen;
      item.setAttribute("aria-selected", String(on));
      item.classList.toggle("is-selected", on);
    });
  }
  function setOpen(show) {
    menu.hidden = !show;
    face.setAttribute("aria-expanded", String(show));
    pick.classList.toggle("is-open", show);
  }
  function choose(value) {
    select.value = value;
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
    paint();
  }
  face.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (event) => {
    const item = event.target.closest("[role=option]");
    if (!item) return;
    choose(item.dataset.value);
    setOpen(false);
    face.focus();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!pick.contains(event.target)) setOpen(false);
  });
  face.addEventListener("keydown", (event) => {
    const items = [...menu.querySelectorAll("[role=option]")];
    const current = items.findIndex((item) => item.classList.contains("is-selected"));
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      const index = current < 0 ? 0 : event.key === "ArrowDown" ? Math.min(items.length - 1, current + 1) : Math.max(0, current - 1);
      choose(items[index].dataset.value);
    } else if (event.key === "Escape") {
      setOpen(false);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(menu.hidden);
    }
  });
  select.addEventListener("focus", () => face.focus());
  select.addEventListener("invalid", () => face.focus());
  paint();
});

const book = document.querySelector("[data-calendar]");
function emailProblem(email) {
  const value = email?.value.trim() || "";
  if (!value) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address, like name@example.com.";
  return "";
}
function showEmailError() {
  const email = book?.querySelector("[name=email]");
  const note = book?.querySelector("[data-email-error]");
  if (!email || !note) return;
  const message = email.dataset.touched ? emailProblem(email) : "";
  note.hidden = !message;
  note.textContent = message;
  email.setAttribute("aria-invalid", message ? "true" : "false");
}
function phoneProblem(phone) {
  const value = phone?.value.trim() || "";
  if (!value) return "Enter your phone number.";
  if (/[^0-9+\s()[\]{}.-]/.test(value) || !/\d/.test(value)) return "Use only numbers.";
  return "";
}
function showPhoneError() {
  const phone = book?.querySelector("[name=phone]");
  const note = book?.querySelector("[data-phone-error]");
  if (!phone || !note) return;
  const message = phone.dataset.touched ? phoneProblem(phone) : "";
  note.hidden = !message;
  note.textContent = message;
  phone.setAttribute("aria-invalid", message ? "true" : "false");
}
function detailsReady() {
  const email = book.querySelector("[name=email]");
  const phone = book.querySelector("[name=phone]");
  return Boolean(
    book.querySelector("[name=name]")?.value.trim()
    && phone?.value.trim()
    && !phoneProblem(phone)
    && email?.value.trim()
    && !emailProblem(email)
    && book.querySelector("[name=service]")?.value
  );
}
function syncSteps() {
  const steps = document.querySelectorAll(".book-step");
  if (!steps.length || !book) return;
  showEmailError();
  showPhoneError();
  const done = [
    true,
    Boolean(book.querySelector("[name=date]")?.value && book.querySelector("[name=time]:checked")),
    detailsReady(),
    Boolean(document.querySelector("[name=human]")?.checked)
  ];
  steps.forEach((step, index) => step.classList.toggle("is-done", done[index]));
}
if (book) {
  const dateInput = book.querySelector("[name=date]");
  const timeBox = book.querySelector("[data-times]");
  const label = book.querySelector("[data-month-label]");
  const grid = book.querySelector("[data-days]");
  const summaryDate = document.querySelector("[data-summary-date]");
  const summaryTime = document.querySelector("[data-summary-time]");
  const summaryCard = document.querySelector(".summary");
  function live(node, text) {
    if (!node || node.textContent === text) return;
    node.textContent = text;
    node.classList.remove("is-live");
    summaryCard?.classList.remove("is-updated");
    void node.offsetWidth;
    node.classList.add("is-live");
    summaryCard?.classList.add("is-updated");
  }
  let cursor = new Date();
  cursor.setDate(1);
  const times = [];
  for (let hour = 8; hour <= 20; hour += 1) {
    for (const minute of [0, 30]) {
      if (hour === 20 && minute > 0) break;
      const h = ((hour + 11) % 12) + 1;
      times.push(`${h}:${minute === 0 ? "00" : "30"} ${hour < 12 ? "AM" : "PM"}`);
    }
  }
  times.forEach((time, index) => {
    const id = `time-${index}`;
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "time";
    input.id = id;
    input.value = time;
    input.required = true;
    input.className = "hp-radio";
    const slot = document.createElement("label");
    slot.className = "slot";
    slot.htmlFor = id;
    slot.textContent = time;
    slot.style.setProperty("--i", String(index));
    function showFull() {
      const room = Math.ceil(slot.offsetHeight * 0.03) + 2;
      const top = slot.offsetTop - timeBox.scrollTop;
      const bottom = top + slot.offsetHeight;
      const previous = timeBox.style.scrollBehavior;
      timeBox.style.scrollBehavior = "auto";
      if (top - room < 0) timeBox.scrollTop = Math.max(0, slot.offsetTop - room);
      else if (bottom + room > timeBox.clientHeight) timeBox.scrollTop += bottom + room - timeBox.clientHeight;
      timeBox.style.scrollBehavior = previous;
    }
    slot.addEventListener("mousedown", (event) => event.preventDefault());
    slot.addEventListener("click", () => {
      input.checked = true;
      input.focus({ preventScroll: true });
      input.dispatchEvent(new Event("change", { bubbles: true }));
      showFull();
    });
    input.addEventListener("change", () => {
      timeBox.querySelectorAll(".slot").forEach((node) => {
        node.setAttribute("aria-checked", "false");
        node.classList.remove("is-picked");
      });
      slot.setAttribute("aria-checked", "true");
      slot.classList.add("is-picked");
      live(summaryTime, time);
      showFull();
      syncSteps();
    });
    timeBox.append(input, slot);
  });
  function bindHold(root, selector) {
    root.addEventListener("pointerdown", (event) => {
      const target = event.target.closest(selector);
      if (!target || target.disabled || target.classList.contains("is-outside") || target.classList.contains("is-booked")) return;
      target.classList.add("is-held");
    });
  }
  bindHold(timeBox, ".slot");
  bindHold(grid, ".day");
  const releaseHold = () => document.querySelectorAll(".day.is-held, .slot.is-held").forEach((node) => node.classList.remove("is-held"));
  addEventListener("pointerup", releaseHold);
  addEventListener("pointercancel", releaseHold);
  timeBox.classList.add("is-entering");
  timeBox.querySelector(".slot:last-of-type")?.addEventListener("animationend", () => timeBox.classList.remove("is-entering"), { once: true });
  function paint() {
    label.textContent = cursor.toLocaleString("en-CA", { month: "long", year: "numeric" });
    grid.replaceChildren();
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1).getDay();
    const count = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (dateInput.value) {
      const chosen = new Date(`${dateInput.value}T00:00:00`);
      if (chosen <= today) {
        dateInput.value = "";
        if (summaryDate) summaryDate.textContent = "Choose a date";
        syncSteps();
      }
    }
    const earliest = new Date(today.getFullYear(), today.getMonth() + (new Date(today.getFullYear(), today.getMonth() + 1, 0) > today ? 0 : 1), 1);
    const prev = book.querySelector("[data-prev]");
    if (prev) prev.disabled = cursor.getFullYear() * 12 + cursor.getMonth() <= earliest.getFullYear() * 12 + earliest.getMonth();
    const prevCount = new Date(year, month, 0).getDate();
    for (let i = first - 1; i >= 0; i -= 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "day is-outside";
      button.textContent = String(prevCount - i);
      button.disabled = true;
      button.tabIndex = -1;
      grid.append(button);
    }
    for (let day = 1; day <= count; day += 1) {
      const date = new Date(year, month, day);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "day";
      button.textContent = String(day);
      button.style.setProperty("--i", String(first + day - 1));
      const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      const past = date <= today;
      button.disabled = past;
      if (past) button.classList.add("is-booked");
      else button.classList.add("is-available");
      if (dateInput.value === iso) button.classList.add("is-selected");
      button.setAttribute("aria-pressed", String(dateInput.value === iso));
      button.addEventListener("click", () => {
        dateInput.value = iso;
        live(summaryDate, date.toLocaleDateString("en-CA", { weekday: "short", month: "long", day: "numeric", year: "numeric" }));
        grid.querySelectorAll(".day.is-selected, .day.is-pop").forEach((node) => {
          node.classList.remove("is-selected", "is-pop");
          node.setAttribute("aria-pressed", "false");
          if (!node.classList.contains("is-outside") && !node.classList.contains("is-booked")) node.classList.add("is-available");
        });
        button.classList.remove("is-available");
        button.classList.add("is-selected", "is-pop");
        button.setAttribute("aria-pressed", "true");
        syncSteps();
      });
      grid.append(button);
    }
    const filled = first + count;
    const trailing = (7 - (filled % 7)) % 7;
    for (let day = 1; day <= trailing; day += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "day is-outside";
      button.textContent = String(day);
      button.disabled = true;
      button.tabIndex = -1;
      grid.append(button);
    }
    grid.classList.add("is-entering");
    grid.querySelector(".day:last-child")?.addEventListener("animationend", () => grid.classList.remove("is-entering"), { once: true });
  }
  book.addEventListener("input", syncSteps);
  book.addEventListener("change", syncSteps);
  const emailField = book.querySelector("[name=email]");
  emailField?.addEventListener("input", () => { emailField.dataset.touched = "true"; showEmailError(); });
  emailField?.addEventListener("blur", () => { emailField.dataset.touched = "true"; showEmailError(); });
  const phoneField = book.querySelector("[name=phone]");
  phoneField?.addEventListener("input", () => { phoneField.dataset.touched = "true"; showPhoneError(); });
  phoneField?.addEventListener("blur", () => { phoneField.dataset.touched = "true"; showPhoneError(); });
  document.querySelector("[name=human]")?.addEventListener("change", syncSteps);
  syncSteps();
  book.querySelector("[data-prev]")?.addEventListener("click", () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const earliest = new Date(today.getFullYear(), today.getMonth() + (new Date(today.getFullYear(), today.getMonth() + 1, 0) > today ? 0 : 1), 1);
    if (cursor.getFullYear() * 12 + cursor.getMonth() <= earliest.getFullYear() * 12 + earliest.getMonth()) return;
    cursor.setMonth(cursor.getMonth() - 1);
    paint();
  });
  book.querySelector("[data-next]")?.addEventListener("click", () => { cursor.setMonth(cursor.getMonth() + 1); paint(); });
  paint();
}
