# Pietry

Version: 1.0.0
License: MIT License
Author: Joseph Morukhuladi
Repository: [https://github.com/Staviro/Pietry](https://github.com/Staviro/Pietry)

## Introduction

Pietry is a lightweight, zero-dependency JavaScript library designed exclusively for generating highly customizable pie charts and donut charts. By utilizing the power of CSS Conic Gradients, Pietry allows for the creation of visual data representations without the need for heavy canvas-based libraries or SVG manipulation.

Key Features:

- Lightweight and zero-dependency.
- Accessible by design, automatically generating ARIA labels for screen readers based on provided data.
- Supports dynamic styling for sizes, border widths, and custom inner content.
- Utilizes standard CSS classes for easy integration into existing projects.

## Installation

To use Pietry in your project, you must include both the JavaScript logic and the basic CSS styling.

1. Include the Pietry stylesheet in your HTML head:

```html
<link rel="stylesheet" href="pietry.css" />
```

2. Include the Pietry JavaScript file before your closing body tag:

```html
<script src="pietry.js"></script>
```

## Usage

Follow these steps to initialize and display a chart.

### Step 1: Create a Container

Add a div to your HTML with a unique ID where the chart will be rendered.

```html
<div id="my-chart"></div>
```

### Step 2: Define Your Data

Prepare an array of objects representing your data points. Each point requires a name, a percentage, and a color.

```javascript
const myData = [
	{name: "Feature Development", percentage: 45, color: "#4CAF50"},
	{name: "Bug Fixes", percentage: 55, color: "#F44336"}
]
```

### Step 3: Configure and Display

Create a configuration object, instantiate the Pietry class, and call the display() method.

```javascript
const config = {
	element: "my-chart",
	list: myData,
	size: 150,
	borderWidth: 20
}

const chart = new Pietry(config).display()
```

## Configuration

The Pietry constructor accepts a configuration object with the following properties:

- element (string): Required. The ID of the container element.
- list (Array): Required. An array of data objects containing name (string), percentage (number), and color (string).
- size (number): The outer diameter of the chart. Defaults to 0.
- borderWidth (number): The thickness of the ring. Setting this creates a "donut" effect. Defaults to 0.
- measurementUnit (string): The CSS unit used for dimensions (e.g., "px", "rem"). Defaults to "px".
- contentBackgroundColor (string): The background color of the inner circle. Defaults to "transparent".
- contentHTML (string): Custom HTML or text to display in the center of the chart.

## Examples

### 1. Simple Donut Chart with Center Text

This example demonstrates a donut chart with a white center and a label.

```javascript
const config = {
	element: "chart-dummy",
	list: data,
	size: 108,
	borderWidth: 16,
	contentBackgroundColor: "white",
	contentHTML: "Pietry.JS",
	measurementUnit: "px"
}
new Pietry(config).display()
```

### 2. Standard Pie Chart

To create a full pie chart, omit the contentHTML and set a minimal borderWidth or leave the contentBackgroundColor as transparent.

```javascript
const config2 = {
	element: "chart-dummy-2",
	list: data2,
	size: 108,
	borderWidth: 16,
	measurementUnit: "px"
}
new Pietry(config2).display()
```
