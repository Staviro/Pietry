'use strict'

/**
 * Pietry JS
 * Copyright Josph Morukhuladi 2025
 */

/**
 * Base object for list items
 */
const PietryListItem = {
    name: "",
    percentage: 0,
    color: "",
    value: ""
}

/**
 * Pietry base configsp
 */
const PietryConfig = {
    color: "",
    element: "",
    list: [],
    borderWidth: 0,
    measurementUnit: "px",
    size: 0,
    contentBackgroundColor: "",
    contentHTML: ""
}

/**
 * Pietry Class
 */
class Pietry {
   /**
    * Constructor
    * @param {PietryConfig} config
    */
    constructor(config) {
        this.config = config;
        return this;
    }

    display() {
        const chartEl = document.getElementById(this.config.element);
        if (chartEl) {
            let ccSize = this.config.size - this.config.borderWidth;
            let m = this.config.measurementUnit;
            this.setChartContent(chartEl, m, ccSize);
            this.createChartBorder(chartEl, m, ccSize);
        } else {
            console.warn("Pietry: Please provide a valid element ID for the 'element' key");
        }
    }

    /**
     * @private
     */
    setChartContent(chartEl, m, ccSize) {
        const chartContentEl = chartEl.querySelector('.pietry-chart-content');
        if (!chartContentEl) return console.warn('Pietry: Please ensure an element with class "pietry-chart-content" is present as a child of .pietry-chart-border');
        chartContentEl.style.height = `${ccSize}${m}`;
        chartContentEl.style.width = `${ccSize}${m}`;
        chartContentEl.style.borderRadius = `${ccSize}${m}`;
        chartContentEl.style.backgroundColor = this.config.contentBackgroundColor;
        const html = this.config.contentHTML;
        if (typeof (html) !== 'undefined' && html !== null && html !== "") {
            chartContentEl.innerHTML = html;
        }
    }

    /**
     * @private
     */
    createConicGradient() {
        let gradient = "";
        let startAt = 0;
        let endAt = 0;
        let used = 0;
        const list = this.config.list;
        for (let i = 0; i < list.length; i++) {
            let isLastIndex = (i + 1) === list.length;
            let perc = parseFloat(list[i].percentage);
            endAt += perc;
            if (isLastIndex) gradient += `${list[i].color} ${startAt}% ${endAt}%`;
            else gradient += `${list[i].color} ${startAt}% ${endAt}%, `;
            startAt += perc;
            used += perc;
        }
        return gradient;
    }

    /**
     * @private
     */
    createChartBorder(chartEl, m, ccSize) {
        const cbSize = this.config.size;
        const chartBorder = chartEl.querySelector('.pietry-chart-border');
        if (!chartBorder) return console.warn('Pietry: Please ensure an element with class "pietry-chart-border" is present inside the container element');
        chartBorder.style.background = `conic-gradient(from 0deg at 50% 50%, ${ this.createConicGradient() })`;
        chartBorder.style.height = `${cbSize}${m}`;
        chartBorder.style.width = `${cbSize}${m}`;
        chartBorder.style.borderRadius = `${ccSize}${m}`;
    }
}