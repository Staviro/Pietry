"use strict"
/**
 * Pietry.js Version 1.0.0
 * (c) 2026 Joseph Morukhuladi. All rights reserved.
 * License: MIT
 */

/**
 * Pietry Class
 * A lightweight chart generator utilizing predefined CSS classes.
 */
class Pietry {
	/**
	 * @param {Object} config
	 * @param {string} config.element - ID of the container element.
	 * @param {Object} config.list - Array of data items.
	 * @param {string} config.list.name - Label for the data point.
	 * @param {number} config.list.percentage - Percentage (0-100).
	 * @param {string} config.list.color - CSS color string.
	 * @param {number} config.size - Outer diameter.
	 * @param {number} config.borderWidth - Thickness of the ring.
	 * @param {string} config.measurementUnit- CSS unit.
	 * @param {string} config.contentBackgroundColor - Inner circle color.
	 * @param {string} config.contentHTML=" - Center display content.
	 */
	constructor(config) {
		if (!config || !config.element) {
			throw new Error("Pietry: Missing required configuration.")
		}

		this.config = {
			measurementUnit: "px",
			...config
		}
	}

	/**
	 * Renders the chart using predefined CSS classes.
	 */
	display() {
		try {
			const container = document.getElementById(this.config.element)
			if (!container)
				throw new Error(`Pietry: Target #${this.config.element} not found.`)

			// Setup Accessibility and Base Class
			container.innerHTML = ""
			container.classList.add("pietry-chart")
			container.setAttribute("role", "img")
			container.setAttribute("aria-label", this._generateAriaLabel())

			const m = this.config.measurementUnit
			const ccSize = this.config.size - this.config.borderWidth

			// 1. Create Border Element
			const chartBorder = document.createElement("div")
			chartBorder.classList.add("pietry-chart-border")

			// Apply dynamic styles (Gradient and Dimensions)
			Object.assign(chartBorder.style, {
				width: `${this.config.size}${m}`,
				height: `${this.config.size}${m}`,
				borderRadius: "50%",
				background: `conic-gradient(from 0deg, ${this._createConicGradient()})`
			})

			// 2. Create Content Element
			const chartContent = document.createElement("div")
			chartContent.classList.add("pietry-chart-content")

			// Apply dynamic styles (Hole size and Color)

			Object.assign(chartContent.style, {
				width: `${ccSize}${m}`,
				height: `${ccSize}${m}`,
				borderRadius: "50%",
				backgroundColor: this.config.contentBackgroundColor
			})

			if (this.config.contentHTML) {
				chartContent.innerHTML = this.config.contentHTML
			}

			// 3. Assemble
			chartBorder.appendChild(chartContent)
			container.appendChild(chartBorder)
		} catch (error) {
			console.error("Pietry Runtime Error:", error.message)
		}
	}

	/**
	 * Internal: Builds the CSS gradient string.
	 * @private
	 */
	_createConicGradient() {
		let startAt = 0
		return this.config.list
			.map((item) => {
				const perc = parseFloat(item.percentage) || 0
				const endAt = startAt + perc
				const segment = `${item.color} ${startAt}% ${endAt}%`
				startAt = endAt
				return segment
			})
			.join(", ")
	}

	/**
	 * Internal: Generates data summary for screen readers.
	 * @private
	 */
	_generateAriaLabel() {
		const summary = this.config.list
			.map((item) => `${item.name}: ${item.percentage}%`)
			.join(", ")
		return `Pie chart. Data breakdown: ${summary}`
	}
}
