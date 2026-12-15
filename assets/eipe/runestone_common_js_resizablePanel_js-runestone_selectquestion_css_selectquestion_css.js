"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_common_js_resizablePanel_js-runestone_selectquestion_css_selectquestion_css"],{

/***/ 4271
/*!*************************************************!*\
  !*** ./runestone/common/css/resizablepanel.css ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 67548
/*!***********************************************!*\
  !*** ./runestone/common/js/resizablePanel.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   makeResizablePanel: () => (/* binding */ makeResizablePanel)
/* harmony export */ });
/* harmony import */ var _rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rsi18n.js */ 54250);
/* harmony import */ var _resizablepanel_i18n_en_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./resizablepanel-i18n.en.js */ 29504);
/* harmony import */ var _css_resizablepanel_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../css/resizablepanel.css */ 4271);
// Lets a student drag a tab on the left edge of a popup panel pinned to the right
// of the window (CodeTailor help, toggle previews). Parsons regions are
// inline-blocks, so a wide enough panel puts the source blocks beside the answer
// area instead of above it. The width is shared across problems and remembered
// between visits.




const STORAGE_KEY = "rs-popup-panel-width";
const MIN_WIDTH = 320;
const KEY_STEP = 40;
// Leaves room for the panel's 20px right margin and for the tab on its left.
const VIEWPORT_GAP = 40;
// Below this, a tooltip to the left of the panel would run off the screen.
const TOOLTIP_ROOM = 140;
// A press that moves less than this is a click, not a resize.
const DRAG_THRESHOLD = 3;

function widthLimits() {
    // Matches the CSS cap set in setWidth. On a window narrower than the minimum,
    // the window wins.
    const max = window.innerWidth - VIEWPORT_GAP;
    return { min: Math.min(MIN_WIDTH, max), max };
}

function clampWidth(requested) {
    const { min, max } = widthLimits();
    return Math.round(Math.min(max, Math.max(min, requested)));
}

function readSavedWidth() {
    try {
        return parseInt(localStorage.getItem(STORAGE_KEY), 10) || null;
    } catch {
        return null;
    }
}

function saveWidth(width) {
    try {
        localStorage.setItem(STORAGE_KEY, String(width));
    } catch {
        // Storage can be unavailable; the panel just won't remember its width.
    }
}

function makeResizablePanel(panel) {
    if (panel.querySelector(":scope > .rs-panel-resize-handle")) {
        return;
    }
    panel.classList.add("rs-resizable-panel");
    // Inline so it outranks a cached copy of an older stylesheet that makes the panel
    // itself scroll, which would clip the tab.
    panel.style.overflow = "visible";

    // The panel itself doesn't scroll, so the tab can sit on its edge in plain CSS
    // and stay put while the content moves.
    const scroller = document.createElement("div");
    scroller.classList.add("rs-panel-scroll");
    scroller.append(...panel.childNodes);
    panel.append(scroller);

    const handle = document.createElement("div");
    handle.classList.add("rs-panel-resize-handle");
    handle.tabIndex = 0;
    handle.setAttribute("role", "separator");
    handle.setAttribute("aria-orientation", "vertical");
    handle.setAttribute("aria-label", (0,_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.t)("msg_resizablepanel_label"));
    handle.dataset.tooltip = (0,_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.t)("msg_resizablepanel_tooltip");
    panel.prepend(handle);

    const describeWidth = (width) => {
        const { min, max } = widthLimits();
        handle.setAttribute("aria-valuemin", String(min));
        handle.setAttribute("aria-valuemax", String(max));
        handle.setAttribute("aria-valuenow", String(clampWidth(width)));
    };

    const setWidth = (requested) => {
        const width = clampWidth(requested);
        panel.style.width = `${width}px`;
        // Overrides any percentage cap from a grid class such as col-md-6, and
        // keeps the panel on screen if the window later shrinks.
        panel.style.maxWidth = `calc(100vw - ${VIEWPORT_GAP}px)`;
        describeWidth(width);
        return width;
    };

    // The panel can change size on its own (content, window), so catch up
    // whenever someone is about to use or read the handle.
    const refreshHandle = () => {
        const rect = panel.getBoundingClientRect();
        describeWidth(rect.width);
        handle.classList.toggle("rs-tooltip-inside", rect.left < TOOLTIP_ROOM);
    };
    handle.addEventListener("pointerenter", refreshHandle);
    handle.addEventListener("focus", refreshHandle);

    handle.addEventListener("pointerdown", (downEvent) => {
        if (downEvent.button !== 0) {
            return;
        }
        downEvent.preventDefault();
        handle.setPointerCapture?.(downEvent.pointerId);
        handle.classList.add("rs-dragging");
        const start = panel.getBoundingClientRect();
        // The tab sits beside the edge, so keep the edge the same distance from
        // the pointer rather than jumping to it on the first move.
        const grabOffset = downEvent.clientX - start.left;
        let width = null;
        const onMove = (moveEvent) => {
            const moved = Math.abs(moveEvent.clientX - downEvent.clientX);
            if (width === null && moved < DRAG_THRESHOLD) {
                return;
            }
            width = setWidth(start.right - (moveEvent.clientX - grabOffset));
        };
        const onEnd = () => {
            handle.classList.remove("rs-dragging");
            handle.removeEventListener("pointermove", onMove);
            handle.removeEventListener("pointerup", onEnd);
            handle.removeEventListener("pointercancel", onEnd);
            handle.removeEventListener("lostpointercapture", onEnd);
            if (width !== null) {
                saveWidth(width);
            }
        };
        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onEnd);
        handle.addEventListener("pointercancel", onEnd);
        handle.addEventListener("lostpointercapture", onEnd);
    });

    handle.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
            return;
        }
        event.preventDefault();
        const step = event.key === "ArrowLeft" ? KEY_STEP : -KEY_STEP;
        saveWidth(setWidth(panel.getBoundingClientRect().width + step));
    });

    const saved = readSavedWidth();
    if (saved) {
        setWidth(saved);
    } else {
        refreshHandle();
    }
}


/***/ },

/***/ 29504
/*!*******************************************************!*\
  !*** ./runestone/common/js/resizablepanel-i18n.en.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rsi18n.js */ 54250);


(0,_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    en: {
        msg_resizablepanel_label: "Resize panel",
        msg_resizablepanel_tooltip: "Drag to resize",
    },
});


/***/ },

/***/ 54250
/*!***************************************!*\
  !*** ./runestone/common/js/rsi18n.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getLocale: () => (/* binding */ getLocale),
/* harmony export */   load: () => (/* binding */ load),
/* harmony export */   setLocale: () => (/* binding */ setLocale),
/* harmony export */   t: () => (/* binding */ t)
/* harmony export */ });
/*
 * rsi18n.js — lightweight, dependency-free i18n for Runestone interactives.
 *
 * Replaces the vendored Wikimedia jquery.i18n plugin for components that have
 * been migrated off jQuery. The catalog format is unchanged: messages are
 * keyed by name within a locale object and use positional $1, $2, ...
 * placeholders, so existing *-i18n.<locale>.js catalog files only need their
 * `$.i18n().load(...)` call swapped for `load(...)`.
 *
 * Usage:
 *   import { load, t } from "../../common/js/rsi18n.js";
 *   load({ en: { greeting: "Hello $1" } });
 *   t("greeting", "World");      // -> "Hello World"
 *   t("unknown_key");            // -> "unknown_key" (matches jquery.i18n)
 */


const FALLBACK = "en";
const catalogs = {};

function normalize(locale) {
    return String(locale || "").toLowerCase();
}

// Default locale from the document, falling back to the browser, then English.
// jquery.i18n derived the locale the same way, so behavior is preserved.
let currentLocale = normalize(
    (typeof document !== "undefined" && document.documentElement.lang) ||
        (typeof navigator !== "undefined" && navigator.language) ||
        FALLBACK,
);

function setLocale(locale) {
    currentLocale = normalize(locale);
}

function getLocale() {
    return currentLocale;
}

/**
 * Register messages. Accepts the same shape as $.i18n().load():
 *   { "en": { key: "msg $1" }, "pt-br": { key: "..." } }
 * Locale keys are normalized to lower-case so lookups are case-insensitive
 * (e.g. a "sr-Cyrl" catalog matches a document lang of "sr-cyrl").
 */
function load(messages) {
    for (const [locale, msgs] of Object.entries(messages)) {
        const key = normalize(locale);
        catalogs[key] = Object.assign(catalogs[key] || {}, msgs);
    }
}

// Lookup order: exact locale, then its primary subtag, then the fallback.
// e.g. "pt-br" -> "pt" -> "en".
function localeChain(locale) {
    const chain = [];
    if (locale) {
        chain.push(locale);
        const primary = locale.split("-")[0];
        if (primary && primary !== locale) {
            chain.push(primary);
        }
    }
    if (chain.indexOf(FALLBACK) === -1) {
        chain.push(FALLBACK);
    }
    return chain;
}

function lookup(key) {
    for (const locale of localeChain(currentLocale)) {
        const catalog = catalogs[locale];
        if (catalog && catalog[key] !== undefined) {
            return catalog[key];
        }
    }
    return undefined;
}

/**
 * Translate a message key, substituting positional $1, $2, ... arguments.
 * Unknown keys are returned verbatim, matching jquery.i18n's behavior.
 */
function t(key, ...args) {
    const msg = lookup(key);
    if (msg === undefined) {
        return key;
    }
    return msg.replace(/\$(\d+)/g, (match, n) => {
        const arg = args[Number(n) - 1];
        return arg === undefined ? match : String(arg);
    });
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({ load, t, setLocale, getLocale });


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX2NvbW1vbl9qc19yZXNpemFibGVQYW5lbF9qcy1ydW5lc3RvbmVfc2VsZWN0cXVlc3Rpb25fY3NzX3NlbGVjdHF1ZXN0aW9uX2Nzcy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0FBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDZ0M7QUFDSztBQUNGOztBQUVuQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7O0FBRUE7QUFDQSxZQUFZLFdBQVc7QUFDdkI7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLE1BQU07QUFDTix1Q0FBdUM7QUFDdkM7QUFDQTs7QUFFTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esc0NBQXNDLDZDQUFDO0FBQ3ZDLDZCQUE2Qiw2Q0FBQztBQUM5Qjs7QUFFQTtBQUNBLGdCQUFnQixXQUFXO0FBQzNCO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSwrQkFBK0IsTUFBTTtBQUNyQztBQUNBO0FBQ0EsK0NBQStDLGFBQWE7QUFDNUQ7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLOztBQUVMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSzs7QUFFTDtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7O0FDckptQzs7QUFFbkMsZ0RBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0wsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1BEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYyxVQUFVO0FBQ3hCLFlBQVksTUFBTSx3QkFBd0I7QUFDMUMsa0NBQWtDO0FBQ2xDLGtDQUFrQztBQUNsQztBQUNhOztBQUViO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVPO0FBQ1A7QUFDQTs7QUFFTztBQUNQO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLE9BQU8sUUFBUSxlQUFlLGFBQWE7QUFDM0M7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0EseURBQXlEO0FBQ3pEO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQSxpRUFBZSxFQUFFLCtCQUErQixFQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vY3NzL3Jlc2l6YWJsZXBhbmVsLmNzcz8yNjEzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL3Jlc2l6YWJsZVBhbmVsLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL3Jlc2l6YWJsZXBhbmVsLWkxOG4uZW4uanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vanMvcnNpMThuLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsIi8vIExldHMgYSBzdHVkZW50IGRyYWcgYSB0YWIgb24gdGhlIGxlZnQgZWRnZSBvZiBhIHBvcHVwIHBhbmVsIHBpbm5lZCB0byB0aGUgcmlnaHRcbi8vIG9mIHRoZSB3aW5kb3cgKENvZGVUYWlsb3IgaGVscCwgdG9nZ2xlIHByZXZpZXdzKS4gUGFyc29ucyByZWdpb25zIGFyZVxuLy8gaW5saW5lLWJsb2Nrcywgc28gYSB3aWRlIGVub3VnaCBwYW5lbCBwdXRzIHRoZSBzb3VyY2UgYmxvY2tzIGJlc2lkZSB0aGUgYW5zd2VyXG4vLyBhcmVhIGluc3RlYWQgb2YgYWJvdmUgaXQuIFRoZSB3aWR0aCBpcyBzaGFyZWQgYWNyb3NzIHByb2JsZW1zIGFuZCByZW1lbWJlcmVkXG4vLyBiZXR3ZWVuIHZpc2l0cy5cbmltcG9ydCB7IHQgfSBmcm9tIFwiLi9yc2kxOG4uanNcIjtcbmltcG9ydCBcIi4vcmVzaXphYmxlcGFuZWwtaTE4bi5lbi5qc1wiO1xuaW1wb3J0IFwiLi4vY3NzL3Jlc2l6YWJsZXBhbmVsLmNzc1wiO1xuXG5jb25zdCBTVE9SQUdFX0tFWSA9IFwicnMtcG9wdXAtcGFuZWwtd2lkdGhcIjtcbmNvbnN0IE1JTl9XSURUSCA9IDMyMDtcbmNvbnN0IEtFWV9TVEVQID0gNDA7XG4vLyBMZWF2ZXMgcm9vbSBmb3IgdGhlIHBhbmVsJ3MgMjBweCByaWdodCBtYXJnaW4gYW5kIGZvciB0aGUgdGFiIG9uIGl0cyBsZWZ0LlxuY29uc3QgVklFV1BPUlRfR0FQID0gNDA7XG4vLyBCZWxvdyB0aGlzLCBhIHRvb2x0aXAgdG8gdGhlIGxlZnQgb2YgdGhlIHBhbmVsIHdvdWxkIHJ1biBvZmYgdGhlIHNjcmVlbi5cbmNvbnN0IFRPT0xUSVBfUk9PTSA9IDE0MDtcbi8vIEEgcHJlc3MgdGhhdCBtb3ZlcyBsZXNzIHRoYW4gdGhpcyBpcyBhIGNsaWNrLCBub3QgYSByZXNpemUuXG5jb25zdCBEUkFHX1RIUkVTSE9MRCA9IDM7XG5cbmZ1bmN0aW9uIHdpZHRoTGltaXRzKCkge1xuICAgIC8vIE1hdGNoZXMgdGhlIENTUyBjYXAgc2V0IGluIHNldFdpZHRoLiBPbiBhIHdpbmRvdyBuYXJyb3dlciB0aGFuIHRoZSBtaW5pbXVtLFxuICAgIC8vIHRoZSB3aW5kb3cgd2lucy5cbiAgICBjb25zdCBtYXggPSB3aW5kb3cuaW5uZXJXaWR0aCAtIFZJRVdQT1JUX0dBUDtcbiAgICByZXR1cm4geyBtaW46IE1hdGgubWluKE1JTl9XSURUSCwgbWF4KSwgbWF4IH07XG59XG5cbmZ1bmN0aW9uIGNsYW1wV2lkdGgocmVxdWVzdGVkKSB7XG4gICAgY29uc3QgeyBtaW4sIG1heCB9ID0gd2lkdGhMaW1pdHMoKTtcbiAgICByZXR1cm4gTWF0aC5yb3VuZChNYXRoLm1pbihtYXgsIE1hdGgubWF4KG1pbiwgcmVxdWVzdGVkKSkpO1xufVxuXG5mdW5jdGlvbiByZWFkU2F2ZWRXaWR0aCgpIHtcbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gcGFyc2VJbnQobG9jYWxTdG9yYWdlLmdldEl0ZW0oU1RPUkFHRV9LRVkpLCAxMCkgfHwgbnVsbDtcbiAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufVxuXG5mdW5jdGlvbiBzYXZlV2lkdGgod2lkdGgpIHtcbiAgICB0cnkge1xuICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShTVE9SQUdFX0tFWSwgU3RyaW5nKHdpZHRoKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIFN0b3JhZ2UgY2FuIGJlIHVuYXZhaWxhYmxlOyB0aGUgcGFuZWwganVzdCB3b24ndCByZW1lbWJlciBpdHMgd2lkdGguXG4gICAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gbWFrZVJlc2l6YWJsZVBhbmVsKHBhbmVsKSB7XG4gICAgaWYgKHBhbmVsLnF1ZXJ5U2VsZWN0b3IoXCI6c2NvcGUgPiAucnMtcGFuZWwtcmVzaXplLWhhbmRsZVwiKSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIHBhbmVsLmNsYXNzTGlzdC5hZGQoXCJycy1yZXNpemFibGUtcGFuZWxcIik7XG4gICAgLy8gSW5saW5lIHNvIGl0IG91dHJhbmtzIGEgY2FjaGVkIGNvcHkgb2YgYW4gb2xkZXIgc3R5bGVzaGVldCB0aGF0IG1ha2VzIHRoZSBwYW5lbFxuICAgIC8vIGl0c2VsZiBzY3JvbGwsIHdoaWNoIHdvdWxkIGNsaXAgdGhlIHRhYi5cbiAgICBwYW5lbC5zdHlsZS5vdmVyZmxvdyA9IFwidmlzaWJsZVwiO1xuXG4gICAgLy8gVGhlIHBhbmVsIGl0c2VsZiBkb2Vzbid0IHNjcm9sbCwgc28gdGhlIHRhYiBjYW4gc2l0IG9uIGl0cyBlZGdlIGluIHBsYWluIENTU1xuICAgIC8vIGFuZCBzdGF5IHB1dCB3aGlsZSB0aGUgY29udGVudCBtb3Zlcy5cbiAgICBjb25zdCBzY3JvbGxlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgc2Nyb2xsZXIuY2xhc3NMaXN0LmFkZChcInJzLXBhbmVsLXNjcm9sbFwiKTtcbiAgICBzY3JvbGxlci5hcHBlbmQoLi4ucGFuZWwuY2hpbGROb2Rlcyk7XG4gICAgcGFuZWwuYXBwZW5kKHNjcm9sbGVyKTtcblxuICAgIGNvbnN0IGhhbmRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgaGFuZGxlLmNsYXNzTGlzdC5hZGQoXCJycy1wYW5lbC1yZXNpemUtaGFuZGxlXCIpO1xuICAgIGhhbmRsZS50YWJJbmRleCA9IDA7XG4gICAgaGFuZGxlLnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJzZXBhcmF0b3JcIik7XG4gICAgaGFuZGxlLnNldEF0dHJpYnV0ZShcImFyaWEtb3JpZW50YXRpb25cIiwgXCJ2ZXJ0aWNhbFwiKTtcbiAgICBoYW5kbGUuc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCB0KFwibXNnX3Jlc2l6YWJsZXBhbmVsX2xhYmVsXCIpKTtcbiAgICBoYW5kbGUuZGF0YXNldC50b29sdGlwID0gdChcIm1zZ19yZXNpemFibGVwYW5lbF90b29sdGlwXCIpO1xuICAgIHBhbmVsLnByZXBlbmQoaGFuZGxlKTtcblxuICAgIGNvbnN0IGRlc2NyaWJlV2lkdGggPSAod2lkdGgpID0+IHtcbiAgICAgICAgY29uc3QgeyBtaW4sIG1heCB9ID0gd2lkdGhMaW1pdHMoKTtcbiAgICAgICAgaGFuZGxlLnNldEF0dHJpYnV0ZShcImFyaWEtdmFsdWVtaW5cIiwgU3RyaW5nKG1pbikpO1xuICAgICAgICBoYW5kbGUuc2V0QXR0cmlidXRlKFwiYXJpYS12YWx1ZW1heFwiLCBTdHJpbmcobWF4KSk7XG4gICAgICAgIGhhbmRsZS5zZXRBdHRyaWJ1dGUoXCJhcmlhLXZhbHVlbm93XCIsIFN0cmluZyhjbGFtcFdpZHRoKHdpZHRoKSkpO1xuICAgIH07XG5cbiAgICBjb25zdCBzZXRXaWR0aCA9IChyZXF1ZXN0ZWQpID0+IHtcbiAgICAgICAgY29uc3Qgd2lkdGggPSBjbGFtcFdpZHRoKHJlcXVlc3RlZCk7XG4gICAgICAgIHBhbmVsLnN0eWxlLndpZHRoID0gYCR7d2lkdGh9cHhgO1xuICAgICAgICAvLyBPdmVycmlkZXMgYW55IHBlcmNlbnRhZ2UgY2FwIGZyb20gYSBncmlkIGNsYXNzIHN1Y2ggYXMgY29sLW1kLTYsIGFuZFxuICAgICAgICAvLyBrZWVwcyB0aGUgcGFuZWwgb24gc2NyZWVuIGlmIHRoZSB3aW5kb3cgbGF0ZXIgc2hyaW5rcy5cbiAgICAgICAgcGFuZWwuc3R5bGUubWF4V2lkdGggPSBgY2FsYygxMDB2dyAtICR7VklFV1BPUlRfR0FQfXB4KWA7XG4gICAgICAgIGRlc2NyaWJlV2lkdGgod2lkdGgpO1xuICAgICAgICByZXR1cm4gd2lkdGg7XG4gICAgfTtcblxuICAgIC8vIFRoZSBwYW5lbCBjYW4gY2hhbmdlIHNpemUgb24gaXRzIG93biAoY29udGVudCwgd2luZG93KSwgc28gY2F0Y2ggdXBcbiAgICAvLyB3aGVuZXZlciBzb21lb25lIGlzIGFib3V0IHRvIHVzZSBvciByZWFkIHRoZSBoYW5kbGUuXG4gICAgY29uc3QgcmVmcmVzaEhhbmRsZSA9ICgpID0+IHtcbiAgICAgICAgY29uc3QgcmVjdCA9IHBhbmVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICBkZXNjcmliZVdpZHRoKHJlY3Qud2lkdGgpO1xuICAgICAgICBoYW5kbGUuY2xhc3NMaXN0LnRvZ2dsZShcInJzLXRvb2x0aXAtaW5zaWRlXCIsIHJlY3QubGVmdCA8IFRPT0xUSVBfUk9PTSk7XG4gICAgfTtcbiAgICBoYW5kbGUuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJlbnRlclwiLCByZWZyZXNoSGFuZGxlKTtcbiAgICBoYW5kbGUuYWRkRXZlbnRMaXN0ZW5lcihcImZvY3VzXCIsIHJlZnJlc2hIYW5kbGUpO1xuXG4gICAgaGFuZGxlLmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVyZG93blwiLCAoZG93bkV2ZW50KSA9PiB7XG4gICAgICAgIGlmIChkb3duRXZlbnQuYnV0dG9uICE9PSAwKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZG93bkV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGhhbmRsZS5zZXRQb2ludGVyQ2FwdHVyZT8uKGRvd25FdmVudC5wb2ludGVySWQpO1xuICAgICAgICBoYW5kbGUuY2xhc3NMaXN0LmFkZChcInJzLWRyYWdnaW5nXCIpO1xuICAgICAgICBjb25zdCBzdGFydCA9IHBhbmVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAvLyBUaGUgdGFiIHNpdHMgYmVzaWRlIHRoZSBlZGdlLCBzbyBrZWVwIHRoZSBlZGdlIHRoZSBzYW1lIGRpc3RhbmNlIGZyb21cbiAgICAgICAgLy8gdGhlIHBvaW50ZXIgcmF0aGVyIHRoYW4ganVtcGluZyB0byBpdCBvbiB0aGUgZmlyc3QgbW92ZS5cbiAgICAgICAgY29uc3QgZ3JhYk9mZnNldCA9IGRvd25FdmVudC5jbGllbnRYIC0gc3RhcnQubGVmdDtcbiAgICAgICAgbGV0IHdpZHRoID0gbnVsbDtcbiAgICAgICAgY29uc3Qgb25Nb3ZlID0gKG1vdmVFdmVudCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgbW92ZWQgPSBNYXRoLmFicyhtb3ZlRXZlbnQuY2xpZW50WCAtIGRvd25FdmVudC5jbGllbnRYKTtcbiAgICAgICAgICAgIGlmICh3aWR0aCA9PT0gbnVsbCAmJiBtb3ZlZCA8IERSQUdfVEhSRVNIT0xEKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgd2lkdGggPSBzZXRXaWR0aChzdGFydC5yaWdodCAtIChtb3ZlRXZlbnQuY2xpZW50WCAtIGdyYWJPZmZzZXQpKTtcbiAgICAgICAgfTtcbiAgICAgICAgY29uc3Qgb25FbmQgPSAoKSA9PiB7XG4gICAgICAgICAgICBoYW5kbGUuY2xhc3NMaXN0LnJlbW92ZShcInJzLWRyYWdnaW5nXCIpO1xuICAgICAgICAgICAgaGFuZGxlLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVybW92ZVwiLCBvbk1vdmUpO1xuICAgICAgICAgICAgaGFuZGxlLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVydXBcIiwgb25FbmQpO1xuICAgICAgICAgICAgaGFuZGxlLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVyY2FuY2VsXCIsIG9uRW5kKTtcbiAgICAgICAgICAgIGhhbmRsZS5yZW1vdmVFdmVudExpc3RlbmVyKFwibG9zdHBvaW50ZXJjYXB0dXJlXCIsIG9uRW5kKTtcbiAgICAgICAgICAgIGlmICh3aWR0aCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIHNhdmVXaWR0aCh3aWR0aCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICAgIGhhbmRsZS5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcm1vdmVcIiwgb25Nb3ZlKTtcbiAgICAgICAgaGFuZGxlLmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVydXBcIiwgb25FbmQpO1xuICAgICAgICBoYW5kbGUuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJjYW5jZWxcIiwgb25FbmQpO1xuICAgICAgICBoYW5kbGUuYWRkRXZlbnRMaXN0ZW5lcihcImxvc3Rwb2ludGVyY2FwdHVyZVwiLCBvbkVuZCk7XG4gICAgfSk7XG5cbiAgICBoYW5kbGUuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgKGV2ZW50KSA9PiB7XG4gICAgICAgIGlmIChldmVudC5rZXkgIT09IFwiQXJyb3dMZWZ0XCIgJiYgZXZlbnQua2V5ICE9PSBcIkFycm93UmlnaHRcIikge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGNvbnN0IHN0ZXAgPSBldmVudC5rZXkgPT09IFwiQXJyb3dMZWZ0XCIgPyBLRVlfU1RFUCA6IC1LRVlfU1RFUDtcbiAgICAgICAgc2F2ZVdpZHRoKHNldFdpZHRoKHBhbmVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLndpZHRoICsgc3RlcCkpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgc2F2ZWQgPSByZWFkU2F2ZWRXaWR0aCgpO1xuICAgIGlmIChzYXZlZCkge1xuICAgICAgICBzZXRXaWR0aChzYXZlZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgcmVmcmVzaEhhbmRsZSgpO1xuICAgIH1cbn1cbiIsImltcG9ydCB7IGxvYWQgfSBmcm9tIFwiLi9yc2kxOG4uanNcIjtcblxubG9hZCh7XG4gICAgZW46IHtcbiAgICAgICAgbXNnX3Jlc2l6YWJsZXBhbmVsX2xhYmVsOiBcIlJlc2l6ZSBwYW5lbFwiLFxuICAgICAgICBtc2dfcmVzaXphYmxlcGFuZWxfdG9vbHRpcDogXCJEcmFnIHRvIHJlc2l6ZVwiLFxuICAgIH0sXG59KTtcbiIsIi8qXG4gKiByc2kxOG4uanMg4oCUIGxpZ2h0d2VpZ2h0LCBkZXBlbmRlbmN5LWZyZWUgaTE4biBmb3IgUnVuZXN0b25lIGludGVyYWN0aXZlcy5cbiAqXG4gKiBSZXBsYWNlcyB0aGUgdmVuZG9yZWQgV2lraW1lZGlhIGpxdWVyeS5pMThuIHBsdWdpbiBmb3IgY29tcG9uZW50cyB0aGF0IGhhdmVcbiAqIGJlZW4gbWlncmF0ZWQgb2ZmIGpRdWVyeS4gVGhlIGNhdGFsb2cgZm9ybWF0IGlzIHVuY2hhbmdlZDogbWVzc2FnZXMgYXJlXG4gKiBrZXllZCBieSBuYW1lIHdpdGhpbiBhIGxvY2FsZSBvYmplY3QgYW5kIHVzZSBwb3NpdGlvbmFsICQxLCAkMiwgLi4uXG4gKiBwbGFjZWhvbGRlcnMsIHNvIGV4aXN0aW5nICotaTE4bi48bG9jYWxlPi5qcyBjYXRhbG9nIGZpbGVzIG9ubHkgbmVlZCB0aGVpclxuICogYCQuaTE4bigpLmxvYWQoLi4uKWAgY2FsbCBzd2FwcGVkIGZvciBgbG9hZCguLi4pYC5cbiAqXG4gKiBVc2FnZTpcbiAqICAgaW1wb3J0IHsgbG9hZCwgdCB9IGZyb20gXCIuLi8uLi9jb21tb24vanMvcnNpMThuLmpzXCI7XG4gKiAgIGxvYWQoeyBlbjogeyBncmVldGluZzogXCJIZWxsbyAkMVwiIH0gfSk7XG4gKiAgIHQoXCJncmVldGluZ1wiLCBcIldvcmxkXCIpOyAgICAgIC8vIC0+IFwiSGVsbG8gV29ybGRcIlxuICogICB0KFwidW5rbm93bl9rZXlcIik7ICAgICAgICAgICAgLy8gLT4gXCJ1bmtub3duX2tleVwiIChtYXRjaGVzIGpxdWVyeS5pMThuKVxuICovXG5cInVzZSBzdHJpY3RcIjtcblxuY29uc3QgRkFMTEJBQ0sgPSBcImVuXCI7XG5jb25zdCBjYXRhbG9ncyA9IHt9O1xuXG5mdW5jdGlvbiBub3JtYWxpemUobG9jYWxlKSB7XG4gICAgcmV0dXJuIFN0cmluZyhsb2NhbGUgfHwgXCJcIikudG9Mb3dlckNhc2UoKTtcbn1cblxuLy8gRGVmYXVsdCBsb2NhbGUgZnJvbSB0aGUgZG9jdW1lbnQsIGZhbGxpbmcgYmFjayB0byB0aGUgYnJvd3NlciwgdGhlbiBFbmdsaXNoLlxuLy8ganF1ZXJ5LmkxOG4gZGVyaXZlZCB0aGUgbG9jYWxlIHRoZSBzYW1lIHdheSwgc28gYmVoYXZpb3IgaXMgcHJlc2VydmVkLlxubGV0IGN1cnJlbnRMb2NhbGUgPSBub3JtYWxpemUoXG4gICAgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQubGFuZykgfHxcbiAgICAgICAgKHR5cGVvZiBuYXZpZ2F0b3IgIT09IFwidW5kZWZpbmVkXCIgJiYgbmF2aWdhdG9yLmxhbmd1YWdlKSB8fFxuICAgICAgICBGQUxMQkFDSyxcbik7XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRMb2NhbGUobG9jYWxlKSB7XG4gICAgY3VycmVudExvY2FsZSA9IG5vcm1hbGl6ZShsb2NhbGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TG9jYWxlKCkge1xuICAgIHJldHVybiBjdXJyZW50TG9jYWxlO1xufVxuXG4vKipcbiAqIFJlZ2lzdGVyIG1lc3NhZ2VzLiBBY2NlcHRzIHRoZSBzYW1lIHNoYXBlIGFzICQuaTE4bigpLmxvYWQoKTpcbiAqICAgeyBcImVuXCI6IHsga2V5OiBcIm1zZyAkMVwiIH0sIFwicHQtYnJcIjogeyBrZXk6IFwiLi4uXCIgfSB9XG4gKiBMb2NhbGUga2V5cyBhcmUgbm9ybWFsaXplZCB0byBsb3dlci1jYXNlIHNvIGxvb2t1cHMgYXJlIGNhc2UtaW5zZW5zaXRpdmVcbiAqIChlLmcuIGEgXCJzci1DeXJsXCIgY2F0YWxvZyBtYXRjaGVzIGEgZG9jdW1lbnQgbGFuZyBvZiBcInNyLWN5cmxcIikuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBsb2FkKG1lc3NhZ2VzKSB7XG4gICAgZm9yIChjb25zdCBbbG9jYWxlLCBtc2dzXSBvZiBPYmplY3QuZW50cmllcyhtZXNzYWdlcykpIHtcbiAgICAgICAgY29uc3Qga2V5ID0gbm9ybWFsaXplKGxvY2FsZSk7XG4gICAgICAgIGNhdGFsb2dzW2tleV0gPSBPYmplY3QuYXNzaWduKGNhdGFsb2dzW2tleV0gfHwge30sIG1zZ3MpO1xuICAgIH1cbn1cblxuLy8gTG9va3VwIG9yZGVyOiBleGFjdCBsb2NhbGUsIHRoZW4gaXRzIHByaW1hcnkgc3VidGFnLCB0aGVuIHRoZSBmYWxsYmFjay5cbi8vIGUuZy4gXCJwdC1iclwiIC0+IFwicHRcIiAtPiBcImVuXCIuXG5mdW5jdGlvbiBsb2NhbGVDaGFpbihsb2NhbGUpIHtcbiAgICBjb25zdCBjaGFpbiA9IFtdO1xuICAgIGlmIChsb2NhbGUpIHtcbiAgICAgICAgY2hhaW4ucHVzaChsb2NhbGUpO1xuICAgICAgICBjb25zdCBwcmltYXJ5ID0gbG9jYWxlLnNwbGl0KFwiLVwiKVswXTtcbiAgICAgICAgaWYgKHByaW1hcnkgJiYgcHJpbWFyeSAhPT0gbG9jYWxlKSB7XG4gICAgICAgICAgICBjaGFpbi5wdXNoKHByaW1hcnkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmIChjaGFpbi5pbmRleE9mKEZBTExCQUNLKSA9PT0gLTEpIHtcbiAgICAgICAgY2hhaW4ucHVzaChGQUxMQkFDSyk7XG4gICAgfVxuICAgIHJldHVybiBjaGFpbjtcbn1cblxuZnVuY3Rpb24gbG9va3VwKGtleSkge1xuICAgIGZvciAoY29uc3QgbG9jYWxlIG9mIGxvY2FsZUNoYWluKGN1cnJlbnRMb2NhbGUpKSB7XG4gICAgICAgIGNvbnN0IGNhdGFsb2cgPSBjYXRhbG9nc1tsb2NhbGVdO1xuICAgICAgICBpZiAoY2F0YWxvZyAmJiBjYXRhbG9nW2tleV0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgcmV0dXJuIGNhdGFsb2dba2V5XTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG4vKipcbiAqIFRyYW5zbGF0ZSBhIG1lc3NhZ2Uga2V5LCBzdWJzdGl0dXRpbmcgcG9zaXRpb25hbCAkMSwgJDIsIC4uLiBhcmd1bWVudHMuXG4gKiBVbmtub3duIGtleXMgYXJlIHJldHVybmVkIHZlcmJhdGltLCBtYXRjaGluZyBqcXVlcnkuaTE4bidzIGJlaGF2aW9yLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdChrZXksIC4uLmFyZ3MpIHtcbiAgICBjb25zdCBtc2cgPSBsb29rdXAoa2V5KTtcbiAgICBpZiAobXNnID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgcmV0dXJuIGtleTtcbiAgICB9XG4gICAgcmV0dXJuIG1zZy5yZXBsYWNlKC9cXCQoXFxkKykvZywgKG1hdGNoLCBuKSA9PiB7XG4gICAgICAgIGNvbnN0IGFyZyA9IGFyZ3NbTnVtYmVyKG4pIC0gMV07XG4gICAgICAgIHJldHVybiBhcmcgPT09IHVuZGVmaW5lZCA/IG1hdGNoIDogU3RyaW5nKGFyZyk7XG4gICAgfSk7XG59XG5cbmV4cG9ydCBkZWZhdWx0IHsgbG9hZCwgdCwgc2V0TG9jYWxlLCBnZXRMb2NhbGUgfTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==