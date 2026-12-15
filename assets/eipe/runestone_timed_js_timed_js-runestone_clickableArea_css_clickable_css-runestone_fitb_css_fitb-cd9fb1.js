"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_timed_js_timed_js-runestone_clickableArea_css_clickable_css-runestone_fitb_css_fitb-cd9fb1"],{

/***/ 57724
/*!****************************************!*\
  !*** ./runestone/timed/css/timed.less ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 89296
/*!*************************************************!*\
  !*** ./runestone/matching/js/timed_matching.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ TimedMatching)
/* harmony export */ });
/* harmony import */ var _matching_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./matching.js */ 17352);


class TimedMatching extends _matching_js__WEBPACK_IMPORTED_MODULE_0__.MatchingProblem {
    constructor(opts) {
        super(opts);
        this.renderTimedIcon(this.containerDiv);
        this.hideButtons();
        this.needsReinitialization = true;
    }

    hideButtons() {
        this.gradeBtn.style.display = "none";
        this.helpBtn.style.display = "none";
    }

    renderTimedIcon(component) {
        // renders the clock icon on timed components. The component parameter
        // is the element that the icon should be appended to.
        var timeIconDiv = document.createElement("div");
        var timeIcon = document.createElement("img");
        timeIcon.src = "../_static/clock.png";
        timeIcon.style.width = "15px";
        timeIcon.style.height = "15px";

        timeIconDiv.className = "timeTip";
        timeIconDiv.title = "";
        timeIconDiv.appendChild(timeIcon);
        component.prepend(timeIconDiv);
    }

    checkCorrectTimed() {
        // Returns if the question was correct, incorrect, or skipped (return null in the last case)
        switch (this.correct) {
            case true:
                return "T";
            case false:
                return "F";
            default:
                return null;
        }
    }

    hideFeedback() {
        this.connList.style.display = "none";
    }

    reinitializeListeners() {
        // maybe need to reinitialize the listeners
    }
}

if (typeof window.component_factory === "undefined") {
    window.component_factory = {};
}
window.component_factory.matching = function (opts) {
    if (opts.timed) {
        return new TimedMatching(opts);
    }
    return new _matching_js__WEBPACK_IMPORTED_MODULE_0__.MatchingProblem(opts);
};


/***/ },

/***/ 4968
/*!*************************************!*\
  !*** ./runestone/timed/js/timed.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Timed)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase.js */ 78673);
/* harmony import */ var _fitb_js_timedfitb_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../fitb/js/timedfitb.js */ 1103);
/* harmony import */ var _mchoice_js_timedmc_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../mchoice/js/timedmc.js */ 86001);
/* harmony import */ var _shortanswer_js_timed_shortanswer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../shortanswer/js/timed_shortanswer.js */ 68950);
/* harmony import */ var _activecode_js_acfactory_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../activecode/js/acfactory.js */ 49917);
/* harmony import */ var _clickableArea_js_timedclickable__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../clickableArea/js/timedclickable */ 44892);
/* harmony import */ var _dragndrop_js_timeddnd_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../dragndrop/js/timeddnd.js */ 17558);
/* harmony import */ var _parsons_js_timedparsons_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../parsons/js/timedparsons.js */ 23405);
/* harmony import */ var _matching_js_timed_matching_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../matching/js/timed_matching.js */ 89296);
/* harmony import */ var _selectquestion_js_selectone__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../selectquestion/js/selectone */ 10662);
/* harmony import */ var _common_js_domutil_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/js/domutil.js */ 34089);
/* harmony import */ var _css_timed_less__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../css/timed.less */ 57724);
/*==========================================
========      Master timed.js     =========
============================================
===     This file contains the JS for    ===
===     the Runestone timed component.   ===
============================================
===              Created By              ===
===             Kirby Olson              ===
===               6/11/15                ===
==========================================*/















// Timed constructor
class Timed extends _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        var orig = opts.orig;
        this.origElem = orig; // the entire element of this timed assessment and all of its children
        this.divid = orig.id;
        this.children = this.origElem.childNodes;
        this.visited = [];
        this.timeLimit = 0;
        this.limitedTime = false;
        if (!isNaN((0,_common_js_domutil_js__WEBPACK_IMPORTED_MODULE_10__.getDataValue)(this.origElem, "time"))) {
            this.timeLimit =
                parseInt((0,_common_js_domutil_js__WEBPACK_IMPORTED_MODULE_10__.getDataValue)(this.origElem, "time"), 10) * 60; // time in seconds to complete the exam
            this.startingTime = this.timeLimit;
            this.limitedTime = true;
        }
        this.showFeedback = true;
        if (this.origElem.hasAttribute("data-no-feedback")) {
            this.showFeedback = false;
        }
        // check for attribute data-show-feedback = yes
        if (this.origElem.hasAttribute("data-show-feedback")) {
            if (this.origElem.getAttribute("data-show-feedback") === "yes") {
                this.showFeedback = true;
            } else {
                this.showFeedback = false;
            }
        }
        // Results (the score summary) are shown by default. PreTeXt
        // results="no" and RST :noresult: both emit data-no-result.
        this.showResults = true;
        if (this.origElem.hasAttribute("data-no-result")) {
            this.showResults = false;
        }
        if (this.origElem.hasAttribute("data-result")) {
            this.showResults =
                this.origElem.getAttribute("data-result") === "yes";
        }
        this.random = false;
        if (this.origElem.hasAttribute("data-random")) {
            this.random = true;
        }
        this.showTimer = true;
        if (this.origElem.hasAttribute("data-no-timer")) {
            this.showTimer = false;
        }
        if (this.origElem.hasAttribute("data-timer")) {
            if (this.origElem.getAttribute("data-timer") === "yes") {
                this.showTimer = true;
            } else {
                this.showTimer = false;
            }
        }
        this.fullwidth = false;
        if (this.origElem.hasAttribute("data-fullwidth")) {
            this.fullwidth = true;
        }
        this.nopause = false;
        if (this.origElem.hasAttribute("data-no-pause")) {
            this.nopause = true;
        }
        if (this.origElem.hasAttribute("data-pause")) {
            if (this.origElem.getAttribute("data-pause") === "yes") {
                this.nopause = false;
            } else {
                this.nopause = true;
            }
        }
        eBookConfig.enableScratchAC = false;
        this.running = 0;
        this.paused = 0;
        this.done = 0;
        this.taken = 0;
        this.score = 0;
        this.incorrect = 0;
        this.correctStr = "";
        this.incorrectStr = "";
        this.skippedStr = "";
        this.skipped = 0;
        this.currentQuestionIndex = 0; // Which question is currently displaying on the page
        this.renderedQuestionArray = []; // list of all problems
        this.getNewChildren();
        // One small step to eliminate students from doing view source
        // this won't stop anyone with determination but may prevent casual peeking
        if (!eBookConfig.enableDebug) {
            document.body.oncontextmenu = function () {
                return false;
            };
        }
        this.checkAssessmentStatus().then(
            function () {
                this.renderTimedAssess();
            }.bind(this),
        );
    }

    getNewChildren() {
        this.newChildren = [];
        let runestoneChildren = this.origElem.querySelectorAll(".runestone");
        for (var i = 0; i < runestoneChildren.length; i++) {
            this.newChildren.push(runestoneChildren[i]);
        }
    }

    async checkAssessmentStatus() {
        // Has the user taken this exam?  Inquiring minds want to know
        // If a user has not taken this exam then we want to make sure
        // that if a question has been seen by the student before we do
        // not populate previous answers.
        let sendInfo = {
            div_id: this.divid,
            course_name: eBookConfig.course,
        };
        console.log(sendInfo);
        if (eBookConfig.useRunestoneServices) {
            let request = new Request(
                `${eBookConfig.new_server_prefix}/assessment/tookTimedAssessment`,
                {
                    method: "POST",
                    headers: this.jsonHeaders,
                    body: JSON.stringify(sendInfo),
                },
            );
            let response = await fetch(request);
            let data = await response.json();
            data = data.detail;
            this.taken = data.tookAssessment;
            this.assessmentTaken = this.taken;
            if (!this.taken) {
                localStorage.clear();
            }
            console.log("done with check status");
            return response;
        } else {
            this.taken = false;
            this.assessmentTaken = false;
            return Promise.resolve();
        }
    }

    /*===============================
    === Generating new Timed HTML ===
    ===============================*/
    async renderTimedAssess() {
        console.log("rendering timed ");
        // create renderedQuestionArray returns a promise
        //
        this.createRenderedQuestionArray();
        if (this.random) {
            this.randomizeRQA();
        }
        this.renderContainer();
        this.renderTimer();
        await this.renderControlButtons();
        // If we decide to disable cut/copy/paste, uncomment the line below
        // this.disableCutCopyPaste();
        this.containerDiv.appendChild(this.timedDiv); // This can't be appended in renderContainer because then it renders above the timer and control buttons.
        if (this.renderedQuestionArray.length > 1) this.renderNavControls();
        this.renderSubmitButton();
        this.renderFeedbackContainer();
        this.useRunestoneServices = eBookConfig.useRunestoneServices;
        // Replace intermediate HTML with rendered HTML
        this.origElem.replaceWith(this.containerDiv);
        // check if already taken and if so show results
        this.styleExamElements(); // rename to renderPossibleResults
        this.checkServer("timedExam", true);
    }

    disableCutCopyPaste() {
        document.addEventListener("cut", function (e) {
            e.preventDefault();
        });
        document.addEventListener("copy", function (e) {
            e.preventDefault();
        });
        document.addEventListener("paste", function (e) {
            e.preventDefault();
        });
    }

    renderContainer() {
        this.containerDiv = document.createElement("div"); // container for the entire Timed Component
        if (this.fullwidth) {
            // allow the container to fill the width - barb
            this.containerDiv.classList.add("timed-container-fullwidth");
        }
        this.containerDiv.classList.add("runestone-sphinx");
        this.containerDiv.id = this.divid;
        // Polite live region for screen reader announcements (navigation,
        // flagging, pause/resume). It lives outside timedDiv so it is not
        // hidden along with the questions while the exam is paused.
        this.srStatus = document.createElement("div");
        this.srStatus.setAttribute("role", "status");
        this.srStatus.setAttribute("aria-live", "polite");
        this.srStatus.setAttribute("aria-atomic", "true");
        this.srStatus.classList.add("timed-sr-only");
        this.containerDiv.appendChild(this.srStatus);
        this.timedDiv = document.createElement("div"); // div that will hold the questions for the timed assessment
        this.navDiv = document.createElement("nav"); // For navigation control
        this.navDiv.setAttribute("aria-label", "Exam question navigation");
        this.navDiv.classList.add("timed-center");
        this.flagDiv = document.createElement("div"); // div that will hold the "Flag Question" button
        this.flagDiv.classList.add("timed-center");
        this.switchContainer = document.createElement("div");
        this.switchContainer.classList.add("switchcontainer");
        this.switchContainer.classList.add("ptx-runestone-container");
        this.switchDiv = document.createElement("div"); // is replaced by the questions
        this.timedDiv.appendChild(this.navDiv);
        this.timedDiv.appendChild(this.flagDiv); // add flagDiv to timedDiv, which holds components for navigation and questions for timed assessment
        this.timedDiv.appendChild(this.switchContainer);
        this.switchContainer.appendChild(this.switchDiv);
        this.timedDiv.id = "timed_Test";
        this.timedDiv.classList.add("timed-hidden");
    }

    renderTimer() {
        this.wrapperDiv = document.createElement("div");
        this.timerContainer = document.createElement("P");
        this.wrapperDiv.id = this.divid + "-startWrapper";
        this.timerContainer.id = this.divid + "-output";
        this.wrapperDiv.appendChild(this.timerContainer);
        this.showTime();
    }

    renderControlButtons() {
        this.controlDiv = document.createElement("div");
        this.controlDiv.id = "controls";
        this.controlDiv.classList.add("timed-center");
        this.startBtn = document.createElement("button");
        this.pauseBtn = document.createElement("button");
        this.startBtn.setAttribute("class", "btn btn-success");
        this.startBtn.id = "start";
        this.startBtn.tabIndex = 0;
        this.startBtn.setAttribute("role", "button");
        this.startBtn.textContent = "Start";
        this.startBtn.addEventListener(
            "click",
            async function () {
                // check for a studyClues button and hide it if it exists
                let scb = document.getElementById("studyclues-fab");
                if (scb) {
                    scb.style.display = "none";
                }
                this.finishButton.classList.add("timed-hidden"); // hide the finish button for now
                if (this.flagButton) {
                    this.flagButton.classList.remove("timed-hidden");
                }
                // Filling the pre-existing (empty) alert region makes screen
                // readers announce the warning as the exam starts.
                this.warningDiv.innerHTML =
                    "<strong>Warning: You will not be able to continue the exam if you close this tab, close the window, or navigate away from this page!</strong>  Make sure you click the Finish Exam button when you are done to submit your work!";
                this.warningDiv.classList.add("examwarning");
                await this.renderTimedQuestion();
                this.startAssessment();
            }.bind(this),
            false,
        );
        this.pauseBtn.setAttribute("class", "btn btn-default");
        this.pauseBtn.id = "pause";
        this.pauseBtn.disabled = true;
        this.pauseBtn.tabIndex = 0;
        this.pauseBtn.setAttribute("role", "button");
        this.pauseBtn.textContent = "Pause";
        this.pauseBtn.addEventListener(
            "click",
            function () {
                this.pauseAssessment();
            }.bind(this),
            false,
        );
        if (!this.taken) {
            this.controlDiv.appendChild(this.startBtn);
        }
        if (!this.nopause) {
            this.controlDiv.appendChild(this.pauseBtn);
        }
        // Start-of-exam warning sits above the timer. It is created empty so
        // that it is already in the accessibility tree when its text is set;
        // live regions inserted with content are not reliably announced.
        this.warningDiv = document.createElement("p");
        this.warningDiv.setAttribute("role", "alert");
        this.containerDiv.appendChild(this.warningDiv);
        this.containerDiv.appendChild(this.wrapperDiv);
        this.containerDiv.appendChild(this.controlDiv);
    }

    renderNavControls() {
        // making "Prev" button
        this.pagNavList = document.createElement("ul");
        this.pagNavList.classList.add("pagination");
        this.leftContainer = document.createElement("li");
        this.leftNavButton = document.createElement("button");
        this.leftNavButton.type = "button";
        this.leftNavButton.innerHTML = "&#8249; Prev";
        this.leftNavButton.setAttribute("aria-label", "Previous question");
        this.leftNavButton.classList.add("timed-cursor-pointer");
        this.leftContainer.appendChild(this.leftNavButton);
        this.pagNavList.appendChild(this.leftContainer);
        // making "Flag Question" button
        this.flaggingPlace = document.createElement("ul");
        this.flaggingPlace.classList.add("pagination");
        this.flagContainer = document.createElement("li");
        this.flagButton = document.createElement("button");
        this.flagButton.type = "button";
        this.flagButton.classList.add("flagBtn");
        this.flagButton.innerHTML = "Flag Question"; // name on button
        this.flagButton.id = "flag";
        this.flagButton.classList.add("timed-cursor-pointer");
        this.flagContainer.appendChild(this.flagButton); // adding button to container
        this.flaggingPlace.appendChild(this.flagContainer); // adding container to flaggingPlace
        // making "Next" button
        this.rightContainer = document.createElement("li");
        this.rightNavButton = document.createElement("button");
        this.rightNavButton.type = "button";
        this.rightNavButton.setAttribute("aria-label", "Next question");
        this.rightNavButton.id = "next";
        this.rightNavButton.innerHTML = "Next &#8250;";
        this.rightNavButton.classList.add("timed-cursor-pointer");
        this.rightContainer.appendChild(this.rightNavButton);
        this.pagNavList.appendChild(this.rightContainer);
        this.ensureButtonSafety();
        this.navDiv.appendChild(this.pagNavList);
        this.flagDiv.appendChild(this.flaggingPlace); // adds flaggingPlace to the flagDiv
        this.break = document.createElement("br");
        this.navDiv.appendChild(this.break);
        // render the question number jump buttons
        this.qNumList = document.createElement("div");
        this.qNumList.id = "pageNums";
        this.qNumWrapperList = document.createElement("ul");
        this.qNumWrapperList.classList.add("pagination");
        this.qNumWrapperList.setAttribute("aria-label", "Questions");
        var tmpLi, tmpBtn;
        for (var i = 0; i < this.renderedQuestionArray.length; i++) {
            tmpLi = document.createElement("li");
            tmpBtn = document.createElement("button");
            tmpBtn.type = "button";
            tmpBtn.textContent = i + 1;
            tmpBtn.dataset.index = i;
            tmpBtn.classList.add("timed-cursor-pointer");
            if (i === 0) {
                tmpLi.classList.add("active");
            }
            tmpLi.appendChild(tmpBtn);
            this.qNumWrapperList.appendChild(tmpLi);
        }
        this.qNumList.appendChild(this.qNumWrapperList);
        this.navDiv.appendChild(this.qNumList);
        this.updateQNumLabels();
        this.navBtnListeners();
        this.flagBtnListener(); // listens for click on flag button
        this.flagButton.classList.add("timed-hidden");
    }

    // The li for question number `index` in the numbered navigation strip.
    qNumItem(index) {
        return this.qNumWrapperList?.children[index];
    }

    // Visual state of the numbered buttons is carried by classes on the li
    // (colors only). Mirror that state into each button's accessible name and
    // aria-current so screen reader users get the same information.
    updateQNumLabels() {
        if (!this.qNumWrapperList) {
            return;
        }
        const stateWords = [
            ["flagcolor", "flagged"],
            ["answered", "answered"],
            ["correctCount", "correct"],
            ["incorrectCount", "incorrect"],
            ["skippedCount", "skipped"],
            ["broken", "failed to load"],
            ["toolate", "not answered in time"],
        ];
        const items = this.qNumWrapperList.children;
        for (let i = 0; i < items.length; i++) {
            const li = items[i];
            const btn = li.querySelector("button");
            if (!btn) {
                continue;
            }
            const parts = [`Question ${i + 1}`];
            for (const [cls, word] of stateWords) {
                if (li.classList.contains(cls)) {
                    parts.push(word);
                }
            }
            btn.setAttribute("aria-label", parts.join(", "));
            if (li.classList.contains("active")) {
                btn.setAttribute("aria-current", "true");
            } else {
                btn.removeAttribute("aria-current");
            }
        }
    }

    // Send a message to screen readers via the polite live region. The text
    // is cleared first so that repeating the same message is re-announced.
    announce(message) {
        if (!this.srStatus) {
            return;
        }
        this.srStatus.textContent = "";
        setTimeout(() => {
            this.srStatus.textContent = message;
        }, 50);
    }

    // Announce which question is now showing (after any navigation).
    announceCurrentQuestion() {
        let msg = `Question ${this.currentQuestionIndex + 1} of ${this.renderedQuestionArray.length}`;
        if (
            this.qNumItem(this.currentQuestionIndex)?.classList.contains(
                "flagcolor",
            )
        ) {
            msg += ", flagged";
        }
        this.announce(msg);
    }

    // Mark the current question active in the numbered strip and sync the
    // flag button text and the accessible labels.
    syncNavState() {
        if (!this.qNumWrapperList) {
            return;
        }
        for (const li of this.qNumWrapperList.children) {
            li.classList.remove("active");
        }
        let currentItem = this.qNumItem(this.currentQuestionIndex);
        currentItem?.classList.add("active");
        if (currentItem?.classList.contains("flagcolor")) {
            this.flagButton.innerHTML = "Unflag Question";
        } else {
            this.flagButton.innerHTML = "Flag Question";
        }
        this.updateQNumLabels();
    }

    // when moving off of a question in an active exam:
    // 1. show that the question has been seen, or mark it broken if it is in error.
    // 2. check and log the current answer
    async navigateAway() {
        if (
            this.renderedQuestionArray[this.currentQuestionIndex].state ==
            "broken_exam"
        ) {
            this.qNumItem(this.currentQuestionIndex)?.classList.add("broken");
        }
        if (
            this.renderedQuestionArray[this.currentQuestionIndex].state ==
            "exam_ended"
        ) {
            this.qNumItem(this.currentQuestionIndex)?.classList.add("toolate");
        }
        if (
            this.renderedQuestionArray[this.currentQuestionIndex].question
                .isAnswered
        ) {
            this.qNumItem(this.currentQuestionIndex)?.classList.add(
                "answered",
            );
            await this.renderedQuestionArray[
                this.currentQuestionIndex
            ].question.checkCurrentAnswer();
            if (!this.done) {
                await this.renderedQuestionArray[
                    this.currentQuestionIndex
                ].question.logCurrentAnswer();
            }
        }
    }
    async handleNextPrev(event) {
        const button = event.target.closest("button");
        let delta;
        if (button === this.rightNavButton) {
            delta = 1;
        } else if (button === this.leftNavButton) {
            delta = -1;
        } else {
            // click landed on the list padding, not a button
            return;
        }
        if (button.disabled) {
            return;
        }
        if (!this.taken) {
            await this.navigateAway();
        }
        // Recheck bounds: a rapid second click can pass the disabled check
        // above before this await finishes and the first click disables it.
        const nextIndex = this.currentQuestionIndex + delta;
        if (
            nextIndex < 0 ||
            nextIndex >= this.renderedQuestionArray.length
        ) {
            return;
        }
        this.currentQuestionIndex = nextIndex;
        await this.renderTimedQuestion();
        this.ensureButtonSafety();
        this.syncNavState();
        // A button that just became disabled drops keyboard focus to the
        // page body; keep focus in the nav by moving it to the other button.
        if (button.disabled) {
            const other =
                button === this.rightNavButton
                    ? this.leftNavButton
                    : this.rightNavButton;
            if (!other.disabled) {
                other.focus();
            }
        }
        this.announceCurrentQuestion();
    }

    async handleFlag(event) {
        // called when flag button is clicked
        if (event.target.closest("button") !== this.flagButton) {
            return;
        }
        const item = this.qNumItem(this.currentQuestionIndex);
        if (!item) {
            return;
        }
        const flagged = item.classList.toggle("flagcolor");
        this.flagButton.innerHTML = flagged
            ? "Unflag Question"
            : "Flag Question";
        this.updateQNumLabels();
        this.announce(
            `Question ${this.currentQuestionIndex + 1} ${flagged ? "flagged" : "unflagged"}`,
        );
    }

    async handleNumberedNav(event) {
        const button = event.target.closest("button[data-index]");
        if (!button) {
            // click landed on the list padding, not a number
            return;
        }
        const newIndex = parseInt(button.dataset.index);
        if (
            isNaN(newIndex) ||
            newIndex < 0 ||
            newIndex >= this.renderedQuestionArray.length
        ) {
            console.log(`Error: bad index for ${button.dataset.index}`);
            return;
        }
        if (!this.taken) {
            await this.navigateAway();
        }
        this.currentQuestionIndex = newIndex;
        await this.renderTimedQuestion();
        this.ensureButtonSafety();
        this.syncNavState();
        this.announceCurrentQuestion();
    }

    // set up events for navigation
    navBtnListeners() {
        // Next and Prev Listener
        this.pagNavList.addEventListener(
            "click",
            this.handleNextPrev.bind(this),
            false,
        );

        // Numbered Listener
        this.qNumList.addEventListener(
            "click",
            this.handleNumberedNav.bind(this),
            false,
        );
    }

    // set up event for flag
    flagBtnListener() {
        this.flaggingPlace.addEventListener(
            "click",
            this.handleFlag.bind(this), // calls this to take action
            false,
        );
    }

    renderSubmitButton() {
        this.buttonContainer = document.createElement("div");
        this.buttonContainer.classList.add("timed-center");
        this.finishButton = document.createElement("button");
        this.finishButton.id = "finish";
        this.finishButton.setAttribute("class", "btn btn-primary");
        this.finishButton.textContent = "Finish Exam";
        this.finishButton.addEventListener(
            "click",
            async function () {
                let skipped = this.renderedQuestionArray.filter(
                    (x) => !x.question.isAnswered,
                ).length;
                let skipstr =
                    skipped > 0
                        ? `You have skipped ${skipped} question(s).`
                        : "";
                if (
                    window.confirm(
                        `${skipstr} Clicking OK means you are ready to submit your answers and are finished with this assessment.`,
                    )
                ) {
                    await this.finishAssessment();
                    this.flagButton.classList.add("timed-hidden");
                }
            }.bind(this),
            false,
        );
        this.controlDiv.appendChild(this.finishButton);
        this.finishButton.classList.add("timed-hidden");
        this.timedDiv.appendChild(this.buttonContainer);
    }
    // Enable/disable Prev and Next for the current position. The li keeps
    // the "disabled" class for styling; the button gets the real disabled
    // property so it is announced as unavailable and cannot be activated.
    ensureButtonSafety() {
        const atStart = this.currentQuestionIndex <= 0;
        const atEnd =
            this.currentQuestionIndex >= this.renderedQuestionArray.length - 1;
        this.leftContainer.classList.toggle("disabled", atStart);
        this.leftNavButton.disabled = atStart;
        this.rightContainer.classList.toggle("disabled", atEnd);
        this.rightNavButton.disabled = atEnd;
    }
    renderFeedbackContainer() {
        this.scoreDiv = document.createElement("P");
        if (this.taken) {
            this.scoreDiv.innerHTML =
                "<h2>You have already taken this exam</h2>";
            this.scoreDiv.classList.add("timed-visible");
        } else {
            this.scoreDiv.id = this.divid + "results";
            this.scoreDiv.classList.add("timed-hidden");
        }
        this.containerDiv.appendChild(this.scoreDiv);
    }

    createRenderedQuestionArray() {
        // this finds all the assess questions in this timed assessment
        // We need to make a list of all the questions up front so we can set up navigation
        // but we do not want to render the questions until the student has navigated
        // Also adds them to this.renderedQuestionArray

        // todo:  This needs to be updated to account for the runestone div wrapper.

        // To accommodate the selectquestion type -- which is async! we need to wrap
        // all of this in a promise, so that we don't continue to render the timed
        // exam until all of the questions have been realized.
        var opts;
        for (var i = 0; i < this.newChildren.length; i++) {
            var tmpChild = this.newChildren[i];
            opts = {
                state: "prepared",
                orig: tmpChild,
                question: {},
                useRunestoneServices: eBookConfig.useRunestoneServices,
                timed: true,
                assessmentTaken: this.taken,
                timedWrapper: this.divid,
                initAttempts: 0,
            };
            let componentChild = tmpChild.querySelector(
                ":scope > [data-component]",
            );
            if (componentChild) {
                tmpChild = componentChild;
                opts.orig = tmpChild;
            }
            if (tmpChild.matches("[data-component]")) {
                this.renderedQuestionArray.push(opts);
            }
        }
    }

    randomizeRQA() {
        var currentIndex = this.renderedQuestionArray.length,
            temporaryValue,
            randomIndex;
        // While there remain elements to shuffle...
        while (currentIndex !== 0) {
            // Pick a remaining element...
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex -= 1;
            // And swap it with the current element.
            temporaryValue = this.renderedQuestionArray[currentIndex];
            this.renderedQuestionArray[currentIndex] =
                this.renderedQuestionArray[randomIndex];
            this.renderedQuestionArray[randomIndex] = temporaryValue;
        }
    }

    async renderTimedQuestion() {
        if (this.currentQuestionIndex >= this.renderedQuestionArray.length) {
            // sometimes the user clicks in the event area for the qNumList
            // But misses a number in that case the text is the concatenation
            // of all the numbers in the list!
            return;
        }
        // check the renderedQuestionArray to see if it has been rendered.
        let opts = this.renderedQuestionArray[this.currentQuestionIndex];
        let currentQuestion;
        if (
            opts.state === "prepared" ||
            opts.state === "forreview" ||
            (opts.state === "broken_exam" && opts.initAttempts < 3)
        ) {
            let tmpChild = opts.orig;
            if (tmpChild && tmpChild.matches("[data-component=selectquestion]")) {
                if (this.done && opts.state == "prepared") {
                    this.renderedQuestionArray[
                        this.currentQuestionIndex
                    ].state = "exam_ended";
                } else {
                    // SelectOne is async and will replace itself in this array with
                    // the actual selected question
                    opts.rqa = this.renderedQuestionArray;
                    let newq = new _selectquestion_js_selectone__WEBPACK_IMPORTED_MODULE_9__["default"](opts);
                    this.renderedQuestionArray[this.currentQuestionIndex] = {
                        question: newq,
                    };
                    try {
                        await newq.initialize();
                        if (opts.state == "broken_exam") {
                            // remove the broken class from this question if we get here.
                            this.qNumItem(
                                this.currentQuestionIndex,
                            )?.classList.remove("broken");
                        }
                    } catch (e) {
                        opts.state = "broken_exam";
                        this.renderedQuestionArray[this.currentQuestionIndex] =
                            opts;
                        console.log(
                            `Error initializing question: Details ${e}`,
                        );
                    }
                }
            } else if (tmpChild && tmpChild.matches("[data-component]")) {
                let componentKind = tmpChild.dataset.component;
                this.renderedQuestionArray[this.currentQuestionIndex] = {
                    question: window.component_factory[componentKind](opts),
                    state: opts.state,
                };
            }
        } else if (opts.state === "broken_exam") {
            return;
        }

        currentQuestion =
            this.renderedQuestionArray[this.currentQuestionIndex].question;
        if (opts.state === "forreview") {
            await currentQuestion.component_ready_promise;
            await currentQuestion.checkCurrentAnswer();
            currentQuestion.renderFeedback();
            currentQuestion.disableInteraction();
        }

        if (!this.visited.includes(this.currentQuestionIndex)) {
            this.visited.push(this.currentQuestionIndex);
            if (
                this.visited.length === this.renderedQuestionArray.length &&
                !this.done
            ) {
                this.finishButton.classList.remove("timed-hidden");
            }
        }

        if (currentQuestion.containerDiv) {
            if (
                currentQuestion.containerDiv.classList.contains("runestone") ==
                false
            ) {
                currentQuestion.containerDiv.classList.add("runestone");
            }
            this.switchDiv.replaceWith(currentQuestion.containerDiv);
            this.switchDiv = currentQuestion.containerDiv;
        }

        // If the timed component has listeners, those might need to be reinitialized
        // This flag will only be set in the elements that need it--it will be undefined in the others and thus evaluate to false
        if (currentQuestion.needsReinitialization) {
            currentQuestion.reinitializeListeners(this.taken);
        }
    }

    /*=================================
    === Timer and control Functions ===
    =================================*/
    handlePrevAssessment() {
        this.startBtn.classList.add("timed-hidden");
        this.pauseBtn.disabled = true;
        this.finishButton.disabled = true;
        this.running = 0;
        this.done = 1;
        // showFeedback sand showResults should both be true before we show the
        // questions and their state of correctness.
        if (this.showResults && this.showFeedback) {
            this.timedDiv.classList.remove("timed-hidden");
            this.restoreAnsweredQuestions(); // do not log these results
        } else {
            this.pauseBtn.classList.add("timed-hidden");
            this.timerContainer.classList.add("timed-hidden");
        }
    }
    startAssessment() {
        if (!this.taken) {
            hideElement(document.getElementById("relations-next")); // hide the next page button for now
            hideElement(document.getElementById("relations-prev")); // hide the previous button for now
            this.startBtn.classList.add("timed-hidden");
            this.pauseBtn.disabled = false;
            if (this.running === 0 && this.paused === 0) {
                this.running = 1;
                this.lastTime = Date.now();
                this.timedDiv.classList.remove("timed-hidden");
                this.increment();
                this.logBookEvent({
                    event: "timedExam",
                    act: "start",
                    div_id: this.divid,
                });
                var timeStamp = new Date();
                var storageObj = {
                    answer: [0, 0, this.renderedQuestionArray.length, 0],
                    timestamp: timeStamp,
                };
                localStorage.setItem(
                    this.localStorageKey(),
                    JSON.stringify(storageObj),
                );
            }
            this.beforeUnloadHandler = function (event) {
                // this actual value gets ignored by newer browsers
                if (this.done) {
                    return;
                }
                event.preventDefault();
                event.returnValue =
                    "Are you sure you want to leave?  Your work will be lost! And you will need your instructor to reset the exam!";
                return "Are you sure you want to leave?  Your work will be lost!";
            }.bind(this);
            window.addEventListener("beforeunload", this.beforeUnloadHandler);
            window.addEventListener(
                "pagehide",
                async function (event) {
                    if (!this.done) {
                        await this.finishAssessment();
                        console.log("Exam exited by leaving page");
                    }
                }.bind(this),
            );
        } else {
            this.handlePrevAssessment();
        }
    }
    pauseAssessment() {
        if (this.done === 0) {
            if (this.running === 1) {
                this.logBookEvent({
                    event: "timedExam",
                    act: "pause",
                    div_id: this.divid,
                });
                this.running = 0;
                this.paused = 1;
                this.pauseBtn.innerHTML = "Resume";
                this.timedDiv.classList.add("timed-hidden");
                this.announce(
                    "Exam paused. The timer is stopped and the questions are hidden. Press Resume to continue.",
                );
            } else {
                this.logBookEvent({
                    event: "timedExam",
                    act: "resume",
                    div_id: this.divid,
                });
                this.running = 1;
                this.paused = 0;
                this.increment();
                this.pauseBtn.innerHTML = "Pause";
                this.timedDiv.classList.remove("timed-hidden");
                this.announce(
                    `Exam resumed. The timer is running. Showing question ${this.currentQuestionIndex + 1} of ${this.renderedQuestionArray.length}.`,
                );
            }
        }
    }

    showTime() {
        if (this.showTimer) {
            var mins = Math.floor(this.timeLimit / 60);
            var secs = Math.floor(this.timeLimit) % 60;
            var minsString = mins;
            var secsString = secs;
            if (mins < 10) {
                minsString = "0" + mins;
            }
            if (secs < 10) {
                secsString = "0" + secs;
            }
            var beginning = "Time Remaining    ";
            if (!this.limitedTime) {
                beginning = "Time Taken    ";
            }
            var timeString = beginning + minsString + ":" + secsString;
            if (this.done || this.taken) {
                var minutes = Math.floor(this.timeTaken / 60);
                var seconds = Math.floor(this.timeTaken % 60);
                if (minutes < 10) {
                    minutes = "0" + minutes;
                }
                if (seconds < 10) {
                    seconds = "0" + seconds;
                }
                timeString = "Time taken: " + minutes + ":" + seconds;
            }
            this.timerContainer.innerHTML = timeString;
            var timeTips = document.getElementsByClassName("timeTip");
            for (var i = 0; i <= timeTips.length - 1; i++) {
                timeTips[i].title = timeString;
            }
        } else {
            this.timerContainer.classList.add("timed-hidden");
        }
    }

    increment() {
        // if running (not paused) and not taken
        if (this.running === 1 && !this.taken) {
            setTimeout(
                function () {
                    // When a browser loses focus, setTimeout may not be called on the
                    // schedule expected.  Browsers are free to save power by lengthening
                    // the interval to some longer time.  So we cannot just subtract 1
                    // from the timeLimit we need to measure the elapsed time from the last
                    // call to the current call and subtract that number of seconds.
                    let currentTime = Date.now();
                    if (this.limitedTime) {
                        // If there's a time limit, count down to 0
                        this.timeLimit =
                            this.timeLimit -
                            Math.floor((currentTime - this.lastTime) / 1000);
                    } else {
                        // Else count up to keep track of how long it took to complete
                        this.timeLimit =
                            this.timeLimit +
                            Math.floor((currentTime - this.lastTime) / 1000);
                    }
                    this.lastTime = currentTime;
                    localStorage.setItem(
                        eBookConfig.email + ":" + this.divid + "-time",
                        this.timeLimit,
                    );
                    this.showTime();
                    if (this.timeLimit > 0) {
                        this.increment();
                        // ran out of time
                    } else {
                        this.startBtn.disabled = true;
                        this.finishButton.disabled = true;
                        this.running = 0;
                        this.done = 1;
                        if (!this.taken) {
                            this.taken = true;
                            // embed the message in the page -- an alert actually prevents
                            // the answers from being submitted and if a student closes their
                            // laptop then the answers will not be submitted ever!  Even when they
                            // reopen the laptop their session cookie is likely invalid.
                            let mess = document.createElement("h1");
                            mess.innerHTML =
                                "Sorry but you ran out of time. Your answers are being submitted";
                            this.controlDiv.appendChild(mess);
                            this.finishAssessment();
                        }
                    }
                }.bind(this),
                1000,
            );
        }
    }

    styleExamElements() {
        // Checks if this exam has been taken before
        this.timerContainer.classList.add("timed-summary-style");
        this.scoreDiv.classList.add("timed-summary-style");
        for (const tip of document.querySelectorAll(".tooltipTime")) {
            tip.classList.add("timed-tooltip-time");
        }
    }

    async finishAssessment() {
        showElement(document.getElementById("relations-next")); // show the next page button for now
        showElement(document.getElementById("relations-prev")); // show the previous button for now
        if (!this.showFeedback) {
            // bje - changed from showResults
            this.timedDiv.classList.add("timed-hidden");
            this.pauseBtn.classList.add("timed-hidden");
            this.timerContainer.classList.add("timed-hidden");
        }
        this.findTimeTaken();
        this.running = 0;
        this.done = 1;
        this.taken = 1;
        await this.finalizeProblems();
        this.checkScore();
        this.displayScore();
        this.storeScore();
        this.logScore();
        this.pauseBtn.disabled = true;
        this.finishButton.disabled = true;
        if (this.beforeUnloadHandler) {
            window.removeEventListener(
                "beforeunload",
                this.beforeUnloadHandler,
            );
        }
        // turn off the pagehide listener
        setTimeout(() => {
            this.submitAutograde();
        }, 2000);
    }

    async submitAutograde() {
        try {
            let response = await fetch("/assignment/student/autograde", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    assignment_id: this.divid,
                    is_timed: true,
                }),
            });
            let retdata = await response.json();
            if (retdata.success == false) {
                console.log(retdata.message);
            } else {
                console.log("Autograder completed");
            }
        } catch (err) {
            console.log(`Error submitting exam for autograding: ${err}`);
        }
    }

    // finalizeProblems
    // ----------------
    async finalizeProblems() {
        // Because we have submitted each question as we navigate we only need to
        // send the final version of the question the student is on when they press the
        // finish exam button.

        var currentQuestion =
            this.renderedQuestionArray[this.currentQuestionIndex].question;
        await currentQuestion.checkCurrentAnswer();
        await currentQuestion.logCurrentAnswer();
        currentQuestion.renderFeedback();
        currentQuestion.disableInteraction();

        for (var i = 0; i < this.renderedQuestionArray.length; i++) {
            let currentQuestion = this.renderedQuestionArray[i];
            // set the state to forreview so we know that feedback may be appropriate
            if (currentQuestion.state !== "broken_exam") {
                currentQuestion.state = "forreview";
                currentQuestion.question.disableInteraction();
            }
        }

        if (!this.showFeedback) {
            this.hideTimedFeedback();
        }
    }

    // restoreAnsweredQuestions
    // ------------------------
    restoreAnsweredQuestions() {
        for (var i = 0; i < this.renderedQuestionArray.length; i++) {
            var currentQuestion = this.renderedQuestionArray[i];
            if (currentQuestion.state === "prepared") {
                currentQuestion.state = "forreview";
            }
        }
    }

    // hideTimedFeedback
    // -----------------
    hideTimedFeedback() {
        for (var i = 0; i < this.renderedQuestionArray.length; i++) {
            var currentQuestion = this.renderedQuestionArray[i].question;
            currentQuestion.hideFeedback();
        }
    }

    // checkScore
    // ----------
    // This is a simple all or nothing score of one point per question for
    // that includes our best guess if a question was skipped.
    checkScore() {
        this.correctStr = "";
        this.skippedStr = "";
        this.incorrectStr = "";
        // Gets the score of each problem
        for (var i = 0; i < this.renderedQuestionArray.length; i++) {
            var correct =
                this.renderedQuestionArray[i].question.checkCorrectTimed();
            if (correct == "T") {
                this.score++;
                this.correctStr = this.correctStr + (i + 1) + ", ";
            } else if (correct == "F") {
                this.incorrect++;
                this.incorrectStr = this.incorrectStr + (i + 1) + ", ";
            } else if (correct === null || correct === "I") {
                this.skipped++;
                this.skippedStr = this.skippedStr + (i + 1) + ", ";
            } else {
                // ignored question; just do nothing
            }
        }
        // remove extra comma and space at end if any
        if (this.correctStr.length > 0)
            this.correctStr = this.correctStr.substring(
                0,
                this.correctStr.length - 2,
            );
        else this.correctStr = "None";
        if (this.skippedStr.length > 0)
            this.skippedStr = this.skippedStr.substring(
                0,
                this.skippedStr.length - 2,
            );
        else this.skippedStr = "None";
        if (this.incorrectStr.length > 0)
            this.incorrectStr = this.incorrectStr.substring(
                0,
                this.incorrectStr.length - 2,
            );
        else this.incorrectStr = "None";
    }
    findTimeTaken() {
        if (this.limitedTime) {
            this.timeTaken = this.startingTime - this.timeLimit;
        } else {
            this.timeTaken = this.timeLimit;
        }
    }
    storeScore() {
        var storage_arr = [];
        storage_arr.push(
            this.score,
            this.correctStr,
            this.incorrect,
            this.incorrectStr,
            this.skipped,
            this.skippedStr,
            this.timeTaken,
        );
        var timeStamp = new Date();
        var storageObj = JSON.stringify({
            answer: storage_arr,
            timestamp: timeStamp,
        });
        localStorage.setItem(this.localStorageKey(), storageObj);
    }
    // _`timed exam endpoint parameters`
    //----------------------------------
    logScore() {
        this.logBookEvent({
            event: "timedExam",
            act: "finish",
            div_id: this.divid,
            correct: this.score,
            incorrect: this.incorrect,
            skipped: this.skipped,
            time_taken: this.timeTaken,
        });
    }
    shouldUseServer(data) {
        // We override the RunestoneBase version because there is no "correct" attribute, and there are 2 possible localStorage schemas
        // --we also want to default to local storage because it contains more information specifically which questions are correct, incorrect, and skipped.
        var storageDate;
        if (localStorage.length === 0) return true;
        var storageObj = localStorage.getItem(this.localStorageKey());
        if (storageObj === null) return true;
        try {
            var storedData = JSON.parse(storageObj).answer;
            if (storedData.length == 4) {
                if (
                    data.correct == storedData[0] &&
                    data.incorrect == storedData[1] &&
                    data.skipped == storedData[2] &&
                    data.timeTaken == storedData[3]
                )
                    return true;
            } else if (storedData.length == 7) {
                if (
                    data.correct == storedData[0] &&
                    data.incorrect == storedData[2] &&
                    data.skipped == storedData[4] &&
                    data.timeTaken == storedData[6]
                ) {
                    return false; // In this case, because local storage has more info, we want to use that if it's consistent
                }
            }
            storageDate = new Date(JSON.parse(storageObj[1]).timestamp);
        } catch (err) {
            // error while parsing; likely due to bad value stored in storage
            console.log(err.message);
            localStorage.removeItem(this.localStorageKey());
            return true;
        }
        var serverDate = new Date(data.timestamp);
        if (serverDate < storageDate) {
            this.logScore();
            return false;
        }
        return true;
    }

    checkLocalStorage() {
        var len = localStorage.length;
        if (len > 0) {
            if (localStorage.getItem(this.localStorageKey()) !== null) {
                this.taken = 1;
                this.restoreAnswers("");
            } else {
                this.taken = 0;
            }
        } else {
            this.taken = 0;
        }
    }
    async restoreAnswers(data) {
        this.taken = 1;
        var tmpArr;
        if (data === "") {
            let error = false;
            let storageObj;
            try {
                storageObj = JSON.parse(
                    localStorage.getItem(this.localStorageKey()),
                );
                tmpArr = storageObj.answer;
            } catch (err) {
                // error while parsing; likely due to bad value stored in storage
                console.log(
                    `Error parsing stored Timed data for ${this.divid}: ${err.message}`,
                );
                error = true;
            }
            if (error || storageObj.timestamp < eBookConfig.termStartDate) {
                localStorage.removeItem(this.localStorageKey());
                this.taken = 0;
                return;
            }
        } else {
            // Parse results from the database
            tmpArr = [
                parseInt(data.correct),
                parseInt(data.incorrect),
                parseInt(data.skipped),
                parseInt(data.time_taken),
                data.reset,
            ];
            this.setLocalStorage(tmpArr);
        }
        if (tmpArr.length == 1) {
            // Exam was previously reset
            this.reset = true;
            this.taken = 0;
            return;
        }
        if (tmpArr.length == 4) {
            // Accidental Reload OR Database Entry
            this.score = tmpArr[0];
            this.incorrect = tmpArr[1];
            this.skipped = tmpArr[2];
            this.timeTaken = tmpArr[3];
        } else if (tmpArr.length == 5) {
            this.score = tmpArr[0];
            this.incorrect = tmpArr[1];
            this.skipped = tmpArr[2];
            this.timeTaken = tmpArr[3];
        } else if (tmpArr.length == 7) {
            // Loaded Completed Exam
            this.score = tmpArr[0];
            this.correctStr = tmpArr[1];
            this.incorrect = tmpArr[2];
            this.incorrectStr = tmpArr[3];
            this.skipped = tmpArr[4];
            this.skippedStr = tmpArr[5];
            this.timeTaken = tmpArr[6];
        } else {
            // Set localStorage in case of "accidental" reload
            this.score = 0;
            this.incorrect = 0;
            this.skipped = this.renderedQuestionArray.length;
            this.timeTaken = 0;
        }
        if (this.taken) {
            if (this.skipped === this.renderedQuestionArray.length) {
                this.showFeedback = false;
            }
            this.handlePrevAssessment();
        }
        await this.renderTimedQuestion();
        this.displayScore();
        this.showTime();
    }
    setLocalStorage(parsedData) {
        var timeStamp = new Date();
        var storageObj = {
            answer: parsedData,
            timestamp: timeStamp,
        };
        localStorage.setItem(
            this.localStorageKey(),
            JSON.stringify(storageObj),
        );
    }
    displayScore() {
        // Reveal the score, clearing the initial hidden state so the element
        // isn't left with both timed-hidden and timed-visible (which only
        // works by CSS source order).
        this.scoreDiv.classList.remove("timed-hidden");
        if (this.showResults) {
            // Which questions were right or wrong is per-question feedback:
            // list and highlight them only when feedback is on. Otherwise
            // show just the totals.
            const listQuestions =
                this.showFeedback &&
                (this.correctStr.length > 0 ||
                    this.incorrectStr.length > 0 ||
                    this.skippedStr.length > 0);
            const which = (str) => (listQuestions ? `. Questions: ${str}` : "");
            const numQuestions = this.score + this.incorrect + this.skipped;
            const percentCorrect = (this.score / numQuestions) * 100;
            this.scoreDiv.innerHTML =
                `Num Correct: ${this.score}${which(this.correctStr)}<br>` +
                `Num Wrong: ${this.incorrect}${which(this.incorrectStr)}<br>` +
                `Num Skipped: ${this.skipped}${which(this.skippedStr)}<br>` +
                `Percent Correct: ${percentCorrect.toFixed(2)}%`;
            this.scoreDiv.classList.add("timed-visible");
            if (this.showFeedback) {
                this.highlightNumberedList();
            }
        } else {
            this.scoreDiv.innerHTML =
                "Thank you for taking the exam.  Your answers have been recorded.";
            this.scoreDiv.classList.add("timed-visible");
        }
    }
    highlightNumberedList() {
        var correctCount = this.correctStr;
        var incorrectCount = this.incorrectStr;
        var skippedCount = this.skippedStr;
        correctCount = correctCount.replace(/ /g, "").split(",");
        incorrectCount = incorrectCount.replace(/ /g, "").split(",");
        skippedCount = skippedCount.replace(/ /g, "").split(",");
        var numberedBtns = this.qNumWrapperList
            ? [...this.qNumWrapperList.children]
            : [];
        for (const btn of numberedBtns) {
            btn.classList.remove("answered");
        }
        // entries may be "None", whose index parses to NaN and marks nothing
        const mark = (entries, cls) => {
            for (const entry of entries) {
                const btn = numberedBtns[parseInt(entry) - 1];
                if (btn) {
                    btn.classList.add(cls);
                }
            }
        };
        mark(correctCount, "correctCount");
        mark(incorrectCount, "incorrectCount");
        mark(skippedCount, "skippedCount");
        this.updateQNumLabels();
    }
}

// Page-level elements that may not exist on every page.
function hideElement(element) {
    if (element) {
        element.classList.add("timed-hidden");
    }
}

function showElement(element) {
    if (element) {
        element.classList.remove("timed-hidden");
    }
}

/*=======================================================
=== Function that calls the constructors on page load ===
=======================================================*/
document.addEventListener("runestone:login-complete", function () {
    for (let element of document.querySelectorAll(
        "[data-component=timedAssessment]",
    )) {
        window.componentMap[element.id] = new Timed({
            orig: element,
            useRunestoneServices: eBookConfig.useRunestoneServices,
        });
    }
});


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX3RpbWVkX2pzX3RpbWVkX2pzLXJ1bmVzdG9uZV9jbGlja2FibGVBcmVhX2Nzc19jbGlja2FibGVfY3NzLXJ1bmVzdG9uZV9maXRiX2Nzc19maXRiLWNkOWZiMS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7QUNBZ0Q7O0FBRWpDLDRCQUE0Qix5REFBZTtBQUMxRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZUFBZSx5REFBZTtBQUM5Qjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDM0RBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ2E7O0FBRWdEO0FBQ1Y7QUFDRDtBQUN1QjtBQUNoQjtBQUNjO0FBQ1g7QUFDQTtBQUNJO0FBQ047QUFDQTtBQUMvQjs7QUFFM0I7QUFDZSxvQkFBb0IsbUVBQWE7QUFDaEQ7QUFDQTtBQUNBO0FBQ0EsOEJBQThCO0FBQzlCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQkFBbUIsb0VBQVk7QUFDL0I7QUFDQSx5QkFBeUIsb0VBQVksbUNBQW1DO0FBQ3hFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxjQUFjO0FBQ2Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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QTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx3QkFBd0Isa0JBQWtCO0FBQzFDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx1Q0FBdUMsTUFBTTtBQUM3QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYztBQUNkO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDs7QUFFQTtBQUNBO0FBQ0EsOEJBQThCLCtCQUErQixLQUFLLGtDQUFrQztBQUNwRztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBLFVBQVU7QUFDVjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esc0JBQXNCO0FBQ3RCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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O0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYztBQUNkO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGtDQUFrQztBQUNsQztBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Ysb0NBQW9DO0FBQ3BDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYztBQUNkO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGNBQWM7QUFDZCx3Q0FBd0M7QUFDeEM7QUFDQSwyREFBMkQsV0FBVyxJQUFJLFlBQVk7QUFDdEY7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvRUFBb0UsSUFBSTtBQUN4RTtBQUNBO0FBQ0E7QUFDQSxnQ0FBZ0MsV0FBVyxFQUFFLHVCQUF1QjtBQUNwRSw4QkFBOEIsZUFBZSxFQUFFLHlCQUF5QjtBQUN4RSxnQ0FBZ0MsYUFBYSxFQUFFLHVCQUF1QjtBQUN0RSxvQ0FBb0MsMEJBQTBCO0FBQzlEO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL3RpbWVkL2Nzcy90aW1lZC5sZXNzPzkyYWYiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9tYXRjaGluZy9qcy90aW1lZF9tYXRjaGluZy5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL3RpbWVkL2pzL3RpbWVkLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsImltcG9ydCB7IE1hdGNoaW5nUHJvYmxlbSB9IGZyb20gXCIuL21hdGNoaW5nLmpzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpbWVkTWF0Y2hpbmcgZXh0ZW5kcyBNYXRjaGluZ1Byb2JsZW0ge1xuICAgIGNvbnN0cnVjdG9yKG9wdHMpIHtcbiAgICAgICAgc3VwZXIob3B0cyk7XG4gICAgICAgIHRoaXMucmVuZGVyVGltZWRJY29uKHRoaXMuY29udGFpbmVyRGl2KTtcbiAgICAgICAgdGhpcy5oaWRlQnV0dG9ucygpO1xuICAgICAgICB0aGlzLm5lZWRzUmVpbml0aWFsaXphdGlvbiA9IHRydWU7XG4gICAgfVxuXG4gICAgaGlkZUJ1dHRvbnMoKSB7XG4gICAgICAgIHRoaXMuZ3JhZGVCdG4uc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgICAgICB0aGlzLmhlbHBCdG4uc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgIH1cblxuICAgIHJlbmRlclRpbWVkSWNvbihjb21wb25lbnQpIHtcbiAgICAgICAgLy8gcmVuZGVycyB0aGUgY2xvY2sgaWNvbiBvbiB0aW1lZCBjb21wb25lbnRzLiBUaGUgY29tcG9uZW50IHBhcmFtZXRlclxuICAgICAgICAvLyBpcyB0aGUgZWxlbWVudCB0aGF0IHRoZSBpY29uIHNob3VsZCBiZSBhcHBlbmRlZCB0by5cbiAgICAgICAgdmFyIHRpbWVJY29uRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdmFyIHRpbWVJY29uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgICAgICAgdGltZUljb24uc3JjID0gXCIuLi9fc3RhdGljL2Nsb2NrLnBuZ1wiO1xuICAgICAgICB0aW1lSWNvbi5zdHlsZS53aWR0aCA9IFwiMTVweFwiO1xuICAgICAgICB0aW1lSWNvbi5zdHlsZS5oZWlnaHQgPSBcIjE1cHhcIjtcblxuICAgICAgICB0aW1lSWNvbkRpdi5jbGFzc05hbWUgPSBcInRpbWVUaXBcIjtcbiAgICAgICAgdGltZUljb25EaXYudGl0bGUgPSBcIlwiO1xuICAgICAgICB0aW1lSWNvbkRpdi5hcHBlbmRDaGlsZCh0aW1lSWNvbik7XG4gICAgICAgIGNvbXBvbmVudC5wcmVwZW5kKHRpbWVJY29uRGl2KTtcbiAgICB9XG5cbiAgICBjaGVja0NvcnJlY3RUaW1lZCgpIHtcbiAgICAgICAgLy8gUmV0dXJucyBpZiB0aGUgcXVlc3Rpb24gd2FzIGNvcnJlY3QsIGluY29ycmVjdCwgb3Igc2tpcHBlZCAocmV0dXJuIG51bGwgaW4gdGhlIGxhc3QgY2FzZSlcbiAgICAgICAgc3dpdGNoICh0aGlzLmNvcnJlY3QpIHtcbiAgICAgICAgICAgIGNhc2UgdHJ1ZTpcbiAgICAgICAgICAgICAgICByZXR1cm4gXCJUXCI7XG4gICAgICAgICAgICBjYXNlIGZhbHNlOlxuICAgICAgICAgICAgICAgIHJldHVybiBcIkZcIjtcbiAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBoaWRlRmVlZGJhY2soKSB7XG4gICAgICAgIHRoaXMuY29ubkxpc3Quc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgIH1cblxuICAgIHJlaW5pdGlhbGl6ZUxpc3RlbmVycygpIHtcbiAgICAgICAgLy8gbWF5YmUgbmVlZCB0byByZWluaXRpYWxpemUgdGhlIGxpc3RlbmVyc1xuICAgIH1cbn1cblxuaWYgKHR5cGVvZiB3aW5kb3cuY29tcG9uZW50X2ZhY3RvcnkgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICB3aW5kb3cuY29tcG9uZW50X2ZhY3RvcnkgPSB7fTtcbn1cbndpbmRvdy5jb21wb25lbnRfZmFjdG9yeS5tYXRjaGluZyA9IGZ1bmN0aW9uIChvcHRzKSB7XG4gICAgaWYgKG9wdHMudGltZWQpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBUaW1lZE1hdGNoaW5nKG9wdHMpO1xuICAgIH1cbiAgICByZXR1cm4gbmV3IE1hdGNoaW5nUHJvYmxlbShvcHRzKTtcbn07XG4iLCIvKj09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuPT09PT09PT0gICAgICBNYXN0ZXIgdGltZWQuanMgICAgID09PT09PT09PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbj09PSAgICAgVGhpcyBmaWxlIGNvbnRhaW5zIHRoZSBKUyBmb3IgICAgPT09XG49PT0gICAgIHRoZSBSdW5lc3RvbmUgdGltZWQgY29tcG9uZW50LiAgID09PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbj09PSAgICAgICAgICAgICAgQ3JlYXRlZCBCeSAgICAgICAgICAgICAgPT09XG49PT0gICAgICAgICAgICAgS2lyYnkgT2xzb24gICAgICAgICAgICAgID09PVxuPT09ICAgICAgICAgICAgICAgNi8xMS8xNSAgICAgICAgICAgICAgICA9PT1cbj09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSovXG5cInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9ydW5lc3RvbmViYXNlLmpzXCI7XG5pbXBvcnQgVGltZWRGSVRCIGZyb20gXCIuLi8uLi9maXRiL2pzL3RpbWVkZml0Yi5qc1wiO1xuaW1wb3J0IFRpbWVkTUMgZnJvbSBcIi4uLy4uL21jaG9pY2UvanMvdGltZWRtYy5qc1wiO1xuaW1wb3J0IFRpbWVkU2hvcnRBbnN3ZXIgZnJvbSBcIi4uLy4uL3Nob3J0YW5zd2VyL2pzL3RpbWVkX3Nob3J0YW5zd2VyLmpzXCI7XG5pbXBvcnQgQUNGYWN0b3J5IGZyb20gXCIuLi8uLi9hY3RpdmVjb2RlL2pzL2FjZmFjdG9yeS5qc1wiO1xuaW1wb3J0IFRpbWVkQ2xpY2thYmxlQXJlYSBmcm9tIFwiLi4vLi4vY2xpY2thYmxlQXJlYS9qcy90aW1lZGNsaWNrYWJsZVwiO1xuaW1wb3J0IFRpbWVkRHJhZ05Ecm9wIGZyb20gXCIuLi8uLi9kcmFnbmRyb3AvanMvdGltZWRkbmQuanNcIjtcbmltcG9ydCBUaW1lZFBhcnNvbnMgZnJvbSBcIi4uLy4uL3BhcnNvbnMvanMvdGltZWRwYXJzb25zLmpzXCI7XG5pbXBvcnQgVGltZWRNYXRjaGluZyBmcm9tIFwiLi4vLi4vbWF0Y2hpbmcvanMvdGltZWRfbWF0Y2hpbmcuanNcIjtcbmltcG9ydCBTZWxlY3RPbmUgZnJvbSBcIi4uLy4uL3NlbGVjdHF1ZXN0aW9uL2pzL3NlbGVjdG9uZVwiO1xuaW1wb3J0IHsgZ2V0RGF0YVZhbHVlIH0gZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9kb211dGlsLmpzXCI7XG5pbXBvcnQgXCIuLi9jc3MvdGltZWQubGVzc1wiO1xuXG4vLyBUaW1lZCBjb25zdHJ1Y3RvclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGltZWQgZXh0ZW5kcyBSdW5lc3RvbmVCYXNlIHtcbiAgICBjb25zdHJ1Y3RvcihvcHRzKSB7XG4gICAgICAgIHN1cGVyKG9wdHMpO1xuICAgICAgICB2YXIgb3JpZyA9IG9wdHMub3JpZztcbiAgICAgICAgdGhpcy5vcmlnRWxlbSA9IG9yaWc7IC8vIHRoZSBlbnRpcmUgZWxlbWVudCBvZiB0aGlzIHRpbWVkIGFzc2Vzc21lbnQgYW5kIGFsbCBvZiBpdHMgY2hpbGRyZW5cbiAgICAgICAgdGhpcy5kaXZpZCA9IG9yaWcuaWQ7XG4gICAgICAgIHRoaXMuY2hpbGRyZW4gPSB0aGlzLm9yaWdFbGVtLmNoaWxkTm9kZXM7XG4gICAgICAgIHRoaXMudmlzaXRlZCA9IFtdO1xuICAgICAgICB0aGlzLnRpbWVMaW1pdCA9IDA7XG4gICAgICAgIHRoaXMubGltaXRlZFRpbWUgPSBmYWxzZTtcbiAgICAgICAgaWYgKCFpc05hTihnZXREYXRhVmFsdWUodGhpcy5vcmlnRWxlbSwgXCJ0aW1lXCIpKSkge1xuICAgICAgICAgICAgdGhpcy50aW1lTGltaXQgPVxuICAgICAgICAgICAgICAgIHBhcnNlSW50KGdldERhdGFWYWx1ZSh0aGlzLm9yaWdFbGVtLCBcInRpbWVcIiksIDEwKSAqIDYwOyAvLyB0aW1lIGluIHNlY29uZHMgdG8gY29tcGxldGUgdGhlIGV4YW1cbiAgICAgICAgICAgIHRoaXMuc3RhcnRpbmdUaW1lID0gdGhpcy50aW1lTGltaXQ7XG4gICAgICAgICAgICB0aGlzLmxpbWl0ZWRUaW1lID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNob3dGZWVkYmFjayA9IHRydWU7XG4gICAgICAgIGlmICh0aGlzLm9yaWdFbGVtLmhhc0F0dHJpYnV0ZShcImRhdGEtbm8tZmVlZGJhY2tcIikpIHtcbiAgICAgICAgICAgIHRoaXMuc2hvd0ZlZWRiYWNrID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgLy8gY2hlY2sgZm9yIGF0dHJpYnV0ZSBkYXRhLXNob3ctZmVlZGJhY2sgPSB5ZXNcbiAgICAgICAgaWYgKHRoaXMub3JpZ0VsZW0uaGFzQXR0cmlidXRlKFwiZGF0YS1zaG93LWZlZWRiYWNrXCIpKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5vcmlnRWxlbS5nZXRBdHRyaWJ1dGUoXCJkYXRhLXNob3ctZmVlZGJhY2tcIikgPT09IFwieWVzXCIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNob3dGZWVkYmFjayA9IHRydWU7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd0ZlZWRiYWNrID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLy8gUmVzdWx0cyAodGhlIHNjb3JlIHN1bW1hcnkpIGFyZSBzaG93biBieSBkZWZhdWx0LiBQcmVUZVh0XG4gICAgICAgIC8vIHJlc3VsdHM9XCJub1wiIGFuZCBSU1QgOm5vcmVzdWx0OiBib3RoIGVtaXQgZGF0YS1uby1yZXN1bHQuXG4gICAgICAgIHRoaXMuc2hvd1Jlc3VsdHMgPSB0cnVlO1xuICAgICAgICBpZiAodGhpcy5vcmlnRWxlbS5oYXNBdHRyaWJ1dGUoXCJkYXRhLW5vLXJlc3VsdFwiKSkge1xuICAgICAgICAgICAgdGhpcy5zaG93UmVzdWx0cyA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLm9yaWdFbGVtLmhhc0F0dHJpYnV0ZShcImRhdGEtcmVzdWx0XCIpKSB7XG4gICAgICAgICAgICB0aGlzLnNob3dSZXN1bHRzID1cbiAgICAgICAgICAgICAgICB0aGlzLm9yaWdFbGVtLmdldEF0dHJpYnV0ZShcImRhdGEtcmVzdWx0XCIpID09PSBcInllc1wiO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmFuZG9tID0gZmFsc2U7XG4gICAgICAgIGlmICh0aGlzLm9yaWdFbGVtLmhhc0F0dHJpYnV0ZShcImRhdGEtcmFuZG9tXCIpKSB7XG4gICAgICAgICAgICB0aGlzLnJhbmRvbSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zaG93VGltZXIgPSB0cnVlO1xuICAgICAgICBpZiAodGhpcy5vcmlnRWxlbS5oYXNBdHRyaWJ1dGUoXCJkYXRhLW5vLXRpbWVyXCIpKSB7XG4gICAgICAgICAgICB0aGlzLnNob3dUaW1lciA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLm9yaWdFbGVtLmhhc0F0dHJpYnV0ZShcImRhdGEtdGltZXJcIikpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLm9yaWdFbGVtLmdldEF0dHJpYnV0ZShcImRhdGEtdGltZXJcIikgPT09IFwieWVzXCIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNob3dUaW1lciA9IHRydWU7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1RpbWVyID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5mdWxsd2lkdGggPSBmYWxzZTtcbiAgICAgICAgaWYgKHRoaXMub3JpZ0VsZW0uaGFzQXR0cmlidXRlKFwiZGF0YS1mdWxsd2lkdGhcIikpIHtcbiAgICAgICAgICAgIHRoaXMuZnVsbHdpZHRoID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm5vcGF1c2UgPSBmYWxzZTtcbiAgICAgICAgaWYgKHRoaXMub3JpZ0VsZW0uaGFzQXR0cmlidXRlKFwiZGF0YS1uby1wYXVzZVwiKSkge1xuICAgICAgICAgICAgdGhpcy5ub3BhdXNlID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5vcmlnRWxlbS5oYXNBdHRyaWJ1dGUoXCJkYXRhLXBhdXNlXCIpKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5vcmlnRWxlbS5nZXRBdHRyaWJ1dGUoXCJkYXRhLXBhdXNlXCIpID09PSBcInllc1wiKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5ub3BhdXNlID0gZmFsc2U7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMubm9wYXVzZSA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgZUJvb2tDb25maWcuZW5hYmxlU2NyYXRjaEFDID0gZmFsc2U7XG4gICAgICAgIHRoaXMucnVubmluZyA9IDA7XG4gICAgICAgIHRoaXMucGF1c2VkID0gMDtcbiAgICAgICAgdGhpcy5kb25lID0gMDtcbiAgICAgICAgdGhpcy50YWtlbiA9IDA7XG4gICAgICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgICAgICB0aGlzLmluY29ycmVjdCA9IDA7XG4gICAgICAgIHRoaXMuY29ycmVjdFN0ciA9IFwiXCI7XG4gICAgICAgIHRoaXMuaW5jb3JyZWN0U3RyID0gXCJcIjtcbiAgICAgICAgdGhpcy5za2lwcGVkU3RyID0gXCJcIjtcbiAgICAgICAgdGhpcy5za2lwcGVkID0gMDtcbiAgICAgICAgdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCA9IDA7IC8vIFdoaWNoIHF1ZXN0aW9uIGlzIGN1cnJlbnRseSBkaXNwbGF5aW5nIG9uIHRoZSBwYWdlXG4gICAgICAgIHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5ID0gW107IC8vIGxpc3Qgb2YgYWxsIHByb2JsZW1zXG4gICAgICAgIHRoaXMuZ2V0TmV3Q2hpbGRyZW4oKTtcbiAgICAgICAgLy8gT25lIHNtYWxsIHN0ZXAgdG8gZWxpbWluYXRlIHN0dWRlbnRzIGZyb20gZG9pbmcgdmlldyBzb3VyY2VcbiAgICAgICAgLy8gdGhpcyB3b24ndCBzdG9wIGFueW9uZSB3aXRoIGRldGVybWluYXRpb24gYnV0IG1heSBwcmV2ZW50IGNhc3VhbCBwZWVraW5nXG4gICAgICAgIGlmICghZUJvb2tDb25maWcuZW5hYmxlRGVidWcpIHtcbiAgICAgICAgICAgIGRvY3VtZW50LmJvZHkub25jb250ZXh0bWVudSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2hlY2tBc3Nlc3NtZW50U3RhdHVzKCkudGhlbihcbiAgICAgICAgICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclRpbWVkQXNzZXNzKCk7XG4gICAgICAgICAgICB9LmJpbmQodGhpcyksXG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgZ2V0TmV3Q2hpbGRyZW4oKSB7XG4gICAgICAgIHRoaXMubmV3Q2hpbGRyZW4gPSBbXTtcbiAgICAgICAgbGV0IHJ1bmVzdG9uZUNoaWxkcmVuID0gdGhpcy5vcmlnRWxlbS5xdWVyeVNlbGVjdG9yQWxsKFwiLnJ1bmVzdG9uZVwiKTtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBydW5lc3RvbmVDaGlsZHJlbi5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5uZXdDaGlsZHJlbi5wdXNoKHJ1bmVzdG9uZUNoaWxkcmVuW2ldKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGFzeW5jIGNoZWNrQXNzZXNzbWVudFN0YXR1cygpIHtcbiAgICAgICAgLy8gSGFzIHRoZSB1c2VyIHRha2VuIHRoaXMgZXhhbT8gIElucXVpcmluZyBtaW5kcyB3YW50IHRvIGtub3dcbiAgICAgICAgLy8gSWYgYSB1c2VyIGhhcyBub3QgdGFrZW4gdGhpcyBleGFtIHRoZW4gd2Ugd2FudCB0byBtYWtlIHN1cmVcbiAgICAgICAgLy8gdGhhdCBpZiBhIHF1ZXN0aW9uIGhhcyBiZWVuIHNlZW4gYnkgdGhlIHN0dWRlbnQgYmVmb3JlIHdlIGRvXG4gICAgICAgIC8vIG5vdCBwb3B1bGF0ZSBwcmV2aW91cyBhbnN3ZXJzLlxuICAgICAgICBsZXQgc2VuZEluZm8gPSB7XG4gICAgICAgICAgICBkaXZfaWQ6IHRoaXMuZGl2aWQsXG4gICAgICAgICAgICBjb3Vyc2VfbmFtZTogZUJvb2tDb25maWcuY291cnNlLFxuICAgICAgICB9O1xuICAgICAgICBjb25zb2xlLmxvZyhzZW5kSW5mbyk7XG4gICAgICAgIGlmIChlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcykge1xuICAgICAgICAgICAgbGV0IHJlcXVlc3QgPSBuZXcgUmVxdWVzdChcbiAgICAgICAgICAgICAgICBgJHtlQm9va0NvbmZpZy5uZXdfc2VydmVyX3ByZWZpeH0vYXNzZXNzbWVudC90b29rVGltZWRBc3Nlc3NtZW50YCxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgICAgICAgICAgIGhlYWRlcnM6IHRoaXMuanNvbkhlYWRlcnMsXG4gICAgICAgICAgICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHNlbmRJbmZvKSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGxldCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHJlcXVlc3QpO1xuICAgICAgICAgICAgbGV0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgICAgICBkYXRhID0gZGF0YS5kZXRhaWw7XG4gICAgICAgICAgICB0aGlzLnRha2VuID0gZGF0YS50b29rQXNzZXNzbWVudDtcbiAgICAgICAgICAgIHRoaXMuYXNzZXNzbWVudFRha2VuID0gdGhpcy50YWtlbjtcbiAgICAgICAgICAgIGlmICghdGhpcy50YWtlbikge1xuICAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5jbGVhcigpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc29sZS5sb2coXCJkb25lIHdpdGggY2hlY2sgc3RhdHVzXCIpO1xuICAgICAgICAgICAgcmV0dXJuIHJlc3BvbnNlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy50YWtlbiA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5hc3Nlc3NtZW50VGFrZW4gPSBmYWxzZTtcbiAgICAgICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgID09PSBHZW5lcmF0aW5nIG5ldyBUaW1lZCBIVE1MID09PVxuICAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0qL1xuICAgIGFzeW5jIHJlbmRlclRpbWVkQXNzZXNzKCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcInJlbmRlcmluZyB0aW1lZCBcIik7XG4gICAgICAgIC8vIGNyZWF0ZSByZW5kZXJlZFF1ZXN0aW9uQXJyYXkgcmV0dXJucyBhIHByb21pc2VcbiAgICAgICAgLy9cbiAgICAgICAgdGhpcy5jcmVhdGVSZW5kZXJlZFF1ZXN0aW9uQXJyYXkoKTtcbiAgICAgICAgaWYgKHRoaXMucmFuZG9tKSB7XG4gICAgICAgICAgICB0aGlzLnJhbmRvbWl6ZVJRQSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVuZGVyQ29udGFpbmVyKCk7XG4gICAgICAgIHRoaXMucmVuZGVyVGltZXIoKTtcbiAgICAgICAgYXdhaXQgdGhpcy5yZW5kZXJDb250cm9sQnV0dG9ucygpO1xuICAgICAgICAvLyBJZiB3ZSBkZWNpZGUgdG8gZGlzYWJsZSBjdXQvY29weS9wYXN0ZSwgdW5jb21tZW50IHRoZSBsaW5lIGJlbG93XG4gICAgICAgIC8vIHRoaXMuZGlzYWJsZUN1dENvcHlQYXN0ZSgpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLnRpbWVkRGl2KTsgLy8gVGhpcyBjYW4ndCBiZSBhcHBlbmRlZCBpbiByZW5kZXJDb250YWluZXIgYmVjYXVzZSB0aGVuIGl0IHJlbmRlcnMgYWJvdmUgdGhlIHRpbWVyIGFuZCBjb250cm9sIGJ1dHRvbnMuXG4gICAgICAgIGlmICh0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5sZW5ndGggPiAxKSB0aGlzLnJlbmRlck5hdkNvbnRyb2xzKCk7XG4gICAgICAgIHRoaXMucmVuZGVyU3VibWl0QnV0dG9uKCk7XG4gICAgICAgIHRoaXMucmVuZGVyRmVlZGJhY2tDb250YWluZXIoKTtcbiAgICAgICAgdGhpcy51c2VSdW5lc3RvbmVTZXJ2aWNlcyA9IGVCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzO1xuICAgICAgICAvLyBSZXBsYWNlIGludGVybWVkaWF0ZSBIVE1MIHdpdGggcmVuZGVyZWQgSFRNTFxuICAgICAgICB0aGlzLm9yaWdFbGVtLnJlcGxhY2VXaXRoKHRoaXMuY29udGFpbmVyRGl2KTtcbiAgICAgICAgLy8gY2hlY2sgaWYgYWxyZWFkeSB0YWtlbiBhbmQgaWYgc28gc2hvdyByZXN1bHRzXG4gICAgICAgIHRoaXMuc3R5bGVFeGFtRWxlbWVudHMoKTsgLy8gcmVuYW1lIHRvIHJlbmRlclBvc3NpYmxlUmVzdWx0c1xuICAgICAgICB0aGlzLmNoZWNrU2VydmVyKFwidGltZWRFeGFtXCIsIHRydWUpO1xuICAgIH1cblxuICAgIGRpc2FibGVDdXRDb3B5UGFzdGUoKSB7XG4gICAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJjdXRcIiwgZnVuY3Rpb24gKGUpIHtcbiAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG4gICAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJjb3B5XCIsIGZ1bmN0aW9uIChlKSB7XG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH0pO1xuICAgICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwicGFzdGVcIiwgZnVuY3Rpb24gKGUpIHtcbiAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcmVuZGVyQ29udGFpbmVyKCkge1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7IC8vIGNvbnRhaW5lciBmb3IgdGhlIGVudGlyZSBUaW1lZCBDb21wb25lbnRcbiAgICAgICAgaWYgKHRoaXMuZnVsbHdpZHRoKSB7XG4gICAgICAgICAgICAvLyBhbGxvdyB0aGUgY29udGFpbmVyIHRvIGZpbGwgdGhlIHdpZHRoIC0gYmFyYlxuICAgICAgICAgICAgdGhpcy5jb250YWluZXJEaXYuY2xhc3NMaXN0LmFkZChcInRpbWVkLWNvbnRhaW5lci1mdWxsd2lkdGhcIik7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYuY2xhc3NMaXN0LmFkZChcInJ1bmVzdG9uZS1zcGhpbnhcIik7XG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2LmlkID0gdGhpcy5kaXZpZDtcbiAgICAgICAgLy8gUG9saXRlIGxpdmUgcmVnaW9uIGZvciBzY3JlZW4gcmVhZGVyIGFubm91bmNlbWVudHMgKG5hdmlnYXRpb24sXG4gICAgICAgIC8vIGZsYWdnaW5nLCBwYXVzZS9yZXN1bWUpLiBJdCBsaXZlcyBvdXRzaWRlIHRpbWVkRGl2IHNvIGl0IGlzIG5vdFxuICAgICAgICAvLyBoaWRkZW4gYWxvbmcgd2l0aCB0aGUgcXVlc3Rpb25zIHdoaWxlIHRoZSBleGFtIGlzIHBhdXNlZC5cbiAgICAgICAgdGhpcy5zclN0YXR1cyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHRoaXMuc3JTdGF0dXMuc2V0QXR0cmlidXRlKFwicm9sZVwiLCBcInN0YXR1c1wiKTtcbiAgICAgICAgdGhpcy5zclN0YXR1cy5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxpdmVcIiwgXCJwb2xpdGVcIik7XG4gICAgICAgIHRoaXMuc3JTdGF0dXMuc2V0QXR0cmlidXRlKFwiYXJpYS1hdG9taWNcIiwgXCJ0cnVlXCIpO1xuICAgICAgICB0aGlzLnNyU3RhdHVzLmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1zci1vbmx5XCIpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLnNyU3RhdHVzKTtcbiAgICAgICAgdGhpcy50aW1lZERpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7IC8vIGRpdiB0aGF0IHdpbGwgaG9sZCB0aGUgcXVlc3Rpb25zIGZvciB0aGUgdGltZWQgYXNzZXNzbWVudFxuICAgICAgICB0aGlzLm5hdkRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJuYXZcIik7IC8vIEZvciBuYXZpZ2F0aW9uIGNvbnRyb2xcbiAgICAgICAgdGhpcy5uYXZEaXYuc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBcIkV4YW0gcXVlc3Rpb24gbmF2aWdhdGlvblwiKTtcbiAgICAgICAgdGhpcy5uYXZEaXYuY2xhc3NMaXN0LmFkZChcInRpbWVkLWNlbnRlclwiKTtcbiAgICAgICAgdGhpcy5mbGFnRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTsgLy8gZGl2IHRoYXQgd2lsbCBob2xkIHRoZSBcIkZsYWcgUXVlc3Rpb25cIiBidXR0b25cbiAgICAgICAgdGhpcy5mbGFnRGl2LmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1jZW50ZXJcIik7XG4gICAgICAgIHRoaXMuc3dpdGNoQ29udGFpbmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5zd2l0Y2hDb250YWluZXIuY2xhc3NMaXN0LmFkZChcInN3aXRjaGNvbnRhaW5lclwiKTtcbiAgICAgICAgdGhpcy5zd2l0Y2hDb250YWluZXIuY2xhc3NMaXN0LmFkZChcInB0eC1ydW5lc3RvbmUtY29udGFpbmVyXCIpO1xuICAgICAgICB0aGlzLnN3aXRjaERpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7IC8vIGlzIHJlcGxhY2VkIGJ5IHRoZSBxdWVzdGlvbnNcbiAgICAgICAgdGhpcy50aW1lZERpdi5hcHBlbmRDaGlsZCh0aGlzLm5hdkRpdik7XG4gICAgICAgIHRoaXMudGltZWREaXYuYXBwZW5kQ2hpbGQodGhpcy5mbGFnRGl2KTsgLy8gYWRkIGZsYWdEaXYgdG8gdGltZWREaXYsIHdoaWNoIGhvbGRzIGNvbXBvbmVudHMgZm9yIG5hdmlnYXRpb24gYW5kIHF1ZXN0aW9ucyBmb3IgdGltZWQgYXNzZXNzbWVudFxuICAgICAgICB0aGlzLnRpbWVkRGl2LmFwcGVuZENoaWxkKHRoaXMuc3dpdGNoQ29udGFpbmVyKTtcbiAgICAgICAgdGhpcy5zd2l0Y2hDb250YWluZXIuYXBwZW5kQ2hpbGQodGhpcy5zd2l0Y2hEaXYpO1xuICAgICAgICB0aGlzLnRpbWVkRGl2LmlkID0gXCJ0aW1lZF9UZXN0XCI7XG4gICAgICAgIHRoaXMudGltZWREaXYuY2xhc3NMaXN0LmFkZChcInRpbWVkLWhpZGRlblwiKTtcbiAgICB9XG5cbiAgICByZW5kZXJUaW1lcigpIHtcbiAgICAgICAgdGhpcy53cmFwcGVyRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy50aW1lckNvbnRhaW5lciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJQXCIpO1xuICAgICAgICB0aGlzLndyYXBwZXJEaXYuaWQgPSB0aGlzLmRpdmlkICsgXCItc3RhcnRXcmFwcGVyXCI7XG4gICAgICAgIHRoaXMudGltZXJDb250YWluZXIuaWQgPSB0aGlzLmRpdmlkICsgXCItb3V0cHV0XCI7XG4gICAgICAgIHRoaXMud3JhcHBlckRpdi5hcHBlbmRDaGlsZCh0aGlzLnRpbWVyQ29udGFpbmVyKTtcbiAgICAgICAgdGhpcy5zaG93VGltZSgpO1xuICAgIH1cblxuICAgIHJlbmRlckNvbnRyb2xCdXR0b25zKCkge1xuICAgICAgICB0aGlzLmNvbnRyb2xEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLmNvbnRyb2xEaXYuaWQgPSBcImNvbnRyb2xzXCI7XG4gICAgICAgIHRoaXMuY29udHJvbERpdi5jbGFzc0xpc3QuYWRkKFwidGltZWQtY2VudGVyXCIpO1xuICAgICAgICB0aGlzLnN0YXJ0QnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKTtcbiAgICAgICAgdGhpcy5wYXVzZUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gICAgICAgIHRoaXMuc3RhcnRCdG4uc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJidG4gYnRuLXN1Y2Nlc3NcIik7XG4gICAgICAgIHRoaXMuc3RhcnRCdG4uaWQgPSBcInN0YXJ0XCI7XG4gICAgICAgIHRoaXMuc3RhcnRCdG4udGFiSW5kZXggPSAwO1xuICAgICAgICB0aGlzLnN0YXJ0QnRuLnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJidXR0b25cIik7XG4gICAgICAgIHRoaXMuc3RhcnRCdG4udGV4dENvbnRlbnQgPSBcIlN0YXJ0XCI7XG4gICAgICAgIHRoaXMuc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICAgICAgIFwiY2xpY2tcIixcbiAgICAgICAgICAgIGFzeW5jIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAvLyBjaGVjayBmb3IgYSBzdHVkeUNsdWVzIGJ1dHRvbiBhbmQgaGlkZSBpdCBpZiBpdCBleGlzdHNcbiAgICAgICAgICAgICAgICBsZXQgc2NiID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzdHVkeWNsdWVzLWZhYlwiKTtcbiAgICAgICAgICAgICAgICBpZiAoc2NiKSB7XG4gICAgICAgICAgICAgICAgICAgIHNjYi5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMuZmluaXNoQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1oaWRkZW5cIik7IC8vIGhpZGUgdGhlIGZpbmlzaCBidXR0b24gZm9yIG5vd1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLmZsYWdCdXR0b24pIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5mbGFnQnV0dG9uLmNsYXNzTGlzdC5yZW1vdmUoXCJ0aW1lZC1oaWRkZW5cIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8vIEZpbGxpbmcgdGhlIHByZS1leGlzdGluZyAoZW1wdHkpIGFsZXJ0IHJlZ2lvbiBtYWtlcyBzY3JlZW5cbiAgICAgICAgICAgICAgICAvLyByZWFkZXJzIGFubm91bmNlIHRoZSB3YXJuaW5nIGFzIHRoZSBleGFtIHN0YXJ0cy5cbiAgICAgICAgICAgICAgICB0aGlzLndhcm5pbmdEaXYuaW5uZXJIVE1MID1cbiAgICAgICAgICAgICAgICAgICAgXCI8c3Ryb25nPldhcm5pbmc6IFlvdSB3aWxsIG5vdCBiZSBhYmxlIHRvIGNvbnRpbnVlIHRoZSBleGFtIGlmIHlvdSBjbG9zZSB0aGlzIHRhYiwgY2xvc2UgdGhlIHdpbmRvdywgb3IgbmF2aWdhdGUgYXdheSBmcm9tIHRoaXMgcGFnZSE8L3N0cm9uZz4gIE1ha2Ugc3VyZSB5b3UgY2xpY2sgdGhlIEZpbmlzaCBFeGFtIGJ1dHRvbiB3aGVuIHlvdSBhcmUgZG9uZSB0byBzdWJtaXQgeW91ciB3b3JrIVwiO1xuICAgICAgICAgICAgICAgIHRoaXMud2FybmluZ0Rpdi5jbGFzc0xpc3QuYWRkKFwiZXhhbXdhcm5pbmdcIik7XG4gICAgICAgICAgICAgICAgYXdhaXQgdGhpcy5yZW5kZXJUaW1lZFF1ZXN0aW9uKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5zdGFydEFzc2Vzc21lbnQoKTtcbiAgICAgICAgICAgIH0uYmluZCh0aGlzKSxcbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICApO1xuICAgICAgICB0aGlzLnBhdXNlQnRuLnNldEF0dHJpYnV0ZShcImNsYXNzXCIsIFwiYnRuIGJ0bi1kZWZhdWx0XCIpO1xuICAgICAgICB0aGlzLnBhdXNlQnRuLmlkID0gXCJwYXVzZVwiO1xuICAgICAgICB0aGlzLnBhdXNlQnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5wYXVzZUJ0bi50YWJJbmRleCA9IDA7XG4gICAgICAgIHRoaXMucGF1c2VCdG4uc2V0QXR0cmlidXRlKFwicm9sZVwiLCBcImJ1dHRvblwiKTtcbiAgICAgICAgdGhpcy5wYXVzZUJ0bi50ZXh0Q29udGVudCA9IFwiUGF1c2VcIjtcbiAgICAgICAgdGhpcy5wYXVzZUJ0bi5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgICAgICAgXCJjbGlja1wiLFxuICAgICAgICAgICAgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgIHRoaXMucGF1c2VBc3Nlc3NtZW50KCk7XG4gICAgICAgICAgICB9LmJpbmQodGhpcyksXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKCF0aGlzLnRha2VuKSB7XG4gICAgICAgICAgICB0aGlzLmNvbnRyb2xEaXYuYXBwZW5kQ2hpbGQodGhpcy5zdGFydEJ0bik7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0aGlzLm5vcGF1c2UpIHtcbiAgICAgICAgICAgIHRoaXMuY29udHJvbERpdi5hcHBlbmRDaGlsZCh0aGlzLnBhdXNlQnRuKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBTdGFydC1vZi1leGFtIHdhcm5pbmcgc2l0cyBhYm92ZSB0aGUgdGltZXIuIEl0IGlzIGNyZWF0ZWQgZW1wdHkgc29cbiAgICAgICAgLy8gdGhhdCBpdCBpcyBhbHJlYWR5IGluIHRoZSBhY2Nlc3NpYmlsaXR5IHRyZWUgd2hlbiBpdHMgdGV4dCBpcyBzZXQ7XG4gICAgICAgIC8vIGxpdmUgcmVnaW9ucyBpbnNlcnRlZCB3aXRoIGNvbnRlbnQgYXJlIG5vdCByZWxpYWJseSBhbm5vdW5jZWQuXG4gICAgICAgIHRoaXMud2FybmluZ0RpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgICAgICB0aGlzLndhcm5pbmdEaXYuc2V0QXR0cmlidXRlKFwicm9sZVwiLCBcImFsZXJ0XCIpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLndhcm5pbmdEaXYpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLndyYXBwZXJEaXYpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLmNvbnRyb2xEaXYpO1xuICAgIH1cblxuICAgIHJlbmRlck5hdkNvbnRyb2xzKCkge1xuICAgICAgICAvLyBtYWtpbmcgXCJQcmV2XCIgYnV0dG9uXG4gICAgICAgIHRoaXMucGFnTmF2TGlzdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ1bFwiKTtcbiAgICAgICAgdGhpcy5wYWdOYXZMaXN0LmNsYXNzTGlzdC5hZGQoXCJwYWdpbmF0aW9uXCIpO1xuICAgICAgICB0aGlzLmxlZnRDb250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgICAgIHRoaXMubGVmdE5hdkJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gICAgICAgIHRoaXMubGVmdE5hdkJ1dHRvbi50eXBlID0gXCJidXR0b25cIjtcbiAgICAgICAgdGhpcy5sZWZ0TmF2QnV0dG9uLmlubmVySFRNTCA9IFwiJiM4MjQ5OyBQcmV2XCI7XG4gICAgICAgIHRoaXMubGVmdE5hdkJ1dHRvbi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwiUHJldmlvdXMgcXVlc3Rpb25cIik7XG4gICAgICAgIHRoaXMubGVmdE5hdkJ1dHRvbi5jbGFzc0xpc3QuYWRkKFwidGltZWQtY3Vyc29yLXBvaW50ZXJcIik7XG4gICAgICAgIHRoaXMubGVmdENvbnRhaW5lci5hcHBlbmRDaGlsZCh0aGlzLmxlZnROYXZCdXR0b24pO1xuICAgICAgICB0aGlzLnBhZ05hdkxpc3QuYXBwZW5kQ2hpbGQodGhpcy5sZWZ0Q29udGFpbmVyKTtcbiAgICAgICAgLy8gbWFraW5nIFwiRmxhZyBRdWVzdGlvblwiIGJ1dHRvblxuICAgICAgICB0aGlzLmZsYWdnaW5nUGxhY2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwidWxcIik7XG4gICAgICAgIHRoaXMuZmxhZ2dpbmdQbGFjZS5jbGFzc0xpc3QuYWRkKFwicGFnaW5hdGlvblwiKTtcbiAgICAgICAgdGhpcy5mbGFnQ29udGFpbmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgICAgICB0aGlzLmZsYWdCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpO1xuICAgICAgICB0aGlzLmZsYWdCdXR0b24udHlwZSA9IFwiYnV0dG9uXCI7XG4gICAgICAgIHRoaXMuZmxhZ0J1dHRvbi5jbGFzc0xpc3QuYWRkKFwiZmxhZ0J0blwiKTtcbiAgICAgICAgdGhpcy5mbGFnQnV0dG9uLmlubmVySFRNTCA9IFwiRmxhZyBRdWVzdGlvblwiOyAvLyBuYW1lIG9uIGJ1dHRvblxuICAgICAgICB0aGlzLmZsYWdCdXR0b24uaWQgPSBcImZsYWdcIjtcbiAgICAgICAgdGhpcy5mbGFnQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1jdXJzb3ItcG9pbnRlclwiKTtcbiAgICAgICAgdGhpcy5mbGFnQ29udGFpbmVyLmFwcGVuZENoaWxkKHRoaXMuZmxhZ0J1dHRvbik7IC8vIGFkZGluZyBidXR0b24gdG8gY29udGFpbmVyXG4gICAgICAgIHRoaXMuZmxhZ2dpbmdQbGFjZS5hcHBlbmRDaGlsZCh0aGlzLmZsYWdDb250YWluZXIpOyAvLyBhZGRpbmcgY29udGFpbmVyIHRvIGZsYWdnaW5nUGxhY2VcbiAgICAgICAgLy8gbWFraW5nIFwiTmV4dFwiIGJ1dHRvblxuICAgICAgICB0aGlzLnJpZ2h0Q29udGFpbmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgICAgICB0aGlzLnJpZ2h0TmF2QnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKTtcbiAgICAgICAgdGhpcy5yaWdodE5hdkJ1dHRvbi50eXBlID0gXCJidXR0b25cIjtcbiAgICAgICAgdGhpcy5yaWdodE5hdkJ1dHRvbi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwiTmV4dCBxdWVzdGlvblwiKTtcbiAgICAgICAgdGhpcy5yaWdodE5hdkJ1dHRvbi5pZCA9IFwibmV4dFwiO1xuICAgICAgICB0aGlzLnJpZ2h0TmF2QnV0dG9uLmlubmVySFRNTCA9IFwiTmV4dCAmIzgyNTA7XCI7XG4gICAgICAgIHRoaXMucmlnaHROYXZCdXR0b24uY2xhc3NMaXN0LmFkZChcInRpbWVkLWN1cnNvci1wb2ludGVyXCIpO1xuICAgICAgICB0aGlzLnJpZ2h0Q29udGFpbmVyLmFwcGVuZENoaWxkKHRoaXMucmlnaHROYXZCdXR0b24pO1xuICAgICAgICB0aGlzLnBhZ05hdkxpc3QuYXBwZW5kQ2hpbGQodGhpcy5yaWdodENvbnRhaW5lcik7XG4gICAgICAgIHRoaXMuZW5zdXJlQnV0dG9uU2FmZXR5KCk7XG4gICAgICAgIHRoaXMubmF2RGl2LmFwcGVuZENoaWxkKHRoaXMucGFnTmF2TGlzdCk7XG4gICAgICAgIHRoaXMuZmxhZ0Rpdi5hcHBlbmRDaGlsZCh0aGlzLmZsYWdnaW5nUGxhY2UpOyAvLyBhZGRzIGZsYWdnaW5nUGxhY2UgdG8gdGhlIGZsYWdEaXZcbiAgICAgICAgdGhpcy5icmVhayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJiclwiKTtcbiAgICAgICAgdGhpcy5uYXZEaXYuYXBwZW5kQ2hpbGQodGhpcy5icmVhayk7XG4gICAgICAgIC8vIHJlbmRlciB0aGUgcXVlc3Rpb24gbnVtYmVyIGp1bXAgYnV0dG9uc1xuICAgICAgICB0aGlzLnFOdW1MaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5xTnVtTGlzdC5pZCA9IFwicGFnZU51bXNcIjtcbiAgICAgICAgdGhpcy5xTnVtV3JhcHBlckxpc3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwidWxcIik7XG4gICAgICAgIHRoaXMucU51bVdyYXBwZXJMaXN0LmNsYXNzTGlzdC5hZGQoXCJwYWdpbmF0aW9uXCIpO1xuICAgICAgICB0aGlzLnFOdW1XcmFwcGVyTGlzdC5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwiUXVlc3Rpb25zXCIpO1xuICAgICAgICB2YXIgdG1wTGksIHRtcEJ0bjtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdG1wTGkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgICAgICAgICB0bXBCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpO1xuICAgICAgICAgICAgdG1wQnRuLnR5cGUgPSBcImJ1dHRvblwiO1xuICAgICAgICAgICAgdG1wQnRuLnRleHRDb250ZW50ID0gaSArIDE7XG4gICAgICAgICAgICB0bXBCdG4uZGF0YXNldC5pbmRleCA9IGk7XG4gICAgICAgICAgICB0bXBCdG4uY2xhc3NMaXN0LmFkZChcInRpbWVkLWN1cnNvci1wb2ludGVyXCIpO1xuICAgICAgICAgICAgaWYgKGkgPT09IDApIHtcbiAgICAgICAgICAgICAgICB0bXBMaS5jbGFzc0xpc3QuYWRkKFwiYWN0aXZlXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdG1wTGkuYXBwZW5kQ2hpbGQodG1wQnRuKTtcbiAgICAgICAgICAgIHRoaXMucU51bVdyYXBwZXJMaXN0LmFwcGVuZENoaWxkKHRtcExpKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnFOdW1MaXN0LmFwcGVuZENoaWxkKHRoaXMucU51bVdyYXBwZXJMaXN0KTtcbiAgICAgICAgdGhpcy5uYXZEaXYuYXBwZW5kQ2hpbGQodGhpcy5xTnVtTGlzdCk7XG4gICAgICAgIHRoaXMudXBkYXRlUU51bUxhYmVscygpO1xuICAgICAgICB0aGlzLm5hdkJ0bkxpc3RlbmVycygpO1xuICAgICAgICB0aGlzLmZsYWdCdG5MaXN0ZW5lcigpOyAvLyBsaXN0ZW5zIGZvciBjbGljayBvbiBmbGFnIGJ1dHRvblxuICAgICAgICB0aGlzLmZsYWdCdXR0b24uY2xhc3NMaXN0LmFkZChcInRpbWVkLWhpZGRlblwiKTtcbiAgICB9XG5cbiAgICAvLyBUaGUgbGkgZm9yIHF1ZXN0aW9uIG51bWJlciBgaW5kZXhgIGluIHRoZSBudW1iZXJlZCBuYXZpZ2F0aW9uIHN0cmlwLlxuICAgIHFOdW1JdGVtKGluZGV4KSB7XG4gICAgICAgIHJldHVybiB0aGlzLnFOdW1XcmFwcGVyTGlzdD8uY2hpbGRyZW5baW5kZXhdO1xuICAgIH1cblxuICAgIC8vIFZpc3VhbCBzdGF0ZSBvZiB0aGUgbnVtYmVyZWQgYnV0dG9ucyBpcyBjYXJyaWVkIGJ5IGNsYXNzZXMgb24gdGhlIGxpXG4gICAgLy8gKGNvbG9ycyBvbmx5KS4gTWlycm9yIHRoYXQgc3RhdGUgaW50byBlYWNoIGJ1dHRvbidzIGFjY2Vzc2libGUgbmFtZSBhbmRcbiAgICAvLyBhcmlhLWN1cnJlbnQgc28gc2NyZWVuIHJlYWRlciB1c2VycyBnZXQgdGhlIHNhbWUgaW5mb3JtYXRpb24uXG4gICAgdXBkYXRlUU51bUxhYmVscygpIHtcbiAgICAgICAgaWYgKCF0aGlzLnFOdW1XcmFwcGVyTGlzdCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHN0YXRlV29yZHMgPSBbXG4gICAgICAgICAgICBbXCJmbGFnY29sb3JcIiwgXCJmbGFnZ2VkXCJdLFxuICAgICAgICAgICAgW1wiYW5zd2VyZWRcIiwgXCJhbnN3ZXJlZFwiXSxcbiAgICAgICAgICAgIFtcImNvcnJlY3RDb3VudFwiLCBcImNvcnJlY3RcIl0sXG4gICAgICAgICAgICBbXCJpbmNvcnJlY3RDb3VudFwiLCBcImluY29ycmVjdFwiXSxcbiAgICAgICAgICAgIFtcInNraXBwZWRDb3VudFwiLCBcInNraXBwZWRcIl0sXG4gICAgICAgICAgICBbXCJicm9rZW5cIiwgXCJmYWlsZWQgdG8gbG9hZFwiXSxcbiAgICAgICAgICAgIFtcInRvb2xhdGVcIiwgXCJub3QgYW5zd2VyZWQgaW4gdGltZVwiXSxcbiAgICAgICAgXTtcbiAgICAgICAgY29uc3QgaXRlbXMgPSB0aGlzLnFOdW1XcmFwcGVyTGlzdC5jaGlsZHJlbjtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBpdGVtcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgbGkgPSBpdGVtc1tpXTtcbiAgICAgICAgICAgIGNvbnN0IGJ0biA9IGxpLnF1ZXJ5U2VsZWN0b3IoXCJidXR0b25cIik7XG4gICAgICAgICAgICBpZiAoIWJ0bikge1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgcGFydHMgPSBbYFF1ZXN0aW9uICR7aSArIDF9YF07XG4gICAgICAgICAgICBmb3IgKGNvbnN0IFtjbHMsIHdvcmRdIG9mIHN0YXRlV29yZHMpIHtcbiAgICAgICAgICAgICAgICBpZiAobGkuY2xhc3NMaXN0LmNvbnRhaW5zKGNscykpIHtcbiAgICAgICAgICAgICAgICAgICAgcGFydHMucHVzaCh3b3JkKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBidG4uc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBwYXJ0cy5qb2luKFwiLCBcIikpO1xuICAgICAgICAgICAgaWYgKGxpLmNsYXNzTGlzdC5jb250YWlucyhcImFjdGl2ZVwiKSkge1xuICAgICAgICAgICAgICAgIGJ0bi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWN1cnJlbnRcIiwgXCJ0cnVlXCIpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBidG4ucmVtb3ZlQXR0cmlidXRlKFwiYXJpYS1jdXJyZW50XCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2VuZCBhIG1lc3NhZ2UgdG8gc2NyZWVuIHJlYWRlcnMgdmlhIHRoZSBwb2xpdGUgbGl2ZSByZWdpb24uIFRoZSB0ZXh0XG4gICAgLy8gaXMgY2xlYXJlZCBmaXJzdCBzbyB0aGF0IHJlcGVhdGluZyB0aGUgc2FtZSBtZXNzYWdlIGlzIHJlLWFubm91bmNlZC5cbiAgICBhbm5vdW5jZShtZXNzYWdlKSB7XG4gICAgICAgIGlmICghdGhpcy5zclN0YXR1cykge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3JTdGF0dXMudGV4dENvbnRlbnQgPSBcIlwiO1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuc3JTdGF0dXMudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgICAgICB9LCA1MCk7XG4gICAgfVxuXG4gICAgLy8gQW5ub3VuY2Ugd2hpY2ggcXVlc3Rpb24gaXMgbm93IHNob3dpbmcgKGFmdGVyIGFueSBuYXZpZ2F0aW9uKS5cbiAgICBhbm5vdW5jZUN1cnJlbnRRdWVzdGlvbigpIHtcbiAgICAgICAgbGV0IG1zZyA9IGBRdWVzdGlvbiAke3RoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXggKyAxfSBvZiAke3RoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5Lmxlbmd0aH1gO1xuICAgICAgICBpZiAoXG4gICAgICAgICAgICB0aGlzLnFOdW1JdGVtKHRoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXgpPy5jbGFzc0xpc3QuY29udGFpbnMoXG4gICAgICAgICAgICAgICAgXCJmbGFnY29sb3JcIixcbiAgICAgICAgICAgIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBtc2cgKz0gXCIsIGZsYWdnZWRcIjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFubm91bmNlKG1zZyk7XG4gICAgfVxuXG4gICAgLy8gTWFyayB0aGUgY3VycmVudCBxdWVzdGlvbiBhY3RpdmUgaW4gdGhlIG51bWJlcmVkIHN0cmlwIGFuZCBzeW5jIHRoZVxuICAgIC8vIGZsYWcgYnV0dG9uIHRleHQgYW5kIHRoZSBhY2Nlc3NpYmxlIGxhYmVscy5cbiAgICBzeW5jTmF2U3RhdGUoKSB7XG4gICAgICAgIGlmICghdGhpcy5xTnVtV3JhcHBlckxpc3QpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGNvbnN0IGxpIG9mIHRoaXMucU51bVdyYXBwZXJMaXN0LmNoaWxkcmVuKSB7XG4gICAgICAgICAgICBsaS5jbGFzc0xpc3QucmVtb3ZlKFwiYWN0aXZlXCIpO1xuICAgICAgICB9XG4gICAgICAgIGxldCBjdXJyZW50SXRlbSA9IHRoaXMucU51bUl0ZW0odGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCk7XG4gICAgICAgIGN1cnJlbnRJdGVtPy5jbGFzc0xpc3QuYWRkKFwiYWN0aXZlXCIpO1xuICAgICAgICBpZiAoY3VycmVudEl0ZW0/LmNsYXNzTGlzdC5jb250YWlucyhcImZsYWdjb2xvclwiKSkge1xuICAgICAgICAgICAgdGhpcy5mbGFnQnV0dG9uLmlubmVySFRNTCA9IFwiVW5mbGFnIFF1ZXN0aW9uXCI7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmZsYWdCdXR0b24uaW5uZXJIVE1MID0gXCJGbGFnIFF1ZXN0aW9uXCI7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy51cGRhdGVRTnVtTGFiZWxzKCk7XG4gICAgfVxuXG4gICAgLy8gd2hlbiBtb3Zpbmcgb2ZmIG9mIGEgcXVlc3Rpb24gaW4gYW4gYWN0aXZlIGV4YW06XG4gICAgLy8gMS4gc2hvdyB0aGF0IHRoZSBxdWVzdGlvbiBoYXMgYmVlbiBzZWVuLCBvciBtYXJrIGl0IGJyb2tlbiBpZiBpdCBpcyBpbiBlcnJvci5cbiAgICAvLyAyLiBjaGVjayBhbmQgbG9nIHRoZSBjdXJyZW50IGFuc3dlclxuICAgIGFzeW5jIG5hdmlnYXRlQXdheSgpIHtcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleF0uc3RhdGUgPT1cbiAgICAgICAgICAgIFwiYnJva2VuX2V4YW1cIlxuICAgICAgICApIHtcbiAgICAgICAgICAgIHRoaXMucU51bUl0ZW0odGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCk/LmNsYXNzTGlzdC5hZGQoXCJicm9rZW5cIik7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleF0uc3RhdGUgPT1cbiAgICAgICAgICAgIFwiZXhhbV9lbmRlZFwiXG4gICAgICAgICkge1xuICAgICAgICAgICAgdGhpcy5xTnVtSXRlbSh0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4KT8uY2xhc3NMaXN0LmFkZChcInRvb2xhdGVcIik7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleF0ucXVlc3Rpb25cbiAgICAgICAgICAgICAgICAuaXNBbnN3ZXJlZFxuICAgICAgICApIHtcbiAgICAgICAgICAgIHRoaXMucU51bUl0ZW0odGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCk/LmNsYXNzTGlzdC5hZGQoXG4gICAgICAgICAgICAgICAgXCJhbnN3ZXJlZFwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5W1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXhcbiAgICAgICAgICAgIF0ucXVlc3Rpb24uY2hlY2tDdXJyZW50QW5zd2VyKCk7XG4gICAgICAgICAgICBpZiAoIXRoaXMuZG9uZSkge1xuICAgICAgICAgICAgICAgIGF3YWl0IHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5W1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4XG4gICAgICAgICAgICAgICAgXS5xdWVzdGlvbi5sb2dDdXJyZW50QW5zd2VyKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgYXN5bmMgaGFuZGxlTmV4dFByZXYoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgYnV0dG9uID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoXCJidXR0b25cIik7XG4gICAgICAgIGxldCBkZWx0YTtcbiAgICAgICAgaWYgKGJ1dHRvbiA9PT0gdGhpcy5yaWdodE5hdkJ1dHRvbikge1xuICAgICAgICAgICAgZGVsdGEgPSAxO1xuICAgICAgICB9IGVsc2UgaWYgKGJ1dHRvbiA9PT0gdGhpcy5sZWZ0TmF2QnV0dG9uKSB7XG4gICAgICAgICAgICBkZWx0YSA9IC0xO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gY2xpY2sgbGFuZGVkIG9uIHRoZSBsaXN0IHBhZGRpbmcsIG5vdCBhIGJ1dHRvblxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChidXR0b24uZGlzYWJsZWQpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRoaXMudGFrZW4pIHtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMubmF2aWdhdGVBd2F5KCk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gUmVjaGVjayBib3VuZHM6IGEgcmFwaWQgc2Vjb25kIGNsaWNrIGNhbiBwYXNzIHRoZSBkaXNhYmxlZCBjaGVja1xuICAgICAgICAvLyBhYm92ZSBiZWZvcmUgdGhpcyBhd2FpdCBmaW5pc2hlcyBhbmQgdGhlIGZpcnN0IGNsaWNrIGRpc2FibGVzIGl0LlxuICAgICAgICBjb25zdCBuZXh0SW5kZXggPSB0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4ICsgZGVsdGE7XG4gICAgICAgIGlmIChcbiAgICAgICAgICAgIG5leHRJbmRleCA8IDAgfHxcbiAgICAgICAgICAgIG5leHRJbmRleCA+PSB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5sZW5ndGhcbiAgICAgICAgKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCA9IG5leHRJbmRleDtcbiAgICAgICAgYXdhaXQgdGhpcy5yZW5kZXJUaW1lZFF1ZXN0aW9uKCk7XG4gICAgICAgIHRoaXMuZW5zdXJlQnV0dG9uU2FmZXR5KCk7XG4gICAgICAgIHRoaXMuc3luY05hdlN0YXRlKCk7XG4gICAgICAgIC8vIEEgYnV0dG9uIHRoYXQganVzdCBiZWNhbWUgZGlzYWJsZWQgZHJvcHMga2V5Ym9hcmQgZm9jdXMgdG8gdGhlXG4gICAgICAgIC8vIHBhZ2UgYm9keTsga2VlcCBmb2N1cyBpbiB0aGUgbmF2IGJ5IG1vdmluZyBpdCB0byB0aGUgb3RoZXIgYnV0dG9uLlxuICAgICAgICBpZiAoYnV0dG9uLmRpc2FibGVkKSB7XG4gICAgICAgICAgICBjb25zdCBvdGhlciA9XG4gICAgICAgICAgICAgICAgYnV0dG9uID09PSB0aGlzLnJpZ2h0TmF2QnV0dG9uXG4gICAgICAgICAgICAgICAgICAgID8gdGhpcy5sZWZ0TmF2QnV0dG9uXG4gICAgICAgICAgICAgICAgICAgIDogdGhpcy5yaWdodE5hdkJ1dHRvbjtcbiAgICAgICAgICAgIGlmICghb3RoZXIuZGlzYWJsZWQpIHtcbiAgICAgICAgICAgICAgICBvdGhlci5mb2N1cygpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuYW5ub3VuY2VDdXJyZW50UXVlc3Rpb24oKTtcbiAgICB9XG5cbiAgICBhc3luYyBoYW5kbGVGbGFnKGV2ZW50KSB7XG4gICAgICAgIC8vIGNhbGxlZCB3aGVuIGZsYWcgYnV0dG9uIGlzIGNsaWNrZWRcbiAgICAgICAgaWYgKGV2ZW50LnRhcmdldC5jbG9zZXN0KFwiYnV0dG9uXCIpICE9PSB0aGlzLmZsYWdCdXR0b24pIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBpdGVtID0gdGhpcy5xTnVtSXRlbSh0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4KTtcbiAgICAgICAgaWYgKCFpdGVtKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgZmxhZ2dlZCA9IGl0ZW0uY2xhc3NMaXN0LnRvZ2dsZShcImZsYWdjb2xvclwiKTtcbiAgICAgICAgdGhpcy5mbGFnQnV0dG9uLmlubmVySFRNTCA9IGZsYWdnZWRcbiAgICAgICAgICAgID8gXCJVbmZsYWcgUXVlc3Rpb25cIlxuICAgICAgICAgICAgOiBcIkZsYWcgUXVlc3Rpb25cIjtcbiAgICAgICAgdGhpcy51cGRhdGVRTnVtTGFiZWxzKCk7XG4gICAgICAgIHRoaXMuYW5ub3VuY2UoXG4gICAgICAgICAgICBgUXVlc3Rpb24gJHt0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4ICsgMX0gJHtmbGFnZ2VkID8gXCJmbGFnZ2VkXCIgOiBcInVuZmxhZ2dlZFwifWAsXG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgYXN5bmMgaGFuZGxlTnVtYmVyZWROYXYoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgYnV0dG9uID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoXCJidXR0b25bZGF0YS1pbmRleF1cIik7XG4gICAgICAgIGlmICghYnV0dG9uKSB7XG4gICAgICAgICAgICAvLyBjbGljayBsYW5kZWQgb24gdGhlIGxpc3QgcGFkZGluZywgbm90IGEgbnVtYmVyXG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbmV3SW5kZXggPSBwYXJzZUludChidXR0b24uZGF0YXNldC5pbmRleCk7XG4gICAgICAgIGlmIChcbiAgICAgICAgICAgIGlzTmFOKG5ld0luZGV4KSB8fFxuICAgICAgICAgICAgbmV3SW5kZXggPCAwIHx8XG4gICAgICAgICAgICBuZXdJbmRleCA+PSB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5sZW5ndGhcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhgRXJyb3I6IGJhZCBpbmRleCBmb3IgJHtidXR0b24uZGF0YXNldC5pbmRleH1gKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRoaXMudGFrZW4pIHtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMubmF2aWdhdGVBd2F5KCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCA9IG5ld0luZGV4O1xuICAgICAgICBhd2FpdCB0aGlzLnJlbmRlclRpbWVkUXVlc3Rpb24oKTtcbiAgICAgICAgdGhpcy5lbnN1cmVCdXR0b25TYWZldHkoKTtcbiAgICAgICAgdGhpcy5zeW5jTmF2U3RhdGUoKTtcbiAgICAgICAgdGhpcy5hbm5vdW5jZUN1cnJlbnRRdWVzdGlvbigpO1xuICAgIH1cblxuICAgIC8vIHNldCB1cCBldmVudHMgZm9yIG5hdmlnYXRpb25cbiAgICBuYXZCdG5MaXN0ZW5lcnMoKSB7XG4gICAgICAgIC8vIE5leHQgYW5kIFByZXYgTGlzdGVuZXJcbiAgICAgICAgdGhpcy5wYWdOYXZMaXN0LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICAgICBcImNsaWNrXCIsXG4gICAgICAgICAgICB0aGlzLmhhbmRsZU5leHRQcmV2LmJpbmQodGhpcyksXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgKTtcblxuICAgICAgICAvLyBOdW1iZXJlZCBMaXN0ZW5lclxuICAgICAgICB0aGlzLnFOdW1MaXN0LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICAgICBcImNsaWNrXCIsXG4gICAgICAgICAgICB0aGlzLmhhbmRsZU51bWJlcmVkTmF2LmJpbmQodGhpcyksXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBzZXQgdXAgZXZlbnQgZm9yIGZsYWdcbiAgICBmbGFnQnRuTGlzdGVuZXIoKSB7XG4gICAgICAgIHRoaXMuZmxhZ2dpbmdQbGFjZS5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgICAgICAgXCJjbGlja1wiLFxuICAgICAgICAgICAgdGhpcy5oYW5kbGVGbGFnLmJpbmQodGhpcyksIC8vIGNhbGxzIHRoaXMgdG8gdGFrZSBhY3Rpb25cbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICApO1xuICAgIH1cblxuICAgIHJlbmRlclN1Ym1pdEJ1dHRvbigpIHtcbiAgICAgICAgdGhpcy5idXR0b25Db250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLmJ1dHRvbkNvbnRhaW5lci5jbGFzc0xpc3QuYWRkKFwidGltZWQtY2VudGVyXCIpO1xuICAgICAgICB0aGlzLmZpbmlzaEJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gICAgICAgIHRoaXMuZmluaXNoQnV0dG9uLmlkID0gXCJmaW5pc2hcIjtcbiAgICAgICAgdGhpcy5maW5pc2hCdXR0b24uc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJidG4gYnRuLXByaW1hcnlcIik7XG4gICAgICAgIHRoaXMuZmluaXNoQnV0dG9uLnRleHRDb250ZW50ID0gXCJGaW5pc2ggRXhhbVwiO1xuICAgICAgICB0aGlzLmZpbmlzaEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgICAgICAgXCJjbGlja1wiLFxuICAgICAgICAgICAgYXN5bmMgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgIGxldCBza2lwcGVkID0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXkuZmlsdGVyKFxuICAgICAgICAgICAgICAgICAgICAoeCkgPT4gIXgucXVlc3Rpb24uaXNBbnN3ZXJlZCxcbiAgICAgICAgICAgICAgICApLmxlbmd0aDtcbiAgICAgICAgICAgICAgICBsZXQgc2tpcHN0ciA9XG4gICAgICAgICAgICAgICAgICAgIHNraXBwZWQgPiAwXG4gICAgICAgICAgICAgICAgICAgICAgICA/IGBZb3UgaGF2ZSBza2lwcGVkICR7c2tpcHBlZH0gcXVlc3Rpb24ocykuYFxuICAgICAgICAgICAgICAgICAgICAgICAgOiBcIlwiO1xuICAgICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAgICAgd2luZG93LmNvbmZpcm0oXG4gICAgICAgICAgICAgICAgICAgICAgICBgJHtza2lwc3RyfSBDbGlja2luZyBPSyBtZWFucyB5b3UgYXJlIHJlYWR5IHRvIHN1Ym1pdCB5b3VyIGFuc3dlcnMgYW5kIGFyZSBmaW5pc2hlZCB3aXRoIHRoaXMgYXNzZXNzbWVudC5gLFxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgIGF3YWl0IHRoaXMuZmluaXNoQXNzZXNzbWVudCgpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmZsYWdCdXR0b24uY2xhc3NMaXN0LmFkZChcInRpbWVkLWhpZGRlblwiKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LmJpbmQodGhpcyksXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5jb250cm9sRGl2LmFwcGVuZENoaWxkKHRoaXMuZmluaXNoQnV0dG9uKTtcbiAgICAgICAgdGhpcy5maW5pc2hCdXR0b24uY2xhc3NMaXN0LmFkZChcInRpbWVkLWhpZGRlblwiKTtcbiAgICAgICAgdGhpcy50aW1lZERpdi5hcHBlbmRDaGlsZCh0aGlzLmJ1dHRvbkNvbnRhaW5lcik7XG4gICAgfVxuICAgIC8vIEVuYWJsZS9kaXNhYmxlIFByZXYgYW5kIE5leHQgZm9yIHRoZSBjdXJyZW50IHBvc2l0aW9uLiBUaGUgbGkga2VlcHNcbiAgICAvLyB0aGUgXCJkaXNhYmxlZFwiIGNsYXNzIGZvciBzdHlsaW5nOyB0aGUgYnV0dG9uIGdldHMgdGhlIHJlYWwgZGlzYWJsZWRcbiAgICAvLyBwcm9wZXJ0eSBzbyBpdCBpcyBhbm5vdW5jZWQgYXMgdW5hdmFpbGFibGUgYW5kIGNhbm5vdCBiZSBhY3RpdmF0ZWQuXG4gICAgZW5zdXJlQnV0dG9uU2FmZXR5KCkge1xuICAgICAgICBjb25zdCBhdFN0YXJ0ID0gdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCA8PSAwO1xuICAgICAgICBjb25zdCBhdEVuZCA9XG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4ID49IHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5Lmxlbmd0aCAtIDE7XG4gICAgICAgIHRoaXMubGVmdENvbnRhaW5lci5jbGFzc0xpc3QudG9nZ2xlKFwiZGlzYWJsZWRcIiwgYXRTdGFydCk7XG4gICAgICAgIHRoaXMubGVmdE5hdkJ1dHRvbi5kaXNhYmxlZCA9IGF0U3RhcnQ7XG4gICAgICAgIHRoaXMucmlnaHRDb250YWluZXIuY2xhc3NMaXN0LnRvZ2dsZShcImRpc2FibGVkXCIsIGF0RW5kKTtcbiAgICAgICAgdGhpcy5yaWdodE5hdkJ1dHRvbi5kaXNhYmxlZCA9IGF0RW5kO1xuICAgIH1cbiAgICByZW5kZXJGZWVkYmFja0NvbnRhaW5lcigpIHtcbiAgICAgICAgdGhpcy5zY29yZURpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJQXCIpO1xuICAgICAgICBpZiAodGhpcy50YWtlbikge1xuICAgICAgICAgICAgdGhpcy5zY29yZURpdi5pbm5lckhUTUwgPVxuICAgICAgICAgICAgICAgIFwiPGgyPllvdSBoYXZlIGFscmVhZHkgdGFrZW4gdGhpcyBleGFtPC9oMj5cIjtcbiAgICAgICAgICAgIHRoaXMuc2NvcmVEaXYuY2xhc3NMaXN0LmFkZChcInRpbWVkLXZpc2libGVcIik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlRGl2LmlkID0gdGhpcy5kaXZpZCArIFwicmVzdWx0c1wiO1xuICAgICAgICAgICAgdGhpcy5zY29yZURpdi5jbGFzc0xpc3QuYWRkKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2LmFwcGVuZENoaWxkKHRoaXMuc2NvcmVEaXYpO1xuICAgIH1cblxuICAgIGNyZWF0ZVJlbmRlcmVkUXVlc3Rpb25BcnJheSgpIHtcbiAgICAgICAgLy8gdGhpcyBmaW5kcyBhbGwgdGhlIGFzc2VzcyBxdWVzdGlvbnMgaW4gdGhpcyB0aW1lZCBhc3Nlc3NtZW50XG4gICAgICAgIC8vIFdlIG5lZWQgdG8gbWFrZSBhIGxpc3Qgb2YgYWxsIHRoZSBxdWVzdGlvbnMgdXAgZnJvbnQgc28gd2UgY2FuIHNldCB1cCBuYXZpZ2F0aW9uXG4gICAgICAgIC8vIGJ1dCB3ZSBkbyBub3Qgd2FudCB0byByZW5kZXIgdGhlIHF1ZXN0aW9ucyB1bnRpbCB0aGUgc3R1ZGVudCBoYXMgbmF2aWdhdGVkXG4gICAgICAgIC8vIEFsc28gYWRkcyB0aGVtIHRvIHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5XG5cbiAgICAgICAgLy8gdG9kbzogIFRoaXMgbmVlZHMgdG8gYmUgdXBkYXRlZCB0byBhY2NvdW50IGZvciB0aGUgcnVuZXN0b25lIGRpdiB3cmFwcGVyLlxuXG4gICAgICAgIC8vIFRvIGFjY29tbW9kYXRlIHRoZSBzZWxlY3RxdWVzdGlvbiB0eXBlIC0tIHdoaWNoIGlzIGFzeW5jISB3ZSBuZWVkIHRvIHdyYXBcbiAgICAgICAgLy8gYWxsIG9mIHRoaXMgaW4gYSBwcm9taXNlLCBzbyB0aGF0IHdlIGRvbid0IGNvbnRpbnVlIHRvIHJlbmRlciB0aGUgdGltZWRcbiAgICAgICAgLy8gZXhhbSB1bnRpbCBhbGwgb2YgdGhlIHF1ZXN0aW9ucyBoYXZlIGJlZW4gcmVhbGl6ZWQuXG4gICAgICAgIHZhciBvcHRzO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMubmV3Q2hpbGRyZW4ubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHZhciB0bXBDaGlsZCA9IHRoaXMubmV3Q2hpbGRyZW5baV07XG4gICAgICAgICAgICBvcHRzID0ge1xuICAgICAgICAgICAgICAgIHN0YXRlOiBcInByZXBhcmVkXCIsXG4gICAgICAgICAgICAgICAgb3JpZzogdG1wQ2hpbGQsXG4gICAgICAgICAgICAgICAgcXVlc3Rpb246IHt9LFxuICAgICAgICAgICAgICAgIHVzZVJ1bmVzdG9uZVNlcnZpY2VzOiBlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcyxcbiAgICAgICAgICAgICAgICB0aW1lZDogdHJ1ZSxcbiAgICAgICAgICAgICAgICBhc3Nlc3NtZW50VGFrZW46IHRoaXMudGFrZW4sXG4gICAgICAgICAgICAgICAgdGltZWRXcmFwcGVyOiB0aGlzLmRpdmlkLFxuICAgICAgICAgICAgICAgIGluaXRBdHRlbXB0czogMCxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBsZXQgY29tcG9uZW50Q2hpbGQgPSB0bXBDaGlsZC5xdWVyeVNlbGVjdG9yKFxuICAgICAgICAgICAgICAgIFwiOnNjb3BlID4gW2RhdGEtY29tcG9uZW50XVwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmIChjb21wb25lbnRDaGlsZCkge1xuICAgICAgICAgICAgICAgIHRtcENoaWxkID0gY29tcG9uZW50Q2hpbGQ7XG4gICAgICAgICAgICAgICAgb3B0cy5vcmlnID0gdG1wQ2hpbGQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodG1wQ2hpbGQubWF0Y2hlcyhcIltkYXRhLWNvbXBvbmVudF1cIikpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5wdXNoKG9wdHMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmFuZG9taXplUlFBKCkge1xuICAgICAgICB2YXIgY3VycmVudEluZGV4ID0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXkubGVuZ3RoLFxuICAgICAgICAgICAgdGVtcG9yYXJ5VmFsdWUsXG4gICAgICAgICAgICByYW5kb21JbmRleDtcbiAgICAgICAgLy8gV2hpbGUgdGhlcmUgcmVtYWluIGVsZW1lbnRzIHRvIHNodWZmbGUuLi5cbiAgICAgICAgd2hpbGUgKGN1cnJlbnRJbmRleCAhPT0gMCkge1xuICAgICAgICAgICAgLy8gUGljayBhIHJlbWFpbmluZyBlbGVtZW50Li4uXG4gICAgICAgICAgICByYW5kb21JbmRleCA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGN1cnJlbnRJbmRleCk7XG4gICAgICAgICAgICBjdXJyZW50SW5kZXggLT0gMTtcbiAgICAgICAgICAgIC8vIEFuZCBzd2FwIGl0IHdpdGggdGhlIGN1cnJlbnQgZWxlbWVudC5cbiAgICAgICAgICAgIHRlbXBvcmFyeVZhbHVlID0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbY3VycmVudEluZGV4XTtcbiAgICAgICAgICAgIHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5W2N1cnJlbnRJbmRleF0gPVxuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5W3JhbmRvbUluZGV4XTtcbiAgICAgICAgICAgIHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5W3JhbmRvbUluZGV4XSA9IHRlbXBvcmFyeVZhbHVlO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgYXN5bmMgcmVuZGVyVGltZWRRdWVzdGlvbigpIHtcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXggPj0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXkubGVuZ3RoKSB7XG4gICAgICAgICAgICAvLyBzb21ldGltZXMgdGhlIHVzZXIgY2xpY2tzIGluIHRoZSBldmVudCBhcmVhIGZvciB0aGUgcU51bUxpc3RcbiAgICAgICAgICAgIC8vIEJ1dCBtaXNzZXMgYSBudW1iZXIgaW4gdGhhdCBjYXNlIHRoZSB0ZXh0IGlzIHRoZSBjb25jYXRlbmF0aW9uXG4gICAgICAgICAgICAvLyBvZiBhbGwgdGhlIG51bWJlcnMgaW4gdGhlIGxpc3QhXG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLy8gY2hlY2sgdGhlIHJlbmRlcmVkUXVlc3Rpb25BcnJheSB0byBzZWUgaWYgaXQgaGFzIGJlZW4gcmVuZGVyZWQuXG4gICAgICAgIGxldCBvcHRzID0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleF07XG4gICAgICAgIGxldCBjdXJyZW50UXVlc3Rpb247XG4gICAgICAgIGlmIChcbiAgICAgICAgICAgIG9wdHMuc3RhdGUgPT09IFwicHJlcGFyZWRcIiB8fFxuICAgICAgICAgICAgb3B0cy5zdGF0ZSA9PT0gXCJmb3JyZXZpZXdcIiB8fFxuICAgICAgICAgICAgKG9wdHMuc3RhdGUgPT09IFwiYnJva2VuX2V4YW1cIiAmJiBvcHRzLmluaXRBdHRlbXB0cyA8IDMpXG4gICAgICAgICkge1xuICAgICAgICAgICAgbGV0IHRtcENoaWxkID0gb3B0cy5vcmlnO1xuICAgICAgICAgICAgaWYgKHRtcENoaWxkICYmIHRtcENoaWxkLm1hdGNoZXMoXCJbZGF0YS1jb21wb25lbnQ9c2VsZWN0cXVlc3Rpb25dXCIpKSB7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuZG9uZSAmJiBvcHRzLnN0YXRlID09IFwicHJlcGFyZWRcIikge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheVtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXhcbiAgICAgICAgICAgICAgICAgICAgXS5zdGF0ZSA9IFwiZXhhbV9lbmRlZFwiO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIFNlbGVjdE9uZSBpcyBhc3luYyBhbmQgd2lsbCByZXBsYWNlIGl0c2VsZiBpbiB0aGlzIGFycmF5IHdpdGhcbiAgICAgICAgICAgICAgICAgICAgLy8gdGhlIGFjdHVhbCBzZWxlY3RlZCBxdWVzdGlvblxuICAgICAgICAgICAgICAgICAgICBvcHRzLnJxYSA9IHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5O1xuICAgICAgICAgICAgICAgICAgICBsZXQgbmV3cSA9IG5ldyBTZWxlY3RPbmUob3B0cyk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5W3RoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXhdID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgcXVlc3Rpb246IG5ld3EsXG4gICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBhd2FpdCBuZXdxLmluaXRpYWxpemUoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChvcHRzLnN0YXRlID09IFwiYnJva2VuX2V4YW1cIikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIHJlbW92ZSB0aGUgYnJva2VuIGNsYXNzIGZyb20gdGhpcyBxdWVzdGlvbiBpZiB3ZSBnZXQgaGVyZS5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnFOdW1JdGVtKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICk/LmNsYXNzTGlzdC5yZW1vdmUoXCJicm9rZW5cIik7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG9wdHMuc3RhdGUgPSBcImJyb2tlbl9leGFtXCI7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheVt0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4XSA9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0cztcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBFcnJvciBpbml0aWFsaXppbmcgcXVlc3Rpb246IERldGFpbHMgJHtlfWAsXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIGlmICh0bXBDaGlsZCAmJiB0bXBDaGlsZC5tYXRjaGVzKFwiW2RhdGEtY29tcG9uZW50XVwiKSkge1xuICAgICAgICAgICAgICAgIGxldCBjb21wb25lbnRLaW5kID0gdG1wQ2hpbGQuZGF0YXNldC5jb21wb25lbnQ7XG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleF0gPSB7XG4gICAgICAgICAgICAgICAgICAgIHF1ZXN0aW9uOiB3aW5kb3cuY29tcG9uZW50X2ZhY3RvcnlbY29tcG9uZW50S2luZF0ob3B0cyksXG4gICAgICAgICAgICAgICAgICAgIHN0YXRlOiBvcHRzLnN0YXRlLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAob3B0cy5zdGF0ZSA9PT0gXCJicm9rZW5fZXhhbVwiKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjdXJyZW50UXVlc3Rpb24gPVxuICAgICAgICAgICAgdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleF0ucXVlc3Rpb247XG4gICAgICAgIGlmIChvcHRzLnN0YXRlID09PSBcImZvcnJldmlld1wiKSB7XG4gICAgICAgICAgICBhd2FpdCBjdXJyZW50UXVlc3Rpb24uY29tcG9uZW50X3JlYWR5X3Byb21pc2U7XG4gICAgICAgICAgICBhd2FpdCBjdXJyZW50UXVlc3Rpb24uY2hlY2tDdXJyZW50QW5zd2VyKCk7XG4gICAgICAgICAgICBjdXJyZW50UXVlc3Rpb24ucmVuZGVyRmVlZGJhY2soKTtcbiAgICAgICAgICAgIGN1cnJlbnRRdWVzdGlvbi5kaXNhYmxlSW50ZXJhY3Rpb24oKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghdGhpcy52aXNpdGVkLmluY2x1ZGVzKHRoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXgpKSB7XG4gICAgICAgICAgICB0aGlzLnZpc2l0ZWQucHVzaCh0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4KTtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICB0aGlzLnZpc2l0ZWQubGVuZ3RoID09PSB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5sZW5ndGggJiZcbiAgICAgICAgICAgICAgICAhdGhpcy5kb25lXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICB0aGlzLmZpbmlzaEJ1dHRvbi5jbGFzc0xpc3QucmVtb3ZlKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGN1cnJlbnRRdWVzdGlvbi5jb250YWluZXJEaXYpIHtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICBjdXJyZW50UXVlc3Rpb24uY29udGFpbmVyRGl2LmNsYXNzTGlzdC5jb250YWlucyhcInJ1bmVzdG9uZVwiKSA9PVxuICAgICAgICAgICAgICAgIGZhbHNlXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICBjdXJyZW50UXVlc3Rpb24uY29udGFpbmVyRGl2LmNsYXNzTGlzdC5hZGQoXCJydW5lc3RvbmVcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnN3aXRjaERpdi5yZXBsYWNlV2l0aChjdXJyZW50UXVlc3Rpb24uY29udGFpbmVyRGl2KTtcbiAgICAgICAgICAgIHRoaXMuc3dpdGNoRGl2ID0gY3VycmVudFF1ZXN0aW9uLmNvbnRhaW5lckRpdjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIElmIHRoZSB0aW1lZCBjb21wb25lbnQgaGFzIGxpc3RlbmVycywgdGhvc2UgbWlnaHQgbmVlZCB0byBiZSByZWluaXRpYWxpemVkXG4gICAgICAgIC8vIFRoaXMgZmxhZyB3aWxsIG9ubHkgYmUgc2V0IGluIHRoZSBlbGVtZW50cyB0aGF0IG5lZWQgaXQtLWl0IHdpbGwgYmUgdW5kZWZpbmVkIGluIHRoZSBvdGhlcnMgYW5kIHRodXMgZXZhbHVhdGUgdG8gZmFsc2VcbiAgICAgICAgaWYgKGN1cnJlbnRRdWVzdGlvbi5uZWVkc1JlaW5pdGlhbGl6YXRpb24pIHtcbiAgICAgICAgICAgIGN1cnJlbnRRdWVzdGlvbi5yZWluaXRpYWxpemVMaXN0ZW5lcnModGhpcy50YWtlbik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKj09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgID09PSBUaW1lciBhbmQgY29udHJvbCBGdW5jdGlvbnMgPT09XG4gICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cbiAgICBoYW5kbGVQcmV2QXNzZXNzbWVudCgpIHtcbiAgICAgICAgdGhpcy5zdGFydEJ0bi5jbGFzc0xpc3QuYWRkKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICB0aGlzLnBhdXNlQnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5maW5pc2hCdXR0b24uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnJ1bm5pbmcgPSAwO1xuICAgICAgICB0aGlzLmRvbmUgPSAxO1xuICAgICAgICAvLyBzaG93RmVlZGJhY2sgc2FuZCBzaG93UmVzdWx0cyBzaG91bGQgYm90aCBiZSB0cnVlIGJlZm9yZSB3ZSBzaG93IHRoZVxuICAgICAgICAvLyBxdWVzdGlvbnMgYW5kIHRoZWlyIHN0YXRlIG9mIGNvcnJlY3RuZXNzLlxuICAgICAgICBpZiAodGhpcy5zaG93UmVzdWx0cyAmJiB0aGlzLnNob3dGZWVkYmFjaykge1xuICAgICAgICAgICAgdGhpcy50aW1lZERpdi5jbGFzc0xpc3QucmVtb3ZlKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICAgICAgdGhpcy5yZXN0b3JlQW5zd2VyZWRRdWVzdGlvbnMoKTsgLy8gZG8gbm90IGxvZyB0aGVzZSByZXN1bHRzXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnBhdXNlQnRuLmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1oaWRkZW5cIik7XG4gICAgICAgICAgICB0aGlzLnRpbWVyQ29udGFpbmVyLmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1oaWRkZW5cIik7XG4gICAgICAgIH1cbiAgICB9XG4gICAgc3RhcnRBc3Nlc3NtZW50KCkge1xuICAgICAgICBpZiAoIXRoaXMudGFrZW4pIHtcbiAgICAgICAgICAgIGhpZGVFbGVtZW50KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVsYXRpb25zLW5leHRcIikpOyAvLyBoaWRlIHRoZSBuZXh0IHBhZ2UgYnV0dG9uIGZvciBub3dcbiAgICAgICAgICAgIGhpZGVFbGVtZW50KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVsYXRpb25zLXByZXZcIikpOyAvLyBoaWRlIHRoZSBwcmV2aW91cyBidXR0b24gZm9yIG5vd1xuICAgICAgICAgICAgdGhpcy5zdGFydEJ0bi5jbGFzc0xpc3QuYWRkKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICAgICAgdGhpcy5wYXVzZUJ0bi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgICAgICAgaWYgKHRoaXMucnVubmluZyA9PT0gMCAmJiB0aGlzLnBhdXNlZCA9PT0gMCkge1xuICAgICAgICAgICAgICAgIHRoaXMucnVubmluZyA9IDE7XG4gICAgICAgICAgICAgICAgdGhpcy5sYXN0VGltZSA9IERhdGUubm93KCk7XG4gICAgICAgICAgICAgICAgdGhpcy50aW1lZERpdi5jbGFzc0xpc3QucmVtb3ZlKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICAgICAgICAgIHRoaXMuaW5jcmVtZW50KCk7XG4gICAgICAgICAgICAgICAgdGhpcy5sb2dCb29rRXZlbnQoe1xuICAgICAgICAgICAgICAgICAgICBldmVudDogXCJ0aW1lZEV4YW1cIixcbiAgICAgICAgICAgICAgICAgICAgYWN0OiBcInN0YXJ0XCIsXG4gICAgICAgICAgICAgICAgICAgIGRpdl9pZDogdGhpcy5kaXZpZCxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB2YXIgdGltZVN0YW1wID0gbmV3IERhdGUoKTtcbiAgICAgICAgICAgICAgICB2YXIgc3RvcmFnZU9iaiA9IHtcbiAgICAgICAgICAgICAgICAgICAgYW5zd2VyOiBbMCwgMCwgdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXkubGVuZ3RoLCAwXSxcbiAgICAgICAgICAgICAgICAgICAgdGltZXN0YW1wOiB0aW1lU3RhbXAsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sb2NhbFN0b3JhZ2VLZXkoKSxcbiAgICAgICAgICAgICAgICAgICAgSlNPTi5zdHJpbmdpZnkoc3RvcmFnZU9iaiksXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuYmVmb3JlVW5sb2FkSGFuZGxlciA9IGZ1bmN0aW9uIChldmVudCkge1xuICAgICAgICAgICAgICAgIC8vIHRoaXMgYWN0dWFsIHZhbHVlIGdldHMgaWdub3JlZCBieSBuZXdlciBicm93c2Vyc1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLmRvbmUpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgICAgIGV2ZW50LnJldHVyblZhbHVlID1cbiAgICAgICAgICAgICAgICAgICAgXCJBcmUgeW91IHN1cmUgeW91IHdhbnQgdG8gbGVhdmU/ICBZb3VyIHdvcmsgd2lsbCBiZSBsb3N0ISBBbmQgeW91IHdpbGwgbmVlZCB5b3VyIGluc3RydWN0b3IgdG8gcmVzZXQgdGhlIGV4YW0hXCI7XG4gICAgICAgICAgICAgICAgcmV0dXJuIFwiQXJlIHlvdSBzdXJlIHlvdSB3YW50IHRvIGxlYXZlPyAgWW91ciB3b3JrIHdpbGwgYmUgbG9zdCFcIjtcbiAgICAgICAgICAgIH0uYmluZCh0aGlzKTtcbiAgICAgICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwiYmVmb3JldW5sb2FkXCIsIHRoaXMuYmVmb3JlVW5sb2FkSGFuZGxlcik7XG4gICAgICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICAgICAgICAgICBcInBhZ2VoaWRlXCIsXG4gICAgICAgICAgICAgICAgYXN5bmMgZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICghdGhpcy5kb25lKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBhd2FpdCB0aGlzLmZpbmlzaEFzc2Vzc21lbnQoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiRXhhbSBleGl0ZWQgYnkgbGVhdmluZyBwYWdlXCIpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfS5iaW5kKHRoaXMpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuaGFuZGxlUHJldkFzc2Vzc21lbnQoKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBwYXVzZUFzc2Vzc21lbnQoKSB7XG4gICAgICAgIGlmICh0aGlzLmRvbmUgPT09IDApIHtcbiAgICAgICAgICAgIGlmICh0aGlzLnJ1bm5pbmcgPT09IDEpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmxvZ0Jvb2tFdmVudCh7XG4gICAgICAgICAgICAgICAgICAgIGV2ZW50OiBcInRpbWVkRXhhbVwiLFxuICAgICAgICAgICAgICAgICAgICBhY3Q6IFwicGF1c2VcIixcbiAgICAgICAgICAgICAgICAgICAgZGl2X2lkOiB0aGlzLmRpdmlkLFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHRoaXMucnVubmluZyA9IDA7XG4gICAgICAgICAgICAgICAgdGhpcy5wYXVzZWQgPSAxO1xuICAgICAgICAgICAgICAgIHRoaXMucGF1c2VCdG4uaW5uZXJIVE1MID0gXCJSZXN1bWVcIjtcbiAgICAgICAgICAgICAgICB0aGlzLnRpbWVkRGl2LmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1oaWRkZW5cIik7XG4gICAgICAgICAgICAgICAgdGhpcy5hbm5vdW5jZShcbiAgICAgICAgICAgICAgICAgICAgXCJFeGFtIHBhdXNlZC4gVGhlIHRpbWVyIGlzIHN0b3BwZWQgYW5kIHRoZSBxdWVzdGlvbnMgYXJlIGhpZGRlbi4gUHJlc3MgUmVzdW1lIHRvIGNvbnRpbnVlLlwiLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMubG9nQm9va0V2ZW50KHtcbiAgICAgICAgICAgICAgICAgICAgZXZlbnQ6IFwidGltZWRFeGFtXCIsXG4gICAgICAgICAgICAgICAgICAgIGFjdDogXCJyZXN1bWVcIixcbiAgICAgICAgICAgICAgICAgICAgZGl2X2lkOiB0aGlzLmRpdmlkLFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHRoaXMucnVubmluZyA9IDE7XG4gICAgICAgICAgICAgICAgdGhpcy5wYXVzZWQgPSAwO1xuICAgICAgICAgICAgICAgIHRoaXMuaW5jcmVtZW50KCk7XG4gICAgICAgICAgICAgICAgdGhpcy5wYXVzZUJ0bi5pbm5lckhUTUwgPSBcIlBhdXNlXCI7XG4gICAgICAgICAgICAgICAgdGhpcy50aW1lZERpdi5jbGFzc0xpc3QucmVtb3ZlKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICAgICAgICAgIHRoaXMuYW5ub3VuY2UoXG4gICAgICAgICAgICAgICAgICAgIGBFeGFtIHJlc3VtZWQuIFRoZSB0aW1lciBpcyBydW5uaW5nLiBTaG93aW5nIHF1ZXN0aW9uICR7dGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCArIDF9IG9mICR7dGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXkubGVuZ3RofS5gLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzaG93VGltZSgpIHtcbiAgICAgICAgaWYgKHRoaXMuc2hvd1RpbWVyKSB7XG4gICAgICAgICAgICB2YXIgbWlucyA9IE1hdGguZmxvb3IodGhpcy50aW1lTGltaXQgLyA2MCk7XG4gICAgICAgICAgICB2YXIgc2VjcyA9IE1hdGguZmxvb3IodGhpcy50aW1lTGltaXQpICUgNjA7XG4gICAgICAgICAgICB2YXIgbWluc1N0cmluZyA9IG1pbnM7XG4gICAgICAgICAgICB2YXIgc2Vjc1N0cmluZyA9IHNlY3M7XG4gICAgICAgICAgICBpZiAobWlucyA8IDEwKSB7XG4gICAgICAgICAgICAgICAgbWluc1N0cmluZyA9IFwiMFwiICsgbWlucztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChzZWNzIDwgMTApIHtcbiAgICAgICAgICAgICAgICBzZWNzU3RyaW5nID0gXCIwXCIgKyBzZWNzO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdmFyIGJlZ2lubmluZyA9IFwiVGltZSBSZW1haW5pbmcgICAgXCI7XG4gICAgICAgICAgICBpZiAoIXRoaXMubGltaXRlZFRpbWUpIHtcbiAgICAgICAgICAgICAgICBiZWdpbm5pbmcgPSBcIlRpbWUgVGFrZW4gICAgXCI7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB2YXIgdGltZVN0cmluZyA9IGJlZ2lubmluZyArIG1pbnNTdHJpbmcgKyBcIjpcIiArIHNlY3NTdHJpbmc7XG4gICAgICAgICAgICBpZiAodGhpcy5kb25lIHx8IHRoaXMudGFrZW4pIHtcbiAgICAgICAgICAgICAgICB2YXIgbWludXRlcyA9IE1hdGguZmxvb3IodGhpcy50aW1lVGFrZW4gLyA2MCk7XG4gICAgICAgICAgICAgICAgdmFyIHNlY29uZHMgPSBNYXRoLmZsb29yKHRoaXMudGltZVRha2VuICUgNjApO1xuICAgICAgICAgICAgICAgIGlmIChtaW51dGVzIDwgMTApIHtcbiAgICAgICAgICAgICAgICAgICAgbWludXRlcyA9IFwiMFwiICsgbWludXRlcztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaWYgKHNlY29uZHMgPCAxMCkge1xuICAgICAgICAgICAgICAgICAgICBzZWNvbmRzID0gXCIwXCIgKyBzZWNvbmRzO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aW1lU3RyaW5nID0gXCJUaW1lIHRha2VuOiBcIiArIG1pbnV0ZXMgKyBcIjpcIiArIHNlY29uZHM7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnRpbWVyQ29udGFpbmVyLmlubmVySFRNTCA9IHRpbWVTdHJpbmc7XG4gICAgICAgICAgICB2YXIgdGltZVRpcHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwidGltZVRpcFwiKTtcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDw9IHRpbWVUaXBzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICAgICAgICAgIHRpbWVUaXBzW2ldLnRpdGxlID0gdGltZVN0cmluZztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudGltZXJDb250YWluZXIuY2xhc3NMaXN0LmFkZChcInRpbWVkLWhpZGRlblwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGluY3JlbWVudCgpIHtcbiAgICAgICAgLy8gaWYgcnVubmluZyAobm90IHBhdXNlZCkgYW5kIG5vdCB0YWtlblxuICAgICAgICBpZiAodGhpcy5ydW5uaW5nID09PSAxICYmICF0aGlzLnRha2VuKSB7XG4gICAgICAgICAgICBzZXRUaW1lb3V0KFxuICAgICAgICAgICAgICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gV2hlbiBhIGJyb3dzZXIgbG9zZXMgZm9jdXMsIHNldFRpbWVvdXQgbWF5IG5vdCBiZSBjYWxsZWQgb24gdGhlXG4gICAgICAgICAgICAgICAgICAgIC8vIHNjaGVkdWxlIGV4cGVjdGVkLiAgQnJvd3NlcnMgYXJlIGZyZWUgdG8gc2F2ZSBwb3dlciBieSBsZW5ndGhlbmluZ1xuICAgICAgICAgICAgICAgICAgICAvLyB0aGUgaW50ZXJ2YWwgdG8gc29tZSBsb25nZXIgdGltZS4gIFNvIHdlIGNhbm5vdCBqdXN0IHN1YnRyYWN0IDFcbiAgICAgICAgICAgICAgICAgICAgLy8gZnJvbSB0aGUgdGltZUxpbWl0IHdlIG5lZWQgdG8gbWVhc3VyZSB0aGUgZWxhcHNlZCB0aW1lIGZyb20gdGhlIGxhc3RcbiAgICAgICAgICAgICAgICAgICAgLy8gY2FsbCB0byB0aGUgY3VycmVudCBjYWxsIGFuZCBzdWJ0cmFjdCB0aGF0IG51bWJlciBvZiBzZWNvbmRzLlxuICAgICAgICAgICAgICAgICAgICBsZXQgY3VycmVudFRpbWUgPSBEYXRlLm5vdygpO1xuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy5saW1pdGVkVGltZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gSWYgdGhlcmUncyBhIHRpbWUgbGltaXQsIGNvdW50IGRvd24gdG8gMFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50aW1lTGltaXQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudGltZUxpbWl0IC1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBNYXRoLmZsb29yKChjdXJyZW50VGltZSAtIHRoaXMubGFzdFRpbWUpIC8gMTAwMCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBFbHNlIGNvdW50IHVwIHRvIGtlZXAgdHJhY2sgb2YgaG93IGxvbmcgaXQgdG9vayB0byBjb21wbGV0ZVxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50aW1lTGltaXQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudGltZUxpbWl0ICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBNYXRoLmZsb29yKChjdXJyZW50VGltZSAtIHRoaXMubGFzdFRpbWUpIC8gMTAwMCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sYXN0VGltZSA9IGN1cnJlbnRUaW1lO1xuICAgICAgICAgICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcbiAgICAgICAgICAgICAgICAgICAgICAgIGVCb29rQ29uZmlnLmVtYWlsICsgXCI6XCIgKyB0aGlzLmRpdmlkICsgXCItdGltZVwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50aW1lTGltaXQsXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1RpbWUoKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMudGltZUxpbWl0ID4gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5pbmNyZW1lbnQoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIHJhbiBvdXQgb2YgdGltZVxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zdGFydEJ0bi5kaXNhYmxlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZpbmlzaEJ1dHRvbi5kaXNhYmxlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnJ1bm5pbmcgPSAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5kb25lID0gMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICghdGhpcy50YWtlbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudGFrZW4gPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIGVtYmVkIHRoZSBtZXNzYWdlIGluIHRoZSBwYWdlIC0tIGFuIGFsZXJ0IGFjdHVhbGx5IHByZXZlbnRzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gdGhlIGFuc3dlcnMgZnJvbSBiZWluZyBzdWJtaXR0ZWQgYW5kIGlmIGEgc3R1ZGVudCBjbG9zZXMgdGhlaXJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBsYXB0b3AgdGhlbiB0aGUgYW5zd2VycyB3aWxsIG5vdCBiZSBzdWJtaXR0ZWQgZXZlciEgIEV2ZW4gd2hlbiB0aGV5XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gcmVvcGVuIHRoZSBsYXB0b3AgdGhlaXIgc2Vzc2lvbiBjb29raWUgaXMgbGlrZWx5IGludmFsaWQuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IG1lc3MgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbWVzcy5pbm5lckhUTUwgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIlNvcnJ5IGJ1dCB5b3UgcmFuIG91dCBvZiB0aW1lLiBZb3VyIGFuc3dlcnMgYXJlIGJlaW5nIHN1Ym1pdHRlZFwiO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY29udHJvbERpdi5hcHBlbmRDaGlsZChtZXNzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZpbmlzaEFzc2Vzc21lbnQoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0uYmluZCh0aGlzKSxcbiAgICAgICAgICAgICAgICAxMDAwLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHN0eWxlRXhhbUVsZW1lbnRzKCkge1xuICAgICAgICAvLyBDaGVja3MgaWYgdGhpcyBleGFtIGhhcyBiZWVuIHRha2VuIGJlZm9yZVxuICAgICAgICB0aGlzLnRpbWVyQ29udGFpbmVyLmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1zdW1tYXJ5LXN0eWxlXCIpO1xuICAgICAgICB0aGlzLnNjb3JlRGl2LmNsYXNzTGlzdC5hZGQoXCJ0aW1lZC1zdW1tYXJ5LXN0eWxlXCIpO1xuICAgICAgICBmb3IgKGNvbnN0IHRpcCBvZiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLnRvb2x0aXBUaW1lXCIpKSB7XG4gICAgICAgICAgICB0aXAuY2xhc3NMaXN0LmFkZChcInRpbWVkLXRvb2x0aXAtdGltZVwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGFzeW5jIGZpbmlzaEFzc2Vzc21lbnQoKSB7XG4gICAgICAgIHNob3dFbGVtZW50KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVsYXRpb25zLW5leHRcIikpOyAvLyBzaG93IHRoZSBuZXh0IHBhZ2UgYnV0dG9uIGZvciBub3dcbiAgICAgICAgc2hvd0VsZW1lbnQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJyZWxhdGlvbnMtcHJldlwiKSk7IC8vIHNob3cgdGhlIHByZXZpb3VzIGJ1dHRvbiBmb3Igbm93XG4gICAgICAgIGlmICghdGhpcy5zaG93RmVlZGJhY2spIHtcbiAgICAgICAgICAgIC8vIGJqZSAtIGNoYW5nZWQgZnJvbSBzaG93UmVzdWx0c1xuICAgICAgICAgICAgdGhpcy50aW1lZERpdi5jbGFzc0xpc3QuYWRkKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICAgICAgdGhpcy5wYXVzZUJ0bi5jbGFzc0xpc3QuYWRkKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICAgICAgdGhpcy50aW1lckNvbnRhaW5lci5jbGFzc0xpc3QuYWRkKFwidGltZWQtaGlkZGVuXCIpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZmluZFRpbWVUYWtlbigpO1xuICAgICAgICB0aGlzLnJ1bm5pbmcgPSAwO1xuICAgICAgICB0aGlzLmRvbmUgPSAxO1xuICAgICAgICB0aGlzLnRha2VuID0gMTtcbiAgICAgICAgYXdhaXQgdGhpcy5maW5hbGl6ZVByb2JsZW1zKCk7XG4gICAgICAgIHRoaXMuY2hlY2tTY29yZSgpO1xuICAgICAgICB0aGlzLmRpc3BsYXlTY29yZSgpO1xuICAgICAgICB0aGlzLnN0b3JlU2NvcmUoKTtcbiAgICAgICAgdGhpcy5sb2dTY29yZSgpO1xuICAgICAgICB0aGlzLnBhdXNlQnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5maW5pc2hCdXR0b24uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgICBpZiAodGhpcy5iZWZvcmVVbmxvYWRIYW5kbGVyKSB7XG4gICAgICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcihcbiAgICAgICAgICAgICAgICBcImJlZm9yZXVubG9hZFwiLFxuICAgICAgICAgICAgICAgIHRoaXMuYmVmb3JlVW5sb2FkSGFuZGxlcixcbiAgICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gdHVybiBvZmYgdGhlIHBhZ2VoaWRlIGxpc3RlbmVyXG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zdWJtaXRBdXRvZ3JhZGUoKTtcbiAgICAgICAgfSwgMjAwMCk7XG4gICAgfVxuXG4gICAgYXN5bmMgc3VibWl0QXV0b2dyYWRlKCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgbGV0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXCIvYXNzaWdubWVudC9zdHVkZW50L2F1dG9ncmFkZVwiLCB7XG4gICAgICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgICAgICAgICBhc3NpZ25tZW50X2lkOiB0aGlzLmRpdmlkLFxuICAgICAgICAgICAgICAgICAgICBpc190aW1lZDogdHJ1ZSxcbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgbGV0IHJldGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgICAgICBpZiAocmV0ZGF0YS5zdWNjZXNzID09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2cocmV0ZGF0YS5tZXNzYWdlKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJBdXRvZ3JhZGVyIGNvbXBsZXRlZFwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhgRXJyb3Igc3VibWl0dGluZyBleGFtIGZvciBhdXRvZ3JhZGluZzogJHtlcnJ9YCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBmaW5hbGl6ZVByb2JsZW1zXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLVxuICAgIGFzeW5jIGZpbmFsaXplUHJvYmxlbXMoKSB7XG4gICAgICAgIC8vIEJlY2F1c2Ugd2UgaGF2ZSBzdWJtaXR0ZWQgZWFjaCBxdWVzdGlvbiBhcyB3ZSBuYXZpZ2F0ZSB3ZSBvbmx5IG5lZWQgdG9cbiAgICAgICAgLy8gc2VuZCB0aGUgZmluYWwgdmVyc2lvbiBvZiB0aGUgcXVlc3Rpb24gdGhlIHN0dWRlbnQgaXMgb24gd2hlbiB0aGV5IHByZXNzIHRoZVxuICAgICAgICAvLyBmaW5pc2ggZXhhbSBidXR0b24uXG5cbiAgICAgICAgdmFyIGN1cnJlbnRRdWVzdGlvbiA9XG4gICAgICAgICAgICB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheVt0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4XS5xdWVzdGlvbjtcbiAgICAgICAgYXdhaXQgY3VycmVudFF1ZXN0aW9uLmNoZWNrQ3VycmVudEFuc3dlcigpO1xuICAgICAgICBhd2FpdCBjdXJyZW50UXVlc3Rpb24ubG9nQ3VycmVudEFuc3dlcigpO1xuICAgICAgICBjdXJyZW50UXVlc3Rpb24ucmVuZGVyRmVlZGJhY2soKTtcbiAgICAgICAgY3VycmVudFF1ZXN0aW9uLmRpc2FibGVJbnRlcmFjdGlvbigpO1xuXG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXkubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBjdXJyZW50UXVlc3Rpb24gPSB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheVtpXTtcbiAgICAgICAgICAgIC8vIHNldCB0aGUgc3RhdGUgdG8gZm9ycmV2aWV3IHNvIHdlIGtub3cgdGhhdCBmZWVkYmFjayBtYXkgYmUgYXBwcm9wcmlhdGVcbiAgICAgICAgICAgIGlmIChjdXJyZW50UXVlc3Rpb24uc3RhdGUgIT09IFwiYnJva2VuX2V4YW1cIikge1xuICAgICAgICAgICAgICAgIGN1cnJlbnRRdWVzdGlvbi5zdGF0ZSA9IFwiZm9ycmV2aWV3XCI7XG4gICAgICAgICAgICAgICAgY3VycmVudFF1ZXN0aW9uLnF1ZXN0aW9uLmRpc2FibGVJbnRlcmFjdGlvbigpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0aGlzLnNob3dGZWVkYmFjaykge1xuICAgICAgICAgICAgdGhpcy5oaWRlVGltZWRGZWVkYmFjaygpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gcmVzdG9yZUFuc3dlcmVkUXVlc3Rpb25zXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgcmVzdG9yZUFuc3dlcmVkUXVlc3Rpb25zKCkge1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB2YXIgY3VycmVudFF1ZXN0aW9uID0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbaV07XG4gICAgICAgICAgICBpZiAoY3VycmVudFF1ZXN0aW9uLnN0YXRlID09PSBcInByZXBhcmVkXCIpIHtcbiAgICAgICAgICAgICAgICBjdXJyZW50UXVlc3Rpb24uc3RhdGUgPSBcImZvcnJldmlld1wiO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gaGlkZVRpbWVkRmVlZGJhY2tcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLVxuICAgIGhpZGVUaW1lZEZlZWRiYWNrKCkge1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB2YXIgY3VycmVudFF1ZXN0aW9uID0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXlbaV0ucXVlc3Rpb247XG4gICAgICAgICAgICBjdXJyZW50UXVlc3Rpb24uaGlkZUZlZWRiYWNrKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBjaGVja1Njb3JlXG4gICAgLy8gLS0tLS0tLS0tLVxuICAgIC8vIFRoaXMgaXMgYSBzaW1wbGUgYWxsIG9yIG5vdGhpbmcgc2NvcmUgb2Ygb25lIHBvaW50IHBlciBxdWVzdGlvbiBmb3JcbiAgICAvLyB0aGF0IGluY2x1ZGVzIG91ciBiZXN0IGd1ZXNzIGlmIGEgcXVlc3Rpb24gd2FzIHNraXBwZWQuXG4gICAgY2hlY2tTY29yZSgpIHtcbiAgICAgICAgdGhpcy5jb3JyZWN0U3RyID0gXCJcIjtcbiAgICAgICAgdGhpcy5za2lwcGVkU3RyID0gXCJcIjtcbiAgICAgICAgdGhpcy5pbmNvcnJlY3RTdHIgPSBcIlwiO1xuICAgICAgICAvLyBHZXRzIHRoZSBzY29yZSBvZiBlYWNoIHByb2JsZW1cbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdmFyIGNvcnJlY3QgPVxuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyZWRRdWVzdGlvbkFycmF5W2ldLnF1ZXN0aW9uLmNoZWNrQ29ycmVjdFRpbWVkKCk7XG4gICAgICAgICAgICBpZiAoY29ycmVjdCA9PSBcIlRcIikge1xuICAgICAgICAgICAgICAgIHRoaXMuc2NvcmUrKztcbiAgICAgICAgICAgICAgICB0aGlzLmNvcnJlY3RTdHIgPSB0aGlzLmNvcnJlY3RTdHIgKyAoaSArIDEpICsgXCIsIFwiO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChjb3JyZWN0ID09IFwiRlwiKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5pbmNvcnJlY3QrKztcbiAgICAgICAgICAgICAgICB0aGlzLmluY29ycmVjdFN0ciA9IHRoaXMuaW5jb3JyZWN0U3RyICsgKGkgKyAxKSArIFwiLCBcIjtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoY29ycmVjdCA9PT0gbnVsbCB8fCBjb3JyZWN0ID09PSBcIklcIikge1xuICAgICAgICAgICAgICAgIHRoaXMuc2tpcHBlZCsrO1xuICAgICAgICAgICAgICAgIHRoaXMuc2tpcHBlZFN0ciA9IHRoaXMuc2tpcHBlZFN0ciArIChpICsgMSkgKyBcIiwgXCI7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIC8vIGlnbm9yZWQgcXVlc3Rpb247IGp1c3QgZG8gbm90aGluZ1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vIHJlbW92ZSBleHRyYSBjb21tYSBhbmQgc3BhY2UgYXQgZW5kIGlmIGFueVxuICAgICAgICBpZiAodGhpcy5jb3JyZWN0U3RyLmxlbmd0aCA+IDApXG4gICAgICAgICAgICB0aGlzLmNvcnJlY3RTdHIgPSB0aGlzLmNvcnJlY3RTdHIuc3Vic3RyaW5nKFxuICAgICAgICAgICAgICAgIDAsXG4gICAgICAgICAgICAgICAgdGhpcy5jb3JyZWN0U3RyLmxlbmd0aCAtIDIsXG4gICAgICAgICAgICApO1xuICAgICAgICBlbHNlIHRoaXMuY29ycmVjdFN0ciA9IFwiTm9uZVwiO1xuICAgICAgICBpZiAodGhpcy5za2lwcGVkU3RyLmxlbmd0aCA+IDApXG4gICAgICAgICAgICB0aGlzLnNraXBwZWRTdHIgPSB0aGlzLnNraXBwZWRTdHIuc3Vic3RyaW5nKFxuICAgICAgICAgICAgICAgIDAsXG4gICAgICAgICAgICAgICAgdGhpcy5za2lwcGVkU3RyLmxlbmd0aCAtIDIsXG4gICAgICAgICAgICApO1xuICAgICAgICBlbHNlIHRoaXMuc2tpcHBlZFN0ciA9IFwiTm9uZVwiO1xuICAgICAgICBpZiAodGhpcy5pbmNvcnJlY3RTdHIubGVuZ3RoID4gMClcbiAgICAgICAgICAgIHRoaXMuaW5jb3JyZWN0U3RyID0gdGhpcy5pbmNvcnJlY3RTdHIuc3Vic3RyaW5nKFxuICAgICAgICAgICAgICAgIDAsXG4gICAgICAgICAgICAgICAgdGhpcy5pbmNvcnJlY3RTdHIubGVuZ3RoIC0gMixcbiAgICAgICAgICAgICk7XG4gICAgICAgIGVsc2UgdGhpcy5pbmNvcnJlY3RTdHIgPSBcIk5vbmVcIjtcbiAgICB9XG4gICAgZmluZFRpbWVUYWtlbigpIHtcbiAgICAgICAgaWYgKHRoaXMubGltaXRlZFRpbWUpIHtcbiAgICAgICAgICAgIHRoaXMudGltZVRha2VuID0gdGhpcy5zdGFydGluZ1RpbWUgLSB0aGlzLnRpbWVMaW1pdDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudGltZVRha2VuID0gdGhpcy50aW1lTGltaXQ7XG4gICAgICAgIH1cbiAgICB9XG4gICAgc3RvcmVTY29yZSgpIHtcbiAgICAgICAgdmFyIHN0b3JhZ2VfYXJyID0gW107XG4gICAgICAgIHN0b3JhZ2VfYXJyLnB1c2goXG4gICAgICAgICAgICB0aGlzLnNjb3JlLFxuICAgICAgICAgICAgdGhpcy5jb3JyZWN0U3RyLFxuICAgICAgICAgICAgdGhpcy5pbmNvcnJlY3QsXG4gICAgICAgICAgICB0aGlzLmluY29ycmVjdFN0cixcbiAgICAgICAgICAgIHRoaXMuc2tpcHBlZCxcbiAgICAgICAgICAgIHRoaXMuc2tpcHBlZFN0cixcbiAgICAgICAgICAgIHRoaXMudGltZVRha2VuLFxuICAgICAgICApO1xuICAgICAgICB2YXIgdGltZVN0YW1wID0gbmV3IERhdGUoKTtcbiAgICAgICAgdmFyIHN0b3JhZ2VPYmogPSBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgICBhbnN3ZXI6IHN0b3JhZ2VfYXJyLFxuICAgICAgICAgICAgdGltZXN0YW1wOiB0aW1lU3RhbXAsXG4gICAgICAgIH0pO1xuICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSh0aGlzLmxvY2FsU3RvcmFnZUtleSgpLCBzdG9yYWdlT2JqKTtcbiAgICB9XG4gICAgLy8gX2B0aW1lZCBleGFtIGVuZHBvaW50IHBhcmFtZXRlcnNgXG4gICAgLy8tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgbG9nU2NvcmUoKSB7XG4gICAgICAgIHRoaXMubG9nQm9va0V2ZW50KHtcbiAgICAgICAgICAgIGV2ZW50OiBcInRpbWVkRXhhbVwiLFxuICAgICAgICAgICAgYWN0OiBcImZpbmlzaFwiLFxuICAgICAgICAgICAgZGl2X2lkOiB0aGlzLmRpdmlkLFxuICAgICAgICAgICAgY29ycmVjdDogdGhpcy5zY29yZSxcbiAgICAgICAgICAgIGluY29ycmVjdDogdGhpcy5pbmNvcnJlY3QsXG4gICAgICAgICAgICBza2lwcGVkOiB0aGlzLnNraXBwZWQsXG4gICAgICAgICAgICB0aW1lX3Rha2VuOiB0aGlzLnRpbWVUYWtlbixcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIHNob3VsZFVzZVNlcnZlcihkYXRhKSB7XG4gICAgICAgIC8vIFdlIG92ZXJyaWRlIHRoZSBSdW5lc3RvbmVCYXNlIHZlcnNpb24gYmVjYXVzZSB0aGVyZSBpcyBubyBcImNvcnJlY3RcIiBhdHRyaWJ1dGUsIGFuZCB0aGVyZSBhcmUgMiBwb3NzaWJsZSBsb2NhbFN0b3JhZ2Ugc2NoZW1hc1xuICAgICAgICAvLyAtLXdlIGFsc28gd2FudCB0byBkZWZhdWx0IHRvIGxvY2FsIHN0b3JhZ2UgYmVjYXVzZSBpdCBjb250YWlucyBtb3JlIGluZm9ybWF0aW9uIHNwZWNpZmljYWxseSB3aGljaCBxdWVzdGlvbnMgYXJlIGNvcnJlY3QsIGluY29ycmVjdCwgYW5kIHNraXBwZWQuXG4gICAgICAgIHZhciBzdG9yYWdlRGF0ZTtcbiAgICAgICAgaWYgKGxvY2FsU3RvcmFnZS5sZW5ndGggPT09IDApIHJldHVybiB0cnVlO1xuICAgICAgICB2YXIgc3RvcmFnZU9iaiA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMubG9jYWxTdG9yYWdlS2V5KCkpO1xuICAgICAgICBpZiAoc3RvcmFnZU9iaiA9PT0gbnVsbCkgcmV0dXJuIHRydWU7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICB2YXIgc3RvcmVkRGF0YSA9IEpTT04ucGFyc2Uoc3RvcmFnZU9iaikuYW5zd2VyO1xuICAgICAgICAgICAgaWYgKHN0b3JlZERhdGEubGVuZ3RoID09IDQpIHtcbiAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgIGRhdGEuY29ycmVjdCA9PSBzdG9yZWREYXRhWzBdICYmXG4gICAgICAgICAgICAgICAgICAgIGRhdGEuaW5jb3JyZWN0ID09IHN0b3JlZERhdGFbMV0gJiZcbiAgICAgICAgICAgICAgICAgICAgZGF0YS5za2lwcGVkID09IHN0b3JlZERhdGFbMl0gJiZcbiAgICAgICAgICAgICAgICAgICAgZGF0YS50aW1lVGFrZW4gPT0gc3RvcmVkRGF0YVszXVxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHN0b3JlZERhdGEubGVuZ3RoID09IDcpIHtcbiAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgIGRhdGEuY29ycmVjdCA9PSBzdG9yZWREYXRhWzBdICYmXG4gICAgICAgICAgICAgICAgICAgIGRhdGEuaW5jb3JyZWN0ID09IHN0b3JlZERhdGFbMl0gJiZcbiAgICAgICAgICAgICAgICAgICAgZGF0YS5za2lwcGVkID09IHN0b3JlZERhdGFbNF0gJiZcbiAgICAgICAgICAgICAgICAgICAgZGF0YS50aW1lVGFrZW4gPT0gc3RvcmVkRGF0YVs2XVxuICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7IC8vIEluIHRoaXMgY2FzZSwgYmVjYXVzZSBsb2NhbCBzdG9yYWdlIGhhcyBtb3JlIGluZm8sIHdlIHdhbnQgdG8gdXNlIHRoYXQgaWYgaXQncyBjb25zaXN0ZW50XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgc3RvcmFnZURhdGUgPSBuZXcgRGF0ZShKU09OLnBhcnNlKHN0b3JhZ2VPYmpbMV0pLnRpbWVzdGFtcCk7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgLy8gZXJyb3Igd2hpbGUgcGFyc2luZzsgbGlrZWx5IGR1ZSB0byBiYWQgdmFsdWUgc3RvcmVkIGluIHN0b3JhZ2VcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGVyci5tZXNzYWdlKTtcbiAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMubG9jYWxTdG9yYWdlS2V5KCkpO1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIHNlcnZlckRhdGUgPSBuZXcgRGF0ZShkYXRhLnRpbWVzdGFtcCk7XG4gICAgICAgIGlmIChzZXJ2ZXJEYXRlIDwgc3RvcmFnZURhdGUpIHtcbiAgICAgICAgICAgIHRoaXMubG9nU2NvcmUoKTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBjaGVja0xvY2FsU3RvcmFnZSgpIHtcbiAgICAgICAgdmFyIGxlbiA9IGxvY2FsU3RvcmFnZS5sZW5ndGg7XG4gICAgICAgIGlmIChsZW4gPiAwKSB7XG4gICAgICAgICAgICBpZiAobG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5sb2NhbFN0b3JhZ2VLZXkoKSkgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnRha2VuID0gMTtcbiAgICAgICAgICAgICAgICB0aGlzLnJlc3RvcmVBbnN3ZXJzKFwiXCIpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLnRha2VuID0gMDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudGFrZW4gPSAwO1xuICAgICAgICB9XG4gICAgfVxuICAgIGFzeW5jIHJlc3RvcmVBbnN3ZXJzKGRhdGEpIHtcbiAgICAgICAgdGhpcy50YWtlbiA9IDE7XG4gICAgICAgIHZhciB0bXBBcnI7XG4gICAgICAgIGlmIChkYXRhID09PSBcIlwiKSB7XG4gICAgICAgICAgICBsZXQgZXJyb3IgPSBmYWxzZTtcbiAgICAgICAgICAgIGxldCBzdG9yYWdlT2JqO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBzdG9yYWdlT2JqID0gSlNPTi5wYXJzZShcbiAgICAgICAgICAgICAgICAgICAgbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5sb2NhbFN0b3JhZ2VLZXkoKSksXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB0bXBBcnIgPSBzdG9yYWdlT2JqLmFuc3dlcjtcbiAgICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgIC8vIGVycm9yIHdoaWxlIHBhcnNpbmc7IGxpa2VseSBkdWUgdG8gYmFkIHZhbHVlIHN0b3JlZCBpbiBzdG9yYWdlXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICAgIGBFcnJvciBwYXJzaW5nIHN0b3JlZCBUaW1lZCBkYXRhIGZvciAke3RoaXMuZGl2aWR9OiAke2Vyci5tZXNzYWdlfWAsXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICBlcnJvciA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoZXJyb3IgfHwgc3RvcmFnZU9iai50aW1lc3RhbXAgPCBlQm9va0NvbmZpZy50ZXJtU3RhcnREYXRlKSB7XG4gICAgICAgICAgICAgICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0odGhpcy5sb2NhbFN0b3JhZ2VLZXkoKSk7XG4gICAgICAgICAgICAgICAgdGhpcy50YWtlbiA9IDA7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gUGFyc2UgcmVzdWx0cyBmcm9tIHRoZSBkYXRhYmFzZVxuICAgICAgICAgICAgdG1wQXJyID0gW1xuICAgICAgICAgICAgICAgIHBhcnNlSW50KGRhdGEuY29ycmVjdCksXG4gICAgICAgICAgICAgICAgcGFyc2VJbnQoZGF0YS5pbmNvcnJlY3QpLFxuICAgICAgICAgICAgICAgIHBhcnNlSW50KGRhdGEuc2tpcHBlZCksXG4gICAgICAgICAgICAgICAgcGFyc2VJbnQoZGF0YS50aW1lX3Rha2VuKSxcbiAgICAgICAgICAgICAgICBkYXRhLnJlc2V0LFxuICAgICAgICAgICAgXTtcbiAgICAgICAgICAgIHRoaXMuc2V0TG9jYWxTdG9yYWdlKHRtcEFycik7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRtcEFyci5sZW5ndGggPT0gMSkge1xuICAgICAgICAgICAgLy8gRXhhbSB3YXMgcHJldmlvdXNseSByZXNldFxuICAgICAgICAgICAgdGhpcy5yZXNldCA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnRha2VuID0gMDtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAodG1wQXJyLmxlbmd0aCA9PSA0KSB7XG4gICAgICAgICAgICAvLyBBY2NpZGVudGFsIFJlbG9hZCBPUiBEYXRhYmFzZSBFbnRyeVxuICAgICAgICAgICAgdGhpcy5zY29yZSA9IHRtcEFyclswXTtcbiAgICAgICAgICAgIHRoaXMuaW5jb3JyZWN0ID0gdG1wQXJyWzFdO1xuICAgICAgICAgICAgdGhpcy5za2lwcGVkID0gdG1wQXJyWzJdO1xuICAgICAgICAgICAgdGhpcy50aW1lVGFrZW4gPSB0bXBBcnJbM107XG4gICAgICAgIH0gZWxzZSBpZiAodG1wQXJyLmxlbmd0aCA9PSA1KSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlID0gdG1wQXJyWzBdO1xuICAgICAgICAgICAgdGhpcy5pbmNvcnJlY3QgPSB0bXBBcnJbMV07XG4gICAgICAgICAgICB0aGlzLnNraXBwZWQgPSB0bXBBcnJbMl07XG4gICAgICAgICAgICB0aGlzLnRpbWVUYWtlbiA9IHRtcEFyclszXTtcbiAgICAgICAgfSBlbHNlIGlmICh0bXBBcnIubGVuZ3RoID09IDcpIHtcbiAgICAgICAgICAgIC8vIExvYWRlZCBDb21wbGV0ZWQgRXhhbVxuICAgICAgICAgICAgdGhpcy5zY29yZSA9IHRtcEFyclswXTtcbiAgICAgICAgICAgIHRoaXMuY29ycmVjdFN0ciA9IHRtcEFyclsxXTtcbiAgICAgICAgICAgIHRoaXMuaW5jb3JyZWN0ID0gdG1wQXJyWzJdO1xuICAgICAgICAgICAgdGhpcy5pbmNvcnJlY3RTdHIgPSB0bXBBcnJbM107XG4gICAgICAgICAgICB0aGlzLnNraXBwZWQgPSB0bXBBcnJbNF07XG4gICAgICAgICAgICB0aGlzLnNraXBwZWRTdHIgPSB0bXBBcnJbNV07XG4gICAgICAgICAgICB0aGlzLnRpbWVUYWtlbiA9IHRtcEFycls2XTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIFNldCBsb2NhbFN0b3JhZ2UgaW4gY2FzZSBvZiBcImFjY2lkZW50YWxcIiByZWxvYWRcbiAgICAgICAgICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgICAgICAgICAgdGhpcy5pbmNvcnJlY3QgPSAwO1xuICAgICAgICAgICAgdGhpcy5za2lwcGVkID0gdGhpcy5yZW5kZXJlZFF1ZXN0aW9uQXJyYXkubGVuZ3RoO1xuICAgICAgICAgICAgdGhpcy50aW1lVGFrZW4gPSAwO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnRha2VuKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5za2lwcGVkID09PSB0aGlzLnJlbmRlcmVkUXVlc3Rpb25BcnJheS5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNob3dGZWVkYmFjayA9IGZhbHNlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5oYW5kbGVQcmV2QXNzZXNzbWVudCgpO1xuICAgICAgICB9XG4gICAgICAgIGF3YWl0IHRoaXMucmVuZGVyVGltZWRRdWVzdGlvbigpO1xuICAgICAgICB0aGlzLmRpc3BsYXlTY29yZSgpO1xuICAgICAgICB0aGlzLnNob3dUaW1lKCk7XG4gICAgfVxuICAgIHNldExvY2FsU3RvcmFnZShwYXJzZWREYXRhKSB7XG4gICAgICAgIHZhciB0aW1lU3RhbXAgPSBuZXcgRGF0ZSgpO1xuICAgICAgICB2YXIgc3RvcmFnZU9iaiA9IHtcbiAgICAgICAgICAgIGFuc3dlcjogcGFyc2VkRGF0YSxcbiAgICAgICAgICAgIHRpbWVzdGFtcDogdGltZVN0YW1wLFxuICAgICAgICB9O1xuICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcbiAgICAgICAgICAgIHRoaXMubG9jYWxTdG9yYWdlS2V5KCksXG4gICAgICAgICAgICBKU09OLnN0cmluZ2lmeShzdG9yYWdlT2JqKSxcbiAgICAgICAgKTtcbiAgICB9XG4gICAgZGlzcGxheVNjb3JlKCkge1xuICAgICAgICAvLyBSZXZlYWwgdGhlIHNjb3JlLCBjbGVhcmluZyB0aGUgaW5pdGlhbCBoaWRkZW4gc3RhdGUgc28gdGhlIGVsZW1lbnRcbiAgICAgICAgLy8gaXNuJ3QgbGVmdCB3aXRoIGJvdGggdGltZWQtaGlkZGVuIGFuZCB0aW1lZC12aXNpYmxlICh3aGljaCBvbmx5XG4gICAgICAgIC8vIHdvcmtzIGJ5IENTUyBzb3VyY2Ugb3JkZXIpLlxuICAgICAgICB0aGlzLnNjb3JlRGl2LmNsYXNzTGlzdC5yZW1vdmUoXCJ0aW1lZC1oaWRkZW5cIik7XG4gICAgICAgIGlmICh0aGlzLnNob3dSZXN1bHRzKSB7XG4gICAgICAgICAgICAvLyBXaGljaCBxdWVzdGlvbnMgd2VyZSByaWdodCBvciB3cm9uZyBpcyBwZXItcXVlc3Rpb24gZmVlZGJhY2s6XG4gICAgICAgICAgICAvLyBsaXN0IGFuZCBoaWdobGlnaHQgdGhlbSBvbmx5IHdoZW4gZmVlZGJhY2sgaXMgb24uIE90aGVyd2lzZVxuICAgICAgICAgICAgLy8gc2hvdyBqdXN0IHRoZSB0b3RhbHMuXG4gICAgICAgICAgICBjb25zdCBsaXN0UXVlc3Rpb25zID1cbiAgICAgICAgICAgICAgICB0aGlzLnNob3dGZWVkYmFjayAmJlxuICAgICAgICAgICAgICAgICh0aGlzLmNvcnJlY3RTdHIubGVuZ3RoID4gMCB8fFxuICAgICAgICAgICAgICAgICAgICB0aGlzLmluY29ycmVjdFN0ci5sZW5ndGggPiAwIHx8XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2tpcHBlZFN0ci5sZW5ndGggPiAwKTtcbiAgICAgICAgICAgIGNvbnN0IHdoaWNoID0gKHN0cikgPT4gKGxpc3RRdWVzdGlvbnMgPyBgLiBRdWVzdGlvbnM6ICR7c3RyfWAgOiBcIlwiKTtcbiAgICAgICAgICAgIGNvbnN0IG51bVF1ZXN0aW9ucyA9IHRoaXMuc2NvcmUgKyB0aGlzLmluY29ycmVjdCArIHRoaXMuc2tpcHBlZDtcbiAgICAgICAgICAgIGNvbnN0IHBlcmNlbnRDb3JyZWN0ID0gKHRoaXMuc2NvcmUgLyBudW1RdWVzdGlvbnMpICogMTAwO1xuICAgICAgICAgICAgdGhpcy5zY29yZURpdi5pbm5lckhUTUwgPVxuICAgICAgICAgICAgICAgIGBOdW0gQ29ycmVjdDogJHt0aGlzLnNjb3JlfSR7d2hpY2godGhpcy5jb3JyZWN0U3RyKX08YnI+YCArXG4gICAgICAgICAgICAgICAgYE51bSBXcm9uZzogJHt0aGlzLmluY29ycmVjdH0ke3doaWNoKHRoaXMuaW5jb3JyZWN0U3RyKX08YnI+YCArXG4gICAgICAgICAgICAgICAgYE51bSBTa2lwcGVkOiAke3RoaXMuc2tpcHBlZH0ke3doaWNoKHRoaXMuc2tpcHBlZFN0cil9PGJyPmAgK1xuICAgICAgICAgICAgICAgIGBQZXJjZW50IENvcnJlY3Q6ICR7cGVyY2VudENvcnJlY3QudG9GaXhlZCgyKX0lYDtcbiAgICAgICAgICAgIHRoaXMuc2NvcmVEaXYuY2xhc3NMaXN0LmFkZChcInRpbWVkLXZpc2libGVcIik7XG4gICAgICAgICAgICBpZiAodGhpcy5zaG93RmVlZGJhY2spIHtcbiAgICAgICAgICAgICAgICB0aGlzLmhpZ2hsaWdodE51bWJlcmVkTGlzdCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zY29yZURpdi5pbm5lckhUTUwgPVxuICAgICAgICAgICAgICAgIFwiVGhhbmsgeW91IGZvciB0YWtpbmcgdGhlIGV4YW0uICBZb3VyIGFuc3dlcnMgaGF2ZSBiZWVuIHJlY29yZGVkLlwiO1xuICAgICAgICAgICAgdGhpcy5zY29yZURpdi5jbGFzc0xpc3QuYWRkKFwidGltZWQtdmlzaWJsZVwiKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBoaWdobGlnaHROdW1iZXJlZExpc3QoKSB7XG4gICAgICAgIHZhciBjb3JyZWN0Q291bnQgPSB0aGlzLmNvcnJlY3RTdHI7XG4gICAgICAgIHZhciBpbmNvcnJlY3RDb3VudCA9IHRoaXMuaW5jb3JyZWN0U3RyO1xuICAgICAgICB2YXIgc2tpcHBlZENvdW50ID0gdGhpcy5za2lwcGVkU3RyO1xuICAgICAgICBjb3JyZWN0Q291bnQgPSBjb3JyZWN0Q291bnQucmVwbGFjZSgvIC9nLCBcIlwiKS5zcGxpdChcIixcIik7XG4gICAgICAgIGluY29ycmVjdENvdW50ID0gaW5jb3JyZWN0Q291bnQucmVwbGFjZSgvIC9nLCBcIlwiKS5zcGxpdChcIixcIik7XG4gICAgICAgIHNraXBwZWRDb3VudCA9IHNraXBwZWRDb3VudC5yZXBsYWNlKC8gL2csIFwiXCIpLnNwbGl0KFwiLFwiKTtcbiAgICAgICAgdmFyIG51bWJlcmVkQnRucyA9IHRoaXMucU51bVdyYXBwZXJMaXN0XG4gICAgICAgICAgICA/IFsuLi50aGlzLnFOdW1XcmFwcGVyTGlzdC5jaGlsZHJlbl1cbiAgICAgICAgICAgIDogW107XG4gICAgICAgIGZvciAoY29uc3QgYnRuIG9mIG51bWJlcmVkQnRucykge1xuICAgICAgICAgICAgYnRuLmNsYXNzTGlzdC5yZW1vdmUoXCJhbnN3ZXJlZFwiKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBlbnRyaWVzIG1heSBiZSBcIk5vbmVcIiwgd2hvc2UgaW5kZXggcGFyc2VzIHRvIE5hTiBhbmQgbWFya3Mgbm90aGluZ1xuICAgICAgICBjb25zdCBtYXJrID0gKGVudHJpZXMsIGNscykgPT4ge1xuICAgICAgICAgICAgZm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnRuID0gbnVtYmVyZWRCdG5zW3BhcnNlSW50KGVudHJ5KSAtIDFdO1xuICAgICAgICAgICAgICAgIGlmIChidG4pIHtcbiAgICAgICAgICAgICAgICAgICAgYnRuLmNsYXNzTGlzdC5hZGQoY2xzKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICAgIG1hcmsoY29ycmVjdENvdW50LCBcImNvcnJlY3RDb3VudFwiKTtcbiAgICAgICAgbWFyayhpbmNvcnJlY3RDb3VudCwgXCJpbmNvcnJlY3RDb3VudFwiKTtcbiAgICAgICAgbWFyayhza2lwcGVkQ291bnQsIFwic2tpcHBlZENvdW50XCIpO1xuICAgICAgICB0aGlzLnVwZGF0ZVFOdW1MYWJlbHMoKTtcbiAgICB9XG59XG5cbi8vIFBhZ2UtbGV2ZWwgZWxlbWVudHMgdGhhdCBtYXkgbm90IGV4aXN0IG9uIGV2ZXJ5IHBhZ2UuXG5mdW5jdGlvbiBoaWRlRWxlbWVudChlbGVtZW50KSB7XG4gICAgaWYgKGVsZW1lbnQpIHtcbiAgICAgICAgZWxlbWVudC5jbGFzc0xpc3QuYWRkKFwidGltZWQtaGlkZGVuXCIpO1xuICAgIH1cbn1cblxuZnVuY3Rpb24gc2hvd0VsZW1lbnQoZWxlbWVudCkge1xuICAgIGlmIChlbGVtZW50KSB7XG4gICAgICAgIGVsZW1lbnQuY2xhc3NMaXN0LnJlbW92ZShcInRpbWVkLWhpZGRlblwiKTtcbiAgICB9XG59XG5cbi8qPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuPT09IEZ1bmN0aW9uIHRoYXQgY2FsbHMgdGhlIGNvbnN0cnVjdG9ycyBvbiBwYWdlIGxvYWQgPT09XG49PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJydW5lc3RvbmU6bG9naW4tY29tcGxldGVcIiwgZnVuY3Rpb24gKCkge1xuICAgIGZvciAobGV0IGVsZW1lbnQgb2YgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgXCJbZGF0YS1jb21wb25lbnQ9dGltZWRBc3Nlc3NtZW50XVwiLFxuICAgICkpIHtcbiAgICAgICAgd2luZG93LmNvbXBvbmVudE1hcFtlbGVtZW50LmlkXSA9IG5ldyBUaW1lZCh7XG4gICAgICAgICAgICBvcmlnOiBlbGVtZW50LFxuICAgICAgICAgICAgdXNlUnVuZXN0b25lU2VydmljZXM6IGVCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzLFxuICAgICAgICB9KTtcbiAgICB9XG59KTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==