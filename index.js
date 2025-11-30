const data = [
  {
    name: "Feature Development",
    percentage: 45,
    color: "#4CAF50", // Green
  },
  {
    name: "Bug Fixes",
    percentage: 20,
    color: "#F44336", // Red
  },
  {
    name: "Refactoring",
    percentage: 15,
    color: "#2196F3", // Blue
  },
  {
    name: "Code Review & Planning",
    percentage: 10,
    color: "#FFEB3B", // Yellow
  },
  {
    name: "Documentation",
    percentage: 10,
    color: "#9C27B0", // Purple
  },
];

const data2 = [
  {
    "name": "Social Media",
    "percentage": 35,
    "color": "#FFC107" // Amber/Gold
  },
  {
    "name": "Productivity & Tools",
    "percentage": 25,
    "color": "#00BCD4" // Cyan/Aqua
  },
  {
    "name": "Gaming",
    "percentage": 18,
    "color": "#E91E63" // Pink/Magenta
  },
  {
    "name": "Streaming & Entertainment",
    "percentage": 15,
    "color": "#8BC34A" // Light Green
  },
  {
    "name": "Other",
    "percentage": 7,
    "color": "#607D8B" // Slate Gray
  }
];

const config = { ...PietryConfig };
config.color = "black";
config.borderWidth = 16;
config.size = 108;
config.contentBackgroundColor = "white";
config.measurementUnit = "px";
config.list = data;
config.element = "chart-dummy";
config.contentHTML = "Pietry.JS" //Including this will change the chart from a full pie chart to only the borders of the chart displaying.

const chart = new Pietry(config).display();

const config2 = { ...PietryConfig };
config2.color = "black";
config2.borderWidth = 16;
config2.size = 108;
config2.measurementUnit = "px";
config2.list = data2;
config2.element = "chart-dummy-2";

const chart2 = new Pietry(config2).display();

const render = {
  chartItems(data, element) {
    let el = document.querySelector(element);
    if (el) {
      for (let item of data) {
        let tmpl = document.getElementById("tmpl-chart-item").cloneNode(true);
        tmpl.removeAttribute("id");
        tmpl.style.display = "flex";
        tmpl.querySelector(
          ".chart-item-indicator"
        ).style.backgroundColor = item.color;
        tmpl.querySelector(".chart-item-name").innerText = `${item.name} (${item.percentage}%)`;
		el.appendChild(tmpl);
      }
    }
  },
};

render.chartItems(data, "#chart-breakdown");
render.chartItems(data2, "#chart-breakdown-2");