// The section headings are also the navigation labels.
const menu = document.querySelector("#menu");
const nav = menu.querySelector("nav");
const sections = Array.from(document.querySelectorAll("main > section"));

for (const section of sections.slice(1)) {
  const link = document.createElement("a");
  link.href = "#" + section.id;
  link.textContent = section.querySelector("h2").textContent;
  nav.append(link);
}

// News uses the same titles and author lists as Publications.
const authorList = new Intl.ListFormat("en", { type: "conjunction" });
for (const story of document.querySelectorAll("[data-papers]")) {
  const papers = document.getElementById(story.dataset.papers);
  const titles = document.createElement("ol");
  for (const paper of papers?.querySelectorAll("li") || []) {
    const title = paper.querySelector("strong");
    if (!title) continue;
    const item = document.createElement("li");
    item.append(title.cloneNode(true));
    const names = title.nextSibling?.textContent.trim();
    if (names) {
      const coauthors = names.split(",").map(name => name.trim())
        .filter(name => name && name !== "S. Bandopadhyay");
      const byline = document.createElement("span");
      byline.textContent = coauthors.length ? "With " + authorList.format(coauthors) : "Sole author";
      item.append(byline);
    }
    titles.append(item);
  }
  if (titles.childElementCount) story.append(titles);
  else {
    const plain = document.createElement("p");
    plain.append(...story.querySelector("summary").childNodes);
    story.replaceWith(plain);
  }
}

function showSection() {
  const active = sections.find(section => "#" + section.id === location.hash) || sections[0];
  for (const section of sections) section.hidden = section !== active;
  for (const link of nav.querySelectorAll("a")) {
    if (link.hash === "#" + active.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  menu.open = false;
  window.scrollTo(0, 0);
}

document.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (link?.hash && link.hash === location.hash) {
    event.preventDefault();
    window.scrollTo(0, 0);
  }
  if (!menu.contains(event.target) || link) menu.open = false;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
window.addEventListener("hashchange", () => {
  showSection();
  const heading = document.querySelector("section:not([hidden]) :is(h1, h2)");
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
});
showSection();
