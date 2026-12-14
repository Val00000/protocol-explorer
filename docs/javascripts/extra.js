(() => {
  const repository = document.getElementById("home-repository");
  const repoLink = document.querySelector(".md-header a.md-source");
  if (repository && repoLink) {
    repository.querySelector("a").href = repoLink.href;
    repository.hidden = false;
  }

  const root = document.getElementById("protocol-map");
  const data = document.getElementById("protocol-relationships");
  if (!root || !data) return;

  const protocols = new Map(Object.entries(JSON.parse(data.textContent)));
  const categories = [
    ["fundamentals", "◎ Основы"],
    ["applications", "◇ Приложения"],
    ["security", "⬡ Безопасность"],
  ];
  const urls = new Map();
  for (const [category] of categories) {
    const links = document.getElementById(category)?.nextElementSibling?.querySelectorAll("a");
    for (const link of links ?? []) urls.set(link.textContent.trim(), link.href);
  }
  if (urls.size !== protocols.size) return;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  const controls = element("div", "map-controls");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Фильтр категорий");
  const layout = element("div", "map-layout");
  const board = element("div", "map-board");
  const detail = element("section", "map-detail");
  detail.setAttribute("aria-live", "polite");
  const svgNamespace = "http://www.w3.org/2000/svg";
  const paths = document.createElementNS(svgNamespace, "svg");
  paths.setAttribute("class", "map-edges");
  paths.setAttribute("aria-hidden", "true");
  board.append(paths);
  layout.append(board, detail);
  root.append(controls, layout);

  const nodes = new Map();
  const columns = new Map();
  const filters = new Map();
  let active = "http";
  let filter = "all";

  for (const [category, title] of [["all", "Все"], ...categories]) {
    const button = element("button", "", title);
    button.type = "button";
    button.addEventListener("click", () => {
      filter = category;
      if (category !== "all" && protocols.get(active)[1] !== category) {
        active = [...protocols].find(([, [, group]]) => group === category)[0];
      }
      update();
    });
    controls.append(button);
    filters.set(category, button);
  }

  for (const [category, title] of categories) {
    const column = element("section", "map-group " + category);
    column.setAttribute("aria-label", title);
    column.append(element("b", "", title));
    board.append(column);
    columns.set(category, column);
  }

  for (const [id, [name, category]] of protocols) {
    const node = element("button", "map-node " + category, name);
    node.type = "button";
    node.addEventListener("click", () => {
      active = id;
      update();
    });
    nodes.set(id, node);
    columns.get(category).append(node);
  }

  function draw() {
    const bounds = board.getBoundingClientRect();
    const center = (node) => {
      const rect = node.getBoundingClientRect();
      return [rect.left - bounds.left + rect.width / 2, rect.top - bounds.top + rect.height / 2];
    };
    const [x, y] = center(nodes.get(active));
    paths.replaceChildren();
    paths.setAttribute("viewBox", "0 0 " + bounds.width + " " + bounds.height);
    for (const [target] of protocols.get(active)[2]) {
      const node = nodes.get(target);
      if (!node?.getClientRects().length) continue;
      const [targetX, targetY] = center(node);
      const midpoint = (x + targetX) / 2;
      const path = document.createElementNS(svgNamespace, "path");
      path.setAttribute("d", "M " + x + " " + y + " C " + midpoint + " " + y + " " + midpoint + " " + targetY + " " + targetX + " " + targetY);
      paths.append(path);
    }
  }

  function update() {
    const [name, , relationships] = protocols.get(active);
    const related = new Set(relationships.map(([target]) => target));
    for (const [id, button] of filters) button.setAttribute("aria-pressed", id === filter);
    for (const [id, column] of columns) column.hidden = filter !== "all" && filter !== id;
    for (const [id, node] of nodes) {
      node.setAttribute("aria-pressed", id === active);
      node.classList.toggle("is-related", related.has(id));
      node.classList.toggle("is-muted", id !== active && !related.has(id));
    }

    const link = element("a", "", "Открыть разбор " + name);
    link.href = urls.get(name);
    const list = element("ul");
    for (const [target, reason] of relationships) {
      const targetName = protocols.get(target)[0];
      const item = element("li");
      const targetLink = element("a", "", targetName);
      targetLink.href = urls.get(targetName);
      item.append(targetLink, " — " + reason + ".");
      list.append(item);
    }
    detail.replaceChildren(element("h3", "", name), link, list);
    draw();
  }

  new ResizeObserver(draw).observe(board);
  update();
})();
