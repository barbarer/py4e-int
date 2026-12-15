"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_shortanswer_js_timed_shortanswer_js"],{

/***/ 96815
/*!***************************************************!*\
  !*** ./runestone/shortanswer/css/shortanswer.css ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 20681
/*!*********************************************!*\
  !*** ./runestone/common/js/latex-detect.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   looksLikeLatexMath: () => (/* binding */ looksLikeLatexMath)
/* harmony export */ });
/**
 * Returns true if the string appears to contain LaTeX math.
 */
function looksLikeLatexMath(text) {
    if (typeof text !== "string") return false;

    // Common LaTeX math delimiters
    const mathDelimiters = [
        /\$\$[\s\S]+?\$\$/, // $$ ... $$
        /\$[^$\n]+?\$/, // $ ... $
        /\\\[[\s\S]+?\\\]/, // \[ ... \]
        /\\\([\s\S]+?\\\)/, // \( ... \)
    ];

    // Common math commands (avoid generic \text or \ref-only cases)
    const mathCommands =
        /\\(frac|sqrt|sum|prod|int|lim|sin|cos|tan|log|ln|alpha|beta|gamma|pi|theta|sigma|Delta|cdot|times|leq|geq|neq)\b/;

    // Superscripts/subscripts like x^2 or a_i
    const superSubScript = /[a-zA-Z0-9]\s*[\^_]\s*\{?.+?\}?/;

    return (
        mathDelimiters.some((re) => re.test(text)) ||
        mathCommands.test(text) ||
        superSubScript.test(text)
    );
}


/***/ },

/***/ 87746
/*!*************************************************!*\
  !*** ./runestone/shortanswer/js/shortanswer.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ShortAnswer)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase.js */ 78673);
/* harmony import */ var _common_js_latex_detect_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/js/latex-detect.js */ 20681);
/* harmony import */ var _css_shortanswer_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./../css/shortanswer.css */ 96815);
/*==========================================
=======    Master shortanswer.js    ========
============================================
===     This file contains the JS for    ===
=== the Runestone shortanswer component. ===
============================================
===              Created by              ===
===           Isaiah Mayerchak           ===
===                7/2/15                ===
===              Brad Miller             ===
===                2019                  ===
==========================================*/





class ShortAnswer extends _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        if (opts) {
            var orig = opts.orig; // entire <p> element that will be replaced by new HTML
            this.useRunestoneServices =
                opts.useRunestoneServices || eBookConfig.useRunestoneServices;
            this.origElem = orig;
            this.divid = orig.id;
            this.question = this.origElem.innerHTML;
            this.optional = false;
            this.attachURL = opts.attachURL;
            if (this.origElem.hasAttribute("data-optional")) {
                this.optional = true;
            }
            if (this.origElem.hasAttribute("data-attachment")) {
                this.attachment = true;
            }
            this.placeholder =
                this.origElem.getAttribute("data-placeholder") ||
                "Write your answer here";
            this.renderHTML();
            this.caption = "shortanswer";
            this.addCaption("runestone");
            this.checkServer("shortanswer", true);
            if (typeof Prism !== "undefined") {
                Prism.highlightAllUnder(this.containerDiv);
            }
            if (this.attachment) {
                this.getAttachmentName();
            }
        }
    }

    renderHTML() {
        this.containerDiv = document.createElement("div");
        this.containerDiv.id = this.divid;
        this.containerDiv.classList.add(
            ...(this.origElem.getAttribute("class") || "")
                .split(" ")
                .filter(Boolean),
        );
        this.newForm = document.createElement("form");
        this.newForm.id = this.divid + "_journal";
        this.newForm.name = this.newForm.id;
        this.newForm.action = "";
        this.containerDiv.appendChild(this.newForm);
        this.formParts = document.createElement("div");
        this.newForm.appendChild(this.formParts);
        this.firstLegendDiv = document.createElement("div");
        // move contents to new div, keeping any event listeners
        while (this.origElem.firstChild) {
            this.firstLegendDiv.appendChild(this.origElem.firstChild);
        }
        this.firstLegendDiv.classList.add("journal-question");
        this.firstLegendDiv.classList.add("exercise-statement");
        this.formParts.appendChild(this.firstLegendDiv);
        this.jInputDiv = document.createElement("div");
        this.jInputDiv.id = this.divid + "_journal_input";
        this.formParts.appendChild(this.jInputDiv);
        this.jOptionsDiv = document.createElement("div");
        this.jOptionsDiv.classList.add("journal-options");
        this.jInputDiv.appendChild(this.jOptionsDiv);
        this.jTextArea = document.createElement("textarea");
        this.jTextArea.id = this.divid + "_solution";
        this.jTextArea.setAttribute("aria-label", "textarea");
        this.jTextArea.placeholder = this.placeholder;
        this.jTextArea.style.display = "inline";
        this.jTextArea.style.width = "530px";
        this.jTextArea.classList.add("form-control");
        this.jTextArea.rows = 4;
        this.jTextArea.cols = 50;
        this.jOptionsDiv.appendChild(this.jTextArea);

        // fires when we loose focus on the textarea after making a change
        // mark it as answered for peer/timed purposes
        this.jTextArea.onchange = function () {
            this.isAnswered = true;
        }.bind(this);

        // the answer has not been saved yet. Update as soon as user types in
        // the box, not just when they loose focus.
        this.jTextArea.addEventListener("keydown", () => {
            this.feedbackDiv.classList.remove("visuallyhidden");
            if (this.isTimed) {
                // no need for danger status... nothing for user to do here
                this.feedbackDiv.innerHTML =
                    "Your answer is automatically saved.";
            } else {
                this.feedbackDiv.innerHTML =
                    "Your answer has not been saved yet!";
                this.feedbackDiv.classList.remove("alert-success");
                this.feedbackDiv.classList.add("alert", "alert-danger");
            }
        });

        this.jTextArea.addEventListener("input", () => {
            this.jTextArea.style.height = "auto";
            this.jTextArea.style.height = `${this.jTextArea.scrollHeight}px`;
            this.renderMath(this.jTextArea.value);
        });
        this.buttonDiv = document.createElement("div");
        this.formParts.appendChild(this.buttonDiv);
        this.submitButton = document.createElement("button");
        this.submitButton.classList.add("btn", "btn-success");
        this.submitButton.type = "button";
        this.submitButton.textContent = "Save";
        this.submitButton.onclick = function () {
            this.checkCurrentAnswer();
            this.logCurrentAnswer();
            this.renderFeedback();
        }.bind(this);
        this.buttonDiv.appendChild(this.submitButton);

        this.otherOptionsDiv = document.createElement("div");
        this.otherOptionsDiv.style.paddingLeft = "20px";
        this.otherOptionsDiv.classList.add("journal-options");
        this.formParts.appendChild(this.otherOptionsDiv);
        // add a feedback div to give user feedback
        this.feedbackDiv = document.createElement("div");
        this.feedbackDiv.style.width = "530px";
        this.feedbackDiv.style.fontStyle = "italic";
        this.feedbackDiv.id = this.divid + "_feedback";
        this.feedbackDiv.classList.add(
            "shortanswer__feedback",
            "visuallyhidden",
        );
        this.feedbackDiv.ariaLive = "polite";
        this.formParts.appendChild(this.feedbackDiv);
        if (this.attachment) {
            let attachDiv = document.createElement("div");
            this.attachDiv = attachDiv;
            if (this.graderactive) {
                // If in grading mode make a button to create a popup with the image
                let viewButton = document.createElement("button");
                viewButton.type = "button";
                viewButton.innerHTML = "View Attachment";
                viewButton.onclick = this.viewFile.bind(this);
                attachDiv.appendChild(viewButton);
            } else {
                // Otherwise make a button for the student to select a file to upload.
                this.fileUpload = document.createElement("input");
                this.fileUpload.type = "file";
                this.fileUpload.id = `${this.divid}_fileme`;
                attachDiv.appendChild(this.fileUpload);
            }
            this.containerDiv.appendChild(attachDiv);
        }
        this.origElem.replaceWith(this.containerDiv);
        this.queueMathJax(this.containerDiv);
    }

    renderMath(value) {
        if ((0,_common_js_latex_detect_js__WEBPACK_IMPORTED_MODULE_1__.looksLikeLatexMath)(value)) {
            if (!this.renderedAnswer) {
                this.rederedAnswerDiv = document.createElement("div");
                this.rederedAnswerDiv.classList.add(
                    "shortanswer__rendered-answer-div",
                );
                this.formParts.appendChild(this.rederedAnswerDiv);

                this.renderedAnswerLabel = document.createElement("label");
                this.renderedAnswerLabel.innerHTML = "Rendered Answer:";
                this.renderedAnswerLabel.id =
                    this.divid + "_rendered_answer_label";
                this.renderedAnswerLabel.classList.add(
                    "shortanswer__rendered-answer-label",
                );
                this.rederedAnswerDiv.appendChild(this.renderedAnswerLabel);

                this.renderedAnswer = document.createElement("div");
                this.renderedAnswer.classList.add(
                    "shortanswer__rendered-answer",
                );
                this.renderedAnswer.classList.add("latexoutput");
                this.renderedAnswer.setAttribute(
                    "aria-labelledby",
                    this.renderedAnswerLabel.id,
                );
                this.renderedAnswer.setAttribute("aria-live", "polite");
                this.rederedAnswerDiv.appendChild(this.renderedAnswer);
            }
            value = value.replace(/\$\$(.*?)\$\$/g, "\\[ $1 \\]");
            value = value.replace(/\$(.*?)\$/g, "\\( $1 \\)");
            this.renderedAnswer.textContent = value;

            this.rederedAnswerDiv.style.display = "block";
            this.queueMathJax(this.renderedAnswer);
        } else {
            if (this.renderedAnswer) {
                this.rederedAnswerDiv.style.display = "none";
            }
        }
    }

    async checkCurrentAnswer() {
        let value = this.jTextArea.value;
        this.renderMath(value);
        this.setLocalStorage({
            answer: value,
            timestamp: new Date(),
        });
    }

    async logCurrentAnswer(sid) {
        let value = this.jTextArea.value;
        this.renderMath(value);
        this.setLocalStorage({
            answer: value,
            timestamp: new Date(),
        });
        let data = {
            event: "shortanswer",
            act: value,
            answer: value,
            div_id: this.divid,
        };
        if (typeof sid !== "undefined") {
            data.sid = sid;
        }
        await this.logBookEvent(data);
        if (this.attachment) {
            await this.uploadFile();
        }
    }

    renderFeedback() {
        this.feedbackDiv.innerHTML = "Your answer has been saved.";
        this.feedbackDiv.classList.remove("alert-danger");
        this.feedbackDiv.classList.add("alert", "alert-success");
        this.feedbackDiv.classList.remove("visuallyhidden");
    }
    setLocalStorage(data) {
        if (!this.graderactive) {
            let key = this.localStorageKey();
            localStorage.setItem(key, JSON.stringify(data));
        }
    }
    checkLocalStorage() {
        // Repopulates the short answer text
        // which was stored into local storage.
        var answer = "";
        if (this.graderactive) {
            return;
        }
        var len = localStorage.length;
        if (len > 0) {
            var ex = localStorage.getItem(this.localStorageKey());
            if (ex !== null) {
                let error = false;
                try {
                    var storedData = JSON.parse(ex);
                    answer = storedData.answer;
                } catch (err) {
                    // error while parsing; likely due to bad value stored in storage
                    console.log(
                        `Error parsing stored shortanswer data for ${this.divid}: ${err.message}`,
                    );
                    error = true;
                }
                if (error || storedData.timestamp < eBookConfig.termStartDate) {
                    localStorage.removeItem(this.localStorageKey());
                    return;
                }
                if (this.jTextArea) {
                    this.jTextArea.value = answer;
                }
                this.renderMath(answer);
            }
        }
    }
    restoreAnswers(data) {
        // Restore answers from storage retrieval done in RunestoneBase
        // sometimes data.answer can be null
        if (!data.answer) {
            data.answer = "";
        }
        this.answer = data.answer;
        this.jTextArea.value = this.answer;
        this.renderMath(this.answer);

        let p = document.createElement("p");
        p.classList.add("shortanswer__timestamp");
        this.jInputDiv.appendChild(p);
        var tsString = "";
        if (data.timestamp) {
            tsString = new Date(data.timestamp).toLocaleString();
        } else {
            tsString = "";
        }
        p.textContent = tsString;
        this.jTextArea.style.height = "auto";
        this.jTextArea.style.height = `${this.jTextArea.scrollHeight}px`;

        if (data.last_answer) {
            this.current_answer = "ontime";
            let toggle_answer_button = document.createElement("button");
            toggle_answer_button.type = "button";
            toggle_answer_button.textContent = "Show Late Answer";
            toggle_answer_button.classList.add("btn", "btn-warning");
            toggle_answer_button.style.marginLeft = "5px";

            toggle_answer_button.addEventListener(
                "click",
                function () {
                    var display_timestamp, button_text;
                    if (this.current_answer === "ontime") {
                        this.jTextArea.value = data.last_answer;
                        this.answer = data.last_answer;
                        display_timestamp = new Date(
                            data.last_timestamp,
                        ).toLocaleString();
                        button_text = "Show on-Time Answer";
                        this.current_answer = "late";
                    } else {
                        this.jTextArea.value = data.answer;
                        this.answer = data.answer;
                        display_timestamp = tsString;
                        button_text = "Show Late Answer";
                        this.current_answer = "ontime";
                    }
                    this.renderMath(this.answer);
                    p.textContent = `Submitted: ${display_timestamp}`;
                    toggle_answer_button.textContent = button_text;
                }.bind(this),
            );

            this.buttonDiv.appendChild(toggle_answer_button);
        }
        let feedbackStr = "";
        if (typeof data.score !== "undefined") {
            feedbackStr = `Score: ${data.score}`;
        }
        if (data.comment) {
            feedbackStr += ` -- ${data.comment}`;
        }
        if (feedbackStr !== "") {
            this.feedbackDiv.innerHTML = feedbackStr;
            this.feedbackDiv.classList.add("alert", "alert-success");
            this.feedbackDiv.classList.remove("visuallyhidden");
        }
    }

    disableInteraction() {
        this.jTextArea.disabled = true;
    }

    async getAttachmentName() {
        // Get the attachment name from the /ns/assessment/has_attachment endpoint
        let requestUrl = `/ns/assessment/has_attachment/${this.divid}`;
        if (this.sid) {
            requestUrl += `?sid=${this.sid}`;
        }
        const response = await fetch(requestUrl);
        if (!response.ok) {
            console.error(
                "Error fetching attachment name:",
                response.statusText,
            );
            return null;
        }
        const obj = await response.json();
        if (obj.detail.hasAttachment) {
            // Return the S3 key for the attachment
            let filename = obj.detail.hasAttachment;
            // filename is everthing after the last slash
            filename = filename.substring(filename.lastIndexOf("/") + 1);
            let fmess = document.createElement("span");
            fmess.textContent = `Attachment: ${filename}`;
            this.attachDiv.appendChild(fmess);
        }
    }

    async uploadFile() {
        const files = this.fileUpload.files;
        // get the suffix from the file name
        const fileName = files[0].name;
        const suffix = fileName.split(".").pop();
        // if the suffix is not in the list of allowed suffixes, return
        if (!["jpg", "jpeg", "png", "gif", "pdf"].includes(suffix)) {
            alert(
                "File type not allowed. Please upload a jpg, jpeg, png, gif, or pdf file.",
            );
            return;
        }
        // if the file size is greater than 5MB, return
        if (files[0].size > 5 * 1024 * 1024) {
            alert("File size exceeds 5MB limit. Please upload a smaller file.");
            return;
        }
        const data = new FormData();
        if (this.fileUpload.files.length > 0) {
            data.append("file", files[0]);
            fetch(`/ns/logger/upload/${this.divid}`, {
                method: "POST",
                body: data,
            })
                .then((response) => response.json())
                .then((data) => {
                    console.log(data);
                })
                .catch((error) => {
                    console.error(error);
                });
        }
    }

    viewFile() {
        // Get the URL from the S3 API -- saved when we display in grader mode
        if (this.attachURL) {
            //window.open(this.attachURL, "_blank");
            //<embed src="example.pdf" type="application/pdf" width="100%" height="600px" />
            //switch to
            const image_window = window.open("", "_blank");
            if (this.attachURL.indexOf(".pdf?") !== -1) {
                const embed = image_window.document.createElement("object");
                embed.setAttribute("data", this.attachURL);
                embed.setAttribute("type", "application/pdf");
                embed.setAttribute("width", "800px");
                embed.setAttribute("height", "1040px");
                image_window.document.body.appendChild(embed);
                let alt = image_window.document.createElement("a");
                alt.setAttribute("href", this.attachURL);
                alt.innerText = "Download PDF";
                embed.appendChild(alt);
            } else {
                const img = image_window.document.createElement("img");
                img.setAttribute("src", this.attachURL);
                img.setAttribute("style", "width:100%; height:auto;");
                image_window.document.body.appendChild(img);
            }
        } else {
            alert("No attachment for this student.");
        }
    }
}

/*=================================
== Find the custom HTML tags and ==
==   execute our code on them    ==
=================================*/
document.addEventListener("runestone:login-complete", function () {
    document
        .querySelectorAll("[data-component=shortanswer]")
        .forEach(function (el) {
            // If this element exists within a timed component, don't render it here
            if (!el.closest("[data-component=timedAssessment]")) {
                try {
                    window.componentMap[el.id] = new ShortAnswer({
                        orig: el,
                        useRunestoneServices: eBookConfig.useRunestoneServices,
                    });
                } catch (err) {
                    console.log(`Error rendering ShortAnswer Problem ${el.id}
                Details: ${err}`);
                }
            }
        });
});


/***/ },

/***/ 68950
/*!*******************************************************!*\
  !*** ./runestone/shortanswer/js/timed_shortanswer.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ TimedShortAnswer)
/* harmony export */ });
/* harmony import */ var _shortanswer_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./shortanswer.js */ 87746);


class TimedShortAnswer extends _shortanswer_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        this.renderTimedIcon(this.containerDiv);
        this.isTimed = true;
        this.hideButtons();
    }
    hideButtons() {
        if (this.submitButton) {
            this.submitButton.style.display = "none";
        }
    }
    renderTimedIcon(component) {
        // renders the clock icon on timed components.    The component parameter
        // is the element that the icon should be appended to.
        var timeIconDiv = document.createElement("div");
        var timeIcon = document.createElement("img");

        timeIcon.src = "../_static/clock.png";
        timeIcon.style.width = "15px";
        timeIcon.style.height = "15px";

        timeIconDiv.className = "timeTip";
        timeIconDiv.title = "";
        timeIconDiv.appendChild(timeIcon);

        // If firstChild is null, insertBefore acts like appendChild
        component.insertBefore(timeIconDiv, component.firstChild);
    }
    checkCorrectTimed() {
        return "I"; // we ignore this in the grading
    }
    hideFeedback() {
        if (this.feedbackDiv) {
            this.feedbackDiv.style.display = "none";
        }
    }
}

if (typeof window.component_factory === "undefined") {
    window.component_factory = {};
}

window.component_factory.shortanswer = function (opts) {
    if (opts.timed) {
        return new TimedShortAnswer(opts);
    }
    return new _shortanswer_js__WEBPACK_IMPORTED_MODULE_0__["default"](opts);
};


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX3Nob3J0YW5zd2VyX2pzX3RpbWVkX3Nob3J0YW5zd2VyX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7Ozs7Ozs7O0FDQUE7QUFDQTtBQUNBO0FBQ087QUFDUDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxvREFBb0QsTUFBTTs7QUFFMUQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUMxQkE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUU2RDtBQUNRO0FBQ25DOztBQUVuQiwwQkFBMEIsbUVBQWE7QUFDdEQ7QUFDQTtBQUNBO0FBQ0Esa0NBQWtDO0FBQ2xDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7O0FBRVQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGNBQWM7QUFDZDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUzs7QUFFVDtBQUNBO0FBQ0EsNkNBQTZDLDRCQUE0QjtBQUN6RTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGNBQWM7QUFDZDtBQUNBO0FBQ0E7QUFDQSx3Q0FBd0MsV0FBVztBQUNuRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLFlBQVksOEVBQWtCO0FBQzlCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGtCQUFrQjtBQUNsQiw0Q0FBNEM7QUFDNUM7QUFDQSxxRUFBcUUsV0FBVyxJQUFJLFlBQVk7QUFDaEc7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBO0FBQ0E7QUFDQSx5Q0FBeUMsNEJBQTRCOztBQUVyRTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxzQkFBc0I7QUFDdEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxrREFBa0Qsa0JBQWtCO0FBQ3BFO0FBQ0EsaUJBQWlCO0FBQ2pCOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0NBQW9DLFdBQVc7QUFDL0M7QUFDQTtBQUNBLGtDQUFrQyxhQUFhO0FBQy9DO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsMERBQTBELFdBQVc7QUFDckU7QUFDQSxrQ0FBa0MsU0FBUztBQUMzQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLCtDQUErQyxTQUFTO0FBQ3hEO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsdUNBQXVDLFdBQVc7QUFDbEQ7QUFDQTtBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ0E7QUFDQSxpQkFBaUI7QUFDakI7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGNBQWM7QUFDZDtBQUNBO0FBQ0EsdURBQXVELFlBQVk7QUFDbkU7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EscUJBQXFCO0FBQ3JCLGtCQUFrQjtBQUNsQix1RUFBdUU7QUFDdkUsMkJBQTJCLElBQUk7QUFDL0I7QUFDQTtBQUNBLFNBQVM7QUFDVCxDQUFDOzs7Ozs7Ozs7Ozs7Ozs7O0FDM2QwQzs7QUFFNUIsK0JBQStCLHVEQUFXO0FBQ3pEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQkFBb0I7QUFDcEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZUFBZSx1REFBVztBQUMxQiIsInNvdXJjZXMiOlsid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvc2hvcnRhbnN3ZXIvY3NzL3Nob3J0YW5zd2VyLmNzcz9kZmI0Iiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvY29tbW9uL2pzL2xhdGV4LWRldGVjdC5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL3Nob3J0YW5zd2VyL2pzL3Nob3J0YW5zd2VyLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvc2hvcnRhbnN3ZXIvanMvdGltZWRfc2hvcnRhbnN3ZXIuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLyoqXG4gKiBSZXR1cm5zIHRydWUgaWYgdGhlIHN0cmluZyBhcHBlYXJzIHRvIGNvbnRhaW4gTGFUZVggbWF0aC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGxvb2tzTGlrZUxhdGV4TWF0aCh0ZXh0KSB7XG4gICAgaWYgKHR5cGVvZiB0ZXh0ICE9PSBcInN0cmluZ1wiKSByZXR1cm4gZmFsc2U7XG5cbiAgICAvLyBDb21tb24gTGFUZVggbWF0aCBkZWxpbWl0ZXJzXG4gICAgY29uc3QgbWF0aERlbGltaXRlcnMgPSBbXG4gICAgICAgIC9cXCRcXCRbXFxzXFxTXSs/XFwkXFwkLywgLy8gJCQgLi4uICQkXG4gICAgICAgIC9cXCRbXiRcXG5dKz9cXCQvLCAvLyAkIC4uLiAkXG4gICAgICAgIC9cXFxcXFxbW1xcc1xcU10rP1xcXFxcXF0vLCAvLyBcXFsgLi4uIFxcXVxuICAgICAgICAvXFxcXFxcKFtcXHNcXFNdKz9cXFxcXFwpLywgLy8gXFwoIC4uLiBcXClcbiAgICBdO1xuXG4gICAgLy8gQ29tbW9uIG1hdGggY29tbWFuZHMgKGF2b2lkIGdlbmVyaWMgXFx0ZXh0IG9yIFxccmVmLW9ubHkgY2FzZXMpXG4gICAgY29uc3QgbWF0aENvbW1hbmRzID1cbiAgICAgICAgL1xcXFwoZnJhY3xzcXJ0fHN1bXxwcm9kfGludHxsaW18c2lufGNvc3x0YW58bG9nfGxufGFscGhhfGJldGF8Z2FtbWF8cGl8dGhldGF8c2lnbWF8RGVsdGF8Y2RvdHx0aW1lc3xsZXF8Z2VxfG5lcSlcXGIvO1xuXG4gICAgLy8gU3VwZXJzY3JpcHRzL3N1YnNjcmlwdHMgbGlrZSB4XjIgb3IgYV9pXG4gICAgY29uc3Qgc3VwZXJTdWJTY3JpcHQgPSAvW2EtekEtWjAtOV1cXHMqW1xcXl9dXFxzKlxcez8uKz9cXH0/LztcblxuICAgIHJldHVybiAoXG4gICAgICAgIG1hdGhEZWxpbWl0ZXJzLnNvbWUoKHJlKSA9PiByZS50ZXN0KHRleHQpKSB8fFxuICAgICAgICBtYXRoQ29tbWFuZHMudGVzdCh0ZXh0KSB8fFxuICAgICAgICBzdXBlclN1YlNjcmlwdC50ZXN0KHRleHQpXG4gICAgKTtcbn1cbiIsIi8qPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG49PT09PT09ICAgIE1hc3RlciBzaG9ydGFuc3dlci5qcyAgICA9PT09PT09PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbj09PSAgICAgVGhpcyBmaWxlIGNvbnRhaW5zIHRoZSBKUyBmb3IgICAgPT09XG49PT0gdGhlIFJ1bmVzdG9uZSBzaG9ydGFuc3dlciBjb21wb25lbnQuID09PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbj09PSAgICAgICAgICAgICAgQ3JlYXRlZCBieSAgICAgICAgICAgICAgPT09XG49PT0gICAgICAgICAgIElzYWlhaCBNYXllcmNoYWsgICAgICAgICAgID09PVxuPT09ICAgICAgICAgICAgICAgIDcvMi8xNSAgICAgICAgICAgICAgICA9PT1cbj09PSAgICAgICAgICAgICAgQnJhZCBNaWxsZXIgICAgICAgICAgICAgPT09XG49PT0gICAgICAgICAgICAgICAgMjAxOSAgICAgICAgICAgICAgICAgID09PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cblxuaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9ydW5lc3RvbmViYXNlLmpzXCI7XG5pbXBvcnQgeyBsb29rc0xpa2VMYXRleE1hdGggfSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL2xhdGV4LWRldGVjdC5qc1wiO1xuaW1wb3J0IFwiLi8uLi9jc3Mvc2hvcnRhbnN3ZXIuY3NzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNob3J0QW5zd2VyIGV4dGVuZHMgUnVuZXN0b25lQmFzZSB7XG4gICAgY29uc3RydWN0b3Iob3B0cykge1xuICAgICAgICBzdXBlcihvcHRzKTtcbiAgICAgICAgaWYgKG9wdHMpIHtcbiAgICAgICAgICAgIHZhciBvcmlnID0gb3B0cy5vcmlnOyAvLyBlbnRpcmUgPHA+IGVsZW1lbnQgdGhhdCB3aWxsIGJlIHJlcGxhY2VkIGJ5IG5ldyBIVE1MXG4gICAgICAgICAgICB0aGlzLnVzZVJ1bmVzdG9uZVNlcnZpY2VzID1cbiAgICAgICAgICAgICAgICBvcHRzLnVzZVJ1bmVzdG9uZVNlcnZpY2VzIHx8IGVCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzO1xuICAgICAgICAgICAgdGhpcy5vcmlnRWxlbSA9IG9yaWc7XG4gICAgICAgICAgICB0aGlzLmRpdmlkID0gb3JpZy5pZDtcbiAgICAgICAgICAgIHRoaXMucXVlc3Rpb24gPSB0aGlzLm9yaWdFbGVtLmlubmVySFRNTDtcbiAgICAgICAgICAgIHRoaXMub3B0aW9uYWwgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMuYXR0YWNoVVJMID0gb3B0cy5hdHRhY2hVUkw7XG4gICAgICAgICAgICBpZiAodGhpcy5vcmlnRWxlbS5oYXNBdHRyaWJ1dGUoXCJkYXRhLW9wdGlvbmFsXCIpKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5vcHRpb25hbCA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5vcmlnRWxlbS5oYXNBdHRyaWJ1dGUoXCJkYXRhLWF0dGFjaG1lbnRcIikpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmF0dGFjaG1lbnQgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5wbGFjZWhvbGRlciA9XG4gICAgICAgICAgICAgICAgdGhpcy5vcmlnRWxlbS5nZXRBdHRyaWJ1dGUoXCJkYXRhLXBsYWNlaG9sZGVyXCIpIHx8XG4gICAgICAgICAgICAgICAgXCJXcml0ZSB5b3VyIGFuc3dlciBoZXJlXCI7XG4gICAgICAgICAgICB0aGlzLnJlbmRlckhUTUwoKTtcbiAgICAgICAgICAgIHRoaXMuY2FwdGlvbiA9IFwic2hvcnRhbnN3ZXJcIjtcbiAgICAgICAgICAgIHRoaXMuYWRkQ2FwdGlvbihcInJ1bmVzdG9uZVwiKTtcbiAgICAgICAgICAgIHRoaXMuY2hlY2tTZXJ2ZXIoXCJzaG9ydGFuc3dlclwiLCB0cnVlKTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgUHJpc20gIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgICAgICBQcmlzbS5oaWdobGlnaHRBbGxVbmRlcih0aGlzLmNvbnRhaW5lckRpdik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5hdHRhY2htZW50KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5nZXRBdHRhY2htZW50TmFtZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmVuZGVySFRNTCgpIHtcbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5pZCA9IHRoaXMuZGl2aWQ7XG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2LmNsYXNzTGlzdC5hZGQoXG4gICAgICAgICAgICAuLi4odGhpcy5vcmlnRWxlbS5nZXRBdHRyaWJ1dGUoXCJjbGFzc1wiKSB8fCBcIlwiKVxuICAgICAgICAgICAgICAgIC5zcGxpdChcIiBcIilcbiAgICAgICAgICAgICAgICAuZmlsdGVyKEJvb2xlYW4pLFxuICAgICAgICApO1xuICAgICAgICB0aGlzLm5ld0Zvcm0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZm9ybVwiKTtcbiAgICAgICAgdGhpcy5uZXdGb3JtLmlkID0gdGhpcy5kaXZpZCArIFwiX2pvdXJuYWxcIjtcbiAgICAgICAgdGhpcy5uZXdGb3JtLm5hbWUgPSB0aGlzLm5ld0Zvcm0uaWQ7XG4gICAgICAgIHRoaXMubmV3Rm9ybS5hY3Rpb24gPSBcIlwiO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLm5ld0Zvcm0pO1xuICAgICAgICB0aGlzLmZvcm1QYXJ0cyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHRoaXMubmV3Rm9ybS5hcHBlbmRDaGlsZCh0aGlzLmZvcm1QYXJ0cyk7XG4gICAgICAgIHRoaXMuZmlyc3RMZWdlbmREaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICAvLyBtb3ZlIGNvbnRlbnRzIHRvIG5ldyBkaXYsIGtlZXBpbmcgYW55IGV2ZW50IGxpc3RlbmVyc1xuICAgICAgICB3aGlsZSAodGhpcy5vcmlnRWxlbS5maXJzdENoaWxkKSB7XG4gICAgICAgICAgICB0aGlzLmZpcnN0TGVnZW5kRGl2LmFwcGVuZENoaWxkKHRoaXMub3JpZ0VsZW0uZmlyc3RDaGlsZCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5maXJzdExlZ2VuZERpdi5jbGFzc0xpc3QuYWRkKFwiam91cm5hbC1xdWVzdGlvblwiKTtcbiAgICAgICAgdGhpcy5maXJzdExlZ2VuZERpdi5jbGFzc0xpc3QuYWRkKFwiZXhlcmNpc2Utc3RhdGVtZW50XCIpO1xuICAgICAgICB0aGlzLmZvcm1QYXJ0cy5hcHBlbmRDaGlsZCh0aGlzLmZpcnN0TGVnZW5kRGl2KTtcbiAgICAgICAgdGhpcy5qSW5wdXREaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLmpJbnB1dERpdi5pZCA9IHRoaXMuZGl2aWQgKyBcIl9qb3VybmFsX2lucHV0XCI7XG4gICAgICAgIHRoaXMuZm9ybVBhcnRzLmFwcGVuZENoaWxkKHRoaXMuaklucHV0RGl2KTtcbiAgICAgICAgdGhpcy5qT3B0aW9uc0RpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHRoaXMuak9wdGlvbnNEaXYuY2xhc3NMaXN0LmFkZChcImpvdXJuYWwtb3B0aW9uc1wiKTtcbiAgICAgICAgdGhpcy5qSW5wdXREaXYuYXBwZW5kQ2hpbGQodGhpcy5qT3B0aW9uc0Rpdik7XG4gICAgICAgIHRoaXMualRleHRBcmVhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInRleHRhcmVhXCIpO1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS5pZCA9IHRoaXMuZGl2aWQgKyBcIl9zb2x1dGlvblwiO1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwidGV4dGFyZWFcIik7XG4gICAgICAgIHRoaXMualRleHRBcmVhLnBsYWNlaG9sZGVyID0gdGhpcy5wbGFjZWhvbGRlcjtcbiAgICAgICAgdGhpcy5qVGV4dEFyZWEuc3R5bGUuZGlzcGxheSA9IFwiaW5saW5lXCI7XG4gICAgICAgIHRoaXMualRleHRBcmVhLnN0eWxlLndpZHRoID0gXCI1MzBweFwiO1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS5jbGFzc0xpc3QuYWRkKFwiZm9ybS1jb250cm9sXCIpO1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS5yb3dzID0gNDtcbiAgICAgICAgdGhpcy5qVGV4dEFyZWEuY29scyA9IDUwO1xuICAgICAgICB0aGlzLmpPcHRpb25zRGl2LmFwcGVuZENoaWxkKHRoaXMualRleHRBcmVhKTtcblxuICAgICAgICAvLyBmaXJlcyB3aGVuIHdlIGxvb3NlIGZvY3VzIG9uIHRoZSB0ZXh0YXJlYSBhZnRlciBtYWtpbmcgYSBjaGFuZ2VcbiAgICAgICAgLy8gbWFyayBpdCBhcyBhbnN3ZXJlZCBmb3IgcGVlci90aW1lZCBwdXJwb3Nlc1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS5vbmNoYW5nZSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIHRoaXMuaXNBbnN3ZXJlZCA9IHRydWU7XG4gICAgICAgIH0uYmluZCh0aGlzKTtcblxuICAgICAgICAvLyB0aGUgYW5zd2VyIGhhcyBub3QgYmVlbiBzYXZlZCB5ZXQuIFVwZGF0ZSBhcyBzb29uIGFzIHVzZXIgdHlwZXMgaW5cbiAgICAgICAgLy8gdGhlIGJveCwgbm90IGp1c3Qgd2hlbiB0aGV5IGxvb3NlIGZvY3VzLlxuICAgICAgICB0aGlzLmpUZXh0QXJlYS5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLmZlZWRiYWNrRGl2LmNsYXNzTGlzdC5yZW1vdmUoXCJ2aXN1YWxseWhpZGRlblwiKTtcbiAgICAgICAgICAgIGlmICh0aGlzLmlzVGltZWQpIHtcbiAgICAgICAgICAgICAgICAvLyBubyBuZWVkIGZvciBkYW5nZXIgc3RhdHVzLi4uIG5vdGhpbmcgZm9yIHVzZXIgdG8gZG8gaGVyZVxuICAgICAgICAgICAgICAgIHRoaXMuZmVlZGJhY2tEaXYuaW5uZXJIVE1MID1cbiAgICAgICAgICAgICAgICAgICAgXCJZb3VyIGFuc3dlciBpcyBhdXRvbWF0aWNhbGx5IHNhdmVkLlwiO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLmZlZWRiYWNrRGl2LmlubmVySFRNTCA9XG4gICAgICAgICAgICAgICAgICAgIFwiWW91ciBhbnN3ZXIgaGFzIG5vdCBiZWVuIHNhdmVkIHlldCFcIjtcbiAgICAgICAgICAgICAgICB0aGlzLmZlZWRiYWNrRGl2LmNsYXNzTGlzdC5yZW1vdmUoXCJhbGVydC1zdWNjZXNzXCIpO1xuICAgICAgICAgICAgICAgIHRoaXMuZmVlZGJhY2tEaXYuY2xhc3NMaXN0LmFkZChcImFsZXJ0XCIsIFwiYWxlcnQtZGFuZ2VyXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLmpUZXh0QXJlYS5hZGRFdmVudExpc3RlbmVyKFwiaW5wdXRcIiwgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5qVGV4dEFyZWEuc3R5bGUuaGVpZ2h0ID0gXCJhdXRvXCI7XG4gICAgICAgICAgICB0aGlzLmpUZXh0QXJlYS5zdHlsZS5oZWlnaHQgPSBgJHt0aGlzLmpUZXh0QXJlYS5zY3JvbGxIZWlnaHR9cHhgO1xuICAgICAgICAgICAgdGhpcy5yZW5kZXJNYXRoKHRoaXMualRleHRBcmVhLnZhbHVlKTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuYnV0dG9uRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5mb3JtUGFydHMuYXBwZW5kQ2hpbGQodGhpcy5idXR0b25EaXYpO1xuICAgICAgICB0aGlzLnN1Ym1pdEJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gICAgICAgIHRoaXMuc3VibWl0QnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJidG5cIiwgXCJidG4tc3VjY2Vzc1wiKTtcbiAgICAgICAgdGhpcy5zdWJtaXRCdXR0b24udHlwZSA9IFwiYnV0dG9uXCI7XG4gICAgICAgIHRoaXMuc3VibWl0QnV0dG9uLnRleHRDb250ZW50ID0gXCJTYXZlXCI7XG4gICAgICAgIHRoaXMuc3VibWl0QnV0dG9uLm9uY2xpY2sgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICB0aGlzLmNoZWNrQ3VycmVudEFuc3dlcigpO1xuICAgICAgICAgICAgdGhpcy5sb2dDdXJyZW50QW5zd2VyKCk7XG4gICAgICAgICAgICB0aGlzLnJlbmRlckZlZWRiYWNrKCk7XG4gICAgICAgIH0uYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5idXR0b25EaXYuYXBwZW5kQ2hpbGQodGhpcy5zdWJtaXRCdXR0b24pO1xuXG4gICAgICAgIHRoaXMub3RoZXJPcHRpb25zRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5vdGhlck9wdGlvbnNEaXYuc3R5bGUucGFkZGluZ0xlZnQgPSBcIjIwcHhcIjtcbiAgICAgICAgdGhpcy5vdGhlck9wdGlvbnNEaXYuY2xhc3NMaXN0LmFkZChcImpvdXJuYWwtb3B0aW9uc1wiKTtcbiAgICAgICAgdGhpcy5mb3JtUGFydHMuYXBwZW5kQ2hpbGQodGhpcy5vdGhlck9wdGlvbnNEaXYpO1xuICAgICAgICAvLyBhZGQgYSBmZWVkYmFjayBkaXYgdG8gZ2l2ZSB1c2VyIGZlZWRiYWNrXG4gICAgICAgIHRoaXMuZmVlZGJhY2tEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLmZlZWRiYWNrRGl2LnN0eWxlLndpZHRoID0gXCI1MzBweFwiO1xuICAgICAgICB0aGlzLmZlZWRiYWNrRGl2LnN0eWxlLmZvbnRTdHlsZSA9IFwiaXRhbGljXCI7XG4gICAgICAgIHRoaXMuZmVlZGJhY2tEaXYuaWQgPSB0aGlzLmRpdmlkICsgXCJfZmVlZGJhY2tcIjtcbiAgICAgICAgdGhpcy5mZWVkYmFja0Rpdi5jbGFzc0xpc3QuYWRkKFxuICAgICAgICAgICAgXCJzaG9ydGFuc3dlcl9fZmVlZGJhY2tcIixcbiAgICAgICAgICAgIFwidmlzdWFsbHloaWRkZW5cIixcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5mZWVkYmFja0Rpdi5hcmlhTGl2ZSA9IFwicG9saXRlXCI7XG4gICAgICAgIHRoaXMuZm9ybVBhcnRzLmFwcGVuZENoaWxkKHRoaXMuZmVlZGJhY2tEaXYpO1xuICAgICAgICBpZiAodGhpcy5hdHRhY2htZW50KSB7XG4gICAgICAgICAgICBsZXQgYXR0YWNoRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgICAgIHRoaXMuYXR0YWNoRGl2ID0gYXR0YWNoRGl2O1xuICAgICAgICAgICAgaWYgKHRoaXMuZ3JhZGVyYWN0aXZlKSB7XG4gICAgICAgICAgICAgICAgLy8gSWYgaW4gZ3JhZGluZyBtb2RlIG1ha2UgYSBidXR0b24gdG8gY3JlYXRlIGEgcG9wdXAgd2l0aCB0aGUgaW1hZ2VcbiAgICAgICAgICAgICAgICBsZXQgdmlld0J1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gICAgICAgICAgICAgICAgdmlld0J1dHRvbi50eXBlID0gXCJidXR0b25cIjtcbiAgICAgICAgICAgICAgICB2aWV3QnV0dG9uLmlubmVySFRNTCA9IFwiVmlldyBBdHRhY2htZW50XCI7XG4gICAgICAgICAgICAgICAgdmlld0J1dHRvbi5vbmNsaWNrID0gdGhpcy52aWV3RmlsZS5iaW5kKHRoaXMpO1xuICAgICAgICAgICAgICAgIGF0dGFjaERpdi5hcHBlbmRDaGlsZCh2aWV3QnV0dG9uKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8gT3RoZXJ3aXNlIG1ha2UgYSBidXR0b24gZm9yIHRoZSBzdHVkZW50IHRvIHNlbGVjdCBhIGZpbGUgdG8gdXBsb2FkLlxuICAgICAgICAgICAgICAgIHRoaXMuZmlsZVVwbG9hZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbnB1dFwiKTtcbiAgICAgICAgICAgICAgICB0aGlzLmZpbGVVcGxvYWQudHlwZSA9IFwiZmlsZVwiO1xuICAgICAgICAgICAgICAgIHRoaXMuZmlsZVVwbG9hZC5pZCA9IGAke3RoaXMuZGl2aWR9X2ZpbGVtZWA7XG4gICAgICAgICAgICAgICAgYXR0YWNoRGl2LmFwcGVuZENoaWxkKHRoaXMuZmlsZVVwbG9hZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZChhdHRhY2hEaXYpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMub3JpZ0VsZW0ucmVwbGFjZVdpdGgodGhpcy5jb250YWluZXJEaXYpO1xuICAgICAgICB0aGlzLnF1ZXVlTWF0aEpheCh0aGlzLmNvbnRhaW5lckRpdik7XG4gICAgfVxuXG4gICAgcmVuZGVyTWF0aCh2YWx1ZSkge1xuICAgICAgICBpZiAobG9va3NMaWtlTGF0ZXhNYXRoKHZhbHVlKSkge1xuICAgICAgICAgICAgaWYgKCF0aGlzLnJlbmRlcmVkQW5zd2VyKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5yZWRlcmVkQW5zd2VyRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJlZGVyZWRBbnN3ZXJEaXYuY2xhc3NMaXN0LmFkZChcbiAgICAgICAgICAgICAgICAgICAgXCJzaG9ydGFuc3dlcl9fcmVuZGVyZWQtYW5zd2VyLWRpdlwiLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgdGhpcy5mb3JtUGFydHMuYXBwZW5kQ2hpbGQodGhpcy5yZWRlcmVkQW5zd2VyRGl2KTtcblxuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyZWRBbnN3ZXJMYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsYWJlbFwiKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcmVkQW5zd2VyTGFiZWwuaW5uZXJIVE1MID0gXCJSZW5kZXJlZCBBbnN3ZXI6XCI7XG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJlZEFuc3dlckxhYmVsLmlkID1cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5kaXZpZCArIFwiX3JlbmRlcmVkX2Fuc3dlcl9sYWJlbFwiO1xuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyZWRBbnN3ZXJMYWJlbC5jbGFzc0xpc3QuYWRkKFxuICAgICAgICAgICAgICAgICAgICBcInNob3J0YW5zd2VyX19yZW5kZXJlZC1hbnN3ZXItbGFiZWxcIixcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIHRoaXMucmVkZXJlZEFuc3dlckRpdi5hcHBlbmRDaGlsZCh0aGlzLnJlbmRlcmVkQW5zd2VyTGFiZWwpO1xuXG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJlZEFuc3dlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJlZEFuc3dlci5jbGFzc0xpc3QuYWRkKFxuICAgICAgICAgICAgICAgICAgICBcInNob3J0YW5zd2VyX19yZW5kZXJlZC1hbnN3ZXJcIixcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyZWRBbnN3ZXIuY2xhc3NMaXN0LmFkZChcImxhdGV4b3V0cHV0XCIpO1xuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyZWRBbnN3ZXIuc2V0QXR0cmlidXRlKFxuICAgICAgICAgICAgICAgICAgICBcImFyaWEtbGFiZWxsZWRieVwiLFxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcmVkQW5zd2VyTGFiZWwuaWQsXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcmVkQW5zd2VyLnNldEF0dHJpYnV0ZShcImFyaWEtbGl2ZVwiLCBcInBvbGl0ZVwiKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJlZGVyZWRBbnN3ZXJEaXYuYXBwZW5kQ2hpbGQodGhpcy5yZW5kZXJlZEFuc3dlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB2YWx1ZSA9IHZhbHVlLnJlcGxhY2UoL1xcJFxcJCguKj8pXFwkXFwkL2csIFwiXFxcXFsgJDEgXFxcXF1cIik7XG4gICAgICAgICAgICB2YWx1ZSA9IHZhbHVlLnJlcGxhY2UoL1xcJCguKj8pXFwkL2csIFwiXFxcXCggJDEgXFxcXClcIik7XG4gICAgICAgICAgICB0aGlzLnJlbmRlcmVkQW5zd2VyLnRleHRDb250ZW50ID0gdmFsdWU7XG5cbiAgICAgICAgICAgIHRoaXMucmVkZXJlZEFuc3dlckRpdi5zdHlsZS5kaXNwbGF5ID0gXCJibG9ja1wiO1xuICAgICAgICAgICAgdGhpcy5xdWV1ZU1hdGhKYXgodGhpcy5yZW5kZXJlZEFuc3dlcik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZiAodGhpcy5yZW5kZXJlZEFuc3dlcikge1xuICAgICAgICAgICAgICAgIHRoaXMucmVkZXJlZEFuc3dlckRpdi5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhc3luYyBjaGVja0N1cnJlbnRBbnN3ZXIoKSB7XG4gICAgICAgIGxldCB2YWx1ZSA9IHRoaXMualRleHRBcmVhLnZhbHVlO1xuICAgICAgICB0aGlzLnJlbmRlck1hdGgodmFsdWUpO1xuICAgICAgICB0aGlzLnNldExvY2FsU3RvcmFnZSh7XG4gICAgICAgICAgICBhbnN3ZXI6IHZhbHVlLFxuICAgICAgICAgICAgdGltZXN0YW1wOiBuZXcgRGF0ZSgpLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBhc3luYyBsb2dDdXJyZW50QW5zd2VyKHNpZCkge1xuICAgICAgICBsZXQgdmFsdWUgPSB0aGlzLmpUZXh0QXJlYS52YWx1ZTtcbiAgICAgICAgdGhpcy5yZW5kZXJNYXRoKHZhbHVlKTtcbiAgICAgICAgdGhpcy5zZXRMb2NhbFN0b3JhZ2Uoe1xuICAgICAgICAgICAgYW5zd2VyOiB2YWx1ZSxcbiAgICAgICAgICAgIHRpbWVzdGFtcDogbmV3IERhdGUoKSxcbiAgICAgICAgfSk7XG4gICAgICAgIGxldCBkYXRhID0ge1xuICAgICAgICAgICAgZXZlbnQ6IFwic2hvcnRhbnN3ZXJcIixcbiAgICAgICAgICAgIGFjdDogdmFsdWUsXG4gICAgICAgICAgICBhbnN3ZXI6IHZhbHVlLFxuICAgICAgICAgICAgZGl2X2lkOiB0aGlzLmRpdmlkLFxuICAgICAgICB9O1xuICAgICAgICBpZiAodHlwZW9mIHNpZCAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgICAgZGF0YS5zaWQgPSBzaWQ7XG4gICAgICAgIH1cbiAgICAgICAgYXdhaXQgdGhpcy5sb2dCb29rRXZlbnQoZGF0YSk7XG4gICAgICAgIGlmICh0aGlzLmF0dGFjaG1lbnQpIHtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMudXBsb2FkRmlsZSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmVuZGVyRmVlZGJhY2soKSB7XG4gICAgICAgIHRoaXMuZmVlZGJhY2tEaXYuaW5uZXJIVE1MID0gXCJZb3VyIGFuc3dlciBoYXMgYmVlbiBzYXZlZC5cIjtcbiAgICAgICAgdGhpcy5mZWVkYmFja0Rpdi5jbGFzc0xpc3QucmVtb3ZlKFwiYWxlcnQtZGFuZ2VyXCIpO1xuICAgICAgICB0aGlzLmZlZWRiYWNrRGl2LmNsYXNzTGlzdC5hZGQoXCJhbGVydFwiLCBcImFsZXJ0LXN1Y2Nlc3NcIik7XG4gICAgICAgIHRoaXMuZmVlZGJhY2tEaXYuY2xhc3NMaXN0LnJlbW92ZShcInZpc3VhbGx5aGlkZGVuXCIpO1xuICAgIH1cbiAgICBzZXRMb2NhbFN0b3JhZ2UoZGF0YSkge1xuICAgICAgICBpZiAoIXRoaXMuZ3JhZGVyYWN0aXZlKSB7XG4gICAgICAgICAgICBsZXQga2V5ID0gdGhpcy5sb2NhbFN0b3JhZ2VLZXkoKTtcbiAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgSlNPTi5zdHJpbmdpZnkoZGF0YSkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGNoZWNrTG9jYWxTdG9yYWdlKCkge1xuICAgICAgICAvLyBSZXBvcHVsYXRlcyB0aGUgc2hvcnQgYW5zd2VyIHRleHRcbiAgICAgICAgLy8gd2hpY2ggd2FzIHN0b3JlZCBpbnRvIGxvY2FsIHN0b3JhZ2UuXG4gICAgICAgIHZhciBhbnN3ZXIgPSBcIlwiO1xuICAgICAgICBpZiAodGhpcy5ncmFkZXJhY3RpdmUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB2YXIgbGVuID0gbG9jYWxTdG9yYWdlLmxlbmd0aDtcbiAgICAgICAgaWYgKGxlbiA+IDApIHtcbiAgICAgICAgICAgIHZhciBleCA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMubG9jYWxTdG9yYWdlS2V5KCkpO1xuICAgICAgICAgICAgaWYgKGV4ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgbGV0IGVycm9yID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgdmFyIHN0b3JlZERhdGEgPSBKU09OLnBhcnNlKGV4KTtcbiAgICAgICAgICAgICAgICAgICAgYW5zd2VyID0gc3RvcmVkRGF0YS5hbnN3ZXI7XG4gICAgICAgICAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIGVycm9yIHdoaWxlIHBhcnNpbmc7IGxpa2VseSBkdWUgdG8gYmFkIHZhbHVlIHN0b3JlZCBpbiBzdG9yYWdlXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgICAgICAgICAgYEVycm9yIHBhcnNpbmcgc3RvcmVkIHNob3J0YW5zd2VyIGRhdGEgZm9yICR7dGhpcy5kaXZpZH06ICR7ZXJyLm1lc3NhZ2V9YCxcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgZXJyb3IgPSB0cnVlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAoZXJyb3IgfHwgc3RvcmVkRGF0YS50aW1lc3RhbXAgPCBlQm9va0NvbmZpZy50ZXJtU3RhcnREYXRlKSB7XG4gICAgICAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMubG9jYWxTdG9yYWdlS2V5KCkpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmICh0aGlzLmpUZXh0QXJlYSkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmpUZXh0QXJlYS52YWx1ZSA9IGFuc3dlcjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJNYXRoKGFuc3dlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmVzdG9yZUFuc3dlcnMoZGF0YSkge1xuICAgICAgICAvLyBSZXN0b3JlIGFuc3dlcnMgZnJvbSBzdG9yYWdlIHJldHJpZXZhbCBkb25lIGluIFJ1bmVzdG9uZUJhc2VcbiAgICAgICAgLy8gc29tZXRpbWVzIGRhdGEuYW5zd2VyIGNhbiBiZSBudWxsXG4gICAgICAgIGlmICghZGF0YS5hbnN3ZXIpIHtcbiAgICAgICAgICAgIGRhdGEuYW5zd2VyID0gXCJcIjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFuc3dlciA9IGRhdGEuYW5zd2VyO1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS52YWx1ZSA9IHRoaXMuYW5zd2VyO1xuICAgICAgICB0aGlzLnJlbmRlck1hdGgodGhpcy5hbnN3ZXIpO1xuXG4gICAgICAgIGxldCBwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgICAgIHAuY2xhc3NMaXN0LmFkZChcInNob3J0YW5zd2VyX190aW1lc3RhbXBcIik7XG4gICAgICAgIHRoaXMuaklucHV0RGl2LmFwcGVuZENoaWxkKHApO1xuICAgICAgICB2YXIgdHNTdHJpbmcgPSBcIlwiO1xuICAgICAgICBpZiAoZGF0YS50aW1lc3RhbXApIHtcbiAgICAgICAgICAgIHRzU3RyaW5nID0gbmV3IERhdGUoZGF0YS50aW1lc3RhbXApLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0c1N0cmluZyA9IFwiXCI7XG4gICAgICAgIH1cbiAgICAgICAgcC50ZXh0Q29udGVudCA9IHRzU3RyaW5nO1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS5zdHlsZS5oZWlnaHQgPSBcImF1dG9cIjtcbiAgICAgICAgdGhpcy5qVGV4dEFyZWEuc3R5bGUuaGVpZ2h0ID0gYCR7dGhpcy5qVGV4dEFyZWEuc2Nyb2xsSGVpZ2h0fXB4YDtcblxuICAgICAgICBpZiAoZGF0YS5sYXN0X2Fuc3dlcikge1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50X2Fuc3dlciA9IFwib250aW1lXCI7XG4gICAgICAgICAgICBsZXQgdG9nZ2xlX2Fuc3dlcl9idXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpO1xuICAgICAgICAgICAgdG9nZ2xlX2Fuc3dlcl9idXR0b24udHlwZSA9IFwiYnV0dG9uXCI7XG4gICAgICAgICAgICB0b2dnbGVfYW5zd2VyX2J1dHRvbi50ZXh0Q29udGVudCA9IFwiU2hvdyBMYXRlIEFuc3dlclwiO1xuICAgICAgICAgICAgdG9nZ2xlX2Fuc3dlcl9idXR0b24uY2xhc3NMaXN0LmFkZChcImJ0blwiLCBcImJ0bi13YXJuaW5nXCIpO1xuICAgICAgICAgICAgdG9nZ2xlX2Fuc3dlcl9idXR0b24uc3R5bGUubWFyZ2luTGVmdCA9IFwiNXB4XCI7XG5cbiAgICAgICAgICAgIHRvZ2dsZV9hbnN3ZXJfYnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICAgICAgICAgXCJjbGlja1wiLFxuICAgICAgICAgICAgICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgdmFyIGRpc3BsYXlfdGltZXN0YW1wLCBidXR0b25fdGV4dDtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMuY3VycmVudF9hbnN3ZXIgPT09IFwib250aW1lXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMualRleHRBcmVhLnZhbHVlID0gZGF0YS5sYXN0X2Fuc3dlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuYW5zd2VyID0gZGF0YS5sYXN0X2Fuc3dlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXlfdGltZXN0YW1wID0gbmV3IERhdGUoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS5sYXN0X3RpbWVzdGFtcCxcbiAgICAgICAgICAgICAgICAgICAgICAgICkudG9Mb2NhbGVTdHJpbmcoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJ1dHRvbl90ZXh0ID0gXCJTaG93IG9uLVRpbWUgQW5zd2VyXCI7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRfYW5zd2VyID0gXCJsYXRlXCI7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmpUZXh0QXJlYS52YWx1ZSA9IGRhdGEuYW5zd2VyO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5hbnN3ZXIgPSBkYXRhLmFuc3dlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXlfdGltZXN0YW1wID0gdHNTdHJpbmc7XG4gICAgICAgICAgICAgICAgICAgICAgICBidXR0b25fdGV4dCA9IFwiU2hvdyBMYXRlIEFuc3dlclwiO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50X2Fuc3dlciA9IFwib250aW1lXCI7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJNYXRoKHRoaXMuYW5zd2VyKTtcbiAgICAgICAgICAgICAgICAgICAgcC50ZXh0Q29udGVudCA9IGBTdWJtaXR0ZWQ6ICR7ZGlzcGxheV90aW1lc3RhbXB9YDtcbiAgICAgICAgICAgICAgICAgICAgdG9nZ2xlX2Fuc3dlcl9idXR0b24udGV4dENvbnRlbnQgPSBidXR0b25fdGV4dDtcbiAgICAgICAgICAgICAgICB9LmJpbmQodGhpcyksXG4gICAgICAgICAgICApO1xuXG4gICAgICAgICAgICB0aGlzLmJ1dHRvbkRpdi5hcHBlbmRDaGlsZCh0b2dnbGVfYW5zd2VyX2J1dHRvbik7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGZlZWRiYWNrU3RyID0gXCJcIjtcbiAgICAgICAgaWYgKHR5cGVvZiBkYXRhLnNjb3JlICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICBmZWVkYmFja1N0ciA9IGBTY29yZTogJHtkYXRhLnNjb3JlfWA7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRhdGEuY29tbWVudCkge1xuICAgICAgICAgICAgZmVlZGJhY2tTdHIgKz0gYCAtLSAke2RhdGEuY29tbWVudH1gO1xuICAgICAgICB9XG4gICAgICAgIGlmIChmZWVkYmFja1N0ciAhPT0gXCJcIikge1xuICAgICAgICAgICAgdGhpcy5mZWVkYmFja0Rpdi5pbm5lckhUTUwgPSBmZWVkYmFja1N0cjtcbiAgICAgICAgICAgIHRoaXMuZmVlZGJhY2tEaXYuY2xhc3NMaXN0LmFkZChcImFsZXJ0XCIsIFwiYWxlcnQtc3VjY2Vzc1wiKTtcbiAgICAgICAgICAgIHRoaXMuZmVlZGJhY2tEaXYuY2xhc3NMaXN0LnJlbW92ZShcInZpc3VhbGx5aGlkZGVuXCIpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZGlzYWJsZUludGVyYWN0aW9uKCkge1xuICAgICAgICB0aGlzLmpUZXh0QXJlYS5kaXNhYmxlZCA9IHRydWU7XG4gICAgfVxuXG4gICAgYXN5bmMgZ2V0QXR0YWNobWVudE5hbWUoKSB7XG4gICAgICAgIC8vIEdldCB0aGUgYXR0YWNobWVudCBuYW1lIGZyb20gdGhlIC9ucy9hc3Nlc3NtZW50L2hhc19hdHRhY2htZW50IGVuZHBvaW50XG4gICAgICAgIGxldCByZXF1ZXN0VXJsID0gYC9ucy9hc3Nlc3NtZW50L2hhc19hdHRhY2htZW50LyR7dGhpcy5kaXZpZH1gO1xuICAgICAgICBpZiAodGhpcy5zaWQpIHtcbiAgICAgICAgICAgIHJlcXVlc3RVcmwgKz0gYD9zaWQ9JHt0aGlzLnNpZH1gO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2gocmVxdWVzdFVybCk7XG4gICAgICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXG4gICAgICAgICAgICAgICAgXCJFcnJvciBmZXRjaGluZyBhdHRhY2htZW50IG5hbWU6XCIsXG4gICAgICAgICAgICAgICAgcmVzcG9uc2Uuc3RhdHVzVGV4dCxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBvYmogPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgIGlmIChvYmouZGV0YWlsLmhhc0F0dGFjaG1lbnQpIHtcbiAgICAgICAgICAgIC8vIFJldHVybiB0aGUgUzMga2V5IGZvciB0aGUgYXR0YWNobWVudFxuICAgICAgICAgICAgbGV0IGZpbGVuYW1lID0gb2JqLmRldGFpbC5oYXNBdHRhY2htZW50O1xuICAgICAgICAgICAgLy8gZmlsZW5hbWUgaXMgZXZlcnRoaW5nIGFmdGVyIHRoZSBsYXN0IHNsYXNoXG4gICAgICAgICAgICBmaWxlbmFtZSA9IGZpbGVuYW1lLnN1YnN0cmluZyhmaWxlbmFtZS5sYXN0SW5kZXhPZihcIi9cIikgKyAxKTtcbiAgICAgICAgICAgIGxldCBmbWVzcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgICAgICAgZm1lc3MudGV4dENvbnRlbnQgPSBgQXR0YWNobWVudDogJHtmaWxlbmFtZX1gO1xuICAgICAgICAgICAgdGhpcy5hdHRhY2hEaXYuYXBwZW5kQ2hpbGQoZm1lc3MpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgYXN5bmMgdXBsb2FkRmlsZSgpIHtcbiAgICAgICAgY29uc3QgZmlsZXMgPSB0aGlzLmZpbGVVcGxvYWQuZmlsZXM7XG4gICAgICAgIC8vIGdldCB0aGUgc3VmZml4IGZyb20gdGhlIGZpbGUgbmFtZVxuICAgICAgICBjb25zdCBmaWxlTmFtZSA9IGZpbGVzWzBdLm5hbWU7XG4gICAgICAgIGNvbnN0IHN1ZmZpeCA9IGZpbGVOYW1lLnNwbGl0KFwiLlwiKS5wb3AoKTtcbiAgICAgICAgLy8gaWYgdGhlIHN1ZmZpeCBpcyBub3QgaW4gdGhlIGxpc3Qgb2YgYWxsb3dlZCBzdWZmaXhlcywgcmV0dXJuXG4gICAgICAgIGlmICghW1wianBnXCIsIFwianBlZ1wiLCBcInBuZ1wiLCBcImdpZlwiLCBcInBkZlwiXS5pbmNsdWRlcyhzdWZmaXgpKSB7XG4gICAgICAgICAgICBhbGVydChcbiAgICAgICAgICAgICAgICBcIkZpbGUgdHlwZSBub3QgYWxsb3dlZC4gUGxlYXNlIHVwbG9hZCBhIGpwZywganBlZywgcG5nLCBnaWYsIG9yIHBkZiBmaWxlLlwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICAvLyBpZiB0aGUgZmlsZSBzaXplIGlzIGdyZWF0ZXIgdGhhbiA1TUIsIHJldHVyblxuICAgICAgICBpZiAoZmlsZXNbMF0uc2l6ZSA+IDUgKiAxMDI0ICogMTAyNCkge1xuICAgICAgICAgICAgYWxlcnQoXCJGaWxlIHNpemUgZXhjZWVkcyA1TUIgbGltaXQuIFBsZWFzZSB1cGxvYWQgYSBzbWFsbGVyIGZpbGUuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGRhdGEgPSBuZXcgRm9ybURhdGEoKTtcbiAgICAgICAgaWYgKHRoaXMuZmlsZVVwbG9hZC5maWxlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBkYXRhLmFwcGVuZChcImZpbGVcIiwgZmlsZXNbMF0pO1xuICAgICAgICAgICAgZmV0Y2goYC9ucy9sb2dnZXIvdXBsb2FkLyR7dGhpcy5kaXZpZH1gLCB7XG4gICAgICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgICAgICBib2R5OiBkYXRhLFxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAudGhlbigocmVzcG9uc2UpID0+IHJlc3BvbnNlLmpzb24oKSlcbiAgICAgICAgICAgICAgICAudGhlbigoZGF0YSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhkYXRhKTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5jYXRjaCgoZXJyb3IpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihlcnJvcik7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB2aWV3RmlsZSgpIHtcbiAgICAgICAgLy8gR2V0IHRoZSBVUkwgZnJvbSB0aGUgUzMgQVBJIC0tIHNhdmVkIHdoZW4gd2UgZGlzcGxheSBpbiBncmFkZXIgbW9kZVxuICAgICAgICBpZiAodGhpcy5hdHRhY2hVUkwpIHtcbiAgICAgICAgICAgIC8vd2luZG93Lm9wZW4odGhpcy5hdHRhY2hVUkwsIFwiX2JsYW5rXCIpO1xuICAgICAgICAgICAgLy88ZW1iZWQgc3JjPVwiZXhhbXBsZS5wZGZcIiB0eXBlPVwiYXBwbGljYXRpb24vcGRmXCIgd2lkdGg9XCIxMDAlXCIgaGVpZ2h0PVwiNjAwcHhcIiAvPlxuICAgICAgICAgICAgLy9zd2l0Y2ggdG9cbiAgICAgICAgICAgIGNvbnN0IGltYWdlX3dpbmRvdyA9IHdpbmRvdy5vcGVuKFwiXCIsIFwiX2JsYW5rXCIpO1xuICAgICAgICAgICAgaWYgKHRoaXMuYXR0YWNoVVJMLmluZGV4T2YoXCIucGRmP1wiKSAhPT0gLTEpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBlbWJlZCA9IGltYWdlX3dpbmRvdy5kb2N1bWVudC5jcmVhdGVFbGVtZW50KFwib2JqZWN0XCIpO1xuICAgICAgICAgICAgICAgIGVtYmVkLnNldEF0dHJpYnV0ZShcImRhdGFcIiwgdGhpcy5hdHRhY2hVUkwpO1xuICAgICAgICAgICAgICAgIGVtYmVkLnNldEF0dHJpYnV0ZShcInR5cGVcIiwgXCJhcHBsaWNhdGlvbi9wZGZcIik7XG4gICAgICAgICAgICAgICAgZW1iZWQuc2V0QXR0cmlidXRlKFwid2lkdGhcIiwgXCI4MDBweFwiKTtcbiAgICAgICAgICAgICAgICBlbWJlZC5zZXRBdHRyaWJ1dGUoXCJoZWlnaHRcIiwgXCIxMDQwcHhcIik7XG4gICAgICAgICAgICAgICAgaW1hZ2Vfd2luZG93LmRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoZW1iZWQpO1xuICAgICAgICAgICAgICAgIGxldCBhbHQgPSBpbWFnZV93aW5kb3cuZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFcIik7XG4gICAgICAgICAgICAgICAgYWx0LnNldEF0dHJpYnV0ZShcImhyZWZcIiwgdGhpcy5hdHRhY2hVUkwpO1xuICAgICAgICAgICAgICAgIGFsdC5pbm5lclRleHQgPSBcIkRvd25sb2FkIFBERlwiO1xuICAgICAgICAgICAgICAgIGVtYmVkLmFwcGVuZENoaWxkKGFsdCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnN0IGltZyA9IGltYWdlX3dpbmRvdy5kb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpO1xuICAgICAgICAgICAgICAgIGltZy5zZXRBdHRyaWJ1dGUoXCJzcmNcIiwgdGhpcy5hdHRhY2hVUkwpO1xuICAgICAgICAgICAgICAgIGltZy5zZXRBdHRyaWJ1dGUoXCJzdHlsZVwiLCBcIndpZHRoOjEwMCU7IGhlaWdodDphdXRvO1wiKTtcbiAgICAgICAgICAgICAgICBpbWFnZV93aW5kb3cuZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChpbWcpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYWxlcnQoXCJObyBhdHRhY2htZW50IGZvciB0aGlzIHN0dWRlbnQuXCIpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG4vKj09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuPT0gRmluZCB0aGUgY3VzdG9tIEhUTUwgdGFncyBhbmQgPT1cbj09ICAgZXhlY3V0ZSBvdXIgY29kZSBvbiB0aGVtICAgID09XG49PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0qL1xuZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInJ1bmVzdG9uZTpsb2dpbi1jb21wbGV0ZVwiLCBmdW5jdGlvbiAoKSB7XG4gICAgZG9jdW1lbnRcbiAgICAgICAgLnF1ZXJ5U2VsZWN0b3JBbGwoXCJbZGF0YS1jb21wb25lbnQ9c2hvcnRhbnN3ZXJdXCIpXG4gICAgICAgIC5mb3JFYWNoKGZ1bmN0aW9uIChlbCkge1xuICAgICAgICAgICAgLy8gSWYgdGhpcyBlbGVtZW50IGV4aXN0cyB3aXRoaW4gYSB0aW1lZCBjb21wb25lbnQsIGRvbid0IHJlbmRlciBpdCBoZXJlXG4gICAgICAgICAgICBpZiAoIWVsLmNsb3Nlc3QoXCJbZGF0YS1jb21wb25lbnQ9dGltZWRBc3Nlc3NtZW50XVwiKSkge1xuICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICAgIHdpbmRvdy5jb21wb25lbnRNYXBbZWwuaWRdID0gbmV3IFNob3J0QW5zd2VyKHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG9yaWc6IGVsLFxuICAgICAgICAgICAgICAgICAgICAgICAgdXNlUnVuZXN0b25lU2VydmljZXM6IGVCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzLFxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coYEVycm9yIHJlbmRlcmluZyBTaG9ydEFuc3dlciBQcm9ibGVtICR7ZWwuaWR9XG4gICAgICAgICAgICAgICAgRGV0YWlsczogJHtlcnJ9YCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbn0pO1xuIiwiaW1wb3J0IFNob3J0QW5zd2VyIGZyb20gXCIuL3Nob3J0YW5zd2VyLmpzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpbWVkU2hvcnRBbnN3ZXIgZXh0ZW5kcyBTaG9ydEFuc3dlciB7XG4gICAgY29uc3RydWN0b3Iob3B0cykge1xuICAgICAgICBzdXBlcihvcHRzKTtcbiAgICAgICAgdGhpcy5yZW5kZXJUaW1lZEljb24odGhpcy5jb250YWluZXJEaXYpO1xuICAgICAgICB0aGlzLmlzVGltZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmhpZGVCdXR0b25zKCk7XG4gICAgfVxuICAgIGhpZGVCdXR0b25zKCkge1xuICAgICAgICBpZiAodGhpcy5zdWJtaXRCdXR0b24pIHtcbiAgICAgICAgICAgIHRoaXMuc3VibWl0QnV0dG9uLnN0eWxlLmRpc3BsYXkgPSBcIm5vbmVcIjtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZW5kZXJUaW1lZEljb24oY29tcG9uZW50KSB7XG4gICAgICAgIC8vIHJlbmRlcnMgdGhlIGNsb2NrIGljb24gb24gdGltZWQgY29tcG9uZW50cy4gICAgVGhlIGNvbXBvbmVudCBwYXJhbWV0ZXJcbiAgICAgICAgLy8gaXMgdGhlIGVsZW1lbnQgdGhhdCB0aGUgaWNvbiBzaG91bGQgYmUgYXBwZW5kZWQgdG8uXG4gICAgICAgIHZhciB0aW1lSWNvbkRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHZhciB0aW1lSWNvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG5cbiAgICAgICAgdGltZUljb24uc3JjID0gXCIuLi9fc3RhdGljL2Nsb2NrLnBuZ1wiO1xuICAgICAgICB0aW1lSWNvbi5zdHlsZS53aWR0aCA9IFwiMTVweFwiO1xuICAgICAgICB0aW1lSWNvbi5zdHlsZS5oZWlnaHQgPSBcIjE1cHhcIjtcblxuICAgICAgICB0aW1lSWNvbkRpdi5jbGFzc05hbWUgPSBcInRpbWVUaXBcIjtcbiAgICAgICAgdGltZUljb25EaXYudGl0bGUgPSBcIlwiO1xuICAgICAgICB0aW1lSWNvbkRpdi5hcHBlbmRDaGlsZCh0aW1lSWNvbik7XG5cbiAgICAgICAgLy8gSWYgZmlyc3RDaGlsZCBpcyBudWxsLCBpbnNlcnRCZWZvcmUgYWN0cyBsaWtlIGFwcGVuZENoaWxkXG4gICAgICAgIGNvbXBvbmVudC5pbnNlcnRCZWZvcmUodGltZUljb25EaXYsIGNvbXBvbmVudC5maXJzdENoaWxkKTtcbiAgICB9XG4gICAgY2hlY2tDb3JyZWN0VGltZWQoKSB7XG4gICAgICAgIHJldHVybiBcIklcIjsgLy8gd2UgaWdub3JlIHRoaXMgaW4gdGhlIGdyYWRpbmdcbiAgICB9XG4gICAgaGlkZUZlZWRiYWNrKCkge1xuICAgICAgICBpZiAodGhpcy5mZWVkYmFja0Rpdikge1xuICAgICAgICAgICAgdGhpcy5mZWVkYmFja0Rpdi5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmlmICh0eXBlb2Ygd2luZG93LmNvbXBvbmVudF9mYWN0b3J5ID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgd2luZG93LmNvbXBvbmVudF9mYWN0b3J5ID0ge307XG59XG5cbndpbmRvdy5jb21wb25lbnRfZmFjdG9yeS5zaG9ydGFuc3dlciA9IGZ1bmN0aW9uIChvcHRzKSB7XG4gICAgaWYgKG9wdHMudGltZWQpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBUaW1lZFNob3J0QW5zd2VyKG9wdHMpO1xuICAgIH1cbiAgICByZXR1cm4gbmV3IFNob3J0QW5zd2VyKG9wdHMpO1xufTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==