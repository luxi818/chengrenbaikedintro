/* 成人百科 V2：导航、分类标签页、FAQ 筛选。无第三方依赖。 */
(() => {
  "use strict";
  document.documentElement.classList.add("js-ready");

  // 手机目录：关闭时移除键盘焦点入口，桌面端恢复正常显示。
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.querySelector(".menu-toggle");
  const mobile = window.matchMedia("(max-width:1020px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion:reduce)");
  function setMenu(open, returnFocus = false) {
    const expanded = mobile.matches && open;
    sidebar.classList.toggle("is-open", expanded);
    menuButton.setAttribute("aria-expanded", String(expanded));
    menuButton.setAttribute("aria-label", expanded ? "关闭页面目录" : "打开页面目录");
    if (mobile.matches) {
      sidebar.setAttribute("aria-hidden", String(!expanded));
      sidebar.inert = !expanded;
    } else {
      sidebar.removeAttribute("aria-hidden");
      sidebar.inert = false;
    }
    if (returnFocus) menuButton.focus();
  }
  setMenu(false);
  menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  mobile.addEventListener("change", () => setMenu(false));
  sidebar.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });
  document.addEventListener("click", event => {
    if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  });

  // 七类内容标签页：支持方向键、Home 与 End，未启用 JS 时完整显示全部正文。
  const tablist = document.querySelector(".category-tabs");
  const tabs = Array.from(document.querySelectorAll(".category-tab"));
  const panels = Array.from(document.querySelectorAll(".category-panel"));
  const compact = window.matchMedia("(max-width:760px)");
  tablist.setAttribute("role", "tablist");
  const updateOrientation = () => tablist.setAttribute("aria-orientation", compact.matches ? "horizontal" : "vertical");
  updateOrientation();
  compact.addEventListener("change", updateOrientation);
  tabs.forEach(tab => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "panel-" + tab.dataset.category);
  });
  panels.forEach(panel => {
    panel.setAttribute("role", "tabpanel");
    panel.tabIndex = 0;
  });
  function selectCategory(key, focus = false) {
    tabs.forEach(tab => {
      const selected = tab.dataset.category === key;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) {
        tab.focus();
        tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion.matches ? "instant" : "smooth" });
      }
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== key; });
  }
  selectCategory(tabs[0].dataset.category);
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectCategory(tab.dataset.category));
    tab.addEventListener("keydown", event => {
      let next = index;
      if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else if (["ArrowRight", "ArrowDown"].includes(event.key)) next = (index + 1) % tabs.length;
      else if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = (index - 1 + tabs.length) % tabs.length;
      else return;
      event.preventDefault();
      selectCategory(tabs[next].dataset.category, true);
    });
  });

  // FAQ 按主题筛选，问题本身使用原生 details/summary。
  const filters = Array.from(document.querySelectorAll(".filter-button"));
  const questions = Array.from(document.querySelectorAll(".faq-list details"));
  const result = document.querySelector(".faq-result");
  filters.forEach(button => {
    button.addEventListener("click", () => {
      const topic = button.dataset.faqFilter;
      let visible = 0;
      filters.forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
      questions.forEach(question => {
        question.hidden = topic !== "all" && question.dataset.topic !== topic;
        if (!question.hidden) visible++;
      });
      result.textContent = topic === "all" ? "显示全部 " + visible + " 个问题" : "“" + button.textContent.trim() + "”下有 " + visible + " 个问题";
    });
  });

  // 根据当前阅读位置更新目录，并显示回顶入口。
  const navLinks = Array.from(document.querySelectorAll(".side-nav a"));
  const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const backTop = document.querySelector(".back-top");
  function updateReadingPosition() {
    const threshold = window.innerHeight * 0.32;
    let active = sections[0];
    sections.forEach(section => { if (section.getBoundingClientRect().top <= threshold) active = section; });
    navLinks.forEach(link => {
      if (link.getAttribute("href") === "#" + active.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    backTop.hidden = window.scrollY < 650;
  }
  let scheduled = false;
  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { updateReadingPosition(); scheduled = false; });
  }, { passive: true });
  window.addEventListener("resize", updateReadingPosition);
  updateReadingPosition();
})();

