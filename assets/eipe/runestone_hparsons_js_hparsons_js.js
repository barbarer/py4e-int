(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_hparsons_js_hparsons_js"],{

/***/ 2094
/*!***********************************************!*\
  !*** ./runestone/hparsons/css/hljs-xcode.css ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 10245
/*!*********************************************!*\
  !*** ./runestone/hparsons/css/hparsons.css ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 84314
/*!*************************************************************!*\
  !*** ./runestone/hparsons/js/micro-parsons/style/style.css ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 75410
/*!**************************************************************!*\
  !*** ./runestone/hparsons/js/micro-parsons/LoggingEvents.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MicroParsonsEvent: () => (/* binding */ MicroParsonsEvent)
/* harmony export */ });
// This file contains the event definition for micro Parsons problems.
var MicroParsonsEvent;
(function (MicroParsonsEvent) {
    let InputAction;
    (function (InputAction) {
        InputAction["ADD"] = "add";
        InputAction["MOVE"] = "move";
        InputAction["REMOVE"] = "remove";
    })(InputAction = MicroParsonsEvent.InputAction || (MicroParsonsEvent.InputAction = {}));
})(MicroParsonsEvent || (MicroParsonsEvent = {}));


/***/ },

/***/ 39258
/*!*************************************************************!*\
  !*** ./runestone/hparsons/js/micro-parsons/ParsonsInput.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ParsonsInput: () => (/* binding */ ParsonsInput)
/* harmony export */ });
/* harmony import */ var sortablejs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! sortablejs */ 10246);
/* harmony import */ var _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./LoggingEvents */ 75410);
/* harmony import */ var highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! highlight.js/lib/core */ 50011);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../common/js/rsi18n.js */ 54250);
/* harmony import */ var _common_js_mathjax_a11y_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../common/js/mathjax-a11y.js */ 47937);





class ParsonsInput {
    constructor(parentElement, reusable, randomize) {
        this.getText = (addSpace) => {
            let ret = "";
            if (this._dropArea.hasChildNodes()) {
                let el = this._dropArea.firstChild;
                ret += this._getTextFromBlock(el);
                while (el.nextSibling) {
                    el = el.nextSibling;
                    ret += addSpace ? " " : "";
                    ret += this._getTextFromBlock(el);
                }
                return ret;
            }
            else {
                return ret;
            }
        };
        this.getBlockIndices = () => {
            const blocks = this._dropArea.querySelectorAll(".parsons-block");
            return Array.from(blocks).map((block) => parseInt(block.dataset.index || "-1"));
        };
        // getting the code from one block, and ignore tooltip text
        this._getTextFromBlock = (block) => {
            var _a;
            if (this.parentElement.language == "raw") {
                return block.innerHTML;
            }
            if (!block.lastChild || block.lastChild.nodeType != Node.ELEMENT_NODE) {
                return block.textContent || "";
            }
            const tooltipLength = block.lastChild.classList.contains("parsons-tooltip")
                ? ((_a = block.lastChild.textContent) === null || _a === void 0 ? void 0 : _a.length) || 0
                : 0;
            if (tooltipLength > 0) {
                return (block.textContent || "").slice(0, -tooltipLength);
            }
            return block.textContent || "";
        };
        this._getAccessibleBlockText = (block) => {
            const accessibleBlock = block.cloneNode(true);
            accessibleBlock
                .querySelectorAll(".parsons-tooltip")
                .forEach((tooltip) => tooltip.remove());
            return (0,_common_js_mathjax_a11y_js__WEBPACK_IMPORTED_MODULE_4__.getAccessibleElementText)(accessibleBlock);
        };
        this.setSourceBlocks = (data, tooltips) => {
            this.blockOrder = [];
            for (let i = 0; i < data.length; ++i) {
                this.blockOrder.push(i);
            }
            // shuffle source blocks if randomize
            if (this.randomize) {
                let originalOrder = JSON.stringify(this.blockOrder);
                this.shuffleArray(this.blockOrder);
                while (JSON.stringify(this.blockOrder) == originalOrder) {
                    this.shuffleArray(this.blockOrder);
                }
            }
            this.storedSourceBlocks = data;
            this.storedSourceBlockExplanations = tooltips;
            this._resetInput();
        };
        // TODO: not efficient enough. should not need to create new elements; simply sorting them should be good.
        this._resetInput = () => {
            // clearing previous blocks
            while (this._dragArea.firstChild) {
                this._dragArea.removeChild(this._dragArea.firstChild);
            }
            while (this._dropArea.firstChild) {
                this._dropArea.removeChild(this._dropArea.firstChild);
            }
            // add new blocks
            for (let i = 0; i < this.blockOrder.length; ++i) {
                const newBlock = document.createElement("div");
                newBlock.dataset.index = this.blockOrder[i].toString();
                this._dragArea.appendChild(newBlock);
                if (this.storedSourceBlocks[this.blockOrder[i]] === " ") {
                    newBlock.innerHTML = "&nbsp;";
                }
                else {
                    if (this.parentElement.hljsLanguage) {
                        newBlock.innerHTML = highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].highlight(this.storedSourceBlocks[this.blockOrder[i]], { language: this.parentElement.hljsLanguage, ignoreIllegals: true }).value;
                    }
                    else if (this.parentElement.language == "raw") {
                        newBlock.innerHTML = this.storedSourceBlocks[this.blockOrder[i]];
                    }
                    else {
                        newBlock.innerText = this.storedSourceBlocks[this.blockOrder[i]];
                    }
                }
                newBlock.style.display = "inline-block";
                newBlock.classList.add("parsons-block");
                newBlock.onclick = (ev) => {
                    this._onBlockClicked(newBlock, ev);
                };
                // creating tooltip
                if (this.storedSourceBlockExplanations &&
                    this.storedSourceBlockExplanations[this.blockOrder[i]]) {
                    const tooltip = document.createElement("div");
                    tooltip.innerText =
                        this.storedSourceBlockExplanations[this.blockOrder[i]];
                    tooltip.classList.add("parsons-tooltip");
                    newBlock.appendChild(tooltip);
                }
            }
            this._updateBlockAria();
        };
        this._onBlockClicked = (block, ev) => {
            const blockText = this._getTextFromBlock(block).trim();
            let focusedBlock = block;
            if (block.parentElement == this._dragArea) {
                let endPosition;
                if (this.reusable) {
                    const blockCopy = block.cloneNode(true);
                    blockCopy.onclick = (ev) => this._onBlockClicked(blockCopy, ev);
                    this._dropArea.appendChild(blockCopy);
                    endPosition = this._getBlockPosition(blockCopy);
                    focusedBlock = blockCopy;
                }
                else {
                    this._dropArea.appendChild(block);
                    endPosition = this._getBlockPosition(block);
                }
                const inputEvent = {
                    type: "input",
                    action: _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.ADD,
                    position: [-1, endPosition],
                    answer: this._getTextArray(),
                };
                if (ev.isTrusted) {
                    // if false: could be triggered by restoreAnswer.
                    this.parentElement.logEvent(inputEvent);
                }
                this._updateBlockAria();
                this._refocusMovedBlock(focusedBlock);
                this._announce((0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_block_moved_to_answer", blockText));
            }
            else {
                const startPosition = this._getBlockPosition(block);
                if (this.reusable) {
                    this._dropArea.removeChild(block);
                }
                else {
                    this._dragArea.appendChild(block);
                }
                if (this.reusable) {
                    focusedBlock = this._allBlocks().find((sourceBlock) => sourceBlock.dataset.index === block.dataset.index);
                }
                const inputEvent = {
                    type: "input",
                    action: _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.REMOVE,
                    position: [startPosition, -1],
                    answer: this._getTextArray(),
                };
                this.parentElement.logEvent(inputEvent);
                this._updateBlockAria();
                this._refocusMovedBlock(focusedBlock);
                this._announce((0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_block_moved_to_available", blockText));
            }
        };
        this._initSortable = () => {
            if (this.reusable) {
                this._dragSortable = new sortablejs__WEBPACK_IMPORTED_MODULE_0__["default"](this._dragArea, {
                    group: {
                        name: "shared",
                        pull: "clone",
                        put: false,
                    },
                    sort: false,
                    direction: "horizontal",
                    animation: 150,
                    draggable: ".parsons-block",
                    onClone: (event) => {
                        const newBlock = event.clone;
                        newBlock.onclick = (ev) => this._onBlockClicked(newBlock, ev);
                    },
                });
                this._dropSortable = new sortablejs__WEBPACK_IMPORTED_MODULE_0__["default"](this._dropArea, {
                    group: "shared",
                    direction: "horizontal",
                    animation: 150,
                    draggable: ".parsons-block",
                    onAdd: (event) => {
                        const inputEvent = {
                            type: "input",
                            action: _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.ADD,
                            position: [-1, this._getBlockPosition(event.item)],
                            answer: this._getTextArray(),
                        };
                        this.parentElement.logEvent(inputEvent);
                        this._updateBlockAria();
                    },
                    onStart: (event) => {
                        this._prevPosition = this._getBlockPosition(event.item);
                    },
                    onEnd: (event) => {
                        let endposition;
                        let action = _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.MOVE;
                        const upperbound = this._dropArea.getBoundingClientRect().top;
                        const lowerbound = this._dropArea.getBoundingClientRect().bottom;
                        if (event.originalEvent.clientY > lowerbound ||
                            event.originalEvent.clientY < upperbound) {
                            const item = event.item;
                            if (item.parentNode) {
                                item.parentNode.removeChild(item);
                            }
                            endposition = -1;
                            action = _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.REMOVE;
                        }
                        else {
                            endposition = this._getBlockPosition(event.item);
                        }
                        const inputEvent = {
                            type: "input",
                            action: action,
                            position: [this._prevPosition, endposition],
                            answer: this._getTextArray(),
                        };
                        this.parentElement.logEvent(inputEvent);
                        this._updateBlockAria();
                    },
                });
            }
            else {
                this._dragSortable = new sortablejs__WEBPACK_IMPORTED_MODULE_0__["default"](this._dragArea, {
                    group: {
                        name: "shared",
                        // pull: 'clone',
                        // put: false
                    },
                    // sort: false,
                    direction: "horizontal",
                    animation: 150,
                    draggable: ".parsons-block",
                });
                this._dropSortable = new sortablejs__WEBPACK_IMPORTED_MODULE_0__["default"](this._dropArea, {
                    group: "shared",
                    direction: "horizontal",
                    animation: 150,
                    draggable: ".parsons-block",
                    onAdd: (event) => {
                        const inputEvent = {
                            type: "input",
                            action: _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.ADD,
                            position: [-1, this._getBlockPosition(event.item)],
                            answer: this._getTextArray(),
                        };
                        this.parentElement.logEvent(inputEvent);
                        this._updateBlockAria();
                    },
                    onStart: (event) => {
                        this._prevPosition = this._getBlockPosition(event.item);
                    },
                    onEnd: (event) => {
                        let endposition = this._getBlockPosition(event.item);
                        const action = endposition == -1
                            ? _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.REMOVE
                            : _LoggingEvents__WEBPACK_IMPORTED_MODULE_1__.MicroParsonsEvent.InputAction.MOVE;
                        const inputEvent = {
                            type: "input",
                            action: action,
                            position: [this._prevPosition, endposition],
                            answer: this._getTextArray(),
                        };
                        this.parentElement.logEvent(inputEvent);
                        this._updateBlockAria();
                    },
                });
            }
        };
        this.updateTestStatus = (result) => {
            if (this._dropArea.classList.contains(result)) {
                return;
            }
            if (this._dropArea.classList.contains("Pass")) {
                this._dropArea.classList.remove("Pass");
            }
            else if (this._dropArea.classList.contains("Fail")) {
                this._dropArea.classList.remove("Fail");
            }
            else if (this._dropArea.classList.contains("Error")) {
                this._dropArea.classList.remove("Error");
            }
            this._dropArea.classList.add(result);
        };
        // -----------------------------------------------------------------------
        // Accessibility helpers
        // -----------------------------------------------------------------------
        /** Sync block semantics while the combined keyboard surface owns focus. */
        this._updateBlockAria = () => {
            if (this._activeBlock && !this.el.contains(this._activeBlock)) {
                this._activeBlock = null;
            }
            const seenIds = new Set();
            const applyToArea = (area, areaName) => {
                const blocks = Array.from(area.querySelectorAll(".parsons-block"));
                blocks.forEach((block, i) => {
                    if (!block.id || seenIds.has(block.id)) {
                        this._nextBlockId += 1;
                        block.id = `${this.el.id}-block-${this._nextBlockId}`;
                    }
                    seenIds.add(block.id);
                    block.setAttribute("role", "option");
                    block.setAttribute("aria-label", `${this._getAccessibleBlockText(block)}, ${areaName}, item ${i + 1} of ${blocks.length}${block.classList.contains("incorrectPosition") ? ", incorrect" : ""}`);
                    block.setAttribute("aria-selected", String(block === this._activeBlock));
                    block.setAttribute("tabindex", "-1");
                });
            };
            applyToArea(this._dragArea, "available blocks");
            applyToArea(this._dropArea, "answer area");
        };
        this._allBlocks = () => [
            ...this._dragArea.querySelectorAll(".parsons-block"),
            ...this._dropArea.querySelectorAll(".parsons-block"),
        ];
        this.refreshBlockAria = () => {
            this._updateBlockAria();
        };
        this._getKeyboardBlockLocation = (block) => {
            const area = block.parentElement === this._dragArea
                ? this._dragArea
                : this._dropArea;
            const blocks = Array.from(area.querySelectorAll(".parsons-block"));
            const position = blocks.indexOf(block) + 1;
            return area === this._dragArea
                ? (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_keyboard_unplaced_position", position, blocks.length)
                : (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_keyboard_answer_position", position, blocks.length);
        };
        this._enterKeyboardNavigationMode = (block, includeInstructions = false) => {
            const label = [
                (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_keyboard_selected", this._getAccessibleBlockText(block)),
            ];
            if (block.classList.contains("incorrectPosition")) {
                label.push((0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_incorrect"));
            }
            label.push(this._getKeyboardBlockLocation(block));
            this._keyboardApplication.setAttribute("aria-label", includeInstructions
                ? `${(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_keyboard_instructions")} ${label.join(". ")}`
                : label.join(". "));
            this._keyboardApplication.focus();
        };
        this._setActiveBlock = (block, includeInstructions = false) => {
            this._activeBlock = block;
            this._updateBlockAria();
            if (this._keyboardInputActive) {
                this._enterKeyboardNavigationMode(block, includeInstructions);
            }
        };
        /** Restore the keyboard surface after a pointer click moves a block. */
        this._refocusMovedBlock = (block) => {
            if (!this._keyboardInputActive)
                return;
            this._setActiveBlock(block);
        };
        this._enterKeyboardMovement = () => {
            const blocks = this._allBlocks();
            if (blocks.length === 0)
                return;
            this._keyboardInputActive = true;
            this._hideKeyboardEntryHint();
            this._keyboardInstructions.textContent =
                (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_keyboard_instructions");
            this._setActiveBlock(blocks[0], true);
            this._announce((0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_moving", this._getAccessibleBlockText(blocks[0])));
        };
        this._exitKeyboardMovement = (returnFocusToEntry = false) => {
            this._keyboardInputActive = false;
            this._activeBlock = null;
            this._keyboardApplication.removeAttribute("aria-label");
            this.el.setAttribute("aria-label", (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_keyboard_entry_label"));
            this._keyboardInstructions.textContent =
                (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_keyboard_idle_instructions");
            this._updateBlockAria();
            this._announce((0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_keyboard_finished"));
            if (returnFocusToEntry) {
                this.el.focus();
            }
        };
        this._moveActiveBlock = (ev) => {
            const block = this._activeBlock;
            if (!block)
                return;
            const wasInDragArea = block.parentElement === this._dragArea;
            this._onBlockClicked(block, ev);
            const movedBlock = wasInDragArea && this.reusable
                ? this._dropArea.lastElementChild
                : block;
            this._setActiveBlock(movedBlock);
        };
        /** Announce a message to screen readers via the live region. */
        this._announce = (message) => {
            // Clear first so repeated identical messages still trigger re-announcement
            this._liveRegion.textContent = "";
            setTimeout(() => {
                this._liveRegion.textContent = message;
            }, 10);
        };
        /** Use one Tab stop for both block areas and scope arrows to movement mode. */
        this._setupKeyboardNav = () => {
            this.el.addEventListener("focus", () => {
                if (!this._keyboardInputActive &&
                    this.el.matches(":focus-visible")) {
                    this._showKeyboardEntryHint();
                }
            });
            this.el.addEventListener("blur", (ev) => {
                if (this._keyboardInputActive &&
                    ev.relatedTarget !== this._keyboardApplication) {
                    this._exitKeyboardMovement();
                }
                else if (!this._keyboardInputActive) {
                    this._hideKeyboardEntryHint();
                }
            });
            this.el.addEventListener("click", (ev) => {
                if (ev.target === this.el &&
                    !this._keyboardInputActive) {
                    this._enterKeyboardMovement();
                }
            });
            this.el.addEventListener("keydown", (ev) => {
                if (!this._keyboardInputActive) {
                    if (ev.target !== this.el)
                        return;
                    if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        this._enterKeyboardMovement();
                    }
                    return;
                }
                if (!this.el.contains(ev.target))
                    return;
                if (ev.key === "Escape") {
                    ev.preventDefault();
                    this._exitKeyboardMovement(true);
                    return;
                }
                if (ev.key === "Tab") {
                    this._exitKeyboardMovement();
                    return;
                }
                const activeBlock = this._activeBlock;
                if (!activeBlock) {
                    const blocks = this._allBlocks();
                    if (blocks.length === 0) {
                        this._exitKeyboardMovement();
                        return;
                    }
                    this._setActiveBlock(blocks[0]);
                    return;
                }
                const currentArea = activeBlock.parentElement === this._dragArea
                    ? this._dragArea
                    : this._dropArea;
                const otherArea = currentArea === this._dragArea ? this._dropArea : this._dragArea;
                const currentBlocks = Array.from(currentArea.querySelectorAll(".parsons-block"));
                const index = currentBlocks.indexOf(activeBlock);
                if (ev.key === "ArrowRight") {
                    ev.preventDefault();
                    if (index < currentBlocks.length - 1)
                        this._setActiveBlock(currentBlocks[index + 1]);
                }
                else if (ev.key === "ArrowLeft") {
                    ev.preventDefault();
                    if (index > 0)
                        this._setActiveBlock(currentBlocks[index - 1]);
                }
                else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") {
                    ev.preventDefault();
                    const otherBlocks = Array.from(otherArea.querySelectorAll(".parsons-block"));
                    if (otherBlocks.length > 0) {
                        this._setActiveBlock(otherBlocks[Math.min(index, otherBlocks.length - 1)]);
                    }
                }
                else if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    this._moveActiveBlock(ev);
                }
            });
        };
        this._showKeyboardEntryHint = () => {
            this._keyboardEntryHint.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_enter_activate");
            this._keyboardEntryHint.style.display = "";
            this._keyboardEntryHint.classList.remove("parsons-entry-hint");
            void this._keyboardEntryHint.offsetWidth;
            this._keyboardEntryHint.classList.add("parsons-entry-hint");
        };
        this._hideKeyboardEntryHint = () => {
            this._keyboardEntryHint.style.display = "none";
            this._keyboardEntryHint.classList.remove("parsons-entry-hint");
        };
        this._getBlockPosition = (block) => {
            let position = -1;
            const parent = this._dropArea;
            if (parent) {
                for (position = 0; position < parent.childNodes.length; ++position) {
                    if (parent.childNodes[position] === block) {
                        break;
                    }
                }
            }
            return position;
        };
        this._getTextArray = () => {
            let answer = [];
            if (this._dropArea.hasChildNodes()) {
                let el = this._dropArea.firstChild;
                answer.push(this._getTextFromBlock(el));
                while (el.nextSibling) {
                    el = el.nextSibling;
                    answer.push(this._getTextFromBlock(el));
                }
            }
            return answer;
        };
        this.removeFormat = () => {
            if (this._dropArea.hasChildNodes()) {
                let el = this._dropArea.firstChild;
                el.style.removeProperty("background-color");
                while (el.nextSibling) {
                    el = el.nextSibling;
                    el.style.removeProperty("background-color");
                }
            }
        };
        this.resetInput = () => {
            if (this.reusable) {
                while (this._dropArea.firstChild) {
                    this._dropArea.removeChild(this._dropArea.firstChild);
                }
                this._updateBlockAria();
            }
            else {
                this._resetInput(); // _resetInput already calls _updateBlockAria
            }
        };
        this.el = document.createElement("div");
        this.el.classList.add("hparsons-input");
        this.parentElement = parentElement;
        this.el.id =
            "hparsonstool-" + this.parentElement.toolNumber + "-parsons-input";
        this._keyboardEntryHint = document.createElement("div");
        this._keyboardEntryHint.setAttribute("role", "tooltip");
        this._keyboardEntryHint.classList.add("hparsons-tip");
        this._keyboardEntryHint.style.display = "none";
        this.el.appendChild(this._keyboardEntryHint);
        const dragTip = document.createElement("div");
        dragTip.innerText = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_drag_blocks_code");
        dragTip.classList.add("hparsons-drag-tip");
        dragTip.classList.add("hparsons-tip");
        this.el.append(dragTip);
        this._dragArea = document.createElement("div");
        this.el.appendChild(this._dragArea);
        this._dragArea.classList.add("drag-area");
        this._dragArea.setAttribute("role", "listbox");
        this._dragArea.setAttribute("aria-label", (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_available_blocks"));
        const dropTip = document.createElement("div");
        dropTip.innerText = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_drop_blocks_code");
        dropTip.classList.add("hparsons-drop-tip");
        dropTip.classList.add("hparsons-tip");
        this.el.append(dropTip);
        this._dropArea = document.createElement("div");
        this.el.appendChild(this._dropArea);
        this._dropArea.classList.add("drop-area");
        this._dropArea.setAttribute("role", "listbox");
        this._dropArea.setAttribute("aria-label", (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_answer_area"));
        this._prevPosition = -1;
        // Visually-hidden live region for screen-reader announcements
        this._liveRegion = document.createElement("div");
        this._liveRegion.setAttribute("aria-live", "polite");
        this._liveRegion.setAttribute("aria-atomic", "true");
        this._liveRegion.classList.add("visuallyhidden");
        this.el.appendChild(this._liveRegion);
        this._activeBlock = null;
        this._keyboardInputActive = false;
        this._nextBlockId = 0;
        this._keyboardInstructions = document.createElement("span");
        this._keyboardInstructions.id = `${this.el.id}-keyboard-instructions`;
        this._keyboardInstructions.classList.add("visuallyhidden");
        this._keyboardInstructions.textContent =
            (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_hparsons_keyboard_idle_instructions");
        this.el.appendChild(this._keyboardInstructions);
        this._keyboardApplication = document.createElement("div");
        this._keyboardApplication.classList.add("hparsons-keyboard-application");
        this._keyboardApplication.setAttribute("role", "application");
        this._keyboardApplication.tabIndex = -1;
        this._keyboardApplication.addEventListener("blur", () => {
            if (this._keyboardInputActive) {
                this._exitKeyboardMovement();
            }
        });
        this.el.appendChild(this._keyboardApplication);
        this.el.tabIndex = 0;
        this.el.setAttribute("role", "button");
        this.el.setAttribute("aria-label", (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_3__.t)("msg_parson_keyboard_entry_label"));
        this.el.setAttribute("aria-describedby", this._keyboardInstructions.id);
        this.storedSourceBlocks = [];
        this.blockOrder = [];
        this.storedSourceBlockExplanations = null;
        this.reusable = reusable;
        this.randomize = randomize;
        this._dragSortable = null;
        this._dropSortable = null;
        this._initSortable();
        this._setupKeyboardNav();
        this.initialized = false;
    }
    // Durstenfeld shuffle
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            let temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
    }
    restoreAnswer(answer) {
        this.resetInput();
        const space = /^\s+$/;
        for (let i = 0; i < answer.length; ++i) {
            let isAnswerSpace = space.test(answer[i]);
            if (this._dragArea.hasChildNodes()) {
                let el = this._dragArea.firstChild;
                while (el) {
                    if (isAnswerSpace) {
                        // current answer block is a list of space
                        if (space.test(this._getTextFromBlock(el)) &&
                            answer[i].length == this._getTextFromBlock(el).length) {
                            el.click();
                            break;
                        }
                    }
                    else if (this._getTextFromBlock(el) == answer[i]) {
                        // found the block
                        el.click();
                        break;
                    }
                    el = el.nextSibling;
                }
            }
        }
        const restoreEvent = {
            type: "restore",
            answer: answer,
        };
        this.parentElement.logEvent(restoreEvent);
    }
    restoreAnswerByIndices(indices) {
        this.resetInput();
        for (let i = 0; i < indices.length; ++i) {
            const target = String(indices[i]);
            if (this._dragArea.hasChildNodes()) {
                let el = this._dragArea.firstChild;
                while (el) {
                    if (el.dataset.index === target) {
                        el.click(); // preserve reusable/nonreusable behavior
                        break;
                    }
                    el = el.nextSibling;
                }
            }
        }
        // Keep logging type-compatible without touching LoggingEvents in this PR:
        const restoreEvent = {
            type: "restore",
            // store as strings to satisfy Array<string> type
            answer: indices.map(String),
        };
        this.parentElement.logEvent(restoreEvent);
    }
}


/***/ },

/***/ 25833
/*!**************************************************************!*\
  !*** ./runestone/hparsons/js/micro-parsons/micro-parsons.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitMicroParsons: () => (/* binding */ InitMicroParsons),
/* harmony export */   MicroParsonsElement: () => (/* binding */ MicroParsonsElement)
/* harmony export */ });
/* harmony import */ var _ParsonsInput__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ParsonsInput */ 39258);
/* harmony import */ var _style_style_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style/style.css */ 84314);
/* harmony import */ var highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! highlight.js/lib/core */ 50011);
/* harmony import */ var highlight_js_lib_languages_javascript__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! highlight.js/lib/languages/javascript */ 15603);
/* harmony import */ var highlight_js_lib_languages_python__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! highlight.js/lib/languages/python */ 85262);
/* harmony import */ var highlight_js_lib_languages_java__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! highlight.js/lib/languages/java */ 83736);
/* harmony import */ var highlight_js_lib_languages_sql__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! highlight.js/lib/languages/sql */ 57470);
/* harmony import */ var highlight_js_lib_languages_xml__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! highlight.js/lib/languages/xml */ 69359);








highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].registerLanguage("javascript", highlight_js_lib_languages_javascript__WEBPACK_IMPORTED_MODULE_3__["default"]);
highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].registerLanguage("sql", highlight_js_lib_languages_sql__WEBPACK_IMPORTED_MODULE_6__["default"]);
highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].registerLanguage("java", highlight_js_lib_languages_java__WEBPACK_IMPORTED_MODULE_5__["default"]);
highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].registerLanguage("xml", highlight_js_lib_languages_xml__WEBPACK_IMPORTED_MODULE_7__["default"]);
highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].registerLanguage("python", highlight_js_lib_languages_python__WEBPACK_IMPORTED_MODULE_4__["default"]);
class MicroParsonsElement extends HTMLElement {
    constructor() {
        super();
        this.logEvent = (eventContent) => {
            const ev = new CustomEvent("micro-parsons", {
                bubbles: true,
                detail: Object.assign({}, eventContent),
            });
            this.dispatchEvent(ev);
        };
        MicroParsonsElement.toolCount += 1;
        this.toolNumber = MicroParsonsElement.toolCount;
        this.root = this;
        const reusable = this.getAttribute("reuse") ? true : false;
        const randomize = this.getAttribute("randomize") ? true : false;
        this.hparsonsInput = new _ParsonsInput__WEBPACK_IMPORTED_MODULE_0__.ParsonsInput(this, reusable, randomize);
        // a div wrapping the input and the test case status
        // init regex input based on the input type
        this._parsonsData = new Array();
        this.parsonsExplanation = null;
        this.inputType = "parsons";
        // support all languages specified here, or "raw" for raw html.
        // for other languages or none, render text as-is.
        this.language = this.getAttribute("language") || "none";
        let languageMap = new Map(Object.entries({
            html: "xml",
            python: "python",
            javascript: "javascript",
            java: "java",
            sql: "sql",
        }));
        this.hljsLanguage = languageMap.get(this.language);
        this.initInput();
        this.temporaryInputEvent = null;
        this.codeBefore = null;
        this.codeAfter = null;
    }
    set parsonsData(data) {
        this._parsonsData = data;
        if (this.inputType == "parsons") {
            this.hparsonsInput.setSourceBlocks(data, this.parsonsExplanation);
        }
    }
    get parsonsData() {
        return this._parsonsData;
    }
    initInput() {
        // the only mode supporting is parsons right now; removed the text entry mode
        this.inputType = "parsons";
        this._parsonsData = new Array();
        this.parsonsExplanation = null;
        const reusable = this.getAttribute("reuse") != null ? true : false;
        const randomize = this.getAttribute("randomize") != null ? true : false;
        this.hparsonsInput = new _ParsonsInput__WEBPACK_IMPORTED_MODULE_0__.ParsonsInput(this, reusable, randomize);
        this.root.appendChild(this.hparsonsInput.el);
    }
    resetInput() {
        this.hparsonsInput.resetInput();
        const resetEvent = {
            type: "reset",
        };
        this.logEvent(resetEvent);
    }
    // restore student answer from outside storage
    restoreAnswer(answer) {
        this.hparsonsInput.restoreAnswer(answer);
    }
    restoreAnswerByIndices(indices) {
        this.hparsonsInput.restoreAnswerByIndices(indices);
    }
    getCurrentInput(addSpace) {
        return this.hparsonsInput.getText(addSpace);
    }
    getParsonsTextArray() {
        return this.hparsonsInput._getTextArray();
    }
    getBlockIndices() {
        return this.hparsonsInput.getBlockIndices();
    }
    refreshBlockAria() {
        this.hparsonsInput.refreshBlockAria();
    }
    setCodeContext(props) {
        if (props.before) {
            this.codeBefore = props.before;
            let container;
            if (this.querySelector(".context.before")) {
                container = this.querySelector(".context.before");
            }
            else {
                container = document.createElement("pre");
                container.className = "context before";
                this.querySelector(".hparsons-input").insertBefore(container, this.querySelector(".drop-area"));
            }
            container.innerHTML = this.codeBefore;
            if (this.hljsLanguage) {
                container.className = "context before";
                container.classList.add(this.hljsLanguage);
                highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].highlightElement(container);
            }
        }
        if (props.after) {
            this.codeAfter = props.after;
            let container;
            if (this.querySelector(".context.after")) {
                container = this.querySelector(".context.after");
            }
            else {
                container = document.createElement("pre");
                container.className = "context after";
                this.querySelector(".hparsons-input").appendChild(container);
            }
            container.innerHTML = this.codeAfter;
            if (this.hljsLanguage) {
                container.className = "context after";
                container.classList.add(this.hljsLanguage);
                highlight_js_lib_core__WEBPACK_IMPORTED_MODULE_2__["default"].highlightElement(container);
            }
        }
    }
}
MicroParsonsElement.toolCount = 0;
const InitMicroParsons = (props) => {
    let parentElem;
    try {
        parentElem = document.querySelector(props.selector);
    }
    catch (_a) {
        throw "micro-parsons: init: selector error";
    }
    if (parentElem == null || parentElem.tagName != "DIV") {
        throw "micro-parsons: element not a div";
    }
    const language = ["javascript", "sql", "java", "html", "python", "raw"].indexOf(props.language || "") == -1
        ? ""
        : `language='${props.language}'`;
    const id = props.id ? `id='${props.id}'` : "";
    const innerHTML = `<micro-parsons ${props.reuse ? "reuse" : ""} ${props.randomize === false ? "" : "randomize"} ${language} ${id}></micro-parsons>`;
    parentElem.innerHTML = innerHTML;
    const mParsons = parentElem.firstChild;
    mParsons.parsonsExplanation = props.parsonsTooltips;
    mParsons.parsonsData = props.parsonsBlocks;
    if (props.context) {
        mParsons.setCodeContext(props.context);
    }
};
customElements.define("micro-parsons", MicroParsonsElement);


/***/ },

/***/ 66714
/*!********************************************!*\
  !*** ./runestone/common/js/resultTable.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createResultTable: () => (/* binding */ createResultTable)
/* harmony export */ });
// A read-only table of SQL query results, shared by activecode and hparsons.
//
// ``tableData`` is a result from sql.js: ``columns`` is the list of column
// names and ``values`` the list of rows. At most ``MAX_ROWS`` rows are shown;
// the callers already tell the reader when the result was cut short. The table
// scrolls inside a box no taller than ``maxHeight`` pixels, with the header row
// kept in view.

const MAX_ROWS = 100;

function createResultTable(tableData, container, maxHeight, caption) {
    const wrapper = document.createElement("div");
    wrapper.className = "sql_result_table";
    wrapper.style.maxHeight = `${maxHeight}px`;
    // A scrollable region must be reachable by keyboard to be scrolled.
    wrapper.tabIndex = 0;

    const table = document.createElement("table");
    if (caption) {
        const cap = table.createCaption();
        cap.className = "visuallyhidden";
        cap.textContent = caption;
        wrapper.setAttribute("aria-label", caption);
    }

    const headRow = table.createTHead().insertRow();
    for (const name of tableData.columns) {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = name;
        headRow.appendChild(th);
    }

    const body = table.createTBody();
    for (const values of tableData.values.slice(0, MAX_ROWS)) {
        const row = body.insertRow();
        for (const value of values) {
            // sql.js gives NULL as null; show it as an empty cell.
            row.insertCell().textContent = value === null ? "" : String(value);
        }
    }

    wrapper.appendChild(table);
    container.appendChild(wrapper);
    return table;
}


/***/ },

/***/ 31278
/*!************************************************!*\
  !*** ./runestone/hparsons/js/BlockFeedback.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ BlockFeedback)
/* harmony export */ });
/* harmony import */ var _hparsonsFeedback__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./hparsonsFeedback */ 76759);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);
/* harmony import */ var _blockGrader_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./blockGrader.js */ 63618);
/* harmony import */ var _parsons_js_parsons_i18n_en_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../parsons/js/parsons-i18n.en.js */ 75794);
/* harmony import */ var _parsons_js_parsons_i18n_pt_br_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../parsons/js/parsons-i18n.pt-br.js */ 56906);
/* harmony import */ var _parsons_js_parsons_i18n_sr_Cyrl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../parsons/js/parsons-i18n.sr-Cyrl.js */ 29119);







class BlockFeedback extends _hparsonsFeedback__WEBPACK_IMPORTED_MODULE_0__["default"] {
    createOutput() {
        // Block based grading output
        this.messageDiv = document.createElement("div");
        this.feedbackLiveRegion = document.createElement("div");
        this.feedbackLiveRegion.setAttribute("role", "status");
        this.feedbackLiveRegion.setAttribute("aria-live", "polite");
        this.feedbackLiveRegion.setAttribute("aria-atomic", "true");
        this.feedbackLiveRegion.classList.add("visuallyhidden");
        this.hparsons.outerDiv.appendChild(this.messageDiv);
        this.hparsons.outerDiv.appendChild(this.feedbackLiveRegion);
    }

    customizeUI() {
        this.hparsons.runButton.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_hparsons_check_me");
    }

    init() {
        this.checkCount = 0;
        this.solved = false;
        // TODO: not sure what is the best way to do this
        this.grader = new _blockGrader_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
        // Grade on block *content*, not on block index. Two blocks holding the
        // same text are interchangeable, so a solution that uses the same text
        // twice (issue #1194: a query with two "=" blocks) must accept either
        // one in either position. Content is read from the authored source
        // blocks rather than from the DOM so that math blocks -- whose rendered
        // text MathJax rewrites -- still compare correctly.
        this.solution = this.hparsons.blockAnswer.map((index) =>
            this.blockContent(index),
        );
        this.grader.solution = this.solution;
        this.answerArea =
            this.hparsons.hparsonsInput.querySelector(".drop-area");
    }

    // The authored source text for a block index. An index with no source block
    // gets a sentinel that can never match a solution block.
    blockContent(index) {
        const blocks = this.hparsons.originalBlocks || [];
        const content = blocks[Number(index)];
        return content === undefined ? `\u0000unknown-block-${index}` : content;
    }

    // The contents of the blocks currently in the answer area, in order.
    currentAnswerContent() {
        return this.hparsons.hparsonsInput
            .getBlockIndices()
            .map((index) => this.blockContent(index));
    }

    // Called when check button clicked (block-based Feedback)
    async runButtonHandler() {
        this.checkCurrentAnswer();
        this.logCurrentAnswer();
        this.renderFeedback();
    }

    async logCurrentAnswer() {
        let act = {
            scheme: "block",
            correct: this.grader.graderState == "correct" ? "T" : "F",
            answer: this.hparsons.hparsonsInput.getBlockIndices(),
            percent: this.grader.percent,
        };
        let logData = {
            event: "hparsonsAnswer",
            div_id: this.hparsons.divid,
            act: JSON.stringify(act),
            answer: JSON.stringify({ blocks: act.answer }),
            percent: this.grader.percent,
            correct: act.correct,
        };
        await this.hparsons.logBookEvent(logData);
    }

    // Used for block-based feedback
    checkCurrentAnswer() {
        if (!this.solved) {
            this.checkCount++;
            this.clearFeedback();
            this.grader.answer = this.currentAnswerContent();
            this.grade = this.grader.grade();
            if (this.grade == "correct") {
                this.hparsons.runButton.disabled = true;
                this.solved = true;
            }
        }
    }

    renderFeedback() {
        this.grade = this.grader.graderState;
        var feedbackArea;
        var answerArea = this.answerArea;
        feedbackArea = this.messageDiv;

        if (this.grade === "correct") {
            answerArea.classList.add("correct");
            feedbackArea.style.display = "";
            feedbackArea.className = "hp_feedback alert alert-info";
            if (this.checkCount > 1) {
                feedbackArea.innerHTML = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)(
                    "msg_parson_correct",
                    this.checkCount,
                );
            } else {
                feedbackArea.innerHTML = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_parson_correct_first_try");
            }
            this.checkCount = 0;
        }

        if (this.grade === "incorrectTooShort") {
            // too little code
            answerArea.classList.add("incorrect");
            feedbackArea.style.display = "";
            feedbackArea.className = "hp_feedback alert alert-danger";
            feedbackArea.innerHTML = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_parson_too_short");
        }

        if (this.grade === "incorrectMoveBlocks") {
            var answerBlocks = this.answerArea.children;
            var inSolution = [];
            var inSolutionIndexes = [];
            var notInSolution = [];
            // Match each answer block to a solution position by content, not by
            // block index, so interchangeable blocks are not flagged. Each
            // solution position is claimed at most once, leftmost first, so
            // repeated content lines up in order.
            var claimed = new Set();
            for (let i = 0; i < answerBlocks.length; i++) {
                var block = answerBlocks[i];
                var content = this.blockContent(block.dataset.index);
                var index = -1;
                for (let j = 0; j < this.solution.length; j++) {
                    if (!claimed.has(j) && this.solution[j] === content) {
                        index = j;
                        claimed.add(j);
                        break;
                    }
                }
                if (index == -1) {
                    notInSolution.push(block);
                } else {
                    inSolution.push(block);
                    inSolutionIndexes.push(index);
                }
            }
            var lisIndexes = this.grader.inverseLISIndices(inSolutionIndexes);
            for (let i = 0; i < lisIndexes.length; i++) {
                notInSolution.push(inSolution[lisIndexes[i]]);
            }
            answerArea.classList.add("incorrect");
            feedbackArea.style.display = "";
            feedbackArea.className = "alert alert-danger";
            for (let i = 0; i < notInSolution.length; i++) {
                notInSolution[i].classList.add("incorrectPosition");
            }
            feedbackArea.innerHTML = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_parson_wrong_order");
        }
        this.announceFeedback();
        this.hparsons.hparsonsInput.refreshBlockAria();
    }

    announceFeedback(message = this.messageDiv.textContent.trim()) {
        if (this.feedbackAnnouncementTimeout) {
            clearTimeout(this.feedbackAnnouncementTimeout);
        }
        this.feedbackLiveRegion.textContent = "";
        this.feedbackAnnouncementTimeout = setTimeout(() => {
            this.feedbackLiveRegion.textContent = message;
            this.feedbackAnnouncementTimeout = null;
        }, 10);
    }

    // Feedback UI for Block-based Feedback
    clearFeedback() {
        this.answerArea.classList.remove("incorrect", "correct");
        var children = this.answerArea.childNodes;
        for (var i = 0; i < children.length; i++) {
            children[i].classList.remove(
                "correctPosition",
                "incorrectPosition",
            );
        }
        this.messageDiv.style.display = "none";
        if (this.feedbackAnnouncementTimeout) {
            clearTimeout(this.feedbackAnnouncementTimeout);
            this.feedbackAnnouncementTimeout = null;
        }
        this.feedbackLiveRegion.textContent = "";
        this.hparsons.hparsonsInput.refreshBlockAria();
    }

    reset() {
        if (this.solved) {
            this.checkCount = 0;
            this.hparsons.runButton.disabled = false;
            this.solved = false;
        }
        this.clearFeedback();
        this.announceFeedback((0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_hparsons_blocks_reset"));
    }
}


/***/ },

/***/ 2759
/*!**********************************************!*\
  !*** ./runestone/hparsons/js/SQLFeedback.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SQLFeedback)
/* harmony export */ });
/* harmony import */ var _hparsonsFeedback__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./hparsonsFeedback */ 76759);
/* harmony import */ var sql_js_dist_sql_wasm_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! sql.js/dist/sql-wasm.js */ 15826);
/* harmony import */ var sql_js_dist_sql_wasm_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sql_js_dist_sql_wasm_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);
/* harmony import */ var _common_js_resultTable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../common/js/resultTable.js */ 66714);





var allDburls = {};

class SQLFeedback extends _hparsonsFeedback__WEBPACK_IMPORTED_MODULE_0__["default"] {
    createOutput() {
        var outDiv = document.createElement("div");
        outDiv.classList.add("hp_output");
        this.outDiv = outDiv;
        this.output = document.createElement("pre");
        this.output.id = this.hparsons.divid + "_stdout";
        this.output.style.visibility = "hidden";
        var clearDiv = document.createElement("div");
        clearDiv.style.clear = "both"; // needed to make parent div resize properly
        this.hparsons.outerDiv.appendChild(clearDiv);
        outDiv.appendChild(this.output);
        this.hparsons.outerDiv.appendChild(outDiv);
        clearDiv = document.createElement("div");
        clearDiv.style.clear = "both"; // needed to make parent div resize properly
        this.hparsons.outerDiv.appendChild(clearDiv);
    }

    renderFeedback() {
        if (this.testResult) {
            this.output.textContent = this.testResult;
            this.output.style.visibility = "visible";
        }
        this.outDiv.style.display = "block"; // hparsons.css hides .hp_output
    }

    clearFeedback() {
        this.outDiv.style.display = "none";
    }

    reset() {
        this.clearFeedback();
    }

    init() {
        // adapted from activecode-sql
        // fnprefix sets the path to load the sql-wasm.wasm file
        var bookprefix;
        var fnprefix;
        if (
            eBookConfig.useRunestoneServices ||
            window.location.search.includes("mode=browsing")
        ) {
            bookprefix = `/books/published/${eBookConfig.basecourse}`;
            fnprefix = bookprefix + "/_static";
        } else {
            // The else clause handles the case where you are building for a static web browser
            bookprefix = "";
            fnprefix = "/_static";
        }
        let SQLconfig = {
            locateFile: (filename) => `${fnprefix}/${filename}`,
        };
        var self = this.hparsons;
        sql_js_dist_sql_wasm_js__WEBPACK_IMPORTED_MODULE_1___default()(SQLconfig).then(function (SQL) {
            // set up call to load database asynchronously if given
            if (self.dburl) {
                if (self.dburl.startsWith("/_static")) {
                    self.dburl = `${bookprefix}${self.dburl}`;
                }
                self.runButton.setAttribute("disabled", "disabled");
                let buttonText = self.runButton.textContent;
                self.runButton.textContent = "Loading database...";
                if (!(self.dburl in allDburls)) {
                    let resolveFn;
                    const promise = new Promise((resolve) => {
                        resolveFn = resolve;
                    });
                    allDburls[self.dburl] = {
                        status: "loading",
                        xWaitFor: { promise, resolve: resolveFn },
                    };
                } else {
                    if (allDburls[self.dburl].status == "loading") {
                        allDburls[self.dburl].xWaitFor.promise.then(
                            function () {
                                self.db = allDburls[self.dburl].dbObject;
                                self.runButton.removeAttribute("disabled");
                                self.runButton.textContent = buttonText;
                            },
                        );
                        return;
                    }
                    self.db = allDburls[self.dburl].dbObject;
                    self.runButton.removeAttribute("disabled");
                    self.runButton.textContent = buttonText;
                    return;
                }
                var xhr = new XMLHttpRequest();
                // For example: https://github.com/lerocha/chinook-database/raw/master/ChinookDatabase/DataSources/Chinook_Sqlite.sqlite
                xhr.open("GET", self.dburl, true);
                xhr.responseType = "arraybuffer";
                xhr.onload = (e) => {
                    var uInt8Array = new Uint8Array(xhr.response);
                    self.db = new SQL.Database(uInt8Array);
                    allDburls[self.dburl].dbObject = self.db;
                    self.runButton.textContent = buttonText;
                    self.runButton.removeAttribute("disabled");
                    allDburls[self.dburl].db = uInt8Array;
                    allDburls[self.dburl].status = "ready";
                    allDburls[self.dburl].xWaitFor.resolve();
                    // contents is now [{columns:['col1','col2',...], values:[[first row], [second row], ...]}]
                };
                xhr.send();
            } else {
                self.db = new SQL.Database();
            }
        });
    }

    // adapted from activecode - SQL
    async runButtonHandler() {
        // Disable the run button until the run is finished.
        this.hparsons.runButton.disabled = true;
        try {
            await this.runProg();
        } catch (e) {
            console.log(`there was an error ${e} running the code`);
        }
        this.logCurrentAnswer();
        this.renderFeedback();
        // The run is finished; re-enable the button.
        this.hparsons.runButton.disabled = false;
    }

    // adapted from activecode-sql
    async runProg() {
        // Clear any old results
        let divid = this.hparsons.divid + "_sql_out";
        let respDiv = document.getElementById(divid);
        if (respDiv) {
            respDiv.parentElement.removeChild(respDiv);
        }
        this.output.textContent = "";
        // creating new results div
        respDiv = document.createElement("div");
        respDiv.id = divid;
        this.outDiv.appendChild(respDiv);
        // show the output div
        this.outDiv.style.display = "block"; // hparsons.css hides .hp_output

        // Run this query
        let query = await this.buildProg();
        if (!this.hparsons.db) {
            this.output.textContent = `Error: Database not initialized! DBURL: ${this.hparsons.dburl}`;
            return;
        }

        // When having prefix/suffix, the visualization is consistent with "showlastsql" option of sql activecode:
        //        only visualize last entry

        let executionSuccessFlag = true;
        // executing hidden prefix if exist
        if (query.prefix) {
            this.prefixresults = this.executeIteratedStatements(
                this.hparsons.db.iterateStatements(query.prefix),
            );
            if (this.prefixresults.at(-1).status == "failure") {
                // if error occured in hidden prefix, log and stop executing the rest
                this.visualizeResults(
                    respDiv,
                    this.prefixresults,
                    "Error executing hidden code in prefix",
                );
                executionSuccessFlag = false;
            }
        }

        // executing student input in micro Parsons
        if (executionSuccessFlag) {
            this.results = this.executeIteratedStatements(
                this.hparsons.db.iterateStatements(query.input),
            );
            if (this.results.at(-1).status == "failure") {
                // if error occured in student input, stop executing suffix/unitttest
                // and visualize the error
                this.visualizeResults(respDiv, this.results);
                executionSuccessFlag = false;
            } else if (!query.suffix) {
                this.visualizeResults(respDiv, this.results);
            }
        }

        // executing hidden suffix if exist
        // In most cases the suffix is just "select * from x" to
        //    get all data from the table to see if the operations the table is correct
        if (executionSuccessFlag && query.suffix) {
            this.suffixresults = this.executeIteratedStatements(
                this.hparsons.db.iterateStatements(query.suffix),
            );
            if (this.suffixresults.at(-1).status == "failure") {
                // if error occured in hidden suffix, visualize the results
                this.visualizeResults(
                    respDiv,
                    this.suffixresults,
                    "Error executing hidden code in suffix",
                );
                executionSuccessFlag = false;
            } else {
                this.visualizeResults(respDiv, this.suffixresults);
            }
        }

        // Now handle autograding
        // autograding takes the results of the hidden suffix if exist
        // otherwise take the result of student input
        if (this.hparsons.unittest) {
            if (executionSuccessFlag) {
                if (this.suffixresults) {
                    this.testResult = this.autograde(
                        this.suffixresults[this.suffixresults.length - 1],
                    );
                } else {
                    this.testResult = this.autograde(
                        this.results[this.results.length - 1],
                    );
                }
            } else {
                // unit test results when execution failed
                this.passed = 0;
                this.failed = 0;
                this.percent = NaN;
                this.unit_results = `percent:${this.percent}:passed:${this.passed}:failed:${this.failed}`;
                // Do not show unittest results if execution failed
                this.output.style.visibility = "hidden";
            }
        } else {
            this.output.style.visibility = "hidden";
        }

        return Promise.resolve("done");
    }

    // Refactored from activecode-sql.
    // Takes iterated statements from db.iterateStatemnts(queryString)
    // Returns Array<result>:
    /* each result: {
        status: "success" or "faliure",
        // for SELECT statements (?):
        columns: number of columns,
        values: data,
        rowcount: number of rows in data,
        // for INSERT, UPDATE, DELETE:
        operation: "INSERT", "UPDATE", or "DELETE",
        rowcount: number of rows modified,
        // when error occurred (aside from status):
        message: error message,
        sql: remaining SQL (?)
        // when no queries were executed:
        message: "no queries submitted"
    }*/
    // If an error occurs it will stop executing the rest of queries in it.
    // Thus the error result will always be the last item.
    executeIteratedStatements(it) {
        let results = [];
        try {
            for (let statement of it) {
                let columns = statement.getColumnNames();
                if (columns.length > 0) {
                    // data! probably a SELECT
                    let data = [];
                    while (statement.step()) {
                        data.push(statement.get());
                    }
                    results.push({
                        status: "success",
                        columns: columns,
                        values: data,
                        rowcount: data.length,
                    });
                } else {
                    let nsql = statement.getNormalizedSQL();
                    let prefix = nsql.substr(0, 6).toLowerCase();
                    statement.step(); // execute the query
                    // Try to detect INSERT/UPDATE/DELETE to give friendly feedback
                    // on rows modified - unfortunately, this won't catch such queries
                    // if they use CTEs.  There seems to be no reliable way of knowing
                    // when a SQLite query actually modified data.
                    if (
                        prefix === "insert" ||
                        prefix === "update" ||
                        prefix === "delete"
                    ) {
                        results.push({
                            status: "success",
                            operation: prefix,
                            rowcount: this.hparsons.db.getRowsModified(),
                        });
                    } else {
                        results.push({ status: "success" });
                    }
                }
            }
        } catch (e) {
            results.push({
                status: "failure",
                message: e.toString(),
                sql: it.getRemainingSQL(),
            });
        }
        if (results.length === 0) {
            results.push({
                status: "failure",
                message: "No queries submitted.",
            });
        }
        return results;
    }

    // output the results in the resultArray(Array<results>).
    // container: the container that contains the results
    // resultArray (Array<result>): see executeIteratedStatements
    // Each result will be in a separate row.
    // devNote will be displayed in the top row if exist;
    //     it usually won't happen unless something is wrong with prefix and suffix.
    //     ("error execution prefix/suffix")
    visualizeResults(container, resultArray, devNote) {
        if (devNote) {
            let section = document.createElement("div");
            section.setAttribute("class", "hp_sql_result");
            container.appendChild(section);
            let messageBox = document.createElement("pre");
            messageBox.textContent = devNote;
            messageBox.setAttribute("class", "hp_sql_result_failure");
            section.appendChild(messageBox);
        }
        for (let r of resultArray) {
            let section = document.createElement("div");
            section.setAttribute("class", "hp_sql_result");
            container.appendChild(section);
            if (r.status === "success") {
                if (r.columns) {
                    let tableDiv = document.createElement("div");
                    section.appendChild(tableDiv);
                    let maxHeight = 350;
                    if (resultArray.length > 1) maxHeight = 200; // max height smaller if lots of results
                    (0,_common_js_resultTable_js__WEBPACK_IMPORTED_MODULE_3__.createResultTable)(
                        r,
                        tableDiv,
                        maxHeight,
                        (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_2__.t)("msg_hparsons_query_results"),
                    );
                    let messageBox = document.createElement("pre");
                    let rmsg = r.rowcount !== 1 ? " rows " : " row ";
                    let msg = "" + r.rowcount + rmsg + "returned";
                    if (r.rowcount > 100) {
                        msg = msg + " (only first 100 rows displayed)";
                    }
                    msg = msg + ".";
                    messageBox.textContent = msg;
                    messageBox.setAttribute("class", "hp_sql_result_success");
                    section.appendChild(messageBox);
                } else if (r.rowcount) {
                    let messageBox = document.createElement("pre");
                    let op = r.operation;
                    op = op + (op.charAt(op.length - 1) === "e" ? "d." : "ed.");
                    let rmsg = r.rowcount !== 1 ? " rows " : " row ";
                    messageBox.textContent = "" + r.rowcount + rmsg + op;
                    messageBox.setAttribute("class", "hp_sql_result_success");
                    section.appendChild(messageBox);
                } else {
                    let messageBox = document.createElement("pre");
                    messageBox.textContent = "Operation succeeded.";
                    messageBox.setAttribute("class", "hp_sql_result_success");
                    section.appendChild(messageBox);
                }
            } else {
                let messageBox = document.createElement("pre");
                messageBox.textContent = r.message;
                messageBox.setAttribute("class", "hp_sql_result_failure");
                section.appendChild(messageBox);
            }
        }
    }

    // adapted from activecode
    async buildProg() {
        // assemble code from prefix, suffix, and editor for running.
        let prog = {};
        if (this.hparsons.hiddenPrefix) {
            prog.prefix = this.hparsons.hiddenPrefix;
        }
        prog.input =
            this.hparsons.hparsonsInput.getParsonsTextArray().join(" ") + "\n";
        if (this.hparsons.hiddenSuffix) {
            prog.suffix = this.hparsons.hiddenSuffix;
        }
        return Promise.resolve(prog);
    }

    // copied from activecode-sql
    async logCurrentAnswer() {
        if (this.unit_results) {
            let act = {
                scheme: "execution",
                correct: this.failed == 0 && this.passed != 0 ? "T" : "F",
                answer: this.hparsons.hparsonsInput.getParsonsTextArray(),
                percent: this.percent, // percent is null if there is execution error
            };
            let logData = {
                event: "hparsonsAnswer",
                div_id: this.hparsons.divid,
                act: JSON.stringify(act),
                percent: this.percent || 0,
                correct: act.correct,
                answer: JSON.stringify({ blocks: act.answer }),
            };
            await this.hparsons.logBookEvent(logData);
        }
    }

    // might move to base class if used by multiple execution based feedback
    autograde(result_table) {
        var tests = this.hparsons.unittest.split(/\n/);
        this.passed = 0;
        this.failed = 0;
        // Tests should be of the form
        // assert row,col oper value for example
        // assert 4,4 == 3
        var result = "";
        tests = tests.filter(function (s) {
            return s.indexOf("assert") > -1;
        });
        for (let test of tests) {
            let wlist = test.split(/\s+/);
            wlist.shift();
            let loc = wlist.shift();
            let oper = wlist.shift();
            let expected = wlist.join(" ");
            let [row, col] = loc.split(",");
            result += this.testOneAssert(
                row,
                col,
                oper,
                expected,
                result_table,
            );
            result += "\n";
        }
        let pct = (100 * this.passed) / (this.passed + this.failed);
        this.percent = pct;
        pct = pct.toLocaleString(undefined, { maximumFractionDigits: 2 });
        result += `You passed ${this.passed} out of ${
            this.passed + this.failed
        } tests for ${pct}%`;
        this.unit_results = `percent:${pct}:passed:${this.passed}:failed:${this.failed}`;
        return result;
    }

    // might move to base class if used by multiple execution based feedback
    testOneAssert(row, col, oper, expected, result_table) {
        // make sure row and col are in bounds
        let actual;
        let output = "";
        try {
            actual = result_table.values[row][col];
        } catch (e) {
            if (expected == "NO_DATA") {
                this.passed++;
                output = `Passed: No data in row ${row}, column ${col}`;
                return output;
            } else {
                output = `Failed: Not enough data to check row ${row} or column ${col}`;
                return output;
            }
        }
        const operators = {
            "==": function (operand1, operand2) {
                return operand1 == operand2;
            },
            "!=": function (operand1, operand2) {
                return operand1 != operand2;
            },
            ">": function (operand1, operand2) {
                return operand1 > operand2;
            },
            "<": function (operand1, operand2) {
                return operand1 > operand2;
            },
        };
        let res = operators[oper](actual, expected);
        if (res) {
            output = `Pass: ${actual} ${oper} ${expected} in row ${row} column ${result_table.columns[col]}`;
            this.passed++;
        } else {
            output = `Failed ${actual} ${oper} ${expected} in row ${row} column ${result_table.columns[col]}`;
            this.failed++;
        }
        return output;
    }
}


/***/ },

/***/ 63618
/*!**********************************************!*\
  !*** ./runestone/hparsons/js/blockGrader.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ BlockBasedGrader)
/* harmony export */ });
// This file is adapted from lineGrader in parsons directive.
// We could have fit our data structure to use the original LineBasedGrader directly,
// but that would result in changes in parsons directive affecting this, so we created a copy
// instead.

class BlockBasedGrader {
    constructor(problem) {
        this.problem = problem;
        this.percent = 0;
    }
    // Use a LIS (Longest Increasing Subsequence) algorithm to return the indexes
    // that are not part of that subsequence.
    inverseLISIndices(arr) {
        // Get all subsequences
        var allSubsequences = [];
        for (var i = 0; i < arr.length; i++) {
            var subsequenceForCurrent = [arr[i]];
            for (var j = 0; j < i; j++) {
                if (
                    arr[j] < arr[i] &&
                    allSubsequences[j].length + 1 > subsequenceForCurrent.length
                ) {
                    subsequenceForCurrent = allSubsequences[j].concat(arr[i]);
                }
            }
            allSubsequences.push(subsequenceForCurrent);
        }
        // Figure out the longest one
        var longestSubsequenceLength = -1;
        var longestSubsequence;
        for (let i in allSubsequences) {
            var subs = allSubsequences[i];
            if (subs.length > longestSubsequenceLength) {
                longestSubsequenceLength = subs.length;
                longestSubsequence = subs;
            }
        }
        // Create the inverse indexes
        var indexes = [];
        var lIndex = 0;
        for (let i = 0; i < arr.length; i++) {
            if (lIndex > longestSubsequence.length) {
                indexes.push(i);
            } else {
                if (arr[i] == longestSubsequence[lIndex]) {
                    lIndex += 1;
                } else {
                    indexes.push(i);
                }
            }
        }
        return indexes;
    }
    // grade that element, returning the state
    grade() {
        this.correctLines = 0;
        this.percentLines = 0;
        var solutionLines = this.solution;
        var answerLines = this.answer;
        var i;
        var state;
        this.percentLines =
            Math.min(answerLines.length, solutionLines.length) /
            Math.max(answerLines.length, solutionLines.length);
        if (answerLines.length < solutionLines.length) {
            state = "incorrectTooShort";
            this.correctLength = false;
        } else if (answerLines.length == solutionLines.length) {
            this.correctLength = true;
        } else {
            this.correctLength = false;
        }

        // Determine whether the code **that is there** is in the correct order
        // If there is too much or too little code this only matters for
        // calculating a percentage score.
        let isCorrectOrder = true;
        this.correctLines = 0;
        this.solutionLength = solutionLines.length;
        let loopLimit = Math.min(solutionLines.length, answerLines.length);
        for (i = 0; i < loopLimit; i++) {
            if (answerLines[i] !== solutionLines[i]) {
                isCorrectOrder = false;
            } else {
                this.correctLines += 1;
            }
        }

        if (isCorrectOrder && this.correctLength) {
            // Perfect
            state = "correct";
        } else if (!isCorrectOrder && state != "incorrectTooShort") {
            state = "incorrectMoveBlocks";
        } else if (!this.correctLength && state != "incorrectTooShort") {
            state = "incorrectMoveBlocks";
        }
        this.calculatePercent();
        this.graderState = state;
        return state;
    }

    calculatePercent() {
        let numLines = this.percentLines * 0.2;
        let lines = this.answer.length;
        let numCorrectBlocks = (this.correctLines / lines) * 0.8;

        this.percent = numLines + numCorrectBlocks;
    }
}


/***/ },

/***/ 67892
/*!***************************************************!*\
  !*** ./runestone/hparsons/js/hparsons-i18n.en.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    en: {
        msg_hparsons_drag_blocks_code:
            "Drag or click the blocks below to form your code:",
        msg_hparsons_drag_blocks_answer:
            "Drag or click the blocks below to form your answer:",
        msg_hparsons_drop_blocks_code:
            "Your code (click on a block to remove it):",
        msg_hparsons_drop_blocks_answer:
            "Your answer (click on a block to remove it):",
        msg_hparsons_available_blocks: "Available blocks",
        msg_hparsons_answer_area: "Answer area",
        msg_hparsons_keyboard_idle_instructions:
            "Press Enter to move blocks with the keyboard.",
        msg_hparsons_keyboard_instructions:
            "Use Left and Right Arrow to choose a block in this area. Use Up and Down Arrow to switch between available blocks and the answer area. Press Enter to move the current block. Press Escape or Tab to finish.",
        msg_hparsons_block_moved_to_answer: "$1 moved to answer area",
        msg_hparsons_block_moved_to_available: "$1 moved to available blocks",
        msg_hparsons_moving: "Moving $1",
        msg_hparsons_keyboard_finished: "Keyboard block movement finished.",
        msg_hparsons_check_me: "Check Me",
        msg_hparsons_blocks_reset: "Blocks reset.",
        msg_hparsons_run: "Run",
        msg_hparsons_query_results: "Query results",
    },
});


/***/ },

/***/ 3636
/*!******************************************************!*\
  !*** ./runestone/hparsons/js/hparsons-i18n.pt-br.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    "pt-br": {
        msg_hparsons_drag_blocks_code:
            "Arraste ou clique nos blocos abaixo para formar seu código:",
        msg_hparsons_drag_blocks_answer:
            "Arraste ou clique nos blocos abaixo para formar sua resposta:",
        msg_hparsons_drop_blocks_code:
            "Seu código (clique em um bloco para removê-lo):",
        msg_hparsons_drop_blocks_answer:
            "Sua resposta (clique em um bloco para removê-lo):",
        msg_hparsons_available_blocks: "Blocos disponíveis",
        msg_hparsons_answer_area: "Área de resposta",
        msg_hparsons_keyboard_idle_instructions:
            "Pressione Enter para mover blocos com o teclado.",
        msg_hparsons_keyboard_instructions:
            "Use as setas Esquerda e Direita para escolher um bloco nesta área. Use as setas Para Cima e Para Baixo para alternar entre os blocos disponíveis e a área de resposta. Pressione Enter para mover o bloco atual. Pressione Escape ou Tab para terminar.",
        msg_hparsons_block_moved_to_answer: "$1 movido para a área de resposta",
        msg_hparsons_block_moved_to_available: "$1 movido para os blocos disponíveis",
        msg_hparsons_moving: "Movendo $1",
        msg_hparsons_keyboard_finished: "Movimentação de blocos pelo teclado concluída.",
        msg_hparsons_check_me: "Verificar",
        msg_hparsons_blocks_reset: "Blocos redefinidos.",
        msg_hparsons_run: "Executar",
        msg_hparsons_query_results: "Resultados da consulta",
    },
});


/***/ },

/***/ 90777
/*!********************************************************!*\
  !*** ./runestone/hparsons/js/hparsons-i18n.sr-Cyrl.js ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    "sr-Cyrl": {
        msg_hparsons_drag_blocks_code:
            "Превуците или кликните на блокове испод да саставите свој код:",
        msg_hparsons_drag_blocks_answer:
            "Превуците или кликните на блокове испод да саставите свој одговор:",
        msg_hparsons_drop_blocks_code:
            "Ваш код (кликните на блок да га уклоните):",
        msg_hparsons_drop_blocks_answer:
            "Ваш одговор (кликните на блок да га уклоните):",
        msg_hparsons_available_blocks: "Доступни блокови",
        msg_hparsons_answer_area: "Област одговора",
        msg_hparsons_keyboard_idle_instructions:
            "Притисните Enter да померате блокове тастатуром.",
        msg_hparsons_keyboard_instructions:
            "Користите стрелице налево и надесно да изаберете блок у овој области. Користите стрелице нагоре и надоле да прелазите између доступних блокова и области одговора. Притисните Enter да померите изабрани блок. Притисните Escape или Tab да завршите.",
        msg_hparsons_block_moved_to_answer: "$1 је премештен у област одговора",
        msg_hparsons_block_moved_to_available: "$1 је премештен међу доступне блокове",
        msg_hparsons_moving: "Премештање: $1",
        msg_hparsons_keyboard_finished: "Премештање блокова тастатуром је завршено.",
        msg_hparsons_check_me: "Провери",
        msg_hparsons_blocks_reset: "Блокови су ресетовани.",
        msg_hparsons_run: "Покрени",
        msg_hparsons_query_results: "Резултати упита",
    },
});


/***/ },

/***/ 47272
/*!*******************************************!*\
  !*** ./runestone/hparsons/js/hparsons.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ HParsons),
/* harmony export */   hpList: () => (/* binding */ hpList)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase.js */ 78673);
/* harmony import */ var _common_js_mathjax_a11y_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/js/mathjax-a11y.js */ 47937);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);
/* harmony import */ var _hparsons_i18n_en_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./hparsons-i18n.en.js */ 67892);
/* harmony import */ var _hparsons_i18n_pt_br_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./hparsons-i18n.pt-br.js */ 3636);
/* harmony import */ var _hparsons_i18n_sr_Cyrl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./hparsons-i18n.sr-Cyrl.js */ 90777);
/* harmony import */ var _css_hljs_xcode_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../css/hljs-xcode.css */ 2094);
/* harmony import */ var _BlockFeedback_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BlockFeedback.js */ 31278);
/* harmony import */ var _SQLFeedback_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./SQLFeedback.js */ 2759);
/* harmony import */ var _micro_parsons_micro_parsons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./micro-parsons/micro-parsons */ 25833);
/* harmony import */ var _css_hparsons_css__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../css/hparsons.css */ 10245);










// The micro-parsons element source now lives alongside hparsons in ./micro-parsons.
// It is compiled directly by the interactives webpack/ts-loader build (no separate
// repo or npm tarball). micro-parsons.ts imports its own style/style.css.

// last to override micro-parsons css if needed


var hpList;
// Dictionary that contains all instances of horizontal Parsons problem objects
if (hpList === undefined) hpList = {};

class HParsons extends _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        // getting settings
        var orig = opts.orig.querySelector("textarea");
        this.reuse = this.parseBooleanAttribute(orig, "data-reuse");
        this.randomize = this.parseBooleanAttribute(orig, "data-randomize");
        this.isBlockGrading = this.parseBooleanAttribute(
            orig,
            "data-blockanswer",
        );
        this.language = orig.getAttribute("data-language");
        // Detect math mode
        if (
            this.language == null &&
            orig.textContent.includes('span class="process-math"')
        ) {
            this.language = "math";
        }
        if (this.isBlockGrading) {
            // Extra whitespace in the attribute would otherwise produce empty
            // tokens, which Number() turns into a spurious block 0.
            this.blockAnswer = orig
                .getAttribute("data-blockanswer")
                .trim()
                .split(/\s+/);
        }
        this.divid = opts.orig.id;
        this.containerDiv = opts.orig;
        this.useRunestoneServices = opts.useRunestoneServices;

        // Set the storageId (key for storing data)
        var storageId = super.localStorageKey();
        this.storageId = storageId;

        this.origElem = orig;
        let statementElem = opts.orig.querySelector(".hp_question");
        if (statementElem) statementElem.classList.add("exercise-statement");
        this.origText = this.origElem.textContent;
        this.code = orig.textContent || "\n\n\n\n\n";
        this.dburl = orig.getAttribute("data-dburl");
        this.runButton = null;
        this.saveButton = null;
        this.loadButton = null;
        this.outerDiv = null;
        this.controlDiv = null;
        this.processContent(this.code);

        // Change to factory when more execution based feedback is included
        if (this.isBlockGrading) {
            this.feedbackController = new _BlockFeedback_js__WEBPACK_IMPORTED_MODULE_7__["default"](this);
        } else {
            this.feedbackController = new _SQLFeedback_js__WEBPACK_IMPORTED_MODULE_8__["default"](this);
        }

        // creating UI components
        this.createEditor();
        this.createControls();
        this.createOutput();
        this.feedbackController.customizeUI();

        if (orig.getAttribute("data-caption")) {
            this.caption = orig.getAttribute("data-caption");
        } else {
            this.caption = "MicroParsons";
        }
        this.addCaption("runestone");
        this.indicate_component_ready();

        // initializing functionalities for different feedback
        this.feedbackController.init();
        this.checkServer("hparsonsAnswer", true);
    }

    processContent(code) {
        // todo: add errors when blocks are nonexistent (maybe in python)?
        this.hiddenPrefix = this.processSingleContent(code, "--hiddenprefix--");
        this.originalBlocks = this.processSingleContent(code, "--blocks--")
            .split("\n")
            .slice(1, -1);
        this.hiddenSuffix = this.processSingleContent(code, "--hiddensuffix--");
        this.unittest = this.processSingleContent(code, "--unittest--");
    }

    processSingleContent(code, delimiter) {
        let index = code.indexOf(delimiter);
        if (index > -1) {
            let content = code.substring(index + delimiter.length);
            let endIndex = content.indexOf("\n--");
            content =
                endIndex > -1 ? content.substring(0, endIndex + 1) : content;
            return content;
        }
        return undefined;
    }

    // copied from activecode, already modified to add parsons
    createEditor() {
        this.outerDiv = document.createElement("div");
        this.origElem.replaceWith(this.outerDiv);
        this.outerDiv.id = `${this.divid}-container`;
        this.outerDiv.addEventListener("micro-parsons", (ev) => {
            const eventListRunestone = ["input", "reset"];
            if (eventListRunestone.includes(ev.detail.type)) {
                // only log the events in the event list
                this.logHorizontalParsonsEvent(ev.detail);
                // when event is input or reset: clear previous feedback
                this.feedbackController.clearFeedback();
            }
        });
        const props = {
            selector: `#${this.divid}-container`,
            id: `${this.divid}-hparsons`,
            reuse: this.reuse,
            randomize: this.randomize,
            parsonsBlocks: [...this.originalBlocks],
            language: this.language,
        };
        (0,_micro_parsons_micro_parsons__WEBPACK_IMPORTED_MODULE_9__.InitMicroParsons)(props);
        this.hparsonsInput = this.outerDiv.querySelector("micro-parsons");
        this.renderMathInBlocks();
        // Change "code" to "answer" in parsons direction for non-code languages
        if (this.language == null || this.language === "math") {
            this.outerDiv.querySelector(".hparsons-drag-tip").textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_2__.t)(
                "msg_hparsons_drag_blocks_answer",
            );
            this.outerDiv.querySelector(".hparsons-drop-tip").textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_2__.t)(
                "msg_hparsons_drop_blocks_answer",
            );
        }
    }

    createOutput() {
        this.feedbackController.createOutput();
    }

    createControls() {
        var ctrlDiv = document.createElement("div");
        ctrlDiv.classList.add("hp_actions");

        // Run Button
        this.runButton = document.createElement("button");
        this.runButton.classList.add("btn", "btn-success", "run-button");
        ctrlDiv.appendChild(this.runButton);
        this.runButton.setAttribute("type", "button");
        this.runButton.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_2__.t)("msg_hparsons_run");
        var that = this;
        this.runButton.onclick = () => {
            that.feedbackController.runButtonHandler();
            that.setLocalStorage();
        };

        // Reset button
        var resetBtn;
        resetBtn = document.createElement("button");
        resetBtn.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_2__.t)("msg_parson_reset");
        resetBtn.classList.add("btn", "btn-warning", "run-button");
        ctrlDiv.appendChild(resetBtn);
        this.resetButton = resetBtn;
        this.resetButton.onclick = () => {
            that.hparsonsInput.resetInput();
            that.setLocalStorage();
            that.feedbackController.reset();
            that.renderMathInBlocks();
        };
        resetBtn.setAttribute("type", "button");

        this.outerDiv.appendChild(ctrlDiv);
        this.controlDiv = ctrlDiv;
    }

    // Decodes escaped HTML entities (like &lt;) into raw characters
    decodeHTMLEntities(str) {
        const textarea = document.createElement("textarea");
        textarea.innerHTML = str;
        return textarea.value;
    }

    observeMathJaxTabStops() {
        if (this.mathTabStopObserver || typeof MutationObserver === "undefined") {
            return;
        }
        this.mathTabStopObserver = new MutationObserver((mutations) => {
            const needsCleanup = mutations.some(
                (mutation) =>
                    mutation.type === "childList" ||
                    mutation.target.getAttribute("tabindex") !== "-1",
            );
            if (needsCleanup) {
                (0,_common_js_mathjax_a11y_js__WEBPACK_IMPORTED_MODULE_1__.disableMathJaxTabStops)(this.hparsonsInput, [
                    ".parsons-block",
                ]);
            }
        });
        this.mathTabStopObserver.observe(this.hparsonsInput, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ["tabindex"],
        });
    }

    renderMathInBlocks() {
        if (this.language !== "math") return Promise.resolve();
        this.observeMathJaxTabStops();
        try {
            const blocks = this.hparsonsInput.querySelectorAll(
                ".parsons-block",
            );
            const renderPromises = Array.from(blocks, (block) => {
                // Decoding twice would turn an escaped "&lt;" into markup.
                if (!block.dataset.mathPrepared) {
                    block.dataset.mathPrepared = "true";
                    block.innerHTML = this.decodeHTMLEntities(block.innerHTML);
                    if (block.innerHTML.indexOf("process-math") !== -1) {
                        block.innerHTML = block.innerHTML.replace(
                            /<span class="process-math">|<\/span>/g,
                            "",
                        );
                    }
                }
                return this.queueMathJax(block);
            });
            return Promise.all(renderPromises).then(() => {
                (0,_common_js_mathjax_a11y_js__WEBPACK_IMPORTED_MODULE_1__.disableMathJaxTabStops)(this.hparsonsInput, [".parsons-block"]);
                this.hparsonsInput.refreshBlockAria();
            });
        } catch (error) {
            return Promise.reject(error);
        }
    }

    // Return previous answers in local storage
    //
    localData() {
        var data = localStorage.getItem(this.storageId);
        if (data !== null) {
            if (data.charAt(0) == "{") {
                data = JSON.parse(data);
            } else {
                data = {};
            }
        } else {
            data = {};
        }
        return data;
    }
    // RunestoneBase: Sent when the server has data
    restoreAnswers(serverData) {
        // TODO: not tested with server data yet.
        // Server side data should be:
        /*
            {
                answer: Array<string>, // list of answer block content
                count: ?number // number of previous attempts if block-based feedback
            }
        */
        if (serverData.answer) {
            const blocks = serverData.answer.blocks ?? serverData.answer;

            if (Array.isArray(blocks) && blocks.length > 0) {
                const first = blocks[0];

                // Prefer indices (numbers or numeric strings)
                const looksNumeric =
                    typeof first === "number" || /^\d+$/.test(String(first));
                if (looksNumeric && this.hparsonsInput.restoreAnswerByIndices) {
                    this.hparsonsInput.restoreAnswerByIndices(
                        blocks.map(Number),
                    );
                } else {
                    this.hparsonsInput.restoreAnswer(blocks);
                }
            }
        }
        if (serverData.count) {
            this.feedbackController.checkCount = serverData.count;
        }
        // Restoring rebuilds every block from its source, math markup and all.
        this.renderMathInBlocks();
    }

    // RunestoneBase: Load what is in local storage
    checkLocalStorage() {
        if (this.graderactive) {
            // Zihan: I think this means the component is still loading?
            return;
        }
        let localData = this.localData();
        // Guard against no timestamp as it was only added 3/24/2026
        if (
            localData.timestamp &&
            localData.timestamp < eBookConfig.termStartDate
        ) {
            localStorage.removeItem(this.storageId);
            return;
        }
        if (
            localData.answerIndices &&
            this.hparsonsInput.restoreAnswerByIndices
        ) {
            this.hparsonsInput.restoreAnswerByIndices(
                localData.answerIndices.map(Number),
            );
        } else if (localData.answer) {
            // Legacy restore (string-based)
            this.hparsonsInput.restoreAnswer(localData.answer);

            // Best-effort migration: persist indices after restoring
            if (this.isBlockGrading) {
                const migrated = this.hparsonsInput.getBlockIndices();
                localData.answerIndices = migrated;
                localStorage.setItem(this.storageId, JSON.stringify(localData));
            }
        }
        if (localData.count) {
            this.feedbackController.checkCount = localData.count;
        }
        // Restoring rebuilds every block from its source, math markup and all.
        this.renderMathInBlocks();
    }
    // RunestoneBase: Set the state of the problem in local storage
    setLocalStorage(data) {
        let currentState = {};
        if (data == undefined) {
            if (this.isBlockGrading) {
                const answerIndices = this.hparsonsInput.getBlockIndices();
                currentState = { answerIndices: answerIndices };
                currentState.count = this.feedbackController.checkCount;
            } else {
                const userAnswer = this.hparsonsInput.getParsonsTextArray();
                currentState = { answer: userAnswer };
            }
            currentState.timestamp = new Date();
        } else {
            currentState = data;
        }
        localStorage.setItem(this.storageId, JSON.stringify(currentState));
    }

    logHorizontalParsonsEvent(hparsonsEvent) {
        let ev = {
            event: "hparsons",
            div_id: this.divid,
            act: JSON.stringify(hparsonsEvent),
        };
        this.logBookEvent(ev);
    }
}

/*=================================
== Find the custom HTML tags and ==
==   execute our code on them    ==
=================================*/
document.addEventListener("runestone:login-complete", function () {
    document
        .querySelectorAll("[data-component=hparsons]")
        .forEach(function (el) {
            if (!el.closest("[data-component=timedAssessment]")) {
                // If this element exists within a timed component, don't render it here
                // try {
                hpList[el.id] = new HParsons({
                    orig: el,
                    useRunestoneServices: eBookConfig.useRunestoneServices,
                });
                // } catch (err) {
                //     console.log(`Error rendering ShortAnswer Problem ${this.id}
                //     Details: ${err}`);
                // }
            }
        });
});

if (typeof window.component_factory === "undefined") {
    window.component_factory = {};
}
window.component_factory["hparsons"] = function (opts) {
    return new HParsons(opts);
};


/***/ },

/***/ 76759
/*!***************************************************!*\
  !*** ./runestone/hparsons/js/hparsonsFeedback.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ HParsonsFeedback)
/* harmony export */ });
class HParsonsFeedback {
    constructor(hparsons) {
        this.hparsons = hparsons;
        this.percent = 0;
    }
    createOutput() {
        console.log("createOutput method not implemented in feedback!");
    }
    async runButtonHandler() {
        console.log("runButtonClicked method not implemented in feedback!");
    }
    customizeUI() {
        // used to change some minor UI, e.g. the text on Run button
    }
    init() {
        // initlizations functionalities such as preparing SQL,
        // or checking related options
    }

    clearFeedback() {
        // called when input is changed
        console.log("clearFeedback method not implemented in feedback!");
    }

    reset() {
        // called when reset is clicked
        console.log("reset method not implemented in feedback!");
    }
}


/***/ },

/***/ 67920
/*!************************!*\
  !*** crypto (ignored) ***!
  \************************/
() {

/* (ignored) */

/***/ },

/***/ 46490
/*!********************!*\
  !*** fs (ignored) ***!
  \********************/
() {

/* (ignored) */

/***/ },

/***/ 39234
/*!**********************!*\
  !*** path (ignored) ***!
  \**********************/
() {

/* (ignored) */

/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX2hwYXJzb25zX2pzX2hwYXJzb25zX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7Ozs7OztBQ0FBOzs7Ozs7Ozs7Ozs7O0FDQUE7Ozs7Ozs7Ozs7Ozs7Ozs7QUNBQSxzRUFBc0U7QUFDL0QsSUFBVSxpQkFBaUIsQ0FxQ2pDO0FBckNELFdBQWlCLGlCQUFpQjtJQUNoQyxJQUFZLFdBSVg7SUFKRCxXQUFZLFdBQVc7UUFDckIsMEJBQVc7UUFDWCw0QkFBYTtRQUNiLGdDQUFpQjtJQUNuQixDQUFDLEVBSlcsV0FBVyxHQUFYLDZCQUFXLEtBQVgsNkJBQVcsUUFJdEI7QUFnQ0gsQ0FBQyxFQXJDZ0IsaUJBQWlCLEtBQWpCLGlCQUFpQixRQXFDakM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3RDaUM7QUFDa0I7QUFDWDtBQUNRO0FBQzZCO0FBVXZFLE1BQU0sWUFBWTtJQXlCdkIsWUFDRSxhQUEyQixFQUMzQixRQUFpQixFQUNqQixTQUFrQjtRQTBGYixZQUFPLEdBQUcsQ0FBQyxRQUFpQixFQUFVLEVBQUU7WUFDN0MsSUFBSSxHQUFHLEdBQUcsRUFBRSxDQUFDO1lBQ2IsSUFBSSxJQUFJLENBQUMsU0FBUyxDQUFDLGFBQWEsRUFBRSxFQUFFLENBQUM7Z0JBQ25DLElBQUksRUFBRSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsVUFBNEIsQ0FBQztnQkFDckQsR0FBRyxJQUFJLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxFQUFFLENBQUMsQ0FBQztnQkFDbEMsT0FBTyxFQUFFLENBQUMsV0FBVyxFQUFFLENBQUM7b0JBQ3RCLEVBQUUsR0FBRyxFQUFFLENBQUMsV0FBNkIsQ0FBQztvQkFDdEMsR0FBRyxJQUFJLFFBQVEsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7b0JBQzNCLEdBQUcsSUFBSSxJQUFJLENBQUMsaUJBQWlCLENBQUMsRUFBRSxDQUFDLENBQUM7Z0JBQ3BDLENBQUM7Z0JBQ0QsT0FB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Q0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBLFVBQVU7QUFDVjtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0JBQW9CLGVBQWU7QUFDbkM7QUFDQTtBQUNBLGNBQWM7QUFDZDtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7O0FDNUdpRDs7QUFFakQsMERBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLENBQUM7Ozs7Ozs7Ozs7Ozs7O0FDM0JnRDs7QUFFakQsMERBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLENBQUM7Ozs7Ozs7Ozs7Ozs7O0FDM0JnRDs7QUFFakQsMERBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLENBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUMzQjREO0FBQ1k7QUFDM0I7QUFDZjtBQUNHO0FBQ0U7O0FBRUw7QUFDZ0I7QUFDSjtBQUMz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QTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlDQUFpQztBQUNqQztBQUNBLGNBQWM7QUFDZDtBQUNBLGlDQUFpQztBQUNqQztBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCLHFCQUFxQjtBQUNyQiwwRUFBMEU7QUFDMUUsa0NBQWtDLElBQUk7QUFDdEM7QUFDQTtBQUNBLFNBQVM7QUFDVCxDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7OztBQy9ZZTtBQUNmO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7QUM1QkEsZTs7Ozs7Ozs7OztBQ0FBLGU7Ozs7Ozs7Ozs7QUNBQSxlIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9ocGFyc29ucy9jc3MvaGxqcy14Y29kZS5jc3M/MDM0OCIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2hwYXJzb25zL2Nzcy9ocGFyc29ucy5jc3M/ZjlkYSIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2hwYXJzb25zL2pzL21pY3JvLXBhcnNvbnMvc3R5bGUvc3R5bGUuY3NzP2NiMzAiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9ocGFyc29ucy9qcy9taWNyby1wYXJzb25zL0xvZ2dpbmdFdmVudHMudHMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9ocGFyc29ucy9qcy9taWNyby1wYXJzb25zL1BhcnNvbnNJbnB1dC50cyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2hwYXJzb25zL2pzL21pY3JvLXBhcnNvbnMvbWljcm8tcGFyc29ucy50cyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9yZXN1bHRUYWJsZS5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2hwYXJzb25zL2pzL0Jsb2NrRmVlZGJhY2suanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9ocGFyc29ucy9qcy9TUUxGZWVkYmFjay5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2hwYXJzb25zL2pzL2Jsb2NrR3JhZGVyLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvaHBhcnNvbnMvanMvaHBhcnNvbnMtaTE4bi5lbi5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2hwYXJzb25zL2pzL2hwYXJzb25zLWkxOG4ucHQtYnIuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9ocGFyc29ucy9qcy9ocGFyc29ucy1pMThuLnNyLUN5cmwuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9ocGFyc29ucy9qcy9ocGFyc29ucy5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2hwYXJzb25zL2pzL2hwYXJzb25zRmVlZGJhY2suanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy9pZ25vcmVkfC9Vc2Vycy9hYWRhcnNoL3J1bmVzdG9uZS9ycy1laXBlLWJ1bmRsZS9iYXNlcy9yc3B0eC9pbnRlcmFjdGl2ZXMvbm9kZV9tb2R1bGVzL3NxbC5qcy9kaXN0fGNyeXB0byIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzL2lnbm9yZWR8L1VzZXJzL2FhZGFyc2gvcnVuZXN0b25lL3JzLWVpcGUtYnVuZGxlL2Jhc2VzL3JzcHR4L2ludGVyYWN0aXZlcy9ub2RlX21vZHVsZXMvc3FsLmpzL2Rpc3R8ZnMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy9pZ25vcmVkfC9Vc2Vycy9hYWRhcnNoL3J1bmVzdG9uZS9ycy1laXBlLWJ1bmRsZS9iYXNlcy9yc3B0eC9pbnRlcmFjdGl2ZXMvbm9kZV9tb2R1bGVzL3NxbC5qcy9kaXN0fHBhdGgiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gVGhpcyBmaWxlIGNvbnRhaW5zIHRoZSBldmVudCBkZWZpbml0aW9uIGZvciBtaWNybyBQYXJzb25zIHByb2JsZW1zLlxuZXhwb3J0IG5hbWVzcGFjZSBNaWNyb1BhcnNvbnNFdmVudCB7XG4gIGV4cG9ydCBlbnVtIElucHV0QWN0aW9uIHtcbiAgICBBREQgPSBcImFkZFwiLFxuICAgIE1PVkUgPSBcIm1vdmVcIixcbiAgICBSRU1PVkUgPSBcInJlbW92ZVwiLFxuICB9XG5cbiAgZXhwb3J0IHR5cGUgSW5wdXQgPSB7XG4gICAgdHlwZTogXCJpbnB1dFwiO1xuICAgIGFjdGlvbjogSW5wdXRBY3Rpb247XG4gICAgLy8gUG9zaXRpb246IFRoZSBpbmRleCBvZiB0aGUgYmxvY2sgYmVmb3JlIHRoZSBpbnB1dCBhY3Rpb24sIGFuZCBpbmRleCBvZiB0aGUgYmxvY2sgYWZ0ZXIgdGhlIGlucHV0IGFjdGlvbi5cbiAgICAvLyAtMSBpbmRpY2F0ZXMgdGhhdCB0aGUgYmxvY2sgaXMgbm90IGluIHRoZSBhbnN3ZXIuXG4gICAgLy8gZS5nLiBbLTEsIDBdIE1lYW5zIGEgYmxvY2sgaXMgKmFkZGVkKiB0byB0aGUgYW5zd2VyIHRvIHRoZSAqYmVnaW5uaW5nKjtcbiAgICAvLyAgICAgIFsyLCAtMV0gbWVhbnMgYSBibG9jayBhdCBpbmRleCAyIGlzICpyZW1vdmVkKiBmcm9tIHRoZSBhbnN3ZXI7XG4gICAgLy8gICAgICBbMSwgMl0gbWVhbnMgdGhlIG1vdmVkIGJsb2NrIHByZXZpb3VzbHkgaGFkIGFuIGluZGV4IG9mIDEuIEFmdGVyIG1vdmluZyBpdCwgaXRzIGluZGV4IGJlY29tZXMgMi5cbiAgICAvLyAqIE5vdGUxOiBJIHJlY29nbml6ZSBpdCBpcyBub3QgaWRlYWwgdG8gc3RvcmUgaW4gYSBsaXN0LCBidXQgdHVwbGVzIGFyZSBub3QgZGVmaW5lZCBpbiBKU09OLlxuICAgIC8vICogTm90ZTI6IFRoaXMgaW5wdXQgZXZlbnQgZG9lcyBub3QgY2FwdHVyZSB0aGUgbW92ZW1lbnQgaW4gdGhlIFwic291cmNlXCIgYmxvY2tzLlxuICAgIHBvc2l0aW9uOiBbbnVtYmVyLCBudW1iZXJdO1xuICAgIC8vIFRoZSBmaW5hbCBhbnN3ZXIgKmFmdGVyKiB0aGUgaW5wdXQgYWN0aW9uLlxuICAgIGFuc3dlcjogQXJyYXk8c3RyaW5nPjtcbiAgfTtcblxuICBleHBvcnQgdHlwZSBUb29sdGlwID0ge1xuICAgIHR5cGU6IFwidG9vbHRpcFwiO1xuICAgIGJsb2NrOiBzdHJpbmc7XG4gICAgdG9vbHRpcDogc3RyaW5nO1xuICAgIHNob3c6IGJvb2xlYW47IC8vIHRydWUgaWYgc2hvd2luZyB0aGUgdG9vbHRpcCwgZmFsc2UgaWYgaGlkaW5nXG4gIH07XG5cbiAgZXhwb3J0IHR5cGUgUmVzZXQgPSB7XG4gICAgdHlwZTogXCJyZXNldFwiO1xuICB9O1xuXG4gIGV4cG9ydCB0eXBlIFJlc3RvcmVBbnN3ZXIgPSB7XG4gICAgdHlwZTogXCJyZXN0b3JlXCI7XG4gICAgYW5zd2VyOiBBcnJheTxzdHJpbmc+O1xuICB9O1xufVxuIiwiaW1wb3J0IFNvcnRhYmxlIGZyb20gXCJzb3J0YWJsZWpzXCI7XG5pbXBvcnQgeyBNaWNyb1BhcnNvbnNFdmVudCB9IGZyb20gXCIuL0xvZ2dpbmdFdmVudHNcIjtcbmltcG9ydCBobGpzIGZyb20gXCJoaWdobGlnaHQuanMvbGliL2NvcmVcIjtcbmltcG9ydCB7IHQgfSBmcm9tIFwiLi4vLi4vLi4vY29tbW9uL2pzL3JzaTE4bi5qc1wiO1xuaW1wb3J0IHsgZ2V0QWNjZXNzaWJsZUVsZW1lbnRUZXh0IH0gZnJvbSBcIi4uLy4uLy4uL2NvbW1vbi9qcy9tYXRoamF4LWExMXkuanNcIjtcblxuZGVjbGFyZSBjbGFzcyBNaWNyb1BhcnNvbnMge1xuICBsb2dFdmVudChldmVudDogYW55KTogdm9pZDtcbiAgcHVibGljIHRlbXBvcmFyeUlucHV0RXZlbnQ6IGFueTtcbiAgcHVibGljIHRvb2xOdW1iZXI6IG51bWJlcjtcbiAgcHVibGljIGxhbmd1YWdlOiBzdHJpbmc7XG4gIHB1YmxpYyBobGpzTGFuZ3VhZ2U6IHN0cmluZyB8IHVuZGVmaW5lZDtcbn1cblxuZXhwb3J0IGNsYXNzIFBhcnNvbnNJbnB1dCBpbXBsZW1lbnRzIElQYXJzb25zSW5wdXQge1xuICAvLyBUaGUgaW5wdXQgZWxlbWVudFxuICBwdWJsaWMgZWw6IEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIF9kcm9wQXJlYTogSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgX2RyYWdBcmVhOiBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBfZHJvcFNvcnRhYmxlOiBTb3J0YWJsZSB8IG51bGw7XG4gIHByaXZhdGUgX2RyYWdTb3J0YWJsZTogU29ydGFibGUgfCBudWxsO1xuICBwdWJsaWMgcGFyZW50RWxlbWVudDogTWljcm9QYXJzb25zO1xuICBwcml2YXRlIF9wcmV2UG9zaXRpb246IG51bWJlcjtcbiAgcHVibGljIHJldXNhYmxlOiBib29sZWFuO1xuICBwcml2YXRlIHJhbmRvbWl6ZTogYm9vbGVhbjtcbiAgcHJpdmF0ZSBzdG9yZWRTb3VyY2VCbG9ja3M6IEFycmF5PHN0cmluZz47XG4gIHByaXZhdGUgc3RvcmVkU291cmNlQmxvY2tFeHBsYW5hdGlvbnM6IEFycmF5PHN0cmluZz4gfCBudWxsO1xuICBwcml2YXRlIGJsb2NrT3JkZXI6IEFycmF5PG51bWJlcj47XG4gIHByaXZhdGUgaGxqc0xhbmd1YWdlOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIHByaXZhdGUgX2xpdmVSZWdpb246IEhUTUxEaXZFbGVtZW50O1xuXG4gIHByaXZhdGUgX2FjdGl2ZUJsb2NrOiBIVE1MRGl2RWxlbWVudCB8IG51bGw7XG4gIHByaXZhdGUgX2tleWJvYXJkRW50cnlIaW50OiBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBfa2V5Ym9hcmRBcHBsaWNhdGlvbjogSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgX2tleWJvYXJkSW5wdXRBY3RpdmU6IGJvb2xlYW47XG4gIHByaXZhdGUgX2tleWJvYXJkSW5zdHJ1Y3Rpb25zOiBIVE1MU3BhbkVsZW1lbnQ7XG4gIHByaXZhdGUgX25leHRCbG9ja0lkOiBudW1iZXI7XG4gIC8vIGlmIHRoZSBpbnB1dCBoYXMgYmVlbiBpbml0aWFsaXplZCBvbmNlXG4gIHByaXZhdGUgaW5pdGlhbGl6ZWQ6IGJvb2xlYW47XG4gIGNvbnN0cnVjdG9yKFxuICAgIHBhcmVudEVsZW1lbnQ6IE1pY3JvUGFyc29ucyxcbiAgICByZXVzYWJsZTogYm9vbGVhbixcbiAgICByYW5kb21pemU6IGJvb2xlYW4sXG4gICkge1xuICAgIHRoaXMuZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIHRoaXMuZWwuY2xhc3NMaXN0LmFkZChcImhwYXJzb25zLWlucHV0XCIpO1xuXG4gICAgdGhpcy5wYXJlbnRFbGVtZW50ID0gcGFyZW50RWxlbWVudDtcblxuICAgIHRoaXMuZWwuaWQgPVxuICAgICAgXCJocGFyc29uc3Rvb2wtXCIgKyB0aGlzLnBhcmVudEVsZW1lbnQudG9vbE51bWJlciArIFwiLXBhcnNvbnMtaW5wdXRcIjtcblxuICAgIHRoaXMuX2tleWJvYXJkRW50cnlIaW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICB0aGlzLl9rZXlib2FyZEVudHJ5SGludC5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwidG9vbHRpcFwiKTtcbiAgICB0aGlzLl9rZXlib2FyZEVudHJ5SGludC5jbGFzc0xpc3QuYWRkKFwiaHBhcnNvbnMtdGlwXCIpO1xuICAgIHRoaXMuX2tleWJvYXJkRW50cnlIaW50LnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcbiAgICB0aGlzLmVsLmFwcGVuZENoaWxkKHRoaXMuX2tleWJvYXJkRW50cnlIaW50KTtcblxuICAgIGNvbnN0IGRyYWdUaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIGRyYWdUaXAuaW5uZXJUZXh0ID0gdChcIm1zZ19ocGFyc29uc19kcmFnX2Jsb2Nrc19jb2RlXCIpO1xuICAgIGRyYWdUaXAuY2xhc3NMaXN0LmFkZChcImhwYXJzb25zLWRyYWctdGlwXCIpO1xuICAgIGRyYWdUaXAuY2xhc3NMaXN0LmFkZChcImhwYXJzb25zLXRpcFwiKTtcbiAgICB0aGlzLmVsLmFwcGVuZChkcmFnVGlwKTtcblxuICAgIHRoaXMuX2RyYWdBcmVhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICB0aGlzLmVsLmFwcGVuZENoaWxkKHRoaXMuX2RyYWdBcmVhKTtcbiAgICB0aGlzLl9kcmFnQXJlYS5jbGFzc0xpc3QuYWRkKFwiZHJhZy1hcmVhXCIpO1xuICAgIHRoaXMuX2RyYWdBcmVhLnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJsaXN0Ym94XCIpO1xuICAgIHRoaXMuX2RyYWdBcmVhLnNldEF0dHJpYnV0ZShcbiAgICAgIFwiYXJpYS1sYWJlbFwiLFxuICAgICAgdChcIm1zZ19ocGFyc29uc19hdmFpbGFibGVfYmxvY2tzXCIpLFxuICAgICk7XG5cbiAgICBjb25zdCBkcm9wVGlwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICBkcm9wVGlwLmlubmVyVGV4dCA9IHQoXCJtc2dfaHBhcnNvbnNfZHJvcF9ibG9ja3NfY29kZVwiKTtcbiAgICBkcm9wVGlwLmNsYXNzTGlzdC5hZGQoXCJocGFyc29ucy1kcm9wLXRpcFwiKTtcbiAgICBkcm9wVGlwLmNsYXNzTGlzdC5hZGQoXCJocGFyc29ucy10aXBcIik7XG4gICAgdGhpcy5lbC5hcHBlbmQoZHJvcFRpcCk7XG5cbiAgICB0aGlzLl9kcm9wQXJlYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgdGhpcy5lbC5hcHBlbmRDaGlsZCh0aGlzLl9kcm9wQXJlYSk7XG4gICAgdGhpcy5fZHJvcEFyZWEuY2xhc3NMaXN0LmFkZChcImRyb3AtYXJlYVwiKTtcbiAgICB0aGlzLl9kcm9wQXJlYS5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwibGlzdGJveFwiKTtcbiAgICB0aGlzLl9kcm9wQXJlYS5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIHQoXCJtc2dfaHBhcnNvbnNfYW5zd2VyX2FyZWFcIikpO1xuICAgIHRoaXMuX3ByZXZQb3NpdGlvbiA9IC0xO1xuXG4gICAgLy8gVmlzdWFsbHktaGlkZGVuIGxpdmUgcmVnaW9uIGZvciBzY3JlZW4tcmVhZGVyIGFubm91bmNlbWVudHNcbiAgICB0aGlzLl9saXZlUmVnaW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICB0aGlzLl9saXZlUmVnaW9uLnNldEF0dHJpYnV0ZShcImFyaWEtbGl2ZVwiLCBcInBvbGl0ZVwiKTtcbiAgICB0aGlzLl9saXZlUmVnaW9uLnNldEF0dHJpYnV0ZShcImFyaWEtYXRvbWljXCIsIFwidHJ1ZVwiKTtcbiAgICB0aGlzLl9saXZlUmVnaW9uLmNsYXNzTGlzdC5hZGQoXCJ2aXN1YWxseWhpZGRlblwiKTtcbiAgICB0aGlzLmVsLmFwcGVuZENoaWxkKHRoaXMuX2xpdmVSZWdpb24pO1xuXG5cbiAgICB0aGlzLl9hY3RpdmVCbG9jayA9IG51bGw7XG4gICAgdGhpcy5fa2V5Ym9hcmRJbnB1dEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuX25leHRCbG9ja0lkID0gMDtcbiAgICB0aGlzLl9rZXlib2FyZEluc3RydWN0aW9ucyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgIHRoaXMuX2tleWJvYXJkSW5zdHJ1Y3Rpb25zLmlkID0gYCR7dGhpcy5lbC5pZH0ta2V5Ym9hcmQtaW5zdHJ1Y3Rpb25zYDtcbiAgICB0aGlzLl9rZXlib2FyZEluc3RydWN0aW9ucy5jbGFzc0xpc3QuYWRkKFwidmlzdWFsbHloaWRkZW5cIik7XG4gICAgdGhpcy5fa2V5Ym9hcmRJbnN0cnVjdGlvbnMudGV4dENvbnRlbnQgPVxuICAgICAgdChcIm1zZ19ocGFyc29uc19rZXlib2FyZF9pZGxlX2luc3RydWN0aW9uc1wiKTtcbiAgICB0aGlzLmVsLmFwcGVuZENoaWxkKHRoaXMuX2tleWJvYXJkSW5zdHJ1Y3Rpb25zKTtcbiAgICB0aGlzLl9rZXlib2FyZEFwcGxpY2F0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICB0aGlzLl9rZXlib2FyZEFwcGxpY2F0aW9uLmNsYXNzTGlzdC5hZGQoXCJocGFyc29ucy1rZXlib2FyZC1hcHBsaWNhdGlvblwiKTtcbiAgICB0aGlzLl9rZXlib2FyZEFwcGxpY2F0aW9uLnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJhcHBsaWNhdGlvblwiKTtcbiAgICB0aGlzLl9rZXlib2FyZEFwcGxpY2F0aW9uLnRhYkluZGV4ID0gLTE7XG4gICAgdGhpcy5fa2V5Ym9hcmRBcHBsaWNhdGlvbi5hZGRFdmVudExpc3RlbmVyKFwiYmx1clwiLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5fa2V5Ym9hcmRJbnB1dEFjdGl2ZSkge1xuICAgICAgICB0aGlzLl9leGl0S2V5Ym9hcmRNb3ZlbWVudCgpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuZWwuYXBwZW5kQ2hpbGQodGhpcy5fa2V5Ym9hcmRBcHBsaWNhdGlvbik7XG4gICAgdGhpcy5lbC50YWJJbmRleCA9IDA7XG4gICAgdGhpcy5lbC5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwiYnV0dG9uXCIpO1xuICAgIHRoaXMuZWwuc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCB0KFwibXNnX3BhcnNvbl9rZXlib2FyZF9lbnRyeV9sYWJlbFwiKSk7XG4gICAgdGhpcy5lbC5zZXRBdHRyaWJ1dGUoXCJhcmlhLWRlc2NyaWJlZGJ5XCIsIHRoaXMuX2tleWJvYXJkSW5zdHJ1Y3Rpb25zLmlkKTtcbiAgICB0aGlzLnN0b3JlZFNvdXJjZUJsb2NrcyA9IFtdO1xuICAgIHRoaXMuYmxvY2tPcmRlciA9IFtdO1xuICAgIHRoaXMuc3RvcmVkU291cmNlQmxvY2tFeHBsYW5hdGlvbnMgPSBudWxsO1xuXG4gICAgdGhpcy5yZXVzYWJsZSA9IHJldXNhYmxlO1xuICAgIHRoaXMucmFuZG9taXplID0gcmFuZG9taXplO1xuXG4gICAgdGhpcy5fZHJhZ1NvcnRhYmxlID0gbnVsbDtcbiAgICB0aGlzLl9kcm9wU29ydGFibGUgPSBudWxsO1xuICAgIHRoaXMuX2luaXRTb3J0YWJsZSgpO1xuICAgIHRoaXMuX3NldHVwS2V5Ym9hcmROYXYoKTtcblxuICAgIHRoaXMuaW5pdGlhbGl6ZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRUZXh0ID0gKGFkZFNwYWNlOiBib29sZWFuKTogc3RyaW5nID0+IHtcbiAgICBsZXQgcmV0ID0gXCJcIjtcbiAgICBpZiAodGhpcy5fZHJvcEFyZWEuaGFzQ2hpbGROb2RlcygpKSB7XG4gICAgICBsZXQgZWwgPSB0aGlzLl9kcm9wQXJlYS5maXJzdENoaWxkIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgcmV0ICs9IHRoaXMuX2dldFRleHRGcm9tQmxvY2soZWwpO1xuICAgICAgd2hpbGUgKGVsLm5leHRTaWJsaW5nKSB7XG4gICAgICAgIGVsID0gZWwubmV4dFNpYmxpbmcgYXMgSFRNTERpdkVsZW1lbnQ7XG4gICAgICAgIHJldCArPSBhZGRTcGFjZSA/IFwiIFwiIDogXCJcIjtcbiAgICAgICAgcmV0ICs9IHRoaXMuX2dldFRleHRGcm9tQmxvY2soZWwpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJldDtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIHJldDtcbiAgICB9XG4gIH07XG5cbiAgcHVibGljIGdldEJsb2NrSW5kaWNlcyA9ICgpOiBudW1iZXJbXSA9PiB7XG4gICAgY29uc3QgYmxvY2tzID0gdGhpcy5fZHJvcEFyZWEucXVlcnlTZWxlY3RvckFsbChcIi5wYXJzb25zLWJsb2NrXCIpO1xuICAgIHJldHVybiBBcnJheS5mcm9tKGJsb2NrcykubWFwKChibG9jaykgPT5cbiAgICAgIHBhcnNlSW50KChibG9jayBhcyBIVE1MRGl2RWxlbWVudCkuZGF0YXNldC5pbmRleCB8fCBcIi0xXCIpLFxuICAgICk7XG4gIH07XG5cbiAgLy8gZ2V0dGluZyB0aGUgY29kZSBmcm9tIG9uZSBibG9jaywgYW5kIGlnbm9yZSB0b29sdGlwIHRleHRcbiAgcHJpdmF0ZSBfZ2V0VGV4dEZyb21CbG9jayA9IChibG9jazogSFRNTERpdkVsZW1lbnQpOiBzdHJpbmcgPT4ge1xuICAgIGlmICh0aGlzLnBhcmVudEVsZW1lbnQubGFuZ3VhZ2UgPT0gXCJyYXdcIikge1xuICAgICAgcmV0dXJuIGJsb2NrLmlubmVySFRNTDtcbiAgICB9XG4gICAgaWYgKCFibG9jay5sYXN0Q2hpbGQgfHwgYmxvY2subGFzdENoaWxkLm5vZGVUeXBlICE9IE5vZGUuRUxFTUVOVF9OT0RFKSB7XG4gICAgICByZXR1cm4gYmxvY2sudGV4dENvbnRlbnQgfHwgXCJcIjtcbiAgICB9XG4gICAgY29uc3QgdG9vbHRpcExlbmd0aCA9IChcbiAgICAgIGJsb2NrLmxhc3RDaGlsZCBhcyBIVE1MRGl2RWxlbWVudFxuICAgICkuY2xhc3NMaXN0LmNvbnRhaW5zKFwicGFyc29ucy10b29sdGlwXCIpXG4gICAgICA/IChibG9jay5sYXN0Q2hpbGQgYXMgSFRNTERpdkVsZW1lbnQpLnRleHRDb250ZW50Py5sZW5ndGggfHwgMFxuICAgICAgOiAwO1xuICAgIGlmICh0b29sdGlwTGVuZ3RoID4gMCkge1xuICAgICAgcmV0dXJuIChibG9jay50ZXh0Q29udGVudCB8fCBcIlwiKS5zbGljZSgwLCAtdG9vbHRpcExlbmd0aCk7XG4gICAgfVxuICAgIHJldHVybiBibG9jay50ZXh0Q29udGVudCB8fCBcIlwiO1xuICB9O1xuXG4gIHByaXZhdGUgX2dldEFjY2Vzc2libGVCbG9ja1RleHQgPSAoYmxvY2s6IEhUTUxEaXZFbGVtZW50KTogc3RyaW5nID0+IHtcbiAgICBjb25zdCBhY2Nlc3NpYmxlQmxvY2sgPSBibG9jay5jbG9uZU5vZGUodHJ1ZSkgYXMgSFRNTERpdkVsZW1lbnQ7XG4gICAgYWNjZXNzaWJsZUJsb2NrXG4gICAgICAucXVlcnlTZWxlY3RvckFsbChcIi5wYXJzb25zLXRvb2x0aXBcIilcbiAgICAgIC5mb3JFYWNoKCh0b29sdGlwKSA9PiB0b29sdGlwLnJlbW92ZSgpKTtcbiAgICByZXR1cm4gZ2V0QWNjZXNzaWJsZUVsZW1lbnRUZXh0KGFjY2Vzc2libGVCbG9jayk7XG4gIH07XG5cbiAgLy8gRHVyc3RlbmZlbGQgc2h1ZmZsZVxuICBwcml2YXRlIHNodWZmbGVBcnJheShhcnJheTogQXJyYXk8YW55Pikge1xuICAgIGZvciAobGV0IGkgPSBhcnJheS5sZW5ndGggLSAxOyBpID4gMDsgaS0tKSB7XG4gICAgICBsZXQgaiA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChpICsgMSkpO1xuICAgICAgbGV0IHRlbXAgPSBhcnJheVtpXTtcbiAgICAgIGFycmF5W2ldID0gYXJyYXlbal07XG4gICAgICBhcnJheVtqXSA9IHRlbXA7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFNvdXJjZUJsb2NrcyA9IChcbiAgICBkYXRhOiBBcnJheTxzdHJpbmc+LFxuICAgIHRvb2x0aXBzOiBBcnJheTxzdHJpbmc+IHwgbnVsbCxcbiAgKTogdm9pZCA9PiB7XG4gICAgdGhpcy5ibG9ja09yZGVyID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBkYXRhLmxlbmd0aDsgKytpKSB7XG4gICAgICB0aGlzLmJsb2NrT3JkZXIucHVzaChpKTtcbiAgICB9XG5cbiAgICAvLyBzaHVmZmxlIHNvdXJjZSBibG9ja3MgaWYgcmFuZG9taXplXG4gICAgaWYgKHRoaXMucmFuZG9taXplKSB7XG4gICAgICBsZXQgb3JpZ2luYWxPcmRlciA9IEpTT04uc3RyaW5naWZ5KHRoaXMuYmxvY2tPcmRlcik7XG4gICAgICB0aGlzLnNodWZmbGVBcnJheSh0aGlzLmJsb2NrT3JkZXIpO1xuICAgICAgd2hpbGUgKEpTT04uc3RyaW5naWZ5KHRoaXMuYmxvY2tPcmRlcikgPT0gb3JpZ2luYWxPcmRlcikge1xuICAgICAgICB0aGlzLnNodWZmbGVBcnJheSh0aGlzLmJsb2NrT3JkZXIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3RvcmVkU291cmNlQmxvY2tzID0gZGF0YTtcbiAgICB0aGlzLnN0b3JlZFNvdXJjZUJsb2NrRXhwbGFuYXRpb25zID0gdG9vbHRpcHM7XG4gICAgdGhpcy5fcmVzZXRJbnB1dCgpO1xuICB9O1xuXG4gIC8vIFRPRE86IG5vdCBlZmZpY2llbnQgZW5vdWdoLiBzaG91bGQgbm90IG5lZWQgdG8gY3JlYXRlIG5ldyBlbGVtZW50czsgc2ltcGx5IHNvcnRpbmcgdGhlbSBzaG91bGQgYmUgZ29vZC5cbiAgcHJpdmF0ZSBfcmVzZXRJbnB1dCA9ICgpOiB2b2lkID0+IHtcbiAgICAvLyBjbGVhcmluZyBwcmV2aW91cyBibG9ja3NcbiAgICB3aGlsZSAodGhpcy5fZHJhZ0FyZWEuZmlyc3RDaGlsZCkge1xuICAgICAgdGhpcy5fZHJhZ0FyZWEucmVtb3ZlQ2hpbGQodGhpcy5fZHJhZ0FyZWEuZmlyc3RDaGlsZCk7XG4gICAgfVxuICAgIHdoaWxlICh0aGlzLl9kcm9wQXJlYS5maXJzdENoaWxkKSB7XG4gICAgICB0aGlzLl9kcm9wQXJlYS5yZW1vdmVDaGlsZCh0aGlzLl9kcm9wQXJlYS5maXJzdENoaWxkKTtcbiAgICB9XG5cbiAgICAvLyBhZGQgbmV3IGJsb2Nrc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5ibG9ja09yZGVyLmxlbmd0aDsgKytpKSB7XG4gICAgICBjb25zdCBuZXdCbG9jayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICBuZXdCbG9jay5kYXRhc2V0LmluZGV4ID0gdGhpcy5ibG9ja09yZGVyW2ldLnRvU3RyaW5nKCk7XG4gICAgICB0aGlzLl9kcmFnQXJlYS5hcHBlbmRDaGlsZChuZXdCbG9jayk7XG4gICAgICBpZiAodGhpcy5zdG9yZWRTb3VyY2VCbG9ja3NbdGhpcy5ibG9ja09yZGVyW2ldXSA9PT0gXCIgXCIpIHtcbiAgICAgICAgbmV3QmxvY2suaW5uZXJIVE1MID0gXCImbmJzcDtcIjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmICh0aGlzLnBhcmVudEVsZW1lbnQuaGxqc0xhbmd1YWdlKSB7XG4gICAgICAgICAgbmV3QmxvY2suaW5uZXJIVE1MID0gaGxqcy5oaWdobGlnaHQoXG4gICAgICAgICAgICB0aGlzLnN0b3JlZFNvdXJjZUJsb2Nrc1t0aGlzLmJsb2NrT3JkZXJbaV1dLFxuICAgICAgICAgICAgeyBsYW5ndWFnZTogdGhpcy5wYXJlbnRFbGVtZW50LmhsanNMYW5ndWFnZSwgaWdub3JlSWxsZWdhbHM6IHRydWUgfSxcbiAgICAgICAgICApLnZhbHVlO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMucGFyZW50RWxlbWVudC5sYW5ndWFnZSA9PSBcInJhd1wiKSB7XG4gICAgICAgICAgbmV3QmxvY2suaW5uZXJIVE1MID0gdGhpcy5zdG9yZWRTb3VyY2VCbG9ja3NbdGhpcy5ibG9ja09yZGVyW2ldXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBuZXdCbG9jay5pbm5lclRleHQgPSB0aGlzLnN0b3JlZFNvdXJjZUJsb2Nrc1t0aGlzLmJsb2NrT3JkZXJbaV1dO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBuZXdCbG9jay5zdHlsZS5kaXNwbGF5ID0gXCJpbmxpbmUtYmxvY2tcIjtcbiAgICAgIG5ld0Jsb2NrLmNsYXNzTGlzdC5hZGQoXCJwYXJzb25zLWJsb2NrXCIpO1xuICAgICAgbmV3QmxvY2sub25jbGljayA9IChldikgPT4ge1xuICAgICAgICB0aGlzLl9vbkJsb2NrQ2xpY2tlZChuZXdCbG9jaywgZXYpO1xuICAgICAgfTtcbiAgICAgIC8vIGNyZWF0aW5nIHRvb2x0aXBcbiAgICAgIGlmIChcbiAgICAgICAgdGhpcy5zdG9yZWRTb3VyY2VCbG9ja0V4cGxhbmF0aW9ucyAmJlxuICAgICAgICB0aGlzLnN0b3JlZFNvdXJjZUJsb2NrRXhwbGFuYXRpb25zW3RoaXMuYmxvY2tPcmRlcltpXV1cbiAgICAgICkge1xuICAgICAgICBjb25zdCB0b29sdGlwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdG9vbHRpcC5pbm5lclRleHQgPVxuICAgICAgICAgIHRoaXMuc3RvcmVkU291cmNlQmxvY2tFeHBsYW5hdGlvbnNbdGhpcy5ibG9ja09yZGVyW2ldXTtcbiAgICAgICAgdG9vbHRpcC5jbGFzc0xpc3QuYWRkKFwicGFyc29ucy10b29sdGlwXCIpO1xuICAgICAgICBuZXdCbG9jay5hcHBlbmRDaGlsZCh0b29sdGlwKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLl91cGRhdGVCbG9ja0FyaWEoKTtcbiAgfTtcblxuICBwcml2YXRlIF9vbkJsb2NrQ2xpY2tlZCA9IChibG9jazogTm9kZSwgZXY6IEV2ZW50KTogdm9pZCA9PiB7XG4gICAgY29uc3QgYmxvY2tUZXh0ID0gdGhpcy5fZ2V0VGV4dEZyb21CbG9jayhibG9jayBhcyBIVE1MRGl2RWxlbWVudCkudHJpbSgpO1xuICAgIGxldCBmb2N1c2VkQmxvY2sgPSBibG9jayBhcyBIVE1MRGl2RWxlbWVudDtcbiAgICBpZiAoYmxvY2sucGFyZW50RWxlbWVudCA9PSB0aGlzLl9kcmFnQXJlYSkge1xuICAgICAgbGV0IGVuZFBvc2l0aW9uO1xuICAgICAgaWYgKHRoaXMucmV1c2FibGUpIHtcbiAgICAgICAgY29uc3QgYmxvY2tDb3B5ID0gYmxvY2suY2xvbmVOb2RlKHRydWUpIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgICBibG9ja0NvcHkub25jbGljayA9IChldikgPT4gdGhpcy5fb25CbG9ja0NsaWNrZWQoYmxvY2tDb3B5LCBldik7XG4gICAgICAgIHRoaXMuX2Ryb3BBcmVhLmFwcGVuZENoaWxkKGJsb2NrQ29weSk7XG4gICAgICAgIGVuZFBvc2l0aW9uID0gdGhpcy5fZ2V0QmxvY2tQb3NpdGlvbihibG9ja0NvcHkpO1xuICAgICAgICBmb2N1c2VkQmxvY2sgPSBibG9ja0NvcHk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLl9kcm9wQXJlYS5hcHBlbmRDaGlsZChibG9jayk7XG4gICAgICAgIGVuZFBvc2l0aW9uID0gdGhpcy5fZ2V0QmxvY2tQb3NpdGlvbihibG9jayk7XG4gICAgICB9XG4gICAgICBjb25zdCBpbnB1dEV2ZW50OiBNaWNyb1BhcnNvbnNFdmVudC5JbnB1dCA9IHtcbiAgICAgICAgdHlwZTogXCJpbnB1dFwiLFxuICAgICAgICBhY3Rpb246IE1pY3JvUGFyc29uc0V2ZW50LklucHV0QWN0aW9uLkFERCxcbiAgICAgICAgcG9zaXRpb246IFstMSwgZW5kUG9zaXRpb25dLFxuICAgICAgICBhbnN3ZXI6IHRoaXMuX2dldFRleHRBcnJheSgpLFxuICAgICAgfTtcbiAgICAgIGlmIChldi5pc1RydXN0ZWQpIHtcbiAgICAgICAgLy8gaWYgZmFsc2U6IGNvdWxkIGJlIHRyaWdnZXJlZCBieSByZXN0b3JlQW5zd2VyLlxuICAgICAgICB0aGlzLnBhcmVudEVsZW1lbnQubG9nRXZlbnQoaW5wdXRFdmVudCk7XG4gICAgICB9XG4gICAgICB0aGlzLl91cGRhdGVCbG9ja0FyaWEoKTtcbiAgICAgIHRoaXMuX3JlZm9jdXNNb3ZlZEJsb2NrKGZvY3VzZWRCbG9jayk7XG4gICAgICB0aGlzLl9hbm5vdW5jZShcbiAgICAgICAgdChcIm1zZ19ocGFyc29uc19ibG9ja19tb3ZlZF90b19hbnN3ZXJcIiwgYmxvY2tUZXh0KSxcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHN0YXJ0UG9zaXRpb24gPSB0aGlzLl9nZXRCbG9ja1Bvc2l0aW9uKGJsb2NrKTtcbiAgICAgIGlmICh0aGlzLnJldXNhYmxlKSB7XG4gICAgICAgIHRoaXMuX2Ryb3BBcmVhLnJlbW92ZUNoaWxkKGJsb2NrKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuX2RyYWdBcmVhLmFwcGVuZENoaWxkKGJsb2NrKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnJldXNhYmxlKSB7XG4gICAgICAgIGZvY3VzZWRCbG9jayA9IHRoaXMuX2FsbEJsb2NrcygpLmZpbmQoXG4gICAgICAgICAgKHNvdXJjZUJsb2NrKSA9PiBzb3VyY2VCbG9jay5kYXRhc2V0LmluZGV4ID09PSBibG9jay5kYXRhc2V0LmluZGV4LFxuICAgICAgICApIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgfVxuICAgICAgY29uc3QgaW5wdXRFdmVudDogTWljcm9QYXJzb25zRXZlbnQuSW5wdXQgPSB7XG4gICAgICAgIHR5cGU6IFwiaW5wdXRcIixcbiAgICAgICAgYWN0aW9uOiBNaWNyb1BhcnNvbnNFdmVudC5JbnB1dEFjdGlvbi5SRU1PVkUsXG4gICAgICAgIHBvc2l0aW9uOiBbc3RhcnRQb3NpdGlvbiwgLTFdLFxuICAgICAgICBhbnN3ZXI6IHRoaXMuX2dldFRleHRBcnJheSgpLFxuICAgICAgfTtcbiAgICAgIHRoaXMucGFyZW50RWxlbWVudC5sb2dFdmVudChpbnB1dEV2ZW50KTtcbiAgICAgIHRoaXMuX3VwZGF0ZUJsb2NrQXJpYSgpO1xuICAgICAgdGhpcy5fcmVmb2N1c01vdmVkQmxvY2soZm9jdXNlZEJsb2NrKTtcbiAgICAgIHRoaXMuX2Fubm91bmNlKFxuICAgICAgICB0KFwibXNnX2hwYXJzb25zX2Jsb2NrX21vdmVkX3RvX2F2YWlsYWJsZVwiLCBibG9ja1RleHQpLFxuICAgICAgKTtcbiAgICB9XG4gIH07XG5cbiAgcHJpdmF0ZSBfaW5pdFNvcnRhYmxlID0gKCk6IHZvaWQgPT4ge1xuICAgIGlmICh0aGlzLnJldXNhYmxlKSB7XG4gICAgICB0aGlzLl9kcmFnU29ydGFibGUgPSBuZXcgU29ydGFibGUodGhpcy5fZHJhZ0FyZWEsIHtcbiAgICAgICAgZ3JvdXA6IHtcbiAgICAgICAgICBuYW1lOiBcInNoYXJlZFwiLFxuICAgICAgICAgIHB1bGw6IFwiY2xvbmVcIixcbiAgICAgICAgICBwdXQ6IGZhbHNlLFxuICAgICAgICB9LFxuICAgICAgICBzb3J0OiBmYWxzZSxcbiAgICAgICAgZGlyZWN0aW9uOiBcImhvcml6b250YWxcIixcbiAgICAgICAgYW5pbWF0aW9uOiAxNTAsXG4gICAgICAgIGRyYWdnYWJsZTogXCIucGFyc29ucy1ibG9ja1wiLFxuICAgICAgICBvbkNsb25lOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBjb25zdCBuZXdCbG9jayA9IGV2ZW50LmNsb25lO1xuICAgICAgICAgIG5ld0Jsb2NrLm9uY2xpY2sgPSAoZXYpID0+IHRoaXMuX29uQmxvY2tDbGlja2VkKG5ld0Jsb2NrLCBldik7XG4gICAgICAgIH0sXG4gICAgICB9KTtcblxuICAgICAgdGhpcy5fZHJvcFNvcnRhYmxlID0gbmV3IFNvcnRhYmxlKHRoaXMuX2Ryb3BBcmVhLCB7XG4gICAgICAgIGdyb3VwOiBcInNoYXJlZFwiLFxuICAgICAgICBkaXJlY3Rpb246IFwiaG9yaXpvbnRhbFwiLFxuICAgICAgICBhbmltYXRpb246IDE1MCxcbiAgICAgICAgZHJhZ2dhYmxlOiBcIi5wYXJzb25zLWJsb2NrXCIsXG4gICAgICAgIG9uQWRkOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBjb25zdCBpbnB1dEV2ZW50OiBNaWNyb1BhcnNvbnNFdmVudC5JbnB1dCA9IHtcbiAgICAgICAgICAgIHR5cGU6IFwiaW5wdXRcIixcbiAgICAgICAgICAgIGFjdGlvbjogTWljcm9QYXJzb25zRXZlbnQuSW5wdXRBY3Rpb24uQURELFxuICAgICAgICAgICAgcG9zaXRpb246IFstMSwgdGhpcy5fZ2V0QmxvY2tQb3NpdGlvbihldmVudC5pdGVtKV0sXG4gICAgICAgICAgICBhbnN3ZXI6IHRoaXMuX2dldFRleHRBcnJheSgpLFxuICAgICAgICAgIH07XG4gICAgICAgICAgdGhpcy5wYXJlbnRFbGVtZW50LmxvZ0V2ZW50KGlucHV0RXZlbnQpO1xuICAgICAgICAgIHRoaXMuX3VwZGF0ZUJsb2NrQXJpYSgpO1xuICAgICAgICB9LFxuICAgICAgICBvblN0YXJ0OiAoZXZlbnQpID0+IHtcbiAgICAgICAgICB0aGlzLl9wcmV2UG9zaXRpb24gPSB0aGlzLl9nZXRCbG9ja1Bvc2l0aW9uKGV2ZW50Lml0ZW0pO1xuICAgICAgICB9LFxuICAgICAgICBvbkVuZDogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgbGV0IGVuZHBvc2l0aW9uO1xuICAgICAgICAgIGxldCBhY3Rpb24gPSBNaWNyb1BhcnNvbnNFdmVudC5JbnB1dEFjdGlvbi5NT1ZFO1xuICAgICAgICAgIGNvbnN0IHVwcGVyYm91bmQgPSB0aGlzLl9kcm9wQXJlYS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS50b3A7XG4gICAgICAgICAgY29uc3QgbG93ZXJib3VuZCA9IHRoaXMuX2Ryb3BBcmVhLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmJvdHRvbTtcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAoZXZlbnQgYXMgYW55KS5vcmlnaW5hbEV2ZW50LmNsaWVudFkgPiBsb3dlcmJvdW5kIHx8XG4gICAgICAgICAgICAoZXZlbnQgYXMgYW55KS5vcmlnaW5hbEV2ZW50LmNsaWVudFkgPCB1cHBlcmJvdW5kXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICBjb25zdCBpdGVtID0gZXZlbnQuaXRlbSBhcyBIVE1MRWxlbWVudDtcbiAgICAgICAgICAgIGlmIChpdGVtLnBhcmVudE5vZGUpIHtcbiAgICAgICAgICAgICAgaXRlbS5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKGl0ZW0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZW5kcG9zaXRpb24gPSAtMTtcbiAgICAgICAgICAgIGFjdGlvbiA9IE1pY3JvUGFyc29uc0V2ZW50LklucHV0QWN0aW9uLlJFTU9WRTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZW5kcG9zaXRpb24gPSB0aGlzLl9nZXRCbG9ja1Bvc2l0aW9uKGV2ZW50Lml0ZW0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBpbnB1dEV2ZW50OiBNaWNyb1BhcnNvbnNFdmVudC5JbnB1dCA9IHtcbiAgICAgICAgICAgIHR5cGU6IFwiaW5wdXRcIixcbiAgICAgICAgICAgIGFjdGlvbjogYWN0aW9uLFxuICAgICAgICAgICAgcG9zaXRpb246IFt0aGlzLl9wcmV2UG9zaXRpb24sIGVuZHBvc2l0aW9uXSxcbiAgICAgICAgICAgIGFuc3dlcjogdGhpcy5fZ2V0VGV4dEFycmF5KCksXG4gICAgICAgICAgfTtcbiAgICAgICAgICB0aGlzLnBhcmVudEVsZW1lbnQubG9nRXZlbnQoaW5wdXRFdmVudCk7XG4gICAgICAgICAgdGhpcy5fdXBkYXRlQmxvY2tBcmlhKCk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5fZHJhZ1NvcnRhYmxlID0gbmV3IFNvcnRhYmxlKHRoaXMuX2RyYWdBcmVhLCB7XG4gICAgICAgIGdyb3VwOiB7XG4gICAgICAgICAgbmFtZTogXCJzaGFyZWRcIixcbiAgICAgICAgICAvLyBwdWxsOiAnY2xvbmUnLFxuICAgICAgICAgIC8vIHB1dDogZmFsc2VcbiAgICAgICAgfSxcbiAgICAgICAgLy8gc29ydDogZmFsc2UsXG4gICAgICAgIGRpcmVjdGlvbjogXCJob3Jpem9udGFsXCIsXG4gICAgICAgIGFuaW1hdGlvbjogMTUwLFxuICAgICAgICBkcmFnZ2FibGU6IFwiLnBhcnNvbnMtYmxvY2tcIixcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLl9kcm9wU29ydGFibGUgPSBuZXcgU29ydGFibGUodGhpcy5fZHJvcEFyZWEsIHtcbiAgICAgICAgZ3JvdXA6IFwic2hhcmVkXCIsXG4gICAgICAgIGRpcmVjdGlvbjogXCJob3Jpem9udGFsXCIsXG4gICAgICAgIGFuaW1hdGlvbjogMTUwLFxuICAgICAgICBkcmFnZ2FibGU6IFwiLnBhcnNvbnMtYmxvY2tcIixcbiAgICAgICAgb25BZGQ6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGlucHV0RXZlbnQ6IE1pY3JvUGFyc29uc0V2ZW50LklucHV0ID0ge1xuICAgICAgICAgICAgdHlwZTogXCJpbnB1dFwiLFxuICAgICAgICAgICAgYWN0aW9uOiBNaWNyb1BhcnNvbnNFdmVudC5JbnB1dEFjdGlvbi5BREQsXG4gICAgICAgICAgICBwb3NpdGlvbjogWy0xLCB0aGlzLl9nZXRCbG9ja1Bvc2l0aW9uKGV2ZW50Lml0ZW0pXSxcbiAgICAgICAgICAgIGFuc3dlcjogdGhpcy5fZ2V0VGV4dEFycmF5KCksXG4gICAgICAgICAgfTtcbiAgICAgICAgICB0aGlzLnBhcmVudEVsZW1lbnQubG9nRXZlbnQoaW5wdXRFdmVudCk7XG4gICAgICAgICAgdGhpcy5fdXBkYXRlQmxvY2tBcmlhKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uU3RhcnQ6IChldmVudCkgPT4ge1xuICAgICAgICAgIHRoaXMuX3ByZXZQb3NpdGlvbiA9IHRoaXMuX2dldEJsb2NrUG9zaXRpb24oZXZlbnQuaXRlbSk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uRW5kOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBsZXQgZW5kcG9zaXRpb24gPSB0aGlzLl9nZXRCbG9ja1Bvc2l0aW9uKGV2ZW50Lml0ZW0pO1xuICAgICAgICAgIGNvbnN0IGFjdGlvbiA9XG4gICAgICAgICAgICBlbmRwb3NpdGlvbiA9PSAtMVxuICAgICAgICAgICAgICA/IE1pY3JvUGFyc29uc0V2ZW50LklucHV0QWN0aW9uLlJFTU9WRVxuICAgICAgICAgICAgICA6IE1pY3JvUGFyc29uc0V2ZW50LklucHV0QWN0aW9uLk1PVkU7XG4gICAgICAgICAgY29uc3QgaW5wdXRFdmVudDogTWljcm9QYXJzb25zRXZlbnQuSW5wdXQgPSB7XG4gICAgICAgICAgICB0eXBlOiBcImlucHV0XCIsXG4gICAgICAgICAgICBhY3Rpb246IGFjdGlvbixcbiAgICAgICAgICAgIHBvc2l0aW9uOiBbdGhpcy5fcHJldlBvc2l0aW9uLCBlbmRwb3NpdGlvbl0sXG4gICAgICAgICAgICBhbnN3ZXI6IHRoaXMuX2dldFRleHRBcnJheSgpLFxuICAgICAgICAgIH07XG4gICAgICAgICAgdGhpcy5wYXJlbnRFbGVtZW50LmxvZ0V2ZW50KGlucHV0RXZlbnQpO1xuICAgICAgICAgIHRoaXMuX3VwZGF0ZUJsb2NrQXJpYSgpO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIHB1YmxpYyB1cGRhdGVUZXN0U3RhdHVzID0gKHJlc3VsdDogc3RyaW5nKTogdm9pZCA9PiB7XG4gICAgaWYgKHRoaXMuX2Ryb3BBcmVhLmNsYXNzTGlzdC5jb250YWlucyhyZXN1bHQpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLl9kcm9wQXJlYS5jbGFzc0xpc3QuY29udGFpbnMoXCJQYXNzXCIpKSB7XG4gICAgICB0aGlzLl9kcm9wQXJlYS5jbGFzc0xpc3QucmVtb3ZlKFwiUGFzc1wiKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuX2Ryb3BBcmVhLmNsYXNzTGlzdC5jb250YWlucyhcIkZhaWxcIikpIHtcbiAgICAgIHRoaXMuX2Ryb3BBcmVhLmNsYXNzTGlzdC5yZW1vdmUoXCJGYWlsXCIpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5fZHJvcEFyZWEuY2xhc3NMaXN0LmNvbnRhaW5zKFwiRXJyb3JcIikpIHtcbiAgICAgIHRoaXMuX2Ryb3BBcmVhLmNsYXNzTGlzdC5yZW1vdmUoXCJFcnJvclwiKTtcbiAgICB9XG4gICAgdGhpcy5fZHJvcEFyZWEuY2xhc3NMaXN0LmFkZChyZXN1bHQpO1xuICB9O1xuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIEFjY2Vzc2liaWxpdHkgaGVscGVyc1xuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gIC8qKiBTeW5jIGJsb2NrIHNlbWFudGljcyB3aGlsZSB0aGUgY29tYmluZWQga2V5Ym9hcmQgc3VyZmFjZSBvd25zIGZvY3VzLiAqL1xuICBwcml2YXRlIF91cGRhdGVCbG9ja0FyaWEgPSAoKTogdm9pZCA9PiB7XG4gICAgaWYgKHRoaXMuX2FjdGl2ZUJsb2NrICYmICF0aGlzLmVsLmNvbnRhaW5zKHRoaXMuX2FjdGl2ZUJsb2NrKSkge1xuICAgICAgdGhpcy5fYWN0aXZlQmxvY2sgPSBudWxsO1xuICAgIH1cbiAgICBjb25zdCBzZWVuSWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgY29uc3QgYXBwbHlUb0FyZWEgPSAoYXJlYTogSFRNTERpdkVsZW1lbnQsIGFyZWFOYW1lOiBzdHJpbmcpID0+IHtcbiAgICAgIGNvbnN0IGJsb2NrcyA9IEFycmF5LmZyb20oXG4gICAgICAgIGFyZWEucXVlcnlTZWxlY3RvckFsbDxIVE1MRGl2RWxlbWVudD4oXCIucGFyc29ucy1ibG9ja1wiKSxcbiAgICAgICk7XG4gICAgICBibG9ja3MuZm9yRWFjaCgoYmxvY2ssIGkpID0+IHtcbiAgICAgICAgaWYgKCFibG9jay5pZCB8fCBzZWVuSWRzLmhhcyhibG9jay5pZCkpIHtcbiAgICAgICAgICB0aGlzLl9uZXh0QmxvY2tJZCArPSAxO1xuICAgICAgICAgIGJsb2NrLmlkID0gYCR7dGhpcy5lbC5pZH0tYmxvY2stJHt0aGlzLl9uZXh0QmxvY2tJZH1gO1xuICAgICAgICB9XG4gICAgICAgIHNlZW5JZHMuYWRkKGJsb2NrLmlkKTtcbiAgICAgICAgYmxvY2suc2V0QXR0cmlidXRlKFwicm9sZVwiLCBcIm9wdGlvblwiKTtcbiAgICAgICAgYmxvY2suc2V0QXR0cmlidXRlKFxuICAgICAgICAgIFwiYXJpYS1sYWJlbFwiLFxuICAgICAgICAgIGAke3RoaXMuX2dldEFjY2Vzc2libGVCbG9ja1RleHQoYmxvY2spfSwgJHthcmVhTmFtZX0sIGl0ZW0gJHtpICsgMX0gb2YgJHtibG9ja3MubGVuZ3RofSR7YmxvY2suY2xhc3NMaXN0LmNvbnRhaW5zKFwiaW5jb3JyZWN0UG9zaXRpb25cIikgPyBcIiwgaW5jb3JyZWN0XCIgOiBcIlwifWAsXG4gICAgICAgICk7XG4gICAgICAgIGJsb2NrLnNldEF0dHJpYnV0ZShcbiAgICAgICAgICBcImFyaWEtc2VsZWN0ZWRcIixcbiAgICAgICAgICBTdHJpbmcoYmxvY2sgPT09IHRoaXMuX2FjdGl2ZUJsb2NrKSxcbiAgICAgICAgKTtcbiAgICAgICAgYmxvY2suc2V0QXR0cmlidXRlKFwidGFiaW5kZXhcIiwgXCItMVwiKTtcbiAgICAgIH0pO1xuICAgIH07XG4gICAgYXBwbHlUb0FyZWEodGhpcy5fZHJhZ0FyZWEsIFwiYXZhaWxhYmxlIGJsb2Nrc1wiKTtcbiAgICBhcHBseVRvQXJlYSh0aGlzLl9kcm9wQXJlYSwgXCJhbnN3ZXIgYXJlYVwiKTtcbiAgfTtcblxuICBwcml2YXRlIF9hbGxCbG9ja3MgPSAoKTogSFRNTERpdkVsZW1lbnRbXSA9PiBbXG4gICAgLi4udGhpcy5fZHJhZ0FyZWEucXVlcnlTZWxlY3RvckFsbDxIVE1MRGl2RWxlbWVudD4oXCIucGFyc29ucy1ibG9ja1wiKSxcbiAgICAuLi50aGlzLl9kcm9wQXJlYS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxEaXZFbGVtZW50PihcIi5wYXJzb25zLWJsb2NrXCIpLFxuICBdO1xuXG4gIHB1YmxpYyByZWZyZXNoQmxvY2tBcmlhID0gKCk6IHZvaWQgPT4ge1xuICAgIHRoaXMuX3VwZGF0ZUJsb2NrQXJpYSgpO1xuICB9O1xuXG4gIHByaXZhdGUgX2dldEtleWJvYXJkQmxvY2tMb2NhdGlvbiA9IChibG9jazogSFRNTERpdkVsZW1lbnQpOiBzdHJpbmcgPT4ge1xuICAgIGNvbnN0IGFyZWEgPVxuICAgICAgYmxvY2sucGFyZW50RWxlbWVudCA9PT0gdGhpcy5fZHJhZ0FyZWFcbiAgICAgICAgPyB0aGlzLl9kcmFnQXJlYVxuICAgICAgICA6IHRoaXMuX2Ryb3BBcmVhO1xuICAgIGNvbnN0IGJsb2NrcyA9IEFycmF5LmZyb20oXG4gICAgICBhcmVhLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTERpdkVsZW1lbnQ+KFwiLnBhcnNvbnMtYmxvY2tcIiksXG4gICAgKTtcbiAgICBjb25zdCBwb3NpdGlvbiA9IGJsb2Nrcy5pbmRleE9mKGJsb2NrKSArIDE7XG4gICAgcmV0dXJuIGFyZWEgPT09IHRoaXMuX2RyYWdBcmVhXG4gICAgICA/IHQoXCJtc2dfcGFyc29uX2tleWJvYXJkX3VucGxhY2VkX3Bvc2l0aW9uXCIsIHBvc2l0aW9uLCBibG9ja3MubGVuZ3RoKVxuICAgICAgOiB0KFwibXNnX3BhcnNvbl9rZXlib2FyZF9hbnN3ZXJfcG9zaXRpb25cIiwgcG9zaXRpb24sIGJsb2Nrcy5sZW5ndGgpO1xuICB9O1xuXG4gIHByaXZhdGUgX2VudGVyS2V5Ym9hcmROYXZpZ2F0aW9uTW9kZSA9IChcbiAgICBibG9jazogSFRNTERpdkVsZW1lbnQsXG4gICAgaW5jbHVkZUluc3RydWN0aW9ucyA9IGZhbHNlLFxuICApOiB2b2lkID0+IHtcbiAgICBjb25zdCBsYWJlbCA9IFtcbiAgICAgIHQoXCJtc2dfcGFyc29uX2tleWJvYXJkX3NlbGVjdGVkXCIsIHRoaXMuX2dldEFjY2Vzc2libGVCbG9ja1RleHQoYmxvY2spKSxcbiAgICBdO1xuICAgIGlmIChibG9jay5jbGFzc0xpc3QuY29udGFpbnMoXCJpbmNvcnJlY3RQb3NpdGlvblwiKSkge1xuICAgICAgbGFiZWwucHVzaCh0KFwibXNnX3BhcnNvbl9pbmNvcnJlY3RcIikpO1xuICAgIH1cbiAgICBsYWJlbC5wdXNoKHRoaXMuX2dldEtleWJvYXJkQmxvY2tMb2NhdGlvbihibG9jaykpO1xuICAgIHRoaXMuX2tleWJvYXJkQXBwbGljYXRpb24uc2V0QXR0cmlidXRlKFxuICAgICAgXCJhcmlhLWxhYmVsXCIsXG4gICAgICBpbmNsdWRlSW5zdHJ1Y3Rpb25zXG4gICAgICAgID8gYCR7dChcIm1zZ19wYXJzb25fa2V5Ym9hcmRfaW5zdHJ1Y3Rpb25zXCIpfSAke2xhYmVsLmpvaW4oXCIuIFwiKX1gXG4gICAgICAgIDogbGFiZWwuam9pbihcIi4gXCIpLFxuICAgICk7XG4gICAgdGhpcy5fa2V5Ym9hcmRBcHBsaWNhdGlvbi5mb2N1cygpO1xuICB9O1xuXG4gIHByaXZhdGUgX3NldEFjdGl2ZUJsb2NrID0gKFxuICAgIGJsb2NrOiBIVE1MRGl2RWxlbWVudCxcbiAgICBpbmNsdWRlSW5zdHJ1Y3Rpb25zID0gZmFsc2UsXG4gICk6IHZvaWQgPT4ge1xuICAgIHRoaXMuX2FjdGl2ZUJsb2NrID0gYmxvY2s7XG4gICAgdGhpcy5fdXBkYXRlQmxvY2tBcmlhKCk7XG4gICAgaWYgKHRoaXMuX2tleWJvYXJkSW5wdXRBY3RpdmUpIHtcbiAgICAgIHRoaXMuX2VudGVyS2V5Ym9hcmROYXZpZ2F0aW9uTW9kZShibG9jaywgaW5jbHVkZUluc3RydWN0aW9ucyk7XG4gICAgfVxuICB9O1xuXG4gIC8qKiBSZXN0b3JlIHRoZSBrZXlib2FyZCBzdXJmYWNlIGFmdGVyIGEgcG9pbnRlciBjbGljayBtb3ZlcyBhIGJsb2NrLiAqL1xuICBwcml2YXRlIF9yZWZvY3VzTW92ZWRCbG9jayA9IChibG9jazogSFRNTERpdkVsZW1lbnQpOiB2b2lkID0+IHtcbiAgICBpZiAoIXRoaXMuX2tleWJvYXJkSW5wdXRBY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLl9zZXRBY3RpdmVCbG9jayhibG9jayk7XG4gIH07XG5cbiAgcHJpdmF0ZSBfZW50ZXJLZXlib2FyZE1vdmVtZW50ID0gKCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IGJsb2NrcyA9IHRoaXMuX2FsbEJsb2NrcygpO1xuICAgIGlmIChibG9ja3MubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgdGhpcy5fa2V5Ym9hcmRJbnB1dEFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5faGlkZUtleWJvYXJkRW50cnlIaW50KCk7XG4gICAgdGhpcy5fa2V5Ym9hcmRJbnN0cnVjdGlvbnMudGV4dENvbnRlbnQgPVxuICAgICAgdChcIm1zZ19ocGFyc29uc19rZXlib2FyZF9pbnN0cnVjdGlvbnNcIik7XG4gICAgdGhpcy5fc2V0QWN0aXZlQmxvY2soYmxvY2tzWzBdLCB0cnVlKTtcbiAgICB0aGlzLl9hbm5vdW5jZSh0KFwibXNnX2hwYXJzb25zX21vdmluZ1wiLCB0aGlzLl9nZXRBY2Nlc3NpYmxlQmxvY2tUZXh0KGJsb2Nrc1swXSkpKTtcbiAgfTtcblxuICBwcml2YXRlIF9leGl0S2V5Ym9hcmRNb3ZlbWVudCA9IChyZXR1cm5Gb2N1c1RvRW50cnkgPSBmYWxzZSk6IHZvaWQgPT4ge1xuICAgIHRoaXMuX2tleWJvYXJkSW5wdXRBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLl9hY3RpdmVCbG9jayA9IG51bGw7XG4gICAgdGhpcy5fa2V5Ym9hcmRBcHBsaWNhdGlvbi5yZW1vdmVBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIpO1xuICAgIHRoaXMuZWwuc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCB0KFwibXNnX3BhcnNvbl9rZXlib2FyZF9lbnRyeV9sYWJlbFwiKSk7XG4gICAgdGhpcy5fa2V5Ym9hcmRJbnN0cnVjdGlvbnMudGV4dENvbnRlbnQgPVxuICAgICAgdChcIm1zZ19ocGFyc29uc19rZXlib2FyZF9pZGxlX2luc3RydWN0aW9uc1wiKTtcbiAgICB0aGlzLl91cGRhdGVCbG9ja0FyaWEoKTtcbiAgICB0aGlzLl9hbm5vdW5jZSh0KFwibXNnX2hwYXJzb25zX2tleWJvYXJkX2ZpbmlzaGVkXCIpKTtcbiAgICBpZiAocmV0dXJuRm9jdXNUb0VudHJ5KSB7XG4gICAgICB0aGlzLmVsLmZvY3VzKCk7XG4gICAgfVxuICB9O1xuXG4gIHByaXZhdGUgX21vdmVBY3RpdmVCbG9jayA9IChldjogS2V5Ym9hcmRFdmVudCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IGJsb2NrID0gdGhpcy5fYWN0aXZlQmxvY2s7XG4gICAgaWYgKCFibG9jaykgcmV0dXJuO1xuICAgIGNvbnN0IHdhc0luRHJhZ0FyZWEgPSBibG9jay5wYXJlbnRFbGVtZW50ID09PSB0aGlzLl9kcmFnQXJlYTtcbiAgICB0aGlzLl9vbkJsb2NrQ2xpY2tlZChibG9jaywgZXYpO1xuICAgIGNvbnN0IG1vdmVkQmxvY2sgPVxuICAgICAgd2FzSW5EcmFnQXJlYSAmJiB0aGlzLnJldXNhYmxlXG4gICAgICAgID8gKHRoaXMuX2Ryb3BBcmVhLmxhc3RFbGVtZW50Q2hpbGQgYXMgSFRNTERpdkVsZW1lbnQpXG4gICAgICAgIDogYmxvY2s7XG4gICAgdGhpcy5fc2V0QWN0aXZlQmxvY2sobW92ZWRCbG9jayk7XG4gIH07XG5cbiAgLyoqIEFubm91bmNlIGEgbWVzc2FnZSB0byBzY3JlZW4gcmVhZGVycyB2aWEgdGhlIGxpdmUgcmVnaW9uLiAqL1xuICBwcml2YXRlIF9hbm5vdW5jZSA9IChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkID0+IHtcbiAgICAvLyBDbGVhciBmaXJzdCBzbyByZXBlYXRlZCBpZGVudGljYWwgbWVzc2FnZXMgc3RpbGwgdHJpZ2dlciByZS1hbm5vdW5jZW1lbnRcbiAgICB0aGlzLl9saXZlUmVnaW9uLnRleHRDb250ZW50ID0gXCJcIjtcbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuX2xpdmVSZWdpb24udGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIH0sIDEwKTtcbiAgfTtcblxuICAvKiogVXNlIG9uZSBUYWIgc3RvcCBmb3IgYm90aCBibG9jayBhcmVhcyBhbmQgc2NvcGUgYXJyb3dzIHRvIG1vdmVtZW50IG1vZGUuICovXG4gIHByaXZhdGUgX3NldHVwS2V5Ym9hcmROYXYgPSAoKTogdm9pZCA9PiB7XG4gICAgdGhpcy5lbC5hZGRFdmVudExpc3RlbmVyKFwiZm9jdXNcIiwgKCkgPT4ge1xuICAgICAgaWYgKFxuICAgICAgICAhdGhpcy5fa2V5Ym9hcmRJbnB1dEFjdGl2ZSAmJlxuICAgICAgICB0aGlzLmVsLm1hdGNoZXMoXCI6Zm9jdXMtdmlzaWJsZVwiKVxuICAgICAgKSB7XG4gICAgICAgIHRoaXMuX3Nob3dLZXlib2FyZEVudHJ5SGludCgpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuZWwuYWRkRXZlbnRMaXN0ZW5lcihcImJsdXJcIiwgKGV2OiBGb2N1c0V2ZW50KSA9PiB7XG4gICAgICBpZiAoXG4gICAgICAgIHRoaXMuX2tleWJvYXJkSW5wdXRBY3RpdmUgJiZcbiAgICAgICAgZXYucmVsYXRlZFRhcmdldCAhPT0gdGhpcy5fa2V5Ym9hcmRBcHBsaWNhdGlvblxuICAgICAgKSB7XG4gICAgICAgIHRoaXMuX2V4aXRLZXlib2FyZE1vdmVtZW50KCk7XG4gICAgICB9IGVsc2UgaWYgKCF0aGlzLl9rZXlib2FyZElucHV0QWN0aXZlKSB7XG4gICAgICAgIHRoaXMuX2hpZGVLZXlib2FyZEVudHJ5SGludCgpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuZWwuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChldjogTW91c2VFdmVudCkgPT4ge1xuICAgICAgaWYgKFxuICAgICAgICBldi50YXJnZXQgPT09IHRoaXMuZWwgJiZcbiAgICAgICAgIXRoaXMuX2tleWJvYXJkSW5wdXRBY3RpdmVcbiAgICAgICkge1xuICAgICAgICB0aGlzLl9lbnRlcktleWJvYXJkTW92ZW1lbnQoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuZWwuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgKGV2OiBLZXlib2FyZEV2ZW50KSA9PiB7XG4gICAgICBpZiAoIXRoaXMuX2tleWJvYXJkSW5wdXRBY3RpdmUpIHtcbiAgICAgICAgaWYgKGV2LnRhcmdldCAhPT0gdGhpcy5lbCkgcmV0dXJuO1xuICAgICAgICBpZiAoZXYua2V5ID09PSBcIkVudGVyXCIgfHwgZXYua2V5ID09PSBcIiBcIikge1xuICAgICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5fZW50ZXJLZXlib2FyZE1vdmVtZW50KCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKCF0aGlzLmVsLmNvbnRhaW5zKGV2LnRhcmdldCBhcyBOb2RlKSkgcmV0dXJuO1xuICAgICAgaWYgKGV2LmtleSA9PT0gXCJFc2NhcGVcIikge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLl9leGl0S2V5Ym9hcmRNb3ZlbWVudCh0cnVlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2LmtleSA9PT0gXCJUYWJcIikge1xuICAgICAgICB0aGlzLl9leGl0S2V5Ym9hcmRNb3ZlbWVudCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBhY3RpdmVCbG9jayA9IHRoaXMuX2FjdGl2ZUJsb2NrIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgaWYgKCFhY3RpdmVCbG9jaykge1xuICAgICAgICBjb25zdCBibG9ja3MgPSB0aGlzLl9hbGxCbG9ja3MoKTtcbiAgICAgICAgaWYgKGJsb2Nrcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICB0aGlzLl9leGl0S2V5Ym9hcmRNb3ZlbWVudCgpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLl9zZXRBY3RpdmVCbG9jayhibG9ja3NbMF0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBjdXJyZW50QXJlYSA9XG4gICAgICAgIGFjdGl2ZUJsb2NrLnBhcmVudEVsZW1lbnQgPT09IHRoaXMuX2RyYWdBcmVhXG4gICAgICAgICAgPyB0aGlzLl9kcmFnQXJlYVxuICAgICAgICAgIDogdGhpcy5fZHJvcEFyZWE7XG4gICAgICBjb25zdCBvdGhlckFyZWEgPVxuICAgICAgICBjdXJyZW50QXJlYSA9PT0gdGhpcy5fZHJhZ0FyZWEgPyB0aGlzLl9kcm9wQXJlYSA6IHRoaXMuX2RyYWdBcmVhO1xuICAgICAgY29uc3QgY3VycmVudEJsb2NrcyA9IEFycmF5LmZyb20oXG4gICAgICAgIGN1cnJlbnRBcmVhLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTERpdkVsZW1lbnQ+KFwiLnBhcnNvbnMtYmxvY2tcIiksXG4gICAgICApO1xuICAgICAgY29uc3QgaW5kZXggPSBjdXJyZW50QmxvY2tzLmluZGV4T2YoYWN0aXZlQmxvY2spO1xuICAgICAgaWYgKGV2LmtleSA9PT0gXCJBcnJvd1JpZ2h0XCIpIHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgaWYgKGluZGV4IDwgY3VycmVudEJsb2Nrcy5sZW5ndGggLSAxKVxuICAgICAgICAgIHRoaXMuX3NldEFjdGl2ZUJsb2NrKGN1cnJlbnRCbG9ja3NbaW5kZXggKyAxXSk7XG4gICAgICB9IGVsc2UgaWYgKGV2LmtleSA9PT0gXCJBcnJvd0xlZnRcIikge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBpZiAoaW5kZXggPiAwKSB0aGlzLl9zZXRBY3RpdmVCbG9jayhjdXJyZW50QmxvY2tzW2luZGV4IC0gMV0pO1xuICAgICAgfSBlbHNlIGlmIChldi5rZXkgPT09IFwiQXJyb3dVcFwiIHx8IGV2LmtleSA9PT0gXCJBcnJvd0Rvd25cIikge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBjb25zdCBvdGhlckJsb2NrcyA9IEFycmF5LmZyb20oXG4gICAgICAgICAgb3RoZXJBcmVhLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTERpdkVsZW1lbnQ+KFwiLnBhcnNvbnMtYmxvY2tcIiksXG4gICAgICAgICk7XG4gICAgICAgIGlmIChvdGhlckJsb2Nrcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgdGhpcy5fc2V0QWN0aXZlQmxvY2sob3RoZXJCbG9ja3NbTWF0aC5taW4oaW5kZXgsIG90aGVyQmxvY2tzLmxlbmd0aCAtIDEpXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZXYua2V5ID09PSBcIkVudGVyXCIgfHwgZXYua2V5ID09PSBcIiBcIikge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLl9tb3ZlQWN0aXZlQmxvY2soZXYpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIHByaXZhdGUgX3Nob3dLZXlib2FyZEVudHJ5SGludCA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLl9rZXlib2FyZEVudHJ5SGludC50ZXh0Q29udGVudCA9IHQoXCJtc2dfcGFyc29uX2VudGVyX2FjdGl2YXRlXCIpO1xuICAgIHRoaXMuX2tleWJvYXJkRW50cnlIaW50LnN0eWxlLmRpc3BsYXkgPSBcIlwiO1xuICAgIHRoaXMuX2tleWJvYXJkRW50cnlIaW50LmNsYXNzTGlzdC5yZW1vdmUoXCJwYXJzb25zLWVudHJ5LWhpbnRcIik7XG4gICAgdm9pZCB0aGlzLl9rZXlib2FyZEVudHJ5SGludC5vZmZzZXRXaWR0aDtcbiAgICB0aGlzLl9rZXlib2FyZEVudHJ5SGludC5jbGFzc0xpc3QuYWRkKFwicGFyc29ucy1lbnRyeS1oaW50XCIpO1xuICB9O1xuXG4gIHByaXZhdGUgX2hpZGVLZXlib2FyZEVudHJ5SGludCA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLl9rZXlib2FyZEVudHJ5SGludC5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgdGhpcy5fa2V5Ym9hcmRFbnRyeUhpbnQuY2xhc3NMaXN0LnJlbW92ZShcInBhcnNvbnMtZW50cnktaGludFwiKTtcbiAgfTtcblxuICBwcml2YXRlIF9nZXRCbG9ja1Bvc2l0aW9uID0gKGJsb2NrOiBOb2RlKTogbnVtYmVyID0+IHtcbiAgICBsZXQgcG9zaXRpb24gPSAtMTtcbiAgICBjb25zdCBwYXJlbnQgPSB0aGlzLl9kcm9wQXJlYTtcbiAgICBpZiAocGFyZW50KSB7XG4gICAgICBmb3IgKHBvc2l0aW9uID0gMDsgcG9zaXRpb24gPCBwYXJlbnQuY2hpbGROb2Rlcy5sZW5ndGg7ICsrcG9zaXRpb24pIHtcbiAgICAgICAgaWYgKHBhcmVudC5jaGlsZE5vZGVzW3Bvc2l0aW9uXSA9PT0gYmxvY2spIHtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcG9zaXRpb247XG4gIH07XG5cbiAgcHVibGljIF9nZXRUZXh0QXJyYXkgPSAoKTogQXJyYXk8c3RyaW5nPiA9PiB7XG4gICAgbGV0IGFuc3dlcjogQXJyYXk8c3RyaW5nPiA9IFtdO1xuICAgIGlmICh0aGlzLl9kcm9wQXJlYS5oYXNDaGlsZE5vZGVzKCkpIHtcbiAgICAgIGxldCBlbCA9IHRoaXMuX2Ryb3BBcmVhLmZpcnN0Q2hpbGQgYXMgSFRNTERpdkVsZW1lbnQ7XG4gICAgICBhbnN3ZXIucHVzaCh0aGlzLl9nZXRUZXh0RnJvbUJsb2NrKGVsKSk7XG4gICAgICB3aGlsZSAoZWwubmV4dFNpYmxpbmcpIHtcbiAgICAgICAgZWwgPSBlbC5uZXh0U2libGluZyBhcyBIVE1MRGl2RWxlbWVudDtcbiAgICAgICAgYW5zd2VyLnB1c2godGhpcy5fZ2V0VGV4dEZyb21CbG9jayhlbCkpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYW5zd2VyO1xuICB9O1xuXG4gIHB1YmxpYyByZW1vdmVGb3JtYXQgPSAoKTogdm9pZCA9PiB7XG4gICAgaWYgKHRoaXMuX2Ryb3BBcmVhLmhhc0NoaWxkTm9kZXMoKSkge1xuICAgICAgbGV0IGVsID0gdGhpcy5fZHJvcEFyZWEuZmlyc3RDaGlsZCBhcyBIVE1MRGl2RWxlbWVudDtcbiAgICAgIGVsLnN0eWxlLnJlbW92ZVByb3BlcnR5KFwiYmFja2dyb3VuZC1jb2xvclwiKTtcbiAgICAgIHdoaWxlIChlbC5uZXh0U2libGluZykge1xuICAgICAgICBlbCA9IGVsLm5leHRTaWJsaW5nIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgICBlbC5zdHlsZS5yZW1vdmVQcm9wZXJ0eShcImJhY2tncm91bmQtY29sb3JcIik7XG4gICAgICB9XG4gICAgfVxuICB9O1xuXG4gIHB1YmxpYyByZXNldElucHV0ID0gKCk6IHZvaWQgPT4ge1xuICAgIGlmICh0aGlzLnJldXNhYmxlKSB7XG4gICAgICB3aGlsZSAodGhpcy5fZHJvcEFyZWEuZmlyc3RDaGlsZCkge1xuICAgICAgICB0aGlzLl9kcm9wQXJlYS5yZW1vdmVDaGlsZCh0aGlzLl9kcm9wQXJlYS5maXJzdENoaWxkKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuX3VwZGF0ZUJsb2NrQXJpYSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLl9yZXNldElucHV0KCk7IC8vIF9yZXNldElucHV0IGFscmVhZHkgY2FsbHMgX3VwZGF0ZUJsb2NrQXJpYVxuICAgIH1cbiAgfTtcblxuICBwdWJsaWMgcmVzdG9yZUFuc3dlcihhbnN3ZXI6IEFycmF5PHN0cmluZz4pOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0SW5wdXQoKTtcbiAgICBjb25zdCBzcGFjZSA9IC9eXFxzKyQvO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYW5zd2VyLmxlbmd0aDsgKytpKSB7XG4gICAgICBsZXQgaXNBbnN3ZXJTcGFjZSA9IHNwYWNlLnRlc3QoYW5zd2VyW2ldKTtcbiAgICAgIGlmICh0aGlzLl9kcmFnQXJlYS5oYXNDaGlsZE5vZGVzKCkpIHtcbiAgICAgICAgbGV0IGVsID0gdGhpcy5fZHJhZ0FyZWEuZmlyc3RDaGlsZCBhcyBIVE1MRGl2RWxlbWVudDtcbiAgICAgICAgd2hpbGUgKGVsKSB7XG4gICAgICAgICAgaWYgKGlzQW5zd2VyU3BhY2UpIHtcbiAgICAgICAgICAgIC8vIGN1cnJlbnQgYW5zd2VyIGJsb2NrIGlzIGEgbGlzdCBvZiBzcGFjZVxuICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICBzcGFjZS50ZXN0KHRoaXMuX2dldFRleHRGcm9tQmxvY2soZWwpKSAmJlxuICAgICAgICAgICAgICBhbnN3ZXJbaV0ubGVuZ3RoID09IHRoaXMuX2dldFRleHRGcm9tQmxvY2soZWwpLmxlbmd0aFxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgIGVsLmNsaWNrKCk7XG4gICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5fZ2V0VGV4dEZyb21CbG9jayhlbCkgPT0gYW5zd2VyW2ldKSB7XG4gICAgICAgICAgICAvLyBmb3VuZCB0aGUgYmxvY2tcbiAgICAgICAgICAgIGVsLmNsaWNrKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgICAgZWwgPSBlbC5uZXh0U2libGluZyBhcyBIVE1MRGl2RWxlbWVudDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCByZXN0b3JlRXZlbnQ6IE1pY3JvUGFyc29uc0V2ZW50LlJlc3RvcmVBbnN3ZXIgPSB7XG4gICAgICB0eXBlOiBcInJlc3RvcmVcIixcbiAgICAgIGFuc3dlcjogYW5zd2VyLFxuICAgIH07XG4gICAgdGhpcy5wYXJlbnRFbGVtZW50LmxvZ0V2ZW50KHJlc3RvcmVFdmVudCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdG9yZUFuc3dlckJ5SW5kaWNlcyhpbmRpY2VzOiBBcnJheTxudW1iZXI+KTogdm9pZCB7XG4gICAgdGhpcy5yZXNldElucHV0KCk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGluZGljZXMubGVuZ3RoOyArK2kpIHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IFN0cmluZyhpbmRpY2VzW2ldKTtcblxuICAgICAgaWYgKHRoaXMuX2RyYWdBcmVhLmhhc0NoaWxkTm9kZXMoKSkge1xuICAgICAgICBsZXQgZWwgPSB0aGlzLl9kcmFnQXJlYS5maXJzdENoaWxkIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgICB3aGlsZSAoZWwpIHtcbiAgICAgICAgICBpZiAoZWwuZGF0YXNldC5pbmRleCA9PT0gdGFyZ2V0KSB7XG4gICAgICAgICAgICBlbC5jbGljaygpOyAvLyBwcmVzZXJ2ZSByZXVzYWJsZS9ub25yZXVzYWJsZSBiZWhhdmlvclxuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICAgIGVsID0gZWwubmV4dFNpYmxpbmcgYXMgSFRNTERpdkVsZW1lbnQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBLZWVwIGxvZ2dpbmcgdHlwZS1jb21wYXRpYmxlIHdpdGhvdXQgdG91Y2hpbmcgTG9nZ2luZ0V2ZW50cyBpbiB0aGlzIFBSOlxuICAgIGNvbnN0IHJlc3RvcmVFdmVudDogTWljcm9QYXJzb25zRXZlbnQuUmVzdG9yZUFuc3dlciA9IHtcbiAgICAgIHR5cGU6IFwicmVzdG9yZVwiLFxuICAgICAgLy8gc3RvcmUgYXMgc3RyaW5ncyB0byBzYXRpc2Z5IEFycmF5PHN0cmluZz4gdHlwZVxuICAgICAgYW5zd2VyOiBpbmRpY2VzLm1hcChTdHJpbmcpLFxuICAgIH07XG4gICAgdGhpcy5wYXJlbnRFbGVtZW50LmxvZ0V2ZW50KHJlc3RvcmVFdmVudCk7XG4gIH1cbn1cbiIsImltcG9ydCB7IE1pY3JvUGFyc29uc0V2ZW50IH0gZnJvbSBcIi4vTG9nZ2luZ0V2ZW50c1wiO1xuaW1wb3J0IHsgUGFyc29uc0lucHV0IH0gZnJvbSBcIi4vUGFyc29uc0lucHV0XCI7XG5pbXBvcnQgXCIuL3N0eWxlL3N0eWxlLmNzc1wiO1xuaW1wb3J0IGhsanMgZnJvbSBcImhpZ2hsaWdodC5qcy9saWIvY29yZVwiO1xuXG5pbXBvcnQgamF2YXNjcmlwdCBmcm9tIFwiaGlnaGxpZ2h0LmpzL2xpYi9sYW5ndWFnZXMvamF2YXNjcmlwdFwiO1xuaW1wb3J0IHB5dGhvbiBmcm9tIFwiaGlnaGxpZ2h0LmpzL2xpYi9sYW5ndWFnZXMvcHl0aG9uXCI7XG5pbXBvcnQgamF2YSBmcm9tIFwiaGlnaGxpZ2h0LmpzL2xpYi9sYW5ndWFnZXMvamF2YVwiO1xuaW1wb3J0IHNxbCBmcm9tIFwiaGlnaGxpZ2h0LmpzL2xpYi9sYW5ndWFnZXMvc3FsXCI7XG5pbXBvcnQgeG1sIGZyb20gXCJoaWdobGlnaHQuanMvbGliL2xhbmd1YWdlcy94bWxcIjtcblxuaGxqcy5yZWdpc3Rlckxhbmd1YWdlKFwiamF2YXNjcmlwdFwiLCBqYXZhc2NyaXB0KTtcbmhsanMucmVnaXN0ZXJMYW5ndWFnZShcInNxbFwiLCBzcWwpO1xuaGxqcy5yZWdpc3Rlckxhbmd1YWdlKFwiamF2YVwiLCBqYXZhKTtcbmhsanMucmVnaXN0ZXJMYW5ndWFnZShcInhtbFwiLCB4bWwpO1xuaGxqcy5yZWdpc3Rlckxhbmd1YWdlKFwicHl0aG9uXCIsIHB5dGhvbik7XG5cbmV4cG9ydCBjbGFzcyBNaWNyb1BhcnNvbnNFbGVtZW50IGV4dGVuZHMgSFRNTEVsZW1lbnQge1xuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgX3BhcnNvbnNEYXRhOiBBcnJheTxzdHJpbmc+O1xuICBwdWJsaWMgcGFyc29uc0V4cGxhbmF0aW9uOiBBcnJheTxzdHJpbmc+IHwgbnVsbDtcbiAgcHVibGljIGhwYXJzb25zSW5wdXQ6IElQYXJzb25zSW5wdXQ7XG4gIHByaXZhdGUgaW5wdXRUeXBlOiBzdHJpbmc7XG5cbiAgcHVibGljIHN0YXRpYyB0b29sQ291bnQ6IG51bWJlciA9IDA7XG5cbiAgcHVibGljIHRvb2xOdW1iZXI6IG51bWJlcjtcblxuICBwdWJsaWMgdGVtcG9yYXJ5SW5wdXRFdmVudDogTWljcm9QYXJzb25zRXZlbnQuSW5wdXQgfCBudWxsO1xuXG4gIHB1YmxpYyBsYW5ndWFnZTogc3RyaW5nO1xuICBwdWJsaWMgaGxqc0xhbmd1YWdlOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG5cbiAgcHVibGljIGNvZGVCZWZvcmU6IHN0cmluZyB8IG51bGw7XG4gIHB1YmxpYyBjb2RlQWZ0ZXI6IHN0cmluZyB8IG51bGw7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcblxuICAgIE1pY3JvUGFyc29uc0VsZW1lbnQudG9vbENvdW50ICs9IDE7XG4gICAgdGhpcy50b29sTnVtYmVyID0gTWljcm9QYXJzb25zRWxlbWVudC50b29sQ291bnQ7XG5cbiAgICB0aGlzLnJvb3QgPSB0aGlzO1xuXG4gICAgY29uc3QgcmV1c2FibGUgPSB0aGlzLmdldEF0dHJpYnV0ZShcInJldXNlXCIpID8gdHJ1ZSA6IGZhbHNlO1xuICAgIGNvbnN0IHJhbmRvbWl6ZSA9IHRoaXMuZ2V0QXR0cmlidXRlKFwicmFuZG9taXplXCIpID8gdHJ1ZSA6IGZhbHNlO1xuICAgIHRoaXMuaHBhcnNvbnNJbnB1dCA9IG5ldyBQYXJzb25zSW5wdXQodGhpcywgcmV1c2FibGUsIHJhbmRvbWl6ZSk7XG5cbiAgICAvLyBhIGRpdiB3cmFwcGluZyB0aGUgaW5wdXQgYW5kIHRoZSB0ZXN0IGNhc2Ugc3RhdHVzXG4gICAgLy8gaW5pdCByZWdleCBpbnB1dCBiYXNlZCBvbiB0aGUgaW5wdXQgdHlwZVxuICAgIHRoaXMuX3BhcnNvbnNEYXRhID0gbmV3IEFycmF5PHN0cmluZz4oKTtcbiAgICB0aGlzLnBhcnNvbnNFeHBsYW5hdGlvbiA9IG51bGw7XG4gICAgdGhpcy5pbnB1dFR5cGUgPSBcInBhcnNvbnNcIjtcbiAgICAvLyBzdXBwb3J0IGFsbCBsYW5ndWFnZXMgc3BlY2lmaWVkIGhlcmUsIG9yIFwicmF3XCIgZm9yIHJhdyBodG1sLlxuICAgIC8vIGZvciBvdGhlciBsYW5ndWFnZXMgb3Igbm9uZSwgcmVuZGVyIHRleHQgYXMtaXMuXG4gICAgdGhpcy5sYW5ndWFnZSA9IHRoaXMuZ2V0QXR0cmlidXRlKFwibGFuZ3VhZ2VcIikgfHwgXCJub25lXCI7XG4gICAgbGV0IGxhbmd1YWdlTWFwID0gbmV3IE1hcChcbiAgICAgIE9iamVjdC5lbnRyaWVzKHtcbiAgICAgICAgaHRtbDogXCJ4bWxcIixcbiAgICAgICAgcHl0aG9uOiBcInB5dGhvblwiLFxuICAgICAgICBqYXZhc2NyaXB0OiBcImphdmFzY3JpcHRcIixcbiAgICAgICAgamF2YTogXCJqYXZhXCIsXG4gICAgICAgIHNxbDogXCJzcWxcIixcbiAgICAgIH0pLFxuICAgICk7XG4gICAgdGhpcy5obGpzTGFuZ3VhZ2UgPSBsYW5ndWFnZU1hcC5nZXQodGhpcy5sYW5ndWFnZSk7XG5cbiAgICB0aGlzLmluaXRJbnB1dCgpO1xuICAgIHRoaXMudGVtcG9yYXJ5SW5wdXRFdmVudCA9IG51bGw7XG5cbiAgICB0aGlzLmNvZGVCZWZvcmUgPSBudWxsO1xuICAgIHRoaXMuY29kZUFmdGVyID0gbnVsbDtcbiAgfVxuXG4gIHNldCBwYXJzb25zRGF0YShkYXRhOiBBcnJheTxzdHJpbmc+KSB7XG4gICAgdGhpcy5fcGFyc29uc0RhdGEgPSBkYXRhO1xuICAgIGlmICh0aGlzLmlucHV0VHlwZSA9PSBcInBhcnNvbnNcIikge1xuICAgICAgKHRoaXMuaHBhcnNvbnNJbnB1dCBhcyBQYXJzb25zSW5wdXQpLnNldFNvdXJjZUJsb2NrcyhcbiAgICAgICAgZGF0YSxcbiAgICAgICAgdGhpcy5wYXJzb25zRXhwbGFuYXRpb24sXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIGdldCBwYXJzb25zRGF0YSgpOiBBcnJheTxzdHJpbmc+IHtcbiAgICByZXR1cm4gdGhpcy5fcGFyc29uc0RhdGE7XG4gIH1cblxuICBwdWJsaWMgbG9nRXZlbnQgPSAoZXZlbnRDb250ZW50OiBhbnkpOiB2b2lkID0+IHtcbiAgICBjb25zdCBldiA9IG5ldyBDdXN0b21FdmVudChcIm1pY3JvLXBhcnNvbnNcIiwge1xuICAgICAgYnViYmxlczogdHJ1ZSxcbiAgICAgIGRldGFpbDogeyAuLi5ldmVudENvbnRlbnQgfSxcbiAgICB9KTtcbiAgICB0aGlzLmRpc3BhdGNoRXZlbnQoZXYpO1xuICB9O1xuXG4gIHByaXZhdGUgaW5pdElucHV0KCkge1xuICAgIC8vIHRoZSBvbmx5IG1vZGUgc3VwcG9ydGluZyBpcyBwYXJzb25zIHJpZ2h0IG5vdzsgcmVtb3ZlZCB0aGUgdGV4dCBlbnRyeSBtb2RlXG4gICAgdGhpcy5pbnB1dFR5cGUgPSBcInBhcnNvbnNcIjtcbiAgICB0aGlzLl9wYXJzb25zRGF0YSA9IG5ldyBBcnJheTxzdHJpbmc+KCk7XG4gICAgdGhpcy5wYXJzb25zRXhwbGFuYXRpb24gPSBudWxsO1xuICAgIGNvbnN0IHJldXNhYmxlID0gdGhpcy5nZXRBdHRyaWJ1dGUoXCJyZXVzZVwiKSAhPSBudWxsID8gdHJ1ZSA6IGZhbHNlO1xuICAgIGNvbnN0IHJhbmRvbWl6ZSA9IHRoaXMuZ2V0QXR0cmlidXRlKFwicmFuZG9taXplXCIpICE9IG51bGwgPyB0cnVlIDogZmFsc2U7XG4gICAgdGhpcy5ocGFyc29uc0lucHV0ID0gbmV3IFBhcnNvbnNJbnB1dCh0aGlzLCByZXVzYWJsZSwgcmFuZG9taXplKTtcbiAgICB0aGlzLnJvb3QuYXBwZW5kQ2hpbGQodGhpcy5ocGFyc29uc0lucHV0LmVsKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldElucHV0KCkge1xuICAgICh0aGlzLmhwYXJzb25zSW5wdXQgYXMgUGFyc29uc0lucHV0KS5yZXNldElucHV0KCk7XG4gICAgY29uc3QgcmVzZXRFdmVudDogTWljcm9QYXJzb25zRXZlbnQuUmVzZXQgPSB7XG4gICAgICB0eXBlOiBcInJlc2V0XCIsXG4gICAgfTtcbiAgICB0aGlzLmxvZ0V2ZW50KHJlc2V0RXZlbnQpO1xuICB9XG5cbiAgLy8gcmVzdG9yZSBzdHVkZW50IGFuc3dlciBmcm9tIG91dHNpZGUgc3RvcmFnZVxuICBwdWJsaWMgcmVzdG9yZUFuc3dlcihhbnN3ZXI6IEFycmF5PHN0cmluZz4pIHtcbiAgICB0aGlzLmhwYXJzb25zSW5wdXQucmVzdG9yZUFuc3dlcihhbnN3ZXIpO1xuICB9XG5cbiAgcHVibGljIHJlc3RvcmVBbnN3ZXJCeUluZGljZXMoaW5kaWNlczogQXJyYXk8bnVtYmVyPikge1xuICAgICh0aGlzLmhwYXJzb25zSW5wdXQgYXMgUGFyc29uc0lucHV0KS5yZXN0b3JlQW5zd2VyQnlJbmRpY2VzKGluZGljZXMpO1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRJbnB1dChhZGRTcGFjZTogYm9vbGVhbikge1xuICAgIHJldHVybiB0aGlzLmhwYXJzb25zSW5wdXQuZ2V0VGV4dChhZGRTcGFjZSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UGFyc29uc1RleHRBcnJheSgpIHtcbiAgICByZXR1cm4gKHRoaXMuaHBhcnNvbnNJbnB1dCBhcyBQYXJzb25zSW5wdXQpLl9nZXRUZXh0QXJyYXkoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRCbG9ja0luZGljZXMoKTogbnVtYmVyW10ge1xuICAgIHJldHVybiAodGhpcy5ocGFyc29uc0lucHV0IGFzIFBhcnNvbnNJbnB1dCkuZ2V0QmxvY2tJbmRpY2VzKCk7XG4gIH1cblxuICBwdWJsaWMgcmVmcmVzaEJsb2NrQXJpYSgpOiB2b2lkIHtcbiAgICAodGhpcy5ocGFyc29uc0lucHV0IGFzIFBhcnNvbnNJbnB1dCkucmVmcmVzaEJsb2NrQXJpYSgpO1xuICB9XG5cbiAgcHVibGljIHNldENvZGVDb250ZXh0KHByb3BzOiB7XG4gICAgYmVmb3JlOiBzdHJpbmcgfCBudWxsO1xuICAgIGFmdGVyOiBzdHJpbmcgfCBudWxsO1xuICB9KSB7XG4gICAgaWYgKHByb3BzLmJlZm9yZSkge1xuICAgICAgdGhpcy5jb2RlQmVmb3JlID0gcHJvcHMuYmVmb3JlO1xuICAgICAgbGV0IGNvbnRhaW5lcjogSFRNTFByZUVsZW1lbnQ7XG4gICAgICBpZiAodGhpcy5xdWVyeVNlbGVjdG9yKFwiLmNvbnRleHQuYmVmb3JlXCIpKSB7XG4gICAgICAgIGNvbnRhaW5lciA9IHRoaXMucXVlcnlTZWxlY3RvcihcIi5jb250ZXh0LmJlZm9yZVwiKSBhcyBIVE1MUHJlRWxlbWVudDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnRhaW5lciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwcmVcIik7XG4gICAgICAgIGNvbnRhaW5lci5jbGFzc05hbWUgPSBcImNvbnRleHQgYmVmb3JlXCI7XG4gICAgICAgIHRoaXMucXVlcnlTZWxlY3RvcihcIi5ocGFyc29ucy1pbnB1dFwiKSEuaW5zZXJ0QmVmb3JlKFxuICAgICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgICB0aGlzLnF1ZXJ5U2VsZWN0b3IoXCIuZHJvcC1hcmVhXCIpLFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgY29udGFpbmVyLmlubmVySFRNTCA9IHRoaXMuY29kZUJlZm9yZTtcbiAgICAgIGlmICh0aGlzLmhsanNMYW5ndWFnZSkge1xuICAgICAgICBjb250YWluZXIuY2xhc3NOYW1lID0gXCJjb250ZXh0IGJlZm9yZVwiO1xuICAgICAgICBjb250YWluZXIuY2xhc3NMaXN0LmFkZCh0aGlzLmhsanNMYW5ndWFnZSk7XG4gICAgICAgIGhsanMuaGlnaGxpZ2h0RWxlbWVudChjb250YWluZXIpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAocHJvcHMuYWZ0ZXIpIHtcbiAgICAgIHRoaXMuY29kZUFmdGVyID0gcHJvcHMuYWZ0ZXI7XG4gICAgICBsZXQgY29udGFpbmVyOiBIVE1MUHJlRWxlbWVudDtcbiAgICAgIGlmICh0aGlzLnF1ZXJ5U2VsZWN0b3IoXCIuY29udGV4dC5hZnRlclwiKSkge1xuICAgICAgICBjb250YWluZXIgPSB0aGlzLnF1ZXJ5U2VsZWN0b3IoXCIuY29udGV4dC5hZnRlclwiKSBhcyBIVE1MUHJlRWxlbWVudDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnRhaW5lciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwcmVcIik7XG4gICAgICAgIGNvbnRhaW5lci5jbGFzc05hbWUgPSBcImNvbnRleHQgYWZ0ZXJcIjtcbiAgICAgICAgdGhpcy5xdWVyeVNlbGVjdG9yKFwiLmhwYXJzb25zLWlucHV0XCIpIS5hcHBlbmRDaGlsZChjb250YWluZXIpO1xuICAgICAgfVxuICAgICAgY29udGFpbmVyLmlubmVySFRNTCA9IHRoaXMuY29kZUFmdGVyO1xuICAgICAgaWYgKHRoaXMuaGxqc0xhbmd1YWdlKSB7XG4gICAgICAgIGNvbnRhaW5lci5jbGFzc05hbWUgPSBcImNvbnRleHQgYWZ0ZXJcIjtcbiAgICAgICAgY29udGFpbmVyLmNsYXNzTGlzdC5hZGQodGhpcy5obGpzTGFuZ3VhZ2UpO1xuICAgICAgICBobGpzLmhpZ2hsaWdodEVsZW1lbnQoY29udGFpbmVyKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IEluaXRNaWNyb1BhcnNvbnMgPSAocHJvcHM6IE1pY3JvUGFyc29uc1Byb3BzKSA9PiB7XG4gIGxldCBwYXJlbnRFbGVtOiBIVE1MRWxlbWVudCB8IG51bGw7XG4gIHRyeSB7XG4gICAgcGFyZW50RWxlbSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IocHJvcHMuc2VsZWN0b3IpO1xuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBcIm1pY3JvLXBhcnNvbnM6IGluaXQ6IHNlbGVjdG9yIGVycm9yXCI7XG4gIH1cbiAgaWYgKHBhcmVudEVsZW0gPT0gbnVsbCB8fCBwYXJlbnRFbGVtLnRhZ05hbWUgIT0gXCJESVZcIikge1xuICAgIHRocm93IFwibWljcm8tcGFyc29uczogZWxlbWVudCBub3QgYSBkaXZcIjtcbiAgfVxuICBjb25zdCBsYW5ndWFnZSA9XG4gICAgW1wiamF2YXNjcmlwdFwiLCBcInNxbFwiLCBcImphdmFcIiwgXCJodG1sXCIsIFwicHl0aG9uXCIsIFwicmF3XCJdLmluZGV4T2YoXG4gICAgICBwcm9wcy5sYW5ndWFnZSB8fCBcIlwiLFxuICAgICkgPT0gLTFcbiAgICAgID8gXCJcIlxuICAgICAgOiBgbGFuZ3VhZ2U9JyR7cHJvcHMubGFuZ3VhZ2V9J2A7XG4gIGNvbnN0IGlkID0gcHJvcHMuaWQgPyBgaWQ9JyR7cHJvcHMuaWR9J2AgOiBcIlwiO1xuICBjb25zdCBpbm5lckhUTUwgPSBgPG1pY3JvLXBhcnNvbnMgJHtwcm9wcy5yZXVzZSA/IFwicmV1c2VcIiA6IFwiXCJ9ICR7cHJvcHMucmFuZG9taXplID09PSBmYWxzZSA/IFwiXCIgOiBcInJhbmRvbWl6ZVwifSAke2xhbmd1YWdlfSAke2lkfT48L21pY3JvLXBhcnNvbnM+YDtcbiAgcGFyZW50RWxlbS5pbm5lckhUTUwgPSBpbm5lckhUTUw7XG4gIGNvbnN0IG1QYXJzb25zID0gcGFyZW50RWxlbS5maXJzdENoaWxkIGFzIE1pY3JvUGFyc29uc0VsZW1lbnQ7XG4gIG1QYXJzb25zLnBhcnNvbnNFeHBsYW5hdGlvbiA9IHByb3BzLnBhcnNvbnNUb29sdGlwcztcbiAgbVBhcnNvbnMucGFyc29uc0RhdGEgPSBwcm9wcy5wYXJzb25zQmxvY2tzO1xuICBpZiAocHJvcHMuY29udGV4dCkge1xuICAgIG1QYXJzb25zLnNldENvZGVDb250ZXh0KHByb3BzLmNvbnRleHQpO1xuICB9XG59O1xuXG5jdXN0b21FbGVtZW50cy5kZWZpbmUoXCJtaWNyby1wYXJzb25zXCIsIE1pY3JvUGFyc29uc0VsZW1lbnQpO1xuIiwiLy8gQSByZWFkLW9ubHkgdGFibGUgb2YgU1FMIHF1ZXJ5IHJlc3VsdHMsIHNoYXJlZCBieSBhY3RpdmVjb2RlIGFuZCBocGFyc29ucy5cbi8vXG4vLyBgYHRhYmxlRGF0YWBgIGlzIGEgcmVzdWx0IGZyb20gc3FsLmpzOiBgYGNvbHVtbnNgYCBpcyB0aGUgbGlzdCBvZiBjb2x1bW5cbi8vIG5hbWVzIGFuZCBgYHZhbHVlc2BgIHRoZSBsaXN0IG9mIHJvd3MuIEF0IG1vc3QgYGBNQVhfUk9XU2BgIHJvd3MgYXJlIHNob3duO1xuLy8gdGhlIGNhbGxlcnMgYWxyZWFkeSB0ZWxsIHRoZSByZWFkZXIgd2hlbiB0aGUgcmVzdWx0IHdhcyBjdXQgc2hvcnQuIFRoZSB0YWJsZVxuLy8gc2Nyb2xscyBpbnNpZGUgYSBib3ggbm8gdGFsbGVyIHRoYW4gYGBtYXhIZWlnaHRgYCBwaXhlbHMsIHdpdGggdGhlIGhlYWRlciByb3dcbi8vIGtlcHQgaW4gdmlldy5cblxuY29uc3QgTUFYX1JPV1MgPSAxMDA7XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVSZXN1bHRUYWJsZSh0YWJsZURhdGEsIGNvbnRhaW5lciwgbWF4SGVpZ2h0LCBjYXB0aW9uKSB7XG4gICAgY29uc3Qgd3JhcHBlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgd3JhcHBlci5jbGFzc05hbWUgPSBcInNxbF9yZXN1bHRfdGFibGVcIjtcbiAgICB3cmFwcGVyLnN0eWxlLm1heEhlaWdodCA9IGAke21heEhlaWdodH1weGA7XG4gICAgLy8gQSBzY3JvbGxhYmxlIHJlZ2lvbiBtdXN0IGJlIHJlYWNoYWJsZSBieSBrZXlib2FyZCB0byBiZSBzY3JvbGxlZC5cbiAgICB3cmFwcGVyLnRhYkluZGV4ID0gMDtcblxuICAgIGNvbnN0IHRhYmxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInRhYmxlXCIpO1xuICAgIGlmIChjYXB0aW9uKSB7XG4gICAgICAgIGNvbnN0IGNhcCA9IHRhYmxlLmNyZWF0ZUNhcHRpb24oKTtcbiAgICAgICAgY2FwLmNsYXNzTmFtZSA9IFwidmlzdWFsbHloaWRkZW5cIjtcbiAgICAgICAgY2FwLnRleHRDb250ZW50ID0gY2FwdGlvbjtcbiAgICAgICAgd3JhcHBlci5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIGNhcHRpb24pO1xuICAgIH1cblxuICAgIGNvbnN0IGhlYWRSb3cgPSB0YWJsZS5jcmVhdGVUSGVhZCgpLmluc2VydFJvdygpO1xuICAgIGZvciAoY29uc3QgbmFtZSBvZiB0YWJsZURhdGEuY29sdW1ucykge1xuICAgICAgICBjb25zdCB0aCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ0aFwiKTtcbiAgICAgICAgdGguc2NvcGUgPSBcImNvbFwiO1xuICAgICAgICB0aC50ZXh0Q29udGVudCA9IG5hbWU7XG4gICAgICAgIGhlYWRSb3cuYXBwZW5kQ2hpbGQodGgpO1xuICAgIH1cblxuICAgIGNvbnN0IGJvZHkgPSB0YWJsZS5jcmVhdGVUQm9keSgpO1xuICAgIGZvciAoY29uc3QgdmFsdWVzIG9mIHRhYmxlRGF0YS52YWx1ZXMuc2xpY2UoMCwgTUFYX1JPV1MpKSB7XG4gICAgICAgIGNvbnN0IHJvdyA9IGJvZHkuaW5zZXJ0Um93KCk7XG4gICAgICAgIGZvciAoY29uc3QgdmFsdWUgb2YgdmFsdWVzKSB7XG4gICAgICAgICAgICAvLyBzcWwuanMgZ2l2ZXMgTlVMTCBhcyBudWxsOyBzaG93IGl0IGFzIGFuIGVtcHR5IGNlbGwuXG4gICAgICAgICAgICByb3cuaW5zZXJ0Q2VsbCgpLnRleHRDb250ZW50ID0gdmFsdWUgPT09IG51bGwgPyBcIlwiIDogU3RyaW5nKHZhbHVlKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHdyYXBwZXIuYXBwZW5kQ2hpbGQodGFibGUpO1xuICAgIGNvbnRhaW5lci5hcHBlbmRDaGlsZCh3cmFwcGVyKTtcbiAgICByZXR1cm4gdGFibGU7XG59XG4iLCJpbXBvcnQgSFBhcnNvbnNGZWVkYmFjayBmcm9tIFwiLi9ocGFyc29uc0ZlZWRiYWNrXCI7XG5pbXBvcnQgeyB0IH0gZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9yc2kxOG4uanNcIjtcbmltcG9ydCBCbG9ja0Jhc2VkR3JhZGVyIGZyb20gXCIuL2Jsb2NrR3JhZGVyLmpzXCI7XG5pbXBvcnQgXCIuLi8uLi9wYXJzb25zL2pzL3BhcnNvbnMtaTE4bi5lbi5qc1wiO1xuaW1wb3J0IFwiLi4vLi4vcGFyc29ucy9qcy9wYXJzb25zLWkxOG4ucHQtYnIuanNcIjtcbmltcG9ydCBcIi4uLy4uL3BhcnNvbnMvanMvcGFyc29ucy1pMThuLnNyLUN5cmwuanNcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmxvY2tGZWVkYmFjayBleHRlbmRzIEhQYXJzb25zRmVlZGJhY2sge1xuICAgIGNyZWF0ZU91dHB1dCgpIHtcbiAgICAgICAgLy8gQmxvY2sgYmFzZWQgZ3JhZGluZyBvdXRwdXRcbiAgICAgICAgdGhpcy5tZXNzYWdlRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5mZWVkYmFja0xpdmVSZWdpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLmZlZWRiYWNrTGl2ZVJlZ2lvbi5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwic3RhdHVzXCIpO1xuICAgICAgICB0aGlzLmZlZWRiYWNrTGl2ZVJlZ2lvbi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxpdmVcIiwgXCJwb2xpdGVcIik7XG4gICAgICAgIHRoaXMuZmVlZGJhY2tMaXZlUmVnaW9uLnNldEF0dHJpYnV0ZShcImFyaWEtYXRvbWljXCIsIFwidHJ1ZVwiKTtcbiAgICAgICAgdGhpcy5mZWVkYmFja0xpdmVSZWdpb24uY2xhc3NMaXN0LmFkZChcInZpc3VhbGx5aGlkZGVuXCIpO1xuICAgICAgICB0aGlzLmhwYXJzb25zLm91dGVyRGl2LmFwcGVuZENoaWxkKHRoaXMubWVzc2FnZURpdik7XG4gICAgICAgIHRoaXMuaHBhcnNvbnMub3V0ZXJEaXYuYXBwZW5kQ2hpbGQodGhpcy5mZWVkYmFja0xpdmVSZWdpb24pO1xuICAgIH1cblxuICAgIGN1c3RvbWl6ZVVJKCkge1xuICAgICAgICB0aGlzLmhwYXJzb25zLnJ1bkJ1dHRvbi50ZXh0Q29udGVudCA9IHQoXCJtc2dfaHBhcnNvbnNfY2hlY2tfbWVcIik7XG4gICAgfVxuXG4gICAgaW5pdCgpIHtcbiAgICAgICAgdGhpcy5jaGVja0NvdW50ID0gMDtcbiAgICAgICAgdGhpcy5zb2x2ZWQgPSBmYWxzZTtcbiAgICAgICAgLy8gVE9ETzogbm90IHN1cmUgd2hhdCBpcyB0aGUgYmVzdCB3YXkgdG8gZG8gdGhpc1xuICAgICAgICB0aGlzLmdyYWRlciA9IG5ldyBCbG9ja0Jhc2VkR3JhZGVyKCk7XG4gICAgICAgIC8vIEdyYWRlIG9uIGJsb2NrICpjb250ZW50Kiwgbm90IG9uIGJsb2NrIGluZGV4LiBUd28gYmxvY2tzIGhvbGRpbmcgdGhlXG4gICAgICAgIC8vIHNhbWUgdGV4dCBhcmUgaW50ZXJjaGFuZ2VhYmxlLCBzbyBhIHNvbHV0aW9uIHRoYXQgdXNlcyB0aGUgc2FtZSB0ZXh0XG4gICAgICAgIC8vIHR3aWNlIChpc3N1ZSAjMTE5NDogYSBxdWVyeSB3aXRoIHR3byBcIj1cIiBibG9ja3MpIG11c3QgYWNjZXB0IGVpdGhlclxuICAgICAgICAvLyBvbmUgaW4gZWl0aGVyIHBvc2l0aW9uLiBDb250ZW50IGlzIHJlYWQgZnJvbSB0aGUgYXV0aG9yZWQgc291cmNlXG4gICAgICAgIC8vIGJsb2NrcyByYXRoZXIgdGhhbiBmcm9tIHRoZSBET00gc28gdGhhdCBtYXRoIGJsb2NrcyAtLSB3aG9zZSByZW5kZXJlZFxuICAgICAgICAvLyB0ZXh0IE1hdGhKYXggcmV3cml0ZXMgLS0gc3RpbGwgY29tcGFyZSBjb3JyZWN0bHkuXG4gICAgICAgIHRoaXMuc29sdXRpb24gPSB0aGlzLmhwYXJzb25zLmJsb2NrQW5zd2VyLm1hcCgoaW5kZXgpID0+XG4gICAgICAgICAgICB0aGlzLmJsb2NrQ29udGVudChpbmRleCksXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuZ3JhZGVyLnNvbHV0aW9uID0gdGhpcy5zb2x1dGlvbjtcbiAgICAgICAgdGhpcy5hbnN3ZXJBcmVhID1cbiAgICAgICAgICAgIHRoaXMuaHBhcnNvbnMuaHBhcnNvbnNJbnB1dC5xdWVyeVNlbGVjdG9yKFwiLmRyb3AtYXJlYVwiKTtcbiAgICB9XG5cbiAgICAvLyBUaGUgYXV0aG9yZWQgc291cmNlIHRleHQgZm9yIGEgYmxvY2sgaW5kZXguIEFuIGluZGV4IHdpdGggbm8gc291cmNlIGJsb2NrXG4gICAgLy8gZ2V0cyBhIHNlbnRpbmVsIHRoYXQgY2FuIG5ldmVyIG1hdGNoIGEgc29sdXRpb24gYmxvY2suXG4gICAgYmxvY2tDb250ZW50KGluZGV4KSB7XG4gICAgICAgIGNvbnN0IGJsb2NrcyA9IHRoaXMuaHBhcnNvbnMub3JpZ2luYWxCbG9ja3MgfHwgW107XG4gICAgICAgIGNvbnN0IGNvbnRlbnQgPSBibG9ja3NbTnVtYmVyKGluZGV4KV07XG4gICAgICAgIHJldHVybiBjb250ZW50ID09PSB1bmRlZmluZWQgPyBgXFx1MDAwMHVua25vd24tYmxvY2stJHtpbmRleH1gIDogY29udGVudDtcbiAgICB9XG5cbiAgICAvLyBUaGUgY29udGVudHMgb2YgdGhlIGJsb2NrcyBjdXJyZW50bHkgaW4gdGhlIGFuc3dlciBhcmVhLCBpbiBvcmRlci5cbiAgICBjdXJyZW50QW5zd2VyQ29udGVudCgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuaHBhcnNvbnMuaHBhcnNvbnNJbnB1dFxuICAgICAgICAgICAgLmdldEJsb2NrSW5kaWNlcygpXG4gICAgICAgICAgICAubWFwKChpbmRleCkgPT4gdGhpcy5ibG9ja0NvbnRlbnQoaW5kZXgpKTtcbiAgICB9XG5cbiAgICAvLyBDYWxsZWQgd2hlbiBjaGVjayBidXR0b24gY2xpY2tlZCAoYmxvY2stYmFzZWQgRmVlZGJhY2spXG4gICAgYXN5bmMgcnVuQnV0dG9uSGFuZGxlcigpIHtcbiAgICAgICAgdGhpcy5jaGVja0N1cnJlbnRBbnN3ZXIoKTtcbiAgICAgICAgdGhpcy5sb2dDdXJyZW50QW5zd2VyKCk7XG4gICAgICAgIHRoaXMucmVuZGVyRmVlZGJhY2soKTtcbiAgICB9XG5cbiAgICBhc3luYyBsb2dDdXJyZW50QW5zd2VyKCkge1xuICAgICAgICBsZXQgYWN0ID0ge1xuICAgICAgICAgICAgc2NoZW1lOiBcImJsb2NrXCIsXG4gICAgICAgICAgICBjb3JyZWN0OiB0aGlzLmdyYWRlci5ncmFkZXJTdGF0ZSA9PSBcImNvcnJlY3RcIiA/IFwiVFwiIDogXCJGXCIsXG4gICAgICAgICAgICBhbnN3ZXI6IHRoaXMuaHBhcnNvbnMuaHBhcnNvbnNJbnB1dC5nZXRCbG9ja0luZGljZXMoKSxcbiAgICAgICAgICAgIHBlcmNlbnQ6IHRoaXMuZ3JhZGVyLnBlcmNlbnQsXG4gICAgICAgIH07XG4gICAgICAgIGxldCBsb2dEYXRhID0ge1xuICAgICAgICAgICAgZXZlbnQ6IFwiaHBhcnNvbnNBbnN3ZXJcIixcbiAgICAgICAgICAgIGRpdl9pZDogdGhpcy5ocGFyc29ucy5kaXZpZCxcbiAgICAgICAgICAgIGFjdDogSlNPTi5zdHJpbmdpZnkoYWN0KSxcbiAgICAgICAgICAgIGFuc3dlcjogSlNPTi5zdHJpbmdpZnkoeyBibG9ja3M6IGFjdC5hbnN3ZXIgfSksXG4gICAgICAgICAgICBwZXJjZW50OiB0aGlzLmdyYWRlci5wZXJjZW50LFxuICAgICAgICAgICAgY29ycmVjdDogYWN0LmNvcnJlY3QsXG4gICAgICAgIH07XG4gICAgICAgIGF3YWl0IHRoaXMuaHBhcnNvbnMubG9nQm9va0V2ZW50KGxvZ0RhdGEpO1xuICAgIH1cblxuICAgIC8vIFVzZWQgZm9yIGJsb2NrLWJhc2VkIGZlZWRiYWNrXG4gICAgY2hlY2tDdXJyZW50QW5zd2VyKCkge1xuICAgICAgICBpZiAoIXRoaXMuc29sdmVkKSB7XG4gICAgICAgICAgICB0aGlzLmNoZWNrQ291bnQrKztcbiAgICAgICAgICAgIHRoaXMuY2xlYXJGZWVkYmFjaygpO1xuICAgICAgICAgICAgdGhpcy5ncmFkZXIuYW5zd2VyID0gdGhpcy5jdXJyZW50QW5zd2VyQ29udGVudCgpO1xuICAgICAgICAgICAgdGhpcy5ncmFkZSA9IHRoaXMuZ3JhZGVyLmdyYWRlKCk7XG4gICAgICAgICAgICBpZiAodGhpcy5ncmFkZSA9PSBcImNvcnJlY3RcIikge1xuICAgICAgICAgICAgICAgIHRoaXMuaHBhcnNvbnMucnVuQnV0dG9uLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB0aGlzLnNvbHZlZCA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZW5kZXJGZWVkYmFjaygpIHtcbiAgICAgICAgdGhpcy5ncmFkZSA9IHRoaXMuZ3JhZGVyLmdyYWRlclN0YXRlO1xuICAgICAgICB2YXIgZmVlZGJhY2tBcmVhO1xuICAgICAgICB2YXIgYW5zd2VyQXJlYSA9IHRoaXMuYW5zd2VyQXJlYTtcbiAgICAgICAgZmVlZGJhY2tBcmVhID0gdGhpcy5tZXNzYWdlRGl2O1xuXG4gICAgICAgIGlmICh0aGlzLmdyYWRlID09PSBcImNvcnJlY3RcIikge1xuICAgICAgICAgICAgYW5zd2VyQXJlYS5jbGFzc0xpc3QuYWRkKFwiY29ycmVjdFwiKTtcbiAgICAgICAgICAgIGZlZWRiYWNrQXJlYS5zdHlsZS5kaXNwbGF5ID0gXCJcIjtcbiAgICAgICAgICAgIGZlZWRiYWNrQXJlYS5jbGFzc05hbWUgPSBcImhwX2ZlZWRiYWNrIGFsZXJ0IGFsZXJ0LWluZm9cIjtcbiAgICAgICAgICAgIGlmICh0aGlzLmNoZWNrQ291bnQgPiAxKSB7XG4gICAgICAgICAgICAgICAgZmVlZGJhY2tBcmVhLmlubmVySFRNTCA9IHQoXG4gICAgICAgICAgICAgICAgICAgIFwibXNnX3BhcnNvbl9jb3JyZWN0XCIsXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY2hlY2tDb3VudCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBmZWVkYmFja0FyZWEuaW5uZXJIVE1MID0gdChcIm1zZ19wYXJzb25fY29ycmVjdF9maXJzdF90cnlcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmNoZWNrQ291bnQgPSAwO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMuZ3JhZGUgPT09IFwiaW5jb3JyZWN0VG9vU2hvcnRcIikge1xuICAgICAgICAgICAgLy8gdG9vIGxpdHRsZSBjb2RlXG4gICAgICAgICAgICBhbnN3ZXJBcmVhLmNsYXNzTGlzdC5hZGQoXCJpbmNvcnJlY3RcIik7XG4gICAgICAgICAgICBmZWVkYmFja0FyZWEuc3R5bGUuZGlzcGxheSA9IFwiXCI7XG4gICAgICAgICAgICBmZWVkYmFja0FyZWEuY2xhc3NOYW1lID0gXCJocF9mZWVkYmFjayBhbGVydCBhbGVydC1kYW5nZXJcIjtcbiAgICAgICAgICAgIGZlZWRiYWNrQXJlYS5pbm5lckhUTUwgPSB0KFwibXNnX3BhcnNvbl90b29fc2hvcnRcIik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5ncmFkZSA9PT0gXCJpbmNvcnJlY3RNb3ZlQmxvY2tzXCIpIHtcbiAgICAgICAgICAgIHZhciBhbnN3ZXJCbG9ja3MgPSB0aGlzLmFuc3dlckFyZWEuY2hpbGRyZW47XG4gICAgICAgICAgICB2YXIgaW5Tb2x1dGlvbiA9IFtdO1xuICAgICAgICAgICAgdmFyIGluU29sdXRpb25JbmRleGVzID0gW107XG4gICAgICAgICAgICB2YXIgbm90SW5Tb2x1dGlvbiA9IFtdO1xuICAgICAgICAgICAgLy8gTWF0Y2ggZWFjaCBhbnN3ZXIgYmxvY2sgdG8gYSBzb2x1dGlvbiBwb3NpdGlvbiBieSBjb250ZW50LCBub3QgYnlcbiAgICAgICAgICAgIC8vIGJsb2NrIGluZGV4LCBzbyBpbnRlcmNoYW5nZWFibGUgYmxvY2tzIGFyZSBub3QgZmxhZ2dlZC4gRWFjaFxuICAgICAgICAgICAgLy8gc29sdXRpb24gcG9zaXRpb24gaXMgY2xhaW1lZCBhdCBtb3N0IG9uY2UsIGxlZnRtb3N0IGZpcnN0LCBzb1xuICAgICAgICAgICAgLy8gcmVwZWF0ZWQgY29udGVudCBsaW5lcyB1cCBpbiBvcmRlci5cbiAgICAgICAgICAgIHZhciBjbGFpbWVkID0gbmV3IFNldCgpO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbnN3ZXJCbG9ja3MubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICB2YXIgYmxvY2sgPSBhbnN3ZXJCbG9ja3NbaV07XG4gICAgICAgICAgICAgICAgdmFyIGNvbnRlbnQgPSB0aGlzLmJsb2NrQ29udGVudChibG9jay5kYXRhc2V0LmluZGV4KTtcbiAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSAtMTtcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHRoaXMuc29sdXRpb24ubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCFjbGFpbWVkLmhhcyhqKSAmJiB0aGlzLnNvbHV0aW9uW2pdID09PSBjb250ZW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpbmRleCA9IGo7XG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFpbWVkLmFkZChqKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmIChpbmRleCA9PSAtMSkge1xuICAgICAgICAgICAgICAgICAgICBub3RJblNvbHV0aW9uLnB1c2goYmxvY2spO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGluU29sdXRpb24ucHVzaChibG9jayk7XG4gICAgICAgICAgICAgICAgICAgIGluU29sdXRpb25JbmRleGVzLnB1c2goaW5kZXgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciBsaXNJbmRleGVzID0gdGhpcy5ncmFkZXIuaW52ZXJzZUxJU0luZGljZXMoaW5Tb2x1dGlvbkluZGV4ZXMpO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsaXNJbmRleGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgbm90SW5Tb2x1dGlvbi5wdXNoKGluU29sdXRpb25bbGlzSW5kZXhlc1tpXV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYW5zd2VyQXJlYS5jbGFzc0xpc3QuYWRkKFwiaW5jb3JyZWN0XCIpO1xuICAgICAgICAgICAgZmVlZGJhY2tBcmVhLnN0eWxlLmRpc3BsYXkgPSBcIlwiO1xuICAgICAgICAgICAgZmVlZGJhY2tBcmVhLmNsYXNzTmFtZSA9IFwiYWxlcnQgYWxlcnQtZGFuZ2VyXCI7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG5vdEluU29sdXRpb24ubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICBub3RJblNvbHV0aW9uW2ldLmNsYXNzTGlzdC5hZGQoXCJpbmNvcnJlY3RQb3NpdGlvblwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGZlZWRiYWNrQXJlYS5pbm5lckhUTUwgPSB0KFwibXNnX3BhcnNvbl93cm9uZ19vcmRlclwiKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFubm91bmNlRmVlZGJhY2soKTtcbiAgICAgICAgdGhpcy5ocGFyc29ucy5ocGFyc29uc0lucHV0LnJlZnJlc2hCbG9ja0FyaWEoKTtcbiAgICB9XG5cbiAgICBhbm5vdW5jZUZlZWRiYWNrKG1lc3NhZ2UgPSB0aGlzLm1lc3NhZ2VEaXYudGV4dENvbnRlbnQudHJpbSgpKSB7XG4gICAgICAgIGlmICh0aGlzLmZlZWRiYWNrQW5ub3VuY2VtZW50VGltZW91dCkge1xuICAgICAgICAgICAgY2xlYXJUaW1lb3V0KHRoaXMuZmVlZGJhY2tBbm5vdW5jZW1lbnRUaW1lb3V0KTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmZlZWRiYWNrTGl2ZVJlZ2lvbi50ZXh0Q29udGVudCA9IFwiXCI7XG4gICAgICAgIHRoaXMuZmVlZGJhY2tBbm5vdW5jZW1lbnRUaW1lb3V0ID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLmZlZWRiYWNrTGl2ZVJlZ2lvbi50ZXh0Q29udGVudCA9IG1lc3NhZ2U7XG4gICAgICAgICAgICB0aGlzLmZlZWRiYWNrQW5ub3VuY2VtZW50VGltZW91dCA9IG51bGw7XG4gICAgICAgIH0sIDEwKTtcbiAgICB9XG5cbiAgICAvLyBGZWVkYmFjayBVSSBmb3IgQmxvY2stYmFzZWQgRmVlZGJhY2tcbiAgICBjbGVhckZlZWRiYWNrKCkge1xuICAgICAgICB0aGlzLmFuc3dlckFyZWEuY2xhc3NMaXN0LnJlbW92ZShcImluY29ycmVjdFwiLCBcImNvcnJlY3RcIik7XG4gICAgICAgIHZhciBjaGlsZHJlbiA9IHRoaXMuYW5zd2VyQXJlYS5jaGlsZE5vZGVzO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBjaGlsZHJlbltpXS5jbGFzc0xpc3QucmVtb3ZlKFxuICAgICAgICAgICAgICAgIFwiY29ycmVjdFBvc2l0aW9uXCIsXG4gICAgICAgICAgICAgICAgXCJpbmNvcnJlY3RQb3NpdGlvblwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1lc3NhZ2VEaXYuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgICAgICBpZiAodGhpcy5mZWVkYmFja0Fubm91bmNlbWVudFRpbWVvdXQpIHtcbiAgICAgICAgICAgIGNsZWFyVGltZW91dCh0aGlzLmZlZWRiYWNrQW5ub3VuY2VtZW50VGltZW91dCk7XG4gICAgICAgICAgICB0aGlzLmZlZWRiYWNrQW5ub3VuY2VtZW50VGltZW91dCA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5mZWVkYmFja0xpdmVSZWdpb24udGV4dENvbnRlbnQgPSBcIlwiO1xuICAgICAgICB0aGlzLmhwYXJzb25zLmhwYXJzb25zSW5wdXQucmVmcmVzaEJsb2NrQXJpYSgpO1xuICAgIH1cblxuICAgIHJlc2V0KCkge1xuICAgICAgICBpZiAodGhpcy5zb2x2ZWQpIHtcbiAgICAgICAgICAgIHRoaXMuY2hlY2tDb3VudCA9IDA7XG4gICAgICAgICAgICB0aGlzLmhwYXJzb25zLnJ1bkJ1dHRvbi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5zb2x2ZWQgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNsZWFyRmVlZGJhY2soKTtcbiAgICAgICAgdGhpcy5hbm5vdW5jZUZlZWRiYWNrKHQoXCJtc2dfaHBhcnNvbnNfYmxvY2tzX3Jlc2V0XCIpKTtcbiAgICB9XG59XG4iLCJpbXBvcnQgSFBhcnNvbnNGZWVkYmFjayBmcm9tIFwiLi9ocGFyc29uc0ZlZWRiYWNrXCI7XG5pbXBvcnQgaW5pdFNxbEpzIGZyb20gXCJzcWwuanMvZGlzdC9zcWwtd2FzbS5qc1wiO1xuaW1wb3J0IHsgdCB9IGZyb20gXCIuLi8uLi9jb21tb24vanMvcnNpMThuLmpzXCI7XG5pbXBvcnQgeyBjcmVhdGVSZXN1bHRUYWJsZSB9IGZyb20gXCIuLi8uLi9jb21tb24vanMvcmVzdWx0VGFibGUuanNcIjtcblxudmFyIGFsbERidXJscyA9IHt9O1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTUUxGZWVkYmFjayBleHRlbmRzIEhQYXJzb25zRmVlZGJhY2sge1xuICAgIGNyZWF0ZU91dHB1dCgpIHtcbiAgICAgICAgdmFyIG91dERpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIG91dERpdi5jbGFzc0xpc3QuYWRkKFwiaHBfb3V0cHV0XCIpO1xuICAgICAgICB0aGlzLm91dERpdiA9IG91dERpdjtcbiAgICAgICAgdGhpcy5vdXRwdXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicHJlXCIpO1xuICAgICAgICB0aGlzLm91dHB1dC5pZCA9IHRoaXMuaHBhcnNvbnMuZGl2aWQgKyBcIl9zdGRvdXRcIjtcbiAgICAgICAgdGhpcy5vdXRwdXQuc3R5bGUudmlzaWJpbGl0eSA9IFwiaGlkZGVuXCI7XG4gICAgICAgIHZhciBjbGVhckRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIGNsZWFyRGl2LnN0eWxlLmNsZWFyID0gXCJib3RoXCI7IC8vIG5lZWRlZCB0byBtYWtlIHBhcmVudCBkaXYgcmVzaXplIHByb3Blcmx5XG4gICAgICAgIHRoaXMuaHBhcnNvbnMub3V0ZXJEaXYuYXBwZW5kQ2hpbGQoY2xlYXJEaXYpO1xuICAgICAgICBvdXREaXYuYXBwZW5kQ2hpbGQodGhpcy5vdXRwdXQpO1xuICAgICAgICB0aGlzLmhwYXJzb25zLm91dGVyRGl2LmFwcGVuZENoaWxkKG91dERpdik7XG4gICAgICAgIGNsZWFyRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgY2xlYXJEaXYuc3R5bGUuY2xlYXIgPSBcImJvdGhcIjsgLy8gbmVlZGVkIHRvIG1ha2UgcGFyZW50IGRpdiByZXNpemUgcHJvcGVybHlcbiAgICAgICAgdGhpcy5ocGFyc29ucy5vdXRlckRpdi5hcHBlbmRDaGlsZChjbGVhckRpdik7XG4gICAgfVxuXG4gICAgcmVuZGVyRmVlZGJhY2soKSB7XG4gICAgICAgIGlmICh0aGlzLnRlc3RSZXN1bHQpIHtcbiAgICAgICAgICAgIHRoaXMub3V0cHV0LnRleHRDb250ZW50ID0gdGhpcy50ZXN0UmVzdWx0O1xuICAgICAgICAgICAgdGhpcy5vdXRwdXQuc3R5bGUudmlzaWJpbGl0eSA9IFwidmlzaWJsZVwiO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMub3V0RGl2LnN0eWxlLmRpc3BsYXkgPSBcImJsb2NrXCI7IC8vIGhwYXJzb25zLmNzcyBoaWRlcyAuaHBfb3V0cHV0XG4gICAgfVxuXG4gICAgY2xlYXJGZWVkYmFjaygpIHtcbiAgICAgICAgdGhpcy5vdXREaXYuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgIH1cblxuICAgIHJlc2V0KCkge1xuICAgICAgICB0aGlzLmNsZWFyRmVlZGJhY2soKTtcbiAgICB9XG5cbiAgICBpbml0KCkge1xuICAgICAgICAvLyBhZGFwdGVkIGZyb20gYWN0aXZlY29kZS1zcWxcbiAgICAgICAgLy8gZm5wcmVmaXggc2V0cyB0aGUgcGF0aCB0byBsb2FkIHRoZSBzcWwtd2FzbS53YXNtIGZpbGVcbiAgICAgICAgdmFyIGJvb2twcmVmaXg7XG4gICAgICAgIHZhciBmbnByZWZpeDtcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgZUJvb2tDb25maWcudXNlUnVuZXN0b25lU2VydmljZXMgfHxcbiAgICAgICAgICAgIHdpbmRvdy5sb2NhdGlvbi5zZWFyY2guaW5jbHVkZXMoXCJtb2RlPWJyb3dzaW5nXCIpXG4gICAgICAgICkge1xuICAgICAgICAgICAgYm9va3ByZWZpeCA9IGAvYm9va3MvcHVibGlzaGVkLyR7ZUJvb2tDb25maWcuYmFzZWNvdXJzZX1gO1xuICAgICAgICAgICAgZm5wcmVmaXggPSBib29rcHJlZml4ICsgXCIvX3N0YXRpY1wiO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gVGhlIGVsc2UgY2xhdXNlIGhhbmRsZXMgdGhlIGNhc2Ugd2hlcmUgeW91IGFyZSBidWlsZGluZyBmb3IgYSBzdGF0aWMgd2ViIGJyb3dzZXJcbiAgICAgICAgICAgIGJvb2twcmVmaXggPSBcIlwiO1xuICAgICAgICAgICAgZm5wcmVmaXggPSBcIi9fc3RhdGljXCI7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IFNRTGNvbmZpZyA9IHtcbiAgICAgICAgICAgIGxvY2F0ZUZpbGU6IChmaWxlbmFtZSkgPT4gYCR7Zm5wcmVmaXh9LyR7ZmlsZW5hbWV9YCxcbiAgICAgICAgfTtcbiAgICAgICAgdmFyIHNlbGYgPSB0aGlzLmhwYXJzb25zO1xuICAgICAgICBpbml0U3FsSnMoU1FMY29uZmlnKS50aGVuKGZ1bmN0aW9uIChTUUwpIHtcbiAgICAgICAgICAgIC8vIHNldCB1cCBjYWxsIHRvIGxvYWQgZGF0YWJhc2UgYXN5bmNocm9ub3VzbHkgaWYgZ2l2ZW5cbiAgICAgICAgICAgIGlmIChzZWxmLmRidXJsKSB7XG4gICAgICAgICAgICAgICAgaWYgKHNlbGYuZGJ1cmwuc3RhcnRzV2l0aChcIi9fc3RhdGljXCIpKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlbGYuZGJ1cmwgPSBgJHtib29rcHJlZml4fSR7c2VsZi5kYnVybH1gO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBzZWxmLnJ1bkJ1dHRvbi5zZXRBdHRyaWJ1dGUoXCJkaXNhYmxlZFwiLCBcImRpc2FibGVkXCIpO1xuICAgICAgICAgICAgICAgIGxldCBidXR0b25UZXh0ID0gc2VsZi5ydW5CdXR0b24udGV4dENvbnRlbnQ7XG4gICAgICAgICAgICAgICAgc2VsZi5ydW5CdXR0b24udGV4dENvbnRlbnQgPSBcIkxvYWRpbmcgZGF0YWJhc2UuLi5cIjtcbiAgICAgICAgICAgICAgICBpZiAoIShzZWxmLmRidXJsIGluIGFsbERidXJscykpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHJlc29sdmVGbjtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJvbWlzZSA9IG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlRm4gPSByZXNvbHZlO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgYWxsRGJ1cmxzW3NlbGYuZGJ1cmxdID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdHVzOiBcImxvYWRpbmdcIixcbiAgICAgICAgICAgICAgICAgICAgICAgIHhXYWl0Rm9yOiB7IHByb21pc2UsIHJlc29sdmU6IHJlc29sdmVGbiB9LFxuICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChhbGxEYnVybHNbc2VsZi5kYnVybF0uc3RhdHVzID09IFwibG9hZGluZ1wiKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBhbGxEYnVybHNbc2VsZi5kYnVybF0ueFdhaXRGb3IucHJvbWlzZS50aGVuKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2VsZi5kYiA9IGFsbERidXJsc1tzZWxmLmRidXJsXS5kYk9iamVjdDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2VsZi5ydW5CdXR0b24ucmVtb3ZlQXR0cmlidXRlKFwiZGlzYWJsZWRcIik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNlbGYucnVuQnV0dG9uLnRleHRDb250ZW50ID0gYnV0dG9uVGV4dDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBzZWxmLmRiID0gYWxsRGJ1cmxzW3NlbGYuZGJ1cmxdLmRiT2JqZWN0O1xuICAgICAgICAgICAgICAgICAgICBzZWxmLnJ1bkJ1dHRvbi5yZW1vdmVBdHRyaWJ1dGUoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgICAgICAgICAgICAgc2VsZi5ydW5CdXR0b24udGV4dENvbnRlbnQgPSBidXR0b25UZXh0O1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHZhciB4aHIgPSBuZXcgWE1MSHR0cFJlcXVlc3QoKTtcbiAgICAgICAgICAgICAgICAvLyBGb3IgZXhhbXBsZTogaHR0cHM6Ly9naXRodWIuY29tL2xlcm9jaGEvY2hpbm9vay1kYXRhYmFzZS9yYXcvbWFzdGVyL0NoaW5vb2tEYXRhYmFzZS9EYXRhU291cmNlcy9DaGlub29rX1NxbGl0ZS5zcWxpdGVcbiAgICAgICAgICAgICAgICB4aHIub3BlbihcIkdFVFwiLCBzZWxmLmRidXJsLCB0cnVlKTtcbiAgICAgICAgICAgICAgICB4aHIucmVzcG9uc2VUeXBlID0gXCJhcnJheWJ1ZmZlclwiO1xuICAgICAgICAgICAgICAgIHhoci5vbmxvYWQgPSAoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB2YXIgdUludDhBcnJheSA9IG5ldyBVaW50OEFycmF5KHhoci5yZXNwb25zZSk7XG4gICAgICAgICAgICAgICAgICAgIHNlbGYuZGIgPSBuZXcgU1FMLkRhdGFiYXNlKHVJbnQ4QXJyYXkpO1xuICAgICAgICAgICAgICAgICAgICBhbGxEYnVybHNbc2VsZi5kYnVybF0uZGJPYmplY3QgPSBzZWxmLmRiO1xuICAgICAgICAgICAgICAgICAgICBzZWxmLnJ1bkJ1dHRvbi50ZXh0Q29udGVudCA9IGJ1dHRvblRleHQ7XG4gICAgICAgICAgICAgICAgICAgIHNlbGYucnVuQnV0dG9uLnJlbW92ZUF0dHJpYnV0ZShcImRpc2FibGVkXCIpO1xuICAgICAgICAgICAgICAgICAgICBhbGxEYnVybHNbc2VsZi5kYnVybF0uZGIgPSB1SW50OEFycmF5O1xuICAgICAgICAgICAgICAgICAgICBhbGxEYnVybHNbc2VsZi5kYnVybF0uc3RhdHVzID0gXCJyZWFkeVwiO1xuICAgICAgICAgICAgICAgICAgICBhbGxEYnVybHNbc2VsZi5kYnVybF0ueFdhaXRGb3IucmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgICAgICAvLyBjb250ZW50cyBpcyBub3cgW3tjb2x1bW5zOlsnY29sMScsJ2NvbDInLC4uLl0sIHZhbHVlczpbW2ZpcnN0IHJvd10sIFtzZWNvbmQgcm93XSwgLi4uXX1dXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICB4aHIuc2VuZCgpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBzZWxmLmRiID0gbmV3IFNRTC5EYXRhYmFzZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBhZGFwdGVkIGZyb20gYWN0aXZlY29kZSAtIFNRTFxuICAgIGFzeW5jIHJ1bkJ1dHRvbkhhbmRsZXIoKSB7XG4gICAgICAgIC8vIERpc2FibGUgdGhlIHJ1biBidXR0b24gdW50aWwgdGhlIHJ1biBpcyBmaW5pc2hlZC5cbiAgICAgICAgdGhpcy5ocGFyc29ucy5ydW5CdXR0b24uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5ydW5Qcm9nKCk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGB0aGVyZSB3YXMgYW4gZXJyb3IgJHtlfSBydW5uaW5nIHRoZSBjb2RlYCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5sb2dDdXJyZW50QW5zd2VyKCk7XG4gICAgICAgIHRoaXMucmVuZGVyRmVlZGJhY2soKTtcbiAgICAgICAgLy8gVGhlIHJ1biBpcyBmaW5pc2hlZDsgcmUtZW5hYmxlIHRoZSBidXR0b24uXG4gICAgICAgIHRoaXMuaHBhcnNvbnMucnVuQnV0dG9uLmRpc2FibGVkID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gYWRhcHRlZCBmcm9tIGFjdGl2ZWNvZGUtc3FsXG4gICAgYXN5bmMgcnVuUHJvZygpIHtcbiAgICAgICAgLy8gQ2xlYXIgYW55IG9sZCByZXN1bHRzXG4gICAgICAgIGxldCBkaXZpZCA9IHRoaXMuaHBhcnNvbnMuZGl2aWQgKyBcIl9zcWxfb3V0XCI7XG4gICAgICAgIGxldCByZXNwRGl2ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoZGl2aWQpO1xuICAgICAgICBpZiAocmVzcERpdikge1xuICAgICAgICAgICAgcmVzcERpdi5wYXJlbnRFbGVtZW50LnJlbW92ZUNoaWxkKHJlc3BEaXYpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMub3V0cHV0LnRleHRDb250ZW50ID0gXCJcIjtcbiAgICAgICAgLy8gY3JlYXRpbmcgbmV3IHJlc3VsdHMgZGl2XG4gICAgICAgIHJlc3BEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICByZXNwRGl2LmlkID0gZGl2aWQ7XG4gICAgICAgIHRoaXMub3V0RGl2LmFwcGVuZENoaWxkKHJlc3BEaXYpO1xuICAgICAgICAvLyBzaG93IHRoZSBvdXRwdXQgZGl2XG4gICAgICAgIHRoaXMub3V0RGl2LnN0eWxlLmRpc3BsYXkgPSBcImJsb2NrXCI7IC8vIGhwYXJzb25zLmNzcyBoaWRlcyAuaHBfb3V0cHV0XG5cbiAgICAgICAgLy8gUnVuIHRoaXMgcXVlcnlcbiAgICAgICAgbGV0IHF1ZXJ5ID0gYXdhaXQgdGhpcy5idWlsZFByb2coKTtcbiAgICAgICAgaWYgKCF0aGlzLmhwYXJzb25zLmRiKSB7XG4gICAgICAgICAgICB0aGlzLm91dHB1dC50ZXh0Q29udGVudCA9IGBFcnJvcjogRGF0YWJhc2Ugbm90IGluaXRpYWxpemVkISBEQlVSTDogJHt0aGlzLmhwYXJzb25zLmRidXJsfWA7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBXaGVuIGhhdmluZyBwcmVmaXgvc3VmZml4LCB0aGUgdmlzdWFsaXphdGlvbiBpcyBjb25zaXN0ZW50IHdpdGggXCJzaG93bGFzdHNxbFwiIG9wdGlvbiBvZiBzcWwgYWN0aXZlY29kZTpcbiAgICAgICAgLy8gICAgICAgIG9ubHkgdmlzdWFsaXplIGxhc3QgZW50cnlcblxuICAgICAgICBsZXQgZXhlY3V0aW9uU3VjY2Vzc0ZsYWcgPSB0cnVlO1xuICAgICAgICAvLyBleGVjdXRpbmcgaGlkZGVuIHByZWZpeCBpZiBleGlzdFxuICAgICAgICBpZiAocXVlcnkucHJlZml4KSB7XG4gICAgICAgICAgICB0aGlzLnByZWZpeHJlc3VsdHMgPSB0aGlzLmV4ZWN1dGVJdGVyYXRlZFN0YXRlbWVudHMoXG4gICAgICAgICAgICAgICAgdGhpcy5ocGFyc29ucy5kYi5pdGVyYXRlU3RhdGVtZW50cyhxdWVyeS5wcmVmaXgpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmICh0aGlzLnByZWZpeHJlc3VsdHMuYXQoLTEpLnN0YXR1cyA9PSBcImZhaWx1cmVcIikge1xuICAgICAgICAgICAgICAgIC8vIGlmIGVycm9yIG9jY3VyZWQgaW4gaGlkZGVuIHByZWZpeCwgbG9nIGFuZCBzdG9wIGV4ZWN1dGluZyB0aGUgcmVzdFxuICAgICAgICAgICAgICAgIHRoaXMudmlzdWFsaXplUmVzdWx0cyhcbiAgICAgICAgICAgICAgICAgICAgcmVzcERpdixcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wcmVmaXhyZXN1bHRzLFxuICAgICAgICAgICAgICAgICAgICBcIkVycm9yIGV4ZWN1dGluZyBoaWRkZW4gY29kZSBpbiBwcmVmaXhcIixcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIGV4ZWN1dGlvblN1Y2Nlc3NGbGFnID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBleGVjdXRpbmcgc3R1ZGVudCBpbnB1dCBpbiBtaWNybyBQYXJzb25zXG4gICAgICAgIGlmIChleGVjdXRpb25TdWNjZXNzRmxhZykge1xuICAgICAgICAgICAgdGhpcy5yZXN1bHRzID0gdGhpcy5leGVjdXRlSXRlcmF0ZWRTdGF0ZW1lbnRzKFxuICAgICAgICAgICAgICAgIHRoaXMuaHBhcnNvbnMuZGIuaXRlcmF0ZVN0YXRlbWVudHMocXVlcnkuaW5wdXQpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmICh0aGlzLnJlc3VsdHMuYXQoLTEpLnN0YXR1cyA9PSBcImZhaWx1cmVcIikge1xuICAgICAgICAgICAgICAgIC8vIGlmIGVycm9yIG9jY3VyZWQgaW4gc3R1ZGVudCBpbnB1dCwgc3RvcCBleGVjdXRpbmcgc3VmZml4L3VuaXR0dGVzdFxuICAgICAgICAgICAgICAgIC8vIGFuZCB2aXN1YWxpemUgdGhlIGVycm9yXG4gICAgICAgICAgICAgICAgdGhpcy52aXN1YWxpemVSZXN1bHRzKHJlc3BEaXYsIHRoaXMucmVzdWx0cyk7XG4gICAgICAgICAgICAgICAgZXhlY3V0aW9uU3VjY2Vzc0ZsYWcgPSBmYWxzZTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIXF1ZXJ5LnN1ZmZpeCkge1xuICAgICAgICAgICAgICAgIHRoaXMudmlzdWFsaXplUmVzdWx0cyhyZXNwRGl2LCB0aGlzLnJlc3VsdHMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gZXhlY3V0aW5nIGhpZGRlbiBzdWZmaXggaWYgZXhpc3RcbiAgICAgICAgLy8gSW4gbW9zdCBjYXNlcyB0aGUgc3VmZml4IGlzIGp1c3QgXCJzZWxlY3QgKiBmcm9tIHhcIiB0b1xuICAgICAgICAvLyAgICBnZXQgYWxsIGRhdGEgZnJvbSB0aGUgdGFibGUgdG8gc2VlIGlmIHRoZSBvcGVyYXRpb25zIHRoZSB0YWJsZSBpcyBjb3JyZWN0XG4gICAgICAgIGlmIChleGVjdXRpb25TdWNjZXNzRmxhZyAmJiBxdWVyeS5zdWZmaXgpIHtcbiAgICAgICAgICAgIHRoaXMuc3VmZml4cmVzdWx0cyA9IHRoaXMuZXhlY3V0ZUl0ZXJhdGVkU3RhdGVtZW50cyhcbiAgICAgICAgICAgICAgICB0aGlzLmhwYXJzb25zLmRiLml0ZXJhdGVTdGF0ZW1lbnRzKHF1ZXJ5LnN1ZmZpeCksXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgaWYgKHRoaXMuc3VmZml4cmVzdWx0cy5hdCgtMSkuc3RhdHVzID09IFwiZmFpbHVyZVwiKSB7XG4gICAgICAgICAgICAgICAgLy8gaWYgZXJyb3Igb2NjdXJlZCBpbiBoaWRkZW4gc3VmZml4LCB2aXN1YWxpemUgdGhlIHJlc3VsdHNcbiAgICAgICAgICAgICAgICB0aGlzLnZpc3VhbGl6ZVJlc3VsdHMoXG4gICAgICAgICAgICAgICAgICAgIHJlc3BEaXYsXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc3VmZml4cmVzdWx0cyxcbiAgICAgICAgICAgICAgICAgICAgXCJFcnJvciBleGVjdXRpbmcgaGlkZGVuIGNvZGUgaW4gc3VmZml4XCIsXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICBleGVjdXRpb25TdWNjZXNzRmxhZyA9IGZhbHNlO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLnZpc3VhbGl6ZVJlc3VsdHMocmVzcERpdiwgdGhpcy5zdWZmaXhyZXN1bHRzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIE5vdyBoYW5kbGUgYXV0b2dyYWRpbmdcbiAgICAgICAgLy8gYXV0b2dyYWRpbmcgdGFrZXMgdGhlIHJlc3VsdHMgb2YgdGhlIGhpZGRlbiBzdWZmaXggaWYgZXhpc3RcbiAgICAgICAgLy8gb3RoZXJ3aXNlIHRha2UgdGhlIHJlc3VsdCBvZiBzdHVkZW50IGlucHV0XG4gICAgICAgIGlmICh0aGlzLmhwYXJzb25zLnVuaXR0ZXN0KSB7XG4gICAgICAgICAgICBpZiAoZXhlY3V0aW9uU3VjY2Vzc0ZsYWcpIHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5zdWZmaXhyZXN1bHRzKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudGVzdFJlc3VsdCA9IHRoaXMuYXV0b2dyYWRlKFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zdWZmaXhyZXN1bHRzW3RoaXMuc3VmZml4cmVzdWx0cy5sZW5ndGggLSAxXSxcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnRlc3RSZXN1bHQgPSB0aGlzLmF1dG9ncmFkZShcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucmVzdWx0c1t0aGlzLnJlc3VsdHMubGVuZ3RoIC0gMV0sXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAvLyB1bml0IHRlc3QgcmVzdWx0cyB3aGVuIGV4ZWN1dGlvbiBmYWlsZWRcbiAgICAgICAgICAgICAgICB0aGlzLnBhc3NlZCA9IDA7XG4gICAgICAgICAgICAgICAgdGhpcy5mYWlsZWQgPSAwO1xuICAgICAgICAgICAgICAgIHRoaXMucGVyY2VudCA9IE5hTjtcbiAgICAgICAgICAgICAgICB0aGlzLnVuaXRfcmVzdWx0cyA9IGBwZXJjZW50OiR7dGhpcy5wZXJjZW50fTpwYXNzZWQ6JHt0aGlzLnBhc3NlZH06ZmFpbGVkOiR7dGhpcy5mYWlsZWR9YDtcbiAgICAgICAgICAgICAgICAvLyBEbyBub3Qgc2hvdyB1bml0dGVzdCByZXN1bHRzIGlmIGV4ZWN1dGlvbiBmYWlsZWRcbiAgICAgICAgICAgICAgICB0aGlzLm91dHB1dC5zdHlsZS52aXNpYmlsaXR5ID0gXCJoaWRkZW5cIjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMub3V0cHV0LnN0eWxlLnZpc2liaWxpdHkgPSBcImhpZGRlblwiO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShcImRvbmVcIik7XG4gICAgfVxuXG4gICAgLy8gUmVmYWN0b3JlZCBmcm9tIGFjdGl2ZWNvZGUtc3FsLlxuICAgIC8vIFRha2VzIGl0ZXJhdGVkIHN0YXRlbWVudHMgZnJvbSBkYi5pdGVyYXRlU3RhdGVtbnRzKHF1ZXJ5U3RyaW5nKVxuICAgIC8vIFJldHVybnMgQXJyYXk8cmVzdWx0PjpcbiAgICAvKiBlYWNoIHJlc3VsdDoge1xuICAgICAgICBzdGF0dXM6IFwic3VjY2Vzc1wiIG9yIFwiZmFsaXVyZVwiLFxuICAgICAgICAvLyBmb3IgU0VMRUNUIHN0YXRlbWVudHMgKD8pOlxuICAgICAgICBjb2x1bW5zOiBudW1iZXIgb2YgY29sdW1ucyxcbiAgICAgICAgdmFsdWVzOiBkYXRhLFxuICAgICAgICByb3djb3VudDogbnVtYmVyIG9mIHJvd3MgaW4gZGF0YSxcbiAgICAgICAgLy8gZm9yIElOU0VSVCwgVVBEQVRFLCBERUxFVEU6XG4gICAgICAgIG9wZXJhdGlvbjogXCJJTlNFUlRcIiwgXCJVUERBVEVcIiwgb3IgXCJERUxFVEVcIixcbiAgICAgICAgcm93Y291bnQ6IG51bWJlciBvZiByb3dzIG1vZGlmaWVkLFxuICAgICAgICAvLyB3aGVuIGVycm9yIG9jY3VycmVkIChhc2lkZSBmcm9tIHN0YXR1cyk6XG4gICAgICAgIG1lc3NhZ2U6IGVycm9yIG1lc3NhZ2UsXG4gICAgICAgIHNxbDogcmVtYWluaW5nIFNRTCAoPylcbiAgICAgICAgLy8gd2hlbiBubyBxdWVyaWVzIHdlcmUgZXhlY3V0ZWQ6XG4gICAgICAgIG1lc3NhZ2U6IFwibm8gcXVlcmllcyBzdWJtaXR0ZWRcIlxuICAgIH0qL1xuICAgIC8vIElmIGFuIGVycm9yIG9jY3VycyBpdCB3aWxsIHN0b3AgZXhlY3V0aW5nIHRoZSByZXN0IG9mIHF1ZXJpZXMgaW4gaXQuXG4gICAgLy8gVGh1cyB0aGUgZXJyb3IgcmVzdWx0IHdpbGwgYWx3YXlzIGJlIHRoZSBsYXN0IGl0ZW0uXG4gICAgZXhlY3V0ZUl0ZXJhdGVkU3RhdGVtZW50cyhpdCkge1xuICAgICAgICBsZXQgcmVzdWx0cyA9IFtdO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgZm9yIChsZXQgc3RhdGVtZW50IG9mIGl0KSB7XG4gICAgICAgICAgICAgICAgbGV0IGNvbHVtbnMgPSBzdGF0ZW1lbnQuZ2V0Q29sdW1uTmFtZXMoKTtcbiAgICAgICAgICAgICAgICBpZiAoY29sdW1ucy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIGRhdGEhIHByb2JhYmx5IGEgU0VMRUNUXG4gICAgICAgICAgICAgICAgICAgIGxldCBkYXRhID0gW107XG4gICAgICAgICAgICAgICAgICAgIHdoaWxlIChzdGF0ZW1lbnQuc3RlcCgpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLnB1c2goc3RhdGVtZW50LmdldCgpKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICByZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdHVzOiBcInN1Y2Nlc3NcIixcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbHVtbnM6IGNvbHVtbnMsXG4gICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IGRhdGEsXG4gICAgICAgICAgICAgICAgICAgICAgICByb3djb3VudDogZGF0YS5sZW5ndGgsXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGxldCBuc3FsID0gc3RhdGVtZW50LmdldE5vcm1hbGl6ZWRTUUwoKTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHByZWZpeCA9IG5zcWwuc3Vic3RyKDAsIDYpLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgICAgICAgICAgICAgIHN0YXRlbWVudC5zdGVwKCk7IC8vIGV4ZWN1dGUgdGhlIHF1ZXJ5XG4gICAgICAgICAgICAgICAgICAgIC8vIFRyeSB0byBkZXRlY3QgSU5TRVJUL1VQREFURS9ERUxFVEUgdG8gZ2l2ZSBmcmllbmRseSBmZWVkYmFja1xuICAgICAgICAgICAgICAgICAgICAvLyBvbiByb3dzIG1vZGlmaWVkIC0gdW5mb3J0dW5hdGVseSwgdGhpcyB3b24ndCBjYXRjaCBzdWNoIHF1ZXJpZXNcbiAgICAgICAgICAgICAgICAgICAgLy8gaWYgdGhleSB1c2UgQ1RFcy4gIFRoZXJlIHNlZW1zIHRvIGJlIG5vIHJlbGlhYmxlIHdheSBvZiBrbm93aW5nXG4gICAgICAgICAgICAgICAgICAgIC8vIHdoZW4gYSBTUUxpdGUgcXVlcnkgYWN0dWFsbHkgbW9kaWZpZWQgZGF0YS5cbiAgICAgICAgICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgcHJlZml4ID09PSBcImluc2VydFwiIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICBwcmVmaXggPT09IFwidXBkYXRlXCIgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgIHByZWZpeCA9PT0gXCJkZWxldGVcIlxuICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc3VsdHMucHVzaCh7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdHVzOiBcInN1Y2Nlc3NcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcGVyYXRpb246IHByZWZpeCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByb3djb3VudDogdGhpcy5ocGFyc29ucy5kYi5nZXRSb3dzTW9kaWZpZWQoKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzdWx0cy5wdXNoKHsgc3RhdHVzOiBcInN1Y2Nlc3NcIiB9KTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgcmVzdWx0cy5wdXNoKHtcbiAgICAgICAgICAgICAgICBzdGF0dXM6IFwiZmFpbHVyZVwiLFxuICAgICAgICAgICAgICAgIG1lc3NhZ2U6IGUudG9TdHJpbmcoKSxcbiAgICAgICAgICAgICAgICBzcWw6IGl0LmdldFJlbWFpbmluZ1NRTCgpLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHJlc3VsdHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICByZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgIHN0YXR1czogXCJmYWlsdXJlXCIsXG4gICAgICAgICAgICAgICAgbWVzc2FnZTogXCJObyBxdWVyaWVzIHN1Ym1pdHRlZC5cIixcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZXN1bHRzO1xuICAgIH1cblxuICAgIC8vIG91dHB1dCB0aGUgcmVzdWx0cyBpbiB0aGUgcmVzdWx0QXJyYXkoQXJyYXk8cmVzdWx0cz4pLlxuICAgIC8vIGNvbnRhaW5lcjogdGhlIGNvbnRhaW5lciB0aGF0IGNvbnRhaW5zIHRoZSByZXN1bHRzXG4gICAgLy8gcmVzdWx0QXJyYXkgKEFycmF5PHJlc3VsdD4pOiBzZWUgZXhlY3V0ZUl0ZXJhdGVkU3RhdGVtZW50c1xuICAgIC8vIEVhY2ggcmVzdWx0IHdpbGwgYmUgaW4gYSBzZXBhcmF0ZSByb3cuXG4gICAgLy8gZGV2Tm90ZSB3aWxsIGJlIGRpc3BsYXllZCBpbiB0aGUgdG9wIHJvdyBpZiBleGlzdDtcbiAgICAvLyAgICAgaXQgdXN1YWxseSB3b24ndCBoYXBwZW4gdW5sZXNzIHNvbWV0aGluZyBpcyB3cm9uZyB3aXRoIHByZWZpeCBhbmQgc3VmZml4LlxuICAgIC8vICAgICAoXCJlcnJvciBleGVjdXRpb24gcHJlZml4L3N1ZmZpeFwiKVxuICAgIHZpc3VhbGl6ZVJlc3VsdHMoY29udGFpbmVyLCByZXN1bHRBcnJheSwgZGV2Tm90ZSkge1xuICAgICAgICBpZiAoZGV2Tm90ZSkge1xuICAgICAgICAgICAgbGV0IHNlY3Rpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICAgICAgc2VjdGlvbi5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBcImhwX3NxbF9yZXN1bHRcIik7XG4gICAgICAgICAgICBjb250YWluZXIuYXBwZW5kQ2hpbGQoc2VjdGlvbik7XG4gICAgICAgICAgICBsZXQgbWVzc2FnZUJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwcmVcIik7XG4gICAgICAgICAgICBtZXNzYWdlQm94LnRleHRDb250ZW50ID0gZGV2Tm90ZTtcbiAgICAgICAgICAgIG1lc3NhZ2VCb3guc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJocF9zcWxfcmVzdWx0X2ZhaWx1cmVcIik7XG4gICAgICAgICAgICBzZWN0aW9uLmFwcGVuZENoaWxkKG1lc3NhZ2VCb3gpO1xuICAgICAgICB9XG4gICAgICAgIGZvciAobGV0IHIgb2YgcmVzdWx0QXJyYXkpIHtcbiAgICAgICAgICAgIGxldCBzZWN0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgICAgIHNlY3Rpb24uc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJocF9zcWxfcmVzdWx0XCIpO1xuICAgICAgICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKHNlY3Rpb24pO1xuICAgICAgICAgICAgaWYgKHIuc3RhdHVzID09PSBcInN1Y2Nlc3NcIikge1xuICAgICAgICAgICAgICAgIGlmIChyLmNvbHVtbnMpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHRhYmxlRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgICAgICAgICAgICAgc2VjdGlvbi5hcHBlbmRDaGlsZCh0YWJsZURpdik7XG4gICAgICAgICAgICAgICAgICAgIGxldCBtYXhIZWlnaHQgPSAzNTA7XG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHRBcnJheS5sZW5ndGggPiAxKSBtYXhIZWlnaHQgPSAyMDA7IC8vIG1heCBoZWlnaHQgc21hbGxlciBpZiBsb3RzIG9mIHJlc3VsdHNcbiAgICAgICAgICAgICAgICAgICAgY3JlYXRlUmVzdWx0VGFibGUoXG4gICAgICAgICAgICAgICAgICAgICAgICByLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGFibGVEaXYsXG4gICAgICAgICAgICAgICAgICAgICAgICBtYXhIZWlnaHQsXG4gICAgICAgICAgICAgICAgICAgICAgICB0KFwibXNnX2hwYXJzb25zX3F1ZXJ5X3Jlc3VsdHNcIiksXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgIGxldCBtZXNzYWdlQm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInByZVwiKTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHJtc2cgPSByLnJvd2NvdW50ICE9PSAxID8gXCIgcm93cyBcIiA6IFwiIHJvdyBcIjtcbiAgICAgICAgICAgICAgICAgICAgbGV0IG1zZyA9IFwiXCIgKyByLnJvd2NvdW50ICsgcm1zZyArIFwicmV0dXJuZWRcIjtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHIucm93Y291bnQgPiAxMDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1zZyA9IG1zZyArIFwiIChvbmx5IGZpcnN0IDEwMCByb3dzIGRpc3BsYXllZClcIjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBtc2cgPSBtc2cgKyBcIi5cIjtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZUJveC50ZXh0Q29udGVudCA9IG1zZztcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZUJveC5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBcImhwX3NxbF9yZXN1bHRfc3VjY2Vzc1wiKTtcbiAgICAgICAgICAgICAgICAgICAgc2VjdGlvbi5hcHBlbmRDaGlsZChtZXNzYWdlQm94KTtcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHIucm93Y291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IG1lc3NhZ2VCb3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicHJlXCIpO1xuICAgICAgICAgICAgICAgICAgICBsZXQgb3AgPSByLm9wZXJhdGlvbjtcbiAgICAgICAgICAgICAgICAgICAgb3AgPSBvcCArIChvcC5jaGFyQXQob3AubGVuZ3RoIC0gMSkgPT09IFwiZVwiID8gXCJkLlwiIDogXCJlZC5cIik7XG4gICAgICAgICAgICAgICAgICAgIGxldCBybXNnID0gci5yb3djb3VudCAhPT0gMSA/IFwiIHJvd3MgXCIgOiBcIiByb3cgXCI7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2VCb3gudGV4dENvbnRlbnQgPSBcIlwiICsgci5yb3djb3VudCArIHJtc2cgKyBvcDtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZUJveC5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBcImhwX3NxbF9yZXN1bHRfc3VjY2Vzc1wiKTtcbiAgICAgICAgICAgICAgICAgICAgc2VjdGlvbi5hcHBlbmRDaGlsZChtZXNzYWdlQm94KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBsZXQgbWVzc2FnZUJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwcmVcIik7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2VCb3gudGV4dENvbnRlbnQgPSBcIk9wZXJhdGlvbiBzdWNjZWVkZWQuXCI7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2VCb3guc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJocF9zcWxfcmVzdWx0X3N1Y2Nlc3NcIik7XG4gICAgICAgICAgICAgICAgICAgIHNlY3Rpb24uYXBwZW5kQ2hpbGQobWVzc2FnZUJveCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBsZXQgbWVzc2FnZUJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwcmVcIik7XG4gICAgICAgICAgICAgICAgbWVzc2FnZUJveC50ZXh0Q29udGVudCA9IHIubWVzc2FnZTtcbiAgICAgICAgICAgICAgICBtZXNzYWdlQm94LnNldEF0dHJpYnV0ZShcImNsYXNzXCIsIFwiaHBfc3FsX3Jlc3VsdF9mYWlsdXJlXCIpO1xuICAgICAgICAgICAgICAgIHNlY3Rpb24uYXBwZW5kQ2hpbGQobWVzc2FnZUJveCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBhZGFwdGVkIGZyb20gYWN0aXZlY29kZVxuICAgIGFzeW5jIGJ1aWxkUHJvZygpIHtcbiAgICAgICAgLy8gYXNzZW1ibGUgY29kZSBmcm9tIHByZWZpeCwgc3VmZml4LCBhbmQgZWRpdG9yIGZvciBydW5uaW5nLlxuICAgICAgICBsZXQgcHJvZyA9IHt9O1xuICAgICAgICBpZiAodGhpcy5ocGFyc29ucy5oaWRkZW5QcmVmaXgpIHtcbiAgICAgICAgICAgIHByb2cucHJlZml4ID0gdGhpcy5ocGFyc29ucy5oaWRkZW5QcmVmaXg7XG4gICAgICAgIH1cbiAgICAgICAgcHJvZy5pbnB1dCA9XG4gICAgICAgICAgICB0aGlzLmhwYXJzb25zLmhwYXJzb25zSW5wdXQuZ2V0UGFyc29uc1RleHRBcnJheSgpLmpvaW4oXCIgXCIpICsgXCJcXG5cIjtcbiAgICAgICAgaWYgKHRoaXMuaHBhcnNvbnMuaGlkZGVuU3VmZml4KSB7XG4gICAgICAgICAgICBwcm9nLnN1ZmZpeCA9IHRoaXMuaHBhcnNvbnMuaGlkZGVuU3VmZml4O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUocHJvZyk7XG4gICAgfVxuXG4gICAgLy8gY29waWVkIGZyb20gYWN0aXZlY29kZS1zcWxcbiAgICBhc3luYyBsb2dDdXJyZW50QW5zd2VyKCkge1xuICAgICAgICBpZiAodGhpcy51bml0X3Jlc3VsdHMpIHtcbiAgICAgICAgICAgIGxldCBhY3QgPSB7XG4gICAgICAgICAgICAgICAgc2NoZW1lOiBcImV4ZWN1dGlvblwiLFxuICAgICAgICAgICAgICAgIGNvcnJlY3Q6IHRoaXMuZmFpbGVkID09IDAgJiYgdGhpcy5wYXNzZWQgIT0gMCA/IFwiVFwiIDogXCJGXCIsXG4gICAgICAgICAgICAgICAgYW5zd2VyOiB0aGlzLmhwYXJzb25zLmhwYXJzb25zSW5wdXQuZ2V0UGFyc29uc1RleHRBcnJheSgpLFxuICAgICAgICAgICAgICAgIHBlcmNlbnQ6IHRoaXMucGVyY2VudCwgLy8gcGVyY2VudCBpcyBudWxsIGlmIHRoZXJlIGlzIGV4ZWN1dGlvbiBlcnJvclxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGxldCBsb2dEYXRhID0ge1xuICAgICAgICAgICAgICAgIGV2ZW50OiBcImhwYXJzb25zQW5zd2VyXCIsXG4gICAgICAgICAgICAgICAgZGl2X2lkOiB0aGlzLmhwYXJzb25zLmRpdmlkLFxuICAgICAgICAgICAgICAgIGFjdDogSlNPTi5zdHJpbmdpZnkoYWN0KSxcbiAgICAgICAgICAgICAgICBwZXJjZW50OiB0aGlzLnBlcmNlbnQgfHwgMCxcbiAgICAgICAgICAgICAgICBjb3JyZWN0OiBhY3QuY29ycmVjdCxcbiAgICAgICAgICAgICAgICBhbnN3ZXI6IEpTT04uc3RyaW5naWZ5KHsgYmxvY2tzOiBhY3QuYW5zd2VyIH0pLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMuaHBhcnNvbnMubG9nQm9va0V2ZW50KGxvZ0RhdGEpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gbWlnaHQgbW92ZSB0byBiYXNlIGNsYXNzIGlmIHVzZWQgYnkgbXVsdGlwbGUgZXhlY3V0aW9uIGJhc2VkIGZlZWRiYWNrXG4gICAgYXV0b2dyYWRlKHJlc3VsdF90YWJsZSkge1xuICAgICAgICB2YXIgdGVzdHMgPSB0aGlzLmhwYXJzb25zLnVuaXR0ZXN0LnNwbGl0KC9cXG4vKTtcbiAgICAgICAgdGhpcy5wYXNzZWQgPSAwO1xuICAgICAgICB0aGlzLmZhaWxlZCA9IDA7XG4gICAgICAgIC8vIFRlc3RzIHNob3VsZCBiZSBvZiB0aGUgZm9ybVxuICAgICAgICAvLyBhc3NlcnQgcm93LGNvbCBvcGVyIHZhbHVlIGZvciBleGFtcGxlXG4gICAgICAgIC8vIGFzc2VydCA0LDQgPT0gM1xuICAgICAgICB2YXIgcmVzdWx0ID0gXCJcIjtcbiAgICAgICAgdGVzdHMgPSB0ZXN0cy5maWx0ZXIoZnVuY3Rpb24gKHMpIHtcbiAgICAgICAgICAgIHJldHVybiBzLmluZGV4T2YoXCJhc3NlcnRcIikgPiAtMTtcbiAgICAgICAgfSk7XG4gICAgICAgIGZvciAobGV0IHRlc3Qgb2YgdGVzdHMpIHtcbiAgICAgICAgICAgIGxldCB3bGlzdCA9IHRlc3Quc3BsaXQoL1xccysvKTtcbiAgICAgICAgICAgIHdsaXN0LnNoaWZ0KCk7XG4gICAgICAgICAgICBsZXQgbG9jID0gd2xpc3Quc2hpZnQoKTtcbiAgICAgICAgICAgIGxldCBvcGVyID0gd2xpc3Quc2hpZnQoKTtcbiAgICAgICAgICAgIGxldCBleHBlY3RlZCA9IHdsaXN0LmpvaW4oXCIgXCIpO1xuICAgICAgICAgICAgbGV0IFtyb3csIGNvbF0gPSBsb2Muc3BsaXQoXCIsXCIpO1xuICAgICAgICAgICAgcmVzdWx0ICs9IHRoaXMudGVzdE9uZUFzc2VydChcbiAgICAgICAgICAgICAgICByb3csXG4gICAgICAgICAgICAgICAgY29sLFxuICAgICAgICAgICAgICAgIG9wZXIsXG4gICAgICAgICAgICAgICAgZXhwZWN0ZWQsXG4gICAgICAgICAgICAgICAgcmVzdWx0X3RhYmxlLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJlc3VsdCArPSBcIlxcblwiO1xuICAgICAgICB9XG4gICAgICAgIGxldCBwY3QgPSAoMTAwICogdGhpcy5wYXNzZWQpIC8gKHRoaXMucGFzc2VkICsgdGhpcy5mYWlsZWQpO1xuICAgICAgICB0aGlzLnBlcmNlbnQgPSBwY3Q7XG4gICAgICAgIHBjdCA9IHBjdC50b0xvY2FsZVN0cmluZyh1bmRlZmluZWQsIHsgbWF4aW11bUZyYWN0aW9uRGlnaXRzOiAyIH0pO1xuICAgICAgICByZXN1bHQgKz0gYFlvdSBwYXNzZWQgJHt0aGlzLnBhc3NlZH0gb3V0IG9mICR7XG4gICAgICAgICAgICB0aGlzLnBhc3NlZCArIHRoaXMuZmFpbGVkXG4gICAgICAgIH0gdGVzdHMgZm9yICR7cGN0fSVgO1xuICAgICAgICB0aGlzLnVuaXRfcmVzdWx0cyA9IGBwZXJjZW50OiR7cGN0fTpwYXNzZWQ6JHt0aGlzLnBhc3NlZH06ZmFpbGVkOiR7dGhpcy5mYWlsZWR9YDtcbiAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICB9XG5cbiAgICAvLyBtaWdodCBtb3ZlIHRvIGJhc2UgY2xhc3MgaWYgdXNlZCBieSBtdWx0aXBsZSBleGVjdXRpb24gYmFzZWQgZmVlZGJhY2tcbiAgICB0ZXN0T25lQXNzZXJ0KHJvdywgY29sLCBvcGVyLCBleHBlY3RlZCwgcmVzdWx0X3RhYmxlKSB7XG4gICAgICAgIC8vIG1ha2Ugc3VyZSByb3cgYW5kIGNvbCBhcmUgaW4gYm91bmRzXG4gICAgICAgIGxldCBhY3R1YWw7XG4gICAgICAgIGxldCBvdXRwdXQgPSBcIlwiO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgYWN0dWFsID0gcmVzdWx0X3RhYmxlLnZhbHVlc1tyb3ddW2NvbF07XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGlmIChleHBlY3RlZCA9PSBcIk5PX0RBVEFcIikge1xuICAgICAgICAgICAgICAgIHRoaXMucGFzc2VkKys7XG4gICAgICAgICAgICAgICAgb3V0cHV0ID0gYFBhc3NlZDogTm8gZGF0YSBpbiByb3cgJHtyb3d9LCBjb2x1bW4gJHtjb2x9YDtcbiAgICAgICAgICAgICAgICByZXR1cm4gb3V0cHV0O1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBvdXRwdXQgPSBgRmFpbGVkOiBOb3QgZW5vdWdoIGRhdGEgdG8gY2hlY2sgcm93ICR7cm93fSBvciBjb2x1bW4gJHtjb2x9YDtcbiAgICAgICAgICAgICAgICByZXR1cm4gb3V0cHV0O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG9wZXJhdG9ycyA9IHtcbiAgICAgICAgICAgIFwiPT1cIjogZnVuY3Rpb24gKG9wZXJhbmQxLCBvcGVyYW5kMikge1xuICAgICAgICAgICAgICAgIHJldHVybiBvcGVyYW5kMSA9PSBvcGVyYW5kMjtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBcIiE9XCI6IGZ1bmN0aW9uIChvcGVyYW5kMSwgb3BlcmFuZDIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gb3BlcmFuZDEgIT0gb3BlcmFuZDI7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgXCI+XCI6IGZ1bmN0aW9uIChvcGVyYW5kMSwgb3BlcmFuZDIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gb3BlcmFuZDEgPiBvcGVyYW5kMjtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBcIjxcIjogZnVuY3Rpb24gKG9wZXJhbmQxLCBvcGVyYW5kMikge1xuICAgICAgICAgICAgICAgIHJldHVybiBvcGVyYW5kMSA+IG9wZXJhbmQyO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgfTtcbiAgICAgICAgbGV0IHJlcyA9IG9wZXJhdG9yc1tvcGVyXShhY3R1YWwsIGV4cGVjdGVkKTtcbiAgICAgICAgaWYgKHJlcykge1xuICAgICAgICAgICAgb3V0cHV0ID0gYFBhc3M6ICR7YWN0dWFsfSAke29wZXJ9ICR7ZXhwZWN0ZWR9IGluIHJvdyAke3Jvd30gY29sdW1uICR7cmVzdWx0X3RhYmxlLmNvbHVtbnNbY29sXX1gO1xuICAgICAgICAgICAgdGhpcy5wYXNzZWQrKztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG91dHB1dCA9IGBGYWlsZWQgJHthY3R1YWx9ICR7b3Blcn0gJHtleHBlY3RlZH0gaW4gcm93ICR7cm93fSBjb2x1bW4gJHtyZXN1bHRfdGFibGUuY29sdW1uc1tjb2xdfWA7XG4gICAgICAgICAgICB0aGlzLmZhaWxlZCsrO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBvdXRwdXQ7XG4gICAgfVxufVxuIiwiLy8gVGhpcyBmaWxlIGlzIGFkYXB0ZWQgZnJvbSBsaW5lR3JhZGVyIGluIHBhcnNvbnMgZGlyZWN0aXZlLlxuLy8gV2UgY291bGQgaGF2ZSBmaXQgb3VyIGRhdGEgc3RydWN0dXJlIHRvIHVzZSB0aGUgb3JpZ2luYWwgTGluZUJhc2VkR3JhZGVyIGRpcmVjdGx5LFxuLy8gYnV0IHRoYXQgd291bGQgcmVzdWx0IGluIGNoYW5nZXMgaW4gcGFyc29ucyBkaXJlY3RpdmUgYWZmZWN0aW5nIHRoaXMsIHNvIHdlIGNyZWF0ZWQgYSBjb3B5XG4vLyBpbnN0ZWFkLlxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBCbG9ja0Jhc2VkR3JhZGVyIHtcbiAgICBjb25zdHJ1Y3Rvcihwcm9ibGVtKSB7XG4gICAgICAgIHRoaXMucHJvYmxlbSA9IHByb2JsZW07XG4gICAgICAgIHRoaXMucGVyY2VudCA9IDA7XG4gICAgfVxuICAgIC8vIFVzZSBhIExJUyAoTG9uZ2VzdCBJbmNyZWFzaW5nIFN1YnNlcXVlbmNlKSBhbGdvcml0aG0gdG8gcmV0dXJuIHRoZSBpbmRleGVzXG4gICAgLy8gdGhhdCBhcmUgbm90IHBhcnQgb2YgdGhhdCBzdWJzZXF1ZW5jZS5cbiAgICBpbnZlcnNlTElTSW5kaWNlcyhhcnIpIHtcbiAgICAgICAgLy8gR2V0IGFsbCBzdWJzZXF1ZW5jZXNcbiAgICAgICAgdmFyIGFsbFN1YnNlcXVlbmNlcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGFyci5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdmFyIHN1YnNlcXVlbmNlRm9yQ3VycmVudCA9IFthcnJbaV1dO1xuICAgICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBpOyBqKyspIHtcbiAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgIGFycltqXSA8IGFycltpXSAmJlxuICAgICAgICAgICAgICAgICAgICBhbGxTdWJzZXF1ZW5jZXNbal0ubGVuZ3RoICsgMSA+IHN1YnNlcXVlbmNlRm9yQ3VycmVudC5sZW5ndGhcbiAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgc3Vic2VxdWVuY2VGb3JDdXJyZW50ID0gYWxsU3Vic2VxdWVuY2VzW2pdLmNvbmNhdChhcnJbaV0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGFsbFN1YnNlcXVlbmNlcy5wdXNoKHN1YnNlcXVlbmNlRm9yQ3VycmVudCk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gRmlndXJlIG91dCB0aGUgbG9uZ2VzdCBvbmVcbiAgICAgICAgdmFyIGxvbmdlc3RTdWJzZXF1ZW5jZUxlbmd0aCA9IC0xO1xuICAgICAgICB2YXIgbG9uZ2VzdFN1YnNlcXVlbmNlO1xuICAgICAgICBmb3IgKGxldCBpIGluIGFsbFN1YnNlcXVlbmNlcykge1xuICAgICAgICAgICAgdmFyIHN1YnMgPSBhbGxTdWJzZXF1ZW5jZXNbaV07XG4gICAgICAgICAgICBpZiAoc3Vicy5sZW5ndGggPiBsb25nZXN0U3Vic2VxdWVuY2VMZW5ndGgpIHtcbiAgICAgICAgICAgICAgICBsb25nZXN0U3Vic2VxdWVuY2VMZW5ndGggPSBzdWJzLmxlbmd0aDtcbiAgICAgICAgICAgICAgICBsb25nZXN0U3Vic2VxdWVuY2UgPSBzdWJzO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vIENyZWF0ZSB0aGUgaW52ZXJzZSBpbmRleGVzXG4gICAgICAgIHZhciBpbmRleGVzID0gW107XG4gICAgICAgIHZhciBsSW5kZXggPSAwO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFyci5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgaWYgKGxJbmRleCA+IGxvbmdlc3RTdWJzZXF1ZW5jZS5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICBpbmRleGVzLnB1c2goaSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGlmIChhcnJbaV0gPT0gbG9uZ2VzdFN1YnNlcXVlbmNlW2xJbmRleF0pIHtcbiAgICAgICAgICAgICAgICAgICAgbEluZGV4ICs9IDE7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgaW5kZXhlcy5wdXNoKGkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gaW5kZXhlcztcbiAgICB9XG4gICAgLy8gZ3JhZGUgdGhhdCBlbGVtZW50LCByZXR1cm5pbmcgdGhlIHN0YXRlXG4gICAgZ3JhZGUoKSB7XG4gICAgICAgIHRoaXMuY29ycmVjdExpbmVzID0gMDtcbiAgICAgICAgdGhpcy5wZXJjZW50TGluZXMgPSAwO1xuICAgICAgICB2YXIgc29sdXRpb25MaW5lcyA9IHRoaXMuc29sdXRpb247XG4gICAgICAgIHZhciBhbnN3ZXJMaW5lcyA9IHRoaXMuYW5zd2VyO1xuICAgICAgICB2YXIgaTtcbiAgICAgICAgdmFyIHN0YXRlO1xuICAgICAgICB0aGlzLnBlcmNlbnRMaW5lcyA9XG4gICAgICAgICAgICBNYXRoLm1pbihhbnN3ZXJMaW5lcy5sZW5ndGgsIHNvbHV0aW9uTGluZXMubGVuZ3RoKSAvXG4gICAgICAgICAgICBNYXRoLm1heChhbnN3ZXJMaW5lcy5sZW5ndGgsIHNvbHV0aW9uTGluZXMubGVuZ3RoKTtcbiAgICAgICAgaWYgKGFuc3dlckxpbmVzLmxlbmd0aCA8IHNvbHV0aW9uTGluZXMubGVuZ3RoKSB7XG4gICAgICAgICAgICBzdGF0ZSA9IFwiaW5jb3JyZWN0VG9vU2hvcnRcIjtcbiAgICAgICAgICAgIHRoaXMuY29ycmVjdExlbmd0aCA9IGZhbHNlO1xuICAgICAgICB9IGVsc2UgaWYgKGFuc3dlckxpbmVzLmxlbmd0aCA9PSBzb2x1dGlvbkxpbmVzLmxlbmd0aCkge1xuICAgICAgICAgICAgdGhpcy5jb3JyZWN0TGVuZ3RoID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuY29ycmVjdExlbmd0aCA9IGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRGV0ZXJtaW5lIHdoZXRoZXIgdGhlIGNvZGUgKip0aGF0IGlzIHRoZXJlKiogaXMgaW4gdGhlIGNvcnJlY3Qgb3JkZXJcbiAgICAgICAgLy8gSWYgdGhlcmUgaXMgdG9vIG11Y2ggb3IgdG9vIGxpdHRsZSBjb2RlIHRoaXMgb25seSBtYXR0ZXJzIGZvclxuICAgICAgICAvLyBjYWxjdWxhdGluZyBhIHBlcmNlbnRhZ2Ugc2NvcmUuXG4gICAgICAgIGxldCBpc0NvcnJlY3RPcmRlciA9IHRydWU7XG4gICAgICAgIHRoaXMuY29ycmVjdExpbmVzID0gMDtcbiAgICAgICAgdGhpcy5zb2x1dGlvbkxlbmd0aCA9IHNvbHV0aW9uTGluZXMubGVuZ3RoO1xuICAgICAgICBsZXQgbG9vcExpbWl0ID0gTWF0aC5taW4oc29sdXRpb25MaW5lcy5sZW5ndGgsIGFuc3dlckxpbmVzLmxlbmd0aCk7XG4gICAgICAgIGZvciAoaSA9IDA7IGkgPCBsb29wTGltaXQ7IGkrKykge1xuICAgICAgICAgICAgaWYgKGFuc3dlckxpbmVzW2ldICE9PSBzb2x1dGlvbkxpbmVzW2ldKSB7XG4gICAgICAgICAgICAgICAgaXNDb3JyZWN0T3JkZXIgPSBmYWxzZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jb3JyZWN0TGluZXMgKz0gMTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChpc0NvcnJlY3RPcmRlciAmJiB0aGlzLmNvcnJlY3RMZW5ndGgpIHtcbiAgICAgICAgICAgIC8vIFBlcmZlY3RcbiAgICAgICAgICAgIHN0YXRlID0gXCJjb3JyZWN0XCI7XG4gICAgICAgIH0gZWxzZSBpZiAoIWlzQ29ycmVjdE9yZGVyICYmIHN0YXRlICE9IFwiaW5jb3JyZWN0VG9vU2hvcnRcIikge1xuICAgICAgICAgICAgc3RhdGUgPSBcImluY29ycmVjdE1vdmVCbG9ja3NcIjtcbiAgICAgICAgfSBlbHNlIGlmICghdGhpcy5jb3JyZWN0TGVuZ3RoICYmIHN0YXRlICE9IFwiaW5jb3JyZWN0VG9vU2hvcnRcIikge1xuICAgICAgICAgICAgc3RhdGUgPSBcImluY29ycmVjdE1vdmVCbG9ja3NcIjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNhbGN1bGF0ZVBlcmNlbnQoKTtcbiAgICAgICAgdGhpcy5ncmFkZXJTdGF0ZSA9IHN0YXRlO1xuICAgICAgICByZXR1cm4gc3RhdGU7XG4gICAgfVxuXG4gICAgY2FsY3VsYXRlUGVyY2VudCgpIHtcbiAgICAgICAgbGV0IG51bUxpbmVzID0gdGhpcy5wZXJjZW50TGluZXMgKiAwLjI7XG4gICAgICAgIGxldCBsaW5lcyA9IHRoaXMuYW5zd2VyLmxlbmd0aDtcbiAgICAgICAgbGV0IG51bUNvcnJlY3RCbG9ja3MgPSAodGhpcy5jb3JyZWN0TGluZXMgLyBsaW5lcykgKiAwLjg7XG5cbiAgICAgICAgdGhpcy5wZXJjZW50ID0gbnVtTGluZXMgKyBudW1Db3JyZWN0QmxvY2tzO1xuICAgIH1cbn1cbiIsImltcG9ydCB7IGxvYWQgfSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL3JzaTE4bi5qc1wiO1xuXG5sb2FkKHtcbiAgICBlbjoge1xuICAgICAgICBtc2dfaHBhcnNvbnNfZHJhZ19ibG9ja3NfY29kZTpcbiAgICAgICAgICAgIFwiRHJhZyBvciBjbGljayB0aGUgYmxvY2tzIGJlbG93IHRvIGZvcm0geW91ciBjb2RlOlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfZHJhZ19ibG9ja3NfYW5zd2VyOlxuICAgICAgICAgICAgXCJEcmFnIG9yIGNsaWNrIHRoZSBibG9ja3MgYmVsb3cgdG8gZm9ybSB5b3VyIGFuc3dlcjpcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2Ryb3BfYmxvY2tzX2NvZGU6XG4gICAgICAgICAgICBcIllvdXIgY29kZSAoY2xpY2sgb24gYSBibG9jayB0byByZW1vdmUgaXQpOlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfZHJvcF9ibG9ja3NfYW5zd2VyOlxuICAgICAgICAgICAgXCJZb3VyIGFuc3dlciAoY2xpY2sgb24gYSBibG9jayB0byByZW1vdmUgaXQpOlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfYXZhaWxhYmxlX2Jsb2NrczogXCJBdmFpbGFibGUgYmxvY2tzXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19hbnN3ZXJfYXJlYTogXCJBbnN3ZXIgYXJlYVwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfa2V5Ym9hcmRfaWRsZV9pbnN0cnVjdGlvbnM6XG4gICAgICAgICAgICBcIlByZXNzIEVudGVyIHRvIG1vdmUgYmxvY2tzIHdpdGggdGhlIGtleWJvYXJkLlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfa2V5Ym9hcmRfaW5zdHJ1Y3Rpb25zOlxuICAgICAgICAgICAgXCJVc2UgTGVmdCBhbmQgUmlnaHQgQXJyb3cgdG8gY2hvb3NlIGEgYmxvY2sgaW4gdGhpcyBhcmVhLiBVc2UgVXAgYW5kIERvd24gQXJyb3cgdG8gc3dpdGNoIGJldHdlZW4gYXZhaWxhYmxlIGJsb2NrcyBhbmQgdGhlIGFuc3dlciBhcmVhLiBQcmVzcyBFbnRlciB0byBtb3ZlIHRoZSBjdXJyZW50IGJsb2NrLiBQcmVzcyBFc2NhcGUgb3IgVGFiIHRvIGZpbmlzaC5cIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2Jsb2NrX21vdmVkX3RvX2Fuc3dlcjogXCIkMSBtb3ZlZCB0byBhbnN3ZXIgYXJlYVwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfYmxvY2tfbW92ZWRfdG9fYXZhaWxhYmxlOiBcIiQxIG1vdmVkIHRvIGF2YWlsYWJsZSBibG9ja3NcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX21vdmluZzogXCJNb3ZpbmcgJDFcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2tleWJvYXJkX2ZpbmlzaGVkOiBcIktleWJvYXJkIGJsb2NrIG1vdmVtZW50IGZpbmlzaGVkLlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfY2hlY2tfbWU6IFwiQ2hlY2sgTWVcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2Jsb2Nrc19yZXNldDogXCJCbG9ja3MgcmVzZXQuXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19ydW46IFwiUnVuXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19xdWVyeV9yZXN1bHRzOiBcIlF1ZXJ5IHJlc3VsdHNcIixcbiAgICB9LFxufSk7XG4iLCJpbXBvcnQgeyBsb2FkIH0gZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9yc2kxOG4uanNcIjtcblxubG9hZCh7XG4gICAgXCJwdC1iclwiOiB7XG4gICAgICAgIG1zZ19ocGFyc29uc19kcmFnX2Jsb2Nrc19jb2RlOlxuICAgICAgICAgICAgXCJBcnJhc3RlIG91IGNsaXF1ZSBub3MgYmxvY29zIGFiYWl4byBwYXJhIGZvcm1hciBzZXUgY8OzZGlnbzpcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2RyYWdfYmxvY2tzX2Fuc3dlcjpcbiAgICAgICAgICAgIFwiQXJyYXN0ZSBvdSBjbGlxdWUgbm9zIGJsb2NvcyBhYmFpeG8gcGFyYSBmb3JtYXIgc3VhIHJlc3Bvc3RhOlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfZHJvcF9ibG9ja3NfY29kZTpcbiAgICAgICAgICAgIFwiU2V1IGPDs2RpZ28gKGNsaXF1ZSBlbSB1bSBibG9jbyBwYXJhIHJlbW92w6otbG8pOlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfZHJvcF9ibG9ja3NfYW5zd2VyOlxuICAgICAgICAgICAgXCJTdWEgcmVzcG9zdGEgKGNsaXF1ZSBlbSB1bSBibG9jbyBwYXJhIHJlbW92w6otbG8pOlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfYXZhaWxhYmxlX2Jsb2NrczogXCJCbG9jb3MgZGlzcG9uw612ZWlzXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19hbnN3ZXJfYXJlYTogXCLDgXJlYSBkZSByZXNwb3N0YVwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfa2V5Ym9hcmRfaWRsZV9pbnN0cnVjdGlvbnM6XG4gICAgICAgICAgICBcIlByZXNzaW9uZSBFbnRlciBwYXJhIG1vdmVyIGJsb2NvcyBjb20gbyB0ZWNsYWRvLlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfa2V5Ym9hcmRfaW5zdHJ1Y3Rpb25zOlxuICAgICAgICAgICAgXCJVc2UgYXMgc2V0YXMgRXNxdWVyZGEgZSBEaXJlaXRhIHBhcmEgZXNjb2xoZXIgdW0gYmxvY28gbmVzdGEgw6FyZWEuIFVzZSBhcyBzZXRhcyBQYXJhIENpbWEgZSBQYXJhIEJhaXhvIHBhcmEgYWx0ZXJuYXIgZW50cmUgb3MgYmxvY29zIGRpc3BvbsOtdmVpcyBlIGEgw6FyZWEgZGUgcmVzcG9zdGEuIFByZXNzaW9uZSBFbnRlciBwYXJhIG1vdmVyIG8gYmxvY28gYXR1YWwuIFByZXNzaW9uZSBFc2NhcGUgb3UgVGFiIHBhcmEgdGVybWluYXIuXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19ibG9ja19tb3ZlZF90b19hbnN3ZXI6IFwiJDEgbW92aWRvIHBhcmEgYSDDoXJlYSBkZSByZXNwb3N0YVwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfYmxvY2tfbW92ZWRfdG9fYXZhaWxhYmxlOiBcIiQxIG1vdmlkbyBwYXJhIG9zIGJsb2NvcyBkaXNwb27DrXZlaXNcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX21vdmluZzogXCJNb3ZlbmRvICQxXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19rZXlib2FyZF9maW5pc2hlZDogXCJNb3ZpbWVudGHDp8OjbyBkZSBibG9jb3MgcGVsbyB0ZWNsYWRvIGNvbmNsdcOtZGEuXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19jaGVja19tZTogXCJWZXJpZmljYXJcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2Jsb2Nrc19yZXNldDogXCJCbG9jb3MgcmVkZWZpbmlkb3MuXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19ydW46IFwiRXhlY3V0YXJcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX3F1ZXJ5X3Jlc3VsdHM6IFwiUmVzdWx0YWRvcyBkYSBjb25zdWx0YVwiLFxuICAgIH0sXG59KTtcbiIsImltcG9ydCB7IGxvYWQgfSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL3JzaTE4bi5qc1wiO1xuXG5sb2FkKHtcbiAgICBcInNyLUN5cmxcIjoge1xuICAgICAgICBtc2dfaHBhcnNvbnNfZHJhZ19ibG9ja3NfY29kZTpcbiAgICAgICAgICAgIFwi0J/RgNC10LLRg9GG0LjRgtC1INC40LvQuCDQutC70LjQutC90LjRgtC1INC90LAg0LHQu9C+0LrQvtCy0LUg0LjRgdC/0L7QtCDQtNCwINGB0LDRgdGC0LDQstC40YLQtSDRgdCy0L7RmCDQutC+0LQ6XCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19kcmFnX2Jsb2Nrc19hbnN3ZXI6XG4gICAgICAgICAgICBcItCf0YDQtdCy0YPRhtC40YLQtSDQuNC70Lgg0LrQu9C40LrQvdC40YLQtSDQvdCwINCx0LvQvtC60L7QstC1INC40YHQv9C+0LQg0LTQsCDRgdCw0YHRgtCw0LLQuNGC0LUg0YHQstC+0Zgg0L7QtNCz0L7QstC+0YA6XCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19kcm9wX2Jsb2Nrc19jb2RlOlxuICAgICAgICAgICAgXCLQktCw0Ygg0LrQvtC0ICjQutC70LjQutC90LjRgtC1INC90LAg0LHQu9C+0Log0LTQsCDQs9CwINGD0LrQu9C+0L3QuNGC0LUpOlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfZHJvcF9ibG9ja3NfYW5zd2VyOlxuICAgICAgICAgICAgXCLQktCw0Ygg0L7QtNCz0L7QstC+0YAgKNC60LvQuNC60L3QuNGC0LUg0L3QsCDQsdC70L7QuiDQtNCwINCz0LAg0YPQutC70L7QvdC40YLQtSk6XCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19hdmFpbGFibGVfYmxvY2tzOiBcItCU0L7RgdGC0YPQv9C90Lgg0LHQu9C+0LrQvtCy0LhcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2Fuc3dlcl9hcmVhOiBcItCe0LHQu9Cw0YHRgiDQvtC00LPQvtCy0L7RgNCwXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19rZXlib2FyZF9pZGxlX2luc3RydWN0aW9uczpcbiAgICAgICAgICAgIFwi0J/RgNC40YLQuNGB0L3QuNGC0LUgRW50ZXIg0LTQsCDQv9C+0LzQtdGA0LDRgtC1INCx0LvQvtC60L7QstC1INGC0LDRgdGC0LDRgtGD0YDQvtC8LlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfa2V5Ym9hcmRfaW5zdHJ1Y3Rpb25zOlxuICAgICAgICAgICAgXCLQmtC+0YDQuNGB0YLQuNGC0LUg0YHRgtGA0LXQu9C40YbQtSDQvdCw0LvQtdCy0L4g0Lgg0L3QsNC00LXRgdC90L4g0LTQsCDQuNC30LDQsdC10YDQtdGC0LUg0LHQu9C+0Log0YMg0L7QstC+0Zgg0L7QsdC70LDRgdGC0LguINCa0L7RgNC40YHRgtC40YLQtSDRgdGC0YDQtdC70LjRhtC1INC90LDQs9C+0YDQtSDQuCDQvdCw0LTQvtC70LUg0LTQsCDQv9GA0LXQu9Cw0LfQuNGC0LUg0LjQt9C80LXRktGDINC00L7RgdGC0YPQv9C90LjRhSDQsdC70L7QutC+0LLQsCDQuCDQvtCx0LvQsNGB0YLQuCDQvtC00LPQvtCy0L7RgNCwLiDQn9GA0LjRgtC40YHQvdC40YLQtSBFbnRlciDQtNCwINC/0L7QvNC10YDQuNGC0LUg0LjQt9Cw0LHRgNCw0L3QuCDQsdC70L7Qui4g0J/RgNC40YLQuNGB0L3QuNGC0LUgRXNjYXBlINC40LvQuCBUYWIg0LTQsCDQt9Cw0LLRgNGI0LjRgtC1LlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfYmxvY2tfbW92ZWRfdG9fYW5zd2VyOiBcIiQxINGY0LUg0L/RgNC10LzQtdGI0YLQtdC9INGDINC+0LHQu9Cw0YHRgiDQvtC00LPQvtCy0L7RgNCwXCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19ibG9ja19tb3ZlZF90b19hdmFpbGFibGU6IFwiJDEg0ZjQtSDQv9GA0LXQvNC10YjRgtC10L0g0LzQtdGS0YMg0LTQvtGB0YLRg9C/0L3QtSDQsdC70L7QutC+0LLQtVwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfbW92aW5nOiBcItCf0YDQtdC80LXRiNGC0LDRmtC1OiAkMVwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfa2V5Ym9hcmRfZmluaXNoZWQ6IFwi0J/RgNC10LzQtdGI0YLQsNGa0LUg0LHQu9C+0LrQvtCy0LAg0YLQsNGB0YLQsNGC0YPRgNC+0Lwg0ZjQtSDQt9Cw0LLRgNGI0LXQvdC+LlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfY2hlY2tfbWU6IFwi0J/RgNC+0LLQtdGA0LhcIixcbiAgICAgICAgbXNnX2hwYXJzb25zX2Jsb2Nrc19yZXNldDogXCLQkdC70L7QutC+0LLQuCDRgdGDINGA0LXRgdC10YLQvtCy0LDQvdC4LlwiLFxuICAgICAgICBtc2dfaHBhcnNvbnNfcnVuOiBcItCf0L7QutGA0LXQvdC4XCIsXG4gICAgICAgIG1zZ19ocGFyc29uc19xdWVyeV9yZXN1bHRzOiBcItCg0LXQt9GD0LvRgtCw0YLQuCDRg9C/0LjRgtCwXCIsXG4gICAgfSxcbn0pO1xuIiwiaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9ydW5lc3RvbmViYXNlLmpzXCI7XG5pbXBvcnQgeyBkaXNhYmxlTWF0aEpheFRhYlN0b3BzIH0gZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9tYXRoamF4LWExMXkuanNcIjtcbmltcG9ydCB7IHQgfSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL3JzaTE4bi5qc1wiO1xuaW1wb3J0IFwiLi9ocGFyc29ucy1pMThuLmVuLmpzXCI7XG5pbXBvcnQgXCIuL2hwYXJzb25zLWkxOG4ucHQtYnIuanNcIjtcbmltcG9ydCBcIi4vaHBhcnNvbnMtaTE4bi5zci1DeXJsLmpzXCI7XG5cbmltcG9ydCBcIi4uL2Nzcy9obGpzLXhjb2RlLmNzc1wiO1xuaW1wb3J0IEJsb2NrRmVlZGJhY2sgZnJvbSBcIi4vQmxvY2tGZWVkYmFjay5qc1wiO1xuaW1wb3J0IFNRTEZlZWRiYWNrIGZyb20gXCIuL1NRTEZlZWRiYWNrLmpzXCI7XG4vLyBUaGUgbWljcm8tcGFyc29ucyBlbGVtZW50IHNvdXJjZSBub3cgbGl2ZXMgYWxvbmdzaWRlIGhwYXJzb25zIGluIC4vbWljcm8tcGFyc29ucy5cbi8vIEl0IGlzIGNvbXBpbGVkIGRpcmVjdGx5IGJ5IHRoZSBpbnRlcmFjdGl2ZXMgd2VicGFjay90cy1sb2FkZXIgYnVpbGQgKG5vIHNlcGFyYXRlXG4vLyByZXBvIG9yIG5wbSB0YXJiYWxsKS4gbWljcm8tcGFyc29ucy50cyBpbXBvcnRzIGl0cyBvd24gc3R5bGUvc3R5bGUuY3NzLlxuaW1wb3J0IHsgSW5pdE1pY3JvUGFyc29ucyB9IGZyb20gXCIuL21pY3JvLXBhcnNvbnMvbWljcm8tcGFyc29uc1wiO1xuLy8gbGFzdCB0byBvdmVycmlkZSBtaWNyby1wYXJzb25zIGNzcyBpZiBuZWVkZWRcbmltcG9ydCBcIi4uL2Nzcy9ocGFyc29ucy5jc3NcIjtcblxuZXhwb3J0IHZhciBocExpc3Q7XG4vLyBEaWN0aW9uYXJ5IHRoYXQgY29udGFpbnMgYWxsIGluc3RhbmNlcyBvZiBob3Jpem9udGFsIFBhcnNvbnMgcHJvYmxlbSBvYmplY3RzXG5pZiAoaHBMaXN0ID09PSB1bmRlZmluZWQpIGhwTGlzdCA9IHt9O1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBIUGFyc29ucyBleHRlbmRzIFJ1bmVzdG9uZUJhc2Uge1xuICAgIGNvbnN0cnVjdG9yKG9wdHMpIHtcbiAgICAgICAgc3VwZXIob3B0cyk7XG4gICAgICAgIC8vIGdldHRpbmcgc2V0dGluZ3NcbiAgICAgICAgdmFyIG9yaWcgPSBvcHRzLm9yaWcucXVlcnlTZWxlY3RvcihcInRleHRhcmVhXCIpO1xuICAgICAgICB0aGlzLnJldXNlID0gdGhpcy5wYXJzZUJvb2xlYW5BdHRyaWJ1dGUob3JpZywgXCJkYXRhLXJldXNlXCIpO1xuICAgICAgICB0aGlzLnJhbmRvbWl6ZSA9IHRoaXMucGFyc2VCb29sZWFuQXR0cmlidXRlKG9yaWcsIFwiZGF0YS1yYW5kb21pemVcIik7XG4gICAgICAgIHRoaXMuaXNCbG9ja0dyYWRpbmcgPSB0aGlzLnBhcnNlQm9vbGVhbkF0dHJpYnV0ZShcbiAgICAgICAgICAgIG9yaWcsXG4gICAgICAgICAgICBcImRhdGEtYmxvY2thbnN3ZXJcIixcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5sYW5ndWFnZSA9IG9yaWcuZ2V0QXR0cmlidXRlKFwiZGF0YS1sYW5ndWFnZVwiKTtcbiAgICAgICAgLy8gRGV0ZWN0IG1hdGggbW9kZVxuICAgICAgICBpZiAoXG4gICAgICAgICAgICB0aGlzLmxhbmd1YWdlID09IG51bGwgJiZcbiAgICAgICAgICAgIG9yaWcudGV4dENvbnRlbnQuaW5jbHVkZXMoJ3NwYW4gY2xhc3M9XCJwcm9jZXNzLW1hdGhcIicpXG4gICAgICAgICkge1xuICAgICAgICAgICAgdGhpcy5sYW5ndWFnZSA9IFwibWF0aFwiO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmlzQmxvY2tHcmFkaW5nKSB7XG4gICAgICAgICAgICAvLyBFeHRyYSB3aGl0ZXNwYWNlIGluIHRoZSBhdHRyaWJ1dGUgd291bGQgb3RoZXJ3aXNlIHByb2R1Y2UgZW1wdHlcbiAgICAgICAgICAgIC8vIHRva2Vucywgd2hpY2ggTnVtYmVyKCkgdHVybnMgaW50byBhIHNwdXJpb3VzIGJsb2NrIDAuXG4gICAgICAgICAgICB0aGlzLmJsb2NrQW5zd2VyID0gb3JpZ1xuICAgICAgICAgICAgICAgIC5nZXRBdHRyaWJ1dGUoXCJkYXRhLWJsb2NrYW5zd2VyXCIpXG4gICAgICAgICAgICAgICAgLnRyaW0oKVxuICAgICAgICAgICAgICAgIC5zcGxpdCgvXFxzKy8pO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZGl2aWQgPSBvcHRzLm9yaWcuaWQ7XG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2ID0gb3B0cy5vcmlnO1xuICAgICAgICB0aGlzLnVzZVJ1bmVzdG9uZVNlcnZpY2VzID0gb3B0cy51c2VSdW5lc3RvbmVTZXJ2aWNlcztcblxuICAgICAgICAvLyBTZXQgdGhlIHN0b3JhZ2VJZCAoa2V5IGZvciBzdG9yaW5nIGRhdGEpXG4gICAgICAgIHZhciBzdG9yYWdlSWQgPSBzdXBlci5sb2NhbFN0b3JhZ2VLZXkoKTtcbiAgICAgICAgdGhpcy5zdG9yYWdlSWQgPSBzdG9yYWdlSWQ7XG5cbiAgICAgICAgdGhpcy5vcmlnRWxlbSA9IG9yaWc7XG4gICAgICAgIGxldCBzdGF0ZW1lbnRFbGVtID0gb3B0cy5vcmlnLnF1ZXJ5U2VsZWN0b3IoXCIuaHBfcXVlc3Rpb25cIik7XG4gICAgICAgIGlmIChzdGF0ZW1lbnRFbGVtKSBzdGF0ZW1lbnRFbGVtLmNsYXNzTGlzdC5hZGQoXCJleGVyY2lzZS1zdGF0ZW1lbnRcIik7XG4gICAgICAgIHRoaXMub3JpZ1RleHQgPSB0aGlzLm9yaWdFbGVtLnRleHRDb250ZW50O1xuICAgICAgICB0aGlzLmNvZGUgPSBvcmlnLnRleHRDb250ZW50IHx8IFwiXFxuXFxuXFxuXFxuXFxuXCI7XG4gICAgICAgIHRoaXMuZGJ1cmwgPSBvcmlnLmdldEF0dHJpYnV0ZShcImRhdGEtZGJ1cmxcIik7XG4gICAgICAgIHRoaXMucnVuQnV0dG9uID0gbnVsbDtcbiAgICAgICAgdGhpcy5zYXZlQnV0dG9uID0gbnVsbDtcbiAgICAgICAgdGhpcy5sb2FkQnV0dG9uID0gbnVsbDtcbiAgICAgICAgdGhpcy5vdXRlckRpdiA9IG51bGw7XG4gICAgICAgIHRoaXMuY29udHJvbERpdiA9IG51bGw7XG4gICAgICAgIHRoaXMucHJvY2Vzc0NvbnRlbnQodGhpcy5jb2RlKTtcblxuICAgICAgICAvLyBDaGFuZ2UgdG8gZmFjdG9yeSB3aGVuIG1vcmUgZXhlY3V0aW9uIGJhc2VkIGZlZWRiYWNrIGlzIGluY2x1ZGVkXG4gICAgICAgIGlmICh0aGlzLmlzQmxvY2tHcmFkaW5nKSB7XG4gICAgICAgICAgICB0aGlzLmZlZWRiYWNrQ29udHJvbGxlciA9IG5ldyBCbG9ja0ZlZWRiYWNrKHRoaXMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5mZWVkYmFja0NvbnRyb2xsZXIgPSBuZXcgU1FMRmVlZGJhY2sodGhpcyk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBjcmVhdGluZyBVSSBjb21wb25lbnRzXG4gICAgICAgIHRoaXMuY3JlYXRlRWRpdG9yKCk7XG4gICAgICAgIHRoaXMuY3JlYXRlQ29udHJvbHMoKTtcbiAgICAgICAgdGhpcy5jcmVhdGVPdXRwdXQoKTtcbiAgICAgICAgdGhpcy5mZWVkYmFja0NvbnRyb2xsZXIuY3VzdG9taXplVUkoKTtcblxuICAgICAgICBpZiAob3JpZy5nZXRBdHRyaWJ1dGUoXCJkYXRhLWNhcHRpb25cIikpIHtcbiAgICAgICAgICAgIHRoaXMuY2FwdGlvbiA9IG9yaWcuZ2V0QXR0cmlidXRlKFwiZGF0YS1jYXB0aW9uXCIpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5jYXB0aW9uID0gXCJNaWNyb1BhcnNvbnNcIjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFkZENhcHRpb24oXCJydW5lc3RvbmVcIik7XG4gICAgICAgIHRoaXMuaW5kaWNhdGVfY29tcG9uZW50X3JlYWR5KCk7XG5cbiAgICAgICAgLy8gaW5pdGlhbGl6aW5nIGZ1bmN0aW9uYWxpdGllcyBmb3IgZGlmZmVyZW50IGZlZWRiYWNrXG4gICAgICAgIHRoaXMuZmVlZGJhY2tDb250cm9sbGVyLmluaXQoKTtcbiAgICAgICAgdGhpcy5jaGVja1NlcnZlcihcImhwYXJzb25zQW5zd2VyXCIsIHRydWUpO1xuICAgIH1cblxuICAgIHByb2Nlc3NDb250ZW50KGNvZGUpIHtcbiAgICAgICAgLy8gdG9kbzogYWRkIGVycm9ycyB3aGVuIGJsb2NrcyBhcmUgbm9uZXhpc3RlbnQgKG1heWJlIGluIHB5dGhvbik/XG4gICAgICAgIHRoaXMuaGlkZGVuUHJlZml4ID0gdGhpcy5wcm9jZXNzU2luZ2xlQ29udGVudChjb2RlLCBcIi0taGlkZGVucHJlZml4LS1cIik7XG4gICAgICAgIHRoaXMub3JpZ2luYWxCbG9ja3MgPSB0aGlzLnByb2Nlc3NTaW5nbGVDb250ZW50KGNvZGUsIFwiLS1ibG9ja3MtLVwiKVxuICAgICAgICAgICAgLnNwbGl0KFwiXFxuXCIpXG4gICAgICAgICAgICAuc2xpY2UoMSwgLTEpO1xuICAgICAgICB0aGlzLmhpZGRlblN1ZmZpeCA9IHRoaXMucHJvY2Vzc1NpbmdsZUNvbnRlbnQoY29kZSwgXCItLWhpZGRlbnN1ZmZpeC0tXCIpO1xuICAgICAgICB0aGlzLnVuaXR0ZXN0ID0gdGhpcy5wcm9jZXNzU2luZ2xlQ29udGVudChjb2RlLCBcIi0tdW5pdHRlc3QtLVwiKTtcbiAgICB9XG5cbiAgICBwcm9jZXNzU2luZ2xlQ29udGVudChjb2RlLCBkZWxpbWl0ZXIpIHtcbiAgICAgICAgbGV0IGluZGV4ID0gY29kZS5pbmRleE9mKGRlbGltaXRlcik7XG4gICAgICAgIGlmIChpbmRleCA+IC0xKSB7XG4gICAgICAgICAgICBsZXQgY29udGVudCA9IGNvZGUuc3Vic3RyaW5nKGluZGV4ICsgZGVsaW1pdGVyLmxlbmd0aCk7XG4gICAgICAgICAgICBsZXQgZW5kSW5kZXggPSBjb250ZW50LmluZGV4T2YoXCJcXG4tLVwiKTtcbiAgICAgICAgICAgIGNvbnRlbnQgPVxuICAgICAgICAgICAgICAgIGVuZEluZGV4ID4gLTEgPyBjb250ZW50LnN1YnN0cmluZygwLCBlbmRJbmRleCArIDEpIDogY29udGVudDtcbiAgICAgICAgICAgIHJldHVybiBjb250ZW50O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuXG4gICAgLy8gY29waWVkIGZyb20gYWN0aXZlY29kZSwgYWxyZWFkeSBtb2RpZmllZCB0byBhZGQgcGFyc29uc1xuICAgIGNyZWF0ZUVkaXRvcigpIHtcbiAgICAgICAgdGhpcy5vdXRlckRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHRoaXMub3JpZ0VsZW0ucmVwbGFjZVdpdGgodGhpcy5vdXRlckRpdik7XG4gICAgICAgIHRoaXMub3V0ZXJEaXYuaWQgPSBgJHt0aGlzLmRpdmlkfS1jb250YWluZXJgO1xuICAgICAgICB0aGlzLm91dGVyRGl2LmFkZEV2ZW50TGlzdGVuZXIoXCJtaWNyby1wYXJzb25zXCIsIChldikgPT4ge1xuICAgICAgICAgICAgY29uc3QgZXZlbnRMaXN0UnVuZXN0b25lID0gW1wiaW5wdXRcIiwgXCJyZXNldFwiXTtcbiAgICAgICAgICAgIGlmIChldmVudExpc3RSdW5lc3RvbmUuaW5jbHVkZXMoZXYuZGV0YWlsLnR5cGUpKSB7XG4gICAgICAgICAgICAgICAgLy8gb25seSBsb2cgdGhlIGV2ZW50cyBpbiB0aGUgZXZlbnQgbGlzdFxuICAgICAgICAgICAgICAgIHRoaXMubG9nSG9yaXpvbnRhbFBhcnNvbnNFdmVudChldi5kZXRhaWwpO1xuICAgICAgICAgICAgICAgIC8vIHdoZW4gZXZlbnQgaXMgaW5wdXQgb3IgcmVzZXQ6IGNsZWFyIHByZXZpb3VzIGZlZWRiYWNrXG4gICAgICAgICAgICAgICAgdGhpcy5mZWVkYmFja0NvbnRyb2xsZXIuY2xlYXJGZWVkYmFjaygpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgcHJvcHMgPSB7XG4gICAgICAgICAgICBzZWxlY3RvcjogYCMke3RoaXMuZGl2aWR9LWNvbnRhaW5lcmAsXG4gICAgICAgICAgICBpZDogYCR7dGhpcy5kaXZpZH0taHBhcnNvbnNgLFxuICAgICAgICAgICAgcmV1c2U6IHRoaXMucmV1c2UsXG4gICAgICAgICAgICByYW5kb21pemU6IHRoaXMucmFuZG9taXplLFxuICAgICAgICAgICAgcGFyc29uc0Jsb2NrczogWy4uLnRoaXMub3JpZ2luYWxCbG9ja3NdLFxuICAgICAgICAgICAgbGFuZ3VhZ2U6IHRoaXMubGFuZ3VhZ2UsXG4gICAgICAgIH07XG4gICAgICAgIEluaXRNaWNyb1BhcnNvbnMocHJvcHMpO1xuICAgICAgICB0aGlzLmhwYXJzb25zSW5wdXQgPSB0aGlzLm91dGVyRGl2LnF1ZXJ5U2VsZWN0b3IoXCJtaWNyby1wYXJzb25zXCIpO1xuICAgICAgICB0aGlzLnJlbmRlck1hdGhJbkJsb2NrcygpO1xuICAgICAgICAvLyBDaGFuZ2UgXCJjb2RlXCIgdG8gXCJhbnN3ZXJcIiBpbiBwYXJzb25zIGRpcmVjdGlvbiBmb3Igbm9uLWNvZGUgbGFuZ3VhZ2VzXG4gICAgICAgIGlmICh0aGlzLmxhbmd1YWdlID09IG51bGwgfHwgdGhpcy5sYW5ndWFnZSA9PT0gXCJtYXRoXCIpIHtcbiAgICAgICAgICAgIHRoaXMub3V0ZXJEaXYucXVlcnlTZWxlY3RvcihcIi5ocGFyc29ucy1kcmFnLXRpcFwiKS50ZXh0Q29udGVudCA9IHQoXG4gICAgICAgICAgICAgICAgXCJtc2dfaHBhcnNvbnNfZHJhZ19ibG9ja3NfYW5zd2VyXCIsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5vdXRlckRpdi5xdWVyeVNlbGVjdG9yKFwiLmhwYXJzb25zLWRyb3AtdGlwXCIpLnRleHRDb250ZW50ID0gdChcbiAgICAgICAgICAgICAgICBcIm1zZ19ocGFyc29uc19kcm9wX2Jsb2Nrc19hbnN3ZXJcIixcbiAgICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjcmVhdGVPdXRwdXQoKSB7XG4gICAgICAgIHRoaXMuZmVlZGJhY2tDb250cm9sbGVyLmNyZWF0ZU91dHB1dCgpO1xuICAgIH1cblxuICAgIGNyZWF0ZUNvbnRyb2xzKCkge1xuICAgICAgICB2YXIgY3RybERpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIGN0cmxEaXYuY2xhc3NMaXN0LmFkZChcImhwX2FjdGlvbnNcIik7XG5cbiAgICAgICAgLy8gUnVuIEJ1dHRvblxuICAgICAgICB0aGlzLnJ1bkJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gICAgICAgIHRoaXMucnVuQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJidG5cIiwgXCJidG4tc3VjY2Vzc1wiLCBcInJ1bi1idXR0b25cIik7XG4gICAgICAgIGN0cmxEaXYuYXBwZW5kQ2hpbGQodGhpcy5ydW5CdXR0b24pO1xuICAgICAgICB0aGlzLnJ1bkJ1dHRvbi5zZXRBdHRyaWJ1dGUoXCJ0eXBlXCIsIFwiYnV0dG9uXCIpO1xuICAgICAgICB0aGlzLnJ1bkJ1dHRvbi50ZXh0Q29udGVudCA9IHQoXCJtc2dfaHBhcnNvbnNfcnVuXCIpO1xuICAgICAgICB2YXIgdGhhdCA9IHRoaXM7XG4gICAgICAgIHRoaXMucnVuQnV0dG9uLm9uY2xpY2sgPSAoKSA9PiB7XG4gICAgICAgICAgICB0aGF0LmZlZWRiYWNrQ29udHJvbGxlci5ydW5CdXR0b25IYW5kbGVyKCk7XG4gICAgICAgICAgICB0aGF0LnNldExvY2FsU3RvcmFnZSgpO1xuICAgICAgICB9O1xuXG4gICAgICAgIC8vIFJlc2V0IGJ1dHRvblxuICAgICAgICB2YXIgcmVzZXRCdG47XG4gICAgICAgIHJlc2V0QnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKTtcbiAgICAgICAgcmVzZXRCdG4udGV4dENvbnRlbnQgPSB0KFwibXNnX3BhcnNvbl9yZXNldFwiKTtcbiAgICAgICAgcmVzZXRCdG4uY2xhc3NMaXN0LmFkZChcImJ0blwiLCBcImJ0bi13YXJuaW5nXCIsIFwicnVuLWJ1dHRvblwiKTtcbiAgICAgICAgY3RybERpdi5hcHBlbmRDaGlsZChyZXNldEJ0bik7XG4gICAgICAgIHRoaXMucmVzZXRCdXR0b24gPSByZXNldEJ0bjtcbiAgICAgICAgdGhpcy5yZXNldEJ1dHRvbi5vbmNsaWNrID0gKCkgPT4ge1xuICAgICAgICAgICAgdGhhdC5ocGFyc29uc0lucHV0LnJlc2V0SW5wdXQoKTtcbiAgICAgICAgICAgIHRoYXQuc2V0TG9jYWxTdG9yYWdlKCk7XG4gICAgICAgICAgICB0aGF0LmZlZWRiYWNrQ29udHJvbGxlci5yZXNldCgpO1xuICAgICAgICAgICAgdGhhdC5yZW5kZXJNYXRoSW5CbG9ja3MoKTtcbiAgICAgICAgfTtcbiAgICAgICAgcmVzZXRCdG4uc2V0QXR0cmlidXRlKFwidHlwZVwiLCBcImJ1dHRvblwiKTtcblxuICAgICAgICB0aGlzLm91dGVyRGl2LmFwcGVuZENoaWxkKGN0cmxEaXYpO1xuICAgICAgICB0aGlzLmNvbnRyb2xEaXYgPSBjdHJsRGl2O1xuICAgIH1cblxuICAgIC8vIERlY29kZXMgZXNjYXBlZCBIVE1MIGVudGl0aWVzIChsaWtlICZsdDspIGludG8gcmF3IGNoYXJhY3RlcnNcbiAgICBkZWNvZGVIVE1MRW50aXRpZXMoc3RyKSB7XG4gICAgICAgIGNvbnN0IHRleHRhcmVhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInRleHRhcmVhXCIpO1xuICAgICAgICB0ZXh0YXJlYS5pbm5lckhUTUwgPSBzdHI7XG4gICAgICAgIHJldHVybiB0ZXh0YXJlYS52YWx1ZTtcbiAgICB9XG5cbiAgICBvYnNlcnZlTWF0aEpheFRhYlN0b3BzKCkge1xuICAgICAgICBpZiAodGhpcy5tYXRoVGFiU3RvcE9ic2VydmVyIHx8IHR5cGVvZiBNdXRhdGlvbk9ic2VydmVyID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tYXRoVGFiU3RvcE9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIoKG11dGF0aW9ucykgPT4ge1xuICAgICAgICAgICAgY29uc3QgbmVlZHNDbGVhbnVwID0gbXV0YXRpb25zLnNvbWUoXG4gICAgICAgICAgICAgICAgKG11dGF0aW9uKSA9PlxuICAgICAgICAgICAgICAgICAgICBtdXRhdGlvbi50eXBlID09PSBcImNoaWxkTGlzdFwiIHx8XG4gICAgICAgICAgICAgICAgICAgIG11dGF0aW9uLnRhcmdldC5nZXRBdHRyaWJ1dGUoXCJ0YWJpbmRleFwiKSAhPT0gXCItMVwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmIChuZWVkc0NsZWFudXApIHtcbiAgICAgICAgICAgICAgICBkaXNhYmxlTWF0aEpheFRhYlN0b3BzKHRoaXMuaHBhcnNvbnNJbnB1dCwgW1xuICAgICAgICAgICAgICAgICAgICBcIi5wYXJzb25zLWJsb2NrXCIsXG4gICAgICAgICAgICAgICAgXSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLm1hdGhUYWJTdG9wT2JzZXJ2ZXIub2JzZXJ2ZSh0aGlzLmhwYXJzb25zSW5wdXQsIHtcbiAgICAgICAgICAgIHN1YnRyZWU6IHRydWUsXG4gICAgICAgICAgICBjaGlsZExpc3Q6IHRydWUsXG4gICAgICAgICAgICBhdHRyaWJ1dGVzOiB0cnVlLFxuICAgICAgICAgICAgYXR0cmlidXRlRmlsdGVyOiBbXCJ0YWJpbmRleFwiXSxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcmVuZGVyTWF0aEluQmxvY2tzKCkge1xuICAgICAgICBpZiAodGhpcy5sYW5ndWFnZSAhPT0gXCJtYXRoXCIpIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICAgICAgdGhpcy5vYnNlcnZlTWF0aEpheFRhYlN0b3BzKCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCBibG9ja3MgPSB0aGlzLmhwYXJzb25zSW5wdXQucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgICAgICAgICBcIi5wYXJzb25zLWJsb2NrXCIsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgY29uc3QgcmVuZGVyUHJvbWlzZXMgPSBBcnJheS5mcm9tKGJsb2NrcywgKGJsb2NrKSA9PiB7XG4gICAgICAgICAgICAgICAgLy8gRGVjb2RpbmcgdHdpY2Ugd291bGQgdHVybiBhbiBlc2NhcGVkIFwiJmx0O1wiIGludG8gbWFya3VwLlxuICAgICAgICAgICAgICAgIGlmICghYmxvY2suZGF0YXNldC5tYXRoUHJlcGFyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgYmxvY2suZGF0YXNldC5tYXRoUHJlcGFyZWQgPSBcInRydWVcIjtcbiAgICAgICAgICAgICAgICAgICAgYmxvY2suaW5uZXJIVE1MID0gdGhpcy5kZWNvZGVIVE1MRW50aXRpZXMoYmxvY2suaW5uZXJIVE1MKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGJsb2NrLmlubmVySFRNTC5pbmRleE9mKFwicHJvY2Vzcy1tYXRoXCIpICE9PSAtMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgYmxvY2suaW5uZXJIVE1MID0gYmxvY2suaW5uZXJIVE1MLnJlcGxhY2UoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLzxzcGFuIGNsYXNzPVwicHJvY2Vzcy1tYXRoXCI+fDxcXC9zcGFuPi9nLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLnF1ZXVlTWF0aEpheChibG9jayk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHJldHVybiBQcm9taXNlLmFsbChyZW5kZXJQcm9taXNlcykudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgZGlzYWJsZU1hdGhKYXhUYWJTdG9wcyh0aGlzLmhwYXJzb25zSW5wdXQsIFtcIi5wYXJzb25zLWJsb2NrXCJdKTtcbiAgICAgICAgICAgICAgICB0aGlzLmhwYXJzb25zSW5wdXQucmVmcmVzaEJsb2NrQXJpYSgpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgICAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QoZXJyb3IpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmV0dXJuIHByZXZpb3VzIGFuc3dlcnMgaW4gbG9jYWwgc3RvcmFnZVxuICAgIC8vXG4gICAgbG9jYWxEYXRhKCkge1xuICAgICAgICB2YXIgZGF0YSA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMuc3RvcmFnZUlkKTtcbiAgICAgICAgaWYgKGRhdGEgIT09IG51bGwpIHtcbiAgICAgICAgICAgIGlmIChkYXRhLmNoYXJBdCgwKSA9PSBcIntcIikge1xuICAgICAgICAgICAgICAgIGRhdGEgPSBKU09OLnBhcnNlKGRhdGEpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBkYXRhID0ge307XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBkYXRhID0ge307XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfVxuICAgIC8vIFJ1bmVzdG9uZUJhc2U6IFNlbnQgd2hlbiB0aGUgc2VydmVyIGhhcyBkYXRhXG4gICAgcmVzdG9yZUFuc3dlcnMoc2VydmVyRGF0YSkge1xuICAgICAgICAvLyBUT0RPOiBub3QgdGVzdGVkIHdpdGggc2VydmVyIGRhdGEgeWV0LlxuICAgICAgICAvLyBTZXJ2ZXIgc2lkZSBkYXRhIHNob3VsZCBiZTpcbiAgICAgICAgLypcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBhbnN3ZXI6IEFycmF5PHN0cmluZz4sIC8vIGxpc3Qgb2YgYW5zd2VyIGJsb2NrIGNvbnRlbnRcbiAgICAgICAgICAgICAgICBjb3VudDogP251bWJlciAvLyBudW1iZXIgb2YgcHJldmlvdXMgYXR0ZW1wdHMgaWYgYmxvY2stYmFzZWQgZmVlZGJhY2tcbiAgICAgICAgICAgIH1cbiAgICAgICAgKi9cbiAgICAgICAgaWYgKHNlcnZlckRhdGEuYW5zd2VyKSB7XG4gICAgICAgICAgICBjb25zdCBibG9ja3MgPSBzZXJ2ZXJEYXRhLmFuc3dlci5ibG9ja3MgPz8gc2VydmVyRGF0YS5hbnN3ZXI7XG5cbiAgICAgICAgICAgIGlmIChBcnJheS5pc0FycmF5KGJsb2NrcykgJiYgYmxvY2tzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICBjb25zdCBmaXJzdCA9IGJsb2Nrc1swXTtcblxuICAgICAgICAgICAgICAgIC8vIFByZWZlciBpbmRpY2VzIChudW1iZXJzIG9yIG51bWVyaWMgc3RyaW5ncylcbiAgICAgICAgICAgICAgICBjb25zdCBsb29rc051bWVyaWMgPVxuICAgICAgICAgICAgICAgICAgICB0eXBlb2YgZmlyc3QgPT09IFwibnVtYmVyXCIgfHwgL15cXGQrJC8udGVzdChTdHJpbmcoZmlyc3QpKTtcbiAgICAgICAgICAgICAgICBpZiAobG9va3NOdW1lcmljICYmIHRoaXMuaHBhcnNvbnNJbnB1dC5yZXN0b3JlQW5zd2VyQnlJbmRpY2VzKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaHBhcnNvbnNJbnB1dC5yZXN0b3JlQW5zd2VyQnlJbmRpY2VzKFxuICAgICAgICAgICAgICAgICAgICAgICAgYmxvY2tzLm1hcChOdW1iZXIpLFxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaHBhcnNvbnNJbnB1dC5yZXN0b3JlQW5zd2VyKGJsb2Nrcyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChzZXJ2ZXJEYXRhLmNvdW50KSB7XG4gICAgICAgICAgICB0aGlzLmZlZWRiYWNrQ29udHJvbGxlci5jaGVja0NvdW50ID0gc2VydmVyRGF0YS5jb3VudDtcbiAgICAgICAgfVxuICAgICAgICAvLyBSZXN0b3JpbmcgcmVidWlsZHMgZXZlcnkgYmxvY2sgZnJvbSBpdHMgc291cmNlLCBtYXRoIG1hcmt1cCBhbmQgYWxsLlxuICAgICAgICB0aGlzLnJlbmRlck1hdGhJbkJsb2NrcygpO1xuICAgIH1cblxuICAgIC8vIFJ1bmVzdG9uZUJhc2U6IExvYWQgd2hhdCBpcyBpbiBsb2NhbCBzdG9yYWdlXG4gICAgY2hlY2tMb2NhbFN0b3JhZ2UoKSB7XG4gICAgICAgIGlmICh0aGlzLmdyYWRlcmFjdGl2ZSkge1xuICAgICAgICAgICAgLy8gWmloYW46IEkgdGhpbmsgdGhpcyBtZWFucyB0aGUgY29tcG9uZW50IGlzIHN0aWxsIGxvYWRpbmc/XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGxvY2FsRGF0YSA9IHRoaXMubG9jYWxEYXRhKCk7XG4gICAgICAgIC8vIEd1YXJkIGFnYWluc3Qgbm8gdGltZXN0YW1wIGFzIGl0IHdhcyBvbmx5IGFkZGVkIDMvMjQvMjAyNlxuICAgICAgICBpZiAoXG4gICAgICAgICAgICBsb2NhbERhdGEudGltZXN0YW1wICYmXG4gICAgICAgICAgICBsb2NhbERhdGEudGltZXN0YW1wIDwgZUJvb2tDb25maWcudGVybVN0YXJ0RGF0ZVxuICAgICAgICApIHtcbiAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMuc3RvcmFnZUlkKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXG4gICAgICAgICAgICBsb2NhbERhdGEuYW5zd2VySW5kaWNlcyAmJlxuICAgICAgICAgICAgdGhpcy5ocGFyc29uc0lucHV0LnJlc3RvcmVBbnN3ZXJCeUluZGljZXNcbiAgICAgICAgKSB7XG4gICAgICAgICAgICB0aGlzLmhwYXJzb25zSW5wdXQucmVzdG9yZUFuc3dlckJ5SW5kaWNlcyhcbiAgICAgICAgICAgICAgICBsb2NhbERhdGEuYW5zd2VySW5kaWNlcy5tYXAoTnVtYmVyKSxcbiAgICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSBpZiAobG9jYWxEYXRhLmFuc3dlcikge1xuICAgICAgICAgICAgLy8gTGVnYWN5IHJlc3RvcmUgKHN0cmluZy1iYXNlZClcbiAgICAgICAgICAgIHRoaXMuaHBhcnNvbnNJbnB1dC5yZXN0b3JlQW5zd2VyKGxvY2FsRGF0YS5hbnN3ZXIpO1xuXG4gICAgICAgICAgICAvLyBCZXN0LWVmZm9ydCBtaWdyYXRpb246IHBlcnNpc3QgaW5kaWNlcyBhZnRlciByZXN0b3JpbmdcbiAgICAgICAgICAgIGlmICh0aGlzLmlzQmxvY2tHcmFkaW5nKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgbWlncmF0ZWQgPSB0aGlzLmhwYXJzb25zSW5wdXQuZ2V0QmxvY2tJbmRpY2VzKCk7XG4gICAgICAgICAgICAgICAgbG9jYWxEYXRhLmFuc3dlckluZGljZXMgPSBtaWdyYXRlZDtcbiAgICAgICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSh0aGlzLnN0b3JhZ2VJZCwgSlNPTi5zdHJpbmdpZnkobG9jYWxEYXRhKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGxvY2FsRGF0YS5jb3VudCkge1xuICAgICAgICAgICAgdGhpcy5mZWVkYmFja0NvbnRyb2xsZXIuY2hlY2tDb3VudCA9IGxvY2FsRGF0YS5jb3VudDtcbiAgICAgICAgfVxuICAgICAgICAvLyBSZXN0b3JpbmcgcmVidWlsZHMgZXZlcnkgYmxvY2sgZnJvbSBpdHMgc291cmNlLCBtYXRoIG1hcmt1cCBhbmQgYWxsLlxuICAgICAgICB0aGlzLnJlbmRlck1hdGhJbkJsb2NrcygpO1xuICAgIH1cbiAgICAvLyBSdW5lc3RvbmVCYXNlOiBTZXQgdGhlIHN0YXRlIG9mIHRoZSBwcm9ibGVtIGluIGxvY2FsIHN0b3JhZ2VcbiAgICBzZXRMb2NhbFN0b3JhZ2UoZGF0YSkge1xuICAgICAgICBsZXQgY3VycmVudFN0YXRlID0ge307XG4gICAgICAgIGlmIChkYXRhID09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgaWYgKHRoaXMuaXNCbG9ja0dyYWRpbmcpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBhbnN3ZXJJbmRpY2VzID0gdGhpcy5ocGFyc29uc0lucHV0LmdldEJsb2NrSW5kaWNlcygpO1xuICAgICAgICAgICAgICAgIGN1cnJlbnRTdGF0ZSA9IHsgYW5zd2VySW5kaWNlczogYW5zd2VySW5kaWNlcyB9O1xuICAgICAgICAgICAgICAgIGN1cnJlbnRTdGF0ZS5jb3VudCA9IHRoaXMuZmVlZGJhY2tDb250cm9sbGVyLmNoZWNrQ291bnQ7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnN0IHVzZXJBbnN3ZXIgPSB0aGlzLmhwYXJzb25zSW5wdXQuZ2V0UGFyc29uc1RleHRBcnJheSgpO1xuICAgICAgICAgICAgICAgIGN1cnJlbnRTdGF0ZSA9IHsgYW5zd2VyOiB1c2VyQW5zd2VyIH07XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjdXJyZW50U3RhdGUudGltZXN0YW1wID0gbmV3IERhdGUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGN1cnJlbnRTdGF0ZSA9IGRhdGE7XG4gICAgICAgIH1cbiAgICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0odGhpcy5zdG9yYWdlSWQsIEpTT04uc3RyaW5naWZ5KGN1cnJlbnRTdGF0ZSkpO1xuICAgIH1cblxuICAgIGxvZ0hvcml6b250YWxQYXJzb25zRXZlbnQoaHBhcnNvbnNFdmVudCkge1xuICAgICAgICBsZXQgZXYgPSB7XG4gICAgICAgICAgICBldmVudDogXCJocGFyc29uc1wiLFxuICAgICAgICAgICAgZGl2X2lkOiB0aGlzLmRpdmlkLFxuICAgICAgICAgICAgYWN0OiBKU09OLnN0cmluZ2lmeShocGFyc29uc0V2ZW50KSxcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5sb2dCb29rRXZlbnQoZXYpO1xuICAgIH1cbn1cblxuLyo9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbj09IEZpbmQgdGhlIGN1c3RvbSBIVE1MIHRhZ3MgYW5kID09XG49PSAgIGV4ZWN1dGUgb3VyIGNvZGUgb24gdGhlbSAgICA9PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJydW5lc3RvbmU6bG9naW4tY29tcGxldGVcIiwgZnVuY3Rpb24gKCkge1xuICAgIGRvY3VtZW50XG4gICAgICAgIC5xdWVyeVNlbGVjdG9yQWxsKFwiW2RhdGEtY29tcG9uZW50PWhwYXJzb25zXVwiKVxuICAgICAgICAuZm9yRWFjaChmdW5jdGlvbiAoZWwpIHtcbiAgICAgICAgICAgIGlmICghZWwuY2xvc2VzdChcIltkYXRhLWNvbXBvbmVudD10aW1lZEFzc2Vzc21lbnRdXCIpKSB7XG4gICAgICAgICAgICAgICAgLy8gSWYgdGhpcyBlbGVtZW50IGV4aXN0cyB3aXRoaW4gYSB0aW1lZCBjb21wb25lbnQsIGRvbid0IHJlbmRlciBpdCBoZXJlXG4gICAgICAgICAgICAgICAgLy8gdHJ5IHtcbiAgICAgICAgICAgICAgICBocExpc3RbZWwuaWRdID0gbmV3IEhQYXJzb25zKHtcbiAgICAgICAgICAgICAgICAgICAgb3JpZzogZWwsXG4gICAgICAgICAgICAgICAgICAgIHVzZVJ1bmVzdG9uZVNlcnZpY2VzOiBlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcyxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAvLyB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICAvLyAgICAgY29uc29sZS5sb2coYEVycm9yIHJlbmRlcmluZyBTaG9ydEFuc3dlciBQcm9ibGVtICR7dGhpcy5pZH1cbiAgICAgICAgICAgICAgICAvLyAgICAgRGV0YWlsczogJHtlcnJ9YCk7XG4gICAgICAgICAgICAgICAgLy8gfVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbn0pO1xuXG5pZiAodHlwZW9mIHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeSA9IHt9O1xufVxud2luZG93LmNvbXBvbmVudF9mYWN0b3J5W1wiaHBhcnNvbnNcIl0gPSBmdW5jdGlvbiAob3B0cykge1xuICAgIHJldHVybiBuZXcgSFBhcnNvbnMob3B0cyk7XG59O1xuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgSFBhcnNvbnNGZWVkYmFjayB7XG4gICAgY29uc3RydWN0b3IoaHBhcnNvbnMpIHtcbiAgICAgICAgdGhpcy5ocGFyc29ucyA9IGhwYXJzb25zO1xuICAgICAgICB0aGlzLnBlcmNlbnQgPSAwO1xuICAgIH1cbiAgICBjcmVhdGVPdXRwdXQoKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiY3JlYXRlT3V0cHV0IG1ldGhvZCBub3QgaW1wbGVtZW50ZWQgaW4gZmVlZGJhY2shXCIpO1xuICAgIH1cbiAgICBhc3luYyBydW5CdXR0b25IYW5kbGVyKCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcInJ1bkJ1dHRvbkNsaWNrZWQgbWV0aG9kIG5vdCBpbXBsZW1lbnRlZCBpbiBmZWVkYmFjayFcIik7XG4gICAgfVxuICAgIGN1c3RvbWl6ZVVJKCkge1xuICAgICAgICAvLyB1c2VkIHRvIGNoYW5nZSBzb21lIG1pbm9yIFVJLCBlLmcuIHRoZSB0ZXh0IG9uIFJ1biBidXR0b25cbiAgICB9XG4gICAgaW5pdCgpIHtcbiAgICAgICAgLy8gaW5pdGxpemF0aW9ucyBmdW5jdGlvbmFsaXRpZXMgc3VjaCBhcyBwcmVwYXJpbmcgU1FMLFxuICAgICAgICAvLyBvciBjaGVja2luZyByZWxhdGVkIG9wdGlvbnNcbiAgICB9XG5cbiAgICBjbGVhckZlZWRiYWNrKCkge1xuICAgICAgICAvLyBjYWxsZWQgd2hlbiBpbnB1dCBpcyBjaGFuZ2VkXG4gICAgICAgIGNvbnNvbGUubG9nKFwiY2xlYXJGZWVkYmFjayBtZXRob2Qgbm90IGltcGxlbWVudGVkIGluIGZlZWRiYWNrIVwiKTtcbiAgICB9XG5cbiAgICByZXNldCgpIHtcbiAgICAgICAgLy8gY2FsbGVkIHdoZW4gcmVzZXQgaXMgY2xpY2tlZFxuICAgICAgICBjb25zb2xlLmxvZyhcInJlc2V0IG1ldGhvZCBub3QgaW1wbGVtZW50ZWQgaW4gZmVlZGJhY2shXCIpO1xuICAgIH1cbn1cbiIsIi8qIChpZ25vcmVkKSAqLyIsIi8qIChpZ25vcmVkKSAqLyIsIi8qIChpZ25vcmVkKSAqLyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==