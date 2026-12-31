const search = document.querySelector("input");
if (search) {
  const entries = [...document.querySelectorAll(".entry")];
  function filter() {
    const q = search.value.trim().toLowerCase();
    let count = 0;
    for (const row of entries) {
      row.hidden = !row.textContent.toLowerCase().includes(q);
      if (!row.hidden) count++;
    }
    document.querySelector("#count").textContent = count;
    document.querySelector("#empty").hidden = !!count;
  }
  search.oninput = filter;
  addEventListener("pageshow", filter);
  addEventListener("keydown", (e) => {
    if (e.key === "/" && e.target !== search) {
      e.preventDefault();
      search.focus();
    }
  });
} else {
  const copy = document.querySelector("#copy");
  const original = copy.innerHTML;
  let timer;
  copy.onclick = async () => {
    const url = location.href.split("#")[0];
    try {
      await navigator.clipboard.writeText(url);
      copy.textContent = "已复制";
      clearTimeout(timer);
      timer = setTimeout(() => (copy.innerHTML = original), 1800);
    } catch {
      prompt("复制文档地址", url);
    }
  };
  const links = [...document.querySelectorAll("aside a")];
  function reading() {
    const active = links
      .filter(
        (a) =>
          document
            .getElementById(decodeURIComponent(a.hash.slice(1)))
            ?.getBoundingClientRect().top <= 140,
      )
      .pop();
    for (const a of links) a.classList.toggle("current", a === active);
    const max = document.documentElement.scrollHeight - innerHeight;
    document.body.style.setProperty("--progress", max ? scrollY / max : 1);
  }
  addEventListener("scroll", reading, { passive: true });
  reading();
}
