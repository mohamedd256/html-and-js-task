document.body.style.margin = "0";
document.body.style.backgroundColor = "#f38be7";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.padding = "24px";
document.body.style.boxSizing = "border-box";
document.body.style.fontFamily = '"Georgia","Times New Roman",Times,serif';

const page = document.createElement("div");
page.style.width = "100%";
page.style.maxWidth = "1200px";
document.body.appendChild(page);

const title = document.createElement("h1");
title.textContent = "projects";
title.style.textAlign = "center";
title.style.margin = "6px 0 28px";
title.style.fontSize = "38px";
title.style.color = "#1f6fe6";
title.style.fontWeight = "700";
title.style.letterSpacing = "0.6px";
page.appendChild(title);

const grid = document.createElement("div");
grid.style.display = "grid";
grid.style.gap = "28px";
grid.style.gridTemplateColumns = "repeat(6, 1fr)";
grid.style.padding = "8px";
grid.style.boxSizing = "border-box";
page.appendChild(grid);

const resizeGrid = () => {
  const w = window.innerWidth;
  if (w <= 380) grid.style.gridTemplateColumns = "repeat(1, 1fr)";
  else if (w <= 600) grid.style.gridTemplateColumns = "repeat(2, 1fr)";
  else if (w <= 900) grid.style.gridTemplateColumns = "repeat(3, 1fr)";
  else if (w <= 1200) grid.style.gridTemplateColumns = "repeat(4, 1fr)";
  else if (w <= 1400) grid.style.gridTemplateColumns = "repeat(5, 1fr)";
  else grid.style.gridTemplateColumns = "repeat(6, 1fr)";
};
window.addEventListener("resize", resizeGrid);
resizeGrid();

for (let i = 1; i <= 18; i++) {
  const card = document.createElement("div");
  card.style.backgroundColor = "white";
  card.style.borderRadius = "8px";
  card.style.padding = "26px 18px";
  card.style.textAlign = "center";
  card.style.boxShadow = "0 8px 18px rgba(79,21,112,0.18), 0 2px 4px rgba(0,0,0,0.06)";
  card.style.transition = "transform 0.22s ease, box-shadow 0.22s ease";
  card.style.minHeight = "110px";
  card.style.display = "flex";
  card.style.flexDirection = "column";
  card.style.justifyContent = "center";

  const titleEl = document.createElement("h3");
  titleEl.textContent = `project ${i}`;
  titleEl.style.margin = "0 0 10px 0";
  titleEl.style.fontSize = "22px";
  titleEl.style.color = "#6b15c8";
  titleEl.style.fontWeight = "800";
  card.appendChild(titleEl);

  const author = document.createElement("p");
  author.textContent = "Mohamed Ramy | 933230071";
  author.style.margin = "0";
  author.style.fontWeight = "600";
  author.style.letterSpacing = "0.2px";
  author.style.fontSize = "14px";
  author.style.color = "#6b15c8";
  author.style.opacity = "0.9";
  card.appendChild(author);

  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
    card.style.boxShadow = "0 22px 46px rgba(79,21,112,0.2)";
    card.style.cursor = "pointer";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "0 8px 18px rgba(79,21,112,0.18), 0 2px 4px rgba(0,0,0,0.06)";
  });
  card.addEventListener("click", () => alert(`project ${i} — youssef`));

  grid.appendChild(card);
}

document.documentElement.style.scrollBehavior = "smooth";
