"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_common_js_mathjax-a11y_js-runestone_parsons_js_parsons-i18n_en_js-runestone_parsons-1c071d"],{

/***/ 47937
/*!*********************************************!*\
  !*** ./runestone/common/js/mathjax-a11y.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   disableMathJaxTabStops: () => (/* binding */ disableMathJaxTabStops),
/* harmony export */   getAccessibleElementText: () => (/* binding */ getAccessibleElementText),
/* harmony export */   getMathJaxSpeechDescendantText: () => (/* binding */ getMathJaxSpeechDescendantText),
/* harmony export */   getMathJaxSpeechText: () => (/* binding */ getMathJaxSpeechText)
/* harmony export */ });
/* ***********************************
 * |docname| - MathJax accessibility helpers
 * ***********************************
 * Utilities for interactive elements that contain MathJax-rendered content.
 */

const mathSpeechSelector =
    "mjx-container, .MathJax, [data-semantic-speech-none]";
const mathSpeechDescendantSelector =
    "mjx-container[aria-label], .MathJax[aria-label], [data-semantic-speech-none]";

/**
 * Return MathJax's speech text for a rendered math element.
 */
function getMathJaxSpeechText(element) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE) {
        return "";
    }
    if (!element.matches(mathSpeechSelector)) {
        return "";
    }
    return (
        element.getAttribute("data-semantic-speech-none") ||
        element.getAttribute("aria-label") ||
        ""
    )
        .replace(/\s+/g, " ")
        .trim();
}

/**
 * Return the speech text from the first MathJax descendant of an element.
 */
function getMathJaxSpeechDescendantText(element) {
    return getMathJaxSpeechText(
        element?.querySelector?.(mathSpeechDescendantSelector),
    );
}

/**
 * Return an accessible text equivalent for content that can include MathJax.
 */
function getAccessibleElementText(element) {
    const parts = [];
    const visit = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            parts.push(node.textContent);
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) {
            return;
        }
        const nodeElement = node;
        const speechText = getMathJaxSpeechText(nodeElement);
        if (speechText) {
            parts.push(speechText);
            return;
        }
        if (nodeElement.matches(".process-math")) {
            const descendantSpeech =
                getMathJaxSpeechDescendantText(nodeElement);
            if (descendantSpeech) {
                parts.push(descendantSpeech);
                return;
            }
        }
        if (nodeElement.getAttribute("aria-hidden") === "true") {
            return;
        }
        if (nodeElement.tagName === "IMG") {
            parts.push(nodeElement.getAttribute("alt") || "");
            return;
        }
        for (const child of nodeElement.childNodes) {
            visit(child);
        }
    };
    if (element) {
        visit(element);
    }
    return parts.join(" ").replace(/\s+/g, " ").trim();
}

/**
 * Remove rendered MathJax content from the tab order within each container.
 */
function disableMathJaxTabStops(root, containerSelectors) {
    const mathSelectors = [
        ".MathJax",
        "mjx-container",
        ".process-math",
        ".MathJax [tabindex]",
        "mjx-container [tabindex]",
        ".process-math [tabindex]",
    ];
    const selector = containerSelectors
        .flatMap((containerSelector) =>
            mathSelectors.map(
                (mathSelector) => containerSelector + " " + mathSelector,
            ),
        )
        .join(", ");
    for (const mathElement of root.querySelectorAll(selector)) {
        mathElement.setAttribute("tabindex", "-1");
    }
}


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


/***/ },

/***/ 75794
/*!*************************************************!*\
  !*** ./runestone/parsons/js/parsons-i18n.en.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    en: {
        msg_parson_check_me: "Check",
        msg_parson_reset: "Reset",
        msg_parson_help: "Help me",
        msg_parson_too_short: "Your answer is too short. Add more blocks.",
        msg_parson_drag_from_here: "Drag from here",
        msg_parson_drag_to_here: "Drop blocks here",
        msg_parson_enter_activate: "Enter to activate",
        msg_parson_keyboard_entry_label:
            "Parsons problem. Press Enter or Space to arrange blocks.",
        msg_parson_keyboard_instructions:
            "Use arrow keys to navigate blocks, then Enter or Space to move it.",
        msg_parson_keyboard_selected: "Selected $1",
        msg_parson_incorrect: "Incorrect",
        msg_parson_block: "block",
        msg_parson_keyboard_unplaced_position:
            "In the unplaced list, position $1 of $2",
        msg_parson_keyboard_answer_position:
            "In the answer area, position $1 of $2",
        msg_parson_keyboard_tab_in: "$1 tab in",
        msg_parson_keyboard_tabs_in: "$1 tabs in",
        msg_parson_keyboard_options: "$1 of $2 options",
        msg_parson_correct_first_try:
            "Perfect!  It took you only one try to solve this.  Great job!",
        msg_parson_correct:
            "Perfect!  It took you $1 tries to solve this.  Click Reset to try to solve it in one attempt.",
        msg_parson_correct_runnable:
            "Click Run below to test out your solution.",
        msg_parson_wrong_indent:
            "This block is not indented correctly. Either indent it more by dragging it right or reduce the indention by dragging it left.",
        msg_parson_wrong_indents:
            "These blocks are not indented correctly. To indent a block more, drag it to the right. To reduce the indention, drag it to the left.",
        msg_parson_wrong_order:
            "Highlighted blocks in your answer are wrong or are in the wrong order. This can be fixed by moving, removing, or replacing highlighted blocks.",
        msg_parson_arrow_navigate:
            "Arrow keys to navigate. Space to select / deselect block to move.",
        msg_parson_help_info:
            "Click on the Help Me button if you want to make the problem easier",
        msg_parson_not_solution:
            "Disabled an unneeded code block (one that is not part of the solution).",
        msg_parson_provided_indent: "Provided the indentation.",
        msg_parson_combined_blocks: "Combined two code blocks into one.",
        msg_parson_remove_incorrect:
            "Will remove an incorrect code block from answer area",
        msg_parson_will_combine: "Will combine two blocks",
        msg_parson_atleast_three_attempts:
            "You must make at least three distinct full attempts at a solution before you can get help",
        msg_parson_three_blocks_left:
            "There are only 3 correct blocks left.  You should be able to put them in order",
        msg_parson_will_provide_indent: "Will provide indentation",
    },
});


/***/ },

/***/ 56906
/*!****************************************************!*\
  !*** ./runestone/parsons/js/parsons-i18n.pt-br.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    "pt-br": {
        msg_parson_check_me: "Verificar",
        msg_parson_reset: "Resetar",
        msg_parson_help:"Ajuda",
        msg_parson_too_short: "Seu programa é muito curto. Adicione mais blocos.",
        msg_parson_drag_from_here: "Arraste daqui",
        msg_parson_drag_to_here: "Largue os blocos aqui",
        msg_parson_enter_activate: "Pressione Enter para ativar",
        msg_parson_keyboard_entry_label:
            "Problema Parsons. Pressione Enter ou Espaço para organizar os blocos.",
        msg_parson_keyboard_instructions:
            "Use as teclas de seta para navegar pelos blocos e pressione Enter ou Espaço para movê-los.",
        msg_parson_keyboard_selected: "Selecionado $1",
        msg_parson_incorrect: "Incorreto",
        msg_parson_block: "bloco",
        msg_parson_keyboard_unplaced_position:
            "Na lista não posicionada, posição $1 de $2",
        msg_parson_keyboard_answer_position:
            "Na área de resposta, posição $1 de $2",
        msg_parson_keyboard_tab_in: "$1 nível de indentação",
        msg_parson_keyboard_tabs_in: "$1 níveis de indentação",
        msg_parson_keyboard_options: "$1 de $2 opções",
        msg_parson_correct_first_try:
            "Perfeito! Você levou apenas uma tentativa para resolver. Bom trabalho!",
        msg_parson_correct:
            "Perfeito! Você levou $1 tentativas para resolver. Clique em Resetar para tentar resolver em uma tentativa." ,
        msg_parson_wrong_indent:
            "Este bloco não está indentado corretamente. Indente mais arrastando-o para a direita ou reduza a indentação arrastando para a esquerda.",
        msg_parson_wrong_indents:
            "Estes blocos não estão indentados corretamente. Para indentar mais, arraste o bloco para a direita. Para reduzir a indentação, arraste para a esquerda.",
        msg_parson_wrong_order:
            "Blocos destacados no seu programa estão errados ou estão na ordem errada. Isso pode ser resolvido movendo, excluindo ou substituindo os blocos destacados.",
        msg_parson_arrow_navigate:
            "Use as teclas de setas para navegar. Espaço para selecionar/ desmarcar blocos para mover.",
        msg_parson_help_info:
            "Clique no botão Ajuda se você quiser facilitar o problema",
        msg_parson_not_solution:
            "Foi desabilitado um bloco de código desnecessário (que não faz parte da solução).",
        msg_parson_provided_indent:"Foi fornecida a indentação.",
        msg_parson_combined_blocks:"Dois blocos de códigos foram combinados em um.",
        msg_parson_remove_incorrect:
            "Será removido um bloco de código incorreto da área de resposta",
        msg_parson_will_combine:"Serão combinados dois blocos",
        msg_parson_atleast_three_attempts:
            "Você deve tentar pelo menos três vezes antes de pedir ajuda",
        msg_parson_three_blocks_left:
            "Restam apenas 3 blocos corretos. Você deve colocá-los em ordem",
        msg_parson_will_provide_indent: "Será fornecida a indentação"
    },
});


/***/ },

/***/ 29119
/*!******************************************************!*\
  !*** ./runestone/parsons/js/parsons-i18n.sr-Cyrl.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    "sr-Cyrl": {
        msg_parson_check_me: "Провери",
        msg_parson_reset: "Поништи",
        msg_parson_help: "Помоћ",
        msg_parson_too_short: "Искористи све блокове у решењу",
        msg_parson_drag_from_here: "Превуци одавде",
        msg_parson_drag_to_here: "Превуци овде",
        msg_parson_enter_activate: "Притисни Enter да активираш",
        msg_parson_keyboard_entry_label:
            "Парсонов задатак. Притисни Enter или размак да распоредиш блокове.",
        msg_parson_keyboard_instructions:
            "Користи стрелице за кретање по блоковима, а затим Enter или размак да помериш блок.",
        msg_parson_keyboard_selected: "Изабран је $1",
        msg_parson_incorrect: "Нетачно",
        msg_parson_block: "блок",
        msg_parson_keyboard_unplaced_position:
            "На листи непостављених, позиција $1 од $2",
        msg_parson_keyboard_answer_position:
            "У области одговора, позиција $1 од $2",
        msg_parson_keyboard_tab_in: "$1 ниво увлачења",
        msg_parson_keyboard_tabs_in: "$1 нивоа увлачења",
        msg_parson_keyboard_options: "$1 од $2 опције",
        msg_parson_correct_first_try: "Одлично! Успео си из првог покушаја!",
        msg_parson_correct:
            "Одлично! Решио си у само $1 покушаја. Одабери Поништи ако желиш да решиш из првог покушаја.",
        msg_parson_wrong_indent:
            "Овај блок није тачно увучен. Превуци га лево или десно да пронађеш прави ниво.",
        msg_parson_wrong_indents:
            "Ови блокви нису тачно увучени. Превуци их лево или десно да им пронађеш прави ниво.",
        msg_parson_wrong_order:
            "Означени блокови у твом програму су нетачни или у погрешном редоследу. Промени редослед или избаци блок из решења.",
        msg_parson_arrow_navigate:
            "Користи стрелице за кретње а Спејс да означииш блок који помераш.",
        msg_parson_help_info: "Одабери Помоћ ако желиш да олакшаш задатак",
        msg_parson_not_solution: "Одстранили смо блок који није део решења.",
        msg_parson_provided_indent: "Увукли смо блок.",
        msg_parson_combined_blocks: "Спојили смо два блока.",
        msg_parson_remove_incorrect: "Уклонићемо нетачне блокове из одговора.",
        msg_parson_will_combine: "Спојићемо два блока.",
        msg_parson_atleast_three_attempts:
            "Мораш пробати бар 3 могућа решења пре него што погледаш помоћ.",
        msg_parson_three_blocks_left:
            "Остало је још 3 тачна блока.  Пронађи им редослед.",
        msg_parson_will_provide_indent: "Увућићемо блок.",
    },
});


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX2NvbW1vbl9qc19tYXRoamF4LWExMXlfanMtcnVuZXN0b25lX3BhcnNvbnNfanNfcGFyc29ucy1pMThuX2VuX2pzLXJ1bmVzdG9uZV9wYXJzb25zLTFjMDcxZC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDekdBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYyxVQUFVO0FBQ3hCLFlBQVksTUFBTSx3QkFBd0I7QUFDMUMsa0NBQWtDO0FBQ2xDLGtDQUFrQztBQUNsQztBQUNhOztBQUViO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVPO0FBQ1A7QUFDQTs7QUFFTztBQUNQO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLE9BQU8sUUFBUSxlQUFlLGFBQWE7QUFDM0M7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0EseURBQXlEO0FBQ3pEO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQSxpRUFBZSxFQUFFLCtCQUErQixFQUFDOzs7Ozs7Ozs7Ozs7O0FDL0ZBOztBQUVqRCwwREFBSTtBQUNKO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0wsQ0FBQzs7Ozs7Ozs7Ozs7OztBQ3REZ0Q7O0FBRWpELDBEQUFJO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLENBQUM7Ozs7Ozs7Ozs7Ozs7QUNwRGdEOztBQUVqRCwwREFBSTtBQUNKO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0wsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL21hdGhqYXgtYTExeS5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9yc2kxOG4uanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9wYXJzb25zL2pzL3BhcnNvbnMtaTE4bi5lbi5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL3BhcnNvbnMvanMvcGFyc29ucy1pMThuLnB0LWJyLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvcGFyc29ucy9qcy9wYXJzb25zLWkxOG4uc3ItQ3lybC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKiAqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKlxuICogfGRvY25hbWV8IC0gTWF0aEpheCBhY2Nlc3NpYmlsaXR5IGhlbHBlcnNcbiAqICoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG4gKiBVdGlsaXRpZXMgZm9yIGludGVyYWN0aXZlIGVsZW1lbnRzIHRoYXQgY29udGFpbiBNYXRoSmF4LXJlbmRlcmVkIGNvbnRlbnQuXG4gKi9cblxuY29uc3QgbWF0aFNwZWVjaFNlbGVjdG9yID1cbiAgICBcIm1qeC1jb250YWluZXIsIC5NYXRoSmF4LCBbZGF0YS1zZW1hbnRpYy1zcGVlY2gtbm9uZV1cIjtcbmNvbnN0IG1hdGhTcGVlY2hEZXNjZW5kYW50U2VsZWN0b3IgPVxuICAgIFwibWp4LWNvbnRhaW5lclthcmlhLWxhYmVsXSwgLk1hdGhKYXhbYXJpYS1sYWJlbF0sIFtkYXRhLXNlbWFudGljLXNwZWVjaC1ub25lXVwiO1xuXG4vKipcbiAqIFJldHVybiBNYXRoSmF4J3Mgc3BlZWNoIHRleHQgZm9yIGEgcmVuZGVyZWQgbWF0aCBlbGVtZW50LlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0TWF0aEpheFNwZWVjaFRleHQoZWxlbWVudCkge1xuICAgIGlmICghZWxlbWVudCB8fCBlbGVtZW50Lm5vZGVUeXBlICE9PSBOb2RlLkVMRU1FTlRfTk9ERSkge1xuICAgICAgICByZXR1cm4gXCJcIjtcbiAgICB9XG4gICAgaWYgKCFlbGVtZW50Lm1hdGNoZXMobWF0aFNwZWVjaFNlbGVjdG9yKSkge1xuICAgICAgICByZXR1cm4gXCJcIjtcbiAgICB9XG4gICAgcmV0dXJuIChcbiAgICAgICAgZWxlbWVudC5nZXRBdHRyaWJ1dGUoXCJkYXRhLXNlbWFudGljLXNwZWVjaC1ub25lXCIpIHx8XG4gICAgICAgIGVsZW1lbnQuZ2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiKSB8fFxuICAgICAgICBcIlwiXG4gICAgKVxuICAgICAgICAucmVwbGFjZSgvXFxzKy9nLCBcIiBcIilcbiAgICAgICAgLnRyaW0oKTtcbn1cblxuLyoqXG4gKiBSZXR1cm4gdGhlIHNwZWVjaCB0ZXh0IGZyb20gdGhlIGZpcnN0IE1hdGhKYXggZGVzY2VuZGFudCBvZiBhbiBlbGVtZW50LlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0TWF0aEpheFNwZWVjaERlc2NlbmRhbnRUZXh0KGVsZW1lbnQpIHtcbiAgICByZXR1cm4gZ2V0TWF0aEpheFNwZWVjaFRleHQoXG4gICAgICAgIGVsZW1lbnQ/LnF1ZXJ5U2VsZWN0b3I/LihtYXRoU3BlZWNoRGVzY2VuZGFudFNlbGVjdG9yKSxcbiAgICApO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhY2Nlc3NpYmxlIHRleHQgZXF1aXZhbGVudCBmb3IgY29udGVudCB0aGF0IGNhbiBpbmNsdWRlIE1hdGhKYXguXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRBY2Nlc3NpYmxlRWxlbWVudFRleHQoZWxlbWVudCkge1xuICAgIGNvbnN0IHBhcnRzID0gW107XG4gICAgY29uc3QgdmlzaXQgPSAobm9kZSkgPT4ge1xuICAgICAgICBpZiAobm9kZS5ub2RlVHlwZSA9PT0gTm9kZS5URVhUX05PREUpIHtcbiAgICAgICAgICAgIHBhcnRzLnB1c2gobm9kZS50ZXh0Q29udGVudCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vZGUubm9kZVR5cGUgIT09IE5vZGUuRUxFTUVOVF9OT0RFKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgbm9kZUVsZW1lbnQgPSBub2RlO1xuICAgICAgICBjb25zdCBzcGVlY2hUZXh0ID0gZ2V0TWF0aEpheFNwZWVjaFRleHQobm9kZUVsZW1lbnQpO1xuICAgICAgICBpZiAoc3BlZWNoVGV4dCkge1xuICAgICAgICAgICAgcGFydHMucHVzaChzcGVlY2hUZXh0KTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAobm9kZUVsZW1lbnQubWF0Y2hlcyhcIi5wcm9jZXNzLW1hdGhcIikpIHtcbiAgICAgICAgICAgIGNvbnN0IGRlc2NlbmRhbnRTcGVlY2ggPVxuICAgICAgICAgICAgICAgIGdldE1hdGhKYXhTcGVlY2hEZXNjZW5kYW50VGV4dChub2RlRWxlbWVudCk7XG4gICAgICAgICAgICBpZiAoZGVzY2VuZGFudFNwZWVjaCkge1xuICAgICAgICAgICAgICAgIHBhcnRzLnB1c2goZGVzY2VuZGFudFNwZWVjaCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChub2RlRWxlbWVudC5nZXRBdHRyaWJ1dGUoXCJhcmlhLWhpZGRlblwiKSA9PT0gXCJ0cnVlXCIpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAobm9kZUVsZW1lbnQudGFnTmFtZSA9PT0gXCJJTUdcIikge1xuICAgICAgICAgICAgcGFydHMucHVzaChub2RlRWxlbWVudC5nZXRBdHRyaWJ1dGUoXCJhbHRcIikgfHwgXCJcIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZm9yIChjb25zdCBjaGlsZCBvZiBub2RlRWxlbWVudC5jaGlsZE5vZGVzKSB7XG4gICAgICAgICAgICB2aXNpdChjaGlsZCk7XG4gICAgICAgIH1cbiAgICB9O1xuICAgIGlmIChlbGVtZW50KSB7XG4gICAgICAgIHZpc2l0KGVsZW1lbnQpO1xuICAgIH1cbiAgICByZXR1cm4gcGFydHMuam9pbihcIiBcIikucmVwbGFjZSgvXFxzKy9nLCBcIiBcIikudHJpbSgpO1xufVxuXG4vKipcbiAqIFJlbW92ZSByZW5kZXJlZCBNYXRoSmF4IGNvbnRlbnQgZnJvbSB0aGUgdGFiIG9yZGVyIHdpdGhpbiBlYWNoIGNvbnRhaW5lci5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRpc2FibGVNYXRoSmF4VGFiU3RvcHMocm9vdCwgY29udGFpbmVyU2VsZWN0b3JzKSB7XG4gICAgY29uc3QgbWF0aFNlbGVjdG9ycyA9IFtcbiAgICAgICAgXCIuTWF0aEpheFwiLFxuICAgICAgICBcIm1qeC1jb250YWluZXJcIixcbiAgICAgICAgXCIucHJvY2Vzcy1tYXRoXCIsXG4gICAgICAgIFwiLk1hdGhKYXggW3RhYmluZGV4XVwiLFxuICAgICAgICBcIm1qeC1jb250YWluZXIgW3RhYmluZGV4XVwiLFxuICAgICAgICBcIi5wcm9jZXNzLW1hdGggW3RhYmluZGV4XVwiLFxuICAgIF07XG4gICAgY29uc3Qgc2VsZWN0b3IgPSBjb250YWluZXJTZWxlY3RvcnNcbiAgICAgICAgLmZsYXRNYXAoKGNvbnRhaW5lclNlbGVjdG9yKSA9PlxuICAgICAgICAgICAgbWF0aFNlbGVjdG9ycy5tYXAoXG4gICAgICAgICAgICAgICAgKG1hdGhTZWxlY3RvcikgPT4gY29udGFpbmVyU2VsZWN0b3IgKyBcIiBcIiArIG1hdGhTZWxlY3RvcixcbiAgICAgICAgICAgICksXG4gICAgICAgIClcbiAgICAgICAgLmpvaW4oXCIsIFwiKTtcbiAgICBmb3IgKGNvbnN0IG1hdGhFbGVtZW50IG9mIHJvb3QucXVlcnlTZWxlY3RvckFsbChzZWxlY3RvcikpIHtcbiAgICAgICAgbWF0aEVsZW1lbnQuc2V0QXR0cmlidXRlKFwidGFiaW5kZXhcIiwgXCItMVwiKTtcbiAgICB9XG59XG4iLCIvKlxuICogcnNpMThuLmpzIOKAlCBsaWdodHdlaWdodCwgZGVwZW5kZW5jeS1mcmVlIGkxOG4gZm9yIFJ1bmVzdG9uZSBpbnRlcmFjdGl2ZXMuXG4gKlxuICogUmVwbGFjZXMgdGhlIHZlbmRvcmVkIFdpa2ltZWRpYSBqcXVlcnkuaTE4biBwbHVnaW4gZm9yIGNvbXBvbmVudHMgdGhhdCBoYXZlXG4gKiBiZWVuIG1pZ3JhdGVkIG9mZiBqUXVlcnkuIFRoZSBjYXRhbG9nIGZvcm1hdCBpcyB1bmNoYW5nZWQ6IG1lc3NhZ2VzIGFyZVxuICoga2V5ZWQgYnkgbmFtZSB3aXRoaW4gYSBsb2NhbGUgb2JqZWN0IGFuZCB1c2UgcG9zaXRpb25hbCAkMSwgJDIsIC4uLlxuICogcGxhY2Vob2xkZXJzLCBzbyBleGlzdGluZyAqLWkxOG4uPGxvY2FsZT4uanMgY2F0YWxvZyBmaWxlcyBvbmx5IG5lZWQgdGhlaXJcbiAqIGAkLmkxOG4oKS5sb2FkKC4uLilgIGNhbGwgc3dhcHBlZCBmb3IgYGxvYWQoLi4uKWAuXG4gKlxuICogVXNhZ2U6XG4gKiAgIGltcG9ydCB7IGxvYWQsIHQgfSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL3JzaTE4bi5qc1wiO1xuICogICBsb2FkKHsgZW46IHsgZ3JlZXRpbmc6IFwiSGVsbG8gJDFcIiB9IH0pO1xuICogICB0KFwiZ3JlZXRpbmdcIiwgXCJXb3JsZFwiKTsgICAgICAvLyAtPiBcIkhlbGxvIFdvcmxkXCJcbiAqICAgdChcInVua25vd25fa2V5XCIpOyAgICAgICAgICAgIC8vIC0+IFwidW5rbm93bl9rZXlcIiAobWF0Y2hlcyBqcXVlcnkuaTE4bilcbiAqL1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbmNvbnN0IEZBTExCQUNLID0gXCJlblwiO1xuY29uc3QgY2F0YWxvZ3MgPSB7fTtcblxuZnVuY3Rpb24gbm9ybWFsaXplKGxvY2FsZSkge1xuICAgIHJldHVybiBTdHJpbmcobG9jYWxlIHx8IFwiXCIpLnRvTG93ZXJDYXNlKCk7XG59XG5cbi8vIERlZmF1bHQgbG9jYWxlIGZyb20gdGhlIGRvY3VtZW50LCBmYWxsaW5nIGJhY2sgdG8gdGhlIGJyb3dzZXIsIHRoZW4gRW5nbGlzaC5cbi8vIGpxdWVyeS5pMThuIGRlcml2ZWQgdGhlIGxvY2FsZSB0aGUgc2FtZSB3YXksIHNvIGJlaGF2aW9yIGlzIHByZXNlcnZlZC5cbmxldCBjdXJyZW50TG9jYWxlID0gbm9ybWFsaXplKFxuICAgICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmxhbmcpIHx8XG4gICAgICAgICh0eXBlb2YgbmF2aWdhdG9yICE9PSBcInVuZGVmaW5lZFwiICYmIG5hdmlnYXRvci5sYW5ndWFnZSkgfHxcbiAgICAgICAgRkFMTEJBQ0ssXG4pO1xuXG5leHBvcnQgZnVuY3Rpb24gc2V0TG9jYWxlKGxvY2FsZSkge1xuICAgIGN1cnJlbnRMb2NhbGUgPSBub3JtYWxpemUobG9jYWxlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldExvY2FsZSgpIHtcbiAgICByZXR1cm4gY3VycmVudExvY2FsZTtcbn1cblxuLyoqXG4gKiBSZWdpc3RlciBtZXNzYWdlcy4gQWNjZXB0cyB0aGUgc2FtZSBzaGFwZSBhcyAkLmkxOG4oKS5sb2FkKCk6XG4gKiAgIHsgXCJlblwiOiB7IGtleTogXCJtc2cgJDFcIiB9LCBcInB0LWJyXCI6IHsga2V5OiBcIi4uLlwiIH0gfVxuICogTG9jYWxlIGtleXMgYXJlIG5vcm1hbGl6ZWQgdG8gbG93ZXItY2FzZSBzbyBsb29rdXBzIGFyZSBjYXNlLWluc2Vuc2l0aXZlXG4gKiAoZS5nLiBhIFwic3ItQ3lybFwiIGNhdGFsb2cgbWF0Y2hlcyBhIGRvY3VtZW50IGxhbmcgb2YgXCJzci1jeXJsXCIpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gbG9hZChtZXNzYWdlcykge1xuICAgIGZvciAoY29uc3QgW2xvY2FsZSwgbXNnc10gb2YgT2JqZWN0LmVudHJpZXMobWVzc2FnZXMpKSB7XG4gICAgICAgIGNvbnN0IGtleSA9IG5vcm1hbGl6ZShsb2NhbGUpO1xuICAgICAgICBjYXRhbG9nc1trZXldID0gT2JqZWN0LmFzc2lnbihjYXRhbG9nc1trZXldIHx8IHt9LCBtc2dzKTtcbiAgICB9XG59XG5cbi8vIExvb2t1cCBvcmRlcjogZXhhY3QgbG9jYWxlLCB0aGVuIGl0cyBwcmltYXJ5IHN1YnRhZywgdGhlbiB0aGUgZmFsbGJhY2suXG4vLyBlLmcuIFwicHQtYnJcIiAtPiBcInB0XCIgLT4gXCJlblwiLlxuZnVuY3Rpb24gbG9jYWxlQ2hhaW4obG9jYWxlKSB7XG4gICAgY29uc3QgY2hhaW4gPSBbXTtcbiAgICBpZiAobG9jYWxlKSB7XG4gICAgICAgIGNoYWluLnB1c2gobG9jYWxlKTtcbiAgICAgICAgY29uc3QgcHJpbWFyeSA9IGxvY2FsZS5zcGxpdChcIi1cIilbMF07XG4gICAgICAgIGlmIChwcmltYXJ5ICYmIHByaW1hcnkgIT09IGxvY2FsZSkge1xuICAgICAgICAgICAgY2hhaW4ucHVzaChwcmltYXJ5KTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAoY2hhaW4uaW5kZXhPZihGQUxMQkFDSykgPT09IC0xKSB7XG4gICAgICAgIGNoYWluLnB1c2goRkFMTEJBQ0spO1xuICAgIH1cbiAgICByZXR1cm4gY2hhaW47XG59XG5cbmZ1bmN0aW9uIGxvb2t1cChrZXkpIHtcbiAgICBmb3IgKGNvbnN0IGxvY2FsZSBvZiBsb2NhbGVDaGFpbihjdXJyZW50TG9jYWxlKSkge1xuICAgICAgICBjb25zdCBjYXRhbG9nID0gY2F0YWxvZ3NbbG9jYWxlXTtcbiAgICAgICAgaWYgKGNhdGFsb2cgJiYgY2F0YWxvZ1trZXldICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHJldHVybiBjYXRhbG9nW2tleV07XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cblxuLyoqXG4gKiBUcmFuc2xhdGUgYSBtZXNzYWdlIGtleSwgc3Vic3RpdHV0aW5nIHBvc2l0aW9uYWwgJDEsICQyLCAuLi4gYXJndW1lbnRzLlxuICogVW5rbm93biBrZXlzIGFyZSByZXR1cm5lZCB2ZXJiYXRpbSwgbWF0Y2hpbmcganF1ZXJ5LmkxOG4ncyBiZWhhdmlvci5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHQoa2V5LCAuLi5hcmdzKSB7XG4gICAgY29uc3QgbXNnID0gbG9va3VwKGtleSk7XG4gICAgaWYgKG1zZyA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHJldHVybiBrZXk7XG4gICAgfVxuICAgIHJldHVybiBtc2cucmVwbGFjZSgvXFwkKFxcZCspL2csIChtYXRjaCwgbikgPT4ge1xuICAgICAgICBjb25zdCBhcmcgPSBhcmdzW051bWJlcihuKSAtIDFdO1xuICAgICAgICByZXR1cm4gYXJnID09PSB1bmRlZmluZWQgPyBtYXRjaCA6IFN0cmluZyhhcmcpO1xuICAgIH0pO1xufVxuXG5leHBvcnQgZGVmYXVsdCB7IGxvYWQsIHQsIHNldExvY2FsZSwgZ2V0TG9jYWxlIH07XG4iLCJpbXBvcnQgeyBsb2FkIH0gZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9yc2kxOG4uanNcIjtcblxubG9hZCh7XG4gICAgZW46IHtcbiAgICAgICAgbXNnX3BhcnNvbl9jaGVja19tZTogXCJDaGVja1wiLFxuICAgICAgICBtc2dfcGFyc29uX3Jlc2V0OiBcIlJlc2V0XCIsXG4gICAgICAgIG1zZ19wYXJzb25faGVscDogXCJIZWxwIG1lXCIsXG4gICAgICAgIG1zZ19wYXJzb25fdG9vX3Nob3J0OiBcIllvdXIgYW5zd2VyIGlzIHRvbyBzaG9ydC4gQWRkIG1vcmUgYmxvY2tzLlwiLFxuICAgICAgICBtc2dfcGFyc29uX2RyYWdfZnJvbV9oZXJlOiBcIkRyYWcgZnJvbSBoZXJlXCIsXG4gICAgICAgIG1zZ19wYXJzb25fZHJhZ190b19oZXJlOiBcIkRyb3AgYmxvY2tzIGhlcmVcIixcbiAgICAgICAgbXNnX3BhcnNvbl9lbnRlcl9hY3RpdmF0ZTogXCJFbnRlciB0byBhY3RpdmF0ZVwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX2VudHJ5X2xhYmVsOlxuICAgICAgICAgICAgXCJQYXJzb25zIHByb2JsZW0uIFByZXNzIEVudGVyIG9yIFNwYWNlIHRvIGFycmFuZ2UgYmxvY2tzLlwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX2luc3RydWN0aW9uczpcbiAgICAgICAgICAgIFwiVXNlIGFycm93IGtleXMgdG8gbmF2aWdhdGUgYmxvY2tzLCB0aGVuIEVudGVyIG9yIFNwYWNlIHRvIG1vdmUgaXQuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fa2V5Ym9hcmRfc2VsZWN0ZWQ6IFwiU2VsZWN0ZWQgJDFcIixcbiAgICAgICAgbXNnX3BhcnNvbl9pbmNvcnJlY3Q6IFwiSW5jb3JyZWN0XCIsXG4gICAgICAgIG1zZ19wYXJzb25fYmxvY2s6IFwiYmxvY2tcIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF91bnBsYWNlZF9wb3NpdGlvbjpcbiAgICAgICAgICAgIFwiSW4gdGhlIHVucGxhY2VkIGxpc3QsIHBvc2l0aW9uICQxIG9mICQyXCIsXG4gICAgICAgIG1zZ19wYXJzb25fa2V5Ym9hcmRfYW5zd2VyX3Bvc2l0aW9uOlxuICAgICAgICAgICAgXCJJbiB0aGUgYW5zd2VyIGFyZWEsIHBvc2l0aW9uICQxIG9mICQyXCIsXG4gICAgICAgIG1zZ19wYXJzb25fa2V5Ym9hcmRfdGFiX2luOiBcIiQxIHRhYiBpblwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX3RhYnNfaW46IFwiJDEgdGFicyBpblwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX29wdGlvbnM6IFwiJDEgb2YgJDIgb3B0aW9uc1wiLFxuICAgICAgICBtc2dfcGFyc29uX2NvcnJlY3RfZmlyc3RfdHJ5OlxuICAgICAgICAgICAgXCJQZXJmZWN0ISAgSXQgdG9vayB5b3Ugb25seSBvbmUgdHJ5IHRvIHNvbHZlIHRoaXMuICBHcmVhdCBqb2IhXCIsXG4gICAgICAgIG1zZ19wYXJzb25fY29ycmVjdDpcbiAgICAgICAgICAgIFwiUGVyZmVjdCEgIEl0IHRvb2sgeW91ICQxIHRyaWVzIHRvIHNvbHZlIHRoaXMuICBDbGljayBSZXNldCB0byB0cnkgdG8gc29sdmUgaXQgaW4gb25lIGF0dGVtcHQuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fY29ycmVjdF9ydW5uYWJsZTpcbiAgICAgICAgICAgIFwiQ2xpY2sgUnVuIGJlbG93IHRvIHRlc3Qgb3V0IHlvdXIgc29sdXRpb24uXCIsXG4gICAgICAgIG1zZ19wYXJzb25fd3JvbmdfaW5kZW50OlxuICAgICAgICAgICAgXCJUaGlzIGJsb2NrIGlzIG5vdCBpbmRlbnRlZCBjb3JyZWN0bHkuIEVpdGhlciBpbmRlbnQgaXQgbW9yZSBieSBkcmFnZ2luZyBpdCByaWdodCBvciByZWR1Y2UgdGhlIGluZGVudGlvbiBieSBkcmFnZ2luZyBpdCBsZWZ0LlwiLFxuICAgICAgICBtc2dfcGFyc29uX3dyb25nX2luZGVudHM6XG4gICAgICAgICAgICBcIlRoZXNlIGJsb2NrcyBhcmUgbm90IGluZGVudGVkIGNvcnJlY3RseS4gVG8gaW5kZW50IGEgYmxvY2sgbW9yZSwgZHJhZyBpdCB0byB0aGUgcmlnaHQuIFRvIHJlZHVjZSB0aGUgaW5kZW50aW9uLCBkcmFnIGl0IHRvIHRoZSBsZWZ0LlwiLFxuICAgICAgICBtc2dfcGFyc29uX3dyb25nX29yZGVyOlxuICAgICAgICAgICAgXCJIaWdobGlnaHRlZCBibG9ja3MgaW4geW91ciBhbnN3ZXIgYXJlIHdyb25nIG9yIGFyZSBpbiB0aGUgd3Jvbmcgb3JkZXIuIFRoaXMgY2FuIGJlIGZpeGVkIGJ5IG1vdmluZywgcmVtb3ZpbmcsIG9yIHJlcGxhY2luZyBoaWdobGlnaHRlZCBibG9ja3MuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fYXJyb3dfbmF2aWdhdGU6XG4gICAgICAgICAgICBcIkFycm93IGtleXMgdG8gbmF2aWdhdGUuIFNwYWNlIHRvIHNlbGVjdCAvIGRlc2VsZWN0IGJsb2NrIHRvIG1vdmUuXCIsXG4gICAgICAgIG1zZ19wYXJzb25faGVscF9pbmZvOlxuICAgICAgICAgICAgXCJDbGljayBvbiB0aGUgSGVscCBNZSBidXR0b24gaWYgeW91IHdhbnQgdG8gbWFrZSB0aGUgcHJvYmxlbSBlYXNpZXJcIixcbiAgICAgICAgbXNnX3BhcnNvbl9ub3Rfc29sdXRpb246XG4gICAgICAgICAgICBcIkRpc2FibGVkIGFuIHVubmVlZGVkIGNvZGUgYmxvY2sgKG9uZSB0aGF0IGlzIG5vdCBwYXJ0IG9mIHRoZSBzb2x1dGlvbikuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fcHJvdmlkZWRfaW5kZW50OiBcIlByb3ZpZGVkIHRoZSBpbmRlbnRhdGlvbi5cIixcbiAgICAgICAgbXNnX3BhcnNvbl9jb21iaW5lZF9ibG9ja3M6IFwiQ29tYmluZWQgdHdvIGNvZGUgYmxvY2tzIGludG8gb25lLlwiLFxuICAgICAgICBtc2dfcGFyc29uX3JlbW92ZV9pbmNvcnJlY3Q6XG4gICAgICAgICAgICBcIldpbGwgcmVtb3ZlIGFuIGluY29ycmVjdCBjb2RlIGJsb2NrIGZyb20gYW5zd2VyIGFyZWFcIixcbiAgICAgICAgbXNnX3BhcnNvbl93aWxsX2NvbWJpbmU6IFwiV2lsbCBjb21iaW5lIHR3byBibG9ja3NcIixcbiAgICAgICAgbXNnX3BhcnNvbl9hdGxlYXN0X3RocmVlX2F0dGVtcHRzOlxuICAgICAgICAgICAgXCJZb3UgbXVzdCBtYWtlIGF0IGxlYXN0IHRocmVlIGRpc3RpbmN0IGZ1bGwgYXR0ZW1wdHMgYXQgYSBzb2x1dGlvbiBiZWZvcmUgeW91IGNhbiBnZXQgaGVscFwiLFxuICAgICAgICBtc2dfcGFyc29uX3RocmVlX2Jsb2Nrc19sZWZ0OlxuICAgICAgICAgICAgXCJUaGVyZSBhcmUgb25seSAzIGNvcnJlY3QgYmxvY2tzIGxlZnQuICBZb3Ugc2hvdWxkIGJlIGFibGUgdG8gcHV0IHRoZW0gaW4gb3JkZXJcIixcbiAgICAgICAgbXNnX3BhcnNvbl93aWxsX3Byb3ZpZGVfaW5kZW50OiBcIldpbGwgcHJvdmlkZSBpbmRlbnRhdGlvblwiLFxuICAgIH0sXG59KTtcbiIsImltcG9ydCB7IGxvYWQgfSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL3JzaTE4bi5qc1wiO1xuXG5sb2FkKHtcbiAgICBcInB0LWJyXCI6IHtcbiAgICAgICAgbXNnX3BhcnNvbl9jaGVja19tZTogXCJWZXJpZmljYXJcIixcbiAgICAgICAgbXNnX3BhcnNvbl9yZXNldDogXCJSZXNldGFyXCIsXG4gICAgICAgIG1zZ19wYXJzb25faGVscDpcIkFqdWRhXCIsXG4gICAgICAgIG1zZ19wYXJzb25fdG9vX3Nob3J0OiBcIlNldSBwcm9ncmFtYSDDqSBtdWl0byBjdXJ0by4gQWRpY2lvbmUgbWFpcyBibG9jb3MuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fZHJhZ19mcm9tX2hlcmU6IFwiQXJyYXN0ZSBkYXF1aVwiLFxuICAgICAgICBtc2dfcGFyc29uX2RyYWdfdG9faGVyZTogXCJMYXJndWUgb3MgYmxvY29zIGFxdWlcIixcbiAgICAgICAgbXNnX3BhcnNvbl9lbnRlcl9hY3RpdmF0ZTogXCJQcmVzc2lvbmUgRW50ZXIgcGFyYSBhdGl2YXJcIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF9lbnRyeV9sYWJlbDpcbiAgICAgICAgICAgIFwiUHJvYmxlbWEgUGFyc29ucy4gUHJlc3Npb25lIEVudGVyIG91IEVzcGHDp28gcGFyYSBvcmdhbml6YXIgb3MgYmxvY29zLlwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX2luc3RydWN0aW9uczpcbiAgICAgICAgICAgIFwiVXNlIGFzIHRlY2xhcyBkZSBzZXRhIHBhcmEgbmF2ZWdhciBwZWxvcyBibG9jb3MgZSBwcmVzc2lvbmUgRW50ZXIgb3UgRXNwYcOnbyBwYXJhIG1vdsOqLWxvcy5cIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF9zZWxlY3RlZDogXCJTZWxlY2lvbmFkbyAkMVwiLFxuICAgICAgICBtc2dfcGFyc29uX2luY29ycmVjdDogXCJJbmNvcnJldG9cIixcbiAgICAgICAgbXNnX3BhcnNvbl9ibG9jazogXCJibG9jb1wiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX3VucGxhY2VkX3Bvc2l0aW9uOlxuICAgICAgICAgICAgXCJOYSBsaXN0YSBuw6NvIHBvc2ljaW9uYWRhLCBwb3Npw6fDo28gJDEgZGUgJDJcIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF9hbnN3ZXJfcG9zaXRpb246XG4gICAgICAgICAgICBcIk5hIMOhcmVhIGRlIHJlc3Bvc3RhLCBwb3Npw6fDo28gJDEgZGUgJDJcIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF90YWJfaW46IFwiJDEgbsOtdmVsIGRlIGluZGVudGHDp8Ojb1wiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX3RhYnNfaW46IFwiJDEgbsOtdmVpcyBkZSBpbmRlbnRhw6fDo29cIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF9vcHRpb25zOiBcIiQxIGRlICQyIG9ww6fDtWVzXCIsXG4gICAgICAgIG1zZ19wYXJzb25fY29ycmVjdF9maXJzdF90cnk6XG4gICAgICAgICAgICBcIlBlcmZlaXRvISBWb2PDqiBsZXZvdSBhcGVuYXMgdW1hIHRlbnRhdGl2YSBwYXJhIHJlc29sdmVyLiBCb20gdHJhYmFsaG8hXCIsXG4gICAgICAgIG1zZ19wYXJzb25fY29ycmVjdDpcbiAgICAgICAgICAgIFwiUGVyZmVpdG8hIFZvY8OqIGxldm91ICQxIHRlbnRhdGl2YXMgcGFyYSByZXNvbHZlci4gQ2xpcXVlIGVtIFJlc2V0YXIgcGFyYSB0ZW50YXIgcmVzb2x2ZXIgZW0gdW1hIHRlbnRhdGl2YS5cIiAsXG4gICAgICAgIG1zZ19wYXJzb25fd3JvbmdfaW5kZW50OlxuICAgICAgICAgICAgXCJFc3RlIGJsb2NvIG7Do28gZXN0w6EgaW5kZW50YWRvIGNvcnJldGFtZW50ZS4gSW5kZW50ZSBtYWlzIGFycmFzdGFuZG8tbyBwYXJhIGEgZGlyZWl0YSBvdSByZWR1emEgYSBpbmRlbnRhw6fDo28gYXJyYXN0YW5kbyBwYXJhIGEgZXNxdWVyZGEuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fd3JvbmdfaW5kZW50czpcbiAgICAgICAgICAgIFwiRXN0ZXMgYmxvY29zIG7Do28gZXN0w6NvIGluZGVudGFkb3MgY29ycmV0YW1lbnRlLiBQYXJhIGluZGVudGFyIG1haXMsIGFycmFzdGUgbyBibG9jbyBwYXJhIGEgZGlyZWl0YS4gUGFyYSByZWR1emlyIGEgaW5kZW50YcOnw6NvLCBhcnJhc3RlIHBhcmEgYSBlc3F1ZXJkYS5cIixcbiAgICAgICAgbXNnX3BhcnNvbl93cm9uZ19vcmRlcjpcbiAgICAgICAgICAgIFwiQmxvY29zIGRlc3RhY2Fkb3Mgbm8gc2V1IHByb2dyYW1hIGVzdMOjbyBlcnJhZG9zIG91IGVzdMOjbyBuYSBvcmRlbSBlcnJhZGEuIElzc28gcG9kZSBzZXIgcmVzb2x2aWRvIG1vdmVuZG8sIGV4Y2x1aW5kbyBvdSBzdWJzdGl0dWluZG8gb3MgYmxvY29zIGRlc3RhY2Fkb3MuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fYXJyb3dfbmF2aWdhdGU6XG4gICAgICAgICAgICBcIlVzZSBhcyB0ZWNsYXMgZGUgc2V0YXMgcGFyYSBuYXZlZ2FyLiBFc3Bhw6dvIHBhcmEgc2VsZWNpb25hci8gZGVzbWFyY2FyIGJsb2NvcyBwYXJhIG1vdmVyLlwiLFxuICAgICAgICBtc2dfcGFyc29uX2hlbHBfaW5mbzpcbiAgICAgICAgICAgIFwiQ2xpcXVlIG5vIGJvdMOjbyBBanVkYSBzZSB2b2PDqiBxdWlzZXIgZmFjaWxpdGFyIG8gcHJvYmxlbWFcIixcbiAgICAgICAgbXNnX3BhcnNvbl9ub3Rfc29sdXRpb246XG4gICAgICAgICAgICBcIkZvaSBkZXNhYmlsaXRhZG8gdW0gYmxvY28gZGUgY8OzZGlnbyBkZXNuZWNlc3PDoXJpbyAocXVlIG7Do28gZmF6IHBhcnRlIGRhIHNvbHXDp8OjbykuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fcHJvdmlkZWRfaW5kZW50OlwiRm9pIGZvcm5lY2lkYSBhIGluZGVudGHDp8Ojby5cIixcbiAgICAgICAgbXNnX3BhcnNvbl9jb21iaW5lZF9ibG9ja3M6XCJEb2lzIGJsb2NvcyBkZSBjw7NkaWdvcyBmb3JhbSBjb21iaW5hZG9zIGVtIHVtLlwiLFxuICAgICAgICBtc2dfcGFyc29uX3JlbW92ZV9pbmNvcnJlY3Q6XG4gICAgICAgICAgICBcIlNlcsOhIHJlbW92aWRvIHVtIGJsb2NvIGRlIGPDs2RpZ28gaW5jb3JyZXRvIGRhIMOhcmVhIGRlIHJlc3Bvc3RhXCIsXG4gICAgICAgIG1zZ19wYXJzb25fd2lsbF9jb21iaW5lOlwiU2Vyw6NvIGNvbWJpbmFkb3MgZG9pcyBibG9jb3NcIixcbiAgICAgICAgbXNnX3BhcnNvbl9hdGxlYXN0X3RocmVlX2F0dGVtcHRzOlxuICAgICAgICAgICAgXCJWb2PDqiBkZXZlIHRlbnRhciBwZWxvIG1lbm9zIHRyw6pzIHZlemVzIGFudGVzIGRlIHBlZGlyIGFqdWRhXCIsXG4gICAgICAgIG1zZ19wYXJzb25fdGhyZWVfYmxvY2tzX2xlZnQ6XG4gICAgICAgICAgICBcIlJlc3RhbSBhcGVuYXMgMyBibG9jb3MgY29ycmV0b3MuIFZvY8OqIGRldmUgY29sb2PDoS1sb3MgZW0gb3JkZW1cIixcbiAgICAgICAgbXNnX3BhcnNvbl93aWxsX3Byb3ZpZGVfaW5kZW50OiBcIlNlcsOhIGZvcm5lY2lkYSBhIGluZGVudGHDp8Ojb1wiXG4gICAgfSxcbn0pO1xuIiwiaW1wb3J0IHsgbG9hZCB9IGZyb20gXCIuLi8uLi9jb21tb24vanMvcnNpMThuLmpzXCI7XG5cbmxvYWQoe1xuICAgIFwic3ItQ3lybFwiOiB7XG4gICAgICAgIG1zZ19wYXJzb25fY2hlY2tfbWU6IFwi0J/RgNC+0LLQtdGA0LhcIixcbiAgICAgICAgbXNnX3BhcnNvbl9yZXNldDogXCLQn9C+0L3QuNGI0YLQuFwiLFxuICAgICAgICBtc2dfcGFyc29uX2hlbHA6IFwi0J/QvtC80L7Rm1wiLFxuICAgICAgICBtc2dfcGFyc29uX3Rvb19zaG9ydDogXCLQmNGB0LrQvtGA0LjRgdGC0Lgg0YHQstC1INCx0LvQvtC60L7QstC1INGDINGA0LXRiNC10ZrRg1wiLFxuICAgICAgICBtc2dfcGFyc29uX2RyYWdfZnJvbV9oZXJlOiBcItCf0YDQtdCy0YPRhtC4INC+0LTQsNCy0LTQtVwiLFxuICAgICAgICBtc2dfcGFyc29uX2RyYWdfdG9faGVyZTogXCLQn9GA0LXQstGD0YbQuCDQvtCy0LTQtVwiLFxuICAgICAgICBtc2dfcGFyc29uX2VudGVyX2FjdGl2YXRlOiBcItCf0YDQuNGC0LjRgdC90LggRW50ZXIg0LTQsCDQsNC60YLQuNCy0LjRgNCw0YhcIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF9lbnRyeV9sYWJlbDpcbiAgICAgICAgICAgIFwi0J/QsNGA0YHQvtC90L7QsiDQt9Cw0LTQsNGC0LDQui4g0J/RgNC40YLQuNGB0L3QuCBFbnRlciDQuNC70Lgg0YDQsNC30LzQsNC6INC00LAg0YDQsNGB0L/QvtGA0LXQtNC40Ygg0LHQu9C+0LrQvtCy0LUuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fa2V5Ym9hcmRfaW5zdHJ1Y3Rpb25zOlxuICAgICAgICAgICAgXCLQmtC+0YDQuNGB0YLQuCDRgdGC0YDQtdC70LjRhtC1INC30LAg0LrRgNC10YLQsNGa0LUg0L/QviDQsdC70L7QutC+0LLQuNC80LAsINCwINC30LDRgtC40LwgRW50ZXIg0LjQu9C4INGA0LDQt9C80LDQuiDQtNCwINC/0L7QvNC10YDQuNGIINCx0LvQvtC6LlwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX3NlbGVjdGVkOiBcItCY0LfQsNCx0YDQsNC9INGY0LUgJDFcIixcbiAgICAgICAgbXNnX3BhcnNvbl9pbmNvcnJlY3Q6IFwi0J3QtdGC0LDRh9C90L5cIixcbiAgICAgICAgbXNnX3BhcnNvbl9ibG9jazogXCLQsdC70L7QulwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX3VucGxhY2VkX3Bvc2l0aW9uOlxuICAgICAgICAgICAgXCLQndCwINC70LjRgdGC0Lgg0L3QtdC/0L7RgdGC0LDQstGZ0LXQvdC40YUsINC/0L7Qt9C40YbQuNGY0LAgJDEg0L7QtCAkMlwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX2Fuc3dlcl9wb3NpdGlvbjpcbiAgICAgICAgICAgIFwi0KMg0L7QsdC70LDRgdGC0Lgg0L7QtNCz0L7QstC+0YDQsCwg0L/QvtC30LjRhtC40ZjQsCAkMSDQvtC0ICQyXCIsXG4gICAgICAgIG1zZ19wYXJzb25fa2V5Ym9hcmRfdGFiX2luOiBcIiQxINC90LjQstC+INGD0LLQu9Cw0YfQtdGa0LBcIixcbiAgICAgICAgbXNnX3BhcnNvbl9rZXlib2FyZF90YWJzX2luOiBcIiQxINC90LjQstC+0LAg0YPQstC70LDRh9C10ZrQsFwiLFxuICAgICAgICBtc2dfcGFyc29uX2tleWJvYXJkX29wdGlvbnM6IFwiJDEg0L7QtCAkMiDQvtC/0YbQuNGY0LVcIixcbiAgICAgICAgbXNnX3BhcnNvbl9jb3JyZWN0X2ZpcnN0X3RyeTogXCLQntC00LvQuNGH0L3QviEg0KPRgdC/0LXQviDRgdC4INC40Lcg0L/RgNCy0L7QsyDQv9C+0LrRg9GI0LDRmNCwIVwiLFxuICAgICAgICBtc2dfcGFyc29uX2NvcnJlY3Q6XG4gICAgICAgICAgICBcItCe0LTQu9C40YfQvdC+ISDQoNC10YjQuNC+INGB0Lgg0YMg0YHQsNC80L4gJDEg0L/QvtC60YPRiNCw0ZjQsC4g0J7QtNCw0LHQtdGA0Lgg0J/QvtC90LjRiNGC0Lgg0LDQutC+INC20LXQu9C40Ygg0LTQsCDRgNC10YjQuNGIINC40Lcg0L/RgNCy0L7QsyDQv9C+0LrRg9GI0LDRmNCwLlwiLFxuICAgICAgICBtc2dfcGFyc29uX3dyb25nX2luZGVudDpcbiAgICAgICAgICAgIFwi0J7QstCw0Zgg0LHQu9C+0Log0L3QuNGY0LUg0YLQsNGH0L3QviDRg9Cy0YPRh9C10L0uINCf0YDQtdCy0YPRhtC4INCz0LAg0LvQtdCy0L4g0LjQu9C4INC00LXRgdC90L4g0LTQsCDQv9GA0L7QvdCw0ZLQtdGIINC/0YDQsNCy0Lgg0L3QuNCy0L4uXCIsXG4gICAgICAgIG1zZ19wYXJzb25fd3JvbmdfaW5kZW50czpcbiAgICAgICAgICAgIFwi0J7QstC4INCx0LvQvtC60LLQuCDQvdC40YHRgyDRgtCw0YfQvdC+INGD0LLRg9GH0LXQvdC4LiDQn9GA0LXQstGD0YbQuCDQuNGFINC70LXQstC+INC40LvQuCDQtNC10YHQvdC+INC00LAg0LjQvCDQv9GA0L7QvdCw0ZLQtdGIINC/0YDQsNCy0Lgg0L3QuNCy0L4uXCIsXG4gICAgICAgIG1zZ19wYXJzb25fd3Jvbmdfb3JkZXI6XG4gICAgICAgICAgICBcItCe0LfQvdCw0YfQtdC90Lgg0LHQu9C+0LrQvtCy0Lgg0YMg0YLQstC+0Lwg0L/RgNC+0LPRgNCw0LzRgyDRgdGDINC90LXRgtCw0YfQvdC4INC40LvQuCDRgyDQv9C+0LPRgNC10YjQvdC+0Lwg0YDQtdC00L7RgdC70LXQtNGDLiDQn9GA0L7QvNC10L3QuCDRgNC10LTQvtGB0LvQtdC0INC40LvQuCDQuNC30LHQsNGG0Lgg0LHQu9C+0Log0LjQtyDRgNC10YjQtdGa0LAuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fYXJyb3dfbmF2aWdhdGU6XG4gICAgICAgICAgICBcItCa0L7RgNC40YHRgtC4INGB0YLRgNC10LvQuNGG0LUg0LfQsCDQutGA0LXRgtGa0LUg0LAg0KHQv9C10ZjRgSDQtNCwINC+0LfQvdCw0YfQuNC40Ygg0LHQu9C+0Log0LrQvtGY0Lgg0L/QvtC80LXRgNCw0YguXCIsXG4gICAgICAgIG1zZ19wYXJzb25faGVscF9pbmZvOiBcItCe0LTQsNCx0LXRgNC4INCf0L7QvNC+0Zsg0LDQutC+INC20LXQu9C40Ygg0LTQsCDQvtC70LDQutGI0LDRiCDQt9Cw0LTQsNGC0LDQulwiLFxuICAgICAgICBtc2dfcGFyc29uX25vdF9zb2x1dGlvbjogXCLQntC00YHRgtGA0LDQvdC40LvQuCDRgdC80L4g0LHQu9C+0Log0LrQvtGY0Lgg0L3QuNGY0LUg0LTQtdC+INGA0LXRiNC10ZrQsC5cIixcbiAgICAgICAgbXNnX3BhcnNvbl9wcm92aWRlZF9pbmRlbnQ6IFwi0KPQstGD0LrQu9C4INGB0LzQviDQsdC70L7Qui5cIixcbiAgICAgICAgbXNnX3BhcnNvbl9jb21iaW5lZF9ibG9ja3M6IFwi0KHQv9C+0ZjQuNC70Lgg0YHQvNC+INC00LLQsCDQsdC70L7QutCwLlwiLFxuICAgICAgICBtc2dfcGFyc29uX3JlbW92ZV9pbmNvcnJlY3Q6IFwi0KPQutC70L7QvdC40ZvQtdC80L4g0L3QtdGC0LDRh9C90LUg0LHQu9C+0LrQvtCy0LUg0LjQtyDQvtC00LPQvtCy0L7RgNCwLlwiLFxuICAgICAgICBtc2dfcGFyc29uX3dpbGxfY29tYmluZTogXCLQodC/0L7RmNC40ZvQtdC80L4g0LTQstCwINCx0LvQvtC60LAuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fYXRsZWFzdF90aHJlZV9hdHRlbXB0czpcbiAgICAgICAgICAgIFwi0JzQvtGA0LDRiCDQv9GA0L7QsdCw0YLQuCDQsdCw0YAgMyDQvNC+0LPRg9Gb0LAg0YDQtdGI0LXRmtCwINC/0YDQtSDQvdC10LPQviDRiNGC0L4g0L/QvtCz0LvQtdC00LDRiCDQv9C+0LzQvtGbLlwiLFxuICAgICAgICBtc2dfcGFyc29uX3RocmVlX2Jsb2Nrc19sZWZ0OlxuICAgICAgICAgICAgXCLQntGB0YLQsNC70L4g0ZjQtSDRmNC+0YggMyDRgtCw0YfQvdCwINCx0LvQvtC60LAuICDQn9GA0L7QvdCw0ZLQuCDQuNC8INGA0LXQtNC+0YHQu9C10LQuXCIsXG4gICAgICAgIG1zZ19wYXJzb25fd2lsbF9wcm92aWRlX2luZGVudDogXCLQo9Cy0YPRm9C40ZvQtdC80L4g0LHQu9C+0LouXCIsXG4gICAgfSxcbn0pO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9