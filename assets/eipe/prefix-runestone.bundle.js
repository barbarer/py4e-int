(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone"],{

/***/ 69041
/*!******************************!*\
  !*** ./ptxrs-bootstrap.less ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 45631
/*!**************************************************!*\
  !*** ./runestone/common/css/presenter_mode.less ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 75523
/*!***************************************************!*\
  !*** ./runestone/common/css/material-symbols.css ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 77427
/*!**************************************************!*\
  !*** ./runestone/common/css/user-highlights.css ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 67799
/*!**********************************************!*\
  !*** ./runestone/splice/js/spliceWrapper.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SpliceWrapper: () => (/* binding */ SpliceWrapper)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase.js */ 78673);

class SpliceWrapper extends _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor() {
        super();
        /**
         * Iframes the grading interface is currently displaying, mapped to the
         * saved state of the attempt being reviewed. See ``registerGraderFrame``.
         */
        this.graderFrames = new Map();
        this.initSplice();
    }
    /**
     * Tell the wrapper that ``frame`` is showing one student's attempt to an
     * instructor rather than being worked by its owner. While it is registered
     * ``SPLICE.getState`` is answered with ``state`` instead of whatever the
     * server has for the logged-in user -- which would be the *instructor's*
     * work -- and anything the activity reports back is dropped, so poking at
     * it while grading never writes to an answer table.
     */
    registerGraderFrame(frame, state) {
        this.graderFrames.set(frame, state);
    }
    unregisterGraderFrame(frame) {
        this.graderFrames.delete(frame);
    }
    handleGraderFrameMessage(event, state) {
        if (event.data.subject == "SPLICE.getState") {
            event.source.postMessage({
                message_id: event.data.message_id,
                subject: "SPLICE.getState.response",
                state: state,
            }, "*");
        }
        // Scores and events raised from a grader frame belong to nobody: the
        // instructor is looking at someone else's attempt, so we drop them.
    }
    initSplice() {
        // SPLICE Events
        window.addEventListener("message", async (event) => {
            var sourceIframe = this.sendingIframe(event);
            console.log(`SpliceWrapper: received message subject: ${event.data.subject} from iframe: ${sourceIframe ? sourceIframe.id : "unknown"}`);
            if (sourceIframe && this.graderFrames.has(sourceIframe)) {
                this.handleGraderFrameMessage(event, this.graderFrames.get(sourceIframe));
                return;
            }
            if (event.data.subject == "SPLICE.reportScoreAndState") {
                this.handleScoreAndState(event, sourceIframe);
            }
            else if (event.data.subject == "SPLICE.sendEvent") {
                this.handleSpliceEvent(event, sourceIframe);
            }
            else if (event.data.subject == "SPLICE.getState") {
                await this.handleGetState(event, sourceIframe);
            }
            else if (event.origin === "https://www.myopenmath.com" &&
                typeof event.data === "string" &&
                event.data.indexOf("lti.ext.imathas.result") != -1) {
                // proof of concept for My Open Math
                let msgdata = JSON.parse(event.data);
                let jwt = basicParseJwt(msgdata.jwt);
                console.log("Result received from frame " +
                    msgdata.frame_id +
                    " with score " +
                    jwt.score);
                // todo send score to server
                // does MOM have a way to get the state?
                // todo send state to server
            }
        });
    }
    getUniqueID(event, frame) {
        // Determine the unique identifier for this activity
        // The SPLICE protocol allows for two possibilities
        // 1. activity_id is the unique id as assigned by the provider
        // 2. activity_id is the iframe src url
        // if the activity_id is set there may also be another attribute called domain
        // On Runestone we will try to map the activity to the div_id of the enclosing RS component
        // if possible, otherwise we will use the activity_id or iframe src
        // If an interactive is included in an exercises this allows us to map the score
        // to the id the instructor used to assign the problem.
        if (frame) {
            let rsDiv = frame.closest("[data-component]");
            if (rsDiv) {
                return rsDiv.id;
            }
        }
        let location = event.data.activity_id;
        if (!location) {
            if (frame) {
                location = frame.src;
            }
            else {
                location = "unknown";
                console.error("Could not find iframe that sent the SPLICE event");
            }
        }
        return location;
    }
    handleScoreAndState(event, frame) {
        console.log("Got SPLICE.reportScoreAndState");
        console.log(event.data.activity_id);
        console.log(event.data.score);
        console.log(event.data.state);
        let location = this.getUniqueID(event, frame);
        this.logBookEvent({
            event: event.data.subject,
            div_id: location,
            act: `score: ${event.data.score}`,
            score: event.data.score,
            percent: event.data.score,
            correct: event.data.score == 1.0 ? true : false,
            answer: JSON.stringify(event.data.state),
        });
    }
    sendingIframe(event) {
        // determine the iframe that sent the event
        // you would think that event.source would be the iframe
        // but it is not and getting the location out of event.source
        // creates CORS issues.
        for (const f of document.getElementsByTagName("iframe")) {
            if (f.contentWindow === event.source)
                return f;
        }
        return undefined;
    }
    async getSavedState(location) {
        // fetch the state from the server
        try {
            const response = await fetch("/ns/assessment/results", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    div_id: location,
                    course: eBookConfig.course,
                    event: "SPLICE.getState",
                }),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.error("Error fetching SPLICE state:", error);
            return null;
        }
    }
    async handleGetState(event, frame) {
        console.log("Got SPLICE.getState");
        console.log(event.data.activity_id);
        console.log(event.data.state);
        // subject is SPLICE.getState.response
        let location = this.getUniqueID(event, frame);
        let res = await this.getSavedState(location);
        let state = res === null || res === void 0 ? void 0 : res.detail.answer;
        event.source.postMessage({
            message_id: event.data.message_id,
            subject: "SPLICE.getState.response",
            state: state,
        }, "*");
    }
    handleSpliceEvent(event, frame) {
        // handle generic SPLICE events, such as logged clicks
        // or other events.  SPLICE does not require that we do
        // anything with them, but in keeping with our tradition
        // we will save them to the useinfo table in the database
        // in case they prove to be useful for research later
        console.log("Got SPLICE.sendEvent");
        console.log(event.data.activity_id);
        console.log(event.data.name);
        let location = this.getUniqueID(event, frame);
        this.logBookEvent({
            event: event.data.subject,
            div_id: location,
            act: event.data.name || "unknown",
        });
    }
    // these stubs are not implemented, but are required by the RunestoneBase class
    checkLocalStorage() { }
    setLocalStorage() { }
    restoreAnswers() { }
    disableInteraction() { }
}
function basicParseJwt(token) {
    var base64Url = token.split(".")[1];
    var base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    var jsonPayload = decodeURIComponent(window
        .atob(base64)
        .split("")
        .map(function (c) {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
    })
        .join(""));
    return JSON.parse(jsonPayload);
}


/***/ },

/***/ 54480
/*!***********************************************!*\
  !*** ./runestone/common/js/assignment-nav.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addReadingList: () => (/* binding */ addReadingList)
/* harmony export */ });
// ---------------------------------------------------------------------------
// Reading-assignment navigation
//
// When a student opens a reading assignment, the assignment page stores it in
// localStorage as ``currentAssignmentInfo_<course>``. Book pages then show
// where the student is in the assignment:
//
//   Active assignment: [Ch 15 reading]
//   Page 3 of 7, [Back to page 2 of 7: ...]            (top of page)
//   ...
//   Active assignment: [Ch 15 reading]
//   [Continue to page 4 of 7: ...]                     (bottom of page)
//
// or, on a page that is not one of the readings, a notice with a link to
// leave the assignment.
// ---------------------------------------------------------------------------

function assignmentStorageKey() {
    return `currentAssignmentInfo_${eBookConfig.course}`;
}

function forgetAssignment() {
    localStorage.removeItem(assignmentStorageKey());
}

function paragraph(text = "") {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
}

function link(href, text) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    return a;
}

/** True when any activity on this page is one of the assignment's questions. */
function pageHasAssignedActivity(questions) {
    let pageExercises = Object.keys(window.componentMap || {});
    if (pageExercises.length == 0) {
        pageExercises = Array.from(
            document.querySelectorAll("[data-component]"),
            (el) => el.id,
        );
    }
    return pageExercises.some((ex) => questions.includes(ex));
}

function addReadingList() {
    const assignment_info_string = localStorage.getItem(assignmentStorageKey());
    if (!assignment_info_string || !eBookConfig.readings) {
        return;
    }
    const assignment_info = JSON.parse(assignment_info_string);
    const reading_names = assignment_info.readingNames;

    const active = document.createElement("div");
    active.textContent = "Active assignment: ";
    active.append(
        link(
            `/assignment/student/doAssignment?assignment_id=${assignment_info.id}`,
            assignment_info.name,
        ),
    );

    const exit_link = link(window.location.pathname, " Exit Assignment");
    exit_link.addEventListener("click", forgetAssignment);

    // Readings are named by the last two path parts (chapter/page.html), or
    // in a PreTeXt book, where every page sits in one directory, by the last.
    const cur_path_parts = window.location.pathname.split("/");
    let name = cur_path_parts.slice(-2).join("/");
    const ptxbook = document.body.classList.contains("pretext");
    let endLop = 2;
    if (ptxbook) {
        eBookConfig.readings = eBookConfig.readings.map((r) =>
            r.split("/").pop(),
        );
        name = name.split("/").pop();
        endLop = 1;
    }
    const readingUrl = (reading) =>
        [
            ...cur_path_parts.slice(0, cur_path_parts.length - endLop),
            reading,
        ].join("/");

    const position = eBookConfig.readings.indexOf(name);
    const num_readings = eBookConfig.readings.length;

    // Top of the page. Built first: the bottom reuses `active` itself, so
    // these copies must be taken before it is changed.
    let fst = active.cloneNode(true);
    if (position > 0) {
        const txt = paragraph(`Page ${position + 1} of ${num_readings}, `);
        txt.append(
            link(
                readingUrl(eBookConfig.readings[position - 1]),
                `Back to page ${position} of ${num_readings}: ${reading_names[position - 1]}.`,
            ),
        );
        fst.append(txt);
    } else if (position == 0) {
        fst.append(paragraph(`Page 1 of ${num_readings}.`));
    } else {
        // This isn't a reading page in the assignment; it may still have
        // activities that are assigned.
        const txt = paragraph(
            pageHasAssignedActivity(assignment_info.questions)
                ? "This page has activities assigned to the current assignment."
                : "Notice: this page is not part of the assignment.",
        );
        txt.append(exit_link);
        fst.append(txt);
    }

    // Bottom of the page.
    let snd;
    if (position == num_readings - 1) {
        // no more readings
        snd = active;
        snd.append(
            paragraph(
                `Page ${num_readings} of ${num_readings}: ${reading_names[position]}`,
            ),
        );
    } else if (position >= 0) {
        snd = active;
        const txt = paragraph();
        txt.append(
            link(
                readingUrl(eBookConfig.readings[position + 1]),
                `Continue to page ${position + 2} of ${num_readings}: ${reading_names[position + 1]}`,
            ),
        );
        snd.append(txt);
    } else {
        snd = active.cloneNode(true);
        const txt = paragraph(
            "Notice: this page is not part of the assignment. To remove this warning click ",
        );
        const exit_clone = exit_link.cloneNode(true);
        exit_clone.addEventListener("click", forgetAssignment);
        txt.append(exit_clone);
        snd.append(txt);
    }

    const top = document.createElement("div");
    top.className = "ptx-runestone-container";
    fst.className = "runestone assignment-nav top-assignment-nav";
    top.append(fst);

    const bottom = document.createElement("div");
    bottom.className = "ptx-runestone-container";
    snd.className = "runestone assignment-nav bottom-assignment-nav";
    bottom.append(snd);

    if (ptxbook) {
        const content = document.getElementById("ptx-content");
        if (content) {
            content.insertBefore(top, content.firstChild);
        }
        const pc = document.getElementById("scprogresscontainer");
        if (pc) {
            pc.style.marginBottom = "20px";
            pc.appendChild(bottom);
        }
        return;
    }
    const mainContent = document.getElementById("main-content");
    if (mainContent) {
        mainContent.insertBefore(top, mainContent.firstChild);
        mainContent.appendChild(bottom);
    }
}


/***/ },

/***/ 83057
/*!******************************************!*\
  !*** ./runestone/common/js/bookfuncs.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ebook_config_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ebook-config.js */ 81978);
/* harmony import */ var _console_capture_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./console-capture.js */ 58971);
/* harmony import */ var _page_progress_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page-progress.js */ 992);
/* harmony import */ var _assignment_nav_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./assignment-nav.js */ 54480);
/* harmony import */ var _studyclues_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./studyclues.js */ 20376);
/* harmony import */ var _donation_ads_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./donation-ads.js */ 17348);
/* harmony import */ var _user_menu_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./user-menu.js */ 57592);
/**
 *
 * User: bmiller
 * Original: 2011-04-20
 * Date: 2019-06-14
 * Time: 2:01 PM
 * This change marks the beginning of version 4.0 of the runestone components
 * Login/logout is no longer handled through javascript but rather server side.
 * Many of the components depend on the runestone:login event so we will keep that
 * for now to keep the churn fairly minimal.
 */

/*

 Copyright (C) 2011  Brad Miller  bonelake@gmail.com

 This program is free software: you can redistribute it and/or modify
 it under the terms of the GNU General Public License as published by
 the Free Software Foundation, either version 3 of the License, or
 (at your option) any later version.

 This program is distributed in the hope that it will be useful,
 but WITHOUT ANY WARRANTY; without even the implied warranty of
 MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 GNU General Public License for more details.

 You should have received a copy of the GNU General Public License
 along with this program.  If not, see <http://www.gnu.org/licenses/>.

 */

// Page setup for every Runestone page: login state, navbar, the progress bar,
// the reading-assignment banner, donation appeals, and the signal that lets
// components load. The pieces live in their own modules; this one wires them
// to the page's lifecycle events.
//
// ebook-config.js must stay first: it applies the server's eBookConfig values
// when evaluated, before any other module reads eBookConfig. console-capture.js
// comes next so it buffers as much of the page's console output as it can.








function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
}

/** True when the RS_info cookie already records this browser's timezone. */
function timezoneCookieMatches(data) {
    let RS_info = getCookie("RS_info");
    if (!RS_info) {
        return false;
    }
    try {
        let cleaned = RS_info.replace(/\\054/g, ","); // handle octal comma encoding
        let info = JSON.parse(decodeURIComponent(cleaned));
        info = JSON.parse(decodeURIComponent(info));
        if (
            info.timezone === data.timezone &&
            info.tz_offset === data.timezoneoffset
        ) {
            console.log(
                "Timezone cookie matches, not sending timezone to server",
            );
            return true;
        }
    } catch (e) {
        console.error(
            "Error parsing RS_info cookie, sending timezone to server",
        );
    }
    return false;
}

/**
 * Tell the server this browser's timezone, unless the RS_info cookie shows it
 * already knows. The server answers by setting that cookie.
 */
async function syncTimezone() {
    let data = {
        timezoneoffset: new Date().getTimezoneOffset() / 60,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
    if (timezoneCookieMatches(data)) {
        return;
    }
    let request = new Request(
        `${eBookConfig.new_server_prefix}/logger/set_tz_offset`,
        {
            method: "POST",
            body: JSON.stringify(data),
            headers: new Headers({
                "Content-type": "application/json; charset=utf-8",
                Accept: "application/json",
            }),
        },
    );
    try {
        let response = await fetch(request);
        if (!response.ok) {
            console.error(`Failed to set timezone! ${response.statusText}`);
        }
        await response.json();
    } catch (e) {
        console.error(`Error setting timezone ${e}`);
    }
}

// PTX generated pages may have stale HTML. Forcibly re-render the content
// of the progress container. Any logic that modifies the progress container
// should be done after this point, or it will be overwritten.
function resetProgressContainer() {
    const scprogresscontainer = document.getElementById("scprogresscontainer");
    if (scprogresscontainer)
        scprogresscontainer.innerHTML = `
            <div id="scprogress-activity-count">
                You have attempted <span id="scprogresstotal"></span> of
                <span id="scprogressposs"></span> activities on this page.
            </div>
            <div id="subchapterprogress" aria-label="Page progress"></div>
        `;
}

function addCourseNotStartedWarning() {
    const ptxContent = document.getElementById("ptx-content");
    if (!ptxContent) {
        return;
    }
    const warningContainer = document.createElement("div");
    warningContainer.className = "ptx-runestone-container";
    const warningDiv = document.createElement("div");
    warningDiv.className = "course-not-started-warning alert alert-danger";
    warningDiv.textContent = (0,_page_progress_js__WEBPACK_IMPORTED_MODULE_2__.courseNotStartedMessage)();
    warningContainer.appendChild(warningDiv);
    ptxContent.insertBefore(warningContainer, ptxContent.firstChild);
}

function setupLoggedInPage() {
    if (!eBookConfig.isInstructor) {
        document.getElementById("ip_dropdown_link")?.remove();
        document.getElementById("inst_peer_link")?.remove();
    }
    document.dispatchEvent(new Event("runestone:login"));
    (0,_assignment_nav_js__WEBPACK_IMPORTED_MODULE_3__.addReadingList)();
    if (!(0,_page_progress_js__WEBPACK_IMPORTED_MODULE_2__.isCourseStarted)()) {
        addCourseNotStartedWarning();
    }
    ;(0,_studyclues_js__WEBPACK_IMPORTED_MODULE_4__.maybeAddStudyCluesWidget)();
    return `username: ${eBookConfig.username}`;
}

function setupLoggedOutPage() {
    document.dispatchEvent(new Event("runestone:logout"));
    let bw = document.getElementById("browsing_warning");
    if (bw) {
        bw.innerHTML =
            "<p class='navbar_message'>Saving and Logging are Disabled</p>";
    }
    let aw = document.getElementById("ad_warning");
    if (aw) {
        aw.innerHTML =
            "<p class='navbar_message'>🚫 Log-in to Remove <a href='/admin/legal/ads'>Ads!</a> 🚫 &nbsp;</p>";
    }
    return "Not logged in";
}

async function handlePageSetup() {
    if (eBookConfig.useRunestoneServices) {
        await syncTimezone();
    }
    resetProgressContainer();

    console.log(`This page served by ${eBookConfig.served_by}`);
    const mess = eBookConfig.isLoggedIn
        ? setupLoggedInPage()
        : setupLoggedOutPage();
    document.querySelectorAll(".loggedinuser").forEach((el) => {
        el.innerHTML = mess;
    });

    (0,_page_progress_js__WEBPACK_IMPORTED_MODULE_2__.initPageProgress)(eBookConfig.activities);
    notifyRunestoneComponents();
}

function setupNavbarLoggedIn() {
    const profileLink = document.getElementById("profilelink");
    if (profileLink) profileLink.style.removeProperty("display");
    const passwordLink = document.getElementById("passwordlink");
    if (passwordLink) passwordLink.style.removeProperty("display");
    const registerLink = document.getElementById("registerlink");
    if (registerLink) registerLink.style.display = "none";
    document.querySelectorAll("li.loginout").forEach((el) => {
        el.innerHTML = '<a href="/admin/auth/logout">Log Out</a>';
    });
}
document.addEventListener("runestone:login", setupNavbarLoggedIn);

function setupNavbarLoggedOut() {
    if (!eBookConfig.useRunestoneServices) {
        return;
    }
    console.log("setup navbar for logged out");
    const registerLink = document.getElementById("registerlink");
    if (registerLink) registerLink.style.removeProperty("display");
    for (const id of [
        "profilelink",
        "passwordlink",
        "ip_dropdown_link",
        "inst_peer_link",
    ]) {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    }
    document.querySelectorAll("li.loginout").forEach((el) => {
        el.innerHTML =
            '<a href="' + eBookConfig.app + '/default/user/login">Login</a>';
    });
    document.querySelectorAll(".footer").forEach((el) => {
        el.innerHTML = "user not logged in";
    });
}
document.addEventListener("runestone:logout", setupNavbarLoggedOut);

function notifyRunestoneComponents() {
    // Runestone components wait until login process is over to load components because of storage issues. This triggers the `dynamic import machinery`, which then sends the login complete signal when this and all dynamic imports are finished.
    console.log("triggering runestone:pre-login-complete");
    document.dispatchEvent(new Event("runestone:pre-login-complete"));
}

// initialize stuff
document.addEventListener("DOMContentLoaded", function () {
    if (eBookConfig) {
        handlePageSetup();
        (0,_donation_ads_js__WEBPACK_IMPORTED_MODULE_5__.placeAdCopy)();
    } else {
        if (typeof eBookConfig === "undefined") {
            console.log(
                "eBookConfig is not defined.  This page must not be set up for Runestone",
            );
        }
    }
});

// The user menu is registered on window, so it is built after the page setup
// listener above (on document) has run.
window.addEventListener("DOMContentLoaded", _user_menu_js__WEBPACK_IMPORTED_MODULE_6__.buildUserMenu);

// The `mode=browsing` query string has to survive navigation between book
// pages. It must go before any #anchor: the server ignores everything after
// the #, like a comment.
function propagateBrowsingMode() {
    if (!location.href.includes("mode=browsing")) {
        return;
    }
    let queryString = "?mode=browsing";
    document.querySelectorAll("a").forEach((link) => {
        let anchorText = "";
        if (
            link.href.includes("books/published") &&
            !link.href.includes("?mode=browsing")
        ) {
            if (link.href.includes("#")) {
                let aPoint = link.href.indexOf("#");
                anchorText = link.href.substring(aPoint);
                link.href = link.href.substring(0, aPoint);
            }
            link.href = link.href.includes("?")
                ? link.href + queryString.replace("?", "&") + anchorText
                : link.href + queryString + anchorText;
        }
    });
}

window.addEventListener("load", function () {
    // add the video play button overlay image
    document.querySelectorAll(".video-play-overlay").forEach(function (el) {
        el.style.backgroundImage =
            "url('{{pathto('_static/play_overlay_icon.png', 1)}}')";
    });

    // This function is needed to allow the dropdown search bar to work;
    // The default behaviour is that the dropdown menu closes when something in
    // it (like the search bar) is clicked
    document
        .querySelectorAll(".dropdown input, .dropdown label")
        .forEach(function (el) {
            el.addEventListener("click", function (e) {
                e.stopPropagation();
            });
        });

    propagateBrowsingMode();
});


/***/ },

/***/ 58971
/*!************************************************!*\
  !*** ./runestone/common/js/console-capture.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RS_CONSOLE_LOG_KEY: () => (/* binding */ RS_CONSOLE_LOG_KEY),
/* harmony export */   rsGetConsoleLog: () => (/* binding */ rsGetConsoleLog),
/* harmony export */   rsPersistConsoleLog: () => (/* binding */ rsPersistConsoleLog)
/* harmony export */ });
// ---------------------------------------------------------------------------
// Console capture for problem reports
//
// The browser gives page scripts no way to read what is already in the devtools
// console, so we buffer console output ourselves from the moment this module is
// evaluated.  The buffer is written through to sessionStorage (debounced, and
// again on pagehide) so the "Report a Problem" form can always read it back
// into a hidden field, letting recent log output and uncaught errors ride along
// with the report.  We can't rely on stashing it only when the Problem Report
// link is clicked: a beforeunload "Leave site?" prompt (e.g. from timed exams)
// can get in the way of that.
//
// The key is read back by components/rsptx/templates/admin/problem_report.html.
// ---------------------------------------------------------------------------
const RS_CONSOLE_LOG_KEY = "rs_console_log";
const RS_LOG_BUFFER_MAX = 200;
const RS_LOG_PERSIST_DELAY_MS = 500;
const rsConsoleBuffer = [];
let rsPersistTimer = null;

/** Recent buffered console output, newest last, as a single string. */
function rsGetConsoleLog() {
    return rsConsoleBuffer.join("\n");
}

/** Write the buffer to sessionStorage now, cancelling any pending write. */
function rsPersistConsoleLog() {
    if (rsPersistTimer) {
        clearTimeout(rsPersistTimer);
        rsPersistTimer = null;
    }
    try {
        sessionStorage.setItem(RS_CONSOLE_LOG_KEY, rsGetConsoleLog());
    } catch (e) {
        // sessionStorage may be unavailable (e.g. private mode) or full; the
        // report form simply won't be prefilled with the log.
    }
}

function rsSchedulePersist() {
    if (!rsPersistTimer) {
        rsPersistTimer = setTimeout(
            rsPersistConsoleLog,
            RS_LOG_PERSIST_DELAY_MS,
        );
    }
}

function rsFormatLogArg(arg) {
    if (typeof arg === "string") return arg;
    if (arg instanceof Error) return `${arg.name}: ${arg.message}`;
    try {
        return JSON.stringify(arg);
    } catch (e) {
        return String(arg);
    }
}

function rsRecordLog(level, args) {
    try {
        const line = `[${level}] ${Array.from(args).map(rsFormatLogArg).join(" ")}`;
        rsConsoleBuffer.push(line);
        if (rsConsoleBuffer.length > RS_LOG_BUFFER_MAX) rsConsoleBuffer.shift();
        rsSchedulePersist();
    } catch (e) {
        // Never let log capture throw and break the page.
    }
}

(function installConsoleCapture() {
    if (window.__rsConsoleCaptureInstalled) return;
    window.__rsConsoleCaptureInstalled = true;
    for (const level of ["log", "info", "warn", "error"]) {
        const orig = console[level] ? console[level].bind(console) : null;
        console[level] = function (...args) {
            rsRecordLog(level, args);
            if (orig) orig(...args);
        };
    }
    // console.log() never sees uncaught errors or rejected promises, so listen
    // for those directly.
    window.addEventListener("error", (e) => {
        if (e.message) {
            rsRecordLog("uncaught", [
                `${e.message} @ ${e.filename || "?"}:${e.lineno || "?"}`,
            ]);
        }
    });
    window.addEventListener("unhandledrejection", (e) => {
        rsRecordLog("promise", [rsFormatLogArg(e.reason)]);
    });
    // Catch anything logged inside the debounce window before we navigate away.
    window.addEventListener("pagehide", rsPersistConsoleLog);
})();


/***/ },

/***/ 34089
/*!****************************************!*\
  !*** ./runestone/common/js/domutil.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   animate: () => (/* binding */ animate),
/* harmony export */   escapeHtml: () => (/* binding */ escapeHtml),
/* harmony export */   getDataValue: () => (/* binding */ getDataValue),
/* harmony export */   outerHeight: () => (/* binding */ outerHeight),
/* harmony export */   outerWidth: () => (/* binding */ outerWidth),
/* harmony export */   toggleDisplay: () => (/* binding */ toggleDisplay)
/* harmony export */ });
/* ***********************************
 * |docname| - small DOM helpers
 * ***********************************
 * Helpers that replace common jQuery idioms as components are migrated to
 * plain DOM APIs.
 */

const rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/;

/**
 * Read a data-* attribute with the same type coercion jQuery's .data()
 * performed: "true"/"false"/"null" become their JS values, numeric strings
 * become numbers, JSON-looking strings are parsed, everything else is
 * returned as a string. Returns undefined when the attribute is absent.
 *
 * @param {Element} element
 * @param {string} name - the part of the attribute name after "data-"
 */
function getDataValue(element, name) {
    const data = element.getAttribute(`data-${name}`);
    if (data === null) {
        return undefined;
    }
    if (data === "true") return true;
    if (data === "false") return false;
    if (data === "null") return null;
    // Only convert to a number if it doesn't change the string.
    if (data === +data + "") return +data;
    if (rbrace.test(data)) {
        try {
            return JSON.parse(data);
        } catch (e) {
            return data;
        }
    }
    return data;
}

/**
 * Show or hide an element by toggling inline display, like jQuery's .toggle().
 */
function toggleDisplay(element) {
    if (!element) return;
    if (isHidden(element)) {
        element.style.display = "";
        if (isHidden(element)) {
            element.style.display = "block";
        }
    } else {
        element.style.display = "none";
    }
}

function isHidden(element) {
    if (element.style.display === "none") return true;
    const win = element.ownerDocument.defaultView;
    return win.getComputedStyle(element).display === "none";
}

/**
 * Width of an element including margins, like jQuery's .outerWidth(true).
 */
function outerWidth(element) {
    const style = getComputedStyle(element);
    return (
        element.getBoundingClientRect().width +
        (parseFloat(style.marginLeft) || 0) +
        (parseFloat(style.marginRight) || 0)
    );
}

/**
 * Height of an element including margins, like jQuery's .outerHeight(true).
 */
function outerHeight(element) {
    const style = getComputedStyle(element);
    return (
        element.getBoundingClientRect().height +
        (parseFloat(style.marginTop) || 0) +
        (parseFloat(style.marginBottom) || 0)
    );
}

// Properties that take a bare number rather than a px length.
const unitless = new Set(["opacity", "zIndex", "fontWeight"]);

const kebab = /-([a-z])/g;
const camelCase = (name) => name.replace(kebab, (m, c) => c.toUpperCase());

function parseColor(value) {
    if (!value) return null;
    let m = value.match(/^#([0-9a-f]{3})$/i);
    if (m) {
        return [...m[1]].map((c) => parseInt(c + c, 16));
    }
    m = value.match(/^#([0-9a-f]{6})$/i);
    if (m) {
        return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
    }
    m = value.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) {
        return [+m[1], +m[2], +m[3]];
    }
    return null;
}

/**
 * A requestAnimationFrame tween covering the subset of jQuery's .animate()
 * the components use: numeric CSS properties (px, or bare for opacity-like
 * properties) and colors, plus start/progress/complete callbacks. progress
 * receives the 0..1 fraction as its second argument, matching the jQuery
 * callback shape used by existing callers.
 */
function animate(element, properties, options = {}) {
    const duration = options.duration ?? 400;
    const computed = getComputedStyle(element);
    const tweens = [];
    for (const [name, target] of Object.entries(properties)) {
        const prop = camelCase(name);
        if (typeof target === "number") {
            const from = parseFloat(computed[prop]) || 0;
            const unit = unitless.has(prop) ? "" : "px";
            tweens.push((p) => {
                element.style[prop] = from + (target - from) * p + unit;
            });
        } else {
            const fromColor = parseColor(computed[prop]);
            const toColor = parseColor(target);
            if (fromColor && toColor) {
                tweens.push((p) => {
                    const mixed = fromColor.map((f, i) =>
                        Math.round(f + (toColor[i] - f) * p),
                    );
                    element.style[prop] = `rgb(${mixed.join(", ")})`;
                });
            } else {
                // Not interpolatable; just apply the final value at the end.
                tweens.push((p) => {
                    if (p === 1) element.style[prop] = target;
                });
            }
        }
    }
    if (options.start) options.start();
    const t0 = performance.now();
    function step(now) {
        const p = Math.min(1, (now - t0) / duration);
        for (const tween of tweens) tween(p);
        if (options.progress) options.progress(null, p, null);
        if (p < 1) {
            requestAnimationFrame(step);
        } else if (options.complete) {
            options.complete();
        }
    }
    requestAnimationFrame(step);
}

/**
 * Escape a value for interpolation into an HTML string. Use this (or
 * textContent) for anything a user or the server may have supplied --
 * student answers, names, filenames, program output.
 *
 * @param {*} str - converted with String(); null/undefined become ""
 * @returns {string}
 */
function escapeHtml(str) {
    if (str === null || str === undefined) {
        return "";
    }
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/'/g, "&#x27;")
        .replace(/"/g, "&quot;");
}


/***/ },

/***/ 17348
/*!*********************************************!*\
  !*** ./runestone/common/js/donation-ads.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AD_DISMISSED_KEY: () => (/* binding */ AD_DISMISSED_KEY),
/* harmony export */   AD_DISMISS_MS: () => (/* binding */ AD_DISMISS_MS),
/* harmony export */   AD_LAST_PAGEVIEW_KEY: () => (/* binding */ AD_LAST_PAGEVIEW_KEY),
/* harmony export */   AD_VISIT_GAP_MS: () => (/* binding */ AD_VISIT_GAP_MS),
/* harmony export */   BANNER_COPY: () => (/* binding */ BANNER_COPY),
/* harmony export */   MIN_TERM_STUDENTS: () => (/* binding */ MIN_TERM_STUDENTS),
/* harmony export */   adRecentlyDismissed: () => (/* binding */ adRecentlyDismissed),
/* harmony export */   adVisitInProgress: () => (/* binding */ adVisitInProgress),
/* harmony export */   describeStudentCount: () => (/* binding */ describeStudentCount),
/* harmony export */   fetchTermStudents: () => (/* binding */ fetchTermStudents),
/* harmony export */   placeAdBanner: () => (/* binding */ placeAdBanner),
/* harmony export */   placeAdCopy: () => (/* binding */ placeAdCopy),
/* harmony export */   resolveBannerCopy: () => (/* binding */ resolveBannerCopy)
/* harmony export */ });
// ---------------------------------------------------------------------------
// Donation appeals
//
// PreTeXt books get a dismissible banner across the top of the page; Sphinx
// books (and any page without a PreTeXt masthead or navbar) get the older
// inline appeal after a random component. ``placeAdCopy`` picks between them.
// ---------------------------------------------------------------------------

// The original two appeals, still used for the inline ad (pages with no PreTeXt
// masthead or navbar). Sphinx books carry the same copy in their own layout
// template as ``ad=1`` and ``ad=2``.
const LEGACY_AD_COPY = [
    "Runestone Academy can only continue if we get support from individuals like you. As a student you are well aware of the high cost of textbooks.  Our mission is to provide great books to you for free, but we ask that you consider a $10 donation, more if you can or less if $10 is a burden.",
    "Making great stuff takes time and $$.  If you appreciate the book you are reading now and want to keep quality materials free for other students please consider a donation to Runestone Academy. We ask that you consider a $10 donation, but if you can give more thats great, if $10 is too much for your budget we would be happy with whatever you can afford as a show of support.",
];

// The PreTeXt banner rotates between these at random. Each has its own ``ad``
// number, starting after the legacy ones, so donate-page visits in the access
// logs can be credited to the copy that sent them. The term-students appeal
// needs a live count from the book server; ``headline`` is a function of it.
const BANNER_COPY = [
    {
        ad: 3,
        headline: "This book is free, and we want to keep it that way.",
        body: "Runestone Academy is a 501(c)(3) nonprofit supported by readers like you. If this book is helping you, a $10 gift keeps it free for the next student.",
        button: "Donate $10",
    },
    {
        ad: 4,
        needsTermStudents: true,
        headline: ({ count, since }) =>
            `${describeStudentCount(count)} students have started using Runestone books since ${since}.`,
        body: "We don't charge for them, and we never will. If Runestone is helping you, a tax-deductible gift helps keep it that way.",
        button: "Chip in",
    },
    {
        ad: 5,
        headline: "Free textbooks aren't free to make.",
        body: "If this book is helping you, please consider a tax-deductible $10 gift to Runestone Academy. Any amount helps.",
        button: "Donate",
    },
];

// Early in a term (and on a dev server) the count is too small to impress, so
// the banner uses one of the other appeals instead.
const MIN_TERM_STUDENTS = 1000;

/**
 * Round down to two significant figures so the banner reads "More than
 * 48,000" rather than a suspiciously precise 48,213, and never overstates.
 */
function describeStudentCount(count) {
    const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(count)) - 1);
    const rounded = Math.floor(count / magnitude) * magnitude;
    const shown = rounded.toLocaleString("en-US");
    return rounded < count ? `More than ${shown}` : shown;
}

/**
 * Fetch the number of students who joined since the term began, formatted for
 * the headline, or null when it is unavailable or too small to use.
 */
async function fetchTermStudents() {
    try {
        const response = await fetch(
            `${eBookConfig.new_server_prefix}/books/term_students`,
        );
        if (!response.ok) {
            return null;
        }
        const { count, since } = await response.json();
        if (!(count >= MIN_TERM_STUDENTS) || !since) {
            return null;
        }
        // ``since`` is a bare date; format it in UTC so a reader west of
        // Greenwich does not see "July 31" for August 1.
        const sinceText = new Date(`${since}T00:00:00Z`).toLocaleDateString(
            "en-US",
            { month: "long", day: "numeric", timeZone: "UTC" },
        );
        return { count, since: sinceText };
    } catch (e) {
        console.error("Failed to fetch term students:", e);
        return null;
    }
}

/**
 * Resolve ``BANNER_COPY[index]`` to plain strings. If the term-students appeal
 * cannot get its count, fall back to the next appeal that needs nothing.
 */
async function resolveBannerCopy(index) {
    const copy = BANNER_COPY[index];
    if (!copy.needsTermStudents) {
        return copy;
    }
    const stats = await fetchTermStudents();
    if (stats) {
        return { ...copy, headline: copy.headline(stats) };
    }
    return BANNER_COPY[(index + 1) % BANNER_COPY.length];
}

// When a reader closes the PreTeXt top-of-page banner we leave them alone for
// two days, on every book, by remembering when they did it.
const AD_DISMISSED_KEY = "rs_ad_dismissed_at";
const AD_DISMISS_MS = 48 * 60 * 60 * 1000;

function adRecentlyDismissed(now = Date.now()) {
    let dismissedAt;
    try {
        dismissedAt = Number(localStorage.getItem(AD_DISMISSED_KEY));
    } catch (e) {
        return false;
    }
    // A timestamp from the future (the clock was moved back) must not
    // silence the banner for however long that gap is.
    return (
        dismissedAt > 0 &&
        dismissedAt <= now &&
        now - dismissedAt < AD_DISMISS_MS
    );
}

// Even undismissed, the banner appears only on the first page of a visit, not
// on every page a student loads while working through a chapter. A visit ends
// after 30 minutes without a page view (the usual analytics definition); the
// clock lives in localStorage rather than sessionStorage so that opening a
// chapter in a new tab does not count as a new visit.
const AD_LAST_PAGEVIEW_KEY = "rs_ad_last_pageview";
const AD_VISIT_GAP_MS = 30 * 60 * 1000;

/**
 * Record this page view and report whether it continues a visit already under
 * way. Every page view extends the visit, including ones where the banner was
 * held back for a dismissal, so a dismissal that expires mid-visit waits for
 * the next visit instead of popping up between pages.
 */
function adVisitInProgress(now = Date.now()) {
    let lastPageview;
    try {
        lastPageview = Number(localStorage.getItem(AD_LAST_PAGEVIEW_KEY));
        localStorage.setItem(AD_LAST_PAGEVIEW_KEY, String(now));
    } catch (e) {
        return false;
    }
    return (
        lastPageview > 0 &&
        lastPageview <= now &&
        now - lastPageview < AD_VISIT_GAP_MS
    );
}

function dismissAd(banner) {
    try {
        localStorage.setItem(AD_DISMISSED_KEY, String(Date.now()));
    } catch (e) {
        // Storage blocked: the banner still closes, it just comes back on
        // the next page.
    }
    banner.remove();
}

function shouldShowAd() {
    return (
        (typeof showAd !== "undefined" && showAd) ||
        eBookConfig.course_attrs?.showAd
    );
}

/**
 * PreTeXt books get a dismissible banner across the top of the page, above the
 * masthead and navbar, instead of an ad dropped into the middle of the
 * reading. Authors objected to the interruption.
 */
async function placeAdBanner(
    topOfPage,
    index = Math.floor(Math.random() * BANNER_COPY.length),
) {
    if (document.getElementById("rs-ad-banner")) {
        return null;
    }
    // Always record the page view, even when a dismissal is holding the
    // banner back, so the visit clock stays current.
    const continuingVisit = adVisitInProgress();
    if (continuingVisit || adRecentlyDismissed()) {
        return null;
    }
    const copy = await resolveBannerCopy(index);
    // Another call may have placed a banner while we waited on the count.
    if (document.getElementById("rs-ad-banner")) {
        return null;
    }
    const banner = document.createElement("aside");
    banner.id = "rs-ad-banner";
    banner.className = "adbanner";
    banner.setAttribute("aria-label", "Support Runestone Academy");
    banner.innerHTML = `
        <div class="adbanner-text">
            <strong>${copy.headline}</strong>
            <p>${copy.body}</p>
        </div>
        <div class="adbanner-donate">
            <a href="/admin/auth/donate?ad=${copy.ad}">${copy.button}</a>
        </div>
        <button type="button" class="adbanner-close"
            aria-label="Dismiss for 48 hours" title="Dismiss for 48 hours">&times;</button>`;
    banner
        .querySelector(".adbanner-close")
        .addEventListener("click", () => dismissAd(banner));
    topOfPage.before(banner);
    return banner;
}

// Sphinx books (and any page without a PreTeXt masthead or navbar) keep the
// old behavior: the appeal appears after a randomly chosen component.
function placeInlineAd() {
    let adNum = Math.floor(Math.random() * LEGACY_AD_COPY.length) + 1;
    let adTemplate = LEGACY_AD_COPY.map(
        (text, i) => `
         <aside id="adcopy_${i + 1}" class="adcopy" style="display: none;">
           <strong>Before you keep reading...</strong>
           <p>${text}
           </p>
           <div class="donate${"ab"[i]}">
           <a href="/admin/auth/donate?ad=${i + 1}">Support Runestone Academy Today</a>
           </div>
         </aside>`,
    ).join("");
    if (!document.getElementById("adcopy_1")) {
        document.body.insertAdjacentHTML("beforeend", adTemplate);
    }
    let adBlock = document.getElementById(`adcopy_${adNum}`);
    let rsElements = document.querySelectorAll(".runestone");
    if (rsElements.length > 0) {
        let randomIndex = Math.floor(Math.random() * rsElements.length);
        rsElements[randomIndex].after(adBlock);
        // find the a tag within the ad block and change the href from /runestone/default/donate to /admin/auth/donate
        const aTag = adBlock.querySelector("a");
        if (aTag && aTag.href.includes("/runestone/default/donate")) {
            aTag.href = aTag.href.replace(
                "/runestone/default/donate",
                "/admin/auth/donate",
            );
        }
        adBlock.style.display = "block";
    }
}

/** Show a donation appeal, if this course or page asks for one. */
function placeAdCopy() {
    // EiPE bundle: no donation appeal inside an iframe question.
    if (window.parent !== window || !shouldShowAd()) {
        return;
    }
    let topOfPage =
        document.getElementById("ptx-masthead") ||
        document.getElementById("ptx-navbar");
    if (topOfPage) {
        placeAdBanner(topOfPage);
    } else {
        placeInlineAd();
    }
}


/***/ },

/***/ 81978
/*!*********************************************!*\
  !*** ./runestone/common/js/ebook-config.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   applyEbookConfigOverride: () => (/* binding */ applyEbookConfigOverride)
/* harmony export */ });
// ---------------------------------------------------------------------------
// Server-supplied eBookConfig values (issue #1392)
//
// A PreTeXt page served by a Runestone server sets ``ebook_config_override``
// right after the book template's own eBookConfig assignments.  The server is
// the authority for those values (course, user, activities, ...), so they win
// over whatever the template wrote.  This runs when the module is evaluated;
// bookfuncs.js imports it first so it happens before anything reads
// eBookConfig.
// ---------------------------------------------------------------------------
function applyEbookConfigOverride() {
    const override = window.ebook_config_override;
    if (override && typeof override === "object") {
        window.eBookConfig = Object.assign(window.eBookConfig || {}, override);
    }
}
applyEbookConfigOverride();


/***/ },

/***/ 992
/*!**********************************************!*\
  !*** ./runestone/common/js/page-progress.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NON_CONTENT_PAGES: () => (/* binding */ NON_CONTENT_PAGES),
/* harmony export */   PageProgressBar: () => (/* binding */ PageProgressBar),
/* harmony export */   countActivitiesInPage: () => (/* binding */ countActivitiesInPage),
/* harmony export */   courseNotStartedMessage: () => (/* binding */ courseNotStartedMessage),
/* harmony export */   initPageProgress: () => (/* binding */ initPageProgress),
/* harmony export */   isCourseStarted: () => (/* binding */ isCourseStarted),
/* harmony export */   isNonContentPage: () => (/* binding */ isNonContentPage),
/* harmony export */   isSubchapterPage: () => (/* binding */ isSubchapterPage),
/* harmony export */   pageProgressTracker: () => (/* binding */ pageProgressTracker)
/* harmony export */ });
// ---------------------------------------------------------------------------
// Page progress bar
//
// The "You have attempted N of M activities on this page" bar, which pages it
// appears on, and the reading score sent when a reading assignment's page is
// complete. runestonebase.js calls ``pageProgressTracker.updateProgress`` as
// activities are answered.
// ---------------------------------------------------------------------------

// Navigation and reference pages rather than content: they carry no activities,
// so they get no progress bar, no completion button and no highlighting. Keep
// this as the single list -- it used to be spelled out separately in
// user-highlights.js and the sphinx progress template, and the copies had
// drifted apart (genindex.html was missing here, which left a progress bar on
// the Book Index page).
const NON_CONTENT_PAGES = [
    "index.html",
    "genindex.html",
    "toctree.html",
    "toc.html",
    "navhelp.html",
    "assignments.html",
    "Exercises.html",
    "search.html",
];

function isCourseStarted() {
    let startDate = eBookConfig.termStartDate; // format is "2026-09-22"
    if (!startDate) {
        return false;
    }
    let today = new Date();
    let start = new Date(startDate);
    return today >= start;
}

function courseNotStartedMessage() {
    const formattedDate = new Date(
        eBookConfig.termStartDate,
    ).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
    return (
        "Course has not started yet. Progress will be tracked starting on " +
        formattedDate
    );
}

/** True when pathname names one of the NON_CONTENT_PAGES. */
function isNonContentPage(pathname = window.location.pathname) {
    let page = pathname.split("/").pop().toLowerCase();
    return NON_CONTENT_PAGES.some((p) => p.toLowerCase() === page);
}

/**
 * True when pathname is a book page the server keeps reading progress for:
 * a subchapter. The interactives also load on assignment pages, and a
 * PreTeXt book's root, part, chapter, introduction and front matter pages
 * are not subchapters either; asking the progress endpoints about any of
 * them only earns a 422.
 */
function isSubchapterPage(
    pathname = window.location.pathname,
    activities = window.eBookConfig?.activities,
) {
    if (!pathname.includes("/books/published/") || isNonContentPage(pathname)) {
        return false;
    }
    // serve_page sends the chapter it found for the page, null when the page
    // is not a subchapter. Pages rendered by an older server don't send it.
    return (
        !(activities && "page_chapter" in activities) ||
        !!activities.page_chapter
    );
}

/**
 * Build the activity dictionary for the progress bar by scanning the page.
 *
 * This is the fallback used when the server did not send activity counts --
 * i.e. when nobody is logged in and the page is being browsed.  The keys are
 * the div_ids that ``updateProgress`` increments, so they have to be the ids of
 * the elements carrying ``data-component``.  Those are not always the first
 * child of the ``.runestone`` wrapper: PreTeXt, for instance, emits an
 * ``exercise-statement`` div ahead of the component for multiple choice
 * questions.  Keying off the first child in that case gave every such question
 * on the page the same empty key, so eight exercises counted as one.
 *
 * @param {ParentNode} root - where to look; defaults to the whole document.
 * @returns {Object} activity ids mapped to 0, plus the ``page`` pseudo-activity.
 */
function countActivitiesInPage(root = document) {
    let activities = { page: 0 };
    root.querySelectorAll(".runestone").forEach(function (e, index) {
        // A component may be the wrapper itself or somewhere inside it. Nested
        // parts of a component (mchoice answers, feedback) also carry
        // data-component, but querySelector returns the outermost match first.
        let component = e.matches("[data-component]")
            ? e
            : e.querySelector("[data-component]");
        let id = component?.id || e.firstElementChild?.id;
        // Without an id we cannot match this activity to a completion event,
        // but it is still one activity: give it a key of its own so it is not
        // folded together with every other unidentified one on the page.
        activities[id || `unidentified-activity-${index}`] = 0;
    });
    return activities;
}

/** The page's "Mark as Completed" button, if it has not been clicked yet. */
function unmarkedCompletionButton() {
    const cb = document.getElementById("completionButton");
    if (cb && cb.textContent?.toLowerCase() === "mark as completed") {
        return cb;
    }
    return null;
}

class PageProgressBar {
    constructor(actDict) {
        this.possible = 0;
        // The page itself counts as one item and is attempted as soon as it is
        // opened. That is what lets a page with no activities on it still be
        // completed.
        this.total = 1;
        // page_chapter rides along for isSubchapterPage; it is not an
        // activity. Copy rather than delete so that check still sees it.
        if (actDict && "page_chapter" in actDict) {
            actDict = { ...actDict };
            delete actDict.page_chapter;
        }
        if (actDict && "assignment_spec" in actDict) {
            this.assignment_spec = actDict.assignment_spec;
            delete actDict.assignment_spec;
        }
        if (actDict && Object.keys(actDict).length > 0) {
            this.activities = actDict;
        } else {
            this.activities = countActivitiesInPage();
        }
        // Both dicts are expected to carry a `page` entry for the page itself:
        // countActivitiesInPage() adds one, and the server sends the page's own
        // question row under that key. Older servers keyed that row by its
        // question name instead, which made the page look like an extra
        // activity; nothing we can do about that here, but keep the fallback so
        // a server that sends no page entry at all still lines up.
        if (!("page" in this.activities)) {
            this.activities.page = 1;
        }
        this.calculateProgress();
        // Hide the progress bar on navigation pages, which have no activities.
        if (isNonContentPage()) {
            const scprogresscontainer = document.getElementById(
                "scprogresscontainer",
            );
            if (scprogresscontainer) scprogresscontainer.style.display = "none";
        }
        this.renderProgress();
    }

    calculateProgress() {
        for (let k in this.activities) {
            if (k !== undefined) {
                this.possible++;
                if (this.activities[k] > 0) {
                    this.total++;
                }
            }
        }
    }

    get activitiesAttempted() {
        return Math.max(this.total, 0);
    }

    get activitiesPossible() {
        return Math.max(this.possible, 0);
    }

    get percentComplete() {
        return (100 * this.total) / this.possible;
    }

    /** Write the attempted/possible counts beside the bar. */
    renderCounts() {
        const scprogresstotal = document.getElementById("scprogresstotal");
        if (scprogresstotal)
            scprogresstotal.textContent = this.activitiesAttempted;
        const scprogressposs = document.getElementById("scprogressposs");
        if (scprogressposs)
            scprogressposs.textContent = this.activitiesPossible;
    }

    renderProgress() {
        const value = this.percentComplete;
        this.renderCounts();
        let progressText = document.getElementById("scprogress-activity-count");
        // Warn if course not started
        if (progressText && !isCourseStarted()) {
            progressText.appendChild(
                document.createTextNode(courseNotStartedMessage()),
            );
        }
        // Replace #subchapterprogress div with a native <progress> element if not already done
        let subchapterprogress = document.getElementById("subchapterprogress");
        if (subchapterprogress && subchapterprogress.tagName !== "PROGRESS") {
            const progressElem = document.createElement("progress");
            progressElem.id = "subchapterprogress";
            progressElem.max = 100;
            progressElem.value = value;
            // Copy over any classes from the old div
            progressElem.className = subchapterprogress.className;
            subchapterprogress.replaceWith(progressElem);
            subchapterprogress = progressElem;
        } else if (subchapterprogress) {
            subchapterprogress.max = 100;
            subchapterprogress.value = value;
        }
        if (this.assignment_spec) {
            this.sendReadingScoreIfAlreadyComplete();
        }
        if (!eBookConfig.isLoggedIn && subchapterprogress) {
            subchapterprogress.classList.add("loggedout");
        }
    }

    /**
     * If the user has completed all activities, send the reading score.
     * This handles the case where there are no activities on the page or
     * where the user completed activities on the assignment page and now
     * is viewing the reading page.
     */
    sendReadingScoreIfAlreadyComplete() {
        // activities_required counts activities the reader completes, so
        // compare against activitiesAttempted rather than total -- total
        // includes the page itself, which used to send the reading score
        // one activity early.
        let completeActivities = this.activitiesAttempted;
        let requiredActivities = this.assignment_spec.activities_required;
        if (requiredActivities === null || requiredActivities === undefined) {
            // Nothing specific is required on this page, so opening it is
            // enough. Record how many activities are here for the check in
            // updateProgress().
            requiredActivities = 0;
            this.assignment_spec.activities_required = this.activitiesPossible;
        }
        if (completeActivities >= requiredActivities) {
            this.sendCompletedReadingScore().then(() => {
                console.log("Reading score sent for page");
                // wait a tick then mark the page complete
                // this is needed to let the progress bar update before marking complete
                setTimeout(() => {
                    unmarkedCompletionButton()?.click();
                }, 500);
            });
        }
    }

    updateProgress(div_id) {
        this.activities[div_id]++;
        // Only update the progress bar on the first interaction with an object.
        if (this.activities[div_id] !== 1) {
            return;
        }
        this.total++;
        const val = this.percentComplete;
        this.renderCounts();
        const subchapterprogress =
            document.getElementById("subchapterprogress");
        if (subchapterprogress && subchapterprogress.tagName === "PROGRESS") {
            subchapterprogress.value = val;
        }
        if (
            this.assignment_spec &&
            this.assignment_spec.activities_required !== null &&
            this.activitiesAttempted >= this.assignment_spec.activities_required
        ) {
            console.log("Required activities completed");
            this.sendCompletedReadingScore().then(() => {
                console.log("Reading score sent");
            });
        }
        if (val == 100.0) {
            const cb = unmarkedCompletionButton();
            if (cb && typeof cb.click === "function") {
                cb.click();
            }
        }
    }

    async sendCompletedReadingScore() {
        let request = new Request(
            `${eBookConfig.new_server_prefix}/logger/update_reading_score`,
            {
                method: "POST",
                body: JSON.stringify({ ...this.assignment_spec }),
                headers: new Headers({
                    "Content-type": "application/json; charset=utf-8",
                    Accept: "application/json",
                }),
            },
        );
        try {
            let response = await fetch(request);
            if (!response.ok) {
                console.error(
                    `Failed to send reading score! ${response.statusText}`,
                );
            }
            await response.json();
        } catch (e) {
            console.error(`Error sending reading score ${e}`);
        }
    }
}

// The page's tracker, replaced by initPageProgress() once the page is set up.
// Until then it is a plain object, which callers check for.
let pageProgressTracker = {};

/** Create the progress bar for this page from the server's activity counts. */
function initPageProgress(activities) {
    pageProgressTracker = new PageProgressBar(activities);
    return pageProgressTracker;
}


/***/ },

/***/ 19695
/*!***********************************************!*\
  !*** ./runestone/common/js/presenter_mode.js ***!
  \***********************************************/
() {

// Instructor-only "Code Presenter" view for Sphinx book pages: hides the
// prose and steps through the interactive exercises one at a time.

var codeExercises = []; // Array of top-level .runestone exercise divs
var presentModeInitialized = false;

// Elements a presenter wants to keep on screen.
const KEEP_VISIBLE =
    "h1, .presentation-title, .btn-presenter, .runestone, .runestone *, section, .pre, code";

function sectionContent() {
    return [...document.querySelectorAll("section *")].filter(
        (el) => !el.matches(KEEP_VISIBLE),
    );
}

function presentToggle() {
    if (!presentModeInitialized) {
        presentModeSetup();
        presentModeInitialized = true;
    }
    let bod = document.body;
    let presentClass = "present";
    let fullHeightClass = "full-height";
    let bottomClass = "bottom";
    if (bod.classList.contains(presentClass)) {
        for (const el of sectionContent()) {
            el.classList.remove("hidden"); //show everything
        }
        document
            .getElementById("completionButton")
            ?.classList.remove("hidden");
        bod.classList.remove(presentClass);
        for (const el of document.querySelectorAll("." + fullHeightClass)) {
            el.classList.remove(fullHeightClass);
        }
        for (const el of document.querySelectorAll("." + bottomClass)) {
            el.classList.remove(bottomClass);
        }
        localStorage.setItem("presentMode", "text");
        for (const exercise of codeExercises) {
            exercise.classList.remove("hidden");
        }
    } else {
        for (const el of sectionContent()) {
            el.classList.add("hidden"); // hide extraneous stuff
        }
        document.getElementById("completionButton")?.classList.add("hidden");
        bod.classList.add(presentClass);
        bod.classList.add(fullHeightClass);
        document.documentElement.classList.add(fullHeightClass);
        for (const el of document.querySelectorAll("section .runestone")) {
            el.classList.add(fullHeightClass);
        }
        for (const el of document.querySelectorAll(".ac-caption")) {
            el.classList.add(bottomClass);
        }
        localStorage.setItem("presentMode", presentClass);
        activateExercise();
    }
}

function presentModeSetup() {
    // moved this out of configure

    // this still leaves some things semi-messed up when you exit presenter mode.
    // but instructors will probably just learn to refresh the page.
    for (const component of document.querySelectorAll(
        "[data-childcomponent]",
    )) {
        component.classList.add("runestone");
        const parentDiv = component.parentElement?.closest("div");
        if (parentDiv && !parentDiv.matches("section")) {
            parentDiv.classList.add("runestone");
            parentDiv.style.maxWidth = "none";
        }
        const parts = component.querySelectorAll(".ac_code_div, .ac_output");
        if (parts.length) {
            const block = document.createElement("div");
            block.className = "ac-block";
            block.style.width = "100%";
            parts[0].before(block);
            for (const part of parts) {
                block.appendChild(part);
            }
        }
    }

    for (const img of document.querySelectorAll("section img")) {
        const wrapper = document.createElement("div");
        wrapper.className = "runestone";
        img.replaceWith(wrapper);
        wrapper.appendChild(img);
    }
    // top-level exercises only: skip .runestone nested inside another
    codeExercises = [...document.querySelectorAll(".runestone")].filter(
        (el) => !el.parentElement.closest(".runestone"),
    );
    for (const heading of document.querySelectorAll("h1")) {
        heading.insertAdjacentHTML(
            "beforebegin",
            "<div class='presentation-title'> \
        <button class='prev-exercise btn-presenter btn-grey-outline' onclick='prevExercise()'>Back</button> \
        <button class='next-exercise btn-presenter btn-grey-solid' onclick='nextExercise()'>Next</button> \
      </div>",
        );
    }
}

function getActiveExercise() {
    return codeExercises.filter((el) => el.classList.contains("active"));
}

function activateExercise(index) {
    if (typeof index == "undefined") {
        index = 0;
    }

    if (codeExercises.length) {
        for (const el of getActiveExercise()) {
            el.classList.remove("active");
        }
        const active = codeExercises[index];
        active.classList.add("active");
        active.classList.remove("hidden");
        for (const el of codeExercises) {
            if (el !== active) {
                el.classList.add("hidden");
            }
        }
    }
}

window.nextExercise = function () {
    let active = getActiveExercise()[0];
    let nextIndex = codeExercises.indexOf(active) + 1;
    if (nextIndex < codeExercises.length) {
        activateExercise(nextIndex);
    }
};

window.prevExercise = function () {
    let active = getActiveExercise()[0];
    let prevIndex = codeExercises.indexOf(active) - 1;
    if (prevIndex >= 0) {
        activateExercise(prevIndex);
    }
};

function configure() {
    let rightNav = document.querySelector(".navbar-right");
    if (!rightNav) {
        return;
    }
    rightNav.insertAdjacentHTML(
        "afterbegin",
        "<li class='dropdown view-toggle'> \
      <label>View: \
        <select class='mode-select'> \
          <option value='text'>Textbook</option> \
          <option value='present'>Code Presenter</option> \
        </select> \
      </label> \
    </li>",
    );

    document
        .querySelector(".mode-select")
        .addEventListener("change", presentToggle);
}

document.addEventListener("runestone:login-complete", function () {
    // if user is instructor, enable presenter mode
    if (eBookConfig.isInstructor) {
        configure();
    }
});


/***/ },

/***/ 38073
/*!******************************************************!*\
  !*** ./runestone/common/js/pretext-iframe-resize.js ***!
  \******************************************************/
() {

// Used for experimental custom runestone components implemented inside
// iframes. This script should automatically request that the iframe get
// resized to fit the content and update when content does.

// It will not install if the page is not inside an iframe, or if the page does not have a
// wrapper element with the attribute data-pretext-frame-resize="lti.frameResize".
// The wrapper element should be the outermost element of the interactive's -if.html page.

// PreTeXt's parent page loads lti_iframe_resizer.js. It identifies the
// sending iframe by contentWindow and expects a height in pixels.
function installPretextIframeResize() {
    if (window.parent === window) return;

    // PreTeXt marks the content wrapper on an interactive's -if.html page.
    const wrapper = document.querySelector(
        '[data-pretext-frame-resize="lti.frameResize"]',
    );
    if (!wrapper) return;
    // The generated aspect ratio reserves space before the component renders.
    // Once JS runs, use the component's actual height instead.
    wrapper.style.aspectRatio = "auto";

    let pending = false;
    let lastHeight = -1;
    const reportHeight = () => {
        pending = false;
        const height = Math.ceil(
            wrapper.getBoundingClientRect().bottom + window.scrollY,
        );
        if (height === lastHeight) return;
        lastHeight = height;
        window.parent.postMessage(
            { subject: "lti.frameResize", height },
            window.location.origin === "null" ? "*" : window.location.origin,
        );
    };
    const scheduleReport = () => {
        if (pending) return;
        pending = true;
        window.requestAnimationFrame(reportHeight);
    };

    // Runestone renders asynchronously, and later actions may change height.
    // Observe content rather than the viewport that the parent resizes.
    if (window.ResizeObserver) {
        new ResizeObserver(scheduleReport).observe(wrapper, {
            box: "border-box",
        });
    }
    scheduleReport();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installPretextIframeResize, {
        once: true,
    });
} else {
    installPretextIframeResize();
}


/***/ },

/***/ 19359
/*!****************************************!*\
  !*** ./runestone/common/js/pretext.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./runestonebase.js */ 78673);
/*
    Support functions for PreTeXt books running on Runestone

*/



function setupPTXEvents() {
    let rb = new _runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"]();
    // log an event when a knowl is opened.
    document.querySelectorAll("[data-knowl]").forEach((el) => {
        el.addEventListener("click", function () {
            let div_id = el.getAttribute("data-knowl");
            rb.logBookEvent({ event: "knowl", act: "click", div_id: div_id });
        });
    });
    let born_hidden = document.querySelectorAll("details.born-hidden-knowl");
    born_hidden.forEach((el) => {
        // log an event when a knowl is opened that was born hidden
        el.addEventListener("toggle", function () {
            if (el.open) {
                let div_id = el.id;
                rb.logBookEvent({
                    event: "knowl",
                    act: "open",
                    div_id: div_id,
                });
            }
        });
    });
    // log an event when a sage cell is evaluated
    document.querySelectorAll(".sagecell_evalButton").forEach((btn) => {
        btn.addEventListener("click", function () {
            let container = btn.closest(".ptx-sagecell");
            let codeInput = container
                ? container.querySelector(".sagecell_input")
                : null;
            let code = codeInput ? codeInput.textContent : "";
            let div_id = container ? container.id : null;
            if (!div_id) {
                console.warn(
                    "Could not find container or div_id for sagecell button",
                );
                return;
            }

            rb.logBookEvent({ event: "sage", act: "run", div_id: div_id });
        });
    });
    if (typeof eBookConfig !== "undefined" && !eBookConfig.isInstructor) {
        document.querySelectorAll(".commentary").forEach((el) => {
            el.style.display = "none";
        });
    }
}

window.addEventListener("load", function () {
    console.log("setting up pretext");
    setupPTXEvents();
    let wrap = document.getElementById("primary-navbar-sticky-wrapper");
    if (wrap) {
        wrap.style.overflow = "visible";
    }
});


/***/ },

/***/ 98098
/*!************************************************!*\
  !*** ./runestone/common/js/renderComponent.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createTimedComponent: () => (/* binding */ createTimedComponent),
/* harmony export */   renderOneComponent: () => (/* binding */ renderOneComponent),
/* harmony export */   renderRunestoneComponent: () => (/* binding */ renderRunestoneComponent)
/* harmony export */ });
/* harmony import */ var _webpack_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../webpack.index.js */ 80184);
/* harmony import */ var _domutil_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./domutil.js */ 34089);



async function renderRunestoneComponent(
    componentSrc,
    whereDiv,
    moreOpts,
) {
    /**
     *  The easy part is adding the componentSrc to the existing div.
     *  The tedious part is calling the right functions to turn the
     *  source into the actual component.
     */
    let target = document.getElementById(whereDiv);
    if (!target) {
        return;
    }
    if (!componentSrc) {
        target.innerHTML = `<p>Sorry, no source is available for preview.</p>`;
        return;
    }
    let patt = /..\/_images/g;
    componentSrc = componentSrc.replace(
        patt,
        `${eBookConfig.app}/books/published/${eBookConfig.basecourse}/_images`,
    );
    target.innerHTML = componentSrc;

    if (typeof window.componentMap === "undefined") {
        window.componentMap = {};
    }

    let componentElement = target.querySelector("[data-component]");
    let componentKind = componentElement?.dataset.component;
    // Import the JavaScript for this component before proceeding.
    await (0,_webpack_index_js__WEBPACK_IMPORTED_MODULE_0__.runestone_import)(componentKind);
    let opt = {};
    opt.orig = componentElement;
    if (opt.orig) {
        opt.lang = (0,_domutil_js__WEBPACK_IMPORTED_MODULE_1__.getDataValue)(opt.orig, "lang");
        opt.useRunestoneServices = true;
        opt.graderactive = false;
        opt.python3 = true;
        if (typeof moreOpts !== "undefined") {
            for (let key in moreOpts) {
                opt[key] = moreOpts[key];
            }
        }
    }

    if (typeof component_factory === "undefined") {
        alert("Error:  Missing the component factory!");
    } else {
        if (!window.component_factory[componentKind] && !target.innerHTML) {
            target.innerHTML = `<p>Preview not available for ${componentKind}</p>`;
        } else {
            let res = window.component_factory[componentKind](opt);
            if (componentKind === "activecode") {
                if (moreOpts.multiGrader) {
                    window.componentMap[
                        `${moreOpts.gradingContainer} ${res.divid}`
                    ] = res;
                } else {
                    window.componentMap[res.divid] = res;
                }
            }
        }
    }
}

function createTimedComponent(componentSrc, moreOpts) {
    /* The important distinction is that the component does not really need to be rendered
    into the page, in fact, due to the async nature of getting the source the list of questions
    is made and the original html is replaced by the look of the exam.
    */

    let patt = /..\/_images/g;
    componentSrc = componentSrc.replace(
        patt,
        `${eBookConfig.app}/books/published/${eBookConfig.basecourse}/_images`,
    );

    let parsed = document.createElement("div");
    parsed.innerHTML = componentSrc;
    let componentElement = parsed.querySelector("[data-component]");
    let componentKind = componentElement?.dataset.component;
    let origId = componentElement?.getAttribute("id");

    // Double check -- if the component source is not in the DOM, then briefly add it
    // and call the constructor.
    if (!document.getElementById(origId)) {
        let hdiv = document.createElement("div");
        hdiv.style.display = "none";
        hdiv.innerHTML = componentSrc;
        document.body.appendChild(hdiv);
    }

    let ret;
    let opts = {
        orig: document.getElementById(origId),
        timed: true,
    };
    if (typeof moreOpts !== "undefined") {
        for (let key in moreOpts) {
            opts[key] = moreOpts[key];
        }
    }

    if (componentKind in window.component_factory) {
        ret = window.component_factory[componentKind](opts);
    }

    let rdict = {};
    rdict.question = ret;
    return rdict;
}

// For integration with the React overhault of Pretext
// 1. Disable the automatic instantiation at the end of each component.js
// 2. react will search for all ".runestone" and will call this function for each of them.
async function renderOneComponent(rsDiv) {
    // Find the actual component inside the runestone component.
    let component = rsDiv.querySelector("[data-component]");
    if (component == null) {
        console.log(
            "Render was called for a component, but now [data-component] attribute is present. This may mean the component has already been rendered.",
        );
        return;
    }
    let componentKind = component.dataset.component;
    await (0,_webpack_index_js__WEBPACK_IMPORTED_MODULE_0__.runestone_import)(componentKind);
    if (!rsDiv.closest("[data-component=timedAssessment]")) {
        // If this element exists within a timed component, don't render it here
        try {
            let divid = component.id;
            window.componentMap[divid] = window.component_factory[
                componentKind
            ]({
                orig: component,
                useRunestoneServices: eBookConfig.useRunestoneServices,
            });
        } catch (err) {
            console.log(`Error rendering ${componentKind} Problem ${component.id}
                         Details: ${err}`);
        }
    }
}


/***/ },

/***/ 78673
/*!**********************************************!*\
  !*** ./runestone/common/js/runestonebase.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RunestoneBase)
/* harmony export */ });
/* harmony import */ var _page_progress_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-progress.js */ 992);
/* harmony import */ var _domutil_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./domutil.js */ 34089);
/* ********************************
 * |docname| - Runestone Base Class
 * ********************************
 * All runestone components should inherit from RunestoneBase. In addition all runestone components should do the following things:
 *
 * 1.   Ensure that they are wrapped in a div with the class runestone
 * 2.   Write their source AND their generated html to the database if the database is configured
 * 3.   Properly save and restore their answers using the checkServer mechanism in this base class. Each component must provide an implementation of:
 *
 *      -    checkLocalStorage
 *      -    setLocalStorage
 *      -    restoreAnswers
 *      -    disableInteraction
 *
 * 4.   provide a Selenium based unit test
 */



//import "./../styles/runestone.css";

var NO_DECORATE = [
    "parsonsMove",
    "showeval",
    "video",
    "poll",
    "view_toggle",
    "dashboard",
    "selectquestion",
    "codelens",
    "peer",
];
class RunestoneBase {
    constructor(opts) {
        this.component_ready_promise = new Promise(
            (resolve) => (this._component_ready_resolve_fn = resolve),
        );
        this.optional = false;
        if (typeof window.allComponents === "undefined") {
            window.allComponents = [];
        }
        window.allComponents.push(this);
        if (opts) {
            this.sid = opts.sid;
            this.graderactive = opts.graderactive;
            this.showfeedback = true;
            if (opts.timed) {
                this.isTimed = true;
            }
            if (opts.enforceDeadline) {
                this.deadline = opts.deadline;
            }
            this.optional = this.parseBooleanAttribute(
                opts.orig,
                "data-optional",
            );
            if (opts.selector_id) {
                this.selector_id = opts.selector_id;
            }
            if (typeof opts.assessmentTaken !== "undefined") {
                this.assessmentTaken = opts.assessmentTaken;
            } else {
                // default to true as this opt is only provided from a timedAssessment
                this.assessmentTaken = true;
            }
            // This is for the selectquestion points
            // If a selectquestion is part of a timed exam it will get
            // the timedWrapper options.
            if (typeof opts.timedWrapper !== "undefined") {
                this.timedWrapper = opts.timedWrapper;
            } else {
                // However sometimes selectquestions
                // are used in regular assignments.  The hacky way to detect this
                // is to look for doAssignment in the URL and then grab
                // the assignment name from the heading.
                if (location.href.indexOf("doAssignment") >= 0) {
                    this.timedWrapper =
                        document.querySelector("h1#assignment_name")
                            ?.textContent || "";
                } else {
                    this.timedWrapper = null;
                }
            }
            if (opts.orig && (0,_domutil_js__WEBPACK_IMPORTED_MODULE_1__.getDataValue)(opts.orig, "question_label")) {
                this.question_label = (0,_domutil_js__WEBPACK_IMPORTED_MODULE_1__.getDataValue)(opts.orig, "question_label");
            }
            this.is_toggle =  true ? opts.is_toggle : 0;
            this.is_select =  true ? opts.is_select : 0;
        }
        if (opts && typeof opts.preamble !== "undefined") {
            this.preamble = opts.preamble;
            let y = document.createElement("div");
            y.classList.add("hidden-content");
            y.classList.add("process-math");
            y.innerHTML = "\\(" + this.preamble + "\\)";
            // This is a hack to get the preamble into the DOM so that MathJax can process it.
            opts.orig.appendChild(y);
            y.id = "ltx_preamble";
            y.style.display = "none";
            // queueMathJax typesets this before the component's own math.
            this.preambleDiv = y;
        }

        this.jsonHeaders = new Headers({
            "Content-type": "application/json; charset=utf-8",
            Accept: "application/json",
        });
    }

    // Helper for parsing boolean data-* attributes
    // Unset/"false"/"no" means false, anything else, including empty string means true
    parseBooleanAttribute(element, attributeName) {
        const attrValue = element.getAttribute(attributeName);
        if (attrValue === null) {
            return false;
        }
        const lowerValue = attrValue.toLowerCase();
        if (lowerValue === "false" || lowerValue === "no") {
            return false;
        }
        return true;
    }

    // _`logBookEvent`
    //----------------
    // This function sends the provided ``eventInfo`` to the `hsblog endpoint` of the server. Awaiting this function returns either ``undefined`` (if Runestone services are not available) or the data returned by the server as a JavaScript object (already JSON-decoded).
    async logBookEvent(eventInfo) {
        if (this.graderactive) {
            return;
        }
        // EiPE bundle: inside an iframe question, the parent page's SpliceWrapper owns
        // the score, because only it knows the assignment and the wrapper's id.
        if (eventInfo.event === "unittest" && window.parent !== window) {
            const match = /^percent:([\d.]+):/.exec(eventInfo.act);
            // A page can scale the credit for a run, e.g. EiPE gives part credit
            // for code written from a line-by-line explanation.
            const credit = this.spliceCredit ?? 1;
            window.parent.postMessage(
                {
                    subject: "SPLICE.reportScoreAndState",
                    score: match ? (credit * Number(match[1])) / 100 : 0,
                    state: { act: eventInfo.act, inner_div_id: eventInfo.div_id },
                },
                "*",
            );
            return;
        }
        let post_return;
        eventInfo.course_name = eBookConfig.course;
        eventInfo.clientLoginStatus = eBookConfig.isLoggedIn;
        eventInfo.timezoneoffset = new Date().getTimezoneOffset() / 60;
        // For selectquestions we need to log using the selector_id for real time scoring
        if (this.selector_id) {
            eventInfo.selector_id = this.selector_id;
        }
        if (typeof this.percent === "number") {
            eventInfo.percent = this.percent;
        }
        if (window.assignmentId) {
            eventInfo.assignment_id = window.assignmentId;
        }
        if (
            eBookConfig.isLoggedIn &&
            eBookConfig.useRunestoneServices &&
            eBookConfig.logLevel > 0
        ) {
            post_return = this.postLogMessage(eventInfo);
        }
        if (!this.isTimed || eBookConfig.debug) {
            let prefix = eBookConfig.isLoggedIn ? "Save" : "Not";
            console.log(`${prefix} logging event ` + JSON.stringify(eventInfo));
        }
        // When selectquestions are part of an assignment especially toggle questions
        // we need to count using the selector_id of the select question.
        // We  also need to log an event for that selector so that we will know
        // that interaction has taken place.  This is **independent** of how the
        // autograder will ultimately grade the question!
        if (this.selector_id) {
            eventInfo.div_id = this.selector_id.replace(
                "-toggleSelectedQuestion",
                "",
            );
            eventInfo.event = "selectquestion";
            eventInfo.act = "interaction";
            this.postLogMessage(eventInfo);
        }
        if (
            typeof _page_progress_js__WEBPACK_IMPORTED_MODULE_0__.pageProgressTracker.updateProgress === "function" &&
            eventInfo.act != "edit" &&
            this.optional == false
        ) {
            _page_progress_js__WEBPACK_IMPORTED_MODULE_0__.pageProgressTracker.updateProgress(eventInfo.div_id);
        }
        // if the event is in the NO_DECORATE list then don't decorate the status
        if (NO_DECORATE.indexOf(eventInfo.event) === -1) {
            this.decorateStatus();
        }
        return post_return;
    }

    async postLogMessage(eventInfo) {
        var post_return;
        let request = new Request(
            `${eBookConfig.new_server_prefix}/logger/bookevent`,
            {
                method: "POST",
                headers: this.jsonHeaders,
                body: JSON.stringify(eventInfo),
            },
        );
        let response;
        try {
            response = await fetch(request);
            if (!response.ok) {
                if (response.status === 422) {
                    // Get details about why this is unprocesable.
                    post_return = await response.json();
                    console.log(JSON.stringify(post_return.detail, null, 4));
                    throw new Error("Unprocessable Request");
                } else if (response.status == 401) {
                    post_return = await response.json();
                    console.log(
                        `Missing authentication token ${post_return.detail}`,
                    );
                    throw new Error("Missing authentication token");
                }
                throw new Error(`Failed to save the log entry
                    Status: ${response.status}`);
            }
            post_return = await response.json();
        } catch (e) {
            let detail = "none";
            if (post_return && post_return.detail) {
                detail = post_return.detail;
            }
            // ``response`` is unset if fetch itself rejected.
            let statusCode = response ? response.status : "no response";
            if (eBookConfig.useRunestoneServices) {
                alert(`Error: Your action was not saved!
                    The error was ${e}
                    Status Code: ${statusCode}
                    Detail: ${JSON.stringify(detail, null, 4)}.
                    Please report this error!`);
            }
            // send a request to save this error
            console.log(
                `Error: ${e} Detail: ${detail} Status Code: ${statusCode}`,
            );
            return post_return;
        }
        // The log entry is saved. Everything below only updates the score display on
        // an assignment page; a failure here is a display bug, not a lost submission,
        // so it must never reach the alert above. See issue #1393.
        this.showReturnedScore(post_return);
        return post_return;
    }
    // update the score for the question and the total score
    // the presence of the gradeBox is used to determine if we are on an assignment page.
    updateScores(gradeBox, scoreSpec) {
        if (!scoreSpec.assigned || scoreSpec.score === null) {
            // Not every component has a matching message div, and select questions
            // name theirs after the selector rather than the rendered question.
            let messageBox = document.getElementById(`${this.divid}_message`);
            if (messageBox) {
                messageBox.innerHTML =
                    "Score not updated.  Submissions are closed.";
            }
            return;
        }
        let scoreSpan = gradeBox.getElementsByClassName("qscore")[0];
        if (scoreSpan) {
            scoreSpan.innerHTML = scoreSpec.score.toFixed(1);
        }
        let totalSpan = document.getElementById("total_score");
        let maxSpan = document.getElementById("total_max");
        let percentSpan = document.getElementById("total_percent");
        // Each response carries the server's unrounded assignment total,
        // including reading pages. Never derive it from rounded DOM scores.
        if (totalSpan && typeof scoreSpec.total_score === "number") {
            let total = scoreSpec.total_score;
            totalSpan.innerHTML = total.toFixed(1);
            if (maxSpan && percentSpan) {
                let max = parseFloat(maxSpan.innerHTML);
                if (max > 0) {
                    percentSpan.innerHTML = ((total / max) * 100).toFixed(2);
                }
            }
        }
    }

    // Update the score shown on an assignment page from the score spec a logging
    // endpoint returned in ``detail``. Never throws: the answer is already saved.
    showReturnedScore(post_return) {
        try {
            let scoreSpec = post_return ? post_return.detail : null;
            // Only graded events come back with a score spec. Ungraded ones --
            // view_toggle, selectquestion, parsonsMove and friends -- have no score
            // to report, so there is nothing to update.
            if (scoreSpec && "assigned" in scoreSpec && !this.isTimed) {
                let boxId = this.selector_id
                    ? this.selector_id.replace("-toggleSelectedQuestion", "")
                    : this.divid;
                let gradeBox = document.getElementById(`${boxId}_score`);
                if (gradeBox) {
                    this.updateScores(gradeBox, scoreSpec);
                }
            }
        } catch (e) {
            console.error(`Could not update the score display: ${e}`);
        }
    }

    // .. _logRunEvent:
    //
    // logRunEvent
    // -----------
    // This function sends the provided ``eventInfo`` to the `runlog endpoint`. When awaited, this function returns the data (decoded from JSON) the server sent back.
    async logRunEvent(eventInfo) {
        let post_promise = "done";
        if (this.graderactive) {
            return;
        }
        eventInfo.course = eBookConfig.course;
        eventInfo.clientLoginStatus = eBookConfig.isLoggedIn;
        eventInfo.timezoneoffset = new Date().getTimezoneOffset() / 60;
        if (this.forceSave || "to_save" in eventInfo === false) {
            eventInfo.save_code = "True";
        }
        if (typeof eventInfo.errinfo !== "undefined") {
            eventInfo.errinfo = eventInfo.errinfo.toString();
        }
        // A run is graded when the question is scored on interaction, which needs
        // the same assignment and selectquestion context as ``logBookEvent``.
        if (this.selector_id) {
            eventInfo.selector_id = this.selector_id;
        }
        if (window.assignmentId) {
            eventInfo.assignment_id = window.assignmentId;
        }
        if (
            eBookConfig.isLoggedIn &&
            eBookConfig.useRunestoneServices &&
            eBookConfig.logLevel > 0
        ) {
            let request = new Request(
                `${eBookConfig.new_server_prefix}/logger/runlog`,
                {
                    method: "POST",
                    headers: this.jsonHeaders,
                    body: JSON.stringify(eventInfo),
                },
            );
            let response = await fetch(request);
            if (!response.ok) {
                post_promise = await response.json();
                if (eBookConfig.useRunestoneServices) {
                    alert(`Failed to save your code
                        Status is ${response.status}
                        Detail: ${JSON.stringify(
                            post_promise.detail,
                            null,
                            4,
                        )}`);
                } else {
                    console.log(
                        `Did not save the code.
                         Status: ${response.status}
                         Detail: ${JSON.stringify(
                             post_promise.detail,
                             null,
                             4,
                         )}`,
                    );
                }
            } else {
                post_promise = await response.json();
                this.showReturnedScore(post_promise);
            }
        }
        if (!this.isTimed || eBookConfig.debug) {
            console.log("running " + JSON.stringify(eventInfo));
        }
        if (
            typeof _page_progress_js__WEBPACK_IMPORTED_MODULE_0__.pageProgressTracker.updateProgress === "function" &&
            this.optional == false
        ) {
            _page_progress_js__WEBPACK_IMPORTED_MODULE_0__.pageProgressTracker.updateProgress(eventInfo.div_id);
        }
        return post_promise;
    }
    /* Checking/loading from storage
    **WARNING:**  DO NOT `await` this function!
    This function, although async, does not explicitly resolve its promise by returning a value.  The reason for this is because it is called by the constructor for nearly every component.  In Javascript constructors cannot be async!

    One of the recommended ways to handle the async requirements from within a constructor is to use an attribute as a promise and resolve that attribute at the appropriate time.
    */
    async checkServer(
        // A string specifying the event name to use for querying the :ref:`getAssessResults` endpoint.
        eventInfo,
        // If true, this function will invoke ``indicate_component_ready()`` just before it returns. This is provided since most components are ready after this function completes its work.
        //
        // TODO: This defaults to false, to avoid causing problems with any components that haven't been updated and tested. After all Runestone components have been updated, default this to true and remove the extra parameter from most calls to this function.
        will_be_ready = false,
    ) {
        // Check if the server has stored answer
        let self = this;
        this.checkServerComplete = new Promise(function (resolve, reject) {
            self.csresolver = resolve;
        });
        if (
            eBookConfig.isLoggedIn &&
            (this.useRunestoneServices || this.graderactive)
        ) {
            let data = {};
            data.div_id = this.divid;
            data.course = eBookConfig.course;
            data.event = eventInfo;
            if (this.graderactive && this.deadline) {
                data.deadline = this.deadline;
                data.rawdeadline = this.rawdeadline;
                data.tzoff = this.tzoff;
            }
            if (this.sid) {
                data.sid = this.sid;
            }
            if (!(data.div_id && data.course && data.event)) {
                console.log(
                    `A required field is missing data ${data.div_id}:${data.course}:${data.event}`,
                );
            }
            // If we are NOT in practice mode and we are not in a peer exercise
            // and assessmentTaken is true
            if (
                !eBookConfig.practice_mode &&
                !eBookConfig.peer &&
                this.assessmentTaken
            ) {
                let request = new Request(
                    `${eBookConfig.new_server_prefix}/assessment/results`,
                    {
                        method: "POST",
                        body: JSON.stringify(data),
                        headers: this.jsonHeaders,
                    },
                );
                try {
                    let response = await fetch(request);
                    console.log(`Response from server: ${response.status}`);
                    if (response.ok) {
                        data = await response.json();
                        data = data.detail;
                        console.log(
                            `Data from server: ${JSON.stringify(data)} calling repopulateFromStorage`,
                        );
                        this.repopulateFromStorage(data);
                        this.attempted = true;
                        if (typeof data.correct !== "undefined") {
                            this.correct = data.correct;
                        } else {
                            this.correct = null;
                        }
                        console.log(`resolving checkServer with server data`);
                        this.csresolver("server");
                    } else {
                        console.log(
                            `HTTP Error getting results: ${response.statusText}`,
                        );
                        this.checkLocalStorage(); // just go right to local storage
                        console.log(`resolving checkServer with local data`);
                        this.csresolver("local");
                    }
                } catch (err) {
                    console.log(`Error getting results: ${err}`);
                    try {
                        this.checkLocalStorage();
                    } catch (err) {
                        console.log(err);
                    }
                }
            } else {
                this.loadData({});
                console.log(`resolving checkServer no answer given`);
                this.csresolver("not taken");
            }
        } else {
            this.checkLocalStorage(); // just go right to local storage
            console.log(`resolving checkServer with local data`);
            this.csresolver("local");
        }

        if (will_be_ready) {
            this.indicate_component_ready();
        }
    }

    // This method assumes that ``this.componentDiv`` refers to the ``div`` containing the component, and that this component's ID is set.
    indicate_component_ready() {
        // Add a class to indicate the component is now ready.
        this.containerDiv.classList.add("runestone-component-ready");
        // Resolve the ``this.component_ready_promise``.
        this._component_ready_resolve_fn();
    }

    loadData(data) {
        // for most classes, loadData doesn't do anything. But for Parsons, and perhaps others in the future,
        // initialization can happen even when there's no history to be loaded
        return null;
    }

    /**
     * repopulateFromStorage is called after a successful API call is made to ``getAssessResults`` in
     * the checkServer method in this class
     *
     * ``restoreAnswers,`` ``setLocalStorage`` and ``checkLocalStorage`` are defined in the child classes.
     *
     * @param {*} data - a JSON object representing the data needed to restore a previous answer for a component
     * @param {*} status - the http status
     * @param {*} whatever - ignored
     */
    repopulateFromStorage(data) {
        // decide whether to use the server's answer (if there is one) or to load from storage
        if (data !== null && data !== "no data" && this.shouldUseServer(data)) {
            this.restoreAnswers(data);
            this.setLocalStorage(data);
        } else {
            this.checkLocalStorage();
        }
        this.decorateStatus();
    }
    shouldUseServer(data) {
        // returns true if server data is more recent than local storage or if server storage is correct
        if (
            data.correct === "T" ||
            data.correct === true ||
            localStorage.length === 0 ||
            this.graderactive === true ||
            this.isTimed
        ) {
            return true;
        }
        let ex = localStorage.getItem(this.localStorageKey());
        if (ex === null) {
            return true;
        }
        let storedData;
        try {
            storedData = JSON.parse(ex);
        } catch (err) {
            // error while parsing; likely due to bad value stored in storage
            console.log(err.message);
            localStorage.removeItem(this.localStorageKey());
            // definitely don't want to use local storage here
            return true;
        }
        if (data.answer == storedData.answer) return true;
        let storageDate = new Date(storedData.timestamp);
        let serverDate = new Date(data.timestamp);
        return serverDate >= storageDate;
    }
    // Return the key which to be used when accessing local storage.
    localStorageKey() {
        return (
            eBookConfig.email +
            ":" +
            eBookConfig.course +
            ":" +
            this.divid +
            "-given"
        );
    }
    addCaption(elType) {
        //someElement.parentNode.insertBefore(newElement, someElement.nextSibling);
        if (!this.isTimed) {
            var capDiv = document.createElement("p");
            if (this.question_label) {
                // Display caption based on whether Runestone services have been detected
                this.caption = eBookConfig.useRunestoneServices
                    ? `Activity: ${this.question_label} ${this.caption}  <span class="runestone_caption_divid">(${this.divid})</span>`
                    : `Activity: ${this.question_label} ${this.caption}`; // Without runestone
                capDiv.innerHTML = this.caption;
                capDiv.classList.add(`${elType}_caption`);
            } else {
                // Display caption based on whether Runestone services have been detected
                capDiv.innerHTML = eBookConfig.useRunestoneServices
                    ? this.caption + " (" + this.divid + ")"
                    : this.caption; // Without runestone
                capDiv.classList.add(`${elType}_caption`);
                capDiv.classList.add(`${elType}_caption_text`);
            }
            this.capDiv = capDiv;
            //this.outerDiv.parentNode.insertBefore(capDiv, this.outerDiv.nextSibling);
            this.containerDiv.appendChild(capDiv);
        }
    }

    hasUserActivity() {
        return this.isAnswered;
    }

    checkCurrentAnswer() {
        console.log(
            "Each component should provide an implementation of checkCurrentAnswer",
        );
    }

    async logCurrentAnswer() {
        console.log(
            "Each component should provide an implementation of logCurrentAnswer",
        );
    }
    renderFeedback() {
        console.log(
            "Each component should provide an implementation of renderFeedback",
        );
    }
    disableInteraction() {
        console.log(
            "Each component should provide an implementation of disableInteraction",
        );
    }

    toString() {
        return `${this.constructor.name}: ${this.divid}`;
    }

    /**
     * Queue MathJax rendering for `component`.
     *
     * This is the only MathJax entry point interactive components should use.
     * It waits for the page's initial MathJax pass when one is configured. The
     * returned promise always resolves to `null` when MathJax is unavailable
     * or failed to load, allowing callers to perform their post-render layout
     * and accessibility work in `.then()` without their own feature checks or
     * polling. A genuine MathJax typesetting error still rejects the promise.
     *
     * MathJax 4 chains `typesetPromise` calls itself, so calls run in the
     * order they are made (issue #1582). MathJax 3 does not, so for it the
     * calls are chained here.
     *
     * Templates that define `window.runestoneMathReady` must settle it after
     * either a successful initial typeset or a MathJax load failure.
     */
    async queueMathJax(component) {
        const mathJax = await getMathJax();
        if (!mathJax) return null;
        if (this.preambleDiv) {
            // Typesetting the preamble registers its \newcommand and
            // \DeclareMathOperator definitions with the TeX input jax.
            // Those definitions are global and persist for every later
            // typesetPromise call on the page, so the component does not
            // need its own copy of the preamble -- see issue #1248, where
            // prepending a copy put the raw macro source on screen.
            await typeset(mathJax, [this.preambleDiv]);
        }
        return typeset(mathJax, [component]);
    }

    decorateStatus() {
        if (this.isTimed || eBookConfig.peer) return;
        let rsDiv = this.containerDiv
            ? this.containerDiv.closest("div.runestone")
            : null;
        if (!rsDiv) return;
        rsDiv.classList.remove("notAnswered");
        rsDiv.classList.remove("isInCorrect");
        rsDiv.classList.remove("isCorrect");
        let assignmentInfo = localStorage.getItem(
            `currentAssignmentInfo_${eBookConfig.course}`,
        );
        let questions = [];
        if (assignmentInfo) {
            questions = JSON.parse(assignmentInfo).questions;
        }
        if (questions.indexOf(this.divid) >= 0) {
            rsDiv.classList.add("isAssigned");
        }
        if (this.correct) {
            rsDiv.classList.add("isCorrect");
        } else {
            if (this.correct === null || typeof this.correct === "undefined") {
                rsDiv.classList.add("notAnswered");
            } else {
                rsDiv.classList.add("isInCorrect");
            }
        }
    }
}

// Resolve to the page's MathJax once its initial typesetting pass is done, or
// to null when MathJax is missing or failed to load.
async function getMathJax() {
    // PreTeXt/Runestone pages resolve this after their initial page-level
    // typesetting pass. Standalone pages can use MathJax's startup promise.
    const readiness =
        window.runestoneMathReady ?? globalThis.MathJax?.startup?.promise;
    if (readiness) {
        try {
            await readiness;
        } catch {
            return null;
        }
    }

    const mathJax = globalThis.MathJax;
    return typeof mathJax?.typesetPromise === "function" ? mathJax : null;
}

// MathJax 3 needs overlapping typesetPromise calls chained by the caller.
let mathJax3Chain = Promise.resolve();

function typeset(mathJax, elements) {
    if (!mathJax.version?.startsWith("3.")) {
        return mathJax.typesetPromise(elements);
    }
    const run = mathJax3Chain.then(() => mathJax.typesetPromise(elements));
    // A failed typeset rejects for its caller but must not stall later ones.
    mathJax3Chain = run.catch(() => {});
    return run;
}

window.RunestoneBase = RunestoneBase;


/***/ },

/***/ 20376
/*!*******************************************!*\
  !*** ./runestone/common/js/studyclues.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   maybeAddStudyCluesWidget: () => (/* binding */ maybeAddStudyCluesWidget)
/* harmony export */ });
/* harmony import */ var _runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./runestonebase.js */ 78673);
/* harmony import */ var marked__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! marked */ 60023);
// ---------------------------------------------------------------------------
// StudyClues chat widget
//
// A floating chat button for courses with the ``studyClues`` course attribute.
// Queries go to the assignment server, which relays them to StudyClues; the
// markdown answer is rendered with ``marked`` and its reference keys are
// replaced with the content URLs StudyClues sends back.
// ---------------------------------------------------------------------------



const STUDYCLUES_CSS = `
        #studyclues-fab {
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 9999;
            border: none;
            border-radius: 9999px;
            padding: 12px 18px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            color: #fff;
            background: #2563eb;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }

        #studyclues-chat {
            position: fixed;
            right: 24px;
            bottom: 78px;
            z-index: 9999;
            width: min(420px, calc(100vw - 32px));
            height: min(520px, calc(100vh - 120px));
            background: #fff;
            border: 1px solid #d1d5db;
            border-radius: 12px;
            box-shadow: 0 14px 36px rgba(0, 0, 0, 0.25);
            display: none;
            flex-direction: column;
            overflow: hidden;
        }

        #studyclues-chat.open {
            display: flex;
        }

        .studyclues-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 12px;
            border-bottom: 1px solid #e5e7eb;
            font-weight: 600;
            background: #f9fafb;
        }

        .studyclues-close {
            border: none;
            background: transparent;
            cursor: pointer;
            font-size: 16px;
            line-height: 1;
        }

        .studyclues-coach-toggle {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 12px;
            font-weight: 500;
            color: #4b5563;
        }

        .studyclues-coach-toggle input[type="checkbox"] {
            appearance: none;
            -webkit-appearance: none;
            width: 32px;
            height: 18px;
            border-radius: 9999px;
            background: #d1d5db;
            cursor: pointer;
            position: relative;
            transition: background 0.2s;
            flex-shrink: 0;
        }

        .studyclues-coach-toggle input[type="checkbox"]::after {
            content: "";
            position: absolute;
            top: 2px;
            left: 2px;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #fff;
            transition: transform 0.2s;
        }

        .studyclues-coach-toggle input[type="checkbox"]:checked {
            background: #2563eb;
        }

        .studyclues-coach-toggle input[type="checkbox"]:checked::after {
            transform: translateX(14px);
        }

        .studyclues-messages {
            flex: 1;
            overflow-y: auto;
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--background);
            color: var(--bodyFont);
        }

        .studyclues-message {
            max-width: 85%;
            padding: 10px 12px;
            border-radius: 10px;
            white-space: pre-wrap;
            word-break: break-word;
            font-size: 14px;
            line-height: 1.4;
        }

        .studyclues-message.user {
            margin-left: auto;
            background: var(--componentBgColor);
            border: 1px solid #bfdbfe;
            color: var(--bodyFont);
        }

        .studyclues-message.assistant {
            margin-right: auto;
            background: var(--background);
            border: 1px solid var(--grayToWhite);
            color: var(--bodyFont);
        }

        .studyclues-message.studyclues-loading {
            color: var(--bodyFont);
            font-style: italic;
        }

        .studyclues-spinner {
            display: inline-flex;
            align-items: center;
            gap: 4px;
        }

        .studyclues-spinner-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #6b7280;
            opacity: 0.35;
            animation: studyclues-dot-pulse 1s infinite ease-in-out;
        }

        .studyclues-spinner-dot:nth-child(2) {
            animation-delay: 0.15s;
        }

        .studyclues-spinner-dot:nth-child(3) {
            animation-delay: 0.3s;
        }

        @keyframes studyclues-dot-pulse {
            0%,
            80%,
            100% {
                opacity: 0.35;
                transform: scale(1);
            }
            40% {
                opacity: 1;
                transform: scale(1.2);
            }
        }

        .studyclues-inputbar {
            display: flex;
            gap: 8px;
            padding: 10px;
            border-top: 1px solid #e5e7eb;
            background: #fff;
        }

        .studyclues-inputbar input {
            flex: 1;
            min-width: 0;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            padding: 8px 10px;
            font-size: 14px;
        }

        .studyclues-inputbar button {
            border: none;
            border-radius: 8px;
            padding: 8px 12px;
            cursor: pointer;
            color: #fff;
            background: #2563eb;
            font-weight: 600;
        }
`;

const STUDYCLUES_CHAT_HTML = `
        <div class="studyclues-header">
            <span>StudyClues</span>
            <label class="studyclues-coach-toggle">
                <input type="checkbox" id="studyclues-coach-mode" checked />
                Coach Mode
            </label>
            <button class="studyclues-close" aria-label="Close chat">✕</button>
        </div>
        <div class="studyclues-messages"></div>
        <div class="studyclues-inputbar">
            <input type="text" placeholder="Ask a question about this course..." />
            <button type="button">Send</button>
        </div>
`;

const LOADING_HTML =
    'Thinking <span class="studyclues-spinner"><span class="studyclues-spinner-dot"></span><span class="studyclues-spinner-dot"></span><span class="studyclues-spinner-dot"></span></span>';

// -1 until StudyClues assigns a conversation; the first query of a
// conversation is prefixed with the section the reader is on.
let studyCluesConversationId = -1;

// Only used to log queries and responses. Created on first use so pages
// without the widget don't get a stray entry in window.allComponents.
let logger = null;
function logStudyCluesEvent(eventInfo) {
    if (!logger) logger = new _runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"]();
    logger.logBookEvent(eventInfo);
}

function appendStudyCluesMessage(messagesEl, role, text, isHtml = false) {
    const bubble = document.createElement("div");
    bubble.className = `studyclues-message ${role}`;
    if (isHtml) {
        bubble.innerHTML = text;
    } else {
        bubble.textContent = text;
    }
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

/** "<number> <title>" of the section on this page, or "" if there is none. */
function currentSectionInfo() {
    if (
        document.querySelector("body.pretext") &&
        document.querySelector("section.section")
    ) {
        let section = document.querySelector("section.section");
        let sectionTitle = section.querySelector("span.title").innerText;
        let sectionNumber = section.querySelector("span.codenumber").innerText;
        return `${sectionNumber} ${sectionTitle}`;
    }
    let sectionSpan = document.querySelector("span.section-number");
    if (sectionSpan) {
        return sectionSpan.parentElement.innerText.trim();
    }
    return "";
}

/**
 * Turn StudyClues' markdown into HTML, pointing ``[text](key)`` links at the
 * reference URLs it sent and opening every link in a new tab.
 */
function renderStudyCluesResponse(markdownResponse) {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = marked__WEBPACK_IMPORTED_MODULE_1__.marked.parse(markdownResponse);
    tempDiv.querySelectorAll("a").forEach((a) => {
        a.setAttribute("target", "_blank");
    });
    return tempDiv.innerHTML;
}

async function fetchStudyCluesAnswer(query, coachMode) {
    const response = await fetch(`/assignment/student/studyclues_query`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify({
            query,
            conversation_id: studyCluesConversationId,
            coachMode,
        }),
    });
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    const payload = await response.json();
    const detail = payload?.detail || {};
    const studycluesResponse = detail?.response || {};
    const llmResponse = studycluesResponse?.llm_response;
    const references = studycluesResponse?.references || {};

    if (typeof detail.conversation_id === "number") {
        studyCluesConversationId = detail.conversation_id;
    }

    return (llmResponse || "No response available from StudyClues.").replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        (match, text, key) => {
            const url = references[key]?.content_url;
            return url ? `[${text}](${url})` : match;
        },
    );
}

function createStudyCluesWidget() {
    if (document.getElementById("studyclues-fab")) {
        return;
    }

    const style = document.createElement("style");
    style.textContent = STUDYCLUES_CSS;
    document.head.appendChild(style);

    const button = document.createElement("button");
    button.id = "studyclues-fab";
    button.textContent = "StudyClues Chat";

    const chat = document.createElement("div");
    chat.id = "studyclues-chat";
    chat.innerHTML = STUDYCLUES_CHAT_HTML;

    document.body.appendChild(button);
    document.body.appendChild(chat);

    const closeBtn = chat.querySelector(".studyclues-close");
    const messagesEl = chat.querySelector(".studyclues-messages");
    const inputEl = chat.querySelector(".studyclues-inputbar input");
    const sendBtn = chat.querySelector(".studyclues-inputbar button");
    const coachToggle = chat.querySelector("#studyclues-coach-mode");

    let coachMode = coachToggle.checked;
    coachToggle.addEventListener("change", () => {
        coachMode = coachToggle.checked;
    });

    const toggleChat = () => {
        chat.classList.toggle("open");
        if (chat.classList.contains("open")) {
            inputEl.focus();
        }
    };

    const sendMessage = async () => {
        let query = inputEl.value.trim();
        if (!query) {
            return;
        }
        const sectionInfo = currentSectionInfo();
        if (studyCluesConversationId === -1 && sectionInfo) {
            query = `Regarding section "${sectionInfo}": ${query}`;
        }
        logStudyCluesEvent({
            event: "studyclues_query",
            act: `query: ${query}`,
            div_id: `${sectionInfo}`,
        });
        appendStudyCluesMessage(messagesEl, "user", query); // todo: make this conditional on being a book page and on the book being one of the supported books
        inputEl.value = "";
        sendBtn.disabled = true;

        const loadingBubble = document.createElement("div");
        loadingBubble.className =
            "studyclues-message assistant studyclues-loading";
        loadingBubble.innerHTML = LOADING_HTML;
        messagesEl.appendChild(loadingBubble);
        messagesEl.scrollTop = messagesEl.scrollHeight;

        try {
            const markdownResponse = await fetchStudyCluesAnswer(
                query,
                coachMode,
            );
            appendStudyCluesMessage(
                messagesEl,
                "assistant",
                renderStudyCluesResponse(markdownResponse),
                true,
            );
            logStudyCluesEvent({
                event: "studyclues_response",
                act: `coach:${coachMode}:response:${markdownResponse.substring(0, 512)}`,
                div_id: `${sectionInfo}`,
            });
        } catch (err) {
            appendStudyCluesMessage(
                messagesEl,
                "assistant",
                "Sorry, StudyClues is unavailable right now. Please try again.",
            );
            console.error("StudyClues chat error:", err);
        } finally {
            loadingBubble.remove();
            sendBtn.disabled = false;
            inputEl.focus();
        }
    };

    button.addEventListener("click", toggleChat);
    closeBtn.addEventListener("click", toggleChat);
    sendBtn.addEventListener("click", sendMessage);
    inputEl.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter") {
            evt.preventDefault();
            sendMessage();
        }
    });
}

function shouldShowStudyCluesWidget() {
    if (!(
        location.pathname.includes("/ns/books/") ||
        location.pathname.includes("doAssignment")
    )) {
        return false;
    }
    return eBookConfig.course_attrs?.studyClues === "True";
}

/**
 * Add the widget on book and assignment pages of courses that have the
 * ``studyClues`` course attribute set.
 */
function maybeAddStudyCluesWidget() {
    if (shouldShowStudyCluesWidget()) {
        createStudyCluesWidget();
    }
}


/***/ },

/***/ 94564
/*!**************************************!*\
  !*** ./runestone/common/js/theme.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getSwitch: () => (/* binding */ getSwitch),
/* harmony export */   switchTheme: () => (/* binding */ switchTheme)
/* harmony export */ });
function getSwitch() {
    const toggleSwitch = document.querySelector(
        '.theme-switch input[type="checkbox"]',
    );
    const currentTheme = localStorage.getItem("theme")
        ? localStorage.getItem("theme")
        : null;

    if (currentTheme) {
        document.documentElement.setAttribute("data-theme", currentTheme);

        if (currentTheme === "dark") {
            toggleSwitch.checked = true;
        }
    }
}

function switchTheme() {
    var checkBox = document.getElementById("checkbox");
    if (checkBox.checked == true) {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark"); //add this
    } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light"); //add this
    }
}


/***/ },

/***/ 59782
/*!************************************************!*\
  !*** ./runestone/common/js/user-highlights.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _domutil_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./domutil.js */ 34089);
/* harmony import */ var _page_progress_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./page-progress.js */ 992);
/* harmony import */ var _css_user_highlights_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../css/user-highlights.css */ 77427);
/* Page-completion tracking: the "Mark as Completed" button, the last-page
 * bookmark, and the table-of-contents progress decorations. (The file name
 * is historical.) */







/*
 * GET a server endpoint that answers either JSON or the literal string
 * "None". Returns the parsed JSON or null.
 */
async function fetchJson(url, params) {
    let fullUrl = params ? `${url}?${new URLSearchParams(params)}` : url;
    try {
        let response = await fetch(fullUrl);
        if (!response.ok) {
            console.log("Request Failed for " + fullUrl);
            return null;
        }
        let text = await response.text();
        if (text == "None" || text === "") {
            return null;
        }
        return JSON.parse(text);
    } catch (err) {
        console.log("Request Failed for " + fullUrl);
        console.log(err);
        return null;
    }
}

async function getCompletions() {
    // Get the completion status
    var currentPathname = window.location.pathname;
    if (currentPathname.indexOf("?") !== -1) {
        currentPathname = currentPathname.substring(
            0,
            currentPathname.lastIndexOf("?"),
        );
    }
    var data = await fetchJson(
        `${eBookConfig.new_server_prefix}/logger/getCompletionStatus`,
        {
            lastPageUrl: currentPathname,
            isPtxBook: isPreTeXt(),
        },
    );
    if (data) {
        var completionData = data.detail;
        var completionClass, completionMsg;
        if (completionData[0].completionStatus == 1) {
            completionClass = "buttonConfirmCompletion";
            completionMsg =
                "<i class='glyphicon glyphicon-ok'></i> Completed. Well Done!";
        } else {
            completionClass = "buttonAskCompletion";
            completionMsg = "Mark as Completed";
        }
        let scp = document.querySelector("#scprogresscontainer");
        if (scp) {
            scp.classList.add("ptx-runestone-container");
            scp.insertAdjacentHTML(
                "beforeend",
                '<div style="text-align:center"><button class="btn btn-lg ' +
                    completionClass +
                    '" id="completionButton">' +
                    completionMsg +
                    "</button></div>",
            );
        }
    }
}

function showLastPositionBanner() {
    var lastPositionVal = getUrlVar("lastPosition");
    if (lastPositionVal !== null) {
        document.body.insertAdjacentHTML(
            "beforeend",
            '<img src="../_static/last-point.png" style="position:absolute; padding-top:55px; left: 10px; top: ' +
                parseInt(lastPositionVal) +
                'px;"/>',
        );
        window.scrollTo({
            top: parseInt(lastPositionVal),
            behavior: "smooth",
        });
    }
}

function addNavigationAndCompletionButtons() {
    var completionButton = document.getElementById("completionButton");
    var navLinkBgRight = document.getElementById("navLinkBgRight");
    var navLinkBgLeft = document.getElementById("navLinkBgLeft");
    var relationsNext = document.getElementById("relations-next");
    var navLinkBgRightHiddenPosition = navLinkBgRight
        ? -(0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.outerWidth)(navLinkBgRight) - 5
        : -5;
    var navLinkBgRightHalfOpen;
    var navLinkBgRightFullOpen = 0;

    if (completionButton?.classList.contains("buttonAskCompletion")) {
        navLinkBgRightHalfOpen = navLinkBgRightHiddenPosition + 70;
    } else if (
        completionButton?.classList.contains("buttonConfirmCompletion")
    ) {
        navLinkBgRightHalfOpen = 0;
    }
    var relationsNextIconInitialPosition = relationsNext
        ? getComputedStyle(relationsNext).right
        : "0px";
    var relationsNextIconNewPosition = -(navLinkBgRightHiddenPosition + 35);

    if (navLinkBgRight) {
        navLinkBgRight.style.right = navLinkBgRightHiddenPosition + "px";
        navLinkBgRight.style.display = "";
        var navBgShown = false;
        window.addEventListener("scroll", function () {
            if (
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight
            ) {
                (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(
                    navLinkBgRight,
                    { right: navLinkBgRightHalfOpen },
                    { duration: 200 },
                );
                if (navLinkBgLeft) {
                    (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(navLinkBgLeft, { left: 0 }, { duration: 200 });
                }
                if (
                    relationsNext &&
                    completionButton?.classList.contains(
                        "buttonConfirmCompletion",
                    )
                ) {
                    (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(
                        relationsNext,
                        { right: relationsNextIconNewPosition },
                        { duration: 200 },
                    );
                }
                navBgShown = true;
            } else if (navBgShown) {
                (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(
                    navLinkBgRight,
                    { right: navLinkBgRightHiddenPosition },
                    { duration: 200 },
                );
                if (navLinkBgLeft) {
                    (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(navLinkBgLeft, { left: -65 }, { duration: 200 });
                }
                if (relationsNext) {
                    (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(relationsNext, {
                        right: relationsNextIconInitialPosition,
                    });
                }
                navBgShown = false;
            }
        });
    }

    var completionFlag = 0;
    if (completionButton?.classList.contains("buttonAskCompletion")) {
        completionFlag = 0;
    } else {
        completionFlag = 1;
    }
    // Make sure we mark this page as visited regardless of how flakey
    // the onunload handlers become.
    processPageState(completionFlag, true, false, false);
    completionButton?.addEventListener("click", function () {
        var markingComplete = false;
        var markingIncomplete = false;
        if (completionButton.classList.contains("buttonAskCompletion")) {
            completionButton.classList.remove("buttonAskCompletion");
            completionButton.classList.add("buttonConfirmCompletion");
            completionButton.innerHTML =
                "<i class='glyphicon glyphicon-ok'></i> Completed. Well Done!";
            if (navLinkBgRight) {
                (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(navLinkBgRight, { right: navLinkBgRightFullOpen });
            }
            if (relationsNext) {
                (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(relationsNext, {
                    right: relationsNextIconNewPosition,
                });
            }
            navLinkBgRightHalfOpen = 0;
            completionFlag = 1;
            markingComplete = true;
        } else if (
            completionButton.classList.contains("buttonConfirmCompletion")
        ) {
            completionButton.classList.remove("buttonConfirmCompletion");
            completionButton.classList.add("buttonAskCompletion");
            completionButton.innerHTML = "Mark as Completed";
            navLinkBgRightHalfOpen = navLinkBgRightHiddenPosition + 70;
            if (navLinkBgRight) {
                (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(navLinkBgRight, { right: navLinkBgRightHalfOpen });
            }
            if (relationsNext) {
                (0,_domutil_js__WEBPACK_IMPORTED_MODULE_0__.animate)(relationsNext, {
                    right: relationsNextIconInitialPosition,
                });
            }
            completionFlag = 0;
            markingIncomplete = true;
        }
        processPageState(
            completionFlag,
            false,
            markingComplete,
            markingIncomplete,
        );
    });
}

// _ decorateTableOfContents
// -------------------------
async function decorateTableOfContents() {
    if (
        window.location.href.toLowerCase().indexOf("toc.html") != -1 ||
        window.location.href.toLowerCase().indexOf("index.html") != -1 ||
        window.location.href.toLowerCase().indexOf("frontmatter") != -1
    ) {
        if (!isPreTeXt()) {
            let data = await fetchJson(
                `${eBookConfig.new_server_prefix}/logger/getAllCompletionStatus`,
            );
            if (data) {
                let subChapterList = data.detail;
                let allSubChapterURLs = document.querySelectorAll(
                    "#main-content div li a",
                );
                for (let item of subChapterList) {
                    for (var s = 0; s < allSubChapterURLs.length; s++) {
                        if (
                            allSubChapterURLs[s].href.indexOf(
                                item.chapterName + "/" + item.subChapterName,
                            ) != -1
                        ) {
                            if (item.completionStatus == 1) {
                                decorateTocEntry(
                                    allSubChapterURLs[s].parentElement,
                                    "completed",
                                    "infoTextCompleted",
                                    "- Completed this topic on " + item.endDate,
                                );
                            } else if (item.completionStatus == 0) {
                                decorateTocEntry(
                                    allSubChapterURLs[s].parentElement,
                                    "active",
                                    "infoTextActive",
                                    "Last read this topic on " + item.endDate,
                                );
                            }
                        }
                    }
                }
            }
        }
        let lastPage = await fetchJson(
            `${eBookConfig.new_server_prefix}/logger/getlastpage`,
            { course: eBookConfig.course },
        );
        if (lastPage) {
            let lastPageData = lastPage.detail;
            if (lastPageData.lastPageChapter != null) {
                let continueReading =
                    document.getElementById("continue-reading");
                if (continueReading) {
                    continueReading.style.display = "";
                    continueReading.innerHTML =
                        '<div id="jump-to-chapter" class="alert alert-info" ><strong>You were Last Reading:</strong> ' +
                        lastPageData.lastPageChapter +
                        (lastPageData.lastPageSubchapter
                            ? " &gt; " + lastPageData.lastPageSubchapter
                            : "") +
                        ' <a href="' +
                        lastPageData.lastPageUrl +
                        "?lastPosition=" +
                        lastPageData.lastPageScrollLocation +
                        '">Continue Reading</a></div>';
                }
            }
        }
    }
}

/*
 * Add a status class and a hover-revealed date annotation to one entry in
 * the table of contents.
 */
function decorateTocEntry(entry, entryClass, infoClass, infoText) {
    entry.classList.add(entryClass);
    let info = document.createElement("span");
    info.className = infoClass;
    info.textContent = infoText;
    entry.appendChild(info);
    let link = entry.children[0];
    if (link && link !== info) {
        link.addEventListener("mouseenter", function () {
            info.style.display = "";
        });
        link.addEventListener("mouseleave", function () {
            info.style.display = "none";
        });
    }
}

async function enableCompletions() {
    // The completion button must exist before the navigation logic looks
    // for it (the jQuery version used a synchronous request here).
    // Only subchapters have progress to fetch or record; the table of
    // contents decorations below belong to pages that are not.
    const subchapterPage = (0,_page_progress_js__WEBPACK_IMPORTED_MODULE_1__.isSubchapterPage)();
    if (subchapterPage) {
        await getCompletions();
    }
    showLastPositionBanner();
    if (subchapterPage) {
        addNavigationAndCompletionButtons();
    }
    await decorateTableOfContents();
}

// call enable user highlights after login
document.addEventListener("runestone:login", enableCompletions);

function isPreTeXt() {
    let ptxMarker = document.querySelector("body.pretext");
    if (ptxMarker) {
        return true;
    } else {
        return false;
    }
}
// _ processPageState
// -------------------------
async function processPageState(
    completionFlag,
    pageLoad,
    markingComplete,
    markingIncomplete,
) {
    /*Log last page visited*/
    var currentPathname = window.location.pathname;
    if (currentPathname.indexOf("?") !== -1) {
        currentPathname = currentPathname.substring(
            0,
            currentPathname.lastIndexOf("?"),
        );
    }
    // Is this a ptx book?
    let isPtxBook = isPreTeXt();
    var data = {
        lastPageUrl: currentPathname,
        lastPageScrollLocation: Math.round(window.scrollY),
        completionFlag: completionFlag,
        pageLoad: pageLoad,
        markingComplete: markingComplete,
        markingIncomplete: markingIncomplete,
        course: eBookConfig.course,
        isPtxBook: isPtxBook,
    };
    let url = `${eBookConfig.new_server_prefix}/logger/updatelastpage`;
    try {
        await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(data),
        });
    } catch (err) {
        console.log("Request Failed for " + url);
        console.log(err);
    }
}

function getUrlVar(name) {
    return new URLSearchParams(window.location.search).get(name);
}


/***/ },

/***/ 57592
/*!******************************************!*\
  !*** ./runestone/common/js/user-menu.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   buildUserMenu: () => (/* binding */ buildUserMenu)
/* harmony export */ });
/* harmony import */ var _console_capture_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./console-capture.js */ 58971);
// ---------------------------------------------------------------------------
// The user ("bust") menu in the PreTeXt navbar
//
// Course name
// ------
// Course Home
// Assignments
// Peer Instruction (Student) (only if the course has a peer assignment)
// Progress
// ------
// Instructor Dashboard
// Peer Instruction (Instructor)
// Author Dashboard (optional)
// Editor Dashboard (optional)
// Request Invoice
// ------
// Change Course
// Profile
// Log Out
// ------
// Problem Report
//
// The book supplies an item template, a separator template and the area to
// fill; we assume only that the item template contains an <a>.
// ---------------------------------------------------------------------------


function makeLink(itemTemplate, url, title, icon = null, ariaLabel = null) {
    // All we should assume about the item template is that it has an anchor element
    const link = itemTemplate.content.cloneNode(true);
    const linkAnchor = link.querySelector("a");
    if (url) {
        linkAnchor.href = url;
    }
    linkAnchor.innerText = "";
    const contentSpan = document.createElement("span");
    contentSpan.style.display = "inline-flex";
    contentSpan.style.alignItems = "center";
    contentSpan.style.gap = "0.35rem";
    const iconElement = document.createElement("span");
    iconElement.setAttribute("aria-hidden", "true");
    iconElement.className = "material-symbols-outlined";
    iconElement.style.display = "inline-flex";
    iconElement.style.alignItems = "center";
    iconElement.style.justifyContent = "center";
    iconElement.style.width = "1.25em";
    iconElement.style.minWidth = "1.25em";
    if (icon) {
        iconElement.innerText = icon;
    } else {
        iconElement.style.visibility = "hidden";
        iconElement.innerText = "home";
    }
    contentSpan.appendChild(iconElement);
    let linkTitle = document.createElement("span");
    linkTitle.innerText = title;
    contentSpan.appendChild(linkTitle);
    linkAnchor.appendChild(contentSpan);
    if (ariaLabel) {
        linkAnchor.ariaLabel = ariaLabel;
    }
    if (!url) {
        const info = document.createElement("span");
        info.className = linkAnchor.className;
        if (title.length > 30) {
            info.innerText = title.slice(0, 12) + "..." + title.slice(-15);
            // add hover to show full title
            info.title = title;
            info.style.cursor = "help";
        } else {
            info.innerText = title;
        }
        info.style.display = "flex";
        info.style.justifyContent = "center";
        info.style.alignItems = "center";
        linkAnchor.replaceWith(info);
    }
    // return entire item template, not just link
    return link;
}

function buildUserMenu() {
    const oldDropDown = document.querySelector(
        ".dropdown-content[data-deprecated]",
    );
    if (oldDropDown) oldDropDown.remove();

    const itemTemplate = document.getElementById(
        "ptx-user-dropdown-content_item-template",
    );
    const sepTemplate = document.getElementById(
        "ptx-user-dropdown-content_separator-template",
    );
    const menuContentArea = document.getElementById(
        "ptx-user-dropdown_rs-content",
    );

    if (!itemTemplate || !sepTemplate || !menuContentArea) {
        console.warn("Missing template or content area for user dropdown");
        return;
    }

    const addLink = (...args) =>
        menuContentArea.appendChild(makeLink(itemTemplate, ...args));
    const addSeparator = () =>
        menuContentArea.appendChild(sepTemplate.content.cloneNode(true));

    // A link-less item shows the course name, shortened if it is long.
    addLink(null, eBookConfig.course);
    addSeparator();

    addLink("/ns/course/index", "Course Home", "home");
    addLink("/assignment/student/chooseAssignment", "Assignments", "edit");
    // Only courses with a peer assignment get this link. A server too old to
    // send hasPeerAssignments leaves it undefined, so the link stays.
    if (eBookConfig.hasPeerAssignments !== false) {
        addLink(
            "/assignment/peer/student",
            "Peer Instruction (Student)",
            "groups_3",
        );
    }
    addLink("/assignment/student/studentreport", "Progress");

    if (eBookConfig.isInstructor) {
        addSeparator();
        addLink("/admin/instructor/menu", "Instructor Dashboard", "settings");
        addLink(
            "/assignment/peer/instructor",
            "Peer Instruction (Instructor)",
            "groups_3",
        );
        // On runestone.academy the author server is its own host, so this has to
        // be absolute. Single-proxy deployments set authorServerUrl to /author.
        if (eBookConfig.isAuthor) {
            const authorUrl =
                (eBookConfig.authorServerUrl ||
                    "https://author.runestone.academy/author") + "/";
            addLink(authorUrl, "Author Dashboard");
        }
        if (eBookConfig.isEditor) {
            const editorUrl =
                eBookConfig.editorServerUrl || "/admin/editor/manage_exercises";
            addLink(editorUrl, "Editor Dashboard");
        }
        addLink("/assignment/instructor/invoice_request", "Request Invoice");
    }

    addSeparator();
    addLink("/admin/auth/my_courses", "Change Course", "newsstand");
    addLink("/admin/auth/profile", "Profile");
    addLink("/admin/auth/logout", "Log Out");
    addSeparator();

    const problemReportLink = makeLink(
        itemTemplate,
        "/admin/problem/report",
        "Problem Report",
        "bug_report",
    );
    // The log is already persisted continuously; flush now so nothing in the
    // debounce window is lost.
    const problemReportAnchor = problemReportLink.querySelector("a");
    if (problemReportAnchor) {
        problemReportAnchor.addEventListener("click", _console_capture_js__WEBPACK_IMPORTED_MODULE_0__.rsPersistConsoleLog);
    }
    menuContentArea.appendChild(problemReportLink);
}


/***/ },

/***/ 80184
/*!**************************!*\
  !*** ./webpack.index.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   runestone_auto_import: () => (/* binding */ runestone_auto_import),
/* harmony export */   runestone_import: () => (/* binding */ runestone_import)
/* harmony export */ });
/* harmony import */ var _ptxrs_bootstrap_less__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ptxrs-bootstrap.less */ 69041);
/* harmony import */ var _runestone_common_css_material_symbols_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./runestone/common/css/material-symbols.css */ 75523);
/* harmony import */ var _runestone_common_js_bookfuncs_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./runestone/common/js/bookfuncs.js */ 83057);
/* harmony import */ var _runestone_common_js_user_highlights_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./runestone/common/js/user-highlights.js */ 59782);
/* harmony import */ var _runestone_common_js_pretext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./runestone/common/js/pretext.js */ 19359);
/* harmony import */ var _runestone_common_js_pretext_iframe_resize_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./runestone/common/js/pretext-iframe-resize.js */ 38073);
/* harmony import */ var _runestone_common_js_pretext_iframe_resize_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_runestone_common_js_pretext_iframe_resize_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _runestone_common_js_theme_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./runestone/common/js/theme.js */ 94564);
/* harmony import */ var _runestone_common_js_presenter_mode_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./runestone/common/js/presenter_mode.js */ 19695);
/* harmony import */ var _runestone_common_js_presenter_mode_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_runestone_common_js_presenter_mode_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _runestone_common_css_presenter_mode_less__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./runestone/common/css/presenter_mode.less */ 45631);
/* harmony import */ var _runestone_common_js_renderComponent_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./runestone/common/js/renderComponent.js */ 98098);
/* harmony import */ var _runestone_common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./runestone/common/js/runestonebase.js */ 78673);
/* harmony import */ var _runestone_splice_js_spliceWrapper_ts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./runestone/splice/js/spliceWrapper.ts */ 67799);
// ***********************************************************************************
// |docname| - A framework allowing a Runestone component to load only the JS it needs
// ***********************************************************************************
// The JavaScript required by all Runestone components is quite large and results in slow page loads. This approach enables a Runestone component to load only the JavaScript it needs, rather than loading JavaScript for all the components regardless of which are actually used.
//
// To accomplish this, webpack's split-chunks ability analyzes all JS, starting from this file. The dynamic imports below are transformed by webpack into the dynamic fetches of just the JS required by each file and all its dependencies. (If using static imports, webpack will assume that all files are already statically loaded via script tags, defeating the purpose of this framework.)
//
// However, this approach leads to complexity:
//
// -    The ``data-component`` attribute of each component must be kept in sync with the keys of the ``module_map`` below.
// -    The values in the ``module_map`` must be kept in sync with the JavaScript files which implement each of the components.

// Static imports
// ==============
// These imports are (we assume) needed by all pages. However, it would be much better to load these in the modules that actually use them.
//
// These are static imports; code in `dynamically loaded components`_ deals with dynamic imports.
//
// jQuery UI is no longer loaded globally: the vendored pytutor bundle
// (codelens) carries its own jQuery, jQuery UI, and jQuery UI CSS, and no
// other component uses it.
// i18n is now handled by the dependency-free runestone/common/js/rsi18n.js;
// the vendored Wikimedia jquery.i18n plugin has been removed.

// common styles come from here

// Self-hosted icon font for the ``material-symbols-outlined`` spans that
// components render; without it the icon names show up as literal text.


// Misc





// These are only needed for the Runestone book, but not in a library mode (such as pretext). I would prefer to dynamically load them. However, these scripts are so small I haven't bothered to do so.







// Dynamically loaded components
// =============================
// This provides a list of modules that components can dynamically import. Webpack will create a list of imports for each based on its analysis.
const module_map = {
    // Wrap each import in a function, so that it won't occur until the function is called. While something cleaner would be nice, webpack can't analyze things like ``import(expression)``.
    //
    // The keys must match the value of each component's ``data-component`` attribute -- the ``runestone_import`` and ``runestone_auto_import`` functions assume this.
    activecode: () => Promise.all(/*! import() */[__webpack_require__.e("vendors-node_modules_sql_js_dist_sql-wasm_js"), __webpack_require__.e("vendors-node_modules_byte-base64_lib_js-node_modules_codemirror_addon_comment_comment_js-node-8b2590"), __webpack_require__.e("runestone_codelens_js_pytutor-embed_bundle_js"), __webpack_require__.e("runestone_activecode_js_acfactory_js-node_modules_codemirror_addon_hint_show-hint_css-node_mo-3de613"), __webpack_require__.e("runestone_common_js_rsi18n_js")]).then(() => (__webpack_require__(/*! ./runestone/activecode/js/acfactory.js */ 49917))),
    // Always import the timed version of a component if available, since the timed components also define the component's factory and include the component as well. Note that ``acfactory`` imports the timed components of ActiveCode, so it follows this pattern.
    clickablearea: () =>
        Promise.all(/*! import() */[__webpack_require__.e("runestone_clickableArea_js_timedclickable_js"), __webpack_require__.e("runestone_clickableArea_css_clickable_css")]).then(() => (__webpack_require__(/*! ./runestone/clickableArea/js/timedclickable.js */ 44892))),
    codelens: () => Promise.all(/*! import() */[__webpack_require__.e("runestone_codelens_js_pytutor-embed_bundle_js"), __webpack_require__.e("runestone_codelens_js_codelens_js")]).then(() => (__webpack_require__(/*! ./runestone/codelens/js/codelens.js */ 76412))),
    datafile: () => __webpack_require__.e(/*! import() */ "runestone_datafile_js_datafile_js").then(() => (__webpack_require__(/*! ./runestone/datafile/js/datafile.js */ 33580))),
    dragndrop: () => Promise.all(/*! import() */[__webpack_require__.e("runestone_dragndrop_js_timeddnd_js"), __webpack_require__.e("runestone_common_js_mathjax-a11y_js-runestone_common_js_rsi18n_js")]).then(() => (__webpack_require__(/*! ./runestone/dragndrop/js/timeddnd.js */ 17558))),
    fillintheblank: () => Promise.all(/*! import() */[__webpack_require__.e("runestone_fitb_js_timedfitb_js"), __webpack_require__.e("runestone_common_js_rsi18n_js-runestone_fitb_css_fitb_css")]).then(() => (__webpack_require__(/*! ./runestone/fitb/js/timedfitb.js */ 1103))),
    groupsub: () => __webpack_require__.e(/*! import() */ "runestone_groupsub_js_groupsub_js").then(() => (__webpack_require__(/*! ./runestone/groupsub/js/groupsub.js */ 24616))),
    matching: () => Promise.all(/*! import() */[__webpack_require__.e("runestone_matching_js_matching_js"), __webpack_require__.e("runestone_common_js_mathjax-a11y_js-runestone_common_js_xmlconversion_js")]).then(() => (__webpack_require__(/*! ./runestone/matching/js/matching.js */ 17352))),
    multiplechoice: () => Promise.all(/*! import() */[__webpack_require__.e("runestone_mchoice_js_timedmc_js"), __webpack_require__.e("runestone_common_js_mathjax-a11y_js-runestone_mchoice_css_mchoice_css")]).then(() => (__webpack_require__(/*! ./runestone/mchoice/js/timedmc.js */ 86001))),
    hparsons: () => Promise.all(/*! import() */[__webpack_require__.e("vendors-node_modules_sql_js_dist_sql-wasm_js"), __webpack_require__.e("vendors-node_modules_sortablejs_modular_sortable_esm_js-node_modules_highlight_js_es_core_js--8c942a"), __webpack_require__.e("runestone_common_js_mathjax-a11y_js-runestone_parsons_js_parsons-i18n_en_js-runestone_parsons-1c071d"), __webpack_require__.e("runestone_hparsons_js_hparsons_js")]).then(() => (__webpack_require__(/*! ./runestone/hparsons/js/hparsons.js */ 47272))),
    parsons: () => Promise.all(/*! import() */[__webpack_require__.e("runestone_common_js_mathjax-a11y_js-runestone_parsons_js_parsons-i18n_en_js-runestone_parsons-1c071d"), __webpack_require__.e("runestone_parsons_js_timedparsons_js")]).then(() => (__webpack_require__(/*! ./runestone/parsons/js/timedparsons.js */ 23405))),
    poll: () => __webpack_require__.e(/*! import() */ "runestone_poll_js_poll_js").then(() => (__webpack_require__(/*! ./runestone/poll/js/poll.js */ 11168))),
    selectquestion: () => Promise.all(/*! import() */[__webpack_require__.e("runestone_selectquestion_js_selectone_js"), __webpack_require__.e("runestone_common_js_resizablePanel_js-runestone_selectquestion_css_selectquestion_css")]).then(() => (__webpack_require__(/*! ./runestone/selectquestion/js/selectone.js */ 10662))),
    shortanswer: () =>
        Promise.all(/*! import() */[__webpack_require__.e("runestone_shortanswer_js_timed_shortanswer_js"), __webpack_require__.e("runestone_shortanswer_css_shortanswer_css")]).then(() => (__webpack_require__(/*! ./runestone/shortanswer/js/timed_shortanswer.js */ 68950))),
    showeval: () => __webpack_require__.e(/*! import() */ "runestone_showeval_js_showEval_js").then(() => (__webpack_require__(/*! ./runestone/showeval/js/showEval.js */ 8824))),
    tabbedStuff: () => __webpack_require__.e(/*! import() */ "runestone_tabbedStuff_js_tabbedstuff_js").then(() => (__webpack_require__(/*! ./runestone/tabbedStuff/js/tabbedstuff.js */ 76442))),
    timedAssessment: () => Promise.all(/*! import() */[__webpack_require__.e("vendors-node_modules_sql_js_dist_sql-wasm_js"), __webpack_require__.e("vendors-node_modules_byte-base64_lib_js-node_modules_codemirror_addon_comment_comment_js-node-8b2590"), __webpack_require__.e("runestone_codelens_js_pytutor-embed_bundle_js"), __webpack_require__.e("runestone_common_js_mathjax-a11y_js-runestone_parsons_js_parsons-i18n_en_js-runestone_parsons-1c071d"), __webpack_require__.e("runestone_activecode_js_acfactory_js-node_modules_codemirror_addon_hint_show-hint_css-node_mo-3de613"), __webpack_require__.e("runestone_parsons_js_timedparsons_js"), __webpack_require__.e("runestone_dragndrop_js_timeddnd_js"), __webpack_require__.e("runestone_fitb_js_timedfitb_js"), __webpack_require__.e("runestone_matching_js_matching_js"), __webpack_require__.e("runestone_mchoice_js_timedmc_js"), __webpack_require__.e("runestone_clickableArea_js_timedclickable_js"), __webpack_require__.e("runestone_selectquestion_js_selectone_js"), __webpack_require__.e("runestone_shortanswer_js_timed_shortanswer_js"), __webpack_require__.e("runestone_timed_js_timed_js-runestone_clickableArea_css_clickable_css-runestone_fitb_css_fitb-cd9fb1")]).then(() => (__webpack_require__(/*! ./runestone/timed/js/timed.js */ 4968))),
    // TODO: since this isn't in a ``data-component``, need to trigger an import of this code manually.
    webwork: () => __webpack_require__.e(/*! import() */ "runestone_webwork_js_webwork_js").then(() => (__webpack_require__(/*! ./runestone/webwork/js/webwork.js */ 84680))),
    youtube: () => __webpack_require__.e(/*! import() */ "runestone_video_js_runestonevideo_js").then(() => (__webpack_require__(/*! ./runestone/video/js/runestonevideo.js */ 86915))),
    doenet: () => Promise.resolve(), // Doenet is loaded separately
};

const module_map_cache = {};
const QUEUE_FLUSH_TIME_MS = 10;
const queue = [];
let queueLastFlush = 0;
/**
 * Queue imports that are requested within `QUEUE_FLUSH_TIME_MS` of each other.
 * All such imports are imported at once, and then a promise is fired after all
 * the imports in the queue window have completed.
 */
function queueImport(component_name) {
    let resolve = null;
    let reject = null;
    const retPromise = new Promise((r, rej) => {
        resolve = r;
        reject = rej;
    });
    const item = { component_name, resolve, reject };
    queue.push(item);
    window.setTimeout(flushQueue, QUEUE_FLUSH_TIME_MS + 1);

    return retPromise;
}
async function flushQueue() {
    if (queue.length === 0) {
        return;
    }
    if (Date.now() - queueLastFlush < QUEUE_FLUSH_TIME_MS) {
        window.setTimeout(flushQueue, QUEUE_FLUSH_TIME_MS + 1);
        return;
    }
    // If we made it here, it has been at least QUEUE_FLUSH_TIME_MS since
    // the last time we flushed the queue. Therefore, we should start flushing.
    // We copy everything we flush and empty the array first.
    queueLastFlush = Date.now();
    const toFlush = [...queue];
    queue.length = 0;
    console.log(
        "Webpack is starting the loading process for the following Runestone modules",
        toFlush.map((item) => item.component_name),
    );
    const flushedPromise = toFlush.map(async (item) => {
        try {
            await module_map[item.component_name]();
            console.log(
                `Runestone component ${item.component_name} has been loaded`,
            );
            return item;
        } catch (e) {
            item.reject(e);
        }
    });
    const flushed = await Promise.all(flushedPromise);
    try {
        flushed.forEach(function (item) {
            if (item) {
                item.resolve();
            }
        });
    } catch (e) {
        console.error(e);
    }
}

// .. _dynamic import machinery:
//
// Dynamic import machinery
// ========================
// Fulfill a promise when the Runestone pre-login complete event occurs.
let pre_login_complete_promise = new Promise((resolve) =>
    document.addEventListener("runestone:pre-login-complete", resolve),
);
let loadedComponents;
// Provide a simple function to import the JS for all components on the page.
function runestone_auto_import() {
    // Create a set of ``data-component`` values, to avoid duplication.
    const s = new Set(
        // All Runestone components have a ``data-component`` attribute.
        [...document.querySelectorAll("[data-component]")].map((element) =>
            element.getAttribute("data-component"),
        ),
    );
    // webwork questions are not wrapped in div with a data-component so we have to check a different way
    if (document.querySelector(".webwork-button")) {
        s.add("webwork");
    }

    // Load JS for each of the components found.
    const a = [...s].map((value) => {
        let z;
        console.log(`Loading Runestone component: ${value}`);
        try {
            z = (module_map[value] || (() => Promise.resolve()))();
        } catch (e) {
            console.error(`Error loading ${value}:`, e);
        }
        z.error = (msg) => console.error(`Error in ${value}:`, msg);
        return z;
    });

    // Send the Runestone login complete event when all JS is loaded and the pre-login is also complete.
    Promise.all([pre_login_complete_promise, ...a]).then(function () {
        if (!document.body.dataset.reactInUse) {
            document.dispatchEvent(new CustomEvent("runestone:login-complete"));
        }
    });
}

pre_login_complete_promise.then(() => {
    console.log("Runestone pre-login complete");
});

// Load component JS when the document is ready.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runestone_auto_import);
} else {
    runestone_auto_import();
}

// Provide a function to import one specific `Runestone` component.
// the import function inside module_map is async -- runestone_import
// should be awaited when necessary to ensure the import completes
async function runestone_import(component_name) {
    if (module_map_cache[component_name]) {
        return module_map_cache[component_name];
    }
    console.log(
        `Runestone component ${component_name} is being queued for import`,
    );
    const promise = queueImport(component_name);
    module_map_cache[component_name] = promise;
    return promise;
}

async function popupScratchAC() {
    // load the activecode bundle
    await runestone_import("activecode");
    // scratchDiv will be defined if we have already created a scratch
    // activecode.  If its not defined then we need to get it ready to toggle
    if (!eBookConfig.scratchDiv) {
        window.ACFactory.createScratchActivecode();
        let divid = eBookConfig.scratchDiv;
        window.componentMap[divid] = ACFactory.createActiveCode(
            document.getElementById(divid),
            eBookConfig.acDefaultLanguage,
        );
        if (eBookConfig.isLoggedIn) {
            window.componentMap[divid].enableSaveLoad();
        }
    }
    setTimeout(() => {
        window.ACFactory.toggleScratchActivecode();
    }, 100);
}

// Set the directory containing this script as the `path <https://webpack.js.org/guides/public-path/#on-the-fly>`_ for all webpacked scripts.
const script_src = document.currentScript.src;
__webpack_require__.p = script_src.substring(
    0,
    script_src.lastIndexOf("/") + 1,
);

var splice = new _runestone_splice_js_spliceWrapper_ts__WEBPACK_IMPORTED_MODULE_11__.SpliceWrapper();
// The grading interface needs the singleton so it can register the iframes it
// is displaying; see SpliceWrapper.registerGraderFrame.
window.spliceWrapper = splice;

// Manual exports
// ==============
// Webpack's ``output.library`` setting doesn't seem to work with the split chunks plugin; do all exports manually through the ``window`` object instead.

const rc = {};
rc.runestone_import = runestone_import;
rc.runestone_auto_import = runestone_auto_import;
rc.getSwitch = _runestone_common_js_theme_js__WEBPACK_IMPORTED_MODULE_6__.getSwitch;
rc.switchTheme = _runestone_common_js_theme_js__WEBPACK_IMPORTED_MODULE_6__.switchTheme;
rc.popupScratchAC = popupScratchAC;
rc.renderOneComponent = _runestone_common_js_renderComponent_js__WEBPACK_IMPORTED_MODULE_9__.renderOneComponent;
window.componentMap = {};
window.runestoneComponents = rc;


/***/ }

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(moduleId))
/******/ __webpack_require__.O(0, ["vendors-node_modules_marked_lib_marked_esm_js"], () => (__webpack_exec__(80184)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUM7Ozs7Ozs7Ozs7O0FDaExEO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGNBQWMsb0NBQW9DO0FBQ2xEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLEVBQUU7QUFDRjtBQUNBOzs7Ozs7Ozs7Ozs7OztBQzFEQTtBQUNBOztBQUVBOztBQUUrQzs7QUFFL0M7QUFDQSxpQkFBaUIseURBQWE7QUFDOUI7QUFDQTtBQUNBO0FBQ0E7QUFDQSw4QkFBOEIsOENBQThDO0FBQzVFLFNBQVM7QUFDVCxLQUFLO0FBQ0w7QUFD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QUNkO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHNDQUFzQztBQUN0QztBQUNBOztBQUVBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNodEJBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EseUVBQXlFO0FBQ3pFO0FBQ0E7QUFDQTtBQUMrQztBQUNmOztBQUVoQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUEsK0NBQStDO0FBQy9DO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSw4QkFBOEIseURBQWE7QUFDM0M7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsNkNBQTZDLEtBQUs7QUFDbEQ7QUFDQTtBQUNBLE1BQU07QUFDTjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGtCQUFrQixlQUFlLEVBQUUsYUFBYTtBQUNoRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx3QkFBd0IsMENBQU07QUFDOUI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVCxLQUFLO0FBQ0w7QUFDQSxzREFBc0QsZ0JBQWdCO0FBQ3RFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSw2QkFBNkIsS0FBSyxJQUFJLElBQUk7QUFDMUMsU0FBUztBQUNUO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7O0FBRUw7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsMENBQTBDLFlBQVksS0FBSyxNQUFNO0FBQ2pFO0FBQ0E7QUFDQTtBQUNBLDJCQUEyQixNQUFNO0FBQ2pDLHVCQUF1QixZQUFZO0FBQ25DLFNBQVM7QUFDVCw0REFBNEQ7QUFDNUQ7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw4QkFBOEIsVUFBVSxZQUFZLG1DQUFtQztBQUN2RiwyQkFBMkIsWUFBWTtBQUN2QyxhQUFhO0FBQ2IsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUMzYk87QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVPO0FBQ1A7QUFDQTtBQUNBO0FBQ0EsK0NBQStDO0FBQy9DLE1BQU07QUFDTjtBQUNBLGdEQUFnRDtBQUNoRDtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7O0FDMUJBO0FBQ0E7QUFDQTs7QUFFYTs7QUFFc0M7QUFDRztBQUNsQjs7QUFFcEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDhCQUE4QixJQUFJLEdBQUcsNEJBQTRCO0FBQ2pFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFdBQVcsOEJBQThCO0FBQ3pDO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDRFQUE0RSxrQkFBa0IsWUFBWTtBQUMxRztBQUNBLG9CQUFvQjtBQUNwQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFdBQVcsdURBQVU7QUFDckI7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0Isb0RBQU87QUFDdkI7QUFDQSxzQkFBc0IsK0JBQStCO0FBQ3JELHNCQUFzQixlQUFlO0FBQ3JDO0FBQ0E7QUFDQSxvQkFBb0Isb0RBQU8sa0JBQWtCLFNBQVMsSUFBSSxlQUFlO0FBQ3pFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0JBQW9CLG9EQUFPO0FBQzNCO0FBQ0EsMEJBQTBCLHFDQUFxQztBQUMvRCwwQkFBMEIsZUFBZTtBQUN6QztBQUNBO0FBQ0E7QUFDQSxjQUFjO0FBQ2QsZ0JBQWdCLG9EQUFPO0FBQ3ZCO0FBQ0Esc0JBQXNCLHFDQUFxQztBQUMzRCxzQkFBc0IsZUFBZTtBQUNyQztBQUNBO0FBQ0Esb0JBQW9CLG9EQUFPLGtCQUFrQixXQUFXLElBQUksZUFBZTtBQUMzRTtBQUNBO0FBQ0Esb0JBQW9CLG9EQUFPO0FBQzNCO0FBQ0EscUJBQXFCO0FBQ3JCO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixvREFBTyxtQkFBbUIsK0JBQStCO0FBQ3pFO0FBQ0E7QUFDQSxnQkFBZ0Isb0RBQU87QUFDdkI7QUFDQSxpQkFBaUI7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0Isb0RBQU8sbUJBQW1CLCtCQUErQjtBQUN6RTtBQUNBO0FBQ0EsZ0JBQWdCLG9EQUFPO0FBQ3ZCO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CLDhCQUE4QjtBQUNqRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9DQUFvQyw4QkFBOEI7QUFDbEU7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsOEJBQThCO0FBQzlCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZUFBZSw4QkFBOEI7QUFDN0MsY0FBYyw0QkFBNEI7QUFDMUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EscUNBQXFDO0FBQ3JDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsMERBQTBEO0FBQzFEO0FBQ0EsMkJBQTJCLG1FQUFnQjtBQUMzQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLE1BQU07QUFDTjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQiw4QkFBOEI7QUFDL0M7QUFDQTtBQUNBO0FBQ0EsdUJBQXVCLG1DQUFtQyxnQkFBZ0I7QUFDMUU7QUFDQSxTQUFTO0FBQ1QsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUM5WEE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUMyRDs7QUFFM0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRU87QUFDUDtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esa0RBQWtEO0FBQ2xEO0FBQ0E7QUFDQTtBQUNBLHNEQUFzRCxvRUFBbUI7QUFDekU7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDdktBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSw2QkFBNkI7QUFDN0I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ2dDO0FBQ2hDO0FBQ0Esc0JBQXNCO0FBQytCOztBQUVyRDtBQUM0QztBQUNNO0FBQ1I7QUFDYzs7QUFFeEQ7QUFDd0U7QUFDdkI7QUFDRztBQUMwQjtBQUNYO0FBQ0k7O0FBRXZFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esc0JBQXNCLHdqQkFBZ0Q7QUFDdEU7QUFDQTtBQUNBLFFBQVEsc1FBQXdEO0FBQ2hFLG9CQUFvQixvUEFBNkM7QUFDakUsb0JBQW9CLDhKQUE2QztBQUNqRSxxQkFBcUIsMFFBQThDO0FBQ25FLDBCQUEwQix5UEFBMEM7QUFDcEUsb0JBQW9CLDhKQUE2QztBQUNqRSxvQkFBb0IsK1FBQTZDO0FBQ2pFLDBCQUEwQix3UUFBMkM7QUFDckUsb0JBQW9CLGlmQUE2QztBQUNqRSxtQkFBbUIsaVRBQWdEO0FBQ25FLGdCQUFnQiw4SUFBcUM7QUFDckQsMEJBQTBCLDBTQUFvRDtBQUM5RTtBQUNBLFFBQVEsd1FBQXlEO0FBQ2pFLG9CQUFvQiw2SkFBNkM7QUFDakUsdUJBQXVCLDBLQUFtRDtBQUMxRSwyQkFBMkIsaXZDQUF1QztBQUNsRTtBQUNBLG1CQUFtQiwwSkFBMkM7QUFDOUQsbUJBQW1CLG9LQUFnRDtBQUNuRTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTCxtQkFBbUI7QUFDbkI7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx1Q0FBdUMscUJBQXFCO0FBQzVEO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1QsTUFBTTtBQUNOO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxvREFBb0QsTUFBTTtBQUMxRDtBQUNBO0FBQ0EsVUFBVTtBQUNWLDJDQUEyQyxNQUFNO0FBQ2pEO0FBQ0EscURBQXFELE1BQU07QUFDM0Q7QUFDQSxLQUFLOztBQUVMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQTtBQUNBLENBQUM7O0FBRUQ7QUFDQTtBQUNBO0FBQ0EsRUFBRTtBQUNGO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBLCtCQUErQixnQkFBZ0I7QUFDL0M7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQTtBQUNBLHFCQUF1QjtBQUN2QjtBQUNBO0FBQ0E7O0FBRUEsaUJBQWlCLGlGQUFhO0FBQzlCO0FBQ0Esa0JBQWtCO0FBQ2xCOztBQUVBO0FBQ0E7QUFDQSwyRkFBMkY7O0FBRTNGO0FBQ0E7QUFDQTtBQUNBLGVBQWUsb0VBQVM7QUFDeEIsaUJBQWlCLHNFQUFXO0FBQzVCO0FBQ0Esd0JBQXdCLHVGQUFrQjtBQUMxQztBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3B0eHJzLWJvb3RzdHJhcC5sZXNzP2ZmOWIiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vY3NzL3ByZXNlbnRlcl9tb2RlLmxlc3M/Mjg0OSIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9jc3MvbWF0ZXJpYWwtc3ltYm9scy5jc3M/MmQyYiIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9jc3MvdXNlci1oaWdobGlnaHRzLmNzcz9hOTVlIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvc3BsaWNlL2pzL3NwbGljZVdyYXBwZXIudHMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vanMvYXNzaWdubWVudC1uYXYuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vanMvYm9va2Z1bmNzLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL2NvbnNvbGUtY2FwdHVyZS5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9kb211dGlsLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL2RvbmF0aW9uLWFkcy5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9lYm9vay1jb25maWcuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vanMvcGFnZS1wcm9ncmVzcy5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9wcmVzZW50ZXJfbW9kZS5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9wcmV0ZXh0LWlmcmFtZS1yZXNpemUuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vanMvcHJldGV4dC5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9yZW5kZXJDb21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9jb21tb24vanMvcnVuZXN0b25lYmFzZS5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy9zdHVkeWNsdWVzLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL3RoZW1lLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL3VzZXItaGlnaGxpZ2h0cy5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2NvbW1vbi9qcy91c2VyLW1lbnUuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3dlYnBhY2suaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9ydW5lc3RvbmViYXNlLmpzXCI7XG5cbmludGVyZmFjZSBTcGxpY2VNZXNzYWdlRGF0YSB7XG4gICAgc3ViamVjdDogc3RyaW5nO1xuICAgIGFjdGl2aXR5X2lkPzogc3RyaW5nO1xuICAgIHNjb3JlPzogbnVtYmVyO1xuICAgIHN0YXRlPzogdW5rbm93bjtcbiAgICBuYW1lPzogc3RyaW5nO1xuICAgIG1lc3NhZ2VfaWQ/OiBzdHJpbmc7XG4gICAgZnJhbWVfaWQ/OiBzdHJpbmc7XG4gICAgand0Pzogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgU2F2ZWRTdGF0ZVJlc3BvbnNlIHtcbiAgICBkZXRhaWw6IHtcbiAgICAgICAgYW5zd2VyOiB1bmtub3duO1xuICAgIH07XG59XG5cbmludGVyZmFjZSBKd3RQYXlsb2FkIHtcbiAgICBzY29yZTogbnVtYmVyO1xuICAgIFtrZXk6IHN0cmluZ106IHVua25vd247XG59XG5cbmRlY2xhcmUgY29uc3QgZUJvb2tDb25maWc6IHtcbiAgICBjb3Vyc2U6IHN0cmluZztcbiAgICBba2V5OiBzdHJpbmddOiB1bmtub3duO1xufTtcblxuZXhwb3J0IGNsYXNzIFNwbGljZVdyYXBwZXIgZXh0ZW5kcyBSdW5lc3RvbmVCYXNlIHtcbiAgICAvKipcbiAgICAgKiBJZnJhbWVzIHRoZSBncmFkaW5nIGludGVyZmFjZSBpcyBjdXJyZW50bHkgZGlzcGxheWluZywgbWFwcGVkIHRvIHRoZVxuICAgICAqIHNhdmVkIHN0YXRlIG9mIHRoZSBhdHRlbXB0IGJlaW5nIHJldmlld2VkLiBTZWUgYGByZWdpc3RlckdyYWRlckZyYW1lYGAuXG4gICAgICovXG4gICAgZ3JhZGVyRnJhbWVzOiBNYXA8SFRNTElGcmFtZUVsZW1lbnQsIHVua25vd24+ID0gbmV3IE1hcCgpO1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKCk7XG4gICAgICAgIHRoaXMuaW5pdFNwbGljZSgpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFRlbGwgdGhlIHdyYXBwZXIgdGhhdCBgYGZyYW1lYGAgaXMgc2hvd2luZyBvbmUgc3R1ZGVudCdzIGF0dGVtcHQgdG8gYW5cbiAgICAgKiBpbnN0cnVjdG9yIHJhdGhlciB0aGFuIGJlaW5nIHdvcmtlZCBieSBpdHMgb3duZXIuIFdoaWxlIGl0IGlzIHJlZ2lzdGVyZWRcbiAgICAgKiBgYFNQTElDRS5nZXRTdGF0ZWBgIGlzIGFuc3dlcmVkIHdpdGggYGBzdGF0ZWBgIGluc3RlYWQgb2Ygd2hhdGV2ZXIgdGhlXG4gICAgICogc2VydmVyIGhhcyBmb3IgdGhlIGxvZ2dlZC1pbiB1c2VyIC0tIHdoaWNoIHdvdWxkIGJlIHRoZSAqaW5zdHJ1Y3RvcidzKlxuICAgICAqIHdvcmsgLS0gYW5kIGFueXRoaW5nIHRoZSBhY3Rpdml0eSByZXBvcnRzIGJhY2sgaXMgZHJvcHBlZCwgc28gcG9raW5nIGF0XG4gICAgICogaXQgd2hpbGUgZ3JhZGluZyBuZXZlciB3cml0ZXMgdG8gYW4gYW5zd2VyIHRhYmxlLlxuICAgICAqL1xuICAgIHJlZ2lzdGVyR3JhZGVyRnJhbWUoZnJhbWU6IEhUTUxJRnJhbWVFbGVtZW50LCBzdGF0ZTogdW5rbm93bik6IHZvaWQge1xuICAgICAgICB0aGlzLmdyYWRlckZyYW1lcy5zZXQoZnJhbWUsIHN0YXRlKTtcbiAgICB9XG5cbiAgICB1bnJlZ2lzdGVyR3JhZGVyRnJhbWUoZnJhbWU6IEhUTUxJRnJhbWVFbGVtZW50KTogdm9pZCB7XG4gICAgICAgIHRoaXMuZ3JhZGVyRnJhbWVzLmRlbGV0ZShmcmFtZSk7XG4gICAgfVxuXG4gICAgaGFuZGxlR3JhZGVyRnJhbWVNZXNzYWdlKGV2ZW50OiBNZXNzYWdlRXZlbnQ8U3BsaWNlTWVzc2FnZURhdGE+LCBzdGF0ZTogdW5rbm93bik6IHZvaWQge1xuICAgICAgICBpZiAoZXZlbnQuZGF0YS5zdWJqZWN0ID09IFwiU1BMSUNFLmdldFN0YXRlXCIpIHtcbiAgICAgICAgICAgIChldmVudC5zb3VyY2UgYXMgV2luZG93KS5wb3N0TWVzc2FnZShcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2VfaWQ6IGV2ZW50LmRhdGEubWVzc2FnZV9pZCxcbiAgICAgICAgICAgICAgICAgICAgc3ViamVjdDogXCJTUExJQ0UuZ2V0U3RhdGUucmVzcG9uc2VcIixcbiAgICAgICAgICAgICAgICAgICAgc3RhdGU6IHN0YXRlLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgXCIqXCJcbiAgICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2NvcmVzIGFuZCBldmVudHMgcmFpc2VkIGZyb20gYSBncmFkZXIgZnJhbWUgYmVsb25nIHRvIG5vYm9keTogdGhlXG4gICAgICAgIC8vIGluc3RydWN0b3IgaXMgbG9va2luZyBhdCBzb21lb25lIGVsc2UncyBhdHRlbXB0LCBzbyB3ZSBkcm9wIHRoZW0uXG4gICAgfVxuXG4gICAgaW5pdFNwbGljZSgpOiB2b2lkIHtcbiAgICAgICAgLy8gU1BMSUNFIEV2ZW50c1xuICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VcIiwgYXN5bmMgKGV2ZW50OiBNZXNzYWdlRXZlbnQ8U3BsaWNlTWVzc2FnZURhdGE+KSA9PiB7XG4gICAgICAgICAgICB2YXIgc291cmNlSWZyYW1lID0gdGhpcy5zZW5kaW5nSWZyYW1lKGV2ZW50KTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBTcGxpY2VXcmFwcGVyOiByZWNlaXZlZCBtZXNzYWdlIHN1YmplY3Q6ICR7ZXZlbnQuZGF0YS5zdWJqZWN0fSBmcm9tIGlmcmFtZTogJHtzb3VyY2VJZnJhbWUgPyBzb3VyY2VJZnJhbWUuaWQgOiBcInVua25vd25cIn1gKTtcbiAgICAgICAgICAgIGlmIChzb3VyY2VJZnJhbWUgJiYgdGhpcy5ncmFkZXJGcmFtZXMuaGFzKHNvdXJjZUlmcmFtZSkpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmhhbmRsZUdyYWRlckZyYW1lTWVzc2FnZShldmVudCwgdGhpcy5ncmFkZXJGcmFtZXMuZ2V0KHNvdXJjZUlmcmFtZSkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChldmVudC5kYXRhLnN1YmplY3QgPT0gXCJTUExJQ0UucmVwb3J0U2NvcmVBbmRTdGF0ZVwiKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5oYW5kbGVTY29yZUFuZFN0YXRlKGV2ZW50LCBzb3VyY2VJZnJhbWUpO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChldmVudC5kYXRhLnN1YmplY3QgPT0gXCJTUExJQ0Uuc2VuZEV2ZW50XCIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmhhbmRsZVNwbGljZUV2ZW50KGV2ZW50LCBzb3VyY2VJZnJhbWUpO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChldmVudC5kYXRhLnN1YmplY3QgPT0gXCJTUExJQ0UuZ2V0U3RhdGVcIikge1xuICAgICAgICAgICAgICAgIGF3YWl0IHRoaXMuaGFuZGxlR2V0U3RhdGUoZXZlbnQsIHNvdXJjZUlmcmFtZSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgICAgICAgIGV2ZW50Lm9yaWdpbiA9PT0gXCJodHRwczovL3d3dy5teW9wZW5tYXRoLmNvbVwiICYmXG4gICAgICAgICAgICAgICAgdHlwZW9mIGV2ZW50LmRhdGEgPT09IFwic3RyaW5nXCIgJiZcbiAgICAgICAgICAgICAgICAoZXZlbnQuZGF0YSBhcyB1bmtub3duIGFzIHN0cmluZykuaW5kZXhPZihcImx0aS5leHQuaW1hdGhhcy5yZXN1bHRcIikgIT0gLTFcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIC8vIHByb29mIG9mIGNvbmNlcHQgZm9yIE15IE9wZW4gTWF0aFxuICAgICAgICAgICAgICAgIGxldCBtc2dkYXRhID0gSlNPTi5wYXJzZShldmVudC5kYXRhIGFzIHVua25vd24gYXMgc3RyaW5nKTtcbiAgICAgICAgICAgICAgICBsZXQgand0ID0gYmFzaWNQYXJzZUp3dChtc2dkYXRhLmp3dCk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICAgIFwiUmVzdWx0IHJlY2VpdmVkIGZyb20gZnJhbWUgXCIgK1xuICAgICAgICAgICAgICAgICAgICAgICAgbXNnZGF0YS5mcmFtZV9pZCArXG4gICAgICAgICAgICAgICAgICAgICAgICBcIiB3aXRoIHNjb3JlIFwiICtcbiAgICAgICAgICAgICAgICAgICAgICAgIGp3dC5zY29yZVxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgLy8gdG9kbyBzZW5kIHNjb3JlIHRvIHNlcnZlclxuICAgICAgICAgICAgICAgIC8vIGRvZXMgTU9NIGhhdmUgYSB3YXkgdG8gZ2V0IHRoZSBzdGF0ZT9cbiAgICAgICAgICAgICAgICAvLyB0b2RvIHNlbmQgc3RhdGUgdG8gc2VydmVyXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGdldFVuaXF1ZUlEKGV2ZW50OiBNZXNzYWdlRXZlbnQ8U3BsaWNlTWVzc2FnZURhdGE+LCBmcmFtZTogSFRNTElGcmFtZUVsZW1lbnQgfCB1bmRlZmluZWQpOiBzdHJpbmcge1xuICAgICAgICAvLyBEZXRlcm1pbmUgdGhlIHVuaXF1ZSBpZGVudGlmaWVyIGZvciB0aGlzIGFjdGl2aXR5XG4gICAgICAgIC8vIFRoZSBTUExJQ0UgcHJvdG9jb2wgYWxsb3dzIGZvciB0d28gcG9zc2liaWxpdGllc1xuICAgICAgICAvLyAxLiBhY3Rpdml0eV9pZCBpcyB0aGUgdW5pcXVlIGlkIGFzIGFzc2lnbmVkIGJ5IHRoZSBwcm92aWRlclxuICAgICAgICAvLyAyLiBhY3Rpdml0eV9pZCBpcyB0aGUgaWZyYW1lIHNyYyB1cmxcbiAgICAgICAgLy8gaWYgdGhlIGFjdGl2aXR5X2lkIGlzIHNldCB0aGVyZSBtYXkgYWxzbyBiZSBhbm90aGVyIGF0dHJpYnV0ZSBjYWxsZWQgZG9tYWluXG4gICAgICAgIC8vIE9uIFJ1bmVzdG9uZSB3ZSB3aWxsIHRyeSB0byBtYXAgdGhlIGFjdGl2aXR5IHRvIHRoZSBkaXZfaWQgb2YgdGhlIGVuY2xvc2luZyBSUyBjb21wb25lbnRcbiAgICAgICAgLy8gaWYgcG9zc2libGUsIG90aGVyd2lzZSB3ZSB3aWxsIHVzZSB0aGUgYWN0aXZpdHlfaWQgb3IgaWZyYW1lIHNyY1xuICAgICAgICAvLyBJZiBhbiBpbnRlcmFjdGl2ZSBpcyBpbmNsdWRlZCBpbiBhbiBleGVyY2lzZXMgdGhpcyBhbGxvd3MgdXMgdG8gbWFwIHRoZSBzY29yZVxuICAgICAgICAvLyB0byB0aGUgaWQgdGhlIGluc3RydWN0b3IgdXNlZCB0byBhc3NpZ24gdGhlIHByb2JsZW0uXG4gICAgICAgIGlmIChmcmFtZSkge1xuICAgICAgICAgICAgbGV0IHJzRGl2ID0gZnJhbWUuY2xvc2VzdChcIltkYXRhLWNvbXBvbmVudF1cIik7XG4gICAgICAgICAgICBpZiAocnNEaXYpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcnNEaXYuaWQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGxvY2F0aW9uID0gZXZlbnQuZGF0YS5hY3Rpdml0eV9pZDtcbiAgICAgICAgaWYgKCFsb2NhdGlvbikge1xuICAgICAgICAgICAgaWYgKGZyYW1lKSB7XG4gICAgICAgICAgICAgICAgbG9jYXRpb24gPSBmcmFtZS5zcmM7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGxvY2F0aW9uID0gXCJ1bmtub3duXCI7XG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAgICAgICAgICAgXCJDb3VsZCBub3QgZmluZCBpZnJhbWUgdGhhdCBzZW50IHRoZSBTUExJQ0UgZXZlbnRcIlxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGxvY2F0aW9uO1xuICAgIH1cblxuICAgIGhhbmRsZVNjb3JlQW5kU3RhdGUoZXZlbnQ6IE1lc3NhZ2VFdmVudDxTcGxpY2VNZXNzYWdlRGF0YT4sIGZyYW1lOiBIVE1MSUZyYW1lRWxlbWVudCB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZyhcIkdvdCBTUExJQ0UucmVwb3J0U2NvcmVBbmRTdGF0ZVwiKTtcbiAgICAgICAgY29uc29sZS5sb2coZXZlbnQuZGF0YS5hY3Rpdml0eV9pZCk7XG4gICAgICAgIGNvbnNvbGUubG9nKGV2ZW50LmRhdGEuc2NvcmUpO1xuICAgICAgICBjb25zb2xlLmxvZyhldmVudC5kYXRhLnN0YXRlKTtcbiAgICAgICAgbGV0IGxvY2F0aW9uID0gdGhpcy5nZXRVbmlxdWVJRChldmVudCwgZnJhbWUpO1xuICAgICAgICB0aGlzLmxvZ0Jvb2tFdmVudCh7XG4gICAgICAgICAgICBldmVudDogZXZlbnQuZGF0YS5zdWJqZWN0LFxuICAgICAgICAgICAgZGl2X2lkOiBsb2NhdGlvbixcbiAgICAgICAgICAgIGFjdDogYHNjb3JlOiAke2V2ZW50LmRhdGEuc2NvcmV9YCxcbiAgICAgICAgICAgIHNjb3JlOiBldmVudC5kYXRhLnNjb3JlLFxuICAgICAgICAgICAgcGVyY2VudDogZXZlbnQuZGF0YS5zY29yZSxcbiAgICAgICAgICAgIGNvcnJlY3Q6IGV2ZW50LmRhdGEuc2NvcmUgPT0gMS4wID8gdHJ1ZSA6IGZhbHNlLFxuICAgICAgICAgICAgYW5zd2VyOiBKU09OLnN0cmluZ2lmeShldmVudC5kYXRhLnN0YXRlKSxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgc2VuZGluZ0lmcmFtZShldmVudDogTWVzc2FnZUV2ZW50KTogSFRNTElGcmFtZUVsZW1lbnQgfCB1bmRlZmluZWQge1xuICAgICAgICAvLyBkZXRlcm1pbmUgdGhlIGlmcmFtZSB0aGF0IHNlbnQgdGhlIGV2ZW50XG4gICAgICAgIC8vIHlvdSB3b3VsZCB0aGluayB0aGF0IGV2ZW50LnNvdXJjZSB3b3VsZCBiZSB0aGUgaWZyYW1lXG4gICAgICAgIC8vIGJ1dCBpdCBpcyBub3QgYW5kIGdldHRpbmcgdGhlIGxvY2F0aW9uIG91dCBvZiBldmVudC5zb3VyY2VcbiAgICAgICAgLy8gY3JlYXRlcyBDT1JTIGlzc3Vlcy5cbiAgICAgICAgZm9yIChjb25zdCBmIG9mIGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwiaWZyYW1lXCIpKSB7XG4gICAgICAgICAgICBpZiAoZi5jb250ZW50V2luZG93ID09PSBldmVudC5zb3VyY2UpIHJldHVybiBmO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuXG4gICAgYXN5bmMgZ2V0U2F2ZWRTdGF0ZShsb2NhdGlvbjogc3RyaW5nKTogUHJvbWlzZTxTYXZlZFN0YXRlUmVzcG9uc2UgfCBudWxsPiB7XG4gICAgICAgIC8vIGZldGNoIHRoZSBzdGF0ZSBmcm9tIHRoZSBzZXJ2ZXJcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXCIvbnMvYXNzZXNzbWVudC9yZXN1bHRzXCIsIHtcbiAgICAgICAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgICAgICAgICAgIGRpdl9pZDogbG9jYXRpb24sXG4gICAgICAgICAgICAgICAgICAgIGNvdXJzZTogZUJvb2tDb25maWcuY291cnNlLFxuICAgICAgICAgICAgICAgICAgICBldmVudDogXCJTUExJQ0UuZ2V0U3RhdGVcIixcbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgSFRUUCBlcnJvciEgc3RhdHVzOiAke3Jlc3BvbnNlLnN0YXR1c31gKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGRhdGE6IFNhdmVkU3RhdGVSZXNwb25zZSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICAgICAgICAgIHJldHVybiBkYXRhO1xuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIFNQTElDRSBzdGF0ZTpcIiwgZXJyb3IpO1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhc3luYyBoYW5kbGVHZXRTdGF0ZShldmVudDogTWVzc2FnZUV2ZW50PFNwbGljZU1lc3NhZ2VEYXRhPiwgZnJhbWU6IEhUTUxJRnJhbWVFbGVtZW50IHwgdW5kZWZpbmVkKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiR290IFNQTElDRS5nZXRTdGF0ZVwiKTtcbiAgICAgICAgY29uc29sZS5sb2coZXZlbnQuZGF0YS5hY3Rpdml0eV9pZCk7XG4gICAgICAgIGNvbnNvbGUubG9nKGV2ZW50LmRhdGEuc3RhdGUpO1xuICAgICAgICAvLyBzdWJqZWN0IGlzIFNQTElDRS5nZXRTdGF0ZS5yZXNwb25zZVxuICAgICAgICBsZXQgbG9jYXRpb24gPSB0aGlzLmdldFVuaXF1ZUlEKGV2ZW50LCBmcmFtZSk7XG4gICAgICAgIGxldCByZXMgPSBhd2FpdCB0aGlzLmdldFNhdmVkU3RhdGUobG9jYXRpb24pO1xuICAgICAgICBsZXQgc3RhdGUgPSByZXM/LmRldGFpbC5hbnN3ZXI7XG4gICAgICAgIChldmVudC5zb3VyY2UgYXMgV2luZG93KS5wb3N0TWVzc2FnZShcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlX2lkOiBldmVudC5kYXRhLm1lc3NhZ2VfaWQsXG4gICAgICAgICAgICAgICAgc3ViamVjdDogXCJTUExJQ0UuZ2V0U3RhdGUucmVzcG9uc2VcIixcbiAgICAgICAgICAgICAgICBzdGF0ZTogc3RhdGUsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgXCIqXCJcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBoYW5kbGVTcGxpY2VFdmVudChldmVudDogTWVzc2FnZUV2ZW50PFNwbGljZU1lc3NhZ2VEYXRhPiwgZnJhbWU6IEhUTUxJRnJhbWVFbGVtZW50IHwgdW5kZWZpbmVkKTogdm9pZCB7XG4gICAgICAgIC8vIGhhbmRsZSBnZW5lcmljIFNQTElDRSBldmVudHMsIHN1Y2ggYXMgbG9nZ2VkIGNsaWNrc1xuICAgICAgICAvLyBvciBvdGhlciBldmVudHMuICBTUExJQ0UgZG9lcyBub3QgcmVxdWlyZSB0aGF0IHdlIGRvXG4gICAgICAgIC8vIGFueXRoaW5nIHdpdGggdGhlbSwgYnV0IGluIGtlZXBpbmcgd2l0aCBvdXIgdHJhZGl0aW9uXG4gICAgICAgIC8vIHdlIHdpbGwgc2F2ZSB0aGVtIHRvIHRoZSB1c2VpbmZvIHRhYmxlIGluIHRoZSBkYXRhYmFzZVxuICAgICAgICAvLyBpbiBjYXNlIHRoZXkgcHJvdmUgdG8gYmUgdXNlZnVsIGZvciByZXNlYXJjaCBsYXRlclxuICAgICAgICBjb25zb2xlLmxvZyhcIkdvdCBTUExJQ0Uuc2VuZEV2ZW50XCIpO1xuICAgICAgICBjb25zb2xlLmxvZyhldmVudC5kYXRhLmFjdGl2aXR5X2lkKTtcbiAgICAgICAgY29uc29sZS5sb2coZXZlbnQuZGF0YS5uYW1lKTtcbiAgICAgICAgbGV0IGxvY2F0aW9uID0gdGhpcy5nZXRVbmlxdWVJRChldmVudCwgZnJhbWUpO1xuICAgICAgICB0aGlzLmxvZ0Jvb2tFdmVudCh7XG4gICAgICAgICAgICBldmVudDogZXZlbnQuZGF0YS5zdWJqZWN0LFxuICAgICAgICAgICAgZGl2X2lkOiBsb2NhdGlvbixcbiAgICAgICAgICAgIGFjdDogZXZlbnQuZGF0YS5uYW1lIHx8IFwidW5rbm93blwiLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyB0aGVzZSBzdHVicyBhcmUgbm90IGltcGxlbWVudGVkLCBidXQgYXJlIHJlcXVpcmVkIGJ5IHRoZSBSdW5lc3RvbmVCYXNlIGNsYXNzXG4gICAgY2hlY2tMb2NhbFN0b3JhZ2UoKTogdm9pZCB7fVxuICAgIHNldExvY2FsU3RvcmFnZSgpOiB2b2lkIHt9XG4gICAgcmVzdG9yZUFuc3dlcnMoKTogdm9pZCB7fVxuICAgIGRpc2FibGVJbnRlcmFjdGlvbigpOiB2b2lkIHt9XG59XG5cbmZ1bmN0aW9uIGJhc2ljUGFyc2VKd3QodG9rZW46IHN0cmluZyk6IEp3dFBheWxvYWQge1xuICAgIHZhciBiYXNlNjRVcmwgPSB0b2tlbi5zcGxpdChcIi5cIilbMV07XG4gICAgdmFyIGJhc2U2NCA9IGJhc2U2NFVybC5yZXBsYWNlKC8tL2csIFwiK1wiKS5yZXBsYWNlKC9fL2csIFwiL1wiKTtcbiAgICB2YXIganNvblBheWxvYWQgPSBkZWNvZGVVUklDb21wb25lbnQoXG4gICAgICAgIHdpbmRvd1xuICAgICAgICAgICAgLmF0b2IoYmFzZTY0KVxuICAgICAgICAgICAgLnNwbGl0KFwiXCIpXG4gICAgICAgICAgICAubWFwKGZ1bmN0aW9uIChjOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgICAgICAgICAgICAgIHJldHVybiBcIiVcIiArIChcIjAwXCIgKyBjLmNoYXJDb2RlQXQoMCkudG9TdHJpbmcoMTYpKS5zbGljZSgtMik7XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLmpvaW4oXCJcIilcbiAgICApO1xuICAgIHJldHVybiBKU09OLnBhcnNlKGpzb25QYXlsb2FkKSBhcyBKd3RQYXlsb2FkO1xufVxuIiwiLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBSZWFkaW5nLWFzc2lnbm1lbnQgbmF2aWdhdGlvblxuLy9cbi8vIFdoZW4gYSBzdHVkZW50IG9wZW5zIGEgcmVhZGluZyBhc3NpZ25tZW50LCB0aGUgYXNzaWdubWVudCBwYWdlIHN0b3JlcyBpdCBpblxuLy8gbG9jYWxTdG9yYWdlIGFzIGBgY3VycmVudEFzc2lnbm1lbnRJbmZvXzxjb3Vyc2U+YGAuIEJvb2sgcGFnZXMgdGhlbiBzaG93XG4vLyB3aGVyZSB0aGUgc3R1ZGVudCBpcyBpbiB0aGUgYXNzaWdubWVudDpcbi8vXG4vLyAgIEFjdGl2ZSBhc3NpZ25tZW50OiBbQ2ggMTUgcmVhZGluZ11cbi8vICAgUGFnZSAzIG9mIDcsIFtCYWNrIHRvIHBhZ2UgMiBvZiA3OiAuLi5dICAgICAgICAgICAgKHRvcCBvZiBwYWdlKVxuLy8gICAuLi5cbi8vICAgQWN0aXZlIGFzc2lnbm1lbnQ6IFtDaCAxNSByZWFkaW5nXVxuLy8gICBbQ29udGludWUgdG8gcGFnZSA0IG9mIDc6IC4uLl0gICAgICAgICAgICAgICAgICAgICAoYm90dG9tIG9mIHBhZ2UpXG4vL1xuLy8gb3IsIG9uIGEgcGFnZSB0aGF0IGlzIG5vdCBvbmUgb2YgdGhlIHJlYWRpbmdzLCBhIG5vdGljZSB3aXRoIGEgbGluayB0b1xuLy8gbGVhdmUgdGhlIGFzc2lnbm1lbnQuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZnVuY3Rpb24gYXNzaWdubWVudFN0b3JhZ2VLZXkoKSB7XG4gICAgcmV0dXJuIGBjdXJyZW50QXNzaWdubWVudEluZm9fJHtlQm9va0NvbmZpZy5jb3Vyc2V9YDtcbn1cblxuZnVuY3Rpb24gZm9yZ2V0QXNzaWdubWVudCgpIHtcbiAgICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbShhc3NpZ25tZW50U3RvcmFnZUtleSgpKTtcbn1cblxuZnVuY3Rpb24gcGFyYWdyYXBoKHRleHQgPSBcIlwiKSB7XG4gICAgY29uc3QgcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgIHAudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHJldHVybiBwO1xufVxuXG5mdW5jdGlvbiBsaW5rKGhyZWYsIHRleHQpIHtcbiAgICBjb25zdCBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFcIik7XG4gICAgYS5ocmVmID0gaHJlZjtcbiAgICBhLnRleHRDb250ZW50ID0gdGV4dDtcbiAgICByZXR1cm4gYTtcbn1cblxuLyoqIFRydWUgd2hlbiBhbnkgYWN0aXZpdHkgb24gdGhpcyBwYWdlIGlzIG9uZSBvZiB0aGUgYXNzaWdubWVudCdzIHF1ZXN0aW9ucy4gKi9cbmZ1bmN0aW9uIHBhZ2VIYXNBc3NpZ25lZEFjdGl2aXR5KHF1ZXN0aW9ucykge1xuICAgIGxldCBwYWdlRXhlcmNpc2VzID0gT2JqZWN0LmtleXMod2luZG93LmNvbXBvbmVudE1hcCB8fCB7fSk7XG4gICAgaWYgKHBhZ2VFeGVyY2lzZXMubGVuZ3RoID09IDApIHtcbiAgICAgICAgcGFnZUV4ZXJjaXNlcyA9IEFycmF5LmZyb20oXG4gICAgICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiW2RhdGEtY29tcG9uZW50XVwiKSxcbiAgICAgICAgICAgIChlbCkgPT4gZWwuaWQsXG4gICAgICAgICk7XG4gICAgfVxuICAgIHJldHVybiBwYWdlRXhlcmNpc2VzLnNvbWUoKGV4KSA9PiBxdWVzdGlvbnMuaW5jbHVkZXMoZXgpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZFJlYWRpbmdMaXN0KCkge1xuICAgIGNvbnN0IGFzc2lnbm1lbnRfaW5mb19zdHJpbmcgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbShhc3NpZ25tZW50U3RvcmFnZUtleSgpKTtcbiAgICBpZiAoIWFzc2lnbm1lbnRfaW5mb19zdHJpbmcgfHwgIWVCb29rQ29uZmlnLnJlYWRpbmdzKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYXNzaWdubWVudF9pbmZvID0gSlNPTi5wYXJzZShhc3NpZ25tZW50X2luZm9fc3RyaW5nKTtcbiAgICBjb25zdCByZWFkaW5nX25hbWVzID0gYXNzaWdubWVudF9pbmZvLnJlYWRpbmdOYW1lcztcblxuICAgIGNvbnN0IGFjdGl2ZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgYWN0aXZlLnRleHRDb250ZW50ID0gXCJBY3RpdmUgYXNzaWdubWVudDogXCI7XG4gICAgYWN0aXZlLmFwcGVuZChcbiAgICAgICAgbGluayhcbiAgICAgICAgICAgIGAvYXNzaWdubWVudC9zdHVkZW50L2RvQXNzaWdubWVudD9hc3NpZ25tZW50X2lkPSR7YXNzaWdubWVudF9pbmZvLmlkfWAsXG4gICAgICAgICAgICBhc3NpZ25tZW50X2luZm8ubmFtZSxcbiAgICAgICAgKSxcbiAgICApO1xuXG4gICAgY29uc3QgZXhpdF9saW5rID0gbGluayh3aW5kb3cubG9jYXRpb24ucGF0aG5hbWUsIFwiIEV4aXQgQXNzaWdubWVudFwiKTtcbiAgICBleGl0X2xpbmsuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGZvcmdldEFzc2lnbm1lbnQpO1xuXG4gICAgLy8gUmVhZGluZ3MgYXJlIG5hbWVkIGJ5IHRoZSBsYXN0IHR3byBwYXRoIHBhcnRzIChjaGFwdGVyL3BhZ2UuaHRtbCksIG9yXG4gICAgLy8gaW4gYSBQcmVUZVh0IGJvb2ssIHdoZXJlIGV2ZXJ5IHBhZ2Ugc2l0cyBpbiBvbmUgZGlyZWN0b3J5LCBieSB0aGUgbGFzdC5cbiAgICBjb25zdCBjdXJfcGF0aF9wYXJ0cyA9IHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZS5zcGxpdChcIi9cIik7XG4gICAgbGV0IG5hbWUgPSBjdXJfcGF0aF9wYXJ0cy5zbGljZSgtMikuam9pbihcIi9cIik7XG4gICAgY29uc3QgcHR4Ym9vayA9IGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LmNvbnRhaW5zKFwicHJldGV4dFwiKTtcbiAgICBsZXQgZW5kTG9wID0gMjtcbiAgICBpZiAocHR4Ym9vaykge1xuICAgICAgICBlQm9va0NvbmZpZy5yZWFkaW5ncyA9IGVCb29rQ29uZmlnLnJlYWRpbmdzLm1hcCgocikgPT5cbiAgICAgICAgICAgIHIuc3BsaXQoXCIvXCIpLnBvcCgpLFxuICAgICAgICApO1xuICAgICAgICBuYW1lID0gbmFtZS5zcGxpdChcIi9cIikucG9wKCk7XG4gICAgICAgIGVuZExvcCA9IDE7XG4gICAgfVxuICAgIGNvbnN0IHJlYWRpbmdVcmwgPSAocmVhZGluZykgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgLi4uY3VyX3BhdGhfcGFydHMuc2xpY2UoMCwgY3VyX3BhdGhfcGFydHMubGVuZ3RoIC0gZW5kTG9wKSxcbiAgICAgICAgICAgIHJlYWRpbmcsXG4gICAgICAgIF0uam9pbihcIi9cIik7XG5cbiAgICBjb25zdCBwb3NpdGlvbiA9IGVCb29rQ29uZmlnLnJlYWRpbmdzLmluZGV4T2YobmFtZSk7XG4gICAgY29uc3QgbnVtX3JlYWRpbmdzID0gZUJvb2tDb25maWcucmVhZGluZ3MubGVuZ3RoO1xuXG4gICAgLy8gVG9wIG9mIHRoZSBwYWdlLiBCdWlsdCBmaXJzdDogdGhlIGJvdHRvbSByZXVzZXMgYGFjdGl2ZWAgaXRzZWxmLCBzb1xuICAgIC8vIHRoZXNlIGNvcGllcyBtdXN0IGJlIHRha2VuIGJlZm9yZSBpdCBpcyBjaGFuZ2VkLlxuICAgIGxldCBmc3QgPSBhY3RpdmUuY2xvbmVOb2RlKHRydWUpO1xuICAgIGlmIChwb3NpdGlvbiA+IDApIHtcbiAgICAgICAgY29uc3QgdHh0ID0gcGFyYWdyYXBoKGBQYWdlICR7cG9zaXRpb24gKyAxfSBvZiAke251bV9yZWFkaW5nc30sIGApO1xuICAgICAgICB0eHQuYXBwZW5kKFxuICAgICAgICAgICAgbGluayhcbiAgICAgICAgICAgICAgICByZWFkaW5nVXJsKGVCb29rQ29uZmlnLnJlYWRpbmdzW3Bvc2l0aW9uIC0gMV0pLFxuICAgICAgICAgICAgICAgIGBCYWNrIHRvIHBhZ2UgJHtwb3NpdGlvbn0gb2YgJHtudW1fcmVhZGluZ3N9OiAke3JlYWRpbmdfbmFtZXNbcG9zaXRpb24gLSAxXX0uYCxcbiAgICAgICAgICAgICksXG4gICAgICAgICk7XG4gICAgICAgIGZzdC5hcHBlbmQodHh0KTtcbiAgICB9IGVsc2UgaWYgKHBvc2l0aW9uID09IDApIHtcbiAgICAgICAgZnN0LmFwcGVuZChwYXJhZ3JhcGgoYFBhZ2UgMSBvZiAke251bV9yZWFkaW5nc30uYCkpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFRoaXMgaXNuJ3QgYSByZWFkaW5nIHBhZ2UgaW4gdGhlIGFzc2lnbm1lbnQ7IGl0IG1heSBzdGlsbCBoYXZlXG4gICAgICAgIC8vIGFjdGl2aXRpZXMgdGhhdCBhcmUgYXNzaWduZWQuXG4gICAgICAgIGNvbnN0IHR4dCA9IHBhcmFncmFwaChcbiAgICAgICAgICAgIHBhZ2VIYXNBc3NpZ25lZEFjdGl2aXR5KGFzc2lnbm1lbnRfaW5mby5xdWVzdGlvbnMpXG4gICAgICAgICAgICAgICAgPyBcIlRoaXMgcGFnZSBoYXMgYWN0aXZpdGllcyBhc3NpZ25lZCB0byB0aGUgY3VycmVudCBhc3NpZ25tZW50LlwiXG4gICAgICAgICAgICAgICAgOiBcIk5vdGljZTogdGhpcyBwYWdlIGlzIG5vdCBwYXJ0IG9mIHRoZSBhc3NpZ25tZW50LlwiLFxuICAgICAgICApO1xuICAgICAgICB0eHQuYXBwZW5kKGV4aXRfbGluayk7XG4gICAgICAgIGZzdC5hcHBlbmQodHh0KTtcbiAgICB9XG5cbiAgICAvLyBCb3R0b20gb2YgdGhlIHBhZ2UuXG4gICAgbGV0IHNuZDtcbiAgICBpZiAocG9zaXRpb24gPT0gbnVtX3JlYWRpbmdzIC0gMSkge1xuICAgICAgICAvLyBubyBtb3JlIHJlYWRpbmdzXG4gICAgICAgIHNuZCA9IGFjdGl2ZTtcbiAgICAgICAgc25kLmFwcGVuZChcbiAgICAgICAgICAgIHBhcmFncmFwaChcbiAgICAgICAgICAgICAgICBgUGFnZSAke251bV9yZWFkaW5nc30gb2YgJHtudW1fcmVhZGluZ3N9OiAke3JlYWRpbmdfbmFtZXNbcG9zaXRpb25dfWAsXG4gICAgICAgICAgICApLFxuICAgICAgICApO1xuICAgIH0gZWxzZSBpZiAocG9zaXRpb24gPj0gMCkge1xuICAgICAgICBzbmQgPSBhY3RpdmU7XG4gICAgICAgIGNvbnN0IHR4dCA9IHBhcmFncmFwaCgpO1xuICAgICAgICB0eHQuYXBwZW5kKFxuICAgICAgICAgICAgbGluayhcbiAgICAgICAgICAgICAgICByZWFkaW5nVXJsKGVCb29rQ29uZmlnLnJlYWRpbmdzW3Bvc2l0aW9uICsgMV0pLFxuICAgICAgICAgICAgICAgIGBDb250aW51ZSB0byBwYWdlICR7cG9zaXRpb24gKyAyfSBvZiAke251bV9yZWFkaW5nc306ICR7cmVhZGluZ19uYW1lc1twb3NpdGlvbiArIDFdfWAsXG4gICAgICAgICAgICApLFxuICAgICAgICApO1xuICAgICAgICBzbmQuYXBwZW5kKHR4dCk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgc25kID0gYWN0aXZlLmNsb25lTm9kZSh0cnVlKTtcbiAgICAgICAgY29uc3QgdHh0ID0gcGFyYWdyYXBoKFxuICAgICAgICAgICAgXCJOb3RpY2U6IHRoaXMgcGFnZSBpcyBub3QgcGFydCBvZiB0aGUgYXNzaWdubWVudC4gVG8gcmVtb3ZlIHRoaXMgd2FybmluZyBjbGljayBcIixcbiAgICAgICAgKTtcbiAgICAgICAgY29uc3QgZXhpdF9jbG9uZSA9IGV4aXRfbGluay5jbG9uZU5vZGUodHJ1ZSk7XG4gICAgICAgIGV4aXRfY2xvbmUuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGZvcmdldEFzc2lnbm1lbnQpO1xuICAgICAgICB0eHQuYXBwZW5kKGV4aXRfY2xvbmUpO1xuICAgICAgICBzbmQuYXBwZW5kKHR4dCk7XG4gICAgfVxuXG4gICAgY29uc3QgdG9wID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICB0b3AuY2xhc3NOYW1lID0gXCJwdHgtcnVuZXN0b25lLWNvbnRhaW5lclwiO1xuICAgIGZzdC5jbGFzc05hbWUgPSBcInJ1bmVzdG9uZSBhc3NpZ25tZW50LW5hdiB0b3AtYXNzaWdubWVudC1uYXZcIjtcbiAgICB0b3AuYXBwZW5kKGZzdCk7XG5cbiAgICBjb25zdCBib3R0b20gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIGJvdHRvbS5jbGFzc05hbWUgPSBcInB0eC1ydW5lc3RvbmUtY29udGFpbmVyXCI7XG4gICAgc25kLmNsYXNzTmFtZSA9IFwicnVuZXN0b25lIGFzc2lnbm1lbnQtbmF2IGJvdHRvbS1hc3NpZ25tZW50LW5hdlwiO1xuICAgIGJvdHRvbS5hcHBlbmQoc25kKTtcblxuICAgIGlmIChwdHhib29rKSB7XG4gICAgICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInB0eC1jb250ZW50XCIpO1xuICAgICAgICBpZiAoY29udGVudCkge1xuICAgICAgICAgICAgY29udGVudC5pbnNlcnRCZWZvcmUodG9wLCBjb250ZW50LmZpcnN0Q2hpbGQpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHBjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzY3Byb2dyZXNzY29udGFpbmVyXCIpO1xuICAgICAgICBpZiAocGMpIHtcbiAgICAgICAgICAgIHBjLnN0eWxlLm1hcmdpbkJvdHRvbSA9IFwiMjBweFwiO1xuICAgICAgICAgICAgcGMuYXBwZW5kQ2hpbGQoYm90dG9tKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IG1haW5Db250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJtYWluLWNvbnRlbnRcIik7XG4gICAgaWYgKG1haW5Db250ZW50KSB7XG4gICAgICAgIG1haW5Db250ZW50Lmluc2VydEJlZm9yZSh0b3AsIG1haW5Db250ZW50LmZpcnN0Q2hpbGQpO1xuICAgICAgICBtYWluQ29udGVudC5hcHBlbmRDaGlsZChib3R0b20pO1xuICAgIH1cbn1cbiIsIi8qKlxuICpcbiAqIFVzZXI6IGJtaWxsZXJcbiAqIE9yaWdpbmFsOiAyMDExLTA0LTIwXG4gKiBEYXRlOiAyMDE5LTA2LTE0XG4gKiBUaW1lOiAyOjAxIFBNXG4gKiBUaGlzIGNoYW5nZSBtYXJrcyB0aGUgYmVnaW5uaW5nIG9mIHZlcnNpb24gNC4wIG9mIHRoZSBydW5lc3RvbmUgY29tcG9uZW50c1xuICogTG9naW4vbG9nb3V0IGlzIG5vIGxvbmdlciBoYW5kbGVkIHRocm91Z2ggamF2YXNjcmlwdCBidXQgcmF0aGVyIHNlcnZlciBzaWRlLlxuICogTWFueSBvZiB0aGUgY29tcG9uZW50cyBkZXBlbmQgb24gdGhlIHJ1bmVzdG9uZTpsb2dpbiBldmVudCBzbyB3ZSB3aWxsIGtlZXAgdGhhdFxuICogZm9yIG5vdyB0byBrZWVwIHRoZSBjaHVybiBmYWlybHkgbWluaW1hbC5cbiAqL1xuXG4vKlxuXG4gQ29weXJpZ2h0IChDKSAyMDExICBCcmFkIE1pbGxlciAgYm9uZWxha2VAZ21haWwuY29tXG5cbiBUaGlzIHByb2dyYW0gaXMgZnJlZSBzb2Z0d2FyZTogeW91IGNhbiByZWRpc3RyaWJ1dGUgaXQgYW5kL29yIG1vZGlmeVxuIGl0IHVuZGVyIHRoZSB0ZXJtcyBvZiB0aGUgR05VIEdlbmVyYWwgUHVibGljIExpY2Vuc2UgYXMgcHVibGlzaGVkIGJ5XG4gdGhlIEZyZWUgU29mdHdhcmUgRm91bmRhdGlvbiwgZWl0aGVyIHZlcnNpb24gMyBvZiB0aGUgTGljZW5zZSwgb3JcbiAoYXQgeW91ciBvcHRpb24pIGFueSBsYXRlciB2ZXJzaW9uLlxuXG4gVGhpcyBwcm9ncmFtIGlzIGRpc3RyaWJ1dGVkIGluIHRoZSBob3BlIHRoYXQgaXQgd2lsbCBiZSB1c2VmdWwsXG4gYnV0IFdJVEhPVVQgQU5ZIFdBUlJBTlRZOyB3aXRob3V0IGV2ZW4gdGhlIGltcGxpZWQgd2FycmFudHkgb2ZcbiBNRVJDSEFOVEFCSUxJVFkgb3IgRklUTkVTUyBGT1IgQSBQQVJUSUNVTEFSIFBVUlBPU0UuICBTZWUgdGhlXG4gR05VIEdlbmVyYWwgUHVibGljIExpY2Vuc2UgZm9yIG1vcmUgZGV0YWlscy5cblxuIFlvdSBzaG91bGQgaGF2ZSByZWNlaXZlZCBhIGNvcHkgb2YgdGhlIEdOVSBHZW5lcmFsIFB1YmxpYyBMaWNlbnNlXG4gYWxvbmcgd2l0aCB0aGlzIHByb2dyYW0uICBJZiBub3QsIHNlZSA8aHR0cDovL3d3dy5nbnUub3JnL2xpY2Vuc2VzLz4uXG5cbiAqL1xuXG4vLyBQYWdlIHNldHVwIGZvciBldmVyeSBSdW5lc3RvbmUgcGFnZTogbG9naW4gc3RhdGUsIG5hdmJhciwgdGhlIHByb2dyZXNzIGJhcixcbi8vIHRoZSByZWFkaW5nLWFzc2lnbm1lbnQgYmFubmVyLCBkb25hdGlvbiBhcHBlYWxzLCBhbmQgdGhlIHNpZ25hbCB0aGF0IGxldHNcbi8vIGNvbXBvbmVudHMgbG9hZC4gVGhlIHBpZWNlcyBsaXZlIGluIHRoZWlyIG93biBtb2R1bGVzOyB0aGlzIG9uZSB3aXJlcyB0aGVtXG4vLyB0byB0aGUgcGFnZSdzIGxpZmVjeWNsZSBldmVudHMuXG4vL1xuLy8gZWJvb2stY29uZmlnLmpzIG11c3Qgc3RheSBmaXJzdDogaXQgYXBwbGllcyB0aGUgc2VydmVyJ3MgZUJvb2tDb25maWcgdmFsdWVzXG4vLyB3aGVuIGV2YWx1YXRlZCwgYmVmb3JlIGFueSBvdGhlciBtb2R1bGUgcmVhZHMgZUJvb2tDb25maWcuIGNvbnNvbGUtY2FwdHVyZS5qc1xuLy8gY29tZXMgbmV4dCBzbyBpdCBidWZmZXJzIGFzIG11Y2ggb2YgdGhlIHBhZ2UncyBjb25zb2xlIG91dHB1dCBhcyBpdCBjYW4uXG5pbXBvcnQgXCIuL2Vib29rLWNvbmZpZy5qc1wiO1xuaW1wb3J0IFwiLi9jb25zb2xlLWNhcHR1cmUuanNcIjtcbmltcG9ydCB7XG4gICAgY291cnNlTm90U3RhcnRlZE1lc3NhZ2UsXG4gICAgaW5pdFBhZ2VQcm9ncmVzcyxcbiAgICBpc0NvdXJzZVN0YXJ0ZWQsXG59IGZyb20gXCIuL3BhZ2UtcHJvZ3Jlc3MuanNcIjtcbmltcG9ydCB7IGFkZFJlYWRpbmdMaXN0IH0gZnJvbSBcIi4vYXNzaWdubWVudC1uYXYuanNcIjtcbmltcG9ydCB7IG1heWJlQWRkU3R1ZHlDbHVlc1dpZGdldCB9IGZyb20gXCIuL3N0dWR5Y2x1ZXMuanNcIjtcbmltcG9ydCB7IHBsYWNlQWRDb3B5IH0gZnJvbSBcIi4vZG9uYXRpb24tYWRzLmpzXCI7XG5pbXBvcnQgeyBidWlsZFVzZXJNZW51IH0gZnJvbSBcIi4vdXNlci1tZW51LmpzXCI7XG5cbmZ1bmN0aW9uIGdldENvb2tpZShuYW1lKSB7XG4gICAgY29uc3QgdmFsdWUgPSBgOyAke2RvY3VtZW50LmNvb2tpZX1gO1xuICAgIGNvbnN0IHBhcnRzID0gdmFsdWUuc3BsaXQoYDsgJHtuYW1lfT1gKTtcbiAgICBpZiAocGFydHMubGVuZ3RoID09PSAyKSByZXR1cm4gcGFydHMucG9wKCkuc3BsaXQoXCI7XCIpLnNoaWZ0KCk7XG59XG5cbi8qKiBUcnVlIHdoZW4gdGhlIFJTX2luZm8gY29va2llIGFscmVhZHkgcmVjb3JkcyB0aGlzIGJyb3dzZXIncyB0aW1lem9uZS4gKi9cbmZ1bmN0aW9uIHRpbWV6b25lQ29va2llTWF0Y2hlcyhkYXRhKSB7XG4gICAgbGV0IFJTX2luZm8gPSBnZXRDb29raWUoXCJSU19pbmZvXCIpO1xuICAgIGlmICghUlNfaW5mbykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIGxldCBjbGVhbmVkID0gUlNfaW5mby5yZXBsYWNlKC9cXFxcMDU0L2csIFwiLFwiKTsgLy8gaGFuZGxlIG9jdGFsIGNvbW1hIGVuY29kaW5nXG4gICAgICAgIGxldCBpbmZvID0gSlNPTi5wYXJzZShkZWNvZGVVUklDb21wb25lbnQoY2xlYW5lZCkpO1xuICAgICAgICBpbmZvID0gSlNPTi5wYXJzZShkZWNvZGVVUklDb21wb25lbnQoaW5mbykpO1xuICAgICAgICBpZiAoXG4gICAgICAgICAgICBpbmZvLnRpbWV6b25lID09PSBkYXRhLnRpbWV6b25lICYmXG4gICAgICAgICAgICBpbmZvLnR6X29mZnNldCA9PT0gZGF0YS50aW1lem9uZW9mZnNldFxuICAgICAgICApIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgIFwiVGltZXpvbmUgY29va2llIG1hdGNoZXMsIG5vdCBzZW5kaW5nIHRpbWV6b25lIHRvIHNlcnZlclwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgXCJFcnJvciBwYXJzaW5nIFJTX2luZm8gY29va2llLCBzZW5kaW5nIHRpbWV6b25lIHRvIHNlcnZlclwiLFxuICAgICAgICApO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbi8qKlxuICogVGVsbCB0aGUgc2VydmVyIHRoaXMgYnJvd3NlcidzIHRpbWV6b25lLCB1bmxlc3MgdGhlIFJTX2luZm8gY29va2llIHNob3dzIGl0XG4gKiBhbHJlYWR5IGtub3dzLiBUaGUgc2VydmVyIGFuc3dlcnMgYnkgc2V0dGluZyB0aGF0IGNvb2tpZS5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gc3luY1RpbWV6b25lKCkge1xuICAgIGxldCBkYXRhID0ge1xuICAgICAgICB0aW1lem9uZW9mZnNldDogbmV3IERhdGUoKS5nZXRUaW1lem9uZU9mZnNldCgpIC8gNjAsXG4gICAgICAgIHRpbWV6b25lOiBJbnRsLkRhdGVUaW1lRm9ybWF0KCkucmVzb2x2ZWRPcHRpb25zKCkudGltZVpvbmUsXG4gICAgfTtcbiAgICBpZiAodGltZXpvbmVDb29raWVNYXRjaGVzKGRhdGEpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgbGV0IHJlcXVlc3QgPSBuZXcgUmVxdWVzdChcbiAgICAgICAgYCR7ZUJvb2tDb25maWcubmV3X3NlcnZlcl9wcmVmaXh9L2xvZ2dlci9zZXRfdHpfb2Zmc2V0YCxcbiAgICAgICAge1xuICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGRhdGEpLFxuICAgICAgICAgICAgaGVhZGVyczogbmV3IEhlYWRlcnMoe1xuICAgICAgICAgICAgICAgIFwiQ29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiLFxuICAgICAgICAgICAgICAgIEFjY2VwdDogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgfSxcbiAgICApO1xuICAgIHRyeSB7XG4gICAgICAgIGxldCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHJlcXVlc3QpO1xuICAgICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKGBGYWlsZWQgdG8gc2V0IHRpbWV6b25lISAke3Jlc3BvbnNlLnN0YXR1c1RleHR9YCk7XG4gICAgICAgIH1cbiAgICAgICAgYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcihgRXJyb3Igc2V0dGluZyB0aW1lem9uZSAke2V9YCk7XG4gICAgfVxufVxuXG4vLyBQVFggZ2VuZXJhdGVkIHBhZ2VzIG1heSBoYXZlIHN0YWxlIEhUTUwuIEZvcmNpYmx5IHJlLXJlbmRlciB0aGUgY29udGVudFxuLy8gb2YgdGhlIHByb2dyZXNzIGNvbnRhaW5lci4gQW55IGxvZ2ljIHRoYXQgbW9kaWZpZXMgdGhlIHByb2dyZXNzIGNvbnRhaW5lclxuLy8gc2hvdWxkIGJlIGRvbmUgYWZ0ZXIgdGhpcyBwb2ludCwgb3IgaXQgd2lsbCBiZSBvdmVyd3JpdHRlbi5cbmZ1bmN0aW9uIHJlc2V0UHJvZ3Jlc3NDb250YWluZXIoKSB7XG4gICAgY29uc3Qgc2Nwcm9ncmVzc2NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwic2Nwcm9ncmVzc2NvbnRhaW5lclwiKTtcbiAgICBpZiAoc2Nwcm9ncmVzc2NvbnRhaW5lcilcbiAgICAgICAgc2Nwcm9ncmVzc2NvbnRhaW5lci5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgICA8ZGl2IGlkPVwic2Nwcm9ncmVzcy1hY3Rpdml0eS1jb3VudFwiPlxuICAgICAgICAgICAgICAgIFlvdSBoYXZlIGF0dGVtcHRlZCA8c3BhbiBpZD1cInNjcHJvZ3Jlc3N0b3RhbFwiPjwvc3Bhbj4gb2ZcbiAgICAgICAgICAgICAgICA8c3BhbiBpZD1cInNjcHJvZ3Jlc3Nwb3NzXCI+PC9zcGFuPiBhY3Rpdml0aWVzIG9uIHRoaXMgcGFnZS5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBpZD1cInN1YmNoYXB0ZXJwcm9ncmVzc1wiIGFyaWEtbGFiZWw9XCJQYWdlIHByb2dyZXNzXCI+PC9kaXY+XG4gICAgICAgIGA7XG59XG5cbmZ1bmN0aW9uIGFkZENvdXJzZU5vdFN0YXJ0ZWRXYXJuaW5nKCkge1xuICAgIGNvbnN0IHB0eENvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInB0eC1jb250ZW50XCIpO1xuICAgIGlmICghcHR4Q29udGVudCkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHdhcm5pbmdDb250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIHdhcm5pbmdDb250YWluZXIuY2xhc3NOYW1lID0gXCJwdHgtcnVuZXN0b25lLWNvbnRhaW5lclwiO1xuICAgIGNvbnN0IHdhcm5pbmdEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIHdhcm5pbmdEaXYuY2xhc3NOYW1lID0gXCJjb3Vyc2Utbm90LXN0YXJ0ZWQtd2FybmluZyBhbGVydCBhbGVydC1kYW5nZXJcIjtcbiAgICB3YXJuaW5nRGl2LnRleHRDb250ZW50ID0gY291cnNlTm90U3RhcnRlZE1lc3NhZ2UoKTtcbiAgICB3YXJuaW5nQ29udGFpbmVyLmFwcGVuZENoaWxkKHdhcm5pbmdEaXYpO1xuICAgIHB0eENvbnRlbnQuaW5zZXJ0QmVmb3JlKHdhcm5pbmdDb250YWluZXIsIHB0eENvbnRlbnQuZmlyc3RDaGlsZCk7XG59XG5cbmZ1bmN0aW9uIHNldHVwTG9nZ2VkSW5QYWdlKCkge1xuICAgIGlmICghZUJvb2tDb25maWcuaXNJbnN0cnVjdG9yKSB7XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiaXBfZHJvcGRvd25fbGlua1wiKT8ucmVtb3ZlKCk7XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiaW5zdF9wZWVyX2xpbmtcIik/LnJlbW92ZSgpO1xuICAgIH1cbiAgICBkb2N1bWVudC5kaXNwYXRjaEV2ZW50KG5ldyBFdmVudChcInJ1bmVzdG9uZTpsb2dpblwiKSk7XG4gICAgYWRkUmVhZGluZ0xpc3QoKTtcbiAgICBpZiAoIWlzQ291cnNlU3RhcnRlZCgpKSB7XG4gICAgICAgIGFkZENvdXJzZU5vdFN0YXJ0ZWRXYXJuaW5nKCk7XG4gICAgfVxuICAgIG1heWJlQWRkU3R1ZHlDbHVlc1dpZGdldCgpO1xuICAgIHJldHVybiBgdXNlcm5hbWU6ICR7ZUJvb2tDb25maWcudXNlcm5hbWV9YDtcbn1cblxuZnVuY3Rpb24gc2V0dXBMb2dnZWRPdXRQYWdlKCkge1xuICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEV2ZW50KFwicnVuZXN0b25lOmxvZ291dFwiKSk7XG4gICAgbGV0IGJ3ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJicm93c2luZ193YXJuaW5nXCIpO1xuICAgIGlmIChidykge1xuICAgICAgICBidy5pbm5lckhUTUwgPVxuICAgICAgICAgICAgXCI8cCBjbGFzcz0nbmF2YmFyX21lc3NhZ2UnPlNhdmluZyBhbmQgTG9nZ2luZyBhcmUgRGlzYWJsZWQ8L3A+XCI7XG4gICAgfVxuICAgIGxldCBhdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYWRfd2FybmluZ1wiKTtcbiAgICBpZiAoYXcpIHtcbiAgICAgICAgYXcuaW5uZXJIVE1MID1cbiAgICAgICAgICAgIFwiPHAgY2xhc3M9J25hdmJhcl9tZXNzYWdlJz7wn5qrIExvZy1pbiB0byBSZW1vdmUgPGEgaHJlZj0nL2FkbWluL2xlZ2FsL2Fkcyc+QWRzITwvYT4g8J+aqyAmbmJzcDs8L3A+XCI7XG4gICAgfVxuICAgIHJldHVybiBcIk5vdCBsb2dnZWQgaW5cIjtcbn1cblxuYXN5bmMgZnVuY3Rpb24gaGFuZGxlUGFnZVNldHVwKCkge1xuICAgIGlmIChlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcykge1xuICAgICAgICBhd2FpdCBzeW5jVGltZXpvbmUoKTtcbiAgICB9XG4gICAgcmVzZXRQcm9ncmVzc0NvbnRhaW5lcigpO1xuXG4gICAgY29uc29sZS5sb2coYFRoaXMgcGFnZSBzZXJ2ZWQgYnkgJHtlQm9va0NvbmZpZy5zZXJ2ZWRfYnl9YCk7XG4gICAgY29uc3QgbWVzcyA9IGVCb29rQ29uZmlnLmlzTG9nZ2VkSW5cbiAgICAgICAgPyBzZXR1cExvZ2dlZEluUGFnZSgpXG4gICAgICAgIDogc2V0dXBMb2dnZWRPdXRQYWdlKCk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5sb2dnZWRpbnVzZXJcIikuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgZWwuaW5uZXJIVE1MID0gbWVzcztcbiAgICB9KTtcblxuICAgIGluaXRQYWdlUHJvZ3Jlc3MoZUJvb2tDb25maWcuYWN0aXZpdGllcyk7XG4gICAgbm90aWZ5UnVuZXN0b25lQ29tcG9uZW50cygpO1xufVxuXG5mdW5jdGlvbiBzZXR1cE5hdmJhckxvZ2dlZEluKCkge1xuICAgIGNvbnN0IHByb2ZpbGVMaW5rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwcm9maWxlbGlua1wiKTtcbiAgICBpZiAocHJvZmlsZUxpbmspIHByb2ZpbGVMaW5rLnN0eWxlLnJlbW92ZVByb3BlcnR5KFwiZGlzcGxheVwiKTtcbiAgICBjb25zdCBwYXNzd29yZExpbmsgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInBhc3N3b3JkbGlua1wiKTtcbiAgICBpZiAocGFzc3dvcmRMaW5rKSBwYXNzd29yZExpbmsuc3R5bGUucmVtb3ZlUHJvcGVydHkoXCJkaXNwbGF5XCIpO1xuICAgIGNvbnN0IHJlZ2lzdGVyTGluayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVnaXN0ZXJsaW5rXCIpO1xuICAgIGlmIChyZWdpc3RlckxpbmspIHJlZ2lzdGVyTGluay5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcImxpLmxvZ2lub3V0XCIpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICAgIGVsLmlubmVySFRNTCA9ICc8YSBocmVmPVwiL2FkbWluL2F1dGgvbG9nb3V0XCI+TG9nIE91dDwvYT4nO1xuICAgIH0pO1xufVxuZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInJ1bmVzdG9uZTpsb2dpblwiLCBzZXR1cE5hdmJhckxvZ2dlZEluKTtcblxuZnVuY3Rpb24gc2V0dXBOYXZiYXJMb2dnZWRPdXQoKSB7XG4gICAgaWYgKCFlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcykge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnNvbGUubG9nKFwic2V0dXAgbmF2YmFyIGZvciBsb2dnZWQgb3V0XCIpO1xuICAgIGNvbnN0IHJlZ2lzdGVyTGluayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVnaXN0ZXJsaW5rXCIpO1xuICAgIGlmIChyZWdpc3RlckxpbmspIHJlZ2lzdGVyTGluay5zdHlsZS5yZW1vdmVQcm9wZXJ0eShcImRpc3BsYXlcIik7XG4gICAgZm9yIChjb25zdCBpZCBvZiBbXG4gICAgICAgIFwicHJvZmlsZWxpbmtcIixcbiAgICAgICAgXCJwYXNzd29yZGxpbmtcIixcbiAgICAgICAgXCJpcF9kcm9wZG93bl9saW5rXCIsXG4gICAgICAgIFwiaW5zdF9wZWVyX2xpbmtcIixcbiAgICBdKSB7XG4gICAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO1xuICAgICAgICBpZiAoZWwpIGVsLnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcbiAgICB9XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcImxpLmxvZ2lub3V0XCIpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICAgIGVsLmlubmVySFRNTCA9XG4gICAgICAgICAgICAnPGEgaHJlZj1cIicgKyBlQm9va0NvbmZpZy5hcHAgKyAnL2RlZmF1bHQvdXNlci9sb2dpblwiPkxvZ2luPC9hPic7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5mb290ZXJcIikuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgZWwuaW5uZXJIVE1MID0gXCJ1c2VyIG5vdCBsb2dnZWQgaW5cIjtcbiAgICB9KTtcbn1cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJydW5lc3RvbmU6bG9nb3V0XCIsIHNldHVwTmF2YmFyTG9nZ2VkT3V0KTtcblxuZnVuY3Rpb24gbm90aWZ5UnVuZXN0b25lQ29tcG9uZW50cygpIHtcbiAgICAvLyBSdW5lc3RvbmUgY29tcG9uZW50cyB3YWl0IHVudGlsIGxvZ2luIHByb2Nlc3MgaXMgb3ZlciB0byBsb2FkIGNvbXBvbmVudHMgYmVjYXVzZSBvZiBzdG9yYWdlIGlzc3Vlcy4gVGhpcyB0cmlnZ2VycyB0aGUgYGR5bmFtaWMgaW1wb3J0IG1hY2hpbmVyeWAsIHdoaWNoIHRoZW4gc2VuZHMgdGhlIGxvZ2luIGNvbXBsZXRlIHNpZ25hbCB3aGVuIHRoaXMgYW5kIGFsbCBkeW5hbWljIGltcG9ydHMgYXJlIGZpbmlzaGVkLlxuICAgIGNvbnNvbGUubG9nKFwidHJpZ2dlcmluZyBydW5lc3RvbmU6cHJlLWxvZ2luLWNvbXBsZXRlXCIpO1xuICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEV2ZW50KFwicnVuZXN0b25lOnByZS1sb2dpbi1jb21wbGV0ZVwiKSk7XG59XG5cbi8vIGluaXRpYWxpemUgc3R1ZmZcbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJET01Db250ZW50TG9hZGVkXCIsIGZ1bmN0aW9uICgpIHtcbiAgICBpZiAoZUJvb2tDb25maWcpIHtcbiAgICAgICAgaGFuZGxlUGFnZVNldHVwKCk7XG4gICAgICAgIHBsYWNlQWRDb3B5KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKHR5cGVvZiBlQm9va0NvbmZpZyA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgXCJlQm9va0NvbmZpZyBpcyBub3QgZGVmaW5lZC4gIFRoaXMgcGFnZSBtdXN0IG5vdCBiZSBzZXQgdXAgZm9yIFJ1bmVzdG9uZVwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgIH1cbn0pO1xuXG4vLyBUaGUgdXNlciBtZW51IGlzIHJlZ2lzdGVyZWQgb24gd2luZG93LCBzbyBpdCBpcyBidWlsdCBhZnRlciB0aGUgcGFnZSBzZXR1cFxuLy8gbGlzdGVuZXIgYWJvdmUgKG9uIGRvY3VtZW50KSBoYXMgcnVuLlxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJET01Db250ZW50TG9hZGVkXCIsIGJ1aWxkVXNlck1lbnUpO1xuXG4vLyBUaGUgYG1vZGU9YnJvd3NpbmdgIHF1ZXJ5IHN0cmluZyBoYXMgdG8gc3Vydml2ZSBuYXZpZ2F0aW9uIGJldHdlZW4gYm9va1xuLy8gcGFnZXMuIEl0IG11c3QgZ28gYmVmb3JlIGFueSAjYW5jaG9yOiB0aGUgc2VydmVyIGlnbm9yZXMgZXZlcnl0aGluZyBhZnRlclxuLy8gdGhlICMsIGxpa2UgYSBjb21tZW50LlxuZnVuY3Rpb24gcHJvcGFnYXRlQnJvd3NpbmdNb2RlKCkge1xuICAgIGlmICghbG9jYXRpb24uaHJlZi5pbmNsdWRlcyhcIm1vZGU9YnJvd3NpbmdcIikpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBsZXQgcXVlcnlTdHJpbmcgPSBcIj9tb2RlPWJyb3dzaW5nXCI7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcImFcIikuZm9yRWFjaCgobGluaykgPT4ge1xuICAgICAgICBsZXQgYW5jaG9yVGV4dCA9IFwiXCI7XG4gICAgICAgIGlmIChcbiAgICAgICAgICAgIGxpbmsuaHJlZi5pbmNsdWRlcyhcImJvb2tzL3B1Ymxpc2hlZFwiKSAmJlxuICAgICAgICAgICAgIWxpbmsuaHJlZi5pbmNsdWRlcyhcIj9tb2RlPWJyb3dzaW5nXCIpXG4gICAgICAgICkge1xuICAgICAgICAgICAgaWYgKGxpbmsuaHJlZi5pbmNsdWRlcyhcIiNcIikpIHtcbiAgICAgICAgICAgICAgICBsZXQgYVBvaW50ID0gbGluay5ocmVmLmluZGV4T2YoXCIjXCIpO1xuICAgICAgICAgICAgICAgIGFuY2hvclRleHQgPSBsaW5rLmhyZWYuc3Vic3RyaW5nKGFQb2ludCk7XG4gICAgICAgICAgICAgICAgbGluay5ocmVmID0gbGluay5ocmVmLnN1YnN0cmluZygwLCBhUG9pbnQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGluay5ocmVmID0gbGluay5ocmVmLmluY2x1ZGVzKFwiP1wiKVxuICAgICAgICAgICAgICAgID8gbGluay5ocmVmICsgcXVlcnlTdHJpbmcucmVwbGFjZShcIj9cIiwgXCImXCIpICsgYW5jaG9yVGV4dFxuICAgICAgICAgICAgICAgIDogbGluay5ocmVmICsgcXVlcnlTdHJpbmcgKyBhbmNob3JUZXh0O1xuICAgICAgICB9XG4gICAgfSk7XG59XG5cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwibG9hZFwiLCBmdW5jdGlvbiAoKSB7XG4gICAgLy8gYWRkIHRoZSB2aWRlbyBwbGF5IGJ1dHRvbiBvdmVybGF5IGltYWdlXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi52aWRlby1wbGF5LW92ZXJsYXlcIikuZm9yRWFjaChmdW5jdGlvbiAoZWwpIHtcbiAgICAgICAgZWwuc3R5bGUuYmFja2dyb3VuZEltYWdlID1cbiAgICAgICAgICAgIFwidXJsKCd7e3BhdGh0bygnX3N0YXRpYy9wbGF5X292ZXJsYXlfaWNvbi5wbmcnLCAxKX19JylcIjtcbiAgICB9KTtcblxuICAgIC8vIFRoaXMgZnVuY3Rpb24gaXMgbmVlZGVkIHRvIGFsbG93IHRoZSBkcm9wZG93biBzZWFyY2ggYmFyIHRvIHdvcms7XG4gICAgLy8gVGhlIGRlZmF1bHQgYmVoYXZpb3VyIGlzIHRoYXQgdGhlIGRyb3Bkb3duIG1lbnUgY2xvc2VzIHdoZW4gc29tZXRoaW5nIGluXG4gICAgLy8gaXQgKGxpa2UgdGhlIHNlYXJjaCBiYXIpIGlzIGNsaWNrZWRcbiAgICBkb2N1bWVudFxuICAgICAgICAucXVlcnlTZWxlY3RvckFsbChcIi5kcm9wZG93biBpbnB1dCwgLmRyb3Bkb3duIGxhYmVsXCIpXG4gICAgICAgIC5mb3JFYWNoKGZ1bmN0aW9uIChlbCkge1xuICAgICAgICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGZ1bmN0aW9uIChlKSB7XG4gICAgICAgICAgICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcblxuICAgIHByb3BhZ2F0ZUJyb3dzaW5nTW9kZSgpO1xufSk7XG4iLCIvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIENvbnNvbGUgY2FwdHVyZSBmb3IgcHJvYmxlbSByZXBvcnRzXG4vL1xuLy8gVGhlIGJyb3dzZXIgZ2l2ZXMgcGFnZSBzY3JpcHRzIG5vIHdheSB0byByZWFkIHdoYXQgaXMgYWxyZWFkeSBpbiB0aGUgZGV2dG9vbHNcbi8vIGNvbnNvbGUsIHNvIHdlIGJ1ZmZlciBjb25zb2xlIG91dHB1dCBvdXJzZWx2ZXMgZnJvbSB0aGUgbW9tZW50IHRoaXMgbW9kdWxlIGlzXG4vLyBldmFsdWF0ZWQuICBUaGUgYnVmZmVyIGlzIHdyaXR0ZW4gdGhyb3VnaCB0byBzZXNzaW9uU3RvcmFnZSAoZGVib3VuY2VkLCBhbmRcbi8vIGFnYWluIG9uIHBhZ2VoaWRlKSBzbyB0aGUgXCJSZXBvcnQgYSBQcm9ibGVtXCIgZm9ybSBjYW4gYWx3YXlzIHJlYWQgaXQgYmFja1xuLy8gaW50byBhIGhpZGRlbiBmaWVsZCwgbGV0dGluZyByZWNlbnQgbG9nIG91dHB1dCBhbmQgdW5jYXVnaHQgZXJyb3JzIHJpZGUgYWxvbmdcbi8vIHdpdGggdGhlIHJlcG9ydC4gIFdlIGNhbid0IHJlbHkgb24gc3Rhc2hpbmcgaXQgb25seSB3aGVuIHRoZSBQcm9ibGVtIFJlcG9ydFxuLy8gbGluayBpcyBjbGlja2VkOiBhIGJlZm9yZXVubG9hZCBcIkxlYXZlIHNpdGU/XCIgcHJvbXB0IChlLmcuIGZyb20gdGltZWQgZXhhbXMpXG4vLyBjYW4gZ2V0IGluIHRoZSB3YXkgb2YgdGhhdC5cbi8vXG4vLyBUaGUga2V5IGlzIHJlYWQgYmFjayBieSBjb21wb25lbnRzL3JzcHR4L3RlbXBsYXRlcy9hZG1pbi9wcm9ibGVtX3JlcG9ydC5odG1sLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5leHBvcnQgY29uc3QgUlNfQ09OU09MRV9MT0dfS0VZID0gXCJyc19jb25zb2xlX2xvZ1wiO1xuY29uc3QgUlNfTE9HX0JVRkZFUl9NQVggPSAyMDA7XG5jb25zdCBSU19MT0dfUEVSU0lTVF9ERUxBWV9NUyA9IDUwMDtcbmNvbnN0IHJzQ29uc29sZUJ1ZmZlciA9IFtdO1xubGV0IHJzUGVyc2lzdFRpbWVyID0gbnVsbDtcblxuLyoqIFJlY2VudCBidWZmZXJlZCBjb25zb2xlIG91dHB1dCwgbmV3ZXN0IGxhc3QsIGFzIGEgc2luZ2xlIHN0cmluZy4gKi9cbmV4cG9ydCBmdW5jdGlvbiByc0dldENvbnNvbGVMb2coKSB7XG4gICAgcmV0dXJuIHJzQ29uc29sZUJ1ZmZlci5qb2luKFwiXFxuXCIpO1xufVxuXG4vKiogV3JpdGUgdGhlIGJ1ZmZlciB0byBzZXNzaW9uU3RvcmFnZSBub3csIGNhbmNlbGxpbmcgYW55IHBlbmRpbmcgd3JpdGUuICovXG5leHBvcnQgZnVuY3Rpb24gcnNQZXJzaXN0Q29uc29sZUxvZygpIHtcbiAgICBpZiAocnNQZXJzaXN0VGltZXIpIHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHJzUGVyc2lzdFRpbWVyKTtcbiAgICAgICAgcnNQZXJzaXN0VGltZXIgPSBudWxsO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBzZXNzaW9uU3RvcmFnZS5zZXRJdGVtKFJTX0NPTlNPTEVfTE9HX0tFWSwgcnNHZXRDb25zb2xlTG9nKCkpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgLy8gc2Vzc2lvblN0b3JhZ2UgbWF5IGJlIHVuYXZhaWxhYmxlIChlLmcuIHByaXZhdGUgbW9kZSkgb3IgZnVsbDsgdGhlXG4gICAgICAgIC8vIHJlcG9ydCBmb3JtIHNpbXBseSB3b24ndCBiZSBwcmVmaWxsZWQgd2l0aCB0aGUgbG9nLlxuICAgIH1cbn1cblxuZnVuY3Rpb24gcnNTY2hlZHVsZVBlcnNpc3QoKSB7XG4gICAgaWYgKCFyc1BlcnNpc3RUaW1lcikge1xuICAgICAgICByc1BlcnNpc3RUaW1lciA9IHNldFRpbWVvdXQoXG4gICAgICAgICAgICByc1BlcnNpc3RDb25zb2xlTG9nLFxuICAgICAgICAgICAgUlNfTE9HX1BFUlNJU1RfREVMQVlfTVMsXG4gICAgICAgICk7XG4gICAgfVxufVxuXG5mdW5jdGlvbiByc0Zvcm1hdExvZ0FyZyhhcmcpIHtcbiAgICBpZiAodHlwZW9mIGFyZyA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIGFyZztcbiAgICBpZiAoYXJnIGluc3RhbmNlb2YgRXJyb3IpIHJldHVybiBgJHthcmcubmFtZX06ICR7YXJnLm1lc3NhZ2V9YDtcbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gSlNPTi5zdHJpbmdpZnkoYXJnKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIHJldHVybiBTdHJpbmcoYXJnKTtcbiAgICB9XG59XG5cbmZ1bmN0aW9uIHJzUmVjb3JkTG9nKGxldmVsLCBhcmdzKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbGluZSA9IGBbJHtsZXZlbH1dICR7QXJyYXkuZnJvbShhcmdzKS5tYXAocnNGb3JtYXRMb2dBcmcpLmpvaW4oXCIgXCIpfWA7XG4gICAgICAgIHJzQ29uc29sZUJ1ZmZlci5wdXNoKGxpbmUpO1xuICAgICAgICBpZiAocnNDb25zb2xlQnVmZmVyLmxlbmd0aCA+IFJTX0xPR19CVUZGRVJfTUFYKSByc0NvbnNvbGVCdWZmZXIuc2hpZnQoKTtcbiAgICAgICAgcnNTY2hlZHVsZVBlcnNpc3QoKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIC8vIE5ldmVyIGxldCBsb2cgY2FwdHVyZSB0aHJvdyBhbmQgYnJlYWsgdGhlIHBhZ2UuXG4gICAgfVxufVxuXG4oZnVuY3Rpb24gaW5zdGFsbENvbnNvbGVDYXB0dXJlKCkge1xuICAgIGlmICh3aW5kb3cuX19yc0NvbnNvbGVDYXB0dXJlSW5zdGFsbGVkKSByZXR1cm47XG4gICAgd2luZG93Ll9fcnNDb25zb2xlQ2FwdHVyZUluc3RhbGxlZCA9IHRydWU7XG4gICAgZm9yIChjb25zdCBsZXZlbCBvZiBbXCJsb2dcIiwgXCJpbmZvXCIsIFwid2FyblwiLCBcImVycm9yXCJdKSB7XG4gICAgICAgIGNvbnN0IG9yaWcgPSBjb25zb2xlW2xldmVsXSA/IGNvbnNvbGVbbGV2ZWxdLmJpbmQoY29uc29sZSkgOiBudWxsO1xuICAgICAgICBjb25zb2xlW2xldmVsXSA9IGZ1bmN0aW9uICguLi5hcmdzKSB7XG4gICAgICAgICAgICByc1JlY29yZExvZyhsZXZlbCwgYXJncyk7XG4gICAgICAgICAgICBpZiAob3JpZykgb3JpZyguLi5hcmdzKTtcbiAgICAgICAgfTtcbiAgICB9XG4gICAgLy8gY29uc29sZS5sb2coKSBuZXZlciBzZWVzIHVuY2F1Z2h0IGVycm9ycyBvciByZWplY3RlZCBwcm9taXNlcywgc28gbGlzdGVuXG4gICAgLy8gZm9yIHRob3NlIGRpcmVjdGx5LlxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwiZXJyb3JcIiwgKGUpID0+IHtcbiAgICAgICAgaWYgKGUubWVzc2FnZSkge1xuICAgICAgICAgICAgcnNSZWNvcmRMb2coXCJ1bmNhdWdodFwiLCBbXG4gICAgICAgICAgICAgICAgYCR7ZS5tZXNzYWdlfSBAICR7ZS5maWxlbmFtZSB8fCBcIj9cIn06JHtlLmxpbmVubyB8fCBcIj9cIn1gLFxuICAgICAgICAgICAgXSk7XG4gICAgICAgIH1cbiAgICB9KTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcInVuaGFuZGxlZHJlamVjdGlvblwiLCAoZSkgPT4ge1xuICAgICAgICByc1JlY29yZExvZyhcInByb21pc2VcIiwgW3JzRm9ybWF0TG9nQXJnKGUucmVhc29uKV0pO1xuICAgIH0pO1xuICAgIC8vIENhdGNoIGFueXRoaW5nIGxvZ2dlZCBpbnNpZGUgdGhlIGRlYm91bmNlIHdpbmRvdyBiZWZvcmUgd2UgbmF2aWdhdGUgYXdheS5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcInBhZ2VoaWRlXCIsIHJzUGVyc2lzdENvbnNvbGVMb2cpO1xufSkoKTtcbiIsIi8qICoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG4gKiB8ZG9jbmFtZXwgLSBzbWFsbCBET00gaGVscGVyc1xuICogKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcbiAqIEhlbHBlcnMgdGhhdCByZXBsYWNlIGNvbW1vbiBqUXVlcnkgaWRpb21zIGFzIGNvbXBvbmVudHMgYXJlIG1pZ3JhdGVkIHRvXG4gKiBwbGFpbiBET00gQVBJcy5cbiAqL1xuXG5jb25zdCByYnJhY2UgPSAvXig/Olxce1tcXHdcXFddKlxcfXxcXFtbXFx3XFxXXSpcXF0pJC87XG5cbi8qKlxuICogUmVhZCBhIGRhdGEtKiBhdHRyaWJ1dGUgd2l0aCB0aGUgc2FtZSB0eXBlIGNvZXJjaW9uIGpRdWVyeSdzIC5kYXRhKClcbiAqIHBlcmZvcm1lZDogXCJ0cnVlXCIvXCJmYWxzZVwiL1wibnVsbFwiIGJlY29tZSB0aGVpciBKUyB2YWx1ZXMsIG51bWVyaWMgc3RyaW5nc1xuICogYmVjb21lIG51bWJlcnMsIEpTT04tbG9va2luZyBzdHJpbmdzIGFyZSBwYXJzZWQsIGV2ZXJ5dGhpbmcgZWxzZSBpc1xuICogcmV0dXJuZWQgYXMgYSBzdHJpbmcuIFJldHVybnMgdW5kZWZpbmVkIHdoZW4gdGhlIGF0dHJpYnV0ZSBpcyBhYnNlbnQuXG4gKlxuICogQHBhcmFtIHtFbGVtZW50fSBlbGVtZW50XG4gKiBAcGFyYW0ge3N0cmluZ30gbmFtZSAtIHRoZSBwYXJ0IG9mIHRoZSBhdHRyaWJ1dGUgbmFtZSBhZnRlciBcImRhdGEtXCJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldERhdGFWYWx1ZShlbGVtZW50LCBuYW1lKSB7XG4gICAgY29uc3QgZGF0YSA9IGVsZW1lbnQuZ2V0QXR0cmlidXRlKGBkYXRhLSR7bmFtZX1gKTtcbiAgICBpZiAoZGF0YSA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAoZGF0YSA9PT0gXCJ0cnVlXCIpIHJldHVybiB0cnVlO1xuICAgIGlmIChkYXRhID09PSBcImZhbHNlXCIpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoZGF0YSA9PT0gXCJudWxsXCIpIHJldHVybiBudWxsO1xuICAgIC8vIE9ubHkgY29udmVydCB0byBhIG51bWJlciBpZiBpdCBkb2Vzbid0IGNoYW5nZSB0aGUgc3RyaW5nLlxuICAgIGlmIChkYXRhID09PSArZGF0YSArIFwiXCIpIHJldHVybiArZGF0YTtcbiAgICBpZiAocmJyYWNlLnRlc3QoZGF0YSkpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHJldHVybiBKU09OLnBhcnNlKGRhdGEpO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICByZXR1cm4gZGF0YTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZGF0YTtcbn1cblxuLyoqXG4gKiBTaG93IG9yIGhpZGUgYW4gZWxlbWVudCBieSB0b2dnbGluZyBpbmxpbmUgZGlzcGxheSwgbGlrZSBqUXVlcnkncyAudG9nZ2xlKCkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB0b2dnbGVEaXNwbGF5KGVsZW1lbnQpIHtcbiAgICBpZiAoIWVsZW1lbnQpIHJldHVybjtcbiAgICBpZiAoaXNIaWRkZW4oZWxlbWVudCkpIHtcbiAgICAgICAgZWxlbWVudC5zdHlsZS5kaXNwbGF5ID0gXCJcIjtcbiAgICAgICAgaWYgKGlzSGlkZGVuKGVsZW1lbnQpKSB7XG4gICAgICAgICAgICBlbGVtZW50LnN0eWxlLmRpc3BsYXkgPSBcImJsb2NrXCI7XG4gICAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgICBlbGVtZW50LnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcbiAgICB9XG59XG5cbmZ1bmN0aW9uIGlzSGlkZGVuKGVsZW1lbnQpIHtcbiAgICBpZiAoZWxlbWVudC5zdHlsZS5kaXNwbGF5ID09PSBcIm5vbmVcIikgcmV0dXJuIHRydWU7XG4gICAgY29uc3Qgd2luID0gZWxlbWVudC5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3O1xuICAgIHJldHVybiB3aW4uZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KS5kaXNwbGF5ID09PSBcIm5vbmVcIjtcbn1cblxuLyoqXG4gKiBXaWR0aCBvZiBhbiBlbGVtZW50IGluY2x1ZGluZyBtYXJnaW5zLCBsaWtlIGpRdWVyeSdzIC5vdXRlcldpZHRoKHRydWUpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gb3V0ZXJXaWR0aChlbGVtZW50KSB7XG4gICAgY29uc3Qgc3R5bGUgPSBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpO1xuICAgIHJldHVybiAoXG4gICAgICAgIGVsZW1lbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGggK1xuICAgICAgICAocGFyc2VGbG9hdChzdHlsZS5tYXJnaW5MZWZ0KSB8fCAwKSArXG4gICAgICAgIChwYXJzZUZsb2F0KHN0eWxlLm1hcmdpblJpZ2h0KSB8fCAwKVxuICAgICk7XG59XG5cbi8qKlxuICogSGVpZ2h0IG9mIGFuIGVsZW1lbnQgaW5jbHVkaW5nIG1hcmdpbnMsIGxpa2UgalF1ZXJ5J3MgLm91dGVySGVpZ2h0KHRydWUpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gb3V0ZXJIZWlnaHQoZWxlbWVudCkge1xuICAgIGNvbnN0IHN0eWxlID0gZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KTtcbiAgICByZXR1cm4gKFxuICAgICAgICBlbGVtZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodCArXG4gICAgICAgIChwYXJzZUZsb2F0KHN0eWxlLm1hcmdpblRvcCkgfHwgMCkgK1xuICAgICAgICAocGFyc2VGbG9hdChzdHlsZS5tYXJnaW5Cb3R0b20pIHx8IDApXG4gICAgKTtcbn1cblxuLy8gUHJvcGVydGllcyB0aGF0IHRha2UgYSBiYXJlIG51bWJlciByYXRoZXIgdGhhbiBhIHB4IGxlbmd0aC5cbmNvbnN0IHVuaXRsZXNzID0gbmV3IFNldChbXCJvcGFjaXR5XCIsIFwiekluZGV4XCIsIFwiZm9udFdlaWdodFwiXSk7XG5cbmNvbnN0IGtlYmFiID0gLy0oW2Etel0pL2c7XG5jb25zdCBjYW1lbENhc2UgPSAobmFtZSkgPT4gbmFtZS5yZXBsYWNlKGtlYmFiLCAobSwgYykgPT4gYy50b1VwcGVyQ2FzZSgpKTtcblxuZnVuY3Rpb24gcGFyc2VDb2xvcih2YWx1ZSkge1xuICAgIGlmICghdmFsdWUpIHJldHVybiBudWxsO1xuICAgIGxldCBtID0gdmFsdWUubWF0Y2goL14jKFswLTlhLWZdezN9KSQvaSk7XG4gICAgaWYgKG0pIHtcbiAgICAgICAgcmV0dXJuIFsuLi5tWzFdXS5tYXAoKGMpID0+IHBhcnNlSW50KGMgKyBjLCAxNikpO1xuICAgIH1cbiAgICBtID0gdmFsdWUubWF0Y2goL14jKFswLTlhLWZdezZ9KSQvaSk7XG4gICAgaWYgKG0pIHtcbiAgICAgICAgcmV0dXJuIFswLCAyLCA0XS5tYXAoKGkpID0+IHBhcnNlSW50KG1bMV0uc2xpY2UoaSwgaSArIDIpLCAxNikpO1xuICAgIH1cbiAgICBtID0gdmFsdWUubWF0Y2goL15yZ2JhP1xcKChcXGQrKSxcXHMqKFxcZCspLFxccyooXFxkKykvKTtcbiAgICBpZiAobSkge1xuICAgICAgICByZXR1cm4gWyttWzFdLCArbVsyXSwgK21bM11dO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbn1cblxuLyoqXG4gKiBBIHJlcXVlc3RBbmltYXRpb25GcmFtZSB0d2VlbiBjb3ZlcmluZyB0aGUgc3Vic2V0IG9mIGpRdWVyeSdzIC5hbmltYXRlKClcbiAqIHRoZSBjb21wb25lbnRzIHVzZTogbnVtZXJpYyBDU1MgcHJvcGVydGllcyAocHgsIG9yIGJhcmUgZm9yIG9wYWNpdHktbGlrZVxuICogcHJvcGVydGllcykgYW5kIGNvbG9ycywgcGx1cyBzdGFydC9wcm9ncmVzcy9jb21wbGV0ZSBjYWxsYmFja3MuIHByb2dyZXNzXG4gKiByZWNlaXZlcyB0aGUgMC4uMSBmcmFjdGlvbiBhcyBpdHMgc2Vjb25kIGFyZ3VtZW50LCBtYXRjaGluZyB0aGUgalF1ZXJ5XG4gKiBjYWxsYmFjayBzaGFwZSB1c2VkIGJ5IGV4aXN0aW5nIGNhbGxlcnMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBhbmltYXRlKGVsZW1lbnQsIHByb3BlcnRpZXMsIG9wdGlvbnMgPSB7fSkge1xuICAgIGNvbnN0IGR1cmF0aW9uID0gb3B0aW9ucy5kdXJhdGlvbiA/PyA0MDA7XG4gICAgY29uc3QgY29tcHV0ZWQgPSBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpO1xuICAgIGNvbnN0IHR3ZWVucyA9IFtdO1xuICAgIGZvciAoY29uc3QgW25hbWUsIHRhcmdldF0gb2YgT2JqZWN0LmVudHJpZXMocHJvcGVydGllcykpIHtcbiAgICAgICAgY29uc3QgcHJvcCA9IGNhbWVsQ2FzZShuYW1lKTtcbiAgICAgICAgaWYgKHR5cGVvZiB0YXJnZXQgPT09IFwibnVtYmVyXCIpIHtcbiAgICAgICAgICAgIGNvbnN0IGZyb20gPSBwYXJzZUZsb2F0KGNvbXB1dGVkW3Byb3BdKSB8fCAwO1xuICAgICAgICAgICAgY29uc3QgdW5pdCA9IHVuaXRsZXNzLmhhcyhwcm9wKSA/IFwiXCIgOiBcInB4XCI7XG4gICAgICAgICAgICB0d2VlbnMucHVzaCgocCkgPT4ge1xuICAgICAgICAgICAgICAgIGVsZW1lbnQuc3R5bGVbcHJvcF0gPSBmcm9tICsgKHRhcmdldCAtIGZyb20pICogcCArIHVuaXQ7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IGZyb21Db2xvciA9IHBhcnNlQ29sb3IoY29tcHV0ZWRbcHJvcF0pO1xuICAgICAgICAgICAgY29uc3QgdG9Db2xvciA9IHBhcnNlQ29sb3IodGFyZ2V0KTtcbiAgICAgICAgICAgIGlmIChmcm9tQ29sb3IgJiYgdG9Db2xvcikge1xuICAgICAgICAgICAgICAgIHR3ZWVucy5wdXNoKChwKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG1peGVkID0gZnJvbUNvbG9yLm1hcCgoZiwgaSkgPT5cbiAgICAgICAgICAgICAgICAgICAgICAgIE1hdGgucm91bmQoZiArICh0b0NvbG9yW2ldIC0gZikgKiBwKSxcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgZWxlbWVudC5zdHlsZVtwcm9wXSA9IGByZ2IoJHttaXhlZC5qb2luKFwiLCBcIil9KWA7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIC8vIE5vdCBpbnRlcnBvbGF0YWJsZTsganVzdCBhcHBseSB0aGUgZmluYWwgdmFsdWUgYXQgdGhlIGVuZC5cbiAgICAgICAgICAgICAgICB0d2VlbnMucHVzaCgocCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBpZiAocCA9PT0gMSkgZWxlbWVudC5zdHlsZVtwcm9wXSA9IHRhcmdldDtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAob3B0aW9ucy5zdGFydCkgb3B0aW9ucy5zdGFydCgpO1xuICAgIGNvbnN0IHQwID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgZnVuY3Rpb24gc3RlcChub3cpIHtcbiAgICAgICAgY29uc3QgcCA9IE1hdGgubWluKDEsIChub3cgLSB0MCkgLyBkdXJhdGlvbik7XG4gICAgICAgIGZvciAoY29uc3QgdHdlZW4gb2YgdHdlZW5zKSB0d2VlbihwKTtcbiAgICAgICAgaWYgKG9wdGlvbnMucHJvZ3Jlc3MpIG9wdGlvbnMucHJvZ3Jlc3MobnVsbCwgcCwgbnVsbCk7XG4gICAgICAgIGlmIChwIDwgMSkge1xuICAgICAgICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHN0ZXApO1xuICAgICAgICB9IGVsc2UgaWYgKG9wdGlvbnMuY29tcGxldGUpIHtcbiAgICAgICAgICAgIG9wdGlvbnMuY29tcGxldGUoKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoc3RlcCk7XG59XG5cbi8qKlxuICogRXNjYXBlIGEgdmFsdWUgZm9yIGludGVycG9sYXRpb24gaW50byBhbiBIVE1MIHN0cmluZy4gVXNlIHRoaXMgKG9yXG4gKiB0ZXh0Q29udGVudCkgZm9yIGFueXRoaW5nIGEgdXNlciBvciB0aGUgc2VydmVyIG1heSBoYXZlIHN1cHBsaWVkIC0tXG4gKiBzdHVkZW50IGFuc3dlcnMsIG5hbWVzLCBmaWxlbmFtZXMsIHByb2dyYW0gb3V0cHV0LlxuICpcbiAqIEBwYXJhbSB7Kn0gc3RyIC0gY29udmVydGVkIHdpdGggU3RyaW5nKCk7IG51bGwvdW5kZWZpbmVkIGJlY29tZSBcIlwiXG4gKiBAcmV0dXJucyB7c3RyaW5nfVxuICovXG5leHBvcnQgZnVuY3Rpb24gZXNjYXBlSHRtbChzdHIpIHtcbiAgICBpZiAoc3RyID09PSBudWxsIHx8IHN0ciA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHJldHVybiBcIlwiO1xuICAgIH1cbiAgICByZXR1cm4gU3RyaW5nKHN0cilcbiAgICAgICAgLnJlcGxhY2UoLyYvZywgXCImYW1wO1wiKVxuICAgICAgICAucmVwbGFjZSgvPC9nLCBcIiZsdDtcIilcbiAgICAgICAgLnJlcGxhY2UoLz4vZywgXCImZ3Q7XCIpXG4gICAgICAgIC5yZXBsYWNlKC8nL2csIFwiJiN4Mjc7XCIpXG4gICAgICAgIC5yZXBsYWNlKC9cIi9nLCBcIiZxdW90O1wiKTtcbn1cbiIsIi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gRG9uYXRpb24gYXBwZWFsc1xuLy9cbi8vIFByZVRlWHQgYm9va3MgZ2V0IGEgZGlzbWlzc2libGUgYmFubmVyIGFjcm9zcyB0aGUgdG9wIG9mIHRoZSBwYWdlOyBTcGhpbnhcbi8vIGJvb2tzIChhbmQgYW55IHBhZ2Ugd2l0aG91dCBhIFByZVRlWHQgbWFzdGhlYWQgb3IgbmF2YmFyKSBnZXQgdGhlIG9sZGVyXG4vLyBpbmxpbmUgYXBwZWFsIGFmdGVyIGEgcmFuZG9tIGNvbXBvbmVudC4gYGBwbGFjZUFkQ29weWBgIHBpY2tzIGJldHdlZW4gdGhlbS5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBUaGUgb3JpZ2luYWwgdHdvIGFwcGVhbHMsIHN0aWxsIHVzZWQgZm9yIHRoZSBpbmxpbmUgYWQgKHBhZ2VzIHdpdGggbm8gUHJlVGVYdFxuLy8gbWFzdGhlYWQgb3IgbmF2YmFyKS4gU3BoaW54IGJvb2tzIGNhcnJ5IHRoZSBzYW1lIGNvcHkgaW4gdGhlaXIgb3duIGxheW91dFxuLy8gdGVtcGxhdGUgYXMgYGBhZD0xYGAgYW5kIGBgYWQ9MmBgLlxuY29uc3QgTEVHQUNZX0FEX0NPUFkgPSBbXG4gICAgXCJSdW5lc3RvbmUgQWNhZGVteSBjYW4gb25seSBjb250aW51ZSBpZiB3ZSBnZXQgc3VwcG9ydCBmcm9tIGluZGl2aWR1YWxzIGxpa2UgeW91LiBBcyBhIHN0dWRlbnQgeW91IGFyZSB3ZWxsIGF3YXJlIG9mIHRoZSBoaWdoIGNvc3Qgb2YgdGV4dGJvb2tzLiAgT3VyIG1pc3Npb24gaXMgdG8gcHJvdmlkZSBncmVhdCBib29rcyB0byB5b3UgZm9yIGZyZWUsIGJ1dCB3ZSBhc2sgdGhhdCB5b3UgY29uc2lkZXIgYSAkMTAgZG9uYXRpb24sIG1vcmUgaWYgeW91IGNhbiBvciBsZXNzIGlmICQxMCBpcyBhIGJ1cmRlbi5cIixcbiAgICBcIk1ha2luZyBncmVhdCBzdHVmZiB0YWtlcyB0aW1lIGFuZCAkJC4gIElmIHlvdSBhcHByZWNpYXRlIHRoZSBib29rIHlvdSBhcmUgcmVhZGluZyBub3cgYW5kIHdhbnQgdG8ga2VlcCBxdWFsaXR5IG1hdGVyaWFscyBmcmVlIGZvciBvdGhlciBzdHVkZW50cyBwbGVhc2UgY29uc2lkZXIgYSBkb25hdGlvbiB0byBSdW5lc3RvbmUgQWNhZGVteS4gV2UgYXNrIHRoYXQgeW91IGNvbnNpZGVyIGEgJDEwIGRvbmF0aW9uLCBidXQgaWYgeW91IGNhbiBnaXZlIG1vcmUgdGhhdHMgZ3JlYXQsIGlmICQxMCBpcyB0b28gbXVjaCBmb3IgeW91ciBidWRnZXQgd2Ugd291bGQgYmUgaGFwcHkgd2l0aCB3aGF0ZXZlciB5b3UgY2FuIGFmZm9yZCBhcyBhIHNob3cgb2Ygc3VwcG9ydC5cIixcbl07XG5cbi8vIFRoZSBQcmVUZVh0IGJhbm5lciByb3RhdGVzIGJldHdlZW4gdGhlc2UgYXQgcmFuZG9tLiBFYWNoIGhhcyBpdHMgb3duIGBgYWRgYFxuLy8gbnVtYmVyLCBzdGFydGluZyBhZnRlciB0aGUgbGVnYWN5IG9uZXMsIHNvIGRvbmF0ZS1wYWdlIHZpc2l0cyBpbiB0aGUgYWNjZXNzXG4vLyBsb2dzIGNhbiBiZSBjcmVkaXRlZCB0byB0aGUgY29weSB0aGF0IHNlbnQgdGhlbS4gVGhlIHRlcm0tc3R1ZGVudHMgYXBwZWFsXG4vLyBuZWVkcyBhIGxpdmUgY291bnQgZnJvbSB0aGUgYm9vayBzZXJ2ZXI7IGBgaGVhZGxpbmVgYCBpcyBhIGZ1bmN0aW9uIG9mIGl0LlxuZXhwb3J0IGNvbnN0IEJBTk5FUl9DT1BZID0gW1xuICAgIHtcbiAgICAgICAgYWQ6IDMsXG4gICAgICAgIGhlYWRsaW5lOiBcIlRoaXMgYm9vayBpcyBmcmVlLCBhbmQgd2Ugd2FudCB0byBrZWVwIGl0IHRoYXQgd2F5LlwiLFxuICAgICAgICBib2R5OiBcIlJ1bmVzdG9uZSBBY2FkZW15IGlzIGEgNTAxKGMpKDMpIG5vbnByb2ZpdCBzdXBwb3J0ZWQgYnkgcmVhZGVycyBsaWtlIHlvdS4gSWYgdGhpcyBib29rIGlzIGhlbHBpbmcgeW91LCBhICQxMCBnaWZ0IGtlZXBzIGl0IGZyZWUgZm9yIHRoZSBuZXh0IHN0dWRlbnQuXCIsXG4gICAgICAgIGJ1dHRvbjogXCJEb25hdGUgJDEwXCIsXG4gICAgfSxcbiAgICB7XG4gICAgICAgIGFkOiA0LFxuICAgICAgICBuZWVkc1Rlcm1TdHVkZW50czogdHJ1ZSxcbiAgICAgICAgaGVhZGxpbmU6ICh7IGNvdW50LCBzaW5jZSB9KSA9PlxuICAgICAgICAgICAgYCR7ZGVzY3JpYmVTdHVkZW50Q291bnQoY291bnQpfSBzdHVkZW50cyBoYXZlIHN0YXJ0ZWQgdXNpbmcgUnVuZXN0b25lIGJvb2tzIHNpbmNlICR7c2luY2V9LmAsXG4gICAgICAgIGJvZHk6IFwiV2UgZG9uJ3QgY2hhcmdlIGZvciB0aGVtLCBhbmQgd2UgbmV2ZXIgd2lsbC4gSWYgUnVuZXN0b25lIGlzIGhlbHBpbmcgeW91LCBhIHRheC1kZWR1Y3RpYmxlIGdpZnQgaGVscHMga2VlcCBpdCB0aGF0IHdheS5cIixcbiAgICAgICAgYnV0dG9uOiBcIkNoaXAgaW5cIixcbiAgICB9LFxuICAgIHtcbiAgICAgICAgYWQ6IDUsXG4gICAgICAgIGhlYWRsaW5lOiBcIkZyZWUgdGV4dGJvb2tzIGFyZW4ndCBmcmVlIHRvIG1ha2UuXCIsXG4gICAgICAgIGJvZHk6IFwiSWYgdGhpcyBib29rIGlzIGhlbHBpbmcgeW91LCBwbGVhc2UgY29uc2lkZXIgYSB0YXgtZGVkdWN0aWJsZSAkMTAgZ2lmdCB0byBSdW5lc3RvbmUgQWNhZGVteS4gQW55IGFtb3VudCBoZWxwcy5cIixcbiAgICAgICAgYnV0dG9uOiBcIkRvbmF0ZVwiLFxuICAgIH0sXG5dO1xuXG4vLyBFYXJseSBpbiBhIHRlcm0gKGFuZCBvbiBhIGRldiBzZXJ2ZXIpIHRoZSBjb3VudCBpcyB0b28gc21hbGwgdG8gaW1wcmVzcywgc29cbi8vIHRoZSBiYW5uZXIgdXNlcyBvbmUgb2YgdGhlIG90aGVyIGFwcGVhbHMgaW5zdGVhZC5cbmV4cG9ydCBjb25zdCBNSU5fVEVSTV9TVFVERU5UUyA9IDEwMDA7XG5cbi8qKlxuICogUm91bmQgZG93biB0byB0d28gc2lnbmlmaWNhbnQgZmlndXJlcyBzbyB0aGUgYmFubmVyIHJlYWRzIFwiTW9yZSB0aGFuXG4gKiA0OCwwMDBcIiByYXRoZXIgdGhhbiBhIHN1c3BpY2lvdXNseSBwcmVjaXNlIDQ4LDIxMywgYW5kIG5ldmVyIG92ZXJzdGF0ZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkZXNjcmliZVN0dWRlbnRDb3VudChjb3VudCkge1xuICAgIGNvbnN0IG1hZ25pdHVkZSA9IDEwICoqIE1hdGgubWF4KDAsIE1hdGguZmxvb3IoTWF0aC5sb2cxMChjb3VudCkpIC0gMSk7XG4gICAgY29uc3Qgcm91bmRlZCA9IE1hdGguZmxvb3IoY291bnQgLyBtYWduaXR1ZGUpICogbWFnbml0dWRlO1xuICAgIGNvbnN0IHNob3duID0gcm91bmRlZC50b0xvY2FsZVN0cmluZyhcImVuLVVTXCIpO1xuICAgIHJldHVybiByb3VuZGVkIDwgY291bnQgPyBgTW9yZSB0aGFuICR7c2hvd259YCA6IHNob3duO1xufVxuXG4vKipcbiAqIEZldGNoIHRoZSBudW1iZXIgb2Ygc3R1ZGVudHMgd2hvIGpvaW5lZCBzaW5jZSB0aGUgdGVybSBiZWdhbiwgZm9ybWF0dGVkIGZvclxuICogdGhlIGhlYWRsaW5lLCBvciBudWxsIHdoZW4gaXQgaXMgdW5hdmFpbGFibGUgb3IgdG9vIHNtYWxsIHRvIHVzZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZldGNoVGVybVN0dWRlbnRzKCkge1xuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXG4gICAgICAgICAgICBgJHtlQm9va0NvbmZpZy5uZXdfc2VydmVyX3ByZWZpeH0vYm9va3MvdGVybV9zdHVkZW50c2AsXG4gICAgICAgICk7XG4gICAgICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHsgY291bnQsIHNpbmNlIH0gPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgIGlmICghKGNvdW50ID49IE1JTl9URVJNX1NUVURFTlRTKSB8fCAhc2luY2UpIHtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIC8vIGBgc2luY2VgYCBpcyBhIGJhcmUgZGF0ZTsgZm9ybWF0IGl0IGluIFVUQyBzbyBhIHJlYWRlciB3ZXN0IG9mXG4gICAgICAgIC8vIEdyZWVud2ljaCBkb2VzIG5vdCBzZWUgXCJKdWx5IDMxXCIgZm9yIEF1Z3VzdCAxLlxuICAgICAgICBjb25zdCBzaW5jZVRleHQgPSBuZXcgRGF0ZShgJHtzaW5jZX1UMDA6MDA6MDBaYCkudG9Mb2NhbGVEYXRlU3RyaW5nKFxuICAgICAgICAgICAgXCJlbi1VU1wiLFxuICAgICAgICAgICAgeyBtb250aDogXCJsb25nXCIsIGRheTogXCJudW1lcmljXCIsIHRpbWVab25lOiBcIlVUQ1wiIH0sXG4gICAgICAgICk7XG4gICAgICAgIHJldHVybiB7IGNvdW50LCBzaW5jZTogc2luY2VUZXh0IH07XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjb25zb2xlLmVycm9yKFwiRmFpbGVkIHRvIGZldGNoIHRlcm0gc3R1ZGVudHM6XCIsIGUpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG5cbi8qKlxuICogUmVzb2x2ZSBgYEJBTk5FUl9DT1BZW2luZGV4XWBgIHRvIHBsYWluIHN0cmluZ3MuIElmIHRoZSB0ZXJtLXN0dWRlbnRzIGFwcGVhbFxuICogY2Fubm90IGdldCBpdHMgY291bnQsIGZhbGwgYmFjayB0byB0aGUgbmV4dCBhcHBlYWwgdGhhdCBuZWVkcyBub3RoaW5nLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJhbm5lckNvcHkoaW5kZXgpIHtcbiAgICBjb25zdCBjb3B5ID0gQkFOTkVSX0NPUFlbaW5kZXhdO1xuICAgIGlmICghY29weS5uZWVkc1Rlcm1TdHVkZW50cykge1xuICAgICAgICByZXR1cm4gY29weTtcbiAgICB9XG4gICAgY29uc3Qgc3RhdHMgPSBhd2FpdCBmZXRjaFRlcm1TdHVkZW50cygpO1xuICAgIGlmIChzdGF0cykge1xuICAgICAgICByZXR1cm4geyAuLi5jb3B5LCBoZWFkbGluZTogY29weS5oZWFkbGluZShzdGF0cykgfTtcbiAgICB9XG4gICAgcmV0dXJuIEJBTk5FUl9DT1BZWyhpbmRleCArIDEpICUgQkFOTkVSX0NPUFkubGVuZ3RoXTtcbn1cblxuLy8gV2hlbiBhIHJlYWRlciBjbG9zZXMgdGhlIFByZVRlWHQgdG9wLW9mLXBhZ2UgYmFubmVyIHdlIGxlYXZlIHRoZW0gYWxvbmUgZm9yXG4vLyB0d28gZGF5cywgb24gZXZlcnkgYm9vaywgYnkgcmVtZW1iZXJpbmcgd2hlbiB0aGV5IGRpZCBpdC5cbmV4cG9ydCBjb25zdCBBRF9ESVNNSVNTRURfS0VZID0gXCJyc19hZF9kaXNtaXNzZWRfYXRcIjtcbmV4cG9ydCBjb25zdCBBRF9ESVNNSVNTX01TID0gNDggKiA2MCAqIDYwICogMTAwMDtcblxuZXhwb3J0IGZ1bmN0aW9uIGFkUmVjZW50bHlEaXNtaXNzZWQobm93ID0gRGF0ZS5ub3coKSkge1xuICAgIGxldCBkaXNtaXNzZWRBdDtcbiAgICB0cnkge1xuICAgICAgICBkaXNtaXNzZWRBdCA9IE51bWJlcihsb2NhbFN0b3JhZ2UuZ2V0SXRlbShBRF9ESVNNSVNTRURfS0VZKSk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIC8vIEEgdGltZXN0YW1wIGZyb20gdGhlIGZ1dHVyZSAodGhlIGNsb2NrIHdhcyBtb3ZlZCBiYWNrKSBtdXN0IG5vdFxuICAgIC8vIHNpbGVuY2UgdGhlIGJhbm5lciBmb3IgaG93ZXZlciBsb25nIHRoYXQgZ2FwIGlzLlxuICAgIHJldHVybiAoXG4gICAgICAgIGRpc21pc3NlZEF0ID4gMCAmJlxuICAgICAgICBkaXNtaXNzZWRBdCA8PSBub3cgJiZcbiAgICAgICAgbm93IC0gZGlzbWlzc2VkQXQgPCBBRF9ESVNNSVNTX01TXG4gICAgKTtcbn1cblxuLy8gRXZlbiB1bmRpc21pc3NlZCwgdGhlIGJhbm5lciBhcHBlYXJzIG9ubHkgb24gdGhlIGZpcnN0IHBhZ2Ugb2YgYSB2aXNpdCwgbm90XG4vLyBvbiBldmVyeSBwYWdlIGEgc3R1ZGVudCBsb2FkcyB3aGlsZSB3b3JraW5nIHRocm91Z2ggYSBjaGFwdGVyLiBBIHZpc2l0IGVuZHNcbi8vIGFmdGVyIDMwIG1pbnV0ZXMgd2l0aG91dCBhIHBhZ2UgdmlldyAodGhlIHVzdWFsIGFuYWx5dGljcyBkZWZpbml0aW9uKTsgdGhlXG4vLyBjbG9jayBsaXZlcyBpbiBsb2NhbFN0b3JhZ2UgcmF0aGVyIHRoYW4gc2Vzc2lvblN0b3JhZ2Ugc28gdGhhdCBvcGVuaW5nIGFcbi8vIGNoYXB0ZXIgaW4gYSBuZXcgdGFiIGRvZXMgbm90IGNvdW50IGFzIGEgbmV3IHZpc2l0LlxuZXhwb3J0IGNvbnN0IEFEX0xBU1RfUEFHRVZJRVdfS0VZID0gXCJyc19hZF9sYXN0X3BhZ2V2aWV3XCI7XG5leHBvcnQgY29uc3QgQURfVklTSVRfR0FQX01TID0gMzAgKiA2MCAqIDEwMDA7XG5cbi8qKlxuICogUmVjb3JkIHRoaXMgcGFnZSB2aWV3IGFuZCByZXBvcnQgd2hldGhlciBpdCBjb250aW51ZXMgYSB2aXNpdCBhbHJlYWR5IHVuZGVyXG4gKiB3YXkuIEV2ZXJ5IHBhZ2UgdmlldyBleHRlbmRzIHRoZSB2aXNpdCwgaW5jbHVkaW5nIG9uZXMgd2hlcmUgdGhlIGJhbm5lciB3YXNcbiAqIGhlbGQgYmFjayBmb3IgYSBkaXNtaXNzYWwsIHNvIGEgZGlzbWlzc2FsIHRoYXQgZXhwaXJlcyBtaWQtdmlzaXQgd2FpdHMgZm9yXG4gKiB0aGUgbmV4dCB2aXNpdCBpbnN0ZWFkIG9mIHBvcHBpbmcgdXAgYmV0d2VlbiBwYWdlcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkVmlzaXRJblByb2dyZXNzKG5vdyA9IERhdGUubm93KCkpIHtcbiAgICBsZXQgbGFzdFBhZ2V2aWV3O1xuICAgIHRyeSB7XG4gICAgICAgIGxhc3RQYWdldmlldyA9IE51bWJlcihsb2NhbFN0b3JhZ2UuZ2V0SXRlbShBRF9MQVNUX1BBR0VWSUVXX0tFWSkpO1xuICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShBRF9MQVNUX1BBR0VWSUVXX0tFWSwgU3RyaW5nKG5vdykpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gKFxuICAgICAgICBsYXN0UGFnZXZpZXcgPiAwICYmXG4gICAgICAgIGxhc3RQYWdldmlldyA8PSBub3cgJiZcbiAgICAgICAgbm93IC0gbGFzdFBhZ2V2aWV3IDwgQURfVklTSVRfR0FQX01TXG4gICAgKTtcbn1cblxuZnVuY3Rpb24gZGlzbWlzc0FkKGJhbm5lcikge1xuICAgIHRyeSB7XG4gICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKEFEX0RJU01JU1NFRF9LRVksIFN0cmluZyhEYXRlLm5vdygpKSk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAvLyBTdG9yYWdlIGJsb2NrZWQ6IHRoZSBiYW5uZXIgc3RpbGwgY2xvc2VzLCBpdCBqdXN0IGNvbWVzIGJhY2sgb25cbiAgICAgICAgLy8gdGhlIG5leHQgcGFnZS5cbiAgICB9XG4gICAgYmFubmVyLnJlbW92ZSgpO1xufVxuXG5mdW5jdGlvbiBzaG91bGRTaG93QWQoKSB7XG4gICAgcmV0dXJuIChcbiAgICAgICAgKHR5cGVvZiBzaG93QWQgIT09IFwidW5kZWZpbmVkXCIgJiYgc2hvd0FkKSB8fFxuICAgICAgICBlQm9va0NvbmZpZy5jb3Vyc2VfYXR0cnM/LnNob3dBZFxuICAgICk7XG59XG5cbi8qKlxuICogUHJlVGVYdCBib29rcyBnZXQgYSBkaXNtaXNzaWJsZSBiYW5uZXIgYWNyb3NzIHRoZSB0b3Agb2YgdGhlIHBhZ2UsIGFib3ZlIHRoZVxuICogbWFzdGhlYWQgYW5kIG5hdmJhciwgaW5zdGVhZCBvZiBhbiBhZCBkcm9wcGVkIGludG8gdGhlIG1pZGRsZSBvZiB0aGVcbiAqIHJlYWRpbmcuIEF1dGhvcnMgb2JqZWN0ZWQgdG8gdGhlIGludGVycnVwdGlvbi5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBsYWNlQWRCYW5uZXIoXG4gICAgdG9wT2ZQYWdlLFxuICAgIGluZGV4ID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogQkFOTkVSX0NPUFkubGVuZ3RoKSxcbikge1xuICAgIGlmIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInJzLWFkLWJhbm5lclwiKSkge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgLy8gQWx3YXlzIHJlY29yZCB0aGUgcGFnZSB2aWV3LCBldmVuIHdoZW4gYSBkaXNtaXNzYWwgaXMgaG9sZGluZyB0aGVcbiAgICAvLyBiYW5uZXIgYmFjaywgc28gdGhlIHZpc2l0IGNsb2NrIHN0YXlzIGN1cnJlbnQuXG4gICAgY29uc3QgY29udGludWluZ1Zpc2l0ID0gYWRWaXNpdEluUHJvZ3Jlc3MoKTtcbiAgICBpZiAoY29udGludWluZ1Zpc2l0IHx8IGFkUmVjZW50bHlEaXNtaXNzZWQoKSkge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgY29uc3QgY29weSA9IGF3YWl0IHJlc29sdmVCYW5uZXJDb3B5KGluZGV4KTtcbiAgICAvLyBBbm90aGVyIGNhbGwgbWF5IGhhdmUgcGxhY2VkIGEgYmFubmVyIHdoaWxlIHdlIHdhaXRlZCBvbiB0aGUgY291bnQuXG4gICAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicnMtYWQtYmFubmVyXCIpKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBjb25zdCBiYW5uZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYXNpZGVcIik7XG4gICAgYmFubmVyLmlkID0gXCJycy1hZC1iYW5uZXJcIjtcbiAgICBiYW5uZXIuY2xhc3NOYW1lID0gXCJhZGJhbm5lclwiO1xuICAgIGJhbm5lci5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwiU3VwcG9ydCBSdW5lc3RvbmUgQWNhZGVteVwiKTtcbiAgICBiYW5uZXIuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWRiYW5uZXItdGV4dFwiPlxuICAgICAgICAgICAgPHN0cm9uZz4ke2NvcHkuaGVhZGxpbmV9PC9zdHJvbmc+XG4gICAgICAgICAgICA8cD4ke2NvcHkuYm9keX08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWRiYW5uZXItZG9uYXRlXCI+XG4gICAgICAgICAgICA8YSBocmVmPVwiL2FkbWluL2F1dGgvZG9uYXRlP2FkPSR7Y29weS5hZH1cIj4ke2NvcHkuYnV0dG9ufTwvYT5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYWRiYW5uZXItY2xvc2VcIlxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIkRpc21pc3MgZm9yIDQ4IGhvdXJzXCIgdGl0bGU9XCJEaXNtaXNzIGZvciA0OCBob3Vyc1wiPiZ0aW1lczs8L2J1dHRvbj5gO1xuICAgIGJhbm5lclxuICAgICAgICAucXVlcnlTZWxlY3RvcihcIi5hZGJhbm5lci1jbG9zZVwiKVxuICAgICAgICAuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IGRpc21pc3NBZChiYW5uZXIpKTtcbiAgICB0b3BPZlBhZ2UuYmVmb3JlKGJhbm5lcik7XG4gICAgcmV0dXJuIGJhbm5lcjtcbn1cblxuLy8gU3BoaW54IGJvb2tzIChhbmQgYW55IHBhZ2Ugd2l0aG91dCBhIFByZVRlWHQgbWFzdGhlYWQgb3IgbmF2YmFyKSBrZWVwIHRoZVxuLy8gb2xkIGJlaGF2aW9yOiB0aGUgYXBwZWFsIGFwcGVhcnMgYWZ0ZXIgYSByYW5kb21seSBjaG9zZW4gY29tcG9uZW50LlxuZnVuY3Rpb24gcGxhY2VJbmxpbmVBZCgpIHtcbiAgICBsZXQgYWROdW0gPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBMRUdBQ1lfQURfQ09QWS5sZW5ndGgpICsgMTtcbiAgICBsZXQgYWRUZW1wbGF0ZSA9IExFR0FDWV9BRF9DT1BZLm1hcChcbiAgICAgICAgKHRleHQsIGkpID0+IGBcbiAgICAgICAgIDxhc2lkZSBpZD1cImFkY29weV8ke2kgKyAxfVwiIGNsYXNzPVwiYWRjb3B5XCIgc3R5bGU9XCJkaXNwbGF5OiBub25lO1wiPlxuICAgICAgICAgICA8c3Ryb25nPkJlZm9yZSB5b3Uga2VlcCByZWFkaW5nLi4uPC9zdHJvbmc+XG4gICAgICAgICAgIDxwPiR7dGV4dH1cbiAgICAgICAgICAgPC9wPlxuICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9uYXRlJHtcImFiXCJbaV19XCI+XG4gICAgICAgICAgIDxhIGhyZWY9XCIvYWRtaW4vYXV0aC9kb25hdGU/YWQ9JHtpICsgMX1cIj5TdXBwb3J0IFJ1bmVzdG9uZSBBY2FkZW15IFRvZGF5PC9hPlxuICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgIDwvYXNpZGU+YCxcbiAgICApLmpvaW4oXCJcIik7XG4gICAgaWYgKCFkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImFkY29weV8xXCIpKSB7XG4gICAgICAgIGRvY3VtZW50LmJvZHkuaW5zZXJ0QWRqYWNlbnRIVE1MKFwiYmVmb3JlZW5kXCIsIGFkVGVtcGxhdGUpO1xuICAgIH1cbiAgICBsZXQgYWRCbG9jayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBhZGNvcHlfJHthZE51bX1gKTtcbiAgICBsZXQgcnNFbGVtZW50cyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIucnVuZXN0b25lXCIpO1xuICAgIGlmIChyc0VsZW1lbnRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgbGV0IHJhbmRvbUluZGV4ID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcnNFbGVtZW50cy5sZW5ndGgpO1xuICAgICAgICByc0VsZW1lbnRzW3JhbmRvbUluZGV4XS5hZnRlcihhZEJsb2NrKTtcbiAgICAgICAgLy8gZmluZCB0aGUgYSB0YWcgd2l0aGluIHRoZSBhZCBibG9jayBhbmQgY2hhbmdlIHRoZSBocmVmIGZyb20gL3J1bmVzdG9uZS9kZWZhdWx0L2RvbmF0ZSB0byAvYWRtaW4vYXV0aC9kb25hdGVcbiAgICAgICAgY29uc3QgYVRhZyA9IGFkQmxvY2sucXVlcnlTZWxlY3RvcihcImFcIik7XG4gICAgICAgIGlmIChhVGFnICYmIGFUYWcuaHJlZi5pbmNsdWRlcyhcIi9ydW5lc3RvbmUvZGVmYXVsdC9kb25hdGVcIikpIHtcbiAgICAgICAgICAgIGFUYWcuaHJlZiA9IGFUYWcuaHJlZi5yZXBsYWNlKFxuICAgICAgICAgICAgICAgIFwiL3J1bmVzdG9uZS9kZWZhdWx0L2RvbmF0ZVwiLFxuICAgICAgICAgICAgICAgIFwiL2FkbWluL2F1dGgvZG9uYXRlXCIsXG4gICAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICAgIGFkQmxvY2suc3R5bGUuZGlzcGxheSA9IFwiYmxvY2tcIjtcbiAgICB9XG59XG5cbi8qKiBTaG93IGEgZG9uYXRpb24gYXBwZWFsLCBpZiB0aGlzIGNvdXJzZSBvciBwYWdlIGFza3MgZm9yIG9uZS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwbGFjZUFkQ29weSgpIHtcbiAgICAvLyBFaVBFIGJ1bmRsZTogbm8gZG9uYXRpb24gYXBwZWFsIGluc2lkZSBhbiBpZnJhbWUgcXVlc3Rpb24uXG4gICAgaWYgKHdpbmRvdy5wYXJlbnQgIT09IHdpbmRvdyB8fCAhc2hvdWxkU2hvd0FkKCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBsZXQgdG9wT2ZQYWdlID1cbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwdHgtbWFzdGhlYWRcIikgfHxcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwdHgtbmF2YmFyXCIpO1xuICAgIGlmICh0b3BPZlBhZ2UpIHtcbiAgICAgICAgcGxhY2VBZEJhbm5lcih0b3BPZlBhZ2UpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIHBsYWNlSW5saW5lQWQoKTtcbiAgICB9XG59XG4iLCIvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbi8vIFNlcnZlci1zdXBwbGllZCBlQm9va0NvbmZpZyB2YWx1ZXMgKGlzc3VlICMxMzkyKVxuLy9cbi8vIEEgUHJlVGVYdCBwYWdlIHNlcnZlZCBieSBhIFJ1bmVzdG9uZSBzZXJ2ZXIgc2V0cyBgYGVib29rX2NvbmZpZ19vdmVycmlkZWBgXG4vLyByaWdodCBhZnRlciB0aGUgYm9vayB0ZW1wbGF0ZSdzIG93biBlQm9va0NvbmZpZyBhc3NpZ25tZW50cy4gIFRoZSBzZXJ2ZXIgaXNcbi8vIHRoZSBhdXRob3JpdHkgZm9yIHRob3NlIHZhbHVlcyAoY291cnNlLCB1c2VyLCBhY3Rpdml0aWVzLCAuLi4pLCBzbyB0aGV5IHdpblxuLy8gb3ZlciB3aGF0ZXZlciB0aGUgdGVtcGxhdGUgd3JvdGUuICBUaGlzIHJ1bnMgd2hlbiB0aGUgbW9kdWxlIGlzIGV2YWx1YXRlZDtcbi8vIGJvb2tmdW5jcy5qcyBpbXBvcnRzIGl0IGZpcnN0IHNvIGl0IGhhcHBlbnMgYmVmb3JlIGFueXRoaW5nIHJlYWRzXG4vLyBlQm9va0NvbmZpZy5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5RWJvb2tDb25maWdPdmVycmlkZSgpIHtcbiAgICBjb25zdCBvdmVycmlkZSA9IHdpbmRvdy5lYm9va19jb25maWdfb3ZlcnJpZGU7XG4gICAgaWYgKG92ZXJyaWRlICYmIHR5cGVvZiBvdmVycmlkZSA9PT0gXCJvYmplY3RcIikge1xuICAgICAgICB3aW5kb3cuZUJvb2tDb25maWcgPSBPYmplY3QuYXNzaWduKHdpbmRvdy5lQm9va0NvbmZpZyB8fCB7fSwgb3ZlcnJpZGUpO1xuICAgIH1cbn1cbmFwcGx5RWJvb2tDb25maWdPdmVycmlkZSgpO1xuIiwiLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBQYWdlIHByb2dyZXNzIGJhclxuLy9cbi8vIFRoZSBcIllvdSBoYXZlIGF0dGVtcHRlZCBOIG9mIE0gYWN0aXZpdGllcyBvbiB0aGlzIHBhZ2VcIiBiYXIsIHdoaWNoIHBhZ2VzIGl0XG4vLyBhcHBlYXJzIG9uLCBhbmQgdGhlIHJlYWRpbmcgc2NvcmUgc2VudCB3aGVuIGEgcmVhZGluZyBhc3NpZ25tZW50J3MgcGFnZSBpc1xuLy8gY29tcGxldGUuIHJ1bmVzdG9uZWJhc2UuanMgY2FsbHMgYGBwYWdlUHJvZ3Jlc3NUcmFja2VyLnVwZGF0ZVByb2dyZXNzYGAgYXNcbi8vIGFjdGl2aXRpZXMgYXJlIGFuc3dlcmVkLlxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbi8vIE5hdmlnYXRpb24gYW5kIHJlZmVyZW5jZSBwYWdlcyByYXRoZXIgdGhhbiBjb250ZW50OiB0aGV5IGNhcnJ5IG5vIGFjdGl2aXRpZXMsXG4vLyBzbyB0aGV5IGdldCBubyBwcm9ncmVzcyBiYXIsIG5vIGNvbXBsZXRpb24gYnV0dG9uIGFuZCBubyBoaWdobGlnaHRpbmcuIEtlZXBcbi8vIHRoaXMgYXMgdGhlIHNpbmdsZSBsaXN0IC0tIGl0IHVzZWQgdG8gYmUgc3BlbGxlZCBvdXQgc2VwYXJhdGVseSBpblxuLy8gdXNlci1oaWdobGlnaHRzLmpzIGFuZCB0aGUgc3BoaW54IHByb2dyZXNzIHRlbXBsYXRlLCBhbmQgdGhlIGNvcGllcyBoYWRcbi8vIGRyaWZ0ZWQgYXBhcnQgKGdlbmluZGV4Lmh0bWwgd2FzIG1pc3NpbmcgaGVyZSwgd2hpY2ggbGVmdCBhIHByb2dyZXNzIGJhciBvblxuLy8gdGhlIEJvb2sgSW5kZXggcGFnZSkuXG5leHBvcnQgY29uc3QgTk9OX0NPTlRFTlRfUEFHRVMgPSBbXG4gICAgXCJpbmRleC5odG1sXCIsXG4gICAgXCJnZW5pbmRleC5odG1sXCIsXG4gICAgXCJ0b2N0cmVlLmh0bWxcIixcbiAgICBcInRvYy5odG1sXCIsXG4gICAgXCJuYXZoZWxwLmh0bWxcIixcbiAgICBcImFzc2lnbm1lbnRzLmh0bWxcIixcbiAgICBcIkV4ZXJjaXNlcy5odG1sXCIsXG4gICAgXCJzZWFyY2guaHRtbFwiLFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGlzQ291cnNlU3RhcnRlZCgpIHtcbiAgICBsZXQgc3RhcnREYXRlID0gZUJvb2tDb25maWcudGVybVN0YXJ0RGF0ZTsgLy8gZm9ybWF0IGlzIFwiMjAyNi0wOS0yMlwiXG4gICAgaWYgKCFzdGFydERhdGUpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBsZXQgdG9kYXkgPSBuZXcgRGF0ZSgpO1xuICAgIGxldCBzdGFydCA9IG5ldyBEYXRlKHN0YXJ0RGF0ZSk7XG4gICAgcmV0dXJuIHRvZGF5ID49IHN0YXJ0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY291cnNlTm90U3RhcnRlZE1lc3NhZ2UoKSB7XG4gICAgY29uc3QgZm9ybWF0dGVkRGF0ZSA9IG5ldyBEYXRlKFxuICAgICAgICBlQm9va0NvbmZpZy50ZXJtU3RhcnREYXRlLFxuICAgICkudG9Mb2NhbGVEYXRlU3RyaW5nKHVuZGVmaW5lZCwge1xuICAgICAgICB5ZWFyOiBcIm51bWVyaWNcIixcbiAgICAgICAgbW9udGg6IFwibG9uZ1wiLFxuICAgICAgICBkYXk6IFwibnVtZXJpY1wiLFxuICAgIH0pO1xuICAgIHJldHVybiAoXG4gICAgICAgIFwiQ291cnNlIGhhcyBub3Qgc3RhcnRlZCB5ZXQuIFByb2dyZXNzIHdpbGwgYmUgdHJhY2tlZCBzdGFydGluZyBvbiBcIiArXG4gICAgICAgIGZvcm1hdHRlZERhdGVcbiAgICApO1xufVxuXG4vKiogVHJ1ZSB3aGVuIHBhdGhuYW1lIG5hbWVzIG9uZSBvZiB0aGUgTk9OX0NPTlRFTlRfUEFHRVMuICovXG5leHBvcnQgZnVuY3Rpb24gaXNOb25Db250ZW50UGFnZShwYXRobmFtZSA9IHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZSkge1xuICAgIGxldCBwYWdlID0gcGF0aG5hbWUuc3BsaXQoXCIvXCIpLnBvcCgpLnRvTG93ZXJDYXNlKCk7XG4gICAgcmV0dXJuIE5PTl9DT05URU5UX1BBR0VTLnNvbWUoKHApID0+IHAudG9Mb3dlckNhc2UoKSA9PT0gcGFnZSk7XG59XG5cbi8qKlxuICogVHJ1ZSB3aGVuIHBhdGhuYW1lIGlzIGEgYm9vayBwYWdlIHRoZSBzZXJ2ZXIga2VlcHMgcmVhZGluZyBwcm9ncmVzcyBmb3I6XG4gKiBhIHN1YmNoYXB0ZXIuIFRoZSBpbnRlcmFjdGl2ZXMgYWxzbyBsb2FkIG9uIGFzc2lnbm1lbnQgcGFnZXMsIGFuZCBhXG4gKiBQcmVUZVh0IGJvb2sncyByb290LCBwYXJ0LCBjaGFwdGVyLCBpbnRyb2R1Y3Rpb24gYW5kIGZyb250IG1hdHRlciBwYWdlc1xuICogYXJlIG5vdCBzdWJjaGFwdGVycyBlaXRoZXI7IGFza2luZyB0aGUgcHJvZ3Jlc3MgZW5kcG9pbnRzIGFib3V0IGFueSBvZlxuICogdGhlbSBvbmx5IGVhcm5zIGEgNDIyLlxuICovXG5leHBvcnQgZnVuY3Rpb24gaXNTdWJjaGFwdGVyUGFnZShcbiAgICBwYXRobmFtZSA9IHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZSxcbiAgICBhY3Rpdml0aWVzID0gd2luZG93LmVCb29rQ29uZmlnPy5hY3Rpdml0aWVzLFxuKSB7XG4gICAgaWYgKCFwYXRobmFtZS5pbmNsdWRlcyhcIi9ib29rcy9wdWJsaXNoZWQvXCIpIHx8IGlzTm9uQ29udGVudFBhZ2UocGF0aG5hbWUpKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgLy8gc2VydmVfcGFnZSBzZW5kcyB0aGUgY2hhcHRlciBpdCBmb3VuZCBmb3IgdGhlIHBhZ2UsIG51bGwgd2hlbiB0aGUgcGFnZVxuICAgIC8vIGlzIG5vdCBhIHN1YmNoYXB0ZXIuIFBhZ2VzIHJlbmRlcmVkIGJ5IGFuIG9sZGVyIHNlcnZlciBkb24ndCBzZW5kIGl0LlxuICAgIHJldHVybiAoXG4gICAgICAgICEoYWN0aXZpdGllcyAmJiBcInBhZ2VfY2hhcHRlclwiIGluIGFjdGl2aXRpZXMpIHx8XG4gICAgICAgICEhYWN0aXZpdGllcy5wYWdlX2NoYXB0ZXJcbiAgICApO1xufVxuXG4vKipcbiAqIEJ1aWxkIHRoZSBhY3Rpdml0eSBkaWN0aW9uYXJ5IGZvciB0aGUgcHJvZ3Jlc3MgYmFyIGJ5IHNjYW5uaW5nIHRoZSBwYWdlLlxuICpcbiAqIFRoaXMgaXMgdGhlIGZhbGxiYWNrIHVzZWQgd2hlbiB0aGUgc2VydmVyIGRpZCBub3Qgc2VuZCBhY3Rpdml0eSBjb3VudHMgLS1cbiAqIGkuZS4gd2hlbiBub2JvZHkgaXMgbG9nZ2VkIGluIGFuZCB0aGUgcGFnZSBpcyBiZWluZyBicm93c2VkLiAgVGhlIGtleXMgYXJlXG4gKiB0aGUgZGl2X2lkcyB0aGF0IGBgdXBkYXRlUHJvZ3Jlc3NgYCBpbmNyZW1lbnRzLCBzbyB0aGV5IGhhdmUgdG8gYmUgdGhlIGlkcyBvZlxuICogdGhlIGVsZW1lbnRzIGNhcnJ5aW5nIGBgZGF0YS1jb21wb25lbnRgYC4gIFRob3NlIGFyZSBub3QgYWx3YXlzIHRoZSBmaXJzdFxuICogY2hpbGQgb2YgdGhlIGBgLnJ1bmVzdG9uZWBgIHdyYXBwZXI6IFByZVRlWHQsIGZvciBpbnN0YW5jZSwgZW1pdHMgYW5cbiAqIGBgZXhlcmNpc2Utc3RhdGVtZW50YGAgZGl2IGFoZWFkIG9mIHRoZSBjb21wb25lbnQgZm9yIG11bHRpcGxlIGNob2ljZVxuICogcXVlc3Rpb25zLiAgS2V5aW5nIG9mZiB0aGUgZmlyc3QgY2hpbGQgaW4gdGhhdCBjYXNlIGdhdmUgZXZlcnkgc3VjaCBxdWVzdGlvblxuICogb24gdGhlIHBhZ2UgdGhlIHNhbWUgZW1wdHkga2V5LCBzbyBlaWdodCBleGVyY2lzZXMgY291bnRlZCBhcyBvbmUuXG4gKlxuICogQHBhcmFtIHtQYXJlbnROb2RlfSByb290IC0gd2hlcmUgdG8gbG9vazsgZGVmYXVsdHMgdG8gdGhlIHdob2xlIGRvY3VtZW50LlxuICogQHJldHVybnMge09iamVjdH0gYWN0aXZpdHkgaWRzIG1hcHBlZCB0byAwLCBwbHVzIHRoZSBgYHBhZ2VgYCBwc2V1ZG8tYWN0aXZpdHkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjb3VudEFjdGl2aXRpZXNJblBhZ2Uocm9vdCA9IGRvY3VtZW50KSB7XG4gICAgbGV0IGFjdGl2aXRpZXMgPSB7IHBhZ2U6IDAgfTtcbiAgICByb290LnF1ZXJ5U2VsZWN0b3JBbGwoXCIucnVuZXN0b25lXCIpLmZvckVhY2goZnVuY3Rpb24gKGUsIGluZGV4KSB7XG4gICAgICAgIC8vIEEgY29tcG9uZW50IG1heSBiZSB0aGUgd3JhcHBlciBpdHNlbGYgb3Igc29tZXdoZXJlIGluc2lkZSBpdC4gTmVzdGVkXG4gICAgICAgIC8vIHBhcnRzIG9mIGEgY29tcG9uZW50IChtY2hvaWNlIGFuc3dlcnMsIGZlZWRiYWNrKSBhbHNvIGNhcnJ5XG4gICAgICAgIC8vIGRhdGEtY29tcG9uZW50LCBidXQgcXVlcnlTZWxlY3RvciByZXR1cm5zIHRoZSBvdXRlcm1vc3QgbWF0Y2ggZmlyc3QuXG4gICAgICAgIGxldCBjb21wb25lbnQgPSBlLm1hdGNoZXMoXCJbZGF0YS1jb21wb25lbnRdXCIpXG4gICAgICAgICAgICA/IGVcbiAgICAgICAgICAgIDogZS5xdWVyeVNlbGVjdG9yKFwiW2RhdGEtY29tcG9uZW50XVwiKTtcbiAgICAgICAgbGV0IGlkID0gY29tcG9uZW50Py5pZCB8fCBlLmZpcnN0RWxlbWVudENoaWxkPy5pZDtcbiAgICAgICAgLy8gV2l0aG91dCBhbiBpZCB3ZSBjYW5ub3QgbWF0Y2ggdGhpcyBhY3Rpdml0eSB0byBhIGNvbXBsZXRpb24gZXZlbnQsXG4gICAgICAgIC8vIGJ1dCBpdCBpcyBzdGlsbCBvbmUgYWN0aXZpdHk6IGdpdmUgaXQgYSBrZXkgb2YgaXRzIG93biBzbyBpdCBpcyBub3RcbiAgICAgICAgLy8gZm9sZGVkIHRvZ2V0aGVyIHdpdGggZXZlcnkgb3RoZXIgdW5pZGVudGlmaWVkIG9uZSBvbiB0aGUgcGFnZS5cbiAgICAgICAgYWN0aXZpdGllc1tpZCB8fCBgdW5pZGVudGlmaWVkLWFjdGl2aXR5LSR7aW5kZXh9YF0gPSAwO1xuICAgIH0pO1xuICAgIHJldHVybiBhY3Rpdml0aWVzO1xufVxuXG4vKiogVGhlIHBhZ2UncyBcIk1hcmsgYXMgQ29tcGxldGVkXCIgYnV0dG9uLCBpZiBpdCBoYXMgbm90IGJlZW4gY2xpY2tlZCB5ZXQuICovXG5mdW5jdGlvbiB1bm1hcmtlZENvbXBsZXRpb25CdXR0b24oKSB7XG4gICAgY29uc3QgY2IgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbXBsZXRpb25CdXR0b25cIik7XG4gICAgaWYgKGNiICYmIGNiLnRleHRDb250ZW50Py50b0xvd2VyQ2FzZSgpID09PSBcIm1hcmsgYXMgY29tcGxldGVkXCIpIHtcbiAgICAgICAgcmV0dXJuIGNiO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGNsYXNzIFBhZ2VQcm9ncmVzc0JhciB7XG4gICAgY29uc3RydWN0b3IoYWN0RGljdCkge1xuICAgICAgICB0aGlzLnBvc3NpYmxlID0gMDtcbiAgICAgICAgLy8gVGhlIHBhZ2UgaXRzZWxmIGNvdW50cyBhcyBvbmUgaXRlbSBhbmQgaXMgYXR0ZW1wdGVkIGFzIHNvb24gYXMgaXQgaXNcbiAgICAgICAgLy8gb3BlbmVkLiBUaGF0IGlzIHdoYXQgbGV0cyBhIHBhZ2Ugd2l0aCBubyBhY3Rpdml0aWVzIG9uIGl0IHN0aWxsIGJlXG4gICAgICAgIC8vIGNvbXBsZXRlZC5cbiAgICAgICAgdGhpcy50b3RhbCA9IDE7XG4gICAgICAgIC8vIHBhZ2VfY2hhcHRlciByaWRlcyBhbG9uZyBmb3IgaXNTdWJjaGFwdGVyUGFnZTsgaXQgaXMgbm90IGFuXG4gICAgICAgIC8vIGFjdGl2aXR5LiBDb3B5IHJhdGhlciB0aGFuIGRlbGV0ZSBzbyB0aGF0IGNoZWNrIHN0aWxsIHNlZXMgaXQuXG4gICAgICAgIGlmIChhY3REaWN0ICYmIFwicGFnZV9jaGFwdGVyXCIgaW4gYWN0RGljdCkge1xuICAgICAgICAgICAgYWN0RGljdCA9IHsgLi4uYWN0RGljdCB9O1xuICAgICAgICAgICAgZGVsZXRlIGFjdERpY3QucGFnZV9jaGFwdGVyO1xuICAgICAgICB9XG4gICAgICAgIGlmIChhY3REaWN0ICYmIFwiYXNzaWdubWVudF9zcGVjXCIgaW4gYWN0RGljdCkge1xuICAgICAgICAgICAgdGhpcy5hc3NpZ25tZW50X3NwZWMgPSBhY3REaWN0LmFzc2lnbm1lbnRfc3BlYztcbiAgICAgICAgICAgIGRlbGV0ZSBhY3REaWN0LmFzc2lnbm1lbnRfc3BlYztcbiAgICAgICAgfVxuICAgICAgICBpZiAoYWN0RGljdCAmJiBPYmplY3Qua2V5cyhhY3REaWN0KS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICB0aGlzLmFjdGl2aXRpZXMgPSBhY3REaWN0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5hY3Rpdml0aWVzID0gY291bnRBY3Rpdml0aWVzSW5QYWdlKCk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gQm90aCBkaWN0cyBhcmUgZXhwZWN0ZWQgdG8gY2FycnkgYSBgcGFnZWAgZW50cnkgZm9yIHRoZSBwYWdlIGl0c2VsZjpcbiAgICAgICAgLy8gY291bnRBY3Rpdml0aWVzSW5QYWdlKCkgYWRkcyBvbmUsIGFuZCB0aGUgc2VydmVyIHNlbmRzIHRoZSBwYWdlJ3Mgb3duXG4gICAgICAgIC8vIHF1ZXN0aW9uIHJvdyB1bmRlciB0aGF0IGtleS4gT2xkZXIgc2VydmVycyBrZXllZCB0aGF0IHJvdyBieSBpdHNcbiAgICAgICAgLy8gcXVlc3Rpb24gbmFtZSBpbnN0ZWFkLCB3aGljaCBtYWRlIHRoZSBwYWdlIGxvb2sgbGlrZSBhbiBleHRyYVxuICAgICAgICAvLyBhY3Rpdml0eTsgbm90aGluZyB3ZSBjYW4gZG8gYWJvdXQgdGhhdCBoZXJlLCBidXQga2VlcCB0aGUgZmFsbGJhY2sgc29cbiAgICAgICAgLy8gYSBzZXJ2ZXIgdGhhdCBzZW5kcyBubyBwYWdlIGVudHJ5IGF0IGFsbCBzdGlsbCBsaW5lcyB1cC5cbiAgICAgICAgaWYgKCEoXCJwYWdlXCIgaW4gdGhpcy5hY3Rpdml0aWVzKSkge1xuICAgICAgICAgICAgdGhpcy5hY3Rpdml0aWVzLnBhZ2UgPSAxO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2FsY3VsYXRlUHJvZ3Jlc3MoKTtcbiAgICAgICAgLy8gSGlkZSB0aGUgcHJvZ3Jlc3MgYmFyIG9uIG5hdmlnYXRpb24gcGFnZXMsIHdoaWNoIGhhdmUgbm8gYWN0aXZpdGllcy5cbiAgICAgICAgaWYgKGlzTm9uQ29udGVudFBhZ2UoKSkge1xuICAgICAgICAgICAgY29uc3Qgc2Nwcm9ncmVzc2NvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFxuICAgICAgICAgICAgICAgIFwic2Nwcm9ncmVzc2NvbnRhaW5lclwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmIChzY3Byb2dyZXNzY29udGFpbmVyKSBzY3Byb2dyZXNzY29udGFpbmVyLnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlbmRlclByb2dyZXNzKCk7XG4gICAgfVxuXG4gICAgY2FsY3VsYXRlUHJvZ3Jlc3MoKSB7XG4gICAgICAgIGZvciAobGV0IGsgaW4gdGhpcy5hY3Rpdml0aWVzKSB7XG4gICAgICAgICAgICBpZiAoayAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5wb3NzaWJsZSsrO1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLmFjdGl2aXRpZXNba10gPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudG90YWwrKztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnZXQgYWN0aXZpdGllc0F0dGVtcHRlZCgpIHtcbiAgICAgICAgcmV0dXJuIE1hdGgubWF4KHRoaXMudG90YWwsIDApO1xuICAgIH1cblxuICAgIGdldCBhY3Rpdml0aWVzUG9zc2libGUoKSB7XG4gICAgICAgIHJldHVybiBNYXRoLm1heCh0aGlzLnBvc3NpYmxlLCAwKTtcbiAgICB9XG5cbiAgICBnZXQgcGVyY2VudENvbXBsZXRlKCkge1xuICAgICAgICByZXR1cm4gKDEwMCAqIHRoaXMudG90YWwpIC8gdGhpcy5wb3NzaWJsZTtcbiAgICB9XG5cbiAgICAvKiogV3JpdGUgdGhlIGF0dGVtcHRlZC9wb3NzaWJsZSBjb3VudHMgYmVzaWRlIHRoZSBiYXIuICovXG4gICAgcmVuZGVyQ291bnRzKCkge1xuICAgICAgICBjb25zdCBzY3Byb2dyZXNzdG90YWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInNjcHJvZ3Jlc3N0b3RhbFwiKTtcbiAgICAgICAgaWYgKHNjcHJvZ3Jlc3N0b3RhbClcbiAgICAgICAgICAgIHNjcHJvZ3Jlc3N0b3RhbC50ZXh0Q29udGVudCA9IHRoaXMuYWN0aXZpdGllc0F0dGVtcHRlZDtcbiAgICAgICAgY29uc3Qgc2Nwcm9ncmVzc3Bvc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInNjcHJvZ3Jlc3Nwb3NzXCIpO1xuICAgICAgICBpZiAoc2Nwcm9ncmVzc3Bvc3MpXG4gICAgICAgICAgICBzY3Byb2dyZXNzcG9zcy50ZXh0Q29udGVudCA9IHRoaXMuYWN0aXZpdGllc1Bvc3NpYmxlO1xuICAgIH1cblxuICAgIHJlbmRlclByb2dyZXNzKCkge1xuICAgICAgICBjb25zdCB2YWx1ZSA9IHRoaXMucGVyY2VudENvbXBsZXRlO1xuICAgICAgICB0aGlzLnJlbmRlckNvdW50cygpO1xuICAgICAgICBsZXQgcHJvZ3Jlc3NUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzY3Byb2dyZXNzLWFjdGl2aXR5LWNvdW50XCIpO1xuICAgICAgICAvLyBXYXJuIGlmIGNvdXJzZSBub3Qgc3RhcnRlZFxuICAgICAgICBpZiAocHJvZ3Jlc3NUZXh0ICYmICFpc0NvdXJzZVN0YXJ0ZWQoKSkge1xuICAgICAgICAgICAgcHJvZ3Jlc3NUZXh0LmFwcGVuZENoaWxkKFxuICAgICAgICAgICAgICAgIGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKGNvdXJzZU5vdFN0YXJ0ZWRNZXNzYWdlKCkpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBSZXBsYWNlICNzdWJjaGFwdGVycHJvZ3Jlc3MgZGl2IHdpdGggYSBuYXRpdmUgPHByb2dyZXNzPiBlbGVtZW50IGlmIG5vdCBhbHJlYWR5IGRvbmVcbiAgICAgICAgbGV0IHN1YmNoYXB0ZXJwcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwic3ViY2hhcHRlcnByb2dyZXNzXCIpO1xuICAgICAgICBpZiAoc3ViY2hhcHRlcnByb2dyZXNzICYmIHN1YmNoYXB0ZXJwcm9ncmVzcy50YWdOYW1lICE9PSBcIlBST0dSRVNTXCIpIHtcbiAgICAgICAgICAgIGNvbnN0IHByb2dyZXNzRWxlbSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwcm9ncmVzc1wiKTtcbiAgICAgICAgICAgIHByb2dyZXNzRWxlbS5pZCA9IFwic3ViY2hhcHRlcnByb2dyZXNzXCI7XG4gICAgICAgICAgICBwcm9ncmVzc0VsZW0ubWF4ID0gMTAwO1xuICAgICAgICAgICAgcHJvZ3Jlc3NFbGVtLnZhbHVlID0gdmFsdWU7XG4gICAgICAgICAgICAvLyBDb3B5IG92ZXIgYW55IGNsYXNzZXMgZnJvbSB0aGUgb2xkIGRpdlxuICAgICAgICAgICAgcHJvZ3Jlc3NFbGVtLmNsYXNzTmFtZSA9IHN1YmNoYXB0ZXJwcm9ncmVzcy5jbGFzc05hbWU7XG4gICAgICAgICAgICBzdWJjaGFwdGVycHJvZ3Jlc3MucmVwbGFjZVdpdGgocHJvZ3Jlc3NFbGVtKTtcbiAgICAgICAgICAgIHN1YmNoYXB0ZXJwcm9ncmVzcyA9IHByb2dyZXNzRWxlbTtcbiAgICAgICAgfSBlbHNlIGlmIChzdWJjaGFwdGVycHJvZ3Jlc3MpIHtcbiAgICAgICAgICAgIHN1YmNoYXB0ZXJwcm9ncmVzcy5tYXggPSAxMDA7XG4gICAgICAgICAgICBzdWJjaGFwdGVycHJvZ3Jlc3MudmFsdWUgPSB2YWx1ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5hc3NpZ25tZW50X3NwZWMpIHtcbiAgICAgICAgICAgIHRoaXMuc2VuZFJlYWRpbmdTY29yZUlmQWxyZWFkeUNvbXBsZXRlKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFlQm9va0NvbmZpZy5pc0xvZ2dlZEluICYmIHN1YmNoYXB0ZXJwcm9ncmVzcykge1xuICAgICAgICAgICAgc3ViY2hhcHRlcnByb2dyZXNzLmNsYXNzTGlzdC5hZGQoXCJsb2dnZWRvdXRcIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBJZiB0aGUgdXNlciBoYXMgY29tcGxldGVkIGFsbCBhY3Rpdml0aWVzLCBzZW5kIHRoZSByZWFkaW5nIHNjb3JlLlxuICAgICAqIFRoaXMgaGFuZGxlcyB0aGUgY2FzZSB3aGVyZSB0aGVyZSBhcmUgbm8gYWN0aXZpdGllcyBvbiB0aGUgcGFnZSBvclxuICAgICAqIHdoZXJlIHRoZSB1c2VyIGNvbXBsZXRlZCBhY3Rpdml0aWVzIG9uIHRoZSBhc3NpZ25tZW50IHBhZ2UgYW5kIG5vd1xuICAgICAqIGlzIHZpZXdpbmcgdGhlIHJlYWRpbmcgcGFnZS5cbiAgICAgKi9cbiAgICBzZW5kUmVhZGluZ1Njb3JlSWZBbHJlYWR5Q29tcGxldGUoKSB7XG4gICAgICAgIC8vIGFjdGl2aXRpZXNfcmVxdWlyZWQgY291bnRzIGFjdGl2aXRpZXMgdGhlIHJlYWRlciBjb21wbGV0ZXMsIHNvXG4gICAgICAgIC8vIGNvbXBhcmUgYWdhaW5zdCBhY3Rpdml0aWVzQXR0ZW1wdGVkIHJhdGhlciB0aGFuIHRvdGFsIC0tIHRvdGFsXG4gICAgICAgIC8vIGluY2x1ZGVzIHRoZSBwYWdlIGl0c2VsZiwgd2hpY2ggdXNlZCB0byBzZW5kIHRoZSByZWFkaW5nIHNjb3JlXG4gICAgICAgIC8vIG9uZSBhY3Rpdml0eSBlYXJseS5cbiAgICAgICAgbGV0IGNvbXBsZXRlQWN0aXZpdGllcyA9IHRoaXMuYWN0aXZpdGllc0F0dGVtcHRlZDtcbiAgICAgICAgbGV0IHJlcXVpcmVkQWN0aXZpdGllcyA9IHRoaXMuYXNzaWdubWVudF9zcGVjLmFjdGl2aXRpZXNfcmVxdWlyZWQ7XG4gICAgICAgIGlmIChyZXF1aXJlZEFjdGl2aXRpZXMgPT09IG51bGwgfHwgcmVxdWlyZWRBY3Rpdml0aWVzID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIC8vIE5vdGhpbmcgc3BlY2lmaWMgaXMgcmVxdWlyZWQgb24gdGhpcyBwYWdlLCBzbyBvcGVuaW5nIGl0IGlzXG4gICAgICAgICAgICAvLyBlbm91Z2guIFJlY29yZCBob3cgbWFueSBhY3Rpdml0aWVzIGFyZSBoZXJlIGZvciB0aGUgY2hlY2sgaW5cbiAgICAgICAgICAgIC8vIHVwZGF0ZVByb2dyZXNzKCkuXG4gICAgICAgICAgICByZXF1aXJlZEFjdGl2aXRpZXMgPSAwO1xuICAgICAgICAgICAgdGhpcy5hc3NpZ25tZW50X3NwZWMuYWN0aXZpdGllc19yZXF1aXJlZCA9IHRoaXMuYWN0aXZpdGllc1Bvc3NpYmxlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChjb21wbGV0ZUFjdGl2aXRpZXMgPj0gcmVxdWlyZWRBY3Rpdml0aWVzKSB7XG4gICAgICAgICAgICB0aGlzLnNlbmRDb21wbGV0ZWRSZWFkaW5nU2NvcmUoKS50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIlJlYWRpbmcgc2NvcmUgc2VudCBmb3IgcGFnZVwiKTtcbiAgICAgICAgICAgICAgICAvLyB3YWl0IGEgdGljayB0aGVuIG1hcmsgdGhlIHBhZ2UgY29tcGxldGVcbiAgICAgICAgICAgICAgICAvLyB0aGlzIGlzIG5lZWRlZCB0byBsZXQgdGhlIHByb2dyZXNzIGJhciB1cGRhdGUgYmVmb3JlIG1hcmtpbmcgY29tcGxldGVcbiAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdW5tYXJrZWRDb21wbGV0aW9uQnV0dG9uKCk/LmNsaWNrKCk7XG4gICAgICAgICAgICAgICAgfSwgNTAwKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgdXBkYXRlUHJvZ3Jlc3MoZGl2X2lkKSB7XG4gICAgICAgIHRoaXMuYWN0aXZpdGllc1tkaXZfaWRdKys7XG4gICAgICAgIC8vIE9ubHkgdXBkYXRlIHRoZSBwcm9ncmVzcyBiYXIgb24gdGhlIGZpcnN0IGludGVyYWN0aW9uIHdpdGggYW4gb2JqZWN0LlxuICAgICAgICBpZiAodGhpcy5hY3Rpdml0aWVzW2Rpdl9pZF0gIT09IDEpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnRvdGFsKys7XG4gICAgICAgIGNvbnN0IHZhbCA9IHRoaXMucGVyY2VudENvbXBsZXRlO1xuICAgICAgICB0aGlzLnJlbmRlckNvdW50cygpO1xuICAgICAgICBjb25zdCBzdWJjaGFwdGVycHJvZ3Jlc3MgPVxuICAgICAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzdWJjaGFwdGVycHJvZ3Jlc3NcIik7XG4gICAgICAgIGlmIChzdWJjaGFwdGVycHJvZ3Jlc3MgJiYgc3ViY2hhcHRlcnByb2dyZXNzLnRhZ05hbWUgPT09IFwiUFJPR1JFU1NcIikge1xuICAgICAgICAgICAgc3ViY2hhcHRlcnByb2dyZXNzLnZhbHVlID0gdmFsO1xuICAgICAgICB9XG4gICAgICAgIGlmIChcbiAgICAgICAgICAgIHRoaXMuYXNzaWdubWVudF9zcGVjICYmXG4gICAgICAgICAgICB0aGlzLmFzc2lnbm1lbnRfc3BlYy5hY3Rpdml0aWVzX3JlcXVpcmVkICE9PSBudWxsICYmXG4gICAgICAgICAgICB0aGlzLmFjdGl2aXRpZXNBdHRlbXB0ZWQgPj0gdGhpcy5hc3NpZ25tZW50X3NwZWMuYWN0aXZpdGllc19yZXF1aXJlZFxuICAgICAgICApIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiUmVxdWlyZWQgYWN0aXZpdGllcyBjb21wbGV0ZWRcIik7XG4gICAgICAgICAgICB0aGlzLnNlbmRDb21wbGV0ZWRSZWFkaW5nU2NvcmUoKS50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIlJlYWRpbmcgc2NvcmUgc2VudFwiKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGlmICh2YWwgPT0gMTAwLjApIHtcbiAgICAgICAgICAgIGNvbnN0IGNiID0gdW5tYXJrZWRDb21wbGV0aW9uQnV0dG9uKCk7XG4gICAgICAgICAgICBpZiAoY2IgJiYgdHlwZW9mIGNiLmNsaWNrID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgICBjYi5jbGljaygpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgYXN5bmMgc2VuZENvbXBsZXRlZFJlYWRpbmdTY29yZSgpIHtcbiAgICAgICAgbGV0IHJlcXVlc3QgPSBuZXcgUmVxdWVzdChcbiAgICAgICAgICAgIGAke2VCb29rQ29uZmlnLm5ld19zZXJ2ZXJfcHJlZml4fS9sb2dnZXIvdXBkYXRlX3JlYWRpbmdfc2NvcmVgLFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyAuLi50aGlzLmFzc2lnbm1lbnRfc3BlYyB9KSxcbiAgICAgICAgICAgICAgICBoZWFkZXJzOiBuZXcgSGVhZGVycyh7XG4gICAgICAgICAgICAgICAgICAgIFwiQ29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiLFxuICAgICAgICAgICAgICAgICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGxldCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHJlcXVlc3QpO1xuICAgICAgICAgICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXG4gICAgICAgICAgICAgICAgICAgIGBGYWlsZWQgdG8gc2VuZCByZWFkaW5nIHNjb3JlISAke3Jlc3BvbnNlLnN0YXR1c1RleHR9YCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKGBFcnJvciBzZW5kaW5nIHJlYWRpbmcgc2NvcmUgJHtlfWApO1xuICAgICAgICB9XG4gICAgfVxufVxuXG4vLyBUaGUgcGFnZSdzIHRyYWNrZXIsIHJlcGxhY2VkIGJ5IGluaXRQYWdlUHJvZ3Jlc3MoKSBvbmNlIHRoZSBwYWdlIGlzIHNldCB1cC5cbi8vIFVudGlsIHRoZW4gaXQgaXMgYSBwbGFpbiBvYmplY3QsIHdoaWNoIGNhbGxlcnMgY2hlY2sgZm9yLlxuZXhwb3J0IGxldCBwYWdlUHJvZ3Jlc3NUcmFja2VyID0ge307XG5cbi8qKiBDcmVhdGUgdGhlIHByb2dyZXNzIGJhciBmb3IgdGhpcyBwYWdlIGZyb20gdGhlIHNlcnZlcidzIGFjdGl2aXR5IGNvdW50cy4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpbml0UGFnZVByb2dyZXNzKGFjdGl2aXRpZXMpIHtcbiAgICBwYWdlUHJvZ3Jlc3NUcmFja2VyID0gbmV3IFBhZ2VQcm9ncmVzc0JhcihhY3Rpdml0aWVzKTtcbiAgICByZXR1cm4gcGFnZVByb2dyZXNzVHJhY2tlcjtcbn1cbiIsIi8vIEluc3RydWN0b3Itb25seSBcIkNvZGUgUHJlc2VudGVyXCIgdmlldyBmb3IgU3BoaW54IGJvb2sgcGFnZXM6IGhpZGVzIHRoZVxuLy8gcHJvc2UgYW5kIHN0ZXBzIHRocm91Z2ggdGhlIGludGVyYWN0aXZlIGV4ZXJjaXNlcyBvbmUgYXQgYSB0aW1lLlxuXG52YXIgY29kZUV4ZXJjaXNlcyA9IFtdOyAvLyBBcnJheSBvZiB0b3AtbGV2ZWwgLnJ1bmVzdG9uZSBleGVyY2lzZSBkaXZzXG52YXIgcHJlc2VudE1vZGVJbml0aWFsaXplZCA9IGZhbHNlO1xuXG4vLyBFbGVtZW50cyBhIHByZXNlbnRlciB3YW50cyB0byBrZWVwIG9uIHNjcmVlbi5cbmNvbnN0IEtFRVBfVklTSUJMRSA9XG4gICAgXCJoMSwgLnByZXNlbnRhdGlvbi10aXRsZSwgLmJ0bi1wcmVzZW50ZXIsIC5ydW5lc3RvbmUsIC5ydW5lc3RvbmUgKiwgc2VjdGlvbiwgLnByZSwgY29kZVwiO1xuXG5mdW5jdGlvbiBzZWN0aW9uQ29udGVudCgpIHtcbiAgICByZXR1cm4gWy4uLmRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJzZWN0aW9uICpcIildLmZpbHRlcihcbiAgICAgICAgKGVsKSA9PiAhZWwubWF0Y2hlcyhLRUVQX1ZJU0lCTEUpLFxuICAgICk7XG59XG5cbmZ1bmN0aW9uIHByZXNlbnRUb2dnbGUoKSB7XG4gICAgaWYgKCFwcmVzZW50TW9kZUluaXRpYWxpemVkKSB7XG4gICAgICAgIHByZXNlbnRNb2RlU2V0dXAoKTtcbiAgICAgICAgcHJlc2VudE1vZGVJbml0aWFsaXplZCA9IHRydWU7XG4gICAgfVxuICAgIGxldCBib2QgPSBkb2N1bWVudC5ib2R5O1xuICAgIGxldCBwcmVzZW50Q2xhc3MgPSBcInByZXNlbnRcIjtcbiAgICBsZXQgZnVsbEhlaWdodENsYXNzID0gXCJmdWxsLWhlaWdodFwiO1xuICAgIGxldCBib3R0b21DbGFzcyA9IFwiYm90dG9tXCI7XG4gICAgaWYgKGJvZC5jbGFzc0xpc3QuY29udGFpbnMocHJlc2VudENsYXNzKSkge1xuICAgICAgICBmb3IgKGNvbnN0IGVsIG9mIHNlY3Rpb25Db250ZW50KCkpIHtcbiAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5yZW1vdmUoXCJoaWRkZW5cIik7IC8vc2hvdyBldmVyeXRoaW5nXG4gICAgICAgIH1cbiAgICAgICAgZG9jdW1lbnRcbiAgICAgICAgICAgIC5nZXRFbGVtZW50QnlJZChcImNvbXBsZXRpb25CdXR0b25cIilcbiAgICAgICAgICAgID8uY2xhc3NMaXN0LnJlbW92ZShcImhpZGRlblwiKTtcbiAgICAgICAgYm9kLmNsYXNzTGlzdC5yZW1vdmUocHJlc2VudENsYXNzKTtcbiAgICAgICAgZm9yIChjb25zdCBlbCBvZiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLlwiICsgZnVsbEhlaWdodENsYXNzKSkge1xuICAgICAgICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZShmdWxsSGVpZ2h0Q2xhc3MpO1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3QgZWwgb2YgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5cIiArIGJvdHRvbUNsYXNzKSkge1xuICAgICAgICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZShib3R0b21DbGFzcyk7XG4gICAgICAgIH1cbiAgICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJwcmVzZW50TW9kZVwiLCBcInRleHRcIik7XG4gICAgICAgIGZvciAoY29uc3QgZXhlcmNpc2Ugb2YgY29kZUV4ZXJjaXNlcykge1xuICAgICAgICAgICAgZXhlcmNpc2UuY2xhc3NMaXN0LnJlbW92ZShcImhpZGRlblwiKTtcbiAgICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAgIGZvciAoY29uc3QgZWwgb2Ygc2VjdGlvbkNvbnRlbnQoKSkge1xuICAgICAgICAgICAgZWwuY2xhc3NMaXN0LmFkZChcImhpZGRlblwiKTsgLy8gaGlkZSBleHRyYW5lb3VzIHN0dWZmXG4gICAgICAgIH1cbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjb21wbGV0aW9uQnV0dG9uXCIpPy5jbGFzc0xpc3QuYWRkKFwiaGlkZGVuXCIpO1xuICAgICAgICBib2QuY2xhc3NMaXN0LmFkZChwcmVzZW50Q2xhc3MpO1xuICAgICAgICBib2QuY2xhc3NMaXN0LmFkZChmdWxsSGVpZ2h0Q2xhc3MpO1xuICAgICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuY2xhc3NMaXN0LmFkZChmdWxsSGVpZ2h0Q2xhc3MpO1xuICAgICAgICBmb3IgKGNvbnN0IGVsIG9mIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJzZWN0aW9uIC5ydW5lc3RvbmVcIikpIHtcbiAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5hZGQoZnVsbEhlaWdodENsYXNzKTtcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGNvbnN0IGVsIG9mIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIuYWMtY2FwdGlvblwiKSkge1xuICAgICAgICAgICAgZWwuY2xhc3NMaXN0LmFkZChib3R0b21DbGFzcyk7XG4gICAgICAgIH1cbiAgICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJwcmVzZW50TW9kZVwiLCBwcmVzZW50Q2xhc3MpO1xuICAgICAgICBhY3RpdmF0ZUV4ZXJjaXNlKCk7XG4gICAgfVxufVxuXG5mdW5jdGlvbiBwcmVzZW50TW9kZVNldHVwKCkge1xuICAgIC8vIG1vdmVkIHRoaXMgb3V0IG9mIGNvbmZpZ3VyZVxuXG4gICAgLy8gdGhpcyBzdGlsbCBsZWF2ZXMgc29tZSB0aGluZ3Mgc2VtaS1tZXNzZWQgdXAgd2hlbiB5b3UgZXhpdCBwcmVzZW50ZXIgbW9kZS5cbiAgICAvLyBidXQgaW5zdHJ1Y3RvcnMgd2lsbCBwcm9iYWJseSBqdXN0IGxlYXJuIHRvIHJlZnJlc2ggdGhlIHBhZ2UuXG4gICAgZm9yIChjb25zdCBjb21wb25lbnQgb2YgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgXCJbZGF0YS1jaGlsZGNvbXBvbmVudF1cIixcbiAgICApKSB7XG4gICAgICAgIGNvbXBvbmVudC5jbGFzc0xpc3QuYWRkKFwicnVuZXN0b25lXCIpO1xuICAgICAgICBjb25zdCBwYXJlbnREaXYgPSBjb21wb25lbnQucGFyZW50RWxlbWVudD8uY2xvc2VzdChcImRpdlwiKTtcbiAgICAgICAgaWYgKHBhcmVudERpdiAmJiAhcGFyZW50RGl2Lm1hdGNoZXMoXCJzZWN0aW9uXCIpKSB7XG4gICAgICAgICAgICBwYXJlbnREaXYuY2xhc3NMaXN0LmFkZChcInJ1bmVzdG9uZVwiKTtcbiAgICAgICAgICAgIHBhcmVudERpdi5zdHlsZS5tYXhXaWR0aCA9IFwibm9uZVwiO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHBhcnRzID0gY29tcG9uZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIuYWNfY29kZV9kaXYsIC5hY19vdXRwdXRcIik7XG4gICAgICAgIGlmIChwYXJ0cy5sZW5ndGgpIHtcbiAgICAgICAgICAgIGNvbnN0IGJsb2NrID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgICAgIGJsb2NrLmNsYXNzTmFtZSA9IFwiYWMtYmxvY2tcIjtcbiAgICAgICAgICAgIGJsb2NrLnN0eWxlLndpZHRoID0gXCIxMDAlXCI7XG4gICAgICAgICAgICBwYXJ0c1swXS5iZWZvcmUoYmxvY2spO1xuICAgICAgICAgICAgZm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSB7XG4gICAgICAgICAgICAgICAgYmxvY2suYXBwZW5kQ2hpbGQocGFydCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGltZyBvZiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwic2VjdGlvbiBpbWdcIikpIHtcbiAgICAgICAgY29uc3Qgd3JhcHBlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHdyYXBwZXIuY2xhc3NOYW1lID0gXCJydW5lc3RvbmVcIjtcbiAgICAgICAgaW1nLnJlcGxhY2VXaXRoKHdyYXBwZXIpO1xuICAgICAgICB3cmFwcGVyLmFwcGVuZENoaWxkKGltZyk7XG4gICAgfVxuICAgIC8vIHRvcC1sZXZlbCBleGVyY2lzZXMgb25seTogc2tpcCAucnVuZXN0b25lIG5lc3RlZCBpbnNpZGUgYW5vdGhlclxuICAgIGNvZGVFeGVyY2lzZXMgPSBbLi4uZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5ydW5lc3RvbmVcIildLmZpbHRlcihcbiAgICAgICAgKGVsKSA9PiAhZWwucGFyZW50RWxlbWVudC5jbG9zZXN0KFwiLnJ1bmVzdG9uZVwiKSxcbiAgICApO1xuICAgIGZvciAoY29uc3QgaGVhZGluZyBvZiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiaDFcIikpIHtcbiAgICAgICAgaGVhZGluZy5pbnNlcnRBZGphY2VudEhUTUwoXG4gICAgICAgICAgICBcImJlZm9yZWJlZ2luXCIsXG4gICAgICAgICAgICBcIjxkaXYgY2xhc3M9J3ByZXNlbnRhdGlvbi10aXRsZSc+IFxcXG4gICAgICAgIDxidXR0b24gY2xhc3M9J3ByZXYtZXhlcmNpc2UgYnRuLXByZXNlbnRlciBidG4tZ3JleS1vdXRsaW5lJyBvbmNsaWNrPSdwcmV2RXhlcmNpc2UoKSc+QmFjazwvYnV0dG9uPiBcXFxuICAgICAgICA8YnV0dG9uIGNsYXNzPSduZXh0LWV4ZXJjaXNlIGJ0bi1wcmVzZW50ZXIgYnRuLWdyZXktc29saWQnIG9uY2xpY2s9J25leHRFeGVyY2lzZSgpJz5OZXh0PC9idXR0b24+IFxcXG4gICAgICA8L2Rpdj5cIixcbiAgICAgICAgKTtcbiAgICB9XG59XG5cbmZ1bmN0aW9uIGdldEFjdGl2ZUV4ZXJjaXNlKCkge1xuICAgIHJldHVybiBjb2RlRXhlcmNpc2VzLmZpbHRlcigoZWwpID0+IGVsLmNsYXNzTGlzdC5jb250YWlucyhcImFjdGl2ZVwiKSk7XG59XG5cbmZ1bmN0aW9uIGFjdGl2YXRlRXhlcmNpc2UoaW5kZXgpIHtcbiAgICBpZiAodHlwZW9mIGluZGV4ID09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgaW5kZXggPSAwO1xuICAgIH1cblxuICAgIGlmIChjb2RlRXhlcmNpc2VzLmxlbmd0aCkge1xuICAgICAgICBmb3IgKGNvbnN0IGVsIG9mIGdldEFjdGl2ZUV4ZXJjaXNlKCkpIHtcbiAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5yZW1vdmUoXCJhY3RpdmVcIik7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYWN0aXZlID0gY29kZUV4ZXJjaXNlc1tpbmRleF07XG4gICAgICAgIGFjdGl2ZS5jbGFzc0xpc3QuYWRkKFwiYWN0aXZlXCIpO1xuICAgICAgICBhY3RpdmUuY2xhc3NMaXN0LnJlbW92ZShcImhpZGRlblwiKTtcbiAgICAgICAgZm9yIChjb25zdCBlbCBvZiBjb2RlRXhlcmNpc2VzKSB7XG4gICAgICAgICAgICBpZiAoZWwgIT09IGFjdGl2ZSkge1xuICAgICAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5hZGQoXCJoaWRkZW5cIik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG5cbndpbmRvdy5uZXh0RXhlcmNpc2UgPSBmdW5jdGlvbiAoKSB7XG4gICAgbGV0IGFjdGl2ZSA9IGdldEFjdGl2ZUV4ZXJjaXNlKClbMF07XG4gICAgbGV0IG5leHRJbmRleCA9IGNvZGVFeGVyY2lzZXMuaW5kZXhPZihhY3RpdmUpICsgMTtcbiAgICBpZiAobmV4dEluZGV4IDwgY29kZUV4ZXJjaXNlcy5sZW5ndGgpIHtcbiAgICAgICAgYWN0aXZhdGVFeGVyY2lzZShuZXh0SW5kZXgpO1xuICAgIH1cbn07XG5cbndpbmRvdy5wcmV2RXhlcmNpc2UgPSBmdW5jdGlvbiAoKSB7XG4gICAgbGV0IGFjdGl2ZSA9IGdldEFjdGl2ZUV4ZXJjaXNlKClbMF07XG4gICAgbGV0IHByZXZJbmRleCA9IGNvZGVFeGVyY2lzZXMuaW5kZXhPZihhY3RpdmUpIC0gMTtcbiAgICBpZiAocHJldkluZGV4ID49IDApIHtcbiAgICAgICAgYWN0aXZhdGVFeGVyY2lzZShwcmV2SW5kZXgpO1xuICAgIH1cbn07XG5cbmZ1bmN0aW9uIGNvbmZpZ3VyZSgpIHtcbiAgICBsZXQgcmlnaHROYXYgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLm5hdmJhci1yaWdodFwiKTtcbiAgICBpZiAoIXJpZ2h0TmF2KSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgcmlnaHROYXYuaW5zZXJ0QWRqYWNlbnRIVE1MKFxuICAgICAgICBcImFmdGVyYmVnaW5cIixcbiAgICAgICAgXCI8bGkgY2xhc3M9J2Ryb3Bkb3duIHZpZXctdG9nZ2xlJz4gXFxcbiAgICAgIDxsYWJlbD5WaWV3OiBcXFxuICAgICAgICA8c2VsZWN0IGNsYXNzPSdtb2RlLXNlbGVjdCc+IFxcXG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT0ndGV4dCc+VGV4dGJvb2s8L29wdGlvbj4gXFxcbiAgICAgICAgICA8b3B0aW9uIHZhbHVlPSdwcmVzZW50Jz5Db2RlIFByZXNlbnRlcjwvb3B0aW9uPiBcXFxuICAgICAgICA8L3NlbGVjdD4gXFxcbiAgICAgIDwvbGFiZWw+IFxcXG4gICAgPC9saT5cIixcbiAgICApO1xuXG4gICAgZG9jdW1lbnRcbiAgICAgICAgLnF1ZXJ5U2VsZWN0b3IoXCIubW9kZS1zZWxlY3RcIilcbiAgICAgICAgLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgcHJlc2VudFRvZ2dsZSk7XG59XG5cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJydW5lc3RvbmU6bG9naW4tY29tcGxldGVcIiwgZnVuY3Rpb24gKCkge1xuICAgIC8vIGlmIHVzZXIgaXMgaW5zdHJ1Y3RvciwgZW5hYmxlIHByZXNlbnRlciBtb2RlXG4gICAgaWYgKGVCb29rQ29uZmlnLmlzSW5zdHJ1Y3Rvcikge1xuICAgICAgICBjb25maWd1cmUoKTtcbiAgICB9XG59KTtcbiIsIi8vIFVzZWQgZm9yIGV4cGVyaW1lbnRhbCBjdXN0b20gcnVuZXN0b25lIGNvbXBvbmVudHMgaW1wbGVtZW50ZWQgaW5zaWRlXG4vLyBpZnJhbWVzLiBUaGlzIHNjcmlwdCBzaG91bGQgYXV0b21hdGljYWxseSByZXF1ZXN0IHRoYXQgdGhlIGlmcmFtZSBnZXRcbi8vIHJlc2l6ZWQgdG8gZml0IHRoZSBjb250ZW50IGFuZCB1cGRhdGUgd2hlbiBjb250ZW50IGRvZXMuXG5cbi8vIEl0IHdpbGwgbm90IGluc3RhbGwgaWYgdGhlIHBhZ2UgaXMgbm90IGluc2lkZSBhbiBpZnJhbWUsIG9yIGlmIHRoZSBwYWdlIGRvZXMgbm90IGhhdmUgYVxuLy8gd3JhcHBlciBlbGVtZW50IHdpdGggdGhlIGF0dHJpYnV0ZSBkYXRhLXByZXRleHQtZnJhbWUtcmVzaXplPVwibHRpLmZyYW1lUmVzaXplXCIuXG4vLyBUaGUgd3JhcHBlciBlbGVtZW50IHNob3VsZCBiZSB0aGUgb3V0ZXJtb3N0IGVsZW1lbnQgb2YgdGhlIGludGVyYWN0aXZlJ3MgLWlmLmh0bWwgcGFnZS5cblxuLy8gUHJlVGVYdCdzIHBhcmVudCBwYWdlIGxvYWRzIGx0aV9pZnJhbWVfcmVzaXplci5qcy4gSXQgaWRlbnRpZmllcyB0aGVcbi8vIHNlbmRpbmcgaWZyYW1lIGJ5IGNvbnRlbnRXaW5kb3cgYW5kIGV4cGVjdHMgYSBoZWlnaHQgaW4gcGl4ZWxzLlxuZnVuY3Rpb24gaW5zdGFsbFByZXRleHRJZnJhbWVSZXNpemUoKSB7XG4gICAgaWYgKHdpbmRvdy5wYXJlbnQgPT09IHdpbmRvdykgcmV0dXJuO1xuXG4gICAgLy8gUHJlVGVYdCBtYXJrcyB0aGUgY29udGVudCB3cmFwcGVyIG9uIGFuIGludGVyYWN0aXZlJ3MgLWlmLmh0bWwgcGFnZS5cbiAgICBjb25zdCB3cmFwcGVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgICAgJ1tkYXRhLXByZXRleHQtZnJhbWUtcmVzaXplPVwibHRpLmZyYW1lUmVzaXplXCJdJyxcbiAgICApO1xuICAgIGlmICghd3JhcHBlcikgcmV0dXJuO1xuICAgIC8vIFRoZSBnZW5lcmF0ZWQgYXNwZWN0IHJhdGlvIHJlc2VydmVzIHNwYWNlIGJlZm9yZSB0aGUgY29tcG9uZW50IHJlbmRlcnMuXG4gICAgLy8gT25jZSBKUyBydW5zLCB1c2UgdGhlIGNvbXBvbmVudCdzIGFjdHVhbCBoZWlnaHQgaW5zdGVhZC5cbiAgICB3cmFwcGVyLnN0eWxlLmFzcGVjdFJhdGlvID0gXCJhdXRvXCI7XG5cbiAgICBsZXQgcGVuZGluZyA9IGZhbHNlO1xuICAgIGxldCBsYXN0SGVpZ2h0ID0gLTE7XG4gICAgY29uc3QgcmVwb3J0SGVpZ2h0ID0gKCkgPT4ge1xuICAgICAgICBwZW5kaW5nID0gZmFsc2U7XG4gICAgICAgIGNvbnN0IGhlaWdodCA9IE1hdGguY2VpbChcbiAgICAgICAgICAgIHdyYXBwZXIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkuYm90dG9tICsgd2luZG93LnNjcm9sbFksXG4gICAgICAgICk7XG4gICAgICAgIGlmIChoZWlnaHQgPT09IGxhc3RIZWlnaHQpIHJldHVybjtcbiAgICAgICAgbGFzdEhlaWdodCA9IGhlaWdodDtcbiAgICAgICAgd2luZG93LnBhcmVudC5wb3N0TWVzc2FnZShcbiAgICAgICAgICAgIHsgc3ViamVjdDogXCJsdGkuZnJhbWVSZXNpemVcIiwgaGVpZ2h0IH0sXG4gICAgICAgICAgICB3aW5kb3cubG9jYXRpb24ub3JpZ2luID09PSBcIm51bGxcIiA/IFwiKlwiIDogd2luZG93LmxvY2F0aW9uLm9yaWdpbixcbiAgICAgICAgKTtcbiAgICB9O1xuICAgIGNvbnN0IHNjaGVkdWxlUmVwb3J0ID0gKCkgPT4ge1xuICAgICAgICBpZiAocGVuZGluZykgcmV0dXJuO1xuICAgICAgICBwZW5kaW5nID0gdHJ1ZTtcbiAgICAgICAgd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZShyZXBvcnRIZWlnaHQpO1xuICAgIH07XG5cbiAgICAvLyBSdW5lc3RvbmUgcmVuZGVycyBhc3luY2hyb25vdXNseSwgYW5kIGxhdGVyIGFjdGlvbnMgbWF5IGNoYW5nZSBoZWlnaHQuXG4gICAgLy8gT2JzZXJ2ZSBjb250ZW50IHJhdGhlciB0aGFuIHRoZSB2aWV3cG9ydCB0aGF0IHRoZSBwYXJlbnQgcmVzaXplcy5cbiAgICBpZiAod2luZG93LlJlc2l6ZU9ic2VydmVyKSB7XG4gICAgICAgIG5ldyBSZXNpemVPYnNlcnZlcihzY2hlZHVsZVJlcG9ydCkub2JzZXJ2ZSh3cmFwcGVyLCB7XG4gICAgICAgICAgICBib3g6IFwiYm9yZGVyLWJveFwiLFxuICAgICAgICB9KTtcbiAgICB9XG4gICAgc2NoZWR1bGVSZXBvcnQoKTtcbn1cblxuaWYgKGRvY3VtZW50LnJlYWR5U3RhdGUgPT09IFwibG9hZGluZ1wiKSB7XG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcIkRPTUNvbnRlbnRMb2FkZWRcIiwgaW5zdGFsbFByZXRleHRJZnJhbWVSZXNpemUsIHtcbiAgICAgICAgb25jZTogdHJ1ZSxcbiAgICB9KTtcbn0gZWxzZSB7XG4gICAgaW5zdGFsbFByZXRleHRJZnJhbWVSZXNpemUoKTtcbn1cbiIsIi8qXG4gICAgU3VwcG9ydCBmdW5jdGlvbnMgZm9yIFByZVRlWHQgYm9va3MgcnVubmluZyBvbiBSdW5lc3RvbmVcblxuKi9cblxuaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4vcnVuZXN0b25lYmFzZS5qc1wiO1xuXG5mdW5jdGlvbiBzZXR1cFBUWEV2ZW50cygpIHtcbiAgICBsZXQgcmIgPSBuZXcgUnVuZXN0b25lQmFzZSgpO1xuICAgIC8vIGxvZyBhbiBldmVudCB3aGVuIGEga25vd2wgaXMgb3BlbmVkLlxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJbZGF0YS1rbm93bF1cIikuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIGxldCBkaXZfaWQgPSBlbC5nZXRBdHRyaWJ1dGUoXCJkYXRhLWtub3dsXCIpO1xuICAgICAgICAgICAgcmIubG9nQm9va0V2ZW50KHsgZXZlbnQ6IFwia25vd2xcIiwgYWN0OiBcImNsaWNrXCIsIGRpdl9pZDogZGl2X2lkIH0pO1xuICAgICAgICB9KTtcbiAgICB9KTtcbiAgICBsZXQgYm9ybl9oaWRkZW4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiZGV0YWlscy5ib3JuLWhpZGRlbi1rbm93bFwiKTtcbiAgICBib3JuX2hpZGRlbi5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgICAvLyBsb2cgYW4gZXZlbnQgd2hlbiBhIGtub3dsIGlzIG9wZW5lZCB0aGF0IHdhcyBib3JuIGhpZGRlblxuICAgICAgICBlbC5hZGRFdmVudExpc3RlbmVyKFwidG9nZ2xlXCIsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIGlmIChlbC5vcGVuKSB7XG4gICAgICAgICAgICAgICAgbGV0IGRpdl9pZCA9IGVsLmlkO1xuICAgICAgICAgICAgICAgIHJiLmxvZ0Jvb2tFdmVudCh7XG4gICAgICAgICAgICAgICAgICAgIGV2ZW50OiBcImtub3dsXCIsXG4gICAgICAgICAgICAgICAgICAgIGFjdDogXCJvcGVuXCIsXG4gICAgICAgICAgICAgICAgICAgIGRpdl9pZDogZGl2X2lkLFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9KTtcbiAgICAvLyBsb2cgYW4gZXZlbnQgd2hlbiBhIHNhZ2UgY2VsbCBpcyBldmFsdWF0ZWRcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLnNhZ2VjZWxsX2V2YWxCdXR0b25cIikuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgbGV0IGNvbnRhaW5lciA9IGJ0bi5jbG9zZXN0KFwiLnB0eC1zYWdlY2VsbFwiKTtcbiAgICAgICAgICAgIGxldCBjb2RlSW5wdXQgPSBjb250YWluZXJcbiAgICAgICAgICAgICAgICA/IGNvbnRhaW5lci5xdWVyeVNlbGVjdG9yKFwiLnNhZ2VjZWxsX2lucHV0XCIpXG4gICAgICAgICAgICAgICAgOiBudWxsO1xuICAgICAgICAgICAgbGV0IGNvZGUgPSBjb2RlSW5wdXQgPyBjb2RlSW5wdXQudGV4dENvbnRlbnQgOiBcIlwiO1xuICAgICAgICAgICAgbGV0IGRpdl9pZCA9IGNvbnRhaW5lciA/IGNvbnRhaW5lci5pZCA6IG51bGw7XG4gICAgICAgICAgICBpZiAoIWRpdl9pZCkge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgICAgICAgICAgICAgXCJDb3VsZCBub3QgZmluZCBjb250YWluZXIgb3IgZGl2X2lkIGZvciBzYWdlY2VsbCBidXR0b25cIixcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgcmIubG9nQm9va0V2ZW50KHsgZXZlbnQ6IFwic2FnZVwiLCBhY3Q6IFwicnVuXCIsIGRpdl9pZDogZGl2X2lkIH0pO1xuICAgICAgICB9KTtcbiAgICB9KTtcbiAgICBpZiAodHlwZW9mIGVCb29rQ29uZmlnICE9PSBcInVuZGVmaW5lZFwiICYmICFlQm9va0NvbmZpZy5pc0luc3RydWN0b3IpIHtcbiAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5jb21tZW50YXJ5XCIpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICAgICAgICBlbC5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJsb2FkXCIsIGZ1bmN0aW9uICgpIHtcbiAgICBjb25zb2xlLmxvZyhcInNldHRpbmcgdXAgcHJldGV4dFwiKTtcbiAgICBzZXR1cFBUWEV2ZW50cygpO1xuICAgIGxldCB3cmFwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwcmltYXJ5LW5hdmJhci1zdGlja3ktd3JhcHBlclwiKTtcbiAgICBpZiAod3JhcCkge1xuICAgICAgICB3cmFwLnN0eWxlLm92ZXJmbG93ID0gXCJ2aXNpYmxlXCI7XG4gICAgfVxufSk7XG4iLCJpbXBvcnQgeyBydW5lc3RvbmVfaW1wb3J0IH0gZnJvbSBcIi4uLy4uLy4uL3dlYnBhY2suaW5kZXguanNcIjtcbmltcG9ydCB7IGdldERhdGFWYWx1ZSB9IGZyb20gXCIuL2RvbXV0aWwuanNcIjtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlbmRlclJ1bmVzdG9uZUNvbXBvbmVudChcbiAgICBjb21wb25lbnRTcmMsXG4gICAgd2hlcmVEaXYsXG4gICAgbW9yZU9wdHMsXG4pIHtcbiAgICAvKipcbiAgICAgKiAgVGhlIGVhc3kgcGFydCBpcyBhZGRpbmcgdGhlIGNvbXBvbmVudFNyYyB0byB0aGUgZXhpc3RpbmcgZGl2LlxuICAgICAqICBUaGUgdGVkaW91cyBwYXJ0IGlzIGNhbGxpbmcgdGhlIHJpZ2h0IGZ1bmN0aW9ucyB0byB0dXJuIHRoZVxuICAgICAqICBzb3VyY2UgaW50byB0aGUgYWN0dWFsIGNvbXBvbmVudC5cbiAgICAgKi9cbiAgICBsZXQgdGFyZ2V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQod2hlcmVEaXYpO1xuICAgIGlmICghdGFyZ2V0KSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCFjb21wb25lbnRTcmMpIHtcbiAgICAgICAgdGFyZ2V0LmlubmVySFRNTCA9IGA8cD5Tb3JyeSwgbm8gc291cmNlIGlzIGF2YWlsYWJsZSBmb3IgcHJldmlldy48L3A+YDtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBsZXQgcGF0dCA9IC8uLlxcL19pbWFnZXMvZztcbiAgICBjb21wb25lbnRTcmMgPSBjb21wb25lbnRTcmMucmVwbGFjZShcbiAgICAgICAgcGF0dCxcbiAgICAgICAgYCR7ZUJvb2tDb25maWcuYXBwfS9ib29rcy9wdWJsaXNoZWQvJHtlQm9va0NvbmZpZy5iYXNlY291cnNlfS9faW1hZ2VzYCxcbiAgICApO1xuICAgIHRhcmdldC5pbm5lckhUTUwgPSBjb21wb25lbnRTcmM7XG5cbiAgICBpZiAodHlwZW9mIHdpbmRvdy5jb21wb25lbnRNYXAgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgd2luZG93LmNvbXBvbmVudE1hcCA9IHt9O1xuICAgIH1cblxuICAgIGxldCBjb21wb25lbnRFbGVtZW50ID0gdGFyZ2V0LnF1ZXJ5U2VsZWN0b3IoXCJbZGF0YS1jb21wb25lbnRdXCIpO1xuICAgIGxldCBjb21wb25lbnRLaW5kID0gY29tcG9uZW50RWxlbWVudD8uZGF0YXNldC5jb21wb25lbnQ7XG4gICAgLy8gSW1wb3J0IHRoZSBKYXZhU2NyaXB0IGZvciB0aGlzIGNvbXBvbmVudCBiZWZvcmUgcHJvY2VlZGluZy5cbiAgICBhd2FpdCBydW5lc3RvbmVfaW1wb3J0KGNvbXBvbmVudEtpbmQpO1xuICAgIGxldCBvcHQgPSB7fTtcbiAgICBvcHQub3JpZyA9IGNvbXBvbmVudEVsZW1lbnQ7XG4gICAgaWYgKG9wdC5vcmlnKSB7XG4gICAgICAgIG9wdC5sYW5nID0gZ2V0RGF0YVZhbHVlKG9wdC5vcmlnLCBcImxhbmdcIik7XG4gICAgICAgIG9wdC51c2VSdW5lc3RvbmVTZXJ2aWNlcyA9IHRydWU7XG4gICAgICAgIG9wdC5ncmFkZXJhY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgb3B0LnB5dGhvbjMgPSB0cnVlO1xuICAgICAgICBpZiAodHlwZW9mIG1vcmVPcHRzICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBrZXkgaW4gbW9yZU9wdHMpIHtcbiAgICAgICAgICAgICAgICBvcHRba2V5XSA9IG1vcmVPcHRzW2tleV07XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIGNvbXBvbmVudF9mYWN0b3J5ID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgIGFsZXJ0KFwiRXJyb3I6ICBNaXNzaW5nIHRoZSBjb21wb25lbnQgZmFjdG9yeSFcIik7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKCF3aW5kb3cuY29tcG9uZW50X2ZhY3RvcnlbY29tcG9uZW50S2luZF0gJiYgIXRhcmdldC5pbm5lckhUTUwpIHtcbiAgICAgICAgICAgIHRhcmdldC5pbm5lckhUTUwgPSBgPHA+UHJldmlldyBub3QgYXZhaWxhYmxlIGZvciAke2NvbXBvbmVudEtpbmR9PC9wPmA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBsZXQgcmVzID0gd2luZG93LmNvbXBvbmVudF9mYWN0b3J5W2NvbXBvbmVudEtpbmRdKG9wdCk7XG4gICAgICAgICAgICBpZiAoY29tcG9uZW50S2luZCA9PT0gXCJhY3RpdmVjb2RlXCIpIHtcbiAgICAgICAgICAgICAgICBpZiAobW9yZU9wdHMubXVsdGlHcmFkZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgd2luZG93LmNvbXBvbmVudE1hcFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGAke21vcmVPcHRzLmdyYWRpbmdDb250YWluZXJ9ICR7cmVzLmRpdmlkfWBcbiAgICAgICAgICAgICAgICAgICAgXSA9IHJlcztcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB3aW5kb3cuY29tcG9uZW50TWFwW3Jlcy5kaXZpZF0gPSByZXM7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlVGltZWRDb21wb25lbnQoY29tcG9uZW50U3JjLCBtb3JlT3B0cykge1xuICAgIC8qIFRoZSBpbXBvcnRhbnQgZGlzdGluY3Rpb24gaXMgdGhhdCB0aGUgY29tcG9uZW50IGRvZXMgbm90IHJlYWxseSBuZWVkIHRvIGJlIHJlbmRlcmVkXG4gICAgaW50byB0aGUgcGFnZSwgaW4gZmFjdCwgZHVlIHRvIHRoZSBhc3luYyBuYXR1cmUgb2YgZ2V0dGluZyB0aGUgc291cmNlIHRoZSBsaXN0IG9mIHF1ZXN0aW9uc1xuICAgIGlzIG1hZGUgYW5kIHRoZSBvcmlnaW5hbCBodG1sIGlzIHJlcGxhY2VkIGJ5IHRoZSBsb29rIG9mIHRoZSBleGFtLlxuICAgICovXG5cbiAgICBsZXQgcGF0dCA9IC8uLlxcL19pbWFnZXMvZztcbiAgICBjb21wb25lbnRTcmMgPSBjb21wb25lbnRTcmMucmVwbGFjZShcbiAgICAgICAgcGF0dCxcbiAgICAgICAgYCR7ZUJvb2tDb25maWcuYXBwfS9ib29rcy9wdWJsaXNoZWQvJHtlQm9va0NvbmZpZy5iYXNlY291cnNlfS9faW1hZ2VzYCxcbiAgICApO1xuXG4gICAgbGV0IHBhcnNlZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgcGFyc2VkLmlubmVySFRNTCA9IGNvbXBvbmVudFNyYztcbiAgICBsZXQgY29tcG9uZW50RWxlbWVudCA9IHBhcnNlZC5xdWVyeVNlbGVjdG9yKFwiW2RhdGEtY29tcG9uZW50XVwiKTtcbiAgICBsZXQgY29tcG9uZW50S2luZCA9IGNvbXBvbmVudEVsZW1lbnQ/LmRhdGFzZXQuY29tcG9uZW50O1xuICAgIGxldCBvcmlnSWQgPSBjb21wb25lbnRFbGVtZW50Py5nZXRBdHRyaWJ1dGUoXCJpZFwiKTtcblxuICAgIC8vIERvdWJsZSBjaGVjayAtLSBpZiB0aGUgY29tcG9uZW50IHNvdXJjZSBpcyBub3QgaW4gdGhlIERPTSwgdGhlbiBicmllZmx5IGFkZCBpdFxuICAgIC8vIGFuZCBjYWxsIHRoZSBjb25zdHJ1Y3Rvci5cbiAgICBpZiAoIWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKG9yaWdJZCkpIHtcbiAgICAgICAgbGV0IGhkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICBoZGl2LnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcbiAgICAgICAgaGRpdi5pbm5lckhUTUwgPSBjb21wb25lbnRTcmM7XG4gICAgICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoaGRpdik7XG4gICAgfVxuXG4gICAgbGV0IHJldDtcbiAgICBsZXQgb3B0cyA9IHtcbiAgICAgICAgb3JpZzogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQob3JpZ0lkKSxcbiAgICAgICAgdGltZWQ6IHRydWUsXG4gICAgfTtcbiAgICBpZiAodHlwZW9mIG1vcmVPcHRzICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgIGZvciAobGV0IGtleSBpbiBtb3JlT3B0cykge1xuICAgICAgICAgICAgb3B0c1trZXldID0gbW9yZU9wdHNba2V5XTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGlmIChjb21wb25lbnRLaW5kIGluIHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeSkge1xuICAgICAgICByZXQgPSB3aW5kb3cuY29tcG9uZW50X2ZhY3RvcnlbY29tcG9uZW50S2luZF0ob3B0cyk7XG4gICAgfVxuXG4gICAgbGV0IHJkaWN0ID0ge307XG4gICAgcmRpY3QucXVlc3Rpb24gPSByZXQ7XG4gICAgcmV0dXJuIHJkaWN0O1xufVxuXG4vLyBGb3IgaW50ZWdyYXRpb24gd2l0aCB0aGUgUmVhY3Qgb3ZlcmhhdWx0IG9mIFByZXRleHRcbi8vIDEuIERpc2FibGUgdGhlIGF1dG9tYXRpYyBpbnN0YW50aWF0aW9uIGF0IHRoZSBlbmQgb2YgZWFjaCBjb21wb25lbnQuanNcbi8vIDIuIHJlYWN0IHdpbGwgc2VhcmNoIGZvciBhbGwgXCIucnVuZXN0b25lXCIgYW5kIHdpbGwgY2FsbCB0aGlzIGZ1bmN0aW9uIGZvciBlYWNoIG9mIHRoZW0uXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVuZGVyT25lQ29tcG9uZW50KHJzRGl2KSB7XG4gICAgLy8gRmluZCB0aGUgYWN0dWFsIGNvbXBvbmVudCBpbnNpZGUgdGhlIHJ1bmVzdG9uZSBjb21wb25lbnQuXG4gICAgbGV0IGNvbXBvbmVudCA9IHJzRGl2LnF1ZXJ5U2VsZWN0b3IoXCJbZGF0YS1jb21wb25lbnRdXCIpO1xuICAgIGlmIChjb21wb25lbnQgPT0gbnVsbCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIFwiUmVuZGVyIHdhcyBjYWxsZWQgZm9yIGEgY29tcG9uZW50LCBidXQgbm93IFtkYXRhLWNvbXBvbmVudF0gYXR0cmlidXRlIGlzIHByZXNlbnQuIFRoaXMgbWF5IG1lYW4gdGhlIGNvbXBvbmVudCBoYXMgYWxyZWFkeSBiZWVuIHJlbmRlcmVkLlwiLFxuICAgICAgICApO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGxldCBjb21wb25lbnRLaW5kID0gY29tcG9uZW50LmRhdGFzZXQuY29tcG9uZW50O1xuICAgIGF3YWl0IHJ1bmVzdG9uZV9pbXBvcnQoY29tcG9uZW50S2luZCk7XG4gICAgaWYgKCFyc0Rpdi5jbG9zZXN0KFwiW2RhdGEtY29tcG9uZW50PXRpbWVkQXNzZXNzbWVudF1cIikpIHtcbiAgICAgICAgLy8gSWYgdGhpcyBlbGVtZW50IGV4aXN0cyB3aXRoaW4gYSB0aW1lZCBjb21wb25lbnQsIGRvbid0IHJlbmRlciBpdCBoZXJlXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBsZXQgZGl2aWQgPSBjb21wb25lbnQuaWQ7XG4gICAgICAgICAgICB3aW5kb3cuY29tcG9uZW50TWFwW2RpdmlkXSA9IHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeVtcbiAgICAgICAgICAgICAgICBjb21wb25lbnRLaW5kXG4gICAgICAgICAgICBdKHtcbiAgICAgICAgICAgICAgICBvcmlnOiBjb21wb25lbnQsXG4gICAgICAgICAgICAgICAgdXNlUnVuZXN0b25lU2VydmljZXM6IGVCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgY29uc29sZS5sb2coYEVycm9yIHJlbmRlcmluZyAke2NvbXBvbmVudEtpbmR9IFByb2JsZW0gJHtjb21wb25lbnQuaWR9XG4gICAgICAgICAgICAgICAgICAgICAgICAgRGV0YWlsczogJHtlcnJ9YCk7XG4gICAgICAgIH1cbiAgICB9XG59XG4iLCIvKiAqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKlxuICogfGRvY25hbWV8IC0gUnVuZXN0b25lIEJhc2UgQ2xhc3NcbiAqICoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG4gKiBBbGwgcnVuZXN0b25lIGNvbXBvbmVudHMgc2hvdWxkIGluaGVyaXQgZnJvbSBSdW5lc3RvbmVCYXNlLiBJbiBhZGRpdGlvbiBhbGwgcnVuZXN0b25lIGNvbXBvbmVudHMgc2hvdWxkIGRvIHRoZSBmb2xsb3dpbmcgdGhpbmdzOlxuICpcbiAqIDEuICAgRW5zdXJlIHRoYXQgdGhleSBhcmUgd3JhcHBlZCBpbiBhIGRpdiB3aXRoIHRoZSBjbGFzcyBydW5lc3RvbmVcbiAqIDIuICAgV3JpdGUgdGhlaXIgc291cmNlIEFORCB0aGVpciBnZW5lcmF0ZWQgaHRtbCB0byB0aGUgZGF0YWJhc2UgaWYgdGhlIGRhdGFiYXNlIGlzIGNvbmZpZ3VyZWRcbiAqIDMuICAgUHJvcGVybHkgc2F2ZSBhbmQgcmVzdG9yZSB0aGVpciBhbnN3ZXJzIHVzaW5nIHRoZSBjaGVja1NlcnZlciBtZWNoYW5pc20gaW4gdGhpcyBiYXNlIGNsYXNzLiBFYWNoIGNvbXBvbmVudCBtdXN0IHByb3ZpZGUgYW4gaW1wbGVtZW50YXRpb24gb2Y6XG4gKlxuICogICAgICAtICAgIGNoZWNrTG9jYWxTdG9yYWdlXG4gKiAgICAgIC0gICAgc2V0TG9jYWxTdG9yYWdlXG4gKiAgICAgIC0gICAgcmVzdG9yZUFuc3dlcnNcbiAqICAgICAgLSAgICBkaXNhYmxlSW50ZXJhY3Rpb25cbiAqXG4gKiA0LiAgIHByb3ZpZGUgYSBTZWxlbml1bSBiYXNlZCB1bml0IHRlc3RcbiAqL1xuXG5pbXBvcnQgeyBwYWdlUHJvZ3Jlc3NUcmFja2VyIH0gZnJvbSBcIi4vcGFnZS1wcm9ncmVzcy5qc1wiO1xuaW1wb3J0IHsgZ2V0RGF0YVZhbHVlIH0gZnJvbSBcIi4vZG9tdXRpbC5qc1wiO1xuLy9pbXBvcnQgXCIuLy4uL3N0eWxlcy9ydW5lc3RvbmUuY3NzXCI7XG5cbnZhciBOT19ERUNPUkFURSA9IFtcbiAgICBcInBhcnNvbnNNb3ZlXCIsXG4gICAgXCJzaG93ZXZhbFwiLFxuICAgIFwidmlkZW9cIixcbiAgICBcInBvbGxcIixcbiAgICBcInZpZXdfdG9nZ2xlXCIsXG4gICAgXCJkYXNoYm9hcmRcIixcbiAgICBcInNlbGVjdHF1ZXN0aW9uXCIsXG4gICAgXCJjb2RlbGVuc1wiLFxuICAgIFwicGVlclwiLFxuXTtcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJ1bmVzdG9uZUJhc2Uge1xuICAgIGNvbnN0cnVjdG9yKG9wdHMpIHtcbiAgICAgICAgdGhpcy5jb21wb25lbnRfcmVhZHlfcHJvbWlzZSA9IG5ldyBQcm9taXNlKFxuICAgICAgICAgICAgKHJlc29sdmUpID0+ICh0aGlzLl9jb21wb25lbnRfcmVhZHlfcmVzb2x2ZV9mbiA9IHJlc29sdmUpLFxuICAgICAgICApO1xuICAgICAgICB0aGlzLm9wdGlvbmFsID0gZmFsc2U7XG4gICAgICAgIGlmICh0eXBlb2Ygd2luZG93LmFsbENvbXBvbmVudHMgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgIHdpbmRvdy5hbGxDb21wb25lbnRzID0gW107XG4gICAgICAgIH1cbiAgICAgICAgd2luZG93LmFsbENvbXBvbmVudHMucHVzaCh0aGlzKTtcbiAgICAgICAgaWYgKG9wdHMpIHtcbiAgICAgICAgICAgIHRoaXMuc2lkID0gb3B0cy5zaWQ7XG4gICAgICAgICAgICB0aGlzLmdyYWRlcmFjdGl2ZSA9IG9wdHMuZ3JhZGVyYWN0aXZlO1xuICAgICAgICAgICAgdGhpcy5zaG93ZmVlZGJhY2sgPSB0cnVlO1xuICAgICAgICAgICAgaWYgKG9wdHMudGltZWQpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmlzVGltZWQgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKG9wdHMuZW5mb3JjZURlYWRsaW5lKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kZWFkbGluZSA9IG9wdHMuZGVhZGxpbmU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLm9wdGlvbmFsID0gdGhpcy5wYXJzZUJvb2xlYW5BdHRyaWJ1dGUoXG4gICAgICAgICAgICAgICAgb3B0cy5vcmlnLFxuICAgICAgICAgICAgICAgIFwiZGF0YS1vcHRpb25hbFwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmIChvcHRzLnNlbGVjdG9yX2lkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zZWxlY3Rvcl9pZCA9IG9wdHMuc2VsZWN0b3JfaWQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodHlwZW9mIG9wdHMuYXNzZXNzbWVudFRha2VuICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5hc3Nlc3NtZW50VGFrZW4gPSBvcHRzLmFzc2Vzc21lbnRUYWtlbjtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8gZGVmYXVsdCB0byB0cnVlIGFzIHRoaXMgb3B0IGlzIG9ubHkgcHJvdmlkZWQgZnJvbSBhIHRpbWVkQXNzZXNzbWVudFxuICAgICAgICAgICAgICAgIHRoaXMuYXNzZXNzbWVudFRha2VuID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIFRoaXMgaXMgZm9yIHRoZSBzZWxlY3RxdWVzdGlvbiBwb2ludHNcbiAgICAgICAgICAgIC8vIElmIGEgc2VsZWN0cXVlc3Rpb24gaXMgcGFydCBvZiBhIHRpbWVkIGV4YW0gaXQgd2lsbCBnZXRcbiAgICAgICAgICAgIC8vIHRoZSB0aW1lZFdyYXBwZXIgb3B0aW9ucy5cbiAgICAgICAgICAgIGlmICh0eXBlb2Ygb3B0cy50aW1lZFdyYXBwZXIgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnRpbWVkV3JhcHBlciA9IG9wdHMudGltZWRXcmFwcGVyO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAvLyBIb3dldmVyIHNvbWV0aW1lcyBzZWxlY3RxdWVzdGlvbnNcbiAgICAgICAgICAgICAgICAvLyBhcmUgdXNlZCBpbiByZWd1bGFyIGFzc2lnbm1lbnRzLiAgVGhlIGhhY2t5IHdheSB0byBkZXRlY3QgdGhpc1xuICAgICAgICAgICAgICAgIC8vIGlzIHRvIGxvb2sgZm9yIGRvQXNzaWdubWVudCBpbiB0aGUgVVJMIGFuZCB0aGVuIGdyYWJcbiAgICAgICAgICAgICAgICAvLyB0aGUgYXNzaWdubWVudCBuYW1lIGZyb20gdGhlIGhlYWRpbmcuXG4gICAgICAgICAgICAgICAgaWYgKGxvY2F0aW9uLmhyZWYuaW5kZXhPZihcImRvQXNzaWdubWVudFwiKSA+PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudGltZWRXcmFwcGVyID1cbiAgICAgICAgICAgICAgICAgICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJoMSNhc3NpZ25tZW50X25hbWVcIilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA/LnRleHRDb250ZW50IHx8IFwiXCI7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50aW1lZFdyYXBwZXIgPSBudWxsO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChvcHRzLm9yaWcgJiYgZ2V0RGF0YVZhbHVlKG9wdHMub3JpZywgXCJxdWVzdGlvbl9sYWJlbFwiKSkge1xuICAgICAgICAgICAgICAgIHRoaXMucXVlc3Rpb25fbGFiZWwgPSBnZXREYXRhVmFsdWUob3B0cy5vcmlnLCBcInF1ZXN0aW9uX2xhYmVsXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5pc190b2dnbGUgPSB0cnVlID8gb3B0cy5pc190b2dnbGUgOiBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMuaXNfc2VsZWN0ID0gdHJ1ZSA/IG9wdHMuaXNfc2VsZWN0IDogZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG9wdHMgJiYgdHlwZW9mIG9wdHMucHJlYW1ibGUgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgIHRoaXMucHJlYW1ibGUgPSBvcHRzLnByZWFtYmxlO1xuICAgICAgICAgICAgbGV0IHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICAgICAgeS5jbGFzc0xpc3QuYWRkKFwiaGlkZGVuLWNvbnRlbnRcIik7XG4gICAgICAgICAgICB5LmNsYXNzTGlzdC5hZGQoXCJwcm9jZXNzLW1hdGhcIik7XG4gICAgICAgICAgICB5LmlubmVySFRNTCA9IFwiXFxcXChcIiArIHRoaXMucHJlYW1ibGUgKyBcIlxcXFwpXCI7XG4gICAgICAgICAgICAvLyBUaGlzIGlzIGEgaGFjayB0byBnZXQgdGhlIHByZWFtYmxlIGludG8gdGhlIERPTSBzbyB0aGF0IE1hdGhKYXggY2FuIHByb2Nlc3MgaXQuXG4gICAgICAgICAgICBvcHRzLm9yaWcuYXBwZW5kQ2hpbGQoeSk7XG4gICAgICAgICAgICB5LmlkID0gXCJsdHhfcHJlYW1ibGVcIjtcbiAgICAgICAgICAgIHkuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgICAgICAgICAgLy8gcXVldWVNYXRoSmF4IHR5cGVzZXRzIHRoaXMgYmVmb3JlIHRoZSBjb21wb25lbnQncyBvd24gbWF0aC5cbiAgICAgICAgICAgIHRoaXMucHJlYW1ibGVEaXYgPSB5O1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5qc29uSGVhZGVycyA9IG5ldyBIZWFkZXJzKHtcbiAgICAgICAgICAgIFwiQ29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiLFxuICAgICAgICAgICAgQWNjZXB0OiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gSGVscGVyIGZvciBwYXJzaW5nIGJvb2xlYW4gZGF0YS0qIGF0dHJpYnV0ZXNcbiAgICAvLyBVbnNldC9cImZhbHNlXCIvXCJub1wiIG1lYW5zIGZhbHNlLCBhbnl0aGluZyBlbHNlLCBpbmNsdWRpbmcgZW1wdHkgc3RyaW5nIG1lYW5zIHRydWVcbiAgICBwYXJzZUJvb2xlYW5BdHRyaWJ1dGUoZWxlbWVudCwgYXR0cmlidXRlTmFtZSkge1xuICAgICAgICBjb25zdCBhdHRyVmFsdWUgPSBlbGVtZW50LmdldEF0dHJpYnV0ZShhdHRyaWJ1dGVOYW1lKTtcbiAgICAgICAgaWYgKGF0dHJWYWx1ZSA9PT0gbnVsbCkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGxvd2VyVmFsdWUgPSBhdHRyVmFsdWUudG9Mb3dlckNhc2UoKTtcbiAgICAgICAgaWYgKGxvd2VyVmFsdWUgPT09IFwiZmFsc2VcIiB8fCBsb3dlclZhbHVlID09PSBcIm5vXCIpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBfYGxvZ0Jvb2tFdmVudGBcbiAgICAvLy0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyBUaGlzIGZ1bmN0aW9uIHNlbmRzIHRoZSBwcm92aWRlZCBgYGV2ZW50SW5mb2BgIHRvIHRoZSBgaHNibG9nIGVuZHBvaW50YCBvZiB0aGUgc2VydmVyLiBBd2FpdGluZyB0aGlzIGZ1bmN0aW9uIHJldHVybnMgZWl0aGVyIGBgdW5kZWZpbmVkYGAgKGlmIFJ1bmVzdG9uZSBzZXJ2aWNlcyBhcmUgbm90IGF2YWlsYWJsZSkgb3IgdGhlIGRhdGEgcmV0dXJuZWQgYnkgdGhlIHNlcnZlciBhcyBhIEphdmFTY3JpcHQgb2JqZWN0IChhbHJlYWR5IEpTT04tZGVjb2RlZCkuXG4gICAgYXN5bmMgbG9nQm9va0V2ZW50KGV2ZW50SW5mbykge1xuICAgICAgICBpZiAodGhpcy5ncmFkZXJhY3RpdmUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICAvLyBFaVBFIGJ1bmRsZTogaW5zaWRlIGFuIGlmcmFtZSBxdWVzdGlvbiwgdGhlIHBhcmVudCBwYWdlJ3MgU3BsaWNlV3JhcHBlciBvd25zXG4gICAgICAgIC8vIHRoZSBzY29yZSwgYmVjYXVzZSBvbmx5IGl0IGtub3dzIHRoZSBhc3NpZ25tZW50IGFuZCB0aGUgd3JhcHBlcidzIGlkLlxuICAgICAgICBpZiAoZXZlbnRJbmZvLmV2ZW50ID09PSBcInVuaXR0ZXN0XCIgJiYgd2luZG93LnBhcmVudCAhPT0gd2luZG93KSB7XG4gICAgICAgICAgICBjb25zdCBtYXRjaCA9IC9ecGVyY2VudDooW1xcZC5dKyk6Ly5leGVjKGV2ZW50SW5mby5hY3QpO1xuICAgICAgICAgICAgLy8gQSBwYWdlIGNhbiBzY2FsZSB0aGUgY3JlZGl0IGZvciBhIHJ1biwgZS5nLiBFaVBFIGdpdmVzIHBhcnQgY3JlZGl0XG4gICAgICAgICAgICAvLyBmb3IgY29kZSB3cml0dGVuIGZyb20gYSBsaW5lLWJ5LWxpbmUgZXhwbGFuYXRpb24uXG4gICAgICAgICAgICBjb25zdCBjcmVkaXQgPSB0aGlzLnNwbGljZUNyZWRpdCA/PyAxO1xuICAgICAgICAgICAgd2luZG93LnBhcmVudC5wb3N0TWVzc2FnZShcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIHN1YmplY3Q6IFwiU1BMSUNFLnJlcG9ydFNjb3JlQW5kU3RhdGVcIixcbiAgICAgICAgICAgICAgICAgICAgc2NvcmU6IG1hdGNoID8gKGNyZWRpdCAqIE51bWJlcihtYXRjaFsxXSkpIC8gMTAwIDogMCxcbiAgICAgICAgICAgICAgICAgICAgc3RhdGU6IHsgYWN0OiBldmVudEluZm8uYWN0LCBpbm5lcl9kaXZfaWQ6IGV2ZW50SW5mby5kaXZfaWQgfSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIFwiKlwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgcG9zdF9yZXR1cm47XG4gICAgICAgIGV2ZW50SW5mby5jb3Vyc2VfbmFtZSA9IGVCb29rQ29uZmlnLmNvdXJzZTtcbiAgICAgICAgZXZlbnRJbmZvLmNsaWVudExvZ2luU3RhdHVzID0gZUJvb2tDb25maWcuaXNMb2dnZWRJbjtcbiAgICAgICAgZXZlbnRJbmZvLnRpbWV6b25lb2Zmc2V0ID0gbmV3IERhdGUoKS5nZXRUaW1lem9uZU9mZnNldCgpIC8gNjA7XG4gICAgICAgIC8vIEZvciBzZWxlY3RxdWVzdGlvbnMgd2UgbmVlZCB0byBsb2cgdXNpbmcgdGhlIHNlbGVjdG9yX2lkIGZvciByZWFsIHRpbWUgc2NvcmluZ1xuICAgICAgICBpZiAodGhpcy5zZWxlY3Rvcl9pZCkge1xuICAgICAgICAgICAgZXZlbnRJbmZvLnNlbGVjdG9yX2lkID0gdGhpcy5zZWxlY3Rvcl9pZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAodHlwZW9mIHRoaXMucGVyY2VudCA9PT0gXCJudW1iZXJcIikge1xuICAgICAgICAgICAgZXZlbnRJbmZvLnBlcmNlbnQgPSB0aGlzLnBlcmNlbnQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHdpbmRvdy5hc3NpZ25tZW50SWQpIHtcbiAgICAgICAgICAgIGV2ZW50SW5mby5hc3NpZ25tZW50X2lkID0gd2luZG93LmFzc2lnbm1lbnRJZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXG4gICAgICAgICAgICBlQm9va0NvbmZpZy5pc0xvZ2dlZEluICYmXG4gICAgICAgICAgICBlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcyAmJlxuICAgICAgICAgICAgZUJvb2tDb25maWcubG9nTGV2ZWwgPiAwXG4gICAgICAgICkge1xuICAgICAgICAgICAgcG9zdF9yZXR1cm4gPSB0aGlzLnBvc3RMb2dNZXNzYWdlKGV2ZW50SW5mbyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0aGlzLmlzVGltZWQgfHwgZUJvb2tDb25maWcuZGVidWcpIHtcbiAgICAgICAgICAgIGxldCBwcmVmaXggPSBlQm9va0NvbmZpZy5pc0xvZ2dlZEluID8gXCJTYXZlXCIgOiBcIk5vdFwiO1xuICAgICAgICAgICAgY29uc29sZS5sb2coYCR7cHJlZml4fSBsb2dnaW5nIGV2ZW50IGAgKyBKU09OLnN0cmluZ2lmeShldmVudEluZm8pKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBXaGVuIHNlbGVjdHF1ZXN0aW9ucyBhcmUgcGFydCBvZiBhbiBhc3NpZ25tZW50IGVzcGVjaWFsbHkgdG9nZ2xlIHF1ZXN0aW9uc1xuICAgICAgICAvLyB3ZSBuZWVkIHRvIGNvdW50IHVzaW5nIHRoZSBzZWxlY3Rvcl9pZCBvZiB0aGUgc2VsZWN0IHF1ZXN0aW9uLlxuICAgICAgICAvLyBXZSAgYWxzbyBuZWVkIHRvIGxvZyBhbiBldmVudCBmb3IgdGhhdCBzZWxlY3RvciBzbyB0aGF0IHdlIHdpbGwga25vd1xuICAgICAgICAvLyB0aGF0IGludGVyYWN0aW9uIGhhcyB0YWtlbiBwbGFjZS4gIFRoaXMgaXMgKippbmRlcGVuZGVudCoqIG9mIGhvdyB0aGVcbiAgICAgICAgLy8gYXV0b2dyYWRlciB3aWxsIHVsdGltYXRlbHkgZ3JhZGUgdGhlIHF1ZXN0aW9uIVxuICAgICAgICBpZiAodGhpcy5zZWxlY3Rvcl9pZCkge1xuICAgICAgICAgICAgZXZlbnRJbmZvLmRpdl9pZCA9IHRoaXMuc2VsZWN0b3JfaWQucmVwbGFjZShcbiAgICAgICAgICAgICAgICBcIi10b2dnbGVTZWxlY3RlZFF1ZXN0aW9uXCIsXG4gICAgICAgICAgICAgICAgXCJcIixcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBldmVudEluZm8uZXZlbnQgPSBcInNlbGVjdHF1ZXN0aW9uXCI7XG4gICAgICAgICAgICBldmVudEluZm8uYWN0ID0gXCJpbnRlcmFjdGlvblwiO1xuICAgICAgICAgICAgdGhpcy5wb3N0TG9nTWVzc2FnZShldmVudEluZm8pO1xuICAgICAgICB9XG4gICAgICAgIGlmIChcbiAgICAgICAgICAgIHR5cGVvZiBwYWdlUHJvZ3Jlc3NUcmFja2VyLnVwZGF0ZVByb2dyZXNzID09PSBcImZ1bmN0aW9uXCIgJiZcbiAgICAgICAgICAgIGV2ZW50SW5mby5hY3QgIT0gXCJlZGl0XCIgJiZcbiAgICAgICAgICAgIHRoaXMub3B0aW9uYWwgPT0gZmFsc2VcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBwYWdlUHJvZ3Jlc3NUcmFja2VyLnVwZGF0ZVByb2dyZXNzKGV2ZW50SW5mby5kaXZfaWQpO1xuICAgICAgICB9XG4gICAgICAgIC8vIGlmIHRoZSBldmVudCBpcyBpbiB0aGUgTk9fREVDT1JBVEUgbGlzdCB0aGVuIGRvbid0IGRlY29yYXRlIHRoZSBzdGF0dXNcbiAgICAgICAgaWYgKE5PX0RFQ09SQVRFLmluZGV4T2YoZXZlbnRJbmZvLmV2ZW50KSA9PT0gLTEpIHtcbiAgICAgICAgICAgIHRoaXMuZGVjb3JhdGVTdGF0dXMoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcG9zdF9yZXR1cm47XG4gICAgfVxuXG4gICAgYXN5bmMgcG9zdExvZ01lc3NhZ2UoZXZlbnRJbmZvKSB7XG4gICAgICAgIHZhciBwb3N0X3JldHVybjtcbiAgICAgICAgbGV0IHJlcXVlc3QgPSBuZXcgUmVxdWVzdChcbiAgICAgICAgICAgIGAke2VCb29rQ29uZmlnLm5ld19zZXJ2ZXJfcHJlZml4fS9sb2dnZXIvYm9va2V2ZW50YCxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgICAgICAgIGhlYWRlcnM6IHRoaXMuanNvbkhlYWRlcnMsXG4gICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoZXZlbnRJbmZvKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICk7XG4gICAgICAgIGxldCByZXNwb25zZTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHJlc3BvbnNlID0gYXdhaXQgZmV0Y2gocmVxdWVzdCk7XG4gICAgICAgICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgICAgICAgICAgaWYgKHJlc3BvbnNlLnN0YXR1cyA9PT0gNDIyKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIEdldCBkZXRhaWxzIGFib3V0IHdoeSB0aGlzIGlzIHVucHJvY2VzYWJsZS5cbiAgICAgICAgICAgICAgICAgICAgcG9zdF9yZXR1cm4gPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKEpTT04uc3RyaW5naWZ5KHBvc3RfcmV0dXJuLmRldGFpbCwgbnVsbCwgNCkpO1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJVbnByb2Nlc3NhYmxlIFJlcXVlc3RcIik7XG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChyZXNwb25zZS5zdGF0dXMgPT0gNDAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHBvc3RfcmV0dXJuID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICAgICAgICAgIGBNaXNzaW5nIGF1dGhlbnRpY2F0aW9uIHRva2VuICR7cG9zdF9yZXR1cm4uZGV0YWlsfWAsXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1pc3NpbmcgYXV0aGVudGljYXRpb24gdG9rZW5cIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgRmFpbGVkIHRvIHNhdmUgdGhlIGxvZyBlbnRyeVxuICAgICAgICAgICAgICAgICAgICBTdGF0dXM6ICR7cmVzcG9uc2Uuc3RhdHVzfWApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcG9zdF9yZXR1cm4gPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGxldCBkZXRhaWwgPSBcIm5vbmVcIjtcbiAgICAgICAgICAgIGlmIChwb3N0X3JldHVybiAmJiBwb3N0X3JldHVybi5kZXRhaWwpIHtcbiAgICAgICAgICAgICAgICBkZXRhaWwgPSBwb3N0X3JldHVybi5kZXRhaWw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBgYHJlc3BvbnNlYGAgaXMgdW5zZXQgaWYgZmV0Y2ggaXRzZWxmIHJlamVjdGVkLlxuICAgICAgICAgICAgbGV0IHN0YXR1c0NvZGUgPSByZXNwb25zZSA/IHJlc3BvbnNlLnN0YXR1cyA6IFwibm8gcmVzcG9uc2VcIjtcbiAgICAgICAgICAgIGlmIChlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcykge1xuICAgICAgICAgICAgICAgIGFsZXJ0KGBFcnJvcjogWW91ciBhY3Rpb24gd2FzIG5vdCBzYXZlZCFcbiAgICAgICAgICAgICAgICAgICAgVGhlIGVycm9yIHdhcyAke2V9XG4gICAgICAgICAgICAgICAgICAgIFN0YXR1cyBDb2RlOiAke3N0YXR1c0NvZGV9XG4gICAgICAgICAgICAgICAgICAgIERldGFpbDogJHtKU09OLnN0cmluZ2lmeShkZXRhaWwsIG51bGwsIDQpfS5cbiAgICAgICAgICAgICAgICAgICAgUGxlYXNlIHJlcG9ydCB0aGlzIGVycm9yIWApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gc2VuZCBhIHJlcXVlc3QgdG8gc2F2ZSB0aGlzIGVycm9yXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICBgRXJyb3I6ICR7ZX0gRGV0YWlsOiAke2RldGFpbH0gU3RhdHVzIENvZGU6ICR7c3RhdHVzQ29kZX1gLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJldHVybiBwb3N0X3JldHVybjtcbiAgICAgICAgfVxuICAgICAgICAvLyBUaGUgbG9nIGVudHJ5IGlzIHNhdmVkLiBFdmVyeXRoaW5nIGJlbG93IG9ubHkgdXBkYXRlcyB0aGUgc2NvcmUgZGlzcGxheSBvblxuICAgICAgICAvLyBhbiBhc3NpZ25tZW50IHBhZ2U7IGEgZmFpbHVyZSBoZXJlIGlzIGEgZGlzcGxheSBidWcsIG5vdCBhIGxvc3Qgc3VibWlzc2lvbixcbiAgICAgICAgLy8gc28gaXQgbXVzdCBuZXZlciByZWFjaCB0aGUgYWxlcnQgYWJvdmUuIFNlZSBpc3N1ZSAjMTM5My5cbiAgICAgICAgdGhpcy5zaG93UmV0dXJuZWRTY29yZShwb3N0X3JldHVybik7XG4gICAgICAgIHJldHVybiBwb3N0X3JldHVybjtcbiAgICB9XG4gICAgLy8gdXBkYXRlIHRoZSBzY29yZSBmb3IgdGhlIHF1ZXN0aW9uIGFuZCB0aGUgdG90YWwgc2NvcmVcbiAgICAvLyB0aGUgcHJlc2VuY2Ugb2YgdGhlIGdyYWRlQm94IGlzIHVzZWQgdG8gZGV0ZXJtaW5lIGlmIHdlIGFyZSBvbiBhbiBhc3NpZ25tZW50IHBhZ2UuXG4gICAgdXBkYXRlU2NvcmVzKGdyYWRlQm94LCBzY29yZVNwZWMpIHtcbiAgICAgICAgaWYgKCFzY29yZVNwZWMuYXNzaWduZWQgfHwgc2NvcmVTcGVjLnNjb3JlID09PSBudWxsKSB7XG4gICAgICAgICAgICAvLyBOb3QgZXZlcnkgY29tcG9uZW50IGhhcyBhIG1hdGNoaW5nIG1lc3NhZ2UgZGl2LCBhbmQgc2VsZWN0IHF1ZXN0aW9uc1xuICAgICAgICAgICAgLy8gbmFtZSB0aGVpcnMgYWZ0ZXIgdGhlIHNlbGVjdG9yIHJhdGhlciB0aGFuIHRoZSByZW5kZXJlZCBxdWVzdGlvbi5cbiAgICAgICAgICAgIGxldCBtZXNzYWdlQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYCR7dGhpcy5kaXZpZH1fbWVzc2FnZWApO1xuICAgICAgICAgICAgaWYgKG1lc3NhZ2VCb3gpIHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlQm94LmlubmVySFRNTCA9XG4gICAgICAgICAgICAgICAgICAgIFwiU2NvcmUgbm90IHVwZGF0ZWQuICBTdWJtaXNzaW9ucyBhcmUgY2xvc2VkLlwiO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCBzY29yZVNwYW4gPSBncmFkZUJveC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwicXNjb3JlXCIpWzBdO1xuICAgICAgICBpZiAoc2NvcmVTcGFuKSB7XG4gICAgICAgICAgICBzY29yZVNwYW4uaW5uZXJIVE1MID0gc2NvcmVTcGVjLnNjb3JlLnRvRml4ZWQoMSk7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHRvdGFsU3BhbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidG90YWxfc2NvcmVcIik7XG4gICAgICAgIGxldCBtYXhTcGFuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ0b3RhbF9tYXhcIik7XG4gICAgICAgIGxldCBwZXJjZW50U3BhbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidG90YWxfcGVyY2VudFwiKTtcbiAgICAgICAgLy8gRWFjaCByZXNwb25zZSBjYXJyaWVzIHRoZSBzZXJ2ZXIncyB1bnJvdW5kZWQgYXNzaWdubWVudCB0b3RhbCxcbiAgICAgICAgLy8gaW5jbHVkaW5nIHJlYWRpbmcgcGFnZXMuIE5ldmVyIGRlcml2ZSBpdCBmcm9tIHJvdW5kZWQgRE9NIHNjb3Jlcy5cbiAgICAgICAgaWYgKHRvdGFsU3BhbiAmJiB0eXBlb2Ygc2NvcmVTcGVjLnRvdGFsX3Njb3JlID09PSBcIm51bWJlclwiKSB7XG4gICAgICAgICAgICBsZXQgdG90YWwgPSBzY29yZVNwZWMudG90YWxfc2NvcmU7XG4gICAgICAgICAgICB0b3RhbFNwYW4uaW5uZXJIVE1MID0gdG90YWwudG9GaXhlZCgxKTtcbiAgICAgICAgICAgIGlmIChtYXhTcGFuICYmIHBlcmNlbnRTcGFuKSB7XG4gICAgICAgICAgICAgICAgbGV0IG1heCA9IHBhcnNlRmxvYXQobWF4U3Bhbi5pbm5lckhUTUwpO1xuICAgICAgICAgICAgICAgIGlmIChtYXggPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIHBlcmNlbnRTcGFuLmlubmVySFRNTCA9ICgodG90YWwgLyBtYXgpICogMTAwKS50b0ZpeGVkKDIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSB0aGUgc2NvcmUgc2hvd24gb24gYW4gYXNzaWdubWVudCBwYWdlIGZyb20gdGhlIHNjb3JlIHNwZWMgYSBsb2dnaW5nXG4gICAgLy8gZW5kcG9pbnQgcmV0dXJuZWQgaW4gYGBkZXRhaWxgYC4gTmV2ZXIgdGhyb3dzOiB0aGUgYW5zd2VyIGlzIGFscmVhZHkgc2F2ZWQuXG4gICAgc2hvd1JldHVybmVkU2NvcmUocG9zdF9yZXR1cm4pIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGxldCBzY29yZVNwZWMgPSBwb3N0X3JldHVybiA/IHBvc3RfcmV0dXJuLmRldGFpbCA6IG51bGw7XG4gICAgICAgICAgICAvLyBPbmx5IGdyYWRlZCBldmVudHMgY29tZSBiYWNrIHdpdGggYSBzY29yZSBzcGVjLiBVbmdyYWRlZCBvbmVzIC0tXG4gICAgICAgICAgICAvLyB2aWV3X3RvZ2dsZSwgc2VsZWN0cXVlc3Rpb24sIHBhcnNvbnNNb3ZlIGFuZCBmcmllbmRzIC0tIGhhdmUgbm8gc2NvcmVcbiAgICAgICAgICAgIC8vIHRvIHJlcG9ydCwgc28gdGhlcmUgaXMgbm90aGluZyB0byB1cGRhdGUuXG4gICAgICAgICAgICBpZiAoc2NvcmVTcGVjICYmIFwiYXNzaWduZWRcIiBpbiBzY29yZVNwZWMgJiYgIXRoaXMuaXNUaW1lZCkge1xuICAgICAgICAgICAgICAgIGxldCBib3hJZCA9IHRoaXMuc2VsZWN0b3JfaWRcbiAgICAgICAgICAgICAgICAgICAgPyB0aGlzLnNlbGVjdG9yX2lkLnJlcGxhY2UoXCItdG9nZ2xlU2VsZWN0ZWRRdWVzdGlvblwiLCBcIlwiKVxuICAgICAgICAgICAgICAgICAgICA6IHRoaXMuZGl2aWQ7XG4gICAgICAgICAgICAgICAgbGV0IGdyYWRlQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYCR7Ym94SWR9X3Njb3JlYCk7XG4gICAgICAgICAgICAgICAgaWYgKGdyYWRlQm94KSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU2NvcmVzKGdyYWRlQm94LCBzY29yZVNwZWMpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgQ291bGQgbm90IHVwZGF0ZSB0aGUgc2NvcmUgZGlzcGxheTogJHtlfWApO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gLi4gX2xvZ1J1bkV2ZW50OlxuICAgIC8vXG4gICAgLy8gbG9nUnVuRXZlbnRcbiAgICAvLyAtLS0tLS0tLS0tLVxuICAgIC8vIFRoaXMgZnVuY3Rpb24gc2VuZHMgdGhlIHByb3ZpZGVkIGBgZXZlbnRJbmZvYGAgdG8gdGhlIGBydW5sb2cgZW5kcG9pbnRgLiBXaGVuIGF3YWl0ZWQsIHRoaXMgZnVuY3Rpb24gcmV0dXJucyB0aGUgZGF0YSAoZGVjb2RlZCBmcm9tIEpTT04pIHRoZSBzZXJ2ZXIgc2VudCBiYWNrLlxuICAgIGFzeW5jIGxvZ1J1bkV2ZW50KGV2ZW50SW5mbykge1xuICAgICAgICBsZXQgcG9zdF9wcm9taXNlID0gXCJkb25lXCI7XG4gICAgICAgIGlmICh0aGlzLmdyYWRlcmFjdGl2ZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGV2ZW50SW5mby5jb3Vyc2UgPSBlQm9va0NvbmZpZy5jb3Vyc2U7XG4gICAgICAgIGV2ZW50SW5mby5jbGllbnRMb2dpblN0YXR1cyA9IGVCb29rQ29uZmlnLmlzTG9nZ2VkSW47XG4gICAgICAgIGV2ZW50SW5mby50aW1lem9uZW9mZnNldCA9IG5ldyBEYXRlKCkuZ2V0VGltZXpvbmVPZmZzZXQoKSAvIDYwO1xuICAgICAgICBpZiAodGhpcy5mb3JjZVNhdmUgfHwgXCJ0b19zYXZlXCIgaW4gZXZlbnRJbmZvID09PSBmYWxzZSkge1xuICAgICAgICAgICAgZXZlbnRJbmZvLnNhdmVfY29kZSA9IFwiVHJ1ZVwiO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0eXBlb2YgZXZlbnRJbmZvLmVycmluZm8gIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgIGV2ZW50SW5mby5lcnJpbmZvID0gZXZlbnRJbmZvLmVycmluZm8udG9TdHJpbmcoKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBBIHJ1biBpcyBncmFkZWQgd2hlbiB0aGUgcXVlc3Rpb24gaXMgc2NvcmVkIG9uIGludGVyYWN0aW9uLCB3aGljaCBuZWVkc1xuICAgICAgICAvLyB0aGUgc2FtZSBhc3NpZ25tZW50IGFuZCBzZWxlY3RxdWVzdGlvbiBjb250ZXh0IGFzIGBgbG9nQm9va0V2ZW50YGAuXG4gICAgICAgIGlmICh0aGlzLnNlbGVjdG9yX2lkKSB7XG4gICAgICAgICAgICBldmVudEluZm8uc2VsZWN0b3JfaWQgPSB0aGlzLnNlbGVjdG9yX2lkO1xuICAgICAgICB9XG4gICAgICAgIGlmICh3aW5kb3cuYXNzaWdubWVudElkKSB7XG4gICAgICAgICAgICBldmVudEluZm8uYXNzaWdubWVudF9pZCA9IHdpbmRvdy5hc3NpZ25tZW50SWQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgZUJvb2tDb25maWcuaXNMb2dnZWRJbiAmJlxuICAgICAgICAgICAgZUJvb2tDb25maWcudXNlUnVuZXN0b25lU2VydmljZXMgJiZcbiAgICAgICAgICAgIGVCb29rQ29uZmlnLmxvZ0xldmVsID4gMFxuICAgICAgICApIHtcbiAgICAgICAgICAgIGxldCByZXF1ZXN0ID0gbmV3IFJlcXVlc3QoXG4gICAgICAgICAgICAgICAgYCR7ZUJvb2tDb25maWcubmV3X3NlcnZlcl9wcmVmaXh9L2xvZ2dlci9ydW5sb2dgLFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgICAgICAgICAgaGVhZGVyczogdGhpcy5qc29uSGVhZGVycyxcbiAgICAgICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoZXZlbnRJbmZvKSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGxldCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHJlcXVlc3QpO1xuICAgICAgICAgICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgIHBvc3RfcHJvbWlzZSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICAgICAgICAgICAgICBpZiAoZUJvb2tDb25maWcudXNlUnVuZXN0b25lU2VydmljZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgYWxlcnQoYEZhaWxlZCB0byBzYXZlIHlvdXIgY29kZVxuICAgICAgICAgICAgICAgICAgICAgICAgU3RhdHVzIGlzICR7cmVzcG9uc2Uuc3RhdHVzfVxuICAgICAgICAgICAgICAgICAgICAgICAgRGV0YWlsOiAke0pTT04uc3RyaW5naWZ5KFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBvc3RfcHJvbWlzZS5kZXRhaWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA0LFxuICAgICAgICAgICAgICAgICAgICAgICAgKX1gKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICAgICAgICAgIGBEaWQgbm90IHNhdmUgdGhlIGNvZGUuXG4gICAgICAgICAgICAgICAgICAgICAgICAgU3RhdHVzOiAke3Jlc3BvbnNlLnN0YXR1c31cbiAgICAgICAgICAgICAgICAgICAgICAgICBEZXRhaWw6ICR7SlNPTi5zdHJpbmdpZnkoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBvc3RfcHJvbWlzZS5kZXRhaWwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgIG51bGwsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgIDQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgKX1gLFxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcG9zdF9wcm9taXNlID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1JldHVybmVkU2NvcmUocG9zdF9wcm9taXNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRoaXMuaXNUaW1lZCB8fCBlQm9va0NvbmZpZy5kZWJ1Zykge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXCJydW5uaW5nIFwiICsgSlNPTi5zdHJpbmdpZnkoZXZlbnRJbmZvKSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgdHlwZW9mIHBhZ2VQcm9ncmVzc1RyYWNrZXIudXBkYXRlUHJvZ3Jlc3MgPT09IFwiZnVuY3Rpb25cIiAmJlxuICAgICAgICAgICAgdGhpcy5vcHRpb25hbCA9PSBmYWxzZVxuICAgICAgICApIHtcbiAgICAgICAgICAgIHBhZ2VQcm9ncmVzc1RyYWNrZXIudXBkYXRlUHJvZ3Jlc3MoZXZlbnRJbmZvLmRpdl9pZCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHBvc3RfcHJvbWlzZTtcbiAgICB9XG4gICAgLyogQ2hlY2tpbmcvbG9hZGluZyBmcm9tIHN0b3JhZ2VcbiAgICAqKldBUk5JTkc6KiogIERPIE5PVCBgYXdhaXRgIHRoaXMgZnVuY3Rpb24hXG4gICAgVGhpcyBmdW5jdGlvbiwgYWx0aG91Z2ggYXN5bmMsIGRvZXMgbm90IGV4cGxpY2l0bHkgcmVzb2x2ZSBpdHMgcHJvbWlzZSBieSByZXR1cm5pbmcgYSB2YWx1ZS4gIFRoZSByZWFzb24gZm9yIHRoaXMgaXMgYmVjYXVzZSBpdCBpcyBjYWxsZWQgYnkgdGhlIGNvbnN0cnVjdG9yIGZvciBuZWFybHkgZXZlcnkgY29tcG9uZW50LiAgSW4gSmF2YXNjcmlwdCBjb25zdHJ1Y3RvcnMgY2Fubm90IGJlIGFzeW5jIVxuXG4gICAgT25lIG9mIHRoZSByZWNvbW1lbmRlZCB3YXlzIHRvIGhhbmRsZSB0aGUgYXN5bmMgcmVxdWlyZW1lbnRzIGZyb20gd2l0aGluIGEgY29uc3RydWN0b3IgaXMgdG8gdXNlIGFuIGF0dHJpYnV0ZSBhcyBhIHByb21pc2UgYW5kIHJlc29sdmUgdGhhdCBhdHRyaWJ1dGUgYXQgdGhlIGFwcHJvcHJpYXRlIHRpbWUuXG4gICAgKi9cbiAgICBhc3luYyBjaGVja1NlcnZlcihcbiAgICAgICAgLy8gQSBzdHJpbmcgc3BlY2lmeWluZyB0aGUgZXZlbnQgbmFtZSB0byB1c2UgZm9yIHF1ZXJ5aW5nIHRoZSA6cmVmOmBnZXRBc3Nlc3NSZXN1bHRzYCBlbmRwb2ludC5cbiAgICAgICAgZXZlbnRJbmZvLFxuICAgICAgICAvLyBJZiB0cnVlLCB0aGlzIGZ1bmN0aW9uIHdpbGwgaW52b2tlIGBgaW5kaWNhdGVfY29tcG9uZW50X3JlYWR5KClgYCBqdXN0IGJlZm9yZSBpdCByZXR1cm5zLiBUaGlzIGlzIHByb3ZpZGVkIHNpbmNlIG1vc3QgY29tcG9uZW50cyBhcmUgcmVhZHkgYWZ0ZXIgdGhpcyBmdW5jdGlvbiBjb21wbGV0ZXMgaXRzIHdvcmsuXG4gICAgICAgIC8vXG4gICAgICAgIC8vIFRPRE86IFRoaXMgZGVmYXVsdHMgdG8gZmFsc2UsIHRvIGF2b2lkIGNhdXNpbmcgcHJvYmxlbXMgd2l0aCBhbnkgY29tcG9uZW50cyB0aGF0IGhhdmVuJ3QgYmVlbiB1cGRhdGVkIGFuZCB0ZXN0ZWQuIEFmdGVyIGFsbCBSdW5lc3RvbmUgY29tcG9uZW50cyBoYXZlIGJlZW4gdXBkYXRlZCwgZGVmYXVsdCB0aGlzIHRvIHRydWUgYW5kIHJlbW92ZSB0aGUgZXh0cmEgcGFyYW1ldGVyIGZyb20gbW9zdCBjYWxscyB0byB0aGlzIGZ1bmN0aW9uLlxuICAgICAgICB3aWxsX2JlX3JlYWR5ID0gZmFsc2UsXG4gICAgKSB7XG4gICAgICAgIC8vIENoZWNrIGlmIHRoZSBzZXJ2ZXIgaGFzIHN0b3JlZCBhbnN3ZXJcbiAgICAgICAgbGV0IHNlbGYgPSB0aGlzO1xuICAgICAgICB0aGlzLmNoZWNrU2VydmVyQ29tcGxldGUgPSBuZXcgUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICBzZWxmLmNzcmVzb2x2ZXIgPSByZXNvbHZlO1xuICAgICAgICB9KTtcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgZUJvb2tDb25maWcuaXNMb2dnZWRJbiAmJlxuICAgICAgICAgICAgKHRoaXMudXNlUnVuZXN0b25lU2VydmljZXMgfHwgdGhpcy5ncmFkZXJhY3RpdmUpXG4gICAgICAgICkge1xuICAgICAgICAgICAgbGV0IGRhdGEgPSB7fTtcbiAgICAgICAgICAgIGRhdGEuZGl2X2lkID0gdGhpcy5kaXZpZDtcbiAgICAgICAgICAgIGRhdGEuY291cnNlID0gZUJvb2tDb25maWcuY291cnNlO1xuICAgICAgICAgICAgZGF0YS5ldmVudCA9IGV2ZW50SW5mbztcbiAgICAgICAgICAgIGlmICh0aGlzLmdyYWRlcmFjdGl2ZSAmJiB0aGlzLmRlYWRsaW5lKSB7XG4gICAgICAgICAgICAgICAgZGF0YS5kZWFkbGluZSA9IHRoaXMuZGVhZGxpbmU7XG4gICAgICAgICAgICAgICAgZGF0YS5yYXdkZWFkbGluZSA9IHRoaXMucmF3ZGVhZGxpbmU7XG4gICAgICAgICAgICAgICAgZGF0YS50em9mZiA9IHRoaXMudHpvZmY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5zaWQpIHtcbiAgICAgICAgICAgICAgICBkYXRhLnNpZCA9IHRoaXMuc2lkO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKCEoZGF0YS5kaXZfaWQgJiYgZGF0YS5jb3Vyc2UgJiYgZGF0YS5ldmVudCkpIHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICAgICAgYEEgcmVxdWlyZWQgZmllbGQgaXMgbWlzc2luZyBkYXRhICR7ZGF0YS5kaXZfaWR9OiR7ZGF0YS5jb3Vyc2V9OiR7ZGF0YS5ldmVudH1gLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBJZiB3ZSBhcmUgTk9UIGluIHByYWN0aWNlIG1vZGUgYW5kIHdlIGFyZSBub3QgaW4gYSBwZWVyIGV4ZXJjaXNlXG4gICAgICAgICAgICAvLyBhbmQgYXNzZXNzbWVudFRha2VuIGlzIHRydWVcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAhZUJvb2tDb25maWcucHJhY3RpY2VfbW9kZSAmJlxuICAgICAgICAgICAgICAgICFlQm9va0NvbmZpZy5wZWVyICYmXG4gICAgICAgICAgICAgICAgdGhpcy5hc3Nlc3NtZW50VGFrZW5cbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIGxldCByZXF1ZXN0ID0gbmV3IFJlcXVlc3QoXG4gICAgICAgICAgICAgICAgICAgIGAke2VCb29rQ29uZmlnLm5ld19zZXJ2ZXJfcHJlZml4fS9hc3Nlc3NtZW50L3Jlc3VsdHNgLFxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoZGF0YSksXG4gICAgICAgICAgICAgICAgICAgICAgICBoZWFkZXJzOiB0aGlzLmpzb25IZWFkZXJzLFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2gocmVxdWVzdCk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGBSZXNwb25zZSBmcm9tIHNlcnZlcjogJHtyZXNwb25zZS5zdGF0dXN9YCk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEgPSBkYXRhLmRldGFpbDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBEYXRhIGZyb20gc2VydmVyOiAke0pTT04uc3RyaW5naWZ5KGRhdGEpfSBjYWxsaW5nIHJlcG9wdWxhdGVGcm9tU3RvcmFnZWAsXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5yZXBvcHVsYXRlRnJvbVN0b3JhZ2UoZGF0YSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmF0dGVtcHRlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAodHlwZW9mIGRhdGEuY29ycmVjdCAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY29ycmVjdCA9IGRhdGEuY29ycmVjdDtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jb3JyZWN0ID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGByZXNvbHZpbmcgY2hlY2tTZXJ2ZXIgd2l0aCBzZXJ2ZXIgZGF0YWApO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jc3Jlc29sdmVyKFwic2VydmVyXCIpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYEhUVFAgRXJyb3IgZ2V0dGluZyByZXN1bHRzOiAke3Jlc3BvbnNlLnN0YXR1c1RleHR9YCxcbiAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmNoZWNrTG9jYWxTdG9yYWdlKCk7IC8vIGp1c3QgZ28gcmlnaHQgdG8gbG9jYWwgc3RvcmFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coYHJlc29sdmluZyBjaGVja1NlcnZlciB3aXRoIGxvY2FsIGRhdGFgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY3NyZXNvbHZlcihcImxvY2FsXCIpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGBFcnJvciBnZXR0aW5nIHJlc3VsdHM6ICR7ZXJyfWApO1xuICAgICAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jaGVja0xvY2FsU3RvcmFnZSgpO1xuICAgICAgICAgICAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGVycik7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMubG9hZERhdGEoe30pO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGByZXNvbHZpbmcgY2hlY2tTZXJ2ZXIgbm8gYW5zd2VyIGdpdmVuYCk7XG4gICAgICAgICAgICAgICAgdGhpcy5jc3Jlc29sdmVyKFwibm90IHRha2VuXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5jaGVja0xvY2FsU3RvcmFnZSgpOyAvLyBqdXN0IGdvIHJpZ2h0IHRvIGxvY2FsIHN0b3JhZ2VcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGByZXNvbHZpbmcgY2hlY2tTZXJ2ZXIgd2l0aCBsb2NhbCBkYXRhYCk7XG4gICAgICAgICAgICB0aGlzLmNzcmVzb2x2ZXIoXCJsb2NhbFwiKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh3aWxsX2JlX3JlYWR5KSB7XG4gICAgICAgICAgICB0aGlzLmluZGljYXRlX2NvbXBvbmVudF9yZWFkeSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gVGhpcyBtZXRob2QgYXNzdW1lcyB0aGF0IGBgdGhpcy5jb21wb25lbnREaXZgYCByZWZlcnMgdG8gdGhlIGBgZGl2YGAgY29udGFpbmluZyB0aGUgY29tcG9uZW50LCBhbmQgdGhhdCB0aGlzIGNvbXBvbmVudCdzIElEIGlzIHNldC5cbiAgICBpbmRpY2F0ZV9jb21wb25lbnRfcmVhZHkoKSB7XG4gICAgICAgIC8vIEFkZCBhIGNsYXNzIHRvIGluZGljYXRlIHRoZSBjb21wb25lbnQgaXMgbm93IHJlYWR5LlxuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5jbGFzc0xpc3QuYWRkKFwicnVuZXN0b25lLWNvbXBvbmVudC1yZWFkeVwiKTtcbiAgICAgICAgLy8gUmVzb2x2ZSB0aGUgYGB0aGlzLmNvbXBvbmVudF9yZWFkeV9wcm9taXNlYGAuXG4gICAgICAgIHRoaXMuX2NvbXBvbmVudF9yZWFkeV9yZXNvbHZlX2ZuKCk7XG4gICAgfVxuXG4gICAgbG9hZERhdGEoZGF0YSkge1xuICAgICAgICAvLyBmb3IgbW9zdCBjbGFzc2VzLCBsb2FkRGF0YSBkb2Vzbid0IGRvIGFueXRoaW5nLiBCdXQgZm9yIFBhcnNvbnMsIGFuZCBwZXJoYXBzIG90aGVycyBpbiB0aGUgZnV0dXJlLFxuICAgICAgICAvLyBpbml0aWFsaXphdGlvbiBjYW4gaGFwcGVuIGV2ZW4gd2hlbiB0aGVyZSdzIG5vIGhpc3RvcnkgdG8gYmUgbG9hZGVkXG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIHJlcG9wdWxhdGVGcm9tU3RvcmFnZSBpcyBjYWxsZWQgYWZ0ZXIgYSBzdWNjZXNzZnVsIEFQSSBjYWxsIGlzIG1hZGUgdG8gYGBnZXRBc3Nlc3NSZXN1bHRzYGAgaW5cbiAgICAgKiB0aGUgY2hlY2tTZXJ2ZXIgbWV0aG9kIGluIHRoaXMgY2xhc3NcbiAgICAgKlxuICAgICAqIGBgcmVzdG9yZUFuc3dlcnMsYGAgYGBzZXRMb2NhbFN0b3JhZ2VgYCBhbmQgYGBjaGVja0xvY2FsU3RvcmFnZWBgIGFyZSBkZWZpbmVkIGluIHRoZSBjaGlsZCBjbGFzc2VzLlxuICAgICAqXG4gICAgICogQHBhcmFtIHsqfSBkYXRhIC0gYSBKU09OIG9iamVjdCByZXByZXNlbnRpbmcgdGhlIGRhdGEgbmVlZGVkIHRvIHJlc3RvcmUgYSBwcmV2aW91cyBhbnN3ZXIgZm9yIGEgY29tcG9uZW50XG4gICAgICogQHBhcmFtIHsqfSBzdGF0dXMgLSB0aGUgaHR0cCBzdGF0dXNcbiAgICAgKiBAcGFyYW0geyp9IHdoYXRldmVyIC0gaWdub3JlZFxuICAgICAqL1xuICAgIHJlcG9wdWxhdGVGcm9tU3RvcmFnZShkYXRhKSB7XG4gICAgICAgIC8vIGRlY2lkZSB3aGV0aGVyIHRvIHVzZSB0aGUgc2VydmVyJ3MgYW5zd2VyIChpZiB0aGVyZSBpcyBvbmUpIG9yIHRvIGxvYWQgZnJvbSBzdG9yYWdlXG4gICAgICAgIGlmIChkYXRhICE9PSBudWxsICYmIGRhdGEgIT09IFwibm8gZGF0YVwiICYmIHRoaXMuc2hvdWxkVXNlU2VydmVyKGRhdGEpKSB7XG4gICAgICAgICAgICB0aGlzLnJlc3RvcmVBbnN3ZXJzKGRhdGEpO1xuICAgICAgICAgICAgdGhpcy5zZXRMb2NhbFN0b3JhZ2UoZGF0YSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmNoZWNrTG9jYWxTdG9yYWdlKCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5kZWNvcmF0ZVN0YXR1cygpO1xuICAgIH1cbiAgICBzaG91bGRVc2VTZXJ2ZXIoZGF0YSkge1xuICAgICAgICAvLyByZXR1cm5zIHRydWUgaWYgc2VydmVyIGRhdGEgaXMgbW9yZSByZWNlbnQgdGhhbiBsb2NhbCBzdG9yYWdlIG9yIGlmIHNlcnZlciBzdG9yYWdlIGlzIGNvcnJlY3RcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgZGF0YS5jb3JyZWN0ID09PSBcIlRcIiB8fFxuICAgICAgICAgICAgZGF0YS5jb3JyZWN0ID09PSB0cnVlIHx8XG4gICAgICAgICAgICBsb2NhbFN0b3JhZ2UubGVuZ3RoID09PSAwIHx8XG4gICAgICAgICAgICB0aGlzLmdyYWRlcmFjdGl2ZSA9PT0gdHJ1ZSB8fFxuICAgICAgICAgICAgdGhpcy5pc1RpbWVkXG4gICAgICAgICkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGV4ID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5sb2NhbFN0b3JhZ2VLZXkoKSk7XG4gICAgICAgIGlmIChleCA9PT0gbnVsbCkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHN0b3JlZERhdGE7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzdG9yZWREYXRhID0gSlNPTi5wYXJzZShleCk7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgLy8gZXJyb3Igd2hpbGUgcGFyc2luZzsgbGlrZWx5IGR1ZSB0byBiYWQgdmFsdWUgc3RvcmVkIGluIHN0b3JhZ2VcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGVyci5tZXNzYWdlKTtcbiAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMubG9jYWxTdG9yYWdlS2V5KCkpO1xuICAgICAgICAgICAgLy8gZGVmaW5pdGVseSBkb24ndCB3YW50IHRvIHVzZSBsb2NhbCBzdG9yYWdlIGhlcmVcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkYXRhLmFuc3dlciA9PSBzdG9yZWREYXRhLmFuc3dlcikgcmV0dXJuIHRydWU7XG4gICAgICAgIGxldCBzdG9yYWdlRGF0ZSA9IG5ldyBEYXRlKHN0b3JlZERhdGEudGltZXN0YW1wKTtcbiAgICAgICAgbGV0IHNlcnZlckRhdGUgPSBuZXcgRGF0ZShkYXRhLnRpbWVzdGFtcCk7XG4gICAgICAgIHJldHVybiBzZXJ2ZXJEYXRlID49IHN0b3JhZ2VEYXRlO1xuICAgIH1cbiAgICAvLyBSZXR1cm4gdGhlIGtleSB3aGljaCB0byBiZSB1c2VkIHdoZW4gYWNjZXNzaW5nIGxvY2FsIHN0b3JhZ2UuXG4gICAgbG9jYWxTdG9yYWdlS2V5KCkge1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgZUJvb2tDb25maWcuZW1haWwgK1xuICAgICAgICAgICAgXCI6XCIgK1xuICAgICAgICAgICAgZUJvb2tDb25maWcuY291cnNlICtcbiAgICAgICAgICAgIFwiOlwiICtcbiAgICAgICAgICAgIHRoaXMuZGl2aWQgK1xuICAgICAgICAgICAgXCItZ2l2ZW5cIlxuICAgICAgICApO1xuICAgIH1cbiAgICBhZGRDYXB0aW9uKGVsVHlwZSkge1xuICAgICAgICAvL3NvbWVFbGVtZW50LnBhcmVudE5vZGUuaW5zZXJ0QmVmb3JlKG5ld0VsZW1lbnQsIHNvbWVFbGVtZW50Lm5leHRTaWJsaW5nKTtcbiAgICAgICAgaWYgKCF0aGlzLmlzVGltZWQpIHtcbiAgICAgICAgICAgIHZhciBjYXBEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICAgICAgICAgIGlmICh0aGlzLnF1ZXN0aW9uX2xhYmVsKSB7XG4gICAgICAgICAgICAgICAgLy8gRGlzcGxheSBjYXB0aW9uIGJhc2VkIG9uIHdoZXRoZXIgUnVuZXN0b25lIHNlcnZpY2VzIGhhdmUgYmVlbiBkZXRlY3RlZFxuICAgICAgICAgICAgICAgIHRoaXMuY2FwdGlvbiA9IGVCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzXG4gICAgICAgICAgICAgICAgICAgID8gYEFjdGl2aXR5OiAke3RoaXMucXVlc3Rpb25fbGFiZWx9ICR7dGhpcy5jYXB0aW9ufSAgPHNwYW4gY2xhc3M9XCJydW5lc3RvbmVfY2FwdGlvbl9kaXZpZFwiPigke3RoaXMuZGl2aWR9KTwvc3Bhbj5gXG4gICAgICAgICAgICAgICAgICAgIDogYEFjdGl2aXR5OiAke3RoaXMucXVlc3Rpb25fbGFiZWx9ICR7dGhpcy5jYXB0aW9ufWA7IC8vIFdpdGhvdXQgcnVuZXN0b25lXG4gICAgICAgICAgICAgICAgY2FwRGl2LmlubmVySFRNTCA9IHRoaXMuY2FwdGlvbjtcbiAgICAgICAgICAgICAgICBjYXBEaXYuY2xhc3NMaXN0LmFkZChgJHtlbFR5cGV9X2NhcHRpb25gKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8gRGlzcGxheSBjYXB0aW9uIGJhc2VkIG9uIHdoZXRoZXIgUnVuZXN0b25lIHNlcnZpY2VzIGhhdmUgYmVlbiBkZXRlY3RlZFxuICAgICAgICAgICAgICAgIGNhcERpdi5pbm5lckhUTUwgPSBlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlc1xuICAgICAgICAgICAgICAgICAgICA/IHRoaXMuY2FwdGlvbiArIFwiIChcIiArIHRoaXMuZGl2aWQgKyBcIilcIlxuICAgICAgICAgICAgICAgICAgICA6IHRoaXMuY2FwdGlvbjsgLy8gV2l0aG91dCBydW5lc3RvbmVcbiAgICAgICAgICAgICAgICBjYXBEaXYuY2xhc3NMaXN0LmFkZChgJHtlbFR5cGV9X2NhcHRpb25gKTtcbiAgICAgICAgICAgICAgICBjYXBEaXYuY2xhc3NMaXN0LmFkZChgJHtlbFR5cGV9X2NhcHRpb25fdGV4dGApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5jYXBEaXYgPSBjYXBEaXY7XG4gICAgICAgICAgICAvL3RoaXMub3V0ZXJEaXYucGFyZW50Tm9kZS5pbnNlcnRCZWZvcmUoY2FwRGl2LCB0aGlzLm91dGVyRGl2Lm5leHRTaWJsaW5nKTtcbiAgICAgICAgICAgIHRoaXMuY29udGFpbmVyRGl2LmFwcGVuZENoaWxkKGNhcERpdik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBoYXNVc2VyQWN0aXZpdHkoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmlzQW5zd2VyZWQ7XG4gICAgfVxuXG4gICAgY2hlY2tDdXJyZW50QW5zd2VyKCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIFwiRWFjaCBjb21wb25lbnQgc2hvdWxkIHByb3ZpZGUgYW4gaW1wbGVtZW50YXRpb24gb2YgY2hlY2tDdXJyZW50QW5zd2VyXCIsXG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9nQ3VycmVudEFuc3dlcigpIHtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBcIkVhY2ggY29tcG9uZW50IHNob3VsZCBwcm92aWRlIGFuIGltcGxlbWVudGF0aW9uIG9mIGxvZ0N1cnJlbnRBbnN3ZXJcIixcbiAgICAgICAgKTtcbiAgICB9XG4gICAgcmVuZGVyRmVlZGJhY2soKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgXCJFYWNoIGNvbXBvbmVudCBzaG91bGQgcHJvdmlkZSBhbiBpbXBsZW1lbnRhdGlvbiBvZiByZW5kZXJGZWVkYmFja1wiLFxuICAgICAgICApO1xuICAgIH1cbiAgICBkaXNhYmxlSW50ZXJhY3Rpb24oKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgXCJFYWNoIGNvbXBvbmVudCBzaG91bGQgcHJvdmlkZSBhbiBpbXBsZW1lbnRhdGlvbiBvZiBkaXNhYmxlSW50ZXJhY3Rpb25cIixcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICB0b1N0cmluZygpIHtcbiAgICAgICAgcmV0dXJuIGAke3RoaXMuY29uc3RydWN0b3IubmFtZX06ICR7dGhpcy5kaXZpZH1gO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFF1ZXVlIE1hdGhKYXggcmVuZGVyaW5nIGZvciBgY29tcG9uZW50YC5cbiAgICAgKlxuICAgICAqIFRoaXMgaXMgdGhlIG9ubHkgTWF0aEpheCBlbnRyeSBwb2ludCBpbnRlcmFjdGl2ZSBjb21wb25lbnRzIHNob3VsZCB1c2UuXG4gICAgICogSXQgd2FpdHMgZm9yIHRoZSBwYWdlJ3MgaW5pdGlhbCBNYXRoSmF4IHBhc3Mgd2hlbiBvbmUgaXMgY29uZmlndXJlZC4gVGhlXG4gICAgICogcmV0dXJuZWQgcHJvbWlzZSBhbHdheXMgcmVzb2x2ZXMgdG8gYG51bGxgIHdoZW4gTWF0aEpheCBpcyB1bmF2YWlsYWJsZVxuICAgICAqIG9yIGZhaWxlZCB0byBsb2FkLCBhbGxvd2luZyBjYWxsZXJzIHRvIHBlcmZvcm0gdGhlaXIgcG9zdC1yZW5kZXIgbGF5b3V0XG4gICAgICogYW5kIGFjY2Vzc2liaWxpdHkgd29yayBpbiBgLnRoZW4oKWAgd2l0aG91dCB0aGVpciBvd24gZmVhdHVyZSBjaGVja3Mgb3JcbiAgICAgKiBwb2xsaW5nLiBBIGdlbnVpbmUgTWF0aEpheCB0eXBlc2V0dGluZyBlcnJvciBzdGlsbCByZWplY3RzIHRoZSBwcm9taXNlLlxuICAgICAqXG4gICAgICogTWF0aEpheCA0IGNoYWlucyBgdHlwZXNldFByb21pc2VgIGNhbGxzIGl0c2VsZiwgc28gY2FsbHMgcnVuIGluIHRoZVxuICAgICAqIG9yZGVyIHRoZXkgYXJlIG1hZGUgKGlzc3VlICMxNTgyKS4gTWF0aEpheCAzIGRvZXMgbm90LCBzbyBmb3IgaXQgdGhlXG4gICAgICogY2FsbHMgYXJlIGNoYWluZWQgaGVyZS5cbiAgICAgKlxuICAgICAqIFRlbXBsYXRlcyB0aGF0IGRlZmluZSBgd2luZG93LnJ1bmVzdG9uZU1hdGhSZWFkeWAgbXVzdCBzZXR0bGUgaXQgYWZ0ZXJcbiAgICAgKiBlaXRoZXIgYSBzdWNjZXNzZnVsIGluaXRpYWwgdHlwZXNldCBvciBhIE1hdGhKYXggbG9hZCBmYWlsdXJlLlxuICAgICAqL1xuICAgIGFzeW5jIHF1ZXVlTWF0aEpheChjb21wb25lbnQpIHtcbiAgICAgICAgY29uc3QgbWF0aEpheCA9IGF3YWl0IGdldE1hdGhKYXgoKTtcbiAgICAgICAgaWYgKCFtYXRoSmF4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgaWYgKHRoaXMucHJlYW1ibGVEaXYpIHtcbiAgICAgICAgICAgIC8vIFR5cGVzZXR0aW5nIHRoZSBwcmVhbWJsZSByZWdpc3RlcnMgaXRzIFxcbmV3Y29tbWFuZCBhbmRcbiAgICAgICAgICAgIC8vIFxcRGVjbGFyZU1hdGhPcGVyYXRvciBkZWZpbml0aW9ucyB3aXRoIHRoZSBUZVggaW5wdXQgamF4LlxuICAgICAgICAgICAgLy8gVGhvc2UgZGVmaW5pdGlvbnMgYXJlIGdsb2JhbCBhbmQgcGVyc2lzdCBmb3IgZXZlcnkgbGF0ZXJcbiAgICAgICAgICAgIC8vIHR5cGVzZXRQcm9taXNlIGNhbGwgb24gdGhlIHBhZ2UsIHNvIHRoZSBjb21wb25lbnQgZG9lcyBub3RcbiAgICAgICAgICAgIC8vIG5lZWQgaXRzIG93biBjb3B5IG9mIHRoZSBwcmVhbWJsZSAtLSBzZWUgaXNzdWUgIzEyNDgsIHdoZXJlXG4gICAgICAgICAgICAvLyBwcmVwZW5kaW5nIGEgY29weSBwdXQgdGhlIHJhdyBtYWNybyBzb3VyY2Ugb24gc2NyZWVuLlxuICAgICAgICAgICAgYXdhaXQgdHlwZXNldChtYXRoSmF4LCBbdGhpcy5wcmVhbWJsZURpdl0pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0eXBlc2V0KG1hdGhKYXgsIFtjb21wb25lbnRdKTtcbiAgICB9XG5cbiAgICBkZWNvcmF0ZVN0YXR1cygpIHtcbiAgICAgICAgaWYgKHRoaXMuaXNUaW1lZCB8fCBlQm9va0NvbmZpZy5wZWVyKSByZXR1cm47XG4gICAgICAgIGxldCByc0RpdiA9IHRoaXMuY29udGFpbmVyRGl2XG4gICAgICAgICAgICA/IHRoaXMuY29udGFpbmVyRGl2LmNsb3Nlc3QoXCJkaXYucnVuZXN0b25lXCIpXG4gICAgICAgICAgICA6IG51bGw7XG4gICAgICAgIGlmICghcnNEaXYpIHJldHVybjtcbiAgICAgICAgcnNEaXYuY2xhc3NMaXN0LnJlbW92ZShcIm5vdEFuc3dlcmVkXCIpO1xuICAgICAgICByc0Rpdi5jbGFzc0xpc3QucmVtb3ZlKFwiaXNJbkNvcnJlY3RcIik7XG4gICAgICAgIHJzRGl2LmNsYXNzTGlzdC5yZW1vdmUoXCJpc0NvcnJlY3RcIik7XG4gICAgICAgIGxldCBhc3NpZ25tZW50SW5mbyA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKFxuICAgICAgICAgICAgYGN1cnJlbnRBc3NpZ25tZW50SW5mb18ke2VCb29rQ29uZmlnLmNvdXJzZX1gLFxuICAgICAgICApO1xuICAgICAgICBsZXQgcXVlc3Rpb25zID0gW107XG4gICAgICAgIGlmIChhc3NpZ25tZW50SW5mbykge1xuICAgICAgICAgICAgcXVlc3Rpb25zID0gSlNPTi5wYXJzZShhc3NpZ25tZW50SW5mbykucXVlc3Rpb25zO1xuICAgICAgICB9XG4gICAgICAgIGlmIChxdWVzdGlvbnMuaW5kZXhPZih0aGlzLmRpdmlkKSA+PSAwKSB7XG4gICAgICAgICAgICByc0Rpdi5jbGFzc0xpc3QuYWRkKFwiaXNBc3NpZ25lZFwiKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5jb3JyZWN0KSB7XG4gICAgICAgICAgICByc0Rpdi5jbGFzc0xpc3QuYWRkKFwiaXNDb3JyZWN0XCIpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKHRoaXMuY29ycmVjdCA9PT0gbnVsbCB8fCB0eXBlb2YgdGhpcy5jb3JyZWN0ID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICAgICAgcnNEaXYuY2xhc3NMaXN0LmFkZChcIm5vdEFuc3dlcmVkXCIpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByc0Rpdi5jbGFzc0xpc3QuYWRkKFwiaXNJbkNvcnJlY3RcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG5cbi8vIFJlc29sdmUgdG8gdGhlIHBhZ2UncyBNYXRoSmF4IG9uY2UgaXRzIGluaXRpYWwgdHlwZXNldHRpbmcgcGFzcyBpcyBkb25lLCBvclxuLy8gdG8gbnVsbCB3aGVuIE1hdGhKYXggaXMgbWlzc2luZyBvciBmYWlsZWQgdG8gbG9hZC5cbmFzeW5jIGZ1bmN0aW9uIGdldE1hdGhKYXgoKSB7XG4gICAgLy8gUHJlVGVYdC9SdW5lc3RvbmUgcGFnZXMgcmVzb2x2ZSB0aGlzIGFmdGVyIHRoZWlyIGluaXRpYWwgcGFnZS1sZXZlbFxuICAgIC8vIHR5cGVzZXR0aW5nIHBhc3MuIFN0YW5kYWxvbmUgcGFnZXMgY2FuIHVzZSBNYXRoSmF4J3Mgc3RhcnR1cCBwcm9taXNlLlxuICAgIGNvbnN0IHJlYWRpbmVzcyA9XG4gICAgICAgIHdpbmRvdy5ydW5lc3RvbmVNYXRoUmVhZHkgPz8gZ2xvYmFsVGhpcy5NYXRoSmF4Py5zdGFydHVwPy5wcm9taXNlO1xuICAgIGlmIChyZWFkaW5lc3MpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGF3YWl0IHJlYWRpbmVzcztcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IG1hdGhKYXggPSBnbG9iYWxUaGlzLk1hdGhKYXg7XG4gICAgcmV0dXJuIHR5cGVvZiBtYXRoSmF4Py50eXBlc2V0UHJvbWlzZSA9PT0gXCJmdW5jdGlvblwiID8gbWF0aEpheCA6IG51bGw7XG59XG5cbi8vIE1hdGhKYXggMyBuZWVkcyBvdmVybGFwcGluZyB0eXBlc2V0UHJvbWlzZSBjYWxscyBjaGFpbmVkIGJ5IHRoZSBjYWxsZXIuXG5sZXQgbWF0aEpheDNDaGFpbiA9IFByb21pc2UucmVzb2x2ZSgpO1xuXG5mdW5jdGlvbiB0eXBlc2V0KG1hdGhKYXgsIGVsZW1lbnRzKSB7XG4gICAgaWYgKCFtYXRoSmF4LnZlcnNpb24/LnN0YXJ0c1dpdGgoXCIzLlwiKSkge1xuICAgICAgICByZXR1cm4gbWF0aEpheC50eXBlc2V0UHJvbWlzZShlbGVtZW50cyk7XG4gICAgfVxuICAgIGNvbnN0IHJ1biA9IG1hdGhKYXgzQ2hhaW4udGhlbigoKSA9PiBtYXRoSmF4LnR5cGVzZXRQcm9taXNlKGVsZW1lbnRzKSk7XG4gICAgLy8gQSBmYWlsZWQgdHlwZXNldCByZWplY3RzIGZvciBpdHMgY2FsbGVyIGJ1dCBtdXN0IG5vdCBzdGFsbCBsYXRlciBvbmVzLlxuICAgIG1hdGhKYXgzQ2hhaW4gPSBydW4uY2F0Y2goKCkgPT4ge30pO1xuICAgIHJldHVybiBydW47XG59XG5cbndpbmRvdy5SdW5lc3RvbmVCYXNlID0gUnVuZXN0b25lQmFzZTtcbiIsIi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuLy8gU3R1ZHlDbHVlcyBjaGF0IHdpZGdldFxuLy9cbi8vIEEgZmxvYXRpbmcgY2hhdCBidXR0b24gZm9yIGNvdXJzZXMgd2l0aCB0aGUgYGBzdHVkeUNsdWVzYGAgY291cnNlIGF0dHJpYnV0ZS5cbi8vIFF1ZXJpZXMgZ28gdG8gdGhlIGFzc2lnbm1lbnQgc2VydmVyLCB3aGljaCByZWxheXMgdGhlbSB0byBTdHVkeUNsdWVzOyB0aGVcbi8vIG1hcmtkb3duIGFuc3dlciBpcyByZW5kZXJlZCB3aXRoIGBgbWFya2VkYGAgYW5kIGl0cyByZWZlcmVuY2Uga2V5cyBhcmVcbi8vIHJlcGxhY2VkIHdpdGggdGhlIGNvbnRlbnQgVVJMcyBTdHVkeUNsdWVzIHNlbmRzIGJhY2suXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbmltcG9ydCBSdW5lc3RvbmVCYXNlIGZyb20gXCIuL3J1bmVzdG9uZWJhc2UuanNcIjtcbmltcG9ydCB7IG1hcmtlZCB9IGZyb20gXCJtYXJrZWRcIjtcblxuY29uc3QgU1RVRFlDTFVFU19DU1MgPSBgXG4gICAgICAgICNzdHVkeWNsdWVzLWZhYiB7XG4gICAgICAgICAgICBwb3NpdGlvbjogZml4ZWQ7XG4gICAgICAgICAgICByaWdodDogMjRweDtcbiAgICAgICAgICAgIGJvdHRvbTogMjRweDtcbiAgICAgICAgICAgIHotaW5kZXg6IDk5OTk7XG4gICAgICAgICAgICBib3JkZXI6IG5vbmU7XG4gICAgICAgICAgICBib3JkZXItcmFkaXVzOiA5OTk5cHg7XG4gICAgICAgICAgICBwYWRkaW5nOiAxMnB4IDE4cHg7XG4gICAgICAgICAgICBmb250LXNpemU6IDE0cHg7XG4gICAgICAgICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgICAgY29sb3I6ICNmZmY7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjMjU2M2ViO1xuICAgICAgICAgICAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG4gICAgICAgIH1cblxuICAgICAgICAjc3R1ZHljbHVlcy1jaGF0IHtcbiAgICAgICAgICAgIHBvc2l0aW9uOiBmaXhlZDtcbiAgICAgICAgICAgIHJpZ2h0OiAyNHB4O1xuICAgICAgICAgICAgYm90dG9tOiA3OHB4O1xuICAgICAgICAgICAgei1pbmRleDogOTk5OTtcbiAgICAgICAgICAgIHdpZHRoOiBtaW4oNDIwcHgsIGNhbGMoMTAwdncgLSAzMnB4KSk7XG4gICAgICAgICAgICBoZWlnaHQ6IG1pbig1MjBweCwgY2FsYygxMDB2aCAtIDEyMHB4KSk7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjZmZmO1xuICAgICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2QxZDVkYjtcbiAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gICAgICAgICAgICBib3gtc2hhZG93OiAwIDE0cHggMzZweCByZ2JhKDAsIDAsIDAsIDAuMjUpO1xuICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICAgICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICB9XG5cbiAgICAgICAgI3N0dWR5Y2x1ZXMtY2hhdC5vcGVuIHtcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIH1cblxuICAgICAgICAuc3R1ZHljbHVlcy1oZWFkZXIge1xuICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgICAgICAgICBwYWRkaW5nOiAxMHB4IDEycHg7XG4gICAgICAgICAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2U1ZTdlYjtcbiAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjZjlmYWZiO1xuICAgICAgICB9XG5cbiAgICAgICAgLnN0dWR5Y2x1ZXMtY2xvc2Uge1xuICAgICAgICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgICAgICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgICAgICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgICAgICAgICBmb250LXNpemU6IDE2cHg7XG4gICAgICAgICAgICBsaW5lLWhlaWdodDogMTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zdHVkeWNsdWVzLWNvYWNoLXRvZ2dsZSB7XG4gICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgICAgIGdhcDogNnB4O1xuICAgICAgICAgICAgZm9udC1zaXplOiAxMnB4O1xuICAgICAgICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICAgICAgICAgIGNvbG9yOiAjNGI1NTYzO1xuICAgICAgICB9XG5cbiAgICAgICAgLnN0dWR5Y2x1ZXMtY29hY2gtdG9nZ2xlIGlucHV0W3R5cGU9XCJjaGVja2JveFwiXSB7XG4gICAgICAgICAgICBhcHBlYXJhbmNlOiBub25lO1xuICAgICAgICAgICAgLXdlYmtpdC1hcHBlYXJhbmNlOiBub25lO1xuICAgICAgICAgICAgd2lkdGg6IDMycHg7XG4gICAgICAgICAgICBoZWlnaHQ6IDE4cHg7XG4gICAgICAgICAgICBib3JkZXItcmFkaXVzOiA5OTk5cHg7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjZDFkNWRiO1xuICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgICAgICAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAwLjJzO1xuICAgICAgICAgICAgZmxleC1zaHJpbms6IDA7XG4gICAgICAgIH1cblxuICAgICAgICAuc3R1ZHljbHVlcy1jb2FjaC10b2dnbGUgaW5wdXRbdHlwZT1cImNoZWNrYm94XCJdOjphZnRlciB7XG4gICAgICAgICAgICBjb250ZW50OiBcIlwiO1xuICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgdG9wOiAycHg7XG4gICAgICAgICAgICBsZWZ0OiAycHg7XG4gICAgICAgICAgICB3aWR0aDogMTRweDtcbiAgICAgICAgICAgIGhlaWdodDogMTRweDtcbiAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICAgICAgICAgIGJhY2tncm91bmQ6ICNmZmY7XG4gICAgICAgICAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4ycztcbiAgICAgICAgfVxuXG4gICAgICAgIC5zdHVkeWNsdWVzLWNvYWNoLXRvZ2dsZSBpbnB1dFt0eXBlPVwiY2hlY2tib3hcIl06Y2hlY2tlZCB7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjMjU2M2ViO1xuICAgICAgICB9XG5cbiAgICAgICAgLnN0dWR5Y2x1ZXMtY29hY2gtdG9nZ2xlIGlucHV0W3R5cGU9XCJjaGVja2JveFwiXTpjaGVja2VkOjphZnRlciB7XG4gICAgICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoMTRweCk7XG4gICAgICAgIH1cblxuICAgICAgICAuc3R1ZHljbHVlcy1tZXNzYWdlcyB7XG4gICAgICAgICAgICBmbGV4OiAxO1xuICAgICAgICAgICAgb3ZlcmZsb3cteTogYXV0bztcbiAgICAgICAgICAgIHBhZGRpbmc6IDEycHg7XG4gICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgICAgIGdhcDogMTBweDtcbiAgICAgICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWJhY2tncm91bmQpO1xuICAgICAgICAgICAgY29sb3I6IHZhcigtLWJvZHlGb250KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5zdHVkeWNsdWVzLW1lc3NhZ2Uge1xuICAgICAgICAgICAgbWF4LXdpZHRoOiA4NSU7XG4gICAgICAgICAgICBwYWRkaW5nOiAxMHB4IDEycHg7XG4gICAgICAgICAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICAgICAgICAgICAgd2hpdGUtc3BhY2U6IHByZS13cmFwO1xuICAgICAgICAgICAgd29yZC1icmVhazogYnJlYWstd29yZDtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAxLjQ7XG4gICAgICAgIH1cblxuICAgICAgICAuc3R1ZHljbHVlcy1tZXNzYWdlLnVzZXIge1xuICAgICAgICAgICAgbWFyZ2luLWxlZnQ6IGF1dG87XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jb21wb25lbnRCZ0NvbG9yKTtcbiAgICAgICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNiZmRiZmU7XG4gICAgICAgICAgICBjb2xvcjogdmFyKC0tYm9keUZvbnQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLnN0dWR5Y2x1ZXMtbWVzc2FnZS5hc3Npc3RhbnQge1xuICAgICAgICAgICAgbWFyZ2luLXJpZ2h0OiBhdXRvO1xuICAgICAgICAgICAgYmFja2dyb3VuZDogdmFyKC0tYmFja2dyb3VuZCk7XG4gICAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ncmF5VG9XaGl0ZSk7XG4gICAgICAgICAgICBjb2xvcjogdmFyKC0tYm9keUZvbnQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLnN0dWR5Y2x1ZXMtbWVzc2FnZS5zdHVkeWNsdWVzLWxvYWRpbmcge1xuICAgICAgICAgICAgY29sb3I6IHZhcigtLWJvZHlGb250KTtcbiAgICAgICAgICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICAgICAgfVxuXG4gICAgICAgIC5zdHVkeWNsdWVzLXNwaW5uZXIge1xuICAgICAgICAgICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgZ2FwOiA0cHg7XG4gICAgICAgIH1cblxuICAgICAgICAuc3R1ZHljbHVlcy1zcGlubmVyLWRvdCB7XG4gICAgICAgICAgICB3aWR0aDogNnB4O1xuICAgICAgICAgICAgaGVpZ2h0OiA2cHg7XG4gICAgICAgICAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjNmI3MjgwO1xuICAgICAgICAgICAgb3BhY2l0eTogMC4zNTtcbiAgICAgICAgICAgIGFuaW1hdGlvbjogc3R1ZHljbHVlcy1kb3QtcHVsc2UgMXMgaW5maW5pdGUgZWFzZS1pbi1vdXQ7XG4gICAgICAgIH1cblxuICAgICAgICAuc3R1ZHljbHVlcy1zcGlubmVyLWRvdDpudGgtY2hpbGQoMikge1xuICAgICAgICAgICAgYW5pbWF0aW9uLWRlbGF5OiAwLjE1cztcbiAgICAgICAgfVxuXG4gICAgICAgIC5zdHVkeWNsdWVzLXNwaW5uZXItZG90Om50aC1jaGlsZCgzKSB7XG4gICAgICAgICAgICBhbmltYXRpb24tZGVsYXk6IDAuM3M7XG4gICAgICAgIH1cblxuICAgICAgICBAa2V5ZnJhbWVzIHN0dWR5Y2x1ZXMtZG90LXB1bHNlIHtcbiAgICAgICAgICAgIDAlLFxuICAgICAgICAgICAgODAlLFxuICAgICAgICAgICAgMTAwJSB7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMC4zNTtcbiAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IHNjYWxlKDEpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgNDAlIHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAxO1xuICAgICAgICAgICAgICAgIHRyYW5zZm9ybTogc2NhbGUoMS4yKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC5zdHVkeWNsdWVzLWlucHV0YmFyIHtcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICBnYXA6IDhweDtcbiAgICAgICAgICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgICAgICAgICBib3JkZXItdG9wOiAxcHggc29saWQgI2U1ZTdlYjtcbiAgICAgICAgICAgIGJhY2tncm91bmQ6ICNmZmY7XG4gICAgICAgIH1cblxuICAgICAgICAuc3R1ZHljbHVlcy1pbnB1dGJhciBpbnB1dCB7XG4gICAgICAgICAgICBmbGV4OiAxO1xuICAgICAgICAgICAgbWluLXdpZHRoOiAwO1xuICAgICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2QxZDVkYjtcbiAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICAgICAgICAgIHBhZGRpbmc6IDhweCAxMHB4O1xuICAgICAgICAgICAgZm9udC1zaXplOiAxNHB4O1xuICAgICAgICB9XG5cbiAgICAgICAgLnN0dWR5Y2x1ZXMtaW5wdXRiYXIgYnV0dG9uIHtcbiAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICAgICAgICAgIHBhZGRpbmc6IDhweCAxMnB4O1xuICAgICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgICAgY29sb3I6ICNmZmY7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjMjU2M2ViO1xuICAgICAgICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgICAgfVxuYDtcblxuY29uc3QgU1RVRFlDTFVFU19DSEFUX0hUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdHVkeWNsdWVzLWhlYWRlclwiPlxuICAgICAgICAgICAgPHNwYW4+U3R1ZHlDbHVlczwvc3Bhbj5cbiAgICAgICAgICAgIDxsYWJlbCBjbGFzcz1cInN0dWR5Y2x1ZXMtY29hY2gtdG9nZ2xlXCI+XG4gICAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGlkPVwic3R1ZHljbHVlcy1jb2FjaC1tb2RlXCIgY2hlY2tlZCAvPlxuICAgICAgICAgICAgICAgIENvYWNoIE1vZGVcbiAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic3R1ZHljbHVlcy1jbG9zZVwiIGFyaWEtbGFiZWw9XCJDbG9zZSBjaGF0XCI+4pyVPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3R1ZHljbHVlcy1tZXNzYWdlc1wiPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3R1ZHljbHVlcy1pbnB1dGJhclwiPlxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJ0ZXh0XCIgcGxhY2Vob2xkZXI9XCJBc2sgYSBxdWVzdGlvbiBhYm91dCB0aGlzIGNvdXJzZS4uLlwiIC8+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIj5TZW5kPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuYDtcblxuY29uc3QgTE9BRElOR19IVE1MID1cbiAgICAnVGhpbmtpbmcgPHNwYW4gY2xhc3M9XCJzdHVkeWNsdWVzLXNwaW5uZXJcIj48c3BhbiBjbGFzcz1cInN0dWR5Y2x1ZXMtc3Bpbm5lci1kb3RcIj48L3NwYW4+PHNwYW4gY2xhc3M9XCJzdHVkeWNsdWVzLXNwaW5uZXItZG90XCI+PC9zcGFuPjxzcGFuIGNsYXNzPVwic3R1ZHljbHVlcy1zcGlubmVyLWRvdFwiPjwvc3Bhbj48L3NwYW4+JztcblxuLy8gLTEgdW50aWwgU3R1ZHlDbHVlcyBhc3NpZ25zIGEgY29udmVyc2F0aW9uOyB0aGUgZmlyc3QgcXVlcnkgb2YgYVxuLy8gY29udmVyc2F0aW9uIGlzIHByZWZpeGVkIHdpdGggdGhlIHNlY3Rpb24gdGhlIHJlYWRlciBpcyBvbi5cbmxldCBzdHVkeUNsdWVzQ29udmVyc2F0aW9uSWQgPSAtMTtcblxuLy8gT25seSB1c2VkIHRvIGxvZyBxdWVyaWVzIGFuZCByZXNwb25zZXMuIENyZWF0ZWQgb24gZmlyc3QgdXNlIHNvIHBhZ2VzXG4vLyB3aXRob3V0IHRoZSB3aWRnZXQgZG9uJ3QgZ2V0IGEgc3RyYXkgZW50cnkgaW4gd2luZG93LmFsbENvbXBvbmVudHMuXG5sZXQgbG9nZ2VyID0gbnVsbDtcbmZ1bmN0aW9uIGxvZ1N0dWR5Q2x1ZXNFdmVudChldmVudEluZm8pIHtcbiAgICBpZiAoIWxvZ2dlcikgbG9nZ2VyID0gbmV3IFJ1bmVzdG9uZUJhc2UoKTtcbiAgICBsb2dnZXIubG9nQm9va0V2ZW50KGV2ZW50SW5mbyk7XG59XG5cbmZ1bmN0aW9uIGFwcGVuZFN0dWR5Q2x1ZXNNZXNzYWdlKG1lc3NhZ2VzRWwsIHJvbGUsIHRleHQsIGlzSHRtbCA9IGZhbHNlKSB7XG4gICAgY29uc3QgYnViYmxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICBidWJibGUuY2xhc3NOYW1lID0gYHN0dWR5Y2x1ZXMtbWVzc2FnZSAke3JvbGV9YDtcbiAgICBpZiAoaXNIdG1sKSB7XG4gICAgICAgIGJ1YmJsZS5pbm5lckhUTUwgPSB0ZXh0O1xuICAgIH0gZWxzZSB7XG4gICAgICAgIGJ1YmJsZS50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgfVxuICAgIG1lc3NhZ2VzRWwuYXBwZW5kQ2hpbGQoYnViYmxlKTtcbiAgICBtZXNzYWdlc0VsLnNjcm9sbFRvcCA9IG1lc3NhZ2VzRWwuc2Nyb2xsSGVpZ2h0O1xufVxuXG4vKiogXCI8bnVtYmVyPiA8dGl0bGU+XCIgb2YgdGhlIHNlY3Rpb24gb24gdGhpcyBwYWdlLCBvciBcIlwiIGlmIHRoZXJlIGlzIG5vbmUuICovXG5mdW5jdGlvbiBjdXJyZW50U2VjdGlvbkluZm8oKSB7XG4gICAgaWYgKFxuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiYm9keS5wcmV0ZXh0XCIpICYmXG4gICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJzZWN0aW9uLnNlY3Rpb25cIilcbiAgICApIHtcbiAgICAgICAgbGV0IHNlY3Rpb24gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwic2VjdGlvbi5zZWN0aW9uXCIpO1xuICAgICAgICBsZXQgc2VjdGlvblRpdGxlID0gc2VjdGlvbi5xdWVyeVNlbGVjdG9yKFwic3Bhbi50aXRsZVwiKS5pbm5lclRleHQ7XG4gICAgICAgIGxldCBzZWN0aW9uTnVtYmVyID0gc2VjdGlvbi5xdWVyeVNlbGVjdG9yKFwic3Bhbi5jb2RlbnVtYmVyXCIpLmlubmVyVGV4dDtcbiAgICAgICAgcmV0dXJuIGAke3NlY3Rpb25OdW1iZXJ9ICR7c2VjdGlvblRpdGxlfWA7XG4gICAgfVxuICAgIGxldCBzZWN0aW9uU3BhbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJzcGFuLnNlY3Rpb24tbnVtYmVyXCIpO1xuICAgIGlmIChzZWN0aW9uU3Bhbikge1xuICAgICAgICByZXR1cm4gc2VjdGlvblNwYW4ucGFyZW50RWxlbWVudC5pbm5lclRleHQudHJpbSgpO1xuICAgIH1cbiAgICByZXR1cm4gXCJcIjtcbn1cblxuLyoqXG4gKiBUdXJuIFN0dWR5Q2x1ZXMnIG1hcmtkb3duIGludG8gSFRNTCwgcG9pbnRpbmcgYGBbdGV4dF0oa2V5KWBgIGxpbmtzIGF0IHRoZVxuICogcmVmZXJlbmNlIFVSTHMgaXQgc2VudCBhbmQgb3BlbmluZyBldmVyeSBsaW5rIGluIGEgbmV3IHRhYi5cbiAqL1xuZnVuY3Rpb24gcmVuZGVyU3R1ZHlDbHVlc1Jlc3BvbnNlKG1hcmtkb3duUmVzcG9uc2UpIHtcbiAgICBjb25zdCB0ZW1wRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICB0ZW1wRGl2LmlubmVySFRNTCA9IG1hcmtlZC5wYXJzZShtYXJrZG93blJlc3BvbnNlKTtcbiAgICB0ZW1wRGl2LnF1ZXJ5U2VsZWN0b3JBbGwoXCJhXCIpLmZvckVhY2goKGEpID0+IHtcbiAgICAgICAgYS5zZXRBdHRyaWJ1dGUoXCJ0YXJnZXRcIiwgXCJfYmxhbmtcIik7XG4gICAgfSk7XG4gICAgcmV0dXJuIHRlbXBEaXYuaW5uZXJIVE1MO1xufVxuXG5hc3luYyBmdW5jdGlvbiBmZXRjaFN0dWR5Q2x1ZXNBbnN3ZXIocXVlcnksIGNvYWNoTW9kZSkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goYC9hc3NpZ25tZW50L3N0dWRlbnQvc3R1ZHljbHVlc19xdWVyeWAsIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgICBxdWVyeSxcbiAgICAgICAgICAgIGNvbnZlcnNhdGlvbl9pZDogc3R1ZHlDbHVlc0NvbnZlcnNhdGlvbklkLFxuICAgICAgICAgICAgY29hY2hNb2RlLFxuICAgICAgICB9KSxcbiAgICB9KTtcbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgUmVxdWVzdCBmYWlsZWQgd2l0aCBzdGF0dXMgJHtyZXNwb25zZS5zdGF0dXN9YCk7XG4gICAgfVxuICAgIGNvbnN0IHBheWxvYWQgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgY29uc3QgZGV0YWlsID0gcGF5bG9hZD8uZGV0YWlsIHx8IHt9O1xuICAgIGNvbnN0IHN0dWR5Y2x1ZXNSZXNwb25zZSA9IGRldGFpbD8ucmVzcG9uc2UgfHwge307XG4gICAgY29uc3QgbGxtUmVzcG9uc2UgPSBzdHVkeWNsdWVzUmVzcG9uc2U/LmxsbV9yZXNwb25zZTtcbiAgICBjb25zdCByZWZlcmVuY2VzID0gc3R1ZHljbHVlc1Jlc3BvbnNlPy5yZWZlcmVuY2VzIHx8IHt9O1xuXG4gICAgaWYgKHR5cGVvZiBkZXRhaWwuY29udmVyc2F0aW9uX2lkID09PSBcIm51bWJlclwiKSB7XG4gICAgICAgIHN0dWR5Q2x1ZXNDb252ZXJzYXRpb25JZCA9IGRldGFpbC5jb252ZXJzYXRpb25faWQ7XG4gICAgfVxuXG4gICAgcmV0dXJuIChsbG1SZXNwb25zZSB8fCBcIk5vIHJlc3BvbnNlIGF2YWlsYWJsZSBmcm9tIFN0dWR5Q2x1ZXMuXCIpLnJlcGxhY2UoXG4gICAgICAgIC9cXFsoW15cXF1dKylcXF1cXCgoW14pXSspXFwpL2csXG4gICAgICAgIChtYXRjaCwgdGV4dCwga2V5KSA9PiB7XG4gICAgICAgICAgICBjb25zdCB1cmwgPSByZWZlcmVuY2VzW2tleV0/LmNvbnRlbnRfdXJsO1xuICAgICAgICAgICAgcmV0dXJuIHVybCA/IGBbJHt0ZXh0fV0oJHt1cmx9KWAgOiBtYXRjaDtcbiAgICAgICAgfSxcbiAgICApO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVTdHVkeUNsdWVzV2lkZ2V0KCkge1xuICAgIGlmIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInN0dWR5Y2x1ZXMtZmFiXCIpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzdHlsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKTtcbiAgICBzdHlsZS50ZXh0Q29udGVudCA9IFNUVURZQ0xVRVNfQ1NTO1xuICAgIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoc3R5bGUpO1xuXG4gICAgY29uc3QgYnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKTtcbiAgICBidXR0b24uaWQgPSBcInN0dWR5Y2x1ZXMtZmFiXCI7XG4gICAgYnV0dG9uLnRleHRDb250ZW50ID0gXCJTdHVkeUNsdWVzIENoYXRcIjtcblxuICAgIGNvbnN0IGNoYXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIGNoYXQuaWQgPSBcInN0dWR5Y2x1ZXMtY2hhdFwiO1xuICAgIGNoYXQuaW5uZXJIVE1MID0gU1RVRFlDTFVFU19DSEFUX0hUTUw7XG5cbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGJ1dHRvbik7XG4gICAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChjaGF0KTtcblxuICAgIGNvbnN0IGNsb3NlQnRuID0gY2hhdC5xdWVyeVNlbGVjdG9yKFwiLnN0dWR5Y2x1ZXMtY2xvc2VcIik7XG4gICAgY29uc3QgbWVzc2FnZXNFbCA9IGNoYXQucXVlcnlTZWxlY3RvcihcIi5zdHVkeWNsdWVzLW1lc3NhZ2VzXCIpO1xuICAgIGNvbnN0IGlucHV0RWwgPSBjaGF0LnF1ZXJ5U2VsZWN0b3IoXCIuc3R1ZHljbHVlcy1pbnB1dGJhciBpbnB1dFwiKTtcbiAgICBjb25zdCBzZW5kQnRuID0gY2hhdC5xdWVyeVNlbGVjdG9yKFwiLnN0dWR5Y2x1ZXMtaW5wdXRiYXIgYnV0dG9uXCIpO1xuICAgIGNvbnN0IGNvYWNoVG9nZ2xlID0gY2hhdC5xdWVyeVNlbGVjdG9yKFwiI3N0dWR5Y2x1ZXMtY29hY2gtbW9kZVwiKTtcblxuICAgIGxldCBjb2FjaE1vZGUgPSBjb2FjaFRvZ2dsZS5jaGVja2VkO1xuICAgIGNvYWNoVG9nZ2xlLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgKCkgPT4ge1xuICAgICAgICBjb2FjaE1vZGUgPSBjb2FjaFRvZ2dsZS5jaGVja2VkO1xuICAgIH0pO1xuXG4gICAgY29uc3QgdG9nZ2xlQ2hhdCA9ICgpID0+IHtcbiAgICAgICAgY2hhdC5jbGFzc0xpc3QudG9nZ2xlKFwib3BlblwiKTtcbiAgICAgICAgaWYgKGNoYXQuY2xhc3NMaXN0LmNvbnRhaW5zKFwib3BlblwiKSkge1xuICAgICAgICAgICAgaW5wdXRFbC5mb2N1cygpO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIGNvbnN0IHNlbmRNZXNzYWdlID0gYXN5bmMgKCkgPT4ge1xuICAgICAgICBsZXQgcXVlcnkgPSBpbnB1dEVsLnZhbHVlLnRyaW0oKTtcbiAgICAgICAgaWYgKCFxdWVyeSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHNlY3Rpb25JbmZvID0gY3VycmVudFNlY3Rpb25JbmZvKCk7XG4gICAgICAgIGlmIChzdHVkeUNsdWVzQ29udmVyc2F0aW9uSWQgPT09IC0xICYmIHNlY3Rpb25JbmZvKSB7XG4gICAgICAgICAgICBxdWVyeSA9IGBSZWdhcmRpbmcgc2VjdGlvbiBcIiR7c2VjdGlvbkluZm99XCI6ICR7cXVlcnl9YDtcbiAgICAgICAgfVxuICAgICAgICBsb2dTdHVkeUNsdWVzRXZlbnQoe1xuICAgICAgICAgICAgZXZlbnQ6IFwic3R1ZHljbHVlc19xdWVyeVwiLFxuICAgICAgICAgICAgYWN0OiBgcXVlcnk6ICR7cXVlcnl9YCxcbiAgICAgICAgICAgIGRpdl9pZDogYCR7c2VjdGlvbkluZm99YCxcbiAgICAgICAgfSk7XG4gICAgICAgIGFwcGVuZFN0dWR5Q2x1ZXNNZXNzYWdlKG1lc3NhZ2VzRWwsIFwidXNlclwiLCBxdWVyeSk7IC8vIHRvZG86IG1ha2UgdGhpcyBjb25kaXRpb25hbCBvbiBiZWluZyBhIGJvb2sgcGFnZSBhbmQgb24gdGhlIGJvb2sgYmVpbmcgb25lIG9mIHRoZSBzdXBwb3J0ZWQgYm9va3NcbiAgICAgICAgaW5wdXRFbC52YWx1ZSA9IFwiXCI7XG4gICAgICAgIHNlbmRCdG4uZGlzYWJsZWQgPSB0cnVlO1xuXG4gICAgICAgIGNvbnN0IGxvYWRpbmdCdWJibGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICBsb2FkaW5nQnViYmxlLmNsYXNzTmFtZSA9XG4gICAgICAgICAgICBcInN0dWR5Y2x1ZXMtbWVzc2FnZSBhc3Npc3RhbnQgc3R1ZHljbHVlcy1sb2FkaW5nXCI7XG4gICAgICAgIGxvYWRpbmdCdWJibGUuaW5uZXJIVE1MID0gTE9BRElOR19IVE1MO1xuICAgICAgICBtZXNzYWdlc0VsLmFwcGVuZENoaWxkKGxvYWRpbmdCdWJibGUpO1xuICAgICAgICBtZXNzYWdlc0VsLnNjcm9sbFRvcCA9IG1lc3NhZ2VzRWwuc2Nyb2xsSGVpZ2h0O1xuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCBtYXJrZG93blJlc3BvbnNlID0gYXdhaXQgZmV0Y2hTdHVkeUNsdWVzQW5zd2VyKFxuICAgICAgICAgICAgICAgIHF1ZXJ5LFxuICAgICAgICAgICAgICAgIGNvYWNoTW9kZSxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBhcHBlbmRTdHVkeUNsdWVzTWVzc2FnZShcbiAgICAgICAgICAgICAgICBtZXNzYWdlc0VsLFxuICAgICAgICAgICAgICAgIFwiYXNzaXN0YW50XCIsXG4gICAgICAgICAgICAgICAgcmVuZGVyU3R1ZHlDbHVlc1Jlc3BvbnNlKG1hcmtkb3duUmVzcG9uc2UpLFxuICAgICAgICAgICAgICAgIHRydWUsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgbG9nU3R1ZHlDbHVlc0V2ZW50KHtcbiAgICAgICAgICAgICAgICBldmVudDogXCJzdHVkeWNsdWVzX3Jlc3BvbnNlXCIsXG4gICAgICAgICAgICAgICAgYWN0OiBgY29hY2g6JHtjb2FjaE1vZGV9OnJlc3BvbnNlOiR7bWFya2Rvd25SZXNwb25zZS5zdWJzdHJpbmcoMCwgNTEyKX1gLFxuICAgICAgICAgICAgICAgIGRpdl9pZDogYCR7c2VjdGlvbkluZm99YCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIGFwcGVuZFN0dWR5Q2x1ZXNNZXNzYWdlKFxuICAgICAgICAgICAgICAgIG1lc3NhZ2VzRWwsXG4gICAgICAgICAgICAgICAgXCJhc3Npc3RhbnRcIixcbiAgICAgICAgICAgICAgICBcIlNvcnJ5LCBTdHVkeUNsdWVzIGlzIHVuYXZhaWxhYmxlIHJpZ2h0IG5vdy4gUGxlYXNlIHRyeSBhZ2Fpbi5cIixcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKFwiU3R1ZHlDbHVlcyBjaGF0IGVycm9yOlwiLCBlcnIpO1xuICAgICAgICB9IGZpbmFsbHkge1xuICAgICAgICAgICAgbG9hZGluZ0J1YmJsZS5yZW1vdmUoKTtcbiAgICAgICAgICAgIHNlbmRCdG4uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIGlucHV0RWwuZm9jdXMoKTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBidXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIHRvZ2dsZUNoYXQpO1xuICAgIGNsb3NlQnRuLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCB0b2dnbGVDaGF0KTtcbiAgICBzZW5kQnRuLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBzZW5kTWVzc2FnZSk7XG4gICAgaW5wdXRFbC5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCAoZXZ0KSA9PiB7XG4gICAgICAgIGlmIChldnQua2V5ID09PSBcIkVudGVyXCIpIHtcbiAgICAgICAgICAgIGV2dC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgc2VuZE1lc3NhZ2UoKTtcbiAgICAgICAgfVxuICAgIH0pO1xufVxuXG5mdW5jdGlvbiBzaG91bGRTaG93U3R1ZHlDbHVlc1dpZGdldCgpIHtcbiAgICBpZiAoIShcbiAgICAgICAgbG9jYXRpb24ucGF0aG5hbWUuaW5jbHVkZXMoXCIvbnMvYm9va3MvXCIpIHx8XG4gICAgICAgIGxvY2F0aW9uLnBhdGhuYW1lLmluY2x1ZGVzKFwiZG9Bc3NpZ25tZW50XCIpXG4gICAgKSkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiBlQm9va0NvbmZpZy5jb3Vyc2VfYXR0cnM/LnN0dWR5Q2x1ZXMgPT09IFwiVHJ1ZVwiO1xufVxuXG4vKipcbiAqIEFkZCB0aGUgd2lkZ2V0IG9uIGJvb2sgYW5kIGFzc2lnbm1lbnQgcGFnZXMgb2YgY291cnNlcyB0aGF0IGhhdmUgdGhlXG4gKiBgYHN0dWR5Q2x1ZXNgYCBjb3Vyc2UgYXR0cmlidXRlIHNldC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1heWJlQWRkU3R1ZHlDbHVlc1dpZGdldCgpIHtcbiAgICBpZiAoc2hvdWxkU2hvd1N0dWR5Q2x1ZXNXaWRnZXQoKSkge1xuICAgICAgICBjcmVhdGVTdHVkeUNsdWVzV2lkZ2V0KCk7XG4gICAgfVxufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIGdldFN3aXRjaCgpIHtcbiAgICBjb25zdCB0b2dnbGVTd2l0Y2ggPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgICAnLnRoZW1lLXN3aXRjaCBpbnB1dFt0eXBlPVwiY2hlY2tib3hcIl0nLFxuICAgICk7XG4gICAgY29uc3QgY3VycmVudFRoZW1lID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJ0aGVtZVwiKVxuICAgICAgICA/IGxvY2FsU3RvcmFnZS5nZXRJdGVtKFwidGhlbWVcIilcbiAgICAgICAgOiBudWxsO1xuXG4gICAgaWYgKGN1cnJlbnRUaGVtZSkge1xuICAgICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc2V0QXR0cmlidXRlKFwiZGF0YS10aGVtZVwiLCBjdXJyZW50VGhlbWUpO1xuXG4gICAgICAgIGlmIChjdXJyZW50VGhlbWUgPT09IFwiZGFya1wiKSB7XG4gICAgICAgICAgICB0b2dnbGVTd2l0Y2guY2hlY2tlZCA9IHRydWU7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzd2l0Y2hUaGVtZSgpIHtcbiAgICB2YXIgY2hlY2tCb3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNoZWNrYm94XCIpO1xuICAgIGlmIChjaGVja0JveC5jaGVja2VkID09IHRydWUpIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZShcImRhdGEtdGhlbWVcIiwgXCJkYXJrXCIpO1xuICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcInRoZW1lXCIsIFwiZGFya1wiKTsgLy9hZGQgdGhpc1xuICAgIH0gZWxzZSB7XG4gICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJkYXRhLXRoZW1lXCIsIFwibGlnaHRcIik7XG4gICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFwidGhlbWVcIiwgXCJsaWdodFwiKTsgLy9hZGQgdGhpc1xuICAgIH1cbn1cbiIsIi8qIFBhZ2UtY29tcGxldGlvbiB0cmFja2luZzogdGhlIFwiTWFyayBhcyBDb21wbGV0ZWRcIiBidXR0b24sIHRoZSBsYXN0LXBhZ2VcbiAqIGJvb2ttYXJrLCBhbmQgdGhlIHRhYmxlLW9mLWNvbnRlbnRzIHByb2dyZXNzIGRlY29yYXRpb25zLiAoVGhlIGZpbGUgbmFtZVxuICogaXMgaGlzdG9yaWNhbC4pICovXG5cblwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBvdXRlcldpZHRoLCBhbmltYXRlIH0gZnJvbSBcIi4vZG9tdXRpbC5qc1wiO1xuaW1wb3J0IHsgaXNTdWJjaGFwdGVyUGFnZSB9IGZyb20gXCIuL3BhZ2UtcHJvZ3Jlc3MuanNcIjtcbmltcG9ydCBcIi4uL2Nzcy91c2VyLWhpZ2hsaWdodHMuY3NzXCI7XG5cbi8qXG4gKiBHRVQgYSBzZXJ2ZXIgZW5kcG9pbnQgdGhhdCBhbnN3ZXJzIGVpdGhlciBKU09OIG9yIHRoZSBsaXRlcmFsIHN0cmluZ1xuICogXCJOb25lXCIuIFJldHVybnMgdGhlIHBhcnNlZCBKU09OIG9yIG51bGwuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGZldGNoSnNvbih1cmwsIHBhcmFtcykge1xuICAgIGxldCBmdWxsVXJsID0gcGFyYW1zID8gYCR7dXJsfT8ke25ldyBVUkxTZWFyY2hQYXJhbXMocGFyYW1zKX1gIDogdXJsO1xuICAgIHRyeSB7XG4gICAgICAgIGxldCByZXNwb25zZSA9IGF3YWl0IGZldGNoKGZ1bGxVcmwpO1xuICAgICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIlJlcXVlc3QgRmFpbGVkIGZvciBcIiArIGZ1bGxVcmwpO1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHRleHQgPSBhd2FpdCByZXNwb25zZS50ZXh0KCk7XG4gICAgICAgIGlmICh0ZXh0ID09IFwiTm9uZVwiIHx8IHRleHQgPT09IFwiXCIpIHtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBKU09OLnBhcnNlKHRleHQpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmxvZyhcIlJlcXVlc3QgRmFpbGVkIGZvciBcIiArIGZ1bGxVcmwpO1xuICAgICAgICBjb25zb2xlLmxvZyhlcnIpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGdldENvbXBsZXRpb25zKCkge1xuICAgIC8vIEdldCB0aGUgY29tcGxldGlvbiBzdGF0dXNcbiAgICB2YXIgY3VycmVudFBhdGhuYW1lID0gd2luZG93LmxvY2F0aW9uLnBhdGhuYW1lO1xuICAgIGlmIChjdXJyZW50UGF0aG5hbWUuaW5kZXhPZihcIj9cIikgIT09IC0xKSB7XG4gICAgICAgIGN1cnJlbnRQYXRobmFtZSA9IGN1cnJlbnRQYXRobmFtZS5zdWJzdHJpbmcoXG4gICAgICAgICAgICAwLFxuICAgICAgICAgICAgY3VycmVudFBhdGhuYW1lLmxhc3RJbmRleE9mKFwiP1wiKSxcbiAgICAgICAgKTtcbiAgICB9XG4gICAgdmFyIGRhdGEgPSBhd2FpdCBmZXRjaEpzb24oXG4gICAgICAgIGAke2VCb29rQ29uZmlnLm5ld19zZXJ2ZXJfcHJlZml4fS9sb2dnZXIvZ2V0Q29tcGxldGlvblN0YXR1c2AsXG4gICAgICAgIHtcbiAgICAgICAgICAgIGxhc3RQYWdlVXJsOiBjdXJyZW50UGF0aG5hbWUsXG4gICAgICAgICAgICBpc1B0eEJvb2s6IGlzUHJlVGVYdCgpLFxuICAgICAgICB9LFxuICAgICk7XG4gICAgaWYgKGRhdGEpIHtcbiAgICAgICAgdmFyIGNvbXBsZXRpb25EYXRhID0gZGF0YS5kZXRhaWw7XG4gICAgICAgIHZhciBjb21wbGV0aW9uQ2xhc3MsIGNvbXBsZXRpb25Nc2c7XG4gICAgICAgIGlmIChjb21wbGV0aW9uRGF0YVswXS5jb21wbGV0aW9uU3RhdHVzID09IDEpIHtcbiAgICAgICAgICAgIGNvbXBsZXRpb25DbGFzcyA9IFwiYnV0dG9uQ29uZmlybUNvbXBsZXRpb25cIjtcbiAgICAgICAgICAgIGNvbXBsZXRpb25Nc2cgPVxuICAgICAgICAgICAgICAgIFwiPGkgY2xhc3M9J2dseXBoaWNvbiBnbHlwaGljb24tb2snPjwvaT4gQ29tcGxldGVkLiBXZWxsIERvbmUhXCI7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb21wbGV0aW9uQ2xhc3MgPSBcImJ1dHRvbkFza0NvbXBsZXRpb25cIjtcbiAgICAgICAgICAgIGNvbXBsZXRpb25Nc2cgPSBcIk1hcmsgYXMgQ29tcGxldGVkXCI7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHNjcCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjc2Nwcm9ncmVzc2NvbnRhaW5lclwiKTtcbiAgICAgICAgaWYgKHNjcCkge1xuICAgICAgICAgICAgc2NwLmNsYXNzTGlzdC5hZGQoXCJwdHgtcnVuZXN0b25lLWNvbnRhaW5lclwiKTtcbiAgICAgICAgICAgIHNjcC5pbnNlcnRBZGphY2VudEhUTUwoXG4gICAgICAgICAgICAgICAgXCJiZWZvcmVlbmRcIixcbiAgICAgICAgICAgICAgICAnPGRpdiBzdHlsZT1cInRleHQtYWxpZ246Y2VudGVyXCI+PGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tbGcgJyArXG4gICAgICAgICAgICAgICAgICAgIGNvbXBsZXRpb25DbGFzcyArXG4gICAgICAgICAgICAgICAgICAgICdcIiBpZD1cImNvbXBsZXRpb25CdXR0b25cIj4nICtcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGlvbk1zZyArXG4gICAgICAgICAgICAgICAgICAgIFwiPC9idXR0b24+PC9kaXY+XCIsXG4gICAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgfVxufVxuXG5mdW5jdGlvbiBzaG93TGFzdFBvc2l0aW9uQmFubmVyKCkge1xuICAgIHZhciBsYXN0UG9zaXRpb25WYWwgPSBnZXRVcmxWYXIoXCJsYXN0UG9zaXRpb25cIik7XG4gICAgaWYgKGxhc3RQb3NpdGlvblZhbCAhPT0gbnVsbCkge1xuICAgICAgICBkb2N1bWVudC5ib2R5Lmluc2VydEFkamFjZW50SFRNTChcbiAgICAgICAgICAgIFwiYmVmb3JlZW5kXCIsXG4gICAgICAgICAgICAnPGltZyBzcmM9XCIuLi9fc3RhdGljL2xhc3QtcG9pbnQucG5nXCIgc3R5bGU9XCJwb3NpdGlvbjphYnNvbHV0ZTsgcGFkZGluZy10b3A6NTVweDsgbGVmdDogMTBweDsgdG9wOiAnICtcbiAgICAgICAgICAgICAgICBwYXJzZUludChsYXN0UG9zaXRpb25WYWwpICtcbiAgICAgICAgICAgICAgICAncHg7XCIvPicsXG4gICAgICAgICk7XG4gICAgICAgIHdpbmRvdy5zY3JvbGxUbyh7XG4gICAgICAgICAgICB0b3A6IHBhcnNlSW50KGxhc3RQb3NpdGlvblZhbCksXG4gICAgICAgICAgICBiZWhhdmlvcjogXCJzbW9vdGhcIixcbiAgICAgICAgfSk7XG4gICAgfVxufVxuXG5mdW5jdGlvbiBhZGROYXZpZ2F0aW9uQW5kQ29tcGxldGlvbkJ1dHRvbnMoKSB7XG4gICAgdmFyIGNvbXBsZXRpb25CdXR0b24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbXBsZXRpb25CdXR0b25cIik7XG4gICAgdmFyIG5hdkxpbmtCZ1JpZ2h0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJuYXZMaW5rQmdSaWdodFwiKTtcbiAgICB2YXIgbmF2TGlua0JnTGVmdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibmF2TGlua0JnTGVmdFwiKTtcbiAgICB2YXIgcmVsYXRpb25zTmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVsYXRpb25zLW5leHRcIik7XG4gICAgdmFyIG5hdkxpbmtCZ1JpZ2h0SGlkZGVuUG9zaXRpb24gPSBuYXZMaW5rQmdSaWdodFxuICAgICAgICA/IC1vdXRlcldpZHRoKG5hdkxpbmtCZ1JpZ2h0KSAtIDVcbiAgICAgICAgOiAtNTtcbiAgICB2YXIgbmF2TGlua0JnUmlnaHRIYWxmT3BlbjtcbiAgICB2YXIgbmF2TGlua0JnUmlnaHRGdWxsT3BlbiA9IDA7XG5cbiAgICBpZiAoY29tcGxldGlvbkJ1dHRvbj8uY2xhc3NMaXN0LmNvbnRhaW5zKFwiYnV0dG9uQXNrQ29tcGxldGlvblwiKSkge1xuICAgICAgICBuYXZMaW5rQmdSaWdodEhhbGZPcGVuID0gbmF2TGlua0JnUmlnaHRIaWRkZW5Qb3NpdGlvbiArIDcwO1xuICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIGNvbXBsZXRpb25CdXR0b24/LmNsYXNzTGlzdC5jb250YWlucyhcImJ1dHRvbkNvbmZpcm1Db21wbGV0aW9uXCIpXG4gICAgKSB7XG4gICAgICAgIG5hdkxpbmtCZ1JpZ2h0SGFsZk9wZW4gPSAwO1xuICAgIH1cbiAgICB2YXIgcmVsYXRpb25zTmV4dEljb25Jbml0aWFsUG9zaXRpb24gPSByZWxhdGlvbnNOZXh0XG4gICAgICAgID8gZ2V0Q29tcHV0ZWRTdHlsZShyZWxhdGlvbnNOZXh0KS5yaWdodFxuICAgICAgICA6IFwiMHB4XCI7XG4gICAgdmFyIHJlbGF0aW9uc05leHRJY29uTmV3UG9zaXRpb24gPSAtKG5hdkxpbmtCZ1JpZ2h0SGlkZGVuUG9zaXRpb24gKyAzNSk7XG5cbiAgICBpZiAobmF2TGlua0JnUmlnaHQpIHtcbiAgICAgICAgbmF2TGlua0JnUmlnaHQuc3R5bGUucmlnaHQgPSBuYXZMaW5rQmdSaWdodEhpZGRlblBvc2l0aW9uICsgXCJweFwiO1xuICAgICAgICBuYXZMaW5rQmdSaWdodC5zdHlsZS5kaXNwbGF5ID0gXCJcIjtcbiAgICAgICAgdmFyIG5hdkJnU2hvd24gPSBmYWxzZTtcbiAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJzY3JvbGxcIiwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgIHdpbmRvdy5zY3JvbGxZICsgd2luZG93LmlubmVySGVpZ2h0ID49XG4gICAgICAgICAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNjcm9sbEhlaWdodFxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgYW5pbWF0ZShcbiAgICAgICAgICAgICAgICAgICAgbmF2TGlua0JnUmlnaHQsXG4gICAgICAgICAgICAgICAgICAgIHsgcmlnaHQ6IG5hdkxpbmtCZ1JpZ2h0SGFsZk9wZW4gfSxcbiAgICAgICAgICAgICAgICAgICAgeyBkdXJhdGlvbjogMjAwIH0sXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICBpZiAobmF2TGlua0JnTGVmdCkge1xuICAgICAgICAgICAgICAgICAgICBhbmltYXRlKG5hdkxpbmtCZ0xlZnQsIHsgbGVmdDogMCB9LCB7IGR1cmF0aW9uOiAyMDAgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAgICAgcmVsYXRpb25zTmV4dCAmJlxuICAgICAgICAgICAgICAgICAgICBjb21wbGV0aW9uQnV0dG9uPy5jbGFzc0xpc3QuY29udGFpbnMoXG4gICAgICAgICAgICAgICAgICAgICAgICBcImJ1dHRvbkNvbmZpcm1Db21wbGV0aW9uXCIsXG4gICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbWF0ZShcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlbGF0aW9uc05leHQsXG4gICAgICAgICAgICAgICAgICAgICAgICB7IHJpZ2h0OiByZWxhdGlvbnNOZXh0SWNvbk5ld1Bvc2l0aW9uIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICB7IGR1cmF0aW9uOiAyMDAgfSxcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbmF2QmdTaG93biA9IHRydWU7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKG5hdkJnU2hvd24pIHtcbiAgICAgICAgICAgICAgICBhbmltYXRlKFxuICAgICAgICAgICAgICAgICAgICBuYXZMaW5rQmdSaWdodCxcbiAgICAgICAgICAgICAgICAgICAgeyByaWdodDogbmF2TGlua0JnUmlnaHRIaWRkZW5Qb3NpdGlvbiB9LFxuICAgICAgICAgICAgICAgICAgICB7IGR1cmF0aW9uOiAyMDAgfSxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIGlmIChuYXZMaW5rQmdMZWZ0KSB7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1hdGUobmF2TGlua0JnTGVmdCwgeyBsZWZ0OiAtNjUgfSwgeyBkdXJhdGlvbjogMjAwIH0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAocmVsYXRpb25zTmV4dCkge1xuICAgICAgICAgICAgICAgICAgICBhbmltYXRlKHJlbGF0aW9uc05leHQsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJpZ2h0OiByZWxhdGlvbnNOZXh0SWNvbkluaXRpYWxQb3NpdGlvbixcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIG5hdkJnU2hvd24gPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdmFyIGNvbXBsZXRpb25GbGFnID0gMDtcbiAgICBpZiAoY29tcGxldGlvbkJ1dHRvbj8uY2xhc3NMaXN0LmNvbnRhaW5zKFwiYnV0dG9uQXNrQ29tcGxldGlvblwiKSkge1xuICAgICAgICBjb21wbGV0aW9uRmxhZyA9IDA7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgY29tcGxldGlvbkZsYWcgPSAxO1xuICAgIH1cbiAgICAvLyBNYWtlIHN1cmUgd2UgbWFyayB0aGlzIHBhZ2UgYXMgdmlzaXRlZCByZWdhcmRsZXNzIG9mIGhvdyBmbGFrZXlcbiAgICAvLyB0aGUgb251bmxvYWQgaGFuZGxlcnMgYmVjb21lLlxuICAgIHByb2Nlc3NQYWdlU3RhdGUoY29tcGxldGlvbkZsYWcsIHRydWUsIGZhbHNlLCBmYWxzZSk7XG4gICAgY29tcGxldGlvbkJ1dHRvbj8uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIG1hcmtpbmdDb21wbGV0ZSA9IGZhbHNlO1xuICAgICAgICB2YXIgbWFya2luZ0luY29tcGxldGUgPSBmYWxzZTtcbiAgICAgICAgaWYgKGNvbXBsZXRpb25CdXR0b24uY2xhc3NMaXN0LmNvbnRhaW5zKFwiYnV0dG9uQXNrQ29tcGxldGlvblwiKSkge1xuICAgICAgICAgICAgY29tcGxldGlvbkJ1dHRvbi5jbGFzc0xpc3QucmVtb3ZlKFwiYnV0dG9uQXNrQ29tcGxldGlvblwiKTtcbiAgICAgICAgICAgIGNvbXBsZXRpb25CdXR0b24uY2xhc3NMaXN0LmFkZChcImJ1dHRvbkNvbmZpcm1Db21wbGV0aW9uXCIpO1xuICAgICAgICAgICAgY29tcGxldGlvbkJ1dHRvbi5pbm5lckhUTUwgPVxuICAgICAgICAgICAgICAgIFwiPGkgY2xhc3M9J2dseXBoaWNvbiBnbHlwaGljb24tb2snPjwvaT4gQ29tcGxldGVkLiBXZWxsIERvbmUhXCI7XG4gICAgICAgICAgICBpZiAobmF2TGlua0JnUmlnaHQpIHtcbiAgICAgICAgICAgICAgICBhbmltYXRlKG5hdkxpbmtCZ1JpZ2h0LCB7IHJpZ2h0OiBuYXZMaW5rQmdSaWdodEZ1bGxPcGVuIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHJlbGF0aW9uc05leHQpIHtcbiAgICAgICAgICAgICAgICBhbmltYXRlKHJlbGF0aW9uc05leHQsIHtcbiAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IHJlbGF0aW9uc05leHRJY29uTmV3UG9zaXRpb24sXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBuYXZMaW5rQmdSaWdodEhhbGZPcGVuID0gMDtcbiAgICAgICAgICAgIGNvbXBsZXRpb25GbGFnID0gMTtcbiAgICAgICAgICAgIG1hcmtpbmdDb21wbGV0ZSA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgICAgICBjb21wbGV0aW9uQnV0dG9uLmNsYXNzTGlzdC5jb250YWlucyhcImJ1dHRvbkNvbmZpcm1Db21wbGV0aW9uXCIpXG4gICAgICAgICkge1xuICAgICAgICAgICAgY29tcGxldGlvbkJ1dHRvbi5jbGFzc0xpc3QucmVtb3ZlKFwiYnV0dG9uQ29uZmlybUNvbXBsZXRpb25cIik7XG4gICAgICAgICAgICBjb21wbGV0aW9uQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJidXR0b25Bc2tDb21wbGV0aW9uXCIpO1xuICAgICAgICAgICAgY29tcGxldGlvbkJ1dHRvbi5pbm5lckhUTUwgPSBcIk1hcmsgYXMgQ29tcGxldGVkXCI7XG4gICAgICAgICAgICBuYXZMaW5rQmdSaWdodEhhbGZPcGVuID0gbmF2TGlua0JnUmlnaHRIaWRkZW5Qb3NpdGlvbiArIDcwO1xuICAgICAgICAgICAgaWYgKG5hdkxpbmtCZ1JpZ2h0KSB7XG4gICAgICAgICAgICAgICAgYW5pbWF0ZShuYXZMaW5rQmdSaWdodCwgeyByaWdodDogbmF2TGlua0JnUmlnaHRIYWxmT3BlbiB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChyZWxhdGlvbnNOZXh0KSB7XG4gICAgICAgICAgICAgICAgYW5pbWF0ZShyZWxhdGlvbnNOZXh0LCB7XG4gICAgICAgICAgICAgICAgICAgIHJpZ2h0OiByZWxhdGlvbnNOZXh0SWNvbkluaXRpYWxQb3NpdGlvbixcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbXBsZXRpb25GbGFnID0gMDtcbiAgICAgICAgICAgIG1hcmtpbmdJbmNvbXBsZXRlID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICBwcm9jZXNzUGFnZVN0YXRlKFxuICAgICAgICAgICAgY29tcGxldGlvbkZsYWcsXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAgIG1hcmtpbmdDb21wbGV0ZSxcbiAgICAgICAgICAgIG1hcmtpbmdJbmNvbXBsZXRlLFxuICAgICAgICApO1xuICAgIH0pO1xufVxuXG4vLyBfIGRlY29yYXRlVGFibGVPZkNvbnRlbnRzXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5hc3luYyBmdW5jdGlvbiBkZWNvcmF0ZVRhYmxlT2ZDb250ZW50cygpIHtcbiAgICBpZiAoXG4gICAgICAgIHdpbmRvdy5sb2NhdGlvbi5ocmVmLnRvTG93ZXJDYXNlKCkuaW5kZXhPZihcInRvYy5odG1sXCIpICE9IC0xIHx8XG4gICAgICAgIHdpbmRvdy5sb2NhdGlvbi5ocmVmLnRvTG93ZXJDYXNlKCkuaW5kZXhPZihcImluZGV4Lmh0bWxcIikgIT0gLTEgfHxcbiAgICAgICAgd2luZG93LmxvY2F0aW9uLmhyZWYudG9Mb3dlckNhc2UoKS5pbmRleE9mKFwiZnJvbnRtYXR0ZXJcIikgIT0gLTFcbiAgICApIHtcbiAgICAgICAgaWYgKCFpc1ByZVRlWHQoKSkge1xuICAgICAgICAgICAgbGV0IGRhdGEgPSBhd2FpdCBmZXRjaEpzb24oXG4gICAgICAgICAgICAgICAgYCR7ZUJvb2tDb25maWcubmV3X3NlcnZlcl9wcmVmaXh9L2xvZ2dlci9nZXRBbGxDb21wbGV0aW9uU3RhdHVzYCxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBpZiAoZGF0YSkge1xuICAgICAgICAgICAgICAgIGxldCBzdWJDaGFwdGVyTGlzdCA9IGRhdGEuZGV0YWlsO1xuICAgICAgICAgICAgICAgIGxldCBhbGxTdWJDaGFwdGVyVVJMcyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICAgICAgICAgICAgICAgIFwiI21haW4tY29udGVudCBkaXYgbGkgYVwiLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgZm9yIChsZXQgaXRlbSBvZiBzdWJDaGFwdGVyTGlzdCkge1xuICAgICAgICAgICAgICAgICAgICBmb3IgKHZhciBzID0gMDsgcyA8IGFsbFN1YkNoYXB0ZXJVUkxzLmxlbmd0aDsgcysrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYWxsU3ViQ2hhcHRlclVSTHNbc10uaHJlZi5pbmRleE9mKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpdGVtLmNoYXB0ZXJOYW1lICsgXCIvXCIgKyBpdGVtLnN1YkNoYXB0ZXJOYW1lLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICkgIT0gLTFcbiAgICAgICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpdGVtLmNvbXBsZXRpb25TdGF0dXMgPT0gMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWNvcmF0ZVRvY0VudHJ5KFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWxsU3ViQ2hhcHRlclVSTHNbc10ucGFyZW50RWxlbWVudCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiY29tcGxldGVkXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcImluZm9UZXh0Q29tcGxldGVkXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIi0gQ29tcGxldGVkIHRoaXMgdG9waWMgb24gXCIgKyBpdGVtLmVuZERhdGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChpdGVtLmNvbXBsZXRpb25TdGF0dXMgPT0gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWNvcmF0ZVRvY0VudHJ5KFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWxsU3ViQ2hhcHRlclVSTHNbc10ucGFyZW50RWxlbWVudCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiYWN0aXZlXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcImluZm9UZXh0QWN0aXZlXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIkxhc3QgcmVhZCB0aGlzIHRvcGljIG9uIFwiICsgaXRlbS5lbmREYXRlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBsZXQgbGFzdFBhZ2UgPSBhd2FpdCBmZXRjaEpzb24oXG4gICAgICAgICAgICBgJHtlQm9va0NvbmZpZy5uZXdfc2VydmVyX3ByZWZpeH0vbG9nZ2VyL2dldGxhc3RwYWdlYCxcbiAgICAgICAgICAgIHsgY291cnNlOiBlQm9va0NvbmZpZy5jb3Vyc2UgfSxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKGxhc3RQYWdlKSB7XG4gICAgICAgICAgICBsZXQgbGFzdFBhZ2VEYXRhID0gbGFzdFBhZ2UuZGV0YWlsO1xuICAgICAgICAgICAgaWYgKGxhc3RQYWdlRGF0YS5sYXN0UGFnZUNoYXB0ZXIgIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIGxldCBjb250aW51ZVJlYWRpbmcgPVxuICAgICAgICAgICAgICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbnRpbnVlLXJlYWRpbmdcIik7XG4gICAgICAgICAgICAgICAgaWYgKGNvbnRpbnVlUmVhZGluZykge1xuICAgICAgICAgICAgICAgICAgICBjb250aW51ZVJlYWRpbmcuc3R5bGUuZGlzcGxheSA9IFwiXCI7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlUmVhZGluZy5pbm5lckhUTUwgPVxuICAgICAgICAgICAgICAgICAgICAgICAgJzxkaXYgaWQ9XCJqdW1wLXRvLWNoYXB0ZXJcIiBjbGFzcz1cImFsZXJ0IGFsZXJ0LWluZm9cIiA+PHN0cm9uZz5Zb3Ugd2VyZSBMYXN0IFJlYWRpbmc6PC9zdHJvbmc+ICcgK1xuICAgICAgICAgICAgICAgICAgICAgICAgbGFzdFBhZ2VEYXRhLmxhc3RQYWdlQ2hhcHRlciArXG4gICAgICAgICAgICAgICAgICAgICAgICAobGFzdFBhZ2VEYXRhLmxhc3RQYWdlU3ViY2hhcHRlclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gXCIgJmd0OyBcIiArIGxhc3RQYWdlRGF0YS5sYXN0UGFnZVN1YmNoYXB0ZXJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IFwiXCIpICtcbiAgICAgICAgICAgICAgICAgICAgICAgICcgPGEgaHJlZj1cIicgK1xuICAgICAgICAgICAgICAgICAgICAgICAgbGFzdFBhZ2VEYXRhLmxhc3RQYWdlVXJsICtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiP2xhc3RQb3NpdGlvbj1cIiArXG4gICAgICAgICAgICAgICAgICAgICAgICBsYXN0UGFnZURhdGEubGFzdFBhZ2VTY3JvbGxMb2NhdGlvbiArXG4gICAgICAgICAgICAgICAgICAgICAgICAnXCI+Q29udGludWUgUmVhZGluZzwvYT48L2Rpdj4nO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn1cblxuLypcbiAqIEFkZCBhIHN0YXR1cyBjbGFzcyBhbmQgYSBob3Zlci1yZXZlYWxlZCBkYXRlIGFubm90YXRpb24gdG8gb25lIGVudHJ5IGluXG4gKiB0aGUgdGFibGUgb2YgY29udGVudHMuXG4gKi9cbmZ1bmN0aW9uIGRlY29yYXRlVG9jRW50cnkoZW50cnksIGVudHJ5Q2xhc3MsIGluZm9DbGFzcywgaW5mb1RleHQpIHtcbiAgICBlbnRyeS5jbGFzc0xpc3QuYWRkKGVudHJ5Q2xhc3MpO1xuICAgIGxldCBpbmZvID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gICAgaW5mby5jbGFzc05hbWUgPSBpbmZvQ2xhc3M7XG4gICAgaW5mby50ZXh0Q29udGVudCA9IGluZm9UZXh0O1xuICAgIGVudHJ5LmFwcGVuZENoaWxkKGluZm8pO1xuICAgIGxldCBsaW5rID0gZW50cnkuY2hpbGRyZW5bMF07XG4gICAgaWYgKGxpbmsgJiYgbGluayAhPT0gaW5mbykge1xuICAgICAgICBsaW5rLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWVudGVyXCIsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIGluZm8uc3R5bGUuZGlzcGxheSA9IFwiXCI7XG4gICAgICAgIH0pO1xuICAgICAgICBsaW5rLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWxlYXZlXCIsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIGluZm8uc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgICAgICB9KTtcbiAgICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGVuYWJsZUNvbXBsZXRpb25zKCkge1xuICAgIC8vIFRoZSBjb21wbGV0aW9uIGJ1dHRvbiBtdXN0IGV4aXN0IGJlZm9yZSB0aGUgbmF2aWdhdGlvbiBsb2dpYyBsb29rc1xuICAgIC8vIGZvciBpdCAodGhlIGpRdWVyeSB2ZXJzaW9uIHVzZWQgYSBzeW5jaHJvbm91cyByZXF1ZXN0IGhlcmUpLlxuICAgIC8vIE9ubHkgc3ViY2hhcHRlcnMgaGF2ZSBwcm9ncmVzcyB0byBmZXRjaCBvciByZWNvcmQ7IHRoZSB0YWJsZSBvZlxuICAgIC8vIGNvbnRlbnRzIGRlY29yYXRpb25zIGJlbG93IGJlbG9uZyB0byBwYWdlcyB0aGF0IGFyZSBub3QuXG4gICAgY29uc3Qgc3ViY2hhcHRlclBhZ2UgPSBpc1N1YmNoYXB0ZXJQYWdlKCk7XG4gICAgaWYgKHN1YmNoYXB0ZXJQYWdlKSB7XG4gICAgICAgIGF3YWl0IGdldENvbXBsZXRpb25zKCk7XG4gICAgfVxuICAgIHNob3dMYXN0UG9zaXRpb25CYW5uZXIoKTtcbiAgICBpZiAoc3ViY2hhcHRlclBhZ2UpIHtcbiAgICAgICAgYWRkTmF2aWdhdGlvbkFuZENvbXBsZXRpb25CdXR0b25zKCk7XG4gICAgfVxuICAgIGF3YWl0IGRlY29yYXRlVGFibGVPZkNvbnRlbnRzKCk7XG59XG5cbi8vIGNhbGwgZW5hYmxlIHVzZXIgaGlnaGxpZ2h0cyBhZnRlciBsb2dpblxuZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInJ1bmVzdG9uZTpsb2dpblwiLCBlbmFibGVDb21wbGV0aW9ucyk7XG5cbmZ1bmN0aW9uIGlzUHJlVGVYdCgpIHtcbiAgICBsZXQgcHR4TWFya2VyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcImJvZHkucHJldGV4dFwiKTtcbiAgICBpZiAocHR4TWFya2VyKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG59XG4vLyBfIHByb2Nlc3NQYWdlU3RhdGVcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbmFzeW5jIGZ1bmN0aW9uIHByb2Nlc3NQYWdlU3RhdGUoXG4gICAgY29tcGxldGlvbkZsYWcsXG4gICAgcGFnZUxvYWQsXG4gICAgbWFya2luZ0NvbXBsZXRlLFxuICAgIG1hcmtpbmdJbmNvbXBsZXRlLFxuKSB7XG4gICAgLypMb2cgbGFzdCBwYWdlIHZpc2l0ZWQqL1xuICAgIHZhciBjdXJyZW50UGF0aG5hbWUgPSB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWU7XG4gICAgaWYgKGN1cnJlbnRQYXRobmFtZS5pbmRleE9mKFwiP1wiKSAhPT0gLTEpIHtcbiAgICAgICAgY3VycmVudFBhdGhuYW1lID0gY3VycmVudFBhdGhuYW1lLnN1YnN0cmluZyhcbiAgICAgICAgICAgIDAsXG4gICAgICAgICAgICBjdXJyZW50UGF0aG5hbWUubGFzdEluZGV4T2YoXCI/XCIpLFxuICAgICAgICApO1xuICAgIH1cbiAgICAvLyBJcyB0aGlzIGEgcHR4IGJvb2s/XG4gICAgbGV0IGlzUHR4Qm9vayA9IGlzUHJlVGVYdCgpO1xuICAgIHZhciBkYXRhID0ge1xuICAgICAgICBsYXN0UGFnZVVybDogY3VycmVudFBhdGhuYW1lLFxuICAgICAgICBsYXN0UGFnZVNjcm9sbExvY2F0aW9uOiBNYXRoLnJvdW5kKHdpbmRvdy5zY3JvbGxZKSxcbiAgICAgICAgY29tcGxldGlvbkZsYWc6IGNvbXBsZXRpb25GbGFnLFxuICAgICAgICBwYWdlTG9hZDogcGFnZUxvYWQsXG4gICAgICAgIG1hcmtpbmdDb21wbGV0ZTogbWFya2luZ0NvbXBsZXRlLFxuICAgICAgICBtYXJraW5nSW5jb21wbGV0ZTogbWFya2luZ0luY29tcGxldGUsXG4gICAgICAgIGNvdXJzZTogZUJvb2tDb25maWcuY291cnNlLFxuICAgICAgICBpc1B0eEJvb2s6IGlzUHR4Qm9vayxcbiAgICB9O1xuICAgIGxldCB1cmwgPSBgJHtlQm9va0NvbmZpZy5uZXdfc2VydmVyX3ByZWZpeH0vbG9nZ2VyL3VwZGF0ZWxhc3RwYWdlYDtcbiAgICB0cnkge1xuICAgICAgICBhd2FpdCBmZXRjaCh1cmwsIHtcbiAgICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiIH0sXG4gICAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShkYXRhKSxcbiAgICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiUmVxdWVzdCBGYWlsZWQgZm9yIFwiICsgdXJsKTtcbiAgICAgICAgY29uc29sZS5sb2coZXJyKTtcbiAgICB9XG59XG5cbmZ1bmN0aW9uIGdldFVybFZhcihuYW1lKSB7XG4gICAgcmV0dXJuIG5ldyBVUkxTZWFyY2hQYXJhbXMod2luZG93LmxvY2F0aW9uLnNlYXJjaCkuZ2V0KG5hbWUpO1xufVxuIiwiLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBUaGUgdXNlciAoXCJidXN0XCIpIG1lbnUgaW4gdGhlIFByZVRlWHQgbmF2YmFyXG4vL1xuLy8gQ291cnNlIG5hbWVcbi8vIC0tLS0tLVxuLy8gQ291cnNlIEhvbWVcbi8vIEFzc2lnbm1lbnRzXG4vLyBQZWVyIEluc3RydWN0aW9uIChTdHVkZW50KSAob25seSBpZiB0aGUgY291cnNlIGhhcyBhIHBlZXIgYXNzaWdubWVudClcbi8vIFByb2dyZXNzXG4vLyAtLS0tLS1cbi8vIEluc3RydWN0b3IgRGFzaGJvYXJkXG4vLyBQZWVyIEluc3RydWN0aW9uIChJbnN0cnVjdG9yKVxuLy8gQXV0aG9yIERhc2hib2FyZCAob3B0aW9uYWwpXG4vLyBFZGl0b3IgRGFzaGJvYXJkIChvcHRpb25hbClcbi8vIFJlcXVlc3QgSW52b2ljZVxuLy8gLS0tLS0tXG4vLyBDaGFuZ2UgQ291cnNlXG4vLyBQcm9maWxlXG4vLyBMb2cgT3V0XG4vLyAtLS0tLS1cbi8vIFByb2JsZW0gUmVwb3J0XG4vL1xuLy8gVGhlIGJvb2sgc3VwcGxpZXMgYW4gaXRlbSB0ZW1wbGF0ZSwgYSBzZXBhcmF0b3IgdGVtcGxhdGUgYW5kIHRoZSBhcmVhIHRvXG4vLyBmaWxsOyB3ZSBhc3N1bWUgb25seSB0aGF0IHRoZSBpdGVtIHRlbXBsYXRlIGNvbnRhaW5zIGFuIDxhPi5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuaW1wb3J0IHsgcnNQZXJzaXN0Q29uc29sZUxvZyB9IGZyb20gXCIuL2NvbnNvbGUtY2FwdHVyZS5qc1wiO1xuXG5mdW5jdGlvbiBtYWtlTGluayhpdGVtVGVtcGxhdGUsIHVybCwgdGl0bGUsIGljb24gPSBudWxsLCBhcmlhTGFiZWwgPSBudWxsKSB7XG4gICAgLy8gQWxsIHdlIHNob3VsZCBhc3N1bWUgYWJvdXQgdGhlIGl0ZW0gdGVtcGxhdGUgaXMgdGhhdCBpdCBoYXMgYW4gYW5jaG9yIGVsZW1lbnRcbiAgICBjb25zdCBsaW5rID0gaXRlbVRlbXBsYXRlLmNvbnRlbnQuY2xvbmVOb2RlKHRydWUpO1xuICAgIGNvbnN0IGxpbmtBbmNob3IgPSBsaW5rLnF1ZXJ5U2VsZWN0b3IoXCJhXCIpO1xuICAgIGlmICh1cmwpIHtcbiAgICAgICAgbGlua0FuY2hvci5ocmVmID0gdXJsO1xuICAgIH1cbiAgICBsaW5rQW5jaG9yLmlubmVyVGV4dCA9IFwiXCI7XG4gICAgY29uc3QgY29udGVudFNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgICBjb250ZW50U3Bhbi5zdHlsZS5kaXNwbGF5ID0gXCJpbmxpbmUtZmxleFwiO1xuICAgIGNvbnRlbnRTcGFuLnN0eWxlLmFsaWduSXRlbXMgPSBcImNlbnRlclwiO1xuICAgIGNvbnRlbnRTcGFuLnN0eWxlLmdhcCA9IFwiMC4zNXJlbVwiO1xuICAgIGNvbnN0IGljb25FbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gICAgaWNvbkVsZW1lbnQuc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpO1xuICAgIGljb25FbGVtZW50LmNsYXNzTmFtZSA9IFwibWF0ZXJpYWwtc3ltYm9scy1vdXRsaW5lZFwiO1xuICAgIGljb25FbGVtZW50LnN0eWxlLmRpc3BsYXkgPSBcImlubGluZS1mbGV4XCI7XG4gICAgaWNvbkVsZW1lbnQuc3R5bGUuYWxpZ25JdGVtcyA9IFwiY2VudGVyXCI7XG4gICAgaWNvbkVsZW1lbnQuc3R5bGUuanVzdGlmeUNvbnRlbnQgPSBcImNlbnRlclwiO1xuICAgIGljb25FbGVtZW50LnN0eWxlLndpZHRoID0gXCIxLjI1ZW1cIjtcbiAgICBpY29uRWxlbWVudC5zdHlsZS5taW5XaWR0aCA9IFwiMS4yNWVtXCI7XG4gICAgaWYgKGljb24pIHtcbiAgICAgICAgaWNvbkVsZW1lbnQuaW5uZXJUZXh0ID0gaWNvbjtcbiAgICB9IGVsc2Uge1xuICAgICAgICBpY29uRWxlbWVudC5zdHlsZS52aXNpYmlsaXR5ID0gXCJoaWRkZW5cIjtcbiAgICAgICAgaWNvbkVsZW1lbnQuaW5uZXJUZXh0ID0gXCJob21lXCI7XG4gICAgfVxuICAgIGNvbnRlbnRTcGFuLmFwcGVuZENoaWxkKGljb25FbGVtZW50KTtcbiAgICBsZXQgbGlua1RpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gICAgbGlua1RpdGxlLmlubmVyVGV4dCA9IHRpdGxlO1xuICAgIGNvbnRlbnRTcGFuLmFwcGVuZENoaWxkKGxpbmtUaXRsZSk7XG4gICAgbGlua0FuY2hvci5hcHBlbmRDaGlsZChjb250ZW50U3Bhbik7XG4gICAgaWYgKGFyaWFMYWJlbCkge1xuICAgICAgICBsaW5rQW5jaG9yLmFyaWFMYWJlbCA9IGFyaWFMYWJlbDtcbiAgICB9XG4gICAgaWYgKCF1cmwpIHtcbiAgICAgICAgY29uc3QgaW5mbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgICBpbmZvLmNsYXNzTmFtZSA9IGxpbmtBbmNob3IuY2xhc3NOYW1lO1xuICAgICAgICBpZiAodGl0bGUubGVuZ3RoID4gMzApIHtcbiAgICAgICAgICAgIGluZm8uaW5uZXJUZXh0ID0gdGl0bGUuc2xpY2UoMCwgMTIpICsgXCIuLi5cIiArIHRpdGxlLnNsaWNlKC0xNSk7XG4gICAgICAgICAgICAvLyBhZGQgaG92ZXIgdG8gc2hvdyBmdWxsIHRpdGxlXG4gICAgICAgICAgICBpbmZvLnRpdGxlID0gdGl0bGU7XG4gICAgICAgICAgICBpbmZvLnN0eWxlLmN1cnNvciA9IFwiaGVscFwiO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaW5mby5pbm5lclRleHQgPSB0aXRsZTtcbiAgICAgICAgfVxuICAgICAgICBpbmZvLnN0eWxlLmRpc3BsYXkgPSBcImZsZXhcIjtcbiAgICAgICAgaW5mby5zdHlsZS5qdXN0aWZ5Q29udGVudCA9IFwiY2VudGVyXCI7XG4gICAgICAgIGluZm8uc3R5bGUuYWxpZ25JdGVtcyA9IFwiY2VudGVyXCI7XG4gICAgICAgIGxpbmtBbmNob3IucmVwbGFjZVdpdGgoaW5mbyk7XG4gICAgfVxuICAgIC8vIHJldHVybiBlbnRpcmUgaXRlbSB0ZW1wbGF0ZSwgbm90IGp1c3QgbGlua1xuICAgIHJldHVybiBsaW5rO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRVc2VyTWVudSgpIHtcbiAgICBjb25zdCBvbGREcm9wRG93biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgIFwiLmRyb3Bkb3duLWNvbnRlbnRbZGF0YS1kZXByZWNhdGVkXVwiLFxuICAgICk7XG4gICAgaWYgKG9sZERyb3BEb3duKSBvbGREcm9wRG93bi5yZW1vdmUoKTtcblxuICAgIGNvbnN0IGl0ZW1UZW1wbGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFxuICAgICAgICBcInB0eC11c2VyLWRyb3Bkb3duLWNvbnRlbnRfaXRlbS10ZW1wbGF0ZVwiLFxuICAgICk7XG4gICAgY29uc3Qgc2VwVGVtcGxhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcbiAgICAgICAgXCJwdHgtdXNlci1kcm9wZG93bi1jb250ZW50X3NlcGFyYXRvci10ZW1wbGF0ZVwiLFxuICAgICk7XG4gICAgY29uc3QgbWVudUNvbnRlbnRBcmVhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXG4gICAgICAgIFwicHR4LXVzZXItZHJvcGRvd25fcnMtY29udGVudFwiLFxuICAgICk7XG5cbiAgICBpZiAoIWl0ZW1UZW1wbGF0ZSB8fCAhc2VwVGVtcGxhdGUgfHwgIW1lbnVDb250ZW50QXJlYSkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJNaXNzaW5nIHRlbXBsYXRlIG9yIGNvbnRlbnQgYXJlYSBmb3IgdXNlciBkcm9wZG93blwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGFkZExpbmsgPSAoLi4uYXJncykgPT5cbiAgICAgICAgbWVudUNvbnRlbnRBcmVhLmFwcGVuZENoaWxkKG1ha2VMaW5rKGl0ZW1UZW1wbGF0ZSwgLi4uYXJncykpO1xuICAgIGNvbnN0IGFkZFNlcGFyYXRvciA9ICgpID0+XG4gICAgICAgIG1lbnVDb250ZW50QXJlYS5hcHBlbmRDaGlsZChzZXBUZW1wbGF0ZS5jb250ZW50LmNsb25lTm9kZSh0cnVlKSk7XG5cbiAgICAvLyBBIGxpbmstbGVzcyBpdGVtIHNob3dzIHRoZSBjb3Vyc2UgbmFtZSwgc2hvcnRlbmVkIGlmIGl0IGlzIGxvbmcuXG4gICAgYWRkTGluayhudWxsLCBlQm9va0NvbmZpZy5jb3Vyc2UpO1xuICAgIGFkZFNlcGFyYXRvcigpO1xuXG4gICAgYWRkTGluayhcIi9ucy9jb3Vyc2UvaW5kZXhcIiwgXCJDb3Vyc2UgSG9tZVwiLCBcImhvbWVcIik7XG4gICAgYWRkTGluayhcIi9hc3NpZ25tZW50L3N0dWRlbnQvY2hvb3NlQXNzaWdubWVudFwiLCBcIkFzc2lnbm1lbnRzXCIsIFwiZWRpdFwiKTtcbiAgICAvLyBPbmx5IGNvdXJzZXMgd2l0aCBhIHBlZXIgYXNzaWdubWVudCBnZXQgdGhpcyBsaW5rLiBBIHNlcnZlciB0b28gb2xkIHRvXG4gICAgLy8gc2VuZCBoYXNQZWVyQXNzaWdubWVudHMgbGVhdmVzIGl0IHVuZGVmaW5lZCwgc28gdGhlIGxpbmsgc3RheXMuXG4gICAgaWYgKGVCb29rQ29uZmlnLmhhc1BlZXJBc3NpZ25tZW50cyAhPT0gZmFsc2UpIHtcbiAgICAgICAgYWRkTGluayhcbiAgICAgICAgICAgIFwiL2Fzc2lnbm1lbnQvcGVlci9zdHVkZW50XCIsXG4gICAgICAgICAgICBcIlBlZXIgSW5zdHJ1Y3Rpb24gKFN0dWRlbnQpXCIsXG4gICAgICAgICAgICBcImdyb3Vwc18zXCIsXG4gICAgICAgICk7XG4gICAgfVxuICAgIGFkZExpbmsoXCIvYXNzaWdubWVudC9zdHVkZW50L3N0dWRlbnRyZXBvcnRcIiwgXCJQcm9ncmVzc1wiKTtcblxuICAgIGlmIChlQm9va0NvbmZpZy5pc0luc3RydWN0b3IpIHtcbiAgICAgICAgYWRkU2VwYXJhdG9yKCk7XG4gICAgICAgIGFkZExpbmsoXCIvYWRtaW4vaW5zdHJ1Y3Rvci9tZW51XCIsIFwiSW5zdHJ1Y3RvciBEYXNoYm9hcmRcIiwgXCJzZXR0aW5nc1wiKTtcbiAgICAgICAgYWRkTGluayhcbiAgICAgICAgICAgIFwiL2Fzc2lnbm1lbnQvcGVlci9pbnN0cnVjdG9yXCIsXG4gICAgICAgICAgICBcIlBlZXIgSW5zdHJ1Y3Rpb24gKEluc3RydWN0b3IpXCIsXG4gICAgICAgICAgICBcImdyb3Vwc18zXCIsXG4gICAgICAgICk7XG4gICAgICAgIC8vIE9uIHJ1bmVzdG9uZS5hY2FkZW15IHRoZSBhdXRob3Igc2VydmVyIGlzIGl0cyBvd24gaG9zdCwgc28gdGhpcyBoYXMgdG9cbiAgICAgICAgLy8gYmUgYWJzb2x1dGUuIFNpbmdsZS1wcm94eSBkZXBsb3ltZW50cyBzZXQgYXV0aG9yU2VydmVyVXJsIHRvIC9hdXRob3IuXG4gICAgICAgIGlmIChlQm9va0NvbmZpZy5pc0F1dGhvcikge1xuICAgICAgICAgICAgY29uc3QgYXV0aG9yVXJsID1cbiAgICAgICAgICAgICAgICAoZUJvb2tDb25maWcuYXV0aG9yU2VydmVyVXJsIHx8XG4gICAgICAgICAgICAgICAgICAgIFwiaHR0cHM6Ly9hdXRob3IucnVuZXN0b25lLmFjYWRlbXkvYXV0aG9yXCIpICsgXCIvXCI7XG4gICAgICAgICAgICBhZGRMaW5rKGF1dGhvclVybCwgXCJBdXRob3IgRGFzaGJvYXJkXCIpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChlQm9va0NvbmZpZy5pc0VkaXRvcikge1xuICAgICAgICAgICAgY29uc3QgZWRpdG9yVXJsID1cbiAgICAgICAgICAgICAgICBlQm9va0NvbmZpZy5lZGl0b3JTZXJ2ZXJVcmwgfHwgXCIvYWRtaW4vZWRpdG9yL21hbmFnZV9leGVyY2lzZXNcIjtcbiAgICAgICAgICAgIGFkZExpbmsoZWRpdG9yVXJsLCBcIkVkaXRvciBEYXNoYm9hcmRcIik7XG4gICAgICAgIH1cbiAgICAgICAgYWRkTGluayhcIi9hc3NpZ25tZW50L2luc3RydWN0b3IvaW52b2ljZV9yZXF1ZXN0XCIsIFwiUmVxdWVzdCBJbnZvaWNlXCIpO1xuICAgIH1cblxuICAgIGFkZFNlcGFyYXRvcigpO1xuICAgIGFkZExpbmsoXCIvYWRtaW4vYXV0aC9teV9jb3Vyc2VzXCIsIFwiQ2hhbmdlIENvdXJzZVwiLCBcIm5ld3NzdGFuZFwiKTtcbiAgICBhZGRMaW5rKFwiL2FkbWluL2F1dGgvcHJvZmlsZVwiLCBcIlByb2ZpbGVcIik7XG4gICAgYWRkTGluayhcIi9hZG1pbi9hdXRoL2xvZ291dFwiLCBcIkxvZyBPdXRcIik7XG4gICAgYWRkU2VwYXJhdG9yKCk7XG5cbiAgICBjb25zdCBwcm9ibGVtUmVwb3J0TGluayA9IG1ha2VMaW5rKFxuICAgICAgICBpdGVtVGVtcGxhdGUsXG4gICAgICAgIFwiL2FkbWluL3Byb2JsZW0vcmVwb3J0XCIsXG4gICAgICAgIFwiUHJvYmxlbSBSZXBvcnRcIixcbiAgICAgICAgXCJidWdfcmVwb3J0XCIsXG4gICAgKTtcbiAgICAvLyBUaGUgbG9nIGlzIGFscmVhZHkgcGVyc2lzdGVkIGNvbnRpbnVvdXNseTsgZmx1c2ggbm93IHNvIG5vdGhpbmcgaW4gdGhlXG4gICAgLy8gZGVib3VuY2Ugd2luZG93IGlzIGxvc3QuXG4gICAgY29uc3QgcHJvYmxlbVJlcG9ydEFuY2hvciA9IHByb2JsZW1SZXBvcnRMaW5rLnF1ZXJ5U2VsZWN0b3IoXCJhXCIpO1xuICAgIGlmIChwcm9ibGVtUmVwb3J0QW5jaG9yKSB7XG4gICAgICAgIHByb2JsZW1SZXBvcnRBbmNob3IuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIHJzUGVyc2lzdENvbnNvbGVMb2cpO1xuICAgIH1cbiAgICBtZW51Q29udGVudEFyZWEuYXBwZW5kQ2hpbGQocHJvYmxlbVJlcG9ydExpbmspO1xufVxuIiwiLy8gKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcbi8vIHxkb2NuYW1lfCAtIEEgZnJhbWV3b3JrIGFsbG93aW5nIGEgUnVuZXN0b25lIGNvbXBvbmVudCB0byBsb2FkIG9ubHkgdGhlIEpTIGl0IG5lZWRzXG4vLyAqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKlxuLy8gVGhlIEphdmFTY3JpcHQgcmVxdWlyZWQgYnkgYWxsIFJ1bmVzdG9uZSBjb21wb25lbnRzIGlzIHF1aXRlIGxhcmdlIGFuZCByZXN1bHRzIGluIHNsb3cgcGFnZSBsb2Fkcy4gVGhpcyBhcHByb2FjaCBlbmFibGVzIGEgUnVuZXN0b25lIGNvbXBvbmVudCB0byBsb2FkIG9ubHkgdGhlIEphdmFTY3JpcHQgaXQgbmVlZHMsIHJhdGhlciB0aGFuIGxvYWRpbmcgSmF2YVNjcmlwdCBmb3IgYWxsIHRoZSBjb21wb25lbnRzIHJlZ2FyZGxlc3Mgb2Ygd2hpY2ggYXJlIGFjdHVhbGx5IHVzZWQuXG4vL1xuLy8gVG8gYWNjb21wbGlzaCB0aGlzLCB3ZWJwYWNrJ3Mgc3BsaXQtY2h1bmtzIGFiaWxpdHkgYW5hbHl6ZXMgYWxsIEpTLCBzdGFydGluZyBmcm9tIHRoaXMgZmlsZS4gVGhlIGR5bmFtaWMgaW1wb3J0cyBiZWxvdyBhcmUgdHJhbnNmb3JtZWQgYnkgd2VicGFjayBpbnRvIHRoZSBkeW5hbWljIGZldGNoZXMgb2YganVzdCB0aGUgSlMgcmVxdWlyZWQgYnkgZWFjaCBmaWxlIGFuZCBhbGwgaXRzIGRlcGVuZGVuY2llcy4gKElmIHVzaW5nIHN0YXRpYyBpbXBvcnRzLCB3ZWJwYWNrIHdpbGwgYXNzdW1lIHRoYXQgYWxsIGZpbGVzIGFyZSBhbHJlYWR5IHN0YXRpY2FsbHkgbG9hZGVkIHZpYSBzY3JpcHQgdGFncywgZGVmZWF0aW5nIHRoZSBwdXJwb3NlIG9mIHRoaXMgZnJhbWV3b3JrLilcbi8vXG4vLyBIb3dldmVyLCB0aGlzIGFwcHJvYWNoIGxlYWRzIHRvIGNvbXBsZXhpdHk6XG4vL1xuLy8gLSAgICBUaGUgYGBkYXRhLWNvbXBvbmVudGBgIGF0dHJpYnV0ZSBvZiBlYWNoIGNvbXBvbmVudCBtdXN0IGJlIGtlcHQgaW4gc3luYyB3aXRoIHRoZSBrZXlzIG9mIHRoZSBgYG1vZHVsZV9tYXBgYCBiZWxvdy5cbi8vIC0gICAgVGhlIHZhbHVlcyBpbiB0aGUgYGBtb2R1bGVfbWFwYGAgbXVzdCBiZSBrZXB0IGluIHN5bmMgd2l0aCB0aGUgSmF2YVNjcmlwdCBmaWxlcyB3aGljaCBpbXBsZW1lbnQgZWFjaCBvZiB0aGUgY29tcG9uZW50cy5cblxuLy8gU3RhdGljIGltcG9ydHNcbi8vID09PT09PT09PT09PT09XG4vLyBUaGVzZSBpbXBvcnRzIGFyZSAod2UgYXNzdW1lKSBuZWVkZWQgYnkgYWxsIHBhZ2VzLiBIb3dldmVyLCBpdCB3b3VsZCBiZSBtdWNoIGJldHRlciB0byBsb2FkIHRoZXNlIGluIHRoZSBtb2R1bGVzIHRoYXQgYWN0dWFsbHkgdXNlIHRoZW0uXG4vL1xuLy8gVGhlc2UgYXJlIHN0YXRpYyBpbXBvcnRzOyBjb2RlIGluIGBkeW5hbWljYWxseSBsb2FkZWQgY29tcG9uZW50c2BfIGRlYWxzIHdpdGggZHluYW1pYyBpbXBvcnRzLlxuLy9cbi8vIGpRdWVyeSBVSSBpcyBubyBsb25nZXIgbG9hZGVkIGdsb2JhbGx5OiB0aGUgdmVuZG9yZWQgcHl0dXRvciBidW5kbGVcbi8vIChjb2RlbGVucykgY2FycmllcyBpdHMgb3duIGpRdWVyeSwgalF1ZXJ5IFVJLCBhbmQgalF1ZXJ5IFVJIENTUywgYW5kIG5vXG4vLyBvdGhlciBjb21wb25lbnQgdXNlcyBpdC5cbi8vIGkxOG4gaXMgbm93IGhhbmRsZWQgYnkgdGhlIGRlcGVuZGVuY3ktZnJlZSBydW5lc3RvbmUvY29tbW9uL2pzL3JzaTE4bi5qcztcbi8vIHRoZSB2ZW5kb3JlZCBXaWtpbWVkaWEganF1ZXJ5LmkxOG4gcGx1Z2luIGhhcyBiZWVuIHJlbW92ZWQuXG5cbi8vIGNvbW1vbiBzdHlsZXMgY29tZSBmcm9tIGhlcmVcbmltcG9ydCBcIi4vcHR4cnMtYm9vdHN0cmFwLmxlc3NcIjtcbi8vIFNlbGYtaG9zdGVkIGljb24gZm9udCBmb3IgdGhlIGBgbWF0ZXJpYWwtc3ltYm9scy1vdXRsaW5lZGBgIHNwYW5zIHRoYXRcbi8vIGNvbXBvbmVudHMgcmVuZGVyOyB3aXRob3V0IGl0IHRoZSBpY29uIG5hbWVzIHNob3cgdXAgYXMgbGl0ZXJhbCB0ZXh0LlxuaW1wb3J0IFwiLi9ydW5lc3RvbmUvY29tbW9uL2Nzcy9tYXRlcmlhbC1zeW1ib2xzLmNzc1wiO1xuXG4vLyBNaXNjXG5pbXBvcnQgXCIuL3J1bmVzdG9uZS9jb21tb24vanMvYm9va2Z1bmNzLmpzXCI7XG5pbXBvcnQgXCIuL3J1bmVzdG9uZS9jb21tb24vanMvdXNlci1oaWdobGlnaHRzLmpzXCI7XG5pbXBvcnQgXCIuL3J1bmVzdG9uZS9jb21tb24vanMvcHJldGV4dC5qc1wiO1xuaW1wb3J0IFwiLi9ydW5lc3RvbmUvY29tbW9uL2pzL3ByZXRleHQtaWZyYW1lLXJlc2l6ZS5qc1wiO1xuXG4vLyBUaGVzZSBhcmUgb25seSBuZWVkZWQgZm9yIHRoZSBSdW5lc3RvbmUgYm9vaywgYnV0IG5vdCBpbiBhIGxpYnJhcnkgbW9kZSAoc3VjaCBhcyBwcmV0ZXh0KS4gSSB3b3VsZCBwcmVmZXIgdG8gZHluYW1pY2FsbHkgbG9hZCB0aGVtLiBIb3dldmVyLCB0aGVzZSBzY3JpcHRzIGFyZSBzbyBzbWFsbCBJIGhhdmVuJ3QgYm90aGVyZWQgdG8gZG8gc28uXG5pbXBvcnQgeyBnZXRTd2l0Y2gsIHN3aXRjaFRoZW1lIH0gZnJvbSBcIi4vcnVuZXN0b25lL2NvbW1vbi9qcy90aGVtZS5qc1wiO1xuaW1wb3J0IFwiLi9ydW5lc3RvbmUvY29tbW9uL2pzL3ByZXNlbnRlcl9tb2RlLmpzXCI7XG5pbXBvcnQgXCIuL3J1bmVzdG9uZS9jb21tb24vY3NzL3ByZXNlbnRlcl9tb2RlLmxlc3NcIjtcbmltcG9ydCB7IHJlbmRlck9uZUNvbXBvbmVudCB9IGZyb20gXCIuL3J1bmVzdG9uZS9jb21tb24vanMvcmVuZGVyQ29tcG9uZW50LmpzXCI7XG5pbXBvcnQgUnVuZXN0b25lQmFzZSBmcm9tIFwiLi9ydW5lc3RvbmUvY29tbW9uL2pzL3J1bmVzdG9uZWJhc2UuanNcIjtcbmltcG9ydCB7IFNwbGljZVdyYXBwZXIgfSBmcm9tIFwiLi9ydW5lc3RvbmUvc3BsaWNlL2pzL3NwbGljZVdyYXBwZXIudHNcIjtcblxuLy8gRHluYW1pY2FsbHkgbG9hZGVkIGNvbXBvbmVudHNcbi8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4vLyBUaGlzIHByb3ZpZGVzIGEgbGlzdCBvZiBtb2R1bGVzIHRoYXQgY29tcG9uZW50cyBjYW4gZHluYW1pY2FsbHkgaW1wb3J0LiBXZWJwYWNrIHdpbGwgY3JlYXRlIGEgbGlzdCBvZiBpbXBvcnRzIGZvciBlYWNoIGJhc2VkIG9uIGl0cyBhbmFseXNpcy5cbmNvbnN0IG1vZHVsZV9tYXAgPSB7XG4gICAgLy8gV3JhcCBlYWNoIGltcG9ydCBpbiBhIGZ1bmN0aW9uLCBzbyB0aGF0IGl0IHdvbid0IG9jY3VyIHVudGlsIHRoZSBmdW5jdGlvbiBpcyBjYWxsZWQuIFdoaWxlIHNvbWV0aGluZyBjbGVhbmVyIHdvdWxkIGJlIG5pY2UsIHdlYnBhY2sgY2FuJ3QgYW5hbHl6ZSB0aGluZ3MgbGlrZSBgYGltcG9ydChleHByZXNzaW9uKWBgLlxuICAgIC8vXG4gICAgLy8gVGhlIGtleXMgbXVzdCBtYXRjaCB0aGUgdmFsdWUgb2YgZWFjaCBjb21wb25lbnQncyBgYGRhdGEtY29tcG9uZW50YGAgYXR0cmlidXRlIC0tIHRoZSBgYHJ1bmVzdG9uZV9pbXBvcnRgYCBhbmQgYGBydW5lc3RvbmVfYXV0b19pbXBvcnRgYCBmdW5jdGlvbnMgYXNzdW1lIHRoaXMuXG4gICAgYWN0aXZlY29kZTogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvYWN0aXZlY29kZS9qcy9hY2ZhY3RvcnkuanNcIiksXG4gICAgLy8gQWx3YXlzIGltcG9ydCB0aGUgdGltZWQgdmVyc2lvbiBvZiBhIGNvbXBvbmVudCBpZiBhdmFpbGFibGUsIHNpbmNlIHRoZSB0aW1lZCBjb21wb25lbnRzIGFsc28gZGVmaW5lIHRoZSBjb21wb25lbnQncyBmYWN0b3J5IGFuZCBpbmNsdWRlIHRoZSBjb21wb25lbnQgYXMgd2VsbC4gTm90ZSB0aGF0IGBgYWNmYWN0b3J5YGAgaW1wb3J0cyB0aGUgdGltZWQgY29tcG9uZW50cyBvZiBBY3RpdmVDb2RlLCBzbyBpdCBmb2xsb3dzIHRoaXMgcGF0dGVybi5cbiAgICBjbGlja2FibGVhcmVhOiAoKSA9PlxuICAgICAgICBpbXBvcnQoXCIuL3J1bmVzdG9uZS9jbGlja2FibGVBcmVhL2pzL3RpbWVkY2xpY2thYmxlLmpzXCIpLFxuICAgIGNvZGVsZW5zOiAoKSA9PiBpbXBvcnQoXCIuL3J1bmVzdG9uZS9jb2RlbGVucy9qcy9jb2RlbGVucy5qc1wiKSxcbiAgICBkYXRhZmlsZTogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvZGF0YWZpbGUvanMvZGF0YWZpbGUuanNcIiksXG4gICAgZHJhZ25kcm9wOiAoKSA9PiBpbXBvcnQoXCIuL3J1bmVzdG9uZS9kcmFnbmRyb3AvanMvdGltZWRkbmQuanNcIiksXG4gICAgZmlsbGludGhlYmxhbms6ICgpID0+IGltcG9ydChcIi4vcnVuZXN0b25lL2ZpdGIvanMvdGltZWRmaXRiLmpzXCIpLFxuICAgIGdyb3Vwc3ViOiAoKSA9PiBpbXBvcnQoXCIuL3J1bmVzdG9uZS9ncm91cHN1Yi9qcy9ncm91cHN1Yi5qc1wiKSxcbiAgICBtYXRjaGluZzogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvbWF0Y2hpbmcvanMvbWF0Y2hpbmcuanNcIiksXG4gICAgbXVsdGlwbGVjaG9pY2U6ICgpID0+IGltcG9ydChcIi4vcnVuZXN0b25lL21jaG9pY2UvanMvdGltZWRtYy5qc1wiKSxcbiAgICBocGFyc29uczogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvaHBhcnNvbnMvanMvaHBhcnNvbnMuanNcIiksXG4gICAgcGFyc29uczogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvcGFyc29ucy9qcy90aW1lZHBhcnNvbnMuanNcIiksXG4gICAgcG9sbDogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvcG9sbC9qcy9wb2xsLmpzXCIpLFxuICAgIHNlbGVjdHF1ZXN0aW9uOiAoKSA9PiBpbXBvcnQoXCIuL3J1bmVzdG9uZS9zZWxlY3RxdWVzdGlvbi9qcy9zZWxlY3RvbmUuanNcIiksXG4gICAgc2hvcnRhbnN3ZXI6ICgpID0+XG4gICAgICAgIGltcG9ydChcIi4vcnVuZXN0b25lL3Nob3J0YW5zd2VyL2pzL3RpbWVkX3Nob3J0YW5zd2VyLmpzXCIpLFxuICAgIHNob3dldmFsOiAoKSA9PiBpbXBvcnQoXCIuL3J1bmVzdG9uZS9zaG93ZXZhbC9qcy9zaG93RXZhbC5qc1wiKSxcbiAgICB0YWJiZWRTdHVmZjogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvdGFiYmVkU3R1ZmYvanMvdGFiYmVkc3R1ZmYuanNcIiksXG4gICAgdGltZWRBc3Nlc3NtZW50OiAoKSA9PiBpbXBvcnQoXCIuL3J1bmVzdG9uZS90aW1lZC9qcy90aW1lZC5qc1wiKSxcbiAgICAvLyBUT0RPOiBzaW5jZSB0aGlzIGlzbid0IGluIGEgYGBkYXRhLWNvbXBvbmVudGBgLCBuZWVkIHRvIHRyaWdnZXIgYW4gaW1wb3J0IG9mIHRoaXMgY29kZSBtYW51YWxseS5cbiAgICB3ZWJ3b3JrOiAoKSA9PiBpbXBvcnQoXCIuL3J1bmVzdG9uZS93ZWJ3b3JrL2pzL3dlYndvcmsuanNcIiksXG4gICAgeW91dHViZTogKCkgPT4gaW1wb3J0KFwiLi9ydW5lc3RvbmUvdmlkZW8vanMvcnVuZXN0b25ldmlkZW8uanNcIiksXG4gICAgZG9lbmV0OiAoKSA9PiBQcm9taXNlLnJlc29sdmUoKSwgLy8gRG9lbmV0IGlzIGxvYWRlZCBzZXBhcmF0ZWx5XG59O1xuXG5jb25zdCBtb2R1bGVfbWFwX2NhY2hlID0ge307XG5jb25zdCBRVUVVRV9GTFVTSF9USU1FX01TID0gMTA7XG5jb25zdCBxdWV1ZSA9IFtdO1xubGV0IHF1ZXVlTGFzdEZsdXNoID0gMDtcbi8qKlxuICogUXVldWUgaW1wb3J0cyB0aGF0IGFyZSByZXF1ZXN0ZWQgd2l0aGluIGBRVUVVRV9GTFVTSF9USU1FX01TYCBvZiBlYWNoIG90aGVyLlxuICogQWxsIHN1Y2ggaW1wb3J0cyBhcmUgaW1wb3J0ZWQgYXQgb25jZSwgYW5kIHRoZW4gYSBwcm9taXNlIGlzIGZpcmVkIGFmdGVyIGFsbFxuICogdGhlIGltcG9ydHMgaW4gdGhlIHF1ZXVlIHdpbmRvdyBoYXZlIGNvbXBsZXRlZC5cbiAqL1xuZnVuY3Rpb24gcXVldWVJbXBvcnQoY29tcG9uZW50X25hbWUpIHtcbiAgICBsZXQgcmVzb2x2ZSA9IG51bGw7XG4gICAgbGV0IHJlamVjdCA9IG51bGw7XG4gICAgY29uc3QgcmV0UHJvbWlzZSA9IG5ldyBQcm9taXNlKChyLCByZWopID0+IHtcbiAgICAgICAgcmVzb2x2ZSA9IHI7XG4gICAgICAgIHJlamVjdCA9IHJlajtcbiAgICB9KTtcbiAgICBjb25zdCBpdGVtID0geyBjb21wb25lbnRfbmFtZSwgcmVzb2x2ZSwgcmVqZWN0IH07XG4gICAgcXVldWUucHVzaChpdGVtKTtcbiAgICB3aW5kb3cuc2V0VGltZW91dChmbHVzaFF1ZXVlLCBRVUVVRV9GTFVTSF9USU1FX01TICsgMSk7XG5cbiAgICByZXR1cm4gcmV0UHJvbWlzZTtcbn1cbmFzeW5jIGZ1bmN0aW9uIGZsdXNoUXVldWUoKSB7XG4gICAgaWYgKHF1ZXVlLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChEYXRlLm5vdygpIC0gcXVldWVMYXN0Rmx1c2ggPCBRVUVVRV9GTFVTSF9USU1FX01TKSB7XG4gICAgICAgIHdpbmRvdy5zZXRUaW1lb3V0KGZsdXNoUXVldWUsIFFVRVVFX0ZMVVNIX1RJTUVfTVMgKyAxKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyBJZiB3ZSBtYWRlIGl0IGhlcmUsIGl0IGhhcyBiZWVuIGF0IGxlYXN0IFFVRVVFX0ZMVVNIX1RJTUVfTVMgc2luY2VcbiAgICAvLyB0aGUgbGFzdCB0aW1lIHdlIGZsdXNoZWQgdGhlIHF1ZXVlLiBUaGVyZWZvcmUsIHdlIHNob3VsZCBzdGFydCBmbHVzaGluZy5cbiAgICAvLyBXZSBjb3B5IGV2ZXJ5dGhpbmcgd2UgZmx1c2ggYW5kIGVtcHR5IHRoZSBhcnJheSBmaXJzdC5cbiAgICBxdWV1ZUxhc3RGbHVzaCA9IERhdGUubm93KCk7XG4gICAgY29uc3QgdG9GbHVzaCA9IFsuLi5xdWV1ZV07XG4gICAgcXVldWUubGVuZ3RoID0gMDtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgXCJXZWJwYWNrIGlzIHN0YXJ0aW5nIHRoZSBsb2FkaW5nIHByb2Nlc3MgZm9yIHRoZSBmb2xsb3dpbmcgUnVuZXN0b25lIG1vZHVsZXNcIixcbiAgICAgICAgdG9GbHVzaC5tYXAoKGl0ZW0pID0+IGl0ZW0uY29tcG9uZW50X25hbWUpLFxuICAgICk7XG4gICAgY29uc3QgZmx1c2hlZFByb21pc2UgPSB0b0ZsdXNoLm1hcChhc3luYyAoaXRlbSkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgYXdhaXQgbW9kdWxlX21hcFtpdGVtLmNvbXBvbmVudF9uYW1lXSgpO1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgYFJ1bmVzdG9uZSBjb21wb25lbnQgJHtpdGVtLmNvbXBvbmVudF9uYW1lfSBoYXMgYmVlbiBsb2FkZWRgLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJldHVybiBpdGVtO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICBpdGVtLnJlamVjdChlKTtcbiAgICAgICAgfVxuICAgIH0pO1xuICAgIGNvbnN0IGZsdXNoZWQgPSBhd2FpdCBQcm9taXNlLmFsbChmbHVzaGVkUHJvbWlzZSk7XG4gICAgdHJ5IHtcbiAgICAgICAgZmx1c2hlZC5mb3JFYWNoKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICAgICAgICBpZiAoaXRlbSkge1xuICAgICAgICAgICAgICAgIGl0ZW0ucmVzb2x2ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoZSk7XG4gICAgfVxufVxuXG4vLyAuLiBfZHluYW1pYyBpbXBvcnQgbWFjaGluZXJ5OlxuLy9cbi8vIER5bmFtaWMgaW1wb3J0IG1hY2hpbmVyeVxuLy8gPT09PT09PT09PT09PT09PT09PT09PT09XG4vLyBGdWxmaWxsIGEgcHJvbWlzZSB3aGVuIHRoZSBSdW5lc3RvbmUgcHJlLWxvZ2luIGNvbXBsZXRlIGV2ZW50IG9jY3Vycy5cbmxldCBwcmVfbG9naW5fY29tcGxldGVfcHJvbWlzZSA9IG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PlxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJydW5lc3RvbmU6cHJlLWxvZ2luLWNvbXBsZXRlXCIsIHJlc29sdmUpLFxuKTtcbmxldCBsb2FkZWRDb21wb25lbnRzO1xuLy8gUHJvdmlkZSBhIHNpbXBsZSBmdW5jdGlvbiB0byBpbXBvcnQgdGhlIEpTIGZvciBhbGwgY29tcG9uZW50cyBvbiB0aGUgcGFnZS5cbmV4cG9ydCBmdW5jdGlvbiBydW5lc3RvbmVfYXV0b19pbXBvcnQoKSB7XG4gICAgLy8gQ3JlYXRlIGEgc2V0IG9mIGBgZGF0YS1jb21wb25lbnRgYCB2YWx1ZXMsIHRvIGF2b2lkIGR1cGxpY2F0aW9uLlxuICAgIGNvbnN0IHMgPSBuZXcgU2V0KFxuICAgICAgICAvLyBBbGwgUnVuZXN0b25lIGNvbXBvbmVudHMgaGF2ZSBhIGBgZGF0YS1jb21wb25lbnRgYCBhdHRyaWJ1dGUuXG4gICAgICAgIFsuLi5kb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiW2RhdGEtY29tcG9uZW50XVwiKV0ubWFwKChlbGVtZW50KSA9PlxuICAgICAgICAgICAgZWxlbWVudC5nZXRBdHRyaWJ1dGUoXCJkYXRhLWNvbXBvbmVudFwiKSxcbiAgICAgICAgKSxcbiAgICApO1xuICAgIC8vIHdlYndvcmsgcXVlc3Rpb25zIGFyZSBub3Qgd3JhcHBlZCBpbiBkaXYgd2l0aCBhIGRhdGEtY29tcG9uZW50IHNvIHdlIGhhdmUgdG8gY2hlY2sgYSBkaWZmZXJlbnQgd2F5XG4gICAgaWYgKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIud2Vid29yay1idXR0b25cIikpIHtcbiAgICAgICAgcy5hZGQoXCJ3ZWJ3b3JrXCIpO1xuICAgIH1cblxuICAgIC8vIExvYWQgSlMgZm9yIGVhY2ggb2YgdGhlIGNvbXBvbmVudHMgZm91bmQuXG4gICAgY29uc3QgYSA9IFsuLi5zXS5tYXAoKHZhbHVlKSA9PiB7XG4gICAgICAgIGxldCB6O1xuICAgICAgICBjb25zb2xlLmxvZyhgTG9hZGluZyBSdW5lc3RvbmUgY29tcG9uZW50OiAke3ZhbHVlfWApO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgeiA9IChtb2R1bGVfbWFwW3ZhbHVlXSB8fCAoKCkgPT4gUHJvbWlzZS5yZXNvbHZlKCkpKSgpO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKGBFcnJvciBsb2FkaW5nICR7dmFsdWV9OmAsIGUpO1xuICAgICAgICB9XG4gICAgICAgIHouZXJyb3IgPSAobXNnKSA9PiBjb25zb2xlLmVycm9yKGBFcnJvciBpbiAke3ZhbHVlfTpgLCBtc2cpO1xuICAgICAgICByZXR1cm4gejtcbiAgICB9KTtcblxuICAgIC8vIFNlbmQgdGhlIFJ1bmVzdG9uZSBsb2dpbiBjb21wbGV0ZSBldmVudCB3aGVuIGFsbCBKUyBpcyBsb2FkZWQgYW5kIHRoZSBwcmUtbG9naW4gaXMgYWxzbyBjb21wbGV0ZS5cbiAgICBQcm9taXNlLmFsbChbcHJlX2xvZ2luX2NvbXBsZXRlX3Byb21pc2UsIC4uLmFdKS50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgaWYgKCFkb2N1bWVudC5ib2R5LmRhdGFzZXQucmVhY3RJblVzZSkge1xuICAgICAgICAgICAgZG9jdW1lbnQuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoXCJydW5lc3RvbmU6bG9naW4tY29tcGxldGVcIikpO1xuICAgICAgICB9XG4gICAgfSk7XG59XG5cbnByZV9sb2dpbl9jb21wbGV0ZV9wcm9taXNlLnRoZW4oKCkgPT4ge1xuICAgIGNvbnNvbGUubG9nKFwiUnVuZXN0b25lIHByZS1sb2dpbiBjb21wbGV0ZVwiKTtcbn0pO1xuXG4vLyBMb2FkIGNvbXBvbmVudCBKUyB3aGVuIHRoZSBkb2N1bWVudCBpcyByZWFkeS5cbmlmIChkb2N1bWVudC5yZWFkeVN0YXRlID09PSBcImxvYWRpbmdcIikge1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJET01Db250ZW50TG9hZGVkXCIsIHJ1bmVzdG9uZV9hdXRvX2ltcG9ydCk7XG59IGVsc2Uge1xuICAgIHJ1bmVzdG9uZV9hdXRvX2ltcG9ydCgpO1xufVxuXG4vLyBQcm92aWRlIGEgZnVuY3Rpb24gdG8gaW1wb3J0IG9uZSBzcGVjaWZpYyBgUnVuZXN0b25lYCBjb21wb25lbnQuXG4vLyB0aGUgaW1wb3J0IGZ1bmN0aW9uIGluc2lkZSBtb2R1bGVfbWFwIGlzIGFzeW5jIC0tIHJ1bmVzdG9uZV9pbXBvcnRcbi8vIHNob3VsZCBiZSBhd2FpdGVkIHdoZW4gbmVjZXNzYXJ5IHRvIGVuc3VyZSB0aGUgaW1wb3J0IGNvbXBsZXRlc1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJ1bmVzdG9uZV9pbXBvcnQoY29tcG9uZW50X25hbWUpIHtcbiAgICBpZiAobW9kdWxlX21hcF9jYWNoZVtjb21wb25lbnRfbmFtZV0pIHtcbiAgICAgICAgcmV0dXJuIG1vZHVsZV9tYXBfY2FjaGVbY29tcG9uZW50X25hbWVdO1xuICAgIH1cbiAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFJ1bmVzdG9uZSBjb21wb25lbnQgJHtjb21wb25lbnRfbmFtZX0gaXMgYmVpbmcgcXVldWVkIGZvciBpbXBvcnRgLFxuICAgICk7XG4gICAgY29uc3QgcHJvbWlzZSA9IHF1ZXVlSW1wb3J0KGNvbXBvbmVudF9uYW1lKTtcbiAgICBtb2R1bGVfbWFwX2NhY2hlW2NvbXBvbmVudF9uYW1lXSA9IHByb21pc2U7XG4gICAgcmV0dXJuIHByb21pc2U7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBvcHVwU2NyYXRjaEFDKCkge1xuICAgIC8vIGxvYWQgdGhlIGFjdGl2ZWNvZGUgYnVuZGxlXG4gICAgYXdhaXQgcnVuZXN0b25lX2ltcG9ydChcImFjdGl2ZWNvZGVcIik7XG4gICAgLy8gc2NyYXRjaERpdiB3aWxsIGJlIGRlZmluZWQgaWYgd2UgaGF2ZSBhbHJlYWR5IGNyZWF0ZWQgYSBzY3JhdGNoXG4gICAgLy8gYWN0aXZlY29kZS4gIElmIGl0cyBub3QgZGVmaW5lZCB0aGVuIHdlIG5lZWQgdG8gZ2V0IGl0IHJlYWR5IHRvIHRvZ2dsZVxuICAgIGlmICghZUJvb2tDb25maWcuc2NyYXRjaERpdikge1xuICAgICAgICB3aW5kb3cuQUNGYWN0b3J5LmNyZWF0ZVNjcmF0Y2hBY3RpdmVjb2RlKCk7XG4gICAgICAgIGxldCBkaXZpZCA9IGVCb29rQ29uZmlnLnNjcmF0Y2hEaXY7XG4gICAgICAgIHdpbmRvdy5jb21wb25lbnRNYXBbZGl2aWRdID0gQUNGYWN0b3J5LmNyZWF0ZUFjdGl2ZUNvZGUoXG4gICAgICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChkaXZpZCksXG4gICAgICAgICAgICBlQm9va0NvbmZpZy5hY0RlZmF1bHRMYW5ndWFnZSxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKGVCb29rQ29uZmlnLmlzTG9nZ2VkSW4pIHtcbiAgICAgICAgICAgIHdpbmRvdy5jb21wb25lbnRNYXBbZGl2aWRdLmVuYWJsZVNhdmVMb2FkKCk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHdpbmRvdy5BQ0ZhY3RvcnkudG9nZ2xlU2NyYXRjaEFjdGl2ZWNvZGUoKTtcbiAgICB9LCAxMDApO1xufVxuXG4vLyBTZXQgdGhlIGRpcmVjdG9yeSBjb250YWluaW5nIHRoaXMgc2NyaXB0IGFzIHRoZSBgcGF0aCA8aHR0cHM6Ly93ZWJwYWNrLmpzLm9yZy9ndWlkZXMvcHVibGljLXBhdGgvI29uLXRoZS1mbHk+YF8gZm9yIGFsbCB3ZWJwYWNrZWQgc2NyaXB0cy5cbmNvbnN0IHNjcmlwdF9zcmMgPSBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnNyYztcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gc2NyaXB0X3NyYy5zdWJzdHJpbmcoXG4gICAgMCxcbiAgICBzY3JpcHRfc3JjLmxhc3RJbmRleE9mKFwiL1wiKSArIDEsXG4pO1xuXG52YXIgc3BsaWNlID0gbmV3IFNwbGljZVdyYXBwZXIoKTtcbi8vIFRoZSBncmFkaW5nIGludGVyZmFjZSBuZWVkcyB0aGUgc2luZ2xldG9uIHNvIGl0IGNhbiByZWdpc3RlciB0aGUgaWZyYW1lcyBpdFxuLy8gaXMgZGlzcGxheWluZzsgc2VlIFNwbGljZVdyYXBwZXIucmVnaXN0ZXJHcmFkZXJGcmFtZS5cbndpbmRvdy5zcGxpY2VXcmFwcGVyID0gc3BsaWNlO1xuXG4vLyBNYW51YWwgZXhwb3J0c1xuLy8gPT09PT09PT09PT09PT1cbi8vIFdlYnBhY2sncyBgYG91dHB1dC5saWJyYXJ5YGAgc2V0dGluZyBkb2Vzbid0IHNlZW0gdG8gd29yayB3aXRoIHRoZSBzcGxpdCBjaHVua3MgcGx1Z2luOyBkbyBhbGwgZXhwb3J0cyBtYW51YWxseSB0aHJvdWdoIHRoZSBgYHdpbmRvd2BgIG9iamVjdCBpbnN0ZWFkLlxuXG5jb25zdCByYyA9IHt9O1xucmMucnVuZXN0b25lX2ltcG9ydCA9IHJ1bmVzdG9uZV9pbXBvcnQ7XG5yYy5ydW5lc3RvbmVfYXV0b19pbXBvcnQgPSBydW5lc3RvbmVfYXV0b19pbXBvcnQ7XG5yYy5nZXRTd2l0Y2ggPSBnZXRTd2l0Y2g7XG5yYy5zd2l0Y2hUaGVtZSA9IHN3aXRjaFRoZW1lO1xucmMucG9wdXBTY3JhdGNoQUMgPSBwb3B1cFNjcmF0Y2hBQztcbnJjLnJlbmRlck9uZUNvbXBvbmVudCA9IHJlbmRlck9uZUNvbXBvbmVudDtcbndpbmRvdy5jb21wb25lbnRNYXAgPSB7fTtcbndpbmRvdy5ydW5lc3RvbmVDb21wb25lbnRzID0gcmM7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=