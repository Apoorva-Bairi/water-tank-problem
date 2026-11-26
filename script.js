
const EXAMPLE = [0, 4, 0, 0, 0, 6, 0, 6, 4, 0];

const form = document.getElementById("water-form");
const input = document.getElementById("heights");
const error = document.getElementById("error");

const SVG_NS = "http://www.w3.org/2000/svg";

function parseHeights(value) {
  const parts = value
    .trim()
    .replace(/^\[(.*)\]$/, "$1")
    .split(",")
    .map((part) => part.trim());

  if (
    parts.some((part) => !/^\d+$/.test(part))
  ) {
    throw new Error(
      "Please enter valid non-negative integers separated by commas."
    );
  }

  const heights = parts.map(Number);

  if (heights.length > 100) {
    throw new Error("Enter a maximum of 100 block heights.");
  }

  if (heights.some((height) => height > 1000)) {
    throw new Error("Block height must not exceed 1000.");
  }

  return heights;
}

function createSvgElement(tag, attributes) {
  const element = document.createElementNS(SVG_NS, tag);

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  return element;
}

function drawChart(svg, heights, water, waterOnly = false) {
  svg.replaceChildren();

  const maxHeight = Math.max(1, ...heights);
  const width = Math.max(340, heights.length * 45 + 65);
  const height = 290;
  const padding = 35;
  const chartHeight = 220;
  const baseline = padding + chartHeight;
  const columnWidth = (width - padding * 2) / heights.length;
  const scale = chartHeight / maxHeight;

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.style.minWidth = `${Math.min(width, 700)}px`;

  const gridStep = Math.max(1, Math.ceil(maxHeight / 10));

  for (let level = 0; level <= maxHeight; level += gridStep) {
    const y = baseline - level * scale;

    svg.appendChild(
      createSvgElement("line", {
        x1: padding,
        y1: y,
        x2: width - padding,
        y2: y,
        stroke: "#cbd5e1",
        "stroke-width": 1,
      })
    );

    const label = createSvgElement("text", {
      x: padding - 10,
      y: y + 4,
      "text-anchor": "end",
      "font-size": 11,
      fill: "#64748b",
    });

    label.textContent = level;
    svg.appendChild(label);
  }

  heights.forEach((blockHeight, index) => {
    const x = padding + index * columnWidth;
    const trapped = water[index];

    if (!waterOnly && blockHeight > 0) {
      svg.appendChild(
        createSvgElement("rect", {
          x,
          y: baseline - blockHeight * scale,
          width: Math.max(1, columnWidth - 1),
          height: blockHeight * scale,
          fill: "#eab308",
        })
      );
    }

    if (trapped > 0) {
      const waterRect = createSvgElement("rect", {
        x,
        y: baseline - (blockHeight + trapped) * scale,
        width: Math.max(1, columnWidth - 1),
        height: trapped * scale,
        fill: "#0ea5e9",
      });

      const tooltip = createSvgElement("title", {});
      tooltip.textContent = `Column ${index + 1}: ${trapped} water units`;
      waterRect.appendChild(tooltip);

      svg.appendChild(waterRect);
    }

    const label = createSvgElement("text", {
      x: x + columnWidth / 2,
      y: baseline + 20,
      "text-anchor": "middle",
      "font-size": 12,
      fill: "#475569",
    });

    label.textContent = waterOnly ? trapped : blockHeight;
    svg.appendChild(label);
  });

  svg.setAttribute(
    "aria-label",
    `${waterOnly ? "Water-only" : "Combined"} visualization. ` +
    `Trapped water by column: ${water.join(", ")}.`
  );
}

function render() {
  try {
    const heights = parseHeights(input.value);
    const result = calculateWater(heights);

    error.hidden = true;
    input.removeAttribute("aria-invalid");

    document.getElementById("total-water").textContent =
      result.total;

    document.getElementById("block-count").textContent =
      heights.length;

    document.getElementById("max-height").textContent =
      Math.max(...heights);

    drawChart(
      document.getElementById("tank-chart"),
      heights,
      result.water
    );

    drawChart(
      document.getElementById("water-chart"),
      heights,
      result.water,
      true
    );
  } catch (err) {
    error.textContent = err.message;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");

    document.getElementById("total-water").textContent = "—";
    document.getElementById("block-count").textContent = "—";
    document.getElementById("max-height").textContent = "—";

    document.getElementById("tank-chart").replaceChildren();
    document.getElementById("water-chart").replaceChildren();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

document.getElementById("reset").addEventListener("click", () => {
  input.value = EXAMPLE.join(",");
  render();
});

document.getElementById("random").addEventListener("click", () => {
  const heights = Array.from(
    { length: 10 },
    () => Math.floor(Math.random() * 9)
  );

  input.value = heights.join(",");
  render();
});

render();
