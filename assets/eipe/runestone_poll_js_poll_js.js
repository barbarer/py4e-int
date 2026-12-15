"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_poll_js_poll_js"],{

/***/ 96835
/*!*************************************!*\
  !*** ./runestone/poll/css/poll.css ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 11168
/*!***********************************!*\
  !*** ./runestone/poll/js/poll.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Poll)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase.js */ 78673);
/* harmony import */ var _css_poll_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../css/poll.css */ 96835);
/*
__author__ = Kirby Olson
__date__ = 6/12/2015  */





class Poll extends _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        var orig = opts.orig; //entire <p> element
        this.origElem = orig;
        this.divid = orig.id;
        this.children = this.origElem.childNodes;
        this.optionList = [];
        this.optsArray = [];
        this.comment = false;
        if (this.origElem.hasAttribute("data-comment")) {
            this.comment = true;
        }
        this.resultsViewer = this.origElem.getAttribute("data-results");
        this.getQuestionText();
        this.getOptionText(); //populates optionList
        this.renderPoll(); //generates HTML
        // Checks localStorage to see if this poll has already been completed by this user.
        this.checkPollStorage();
        this.caption = "Poll";
        this.addCaption("runestone");
    }
    getQuestionText() {
        //finds the text inside the parent tag, but before the first <li> tag and sets it as the question
        var _this = this;
        var firstAnswer;
        for (var i = 0; i < this.children.length; i++) {
            if (this.children[i].tagName == "LI") {
                firstAnswer = _this.children[i];
                break;
            }
        }
        var delimiter = firstAnswer.outerHTML;
        var fulltext = this.origElem.innerHTML;
        var temp = fulltext.split(delimiter);
        this.question = temp[0];
    }
    getOptionText() {
        //Gets the text from each <li> tag and places it in this.optionList
        var _this = this;
        for (var i = 0; i < this.children.length; i++) {
            if (_this.children[i].tagName == "LI") {
                _this.optionList.push(_this.children[i].innerHTML);
            }
        }
    }
    renderPoll() {
        //generates the HTML that the user interacts with
        var _this = this;
        this.containerDiv = document.createElement("div");
        this.pollForm = document.createElement("form");
        this.resultsDiv = document.createElement("div");
        this.resultsDiv.classList.add("poll-results");
        this.containerDiv.id = this.divid;
        const origClass = this.origElem.getAttribute("class");
        if (origClass) {
            this.containerDiv.classList.add(
                ...origClass.split(" ").filter(Boolean),
            );
        }
        this.pollForm.innerHTML = `<div class="exercise-statement">${this.question}</div>`;
        this.pollForm.id = this.divid + "_form";
        this.pollForm.method = "get";
        this.pollForm.action = "";
        this.pollForm.onsubmit = function () {
            return false;
        };
        this.pollFieldset = document.createElement("fieldset");
        let legend = document.createElement("legend");
        legend.innerHTML = "Choices:";
        this.pollFieldset.appendChild(legend);
        this.pollForm.appendChild(this.pollFieldset);
        for (var i = 0; i < this.optionList.length; i++) {
            let label = document.createElement("label");
            label.classList.add("poll-option");
            label.innerHTML += this.optionList[i]; // text content
            var radio = document.createElement("input");
            var tmpid = _this.divid + "_opt_" + i;
            radio.id = tmpid;
            radio.name = this.divid + "_group1";
            radio.type = "radio";
            radio.value = i;
            radio.classList.add("poll-choice-input");
            radio.addEventListener("click", this.submitPoll.bind(this));
            label.prepend(radio);
            this.pollFieldset.appendChild(label);
            this.optsArray.push(radio);
        }

        if (this.comment) {
            this.renderTextField();
        }
        this.resultsDiv.id = this.divid + "_results";
        this.containerDiv.appendChild(this.pollForm);
        this.containerDiv.appendChild(this.resultsDiv);
        this.origElem.replaceWith(this.containerDiv);
        this.queueMathJax(this.containerDiv);
    }
    renderTextField() {
        this.textfield = document.createElement("input");
        this.textfield.type = "text";
        this.textfield.classList.add("form-control");
        this.textfield.style.width = "300px";
        this.textfield.name = this.divid + "_comment";
        this.textfield.placeholder = "Any comments?";
        this.pollForm.appendChild(this.textfield);
        this.pollForm.appendChild(document.createElement("br"));
    }
    async submitPoll() {
        //checks the poll, sets localstorage and submits to the server
        var poll_val = null;
        for (var i = 0; i < this.optsArray.length; i++) {
            if (this.optsArray[i].checked) {
                poll_val = this.optsArray[i].value;
                break;
            }
        }
        if (poll_val === null) return;
        var comment_val = "";
        if (this.comment) {
            comment_val = this.textfield.value;
        }
        var act = "";
        if (comment_val !== "") {
            act = poll_val + ":" + comment_val;
        } else {
            act = poll_val;
        }
        var eventInfo = { event: "poll", act: act, div_id: this.divid };
        // log the response to the database
        this.logBookEvent(eventInfo); // in runestonebase.js
        // log the fact that the user has answered the poll to local storage
        let onlineResponse = "Thanks, your response has been recorded";
        let offlineResponse = "Thanks, your answers are not recorded";
        let onlineUpdate = "Only Your last reponse is recorded";
        let offlineUpdate = "Thanks, your answers are not recorded";
        localStorage.setItem(this.divid, "true");
        if (!document.getElementById(`${this.divid}_sent`)) {
            const span = document.createElement("span");
            span.id = `${this.divid}_sent`;
            span.innerHTML = `<strong>${eBookConfig.useRunestoneServices ? onlineResponse : offlineResponse}</strong>`;
            this.pollForm.appendChild(span);
        } else {
            const sentEl = document.getElementById(`${this.divid}_sent`);
            sentEl.innerHTML = `<strong>${eBookConfig.useRunestoneServices ? onlineUpdate : offlineUpdate}</strong>`;
        }
        // show the results of the poll
        if (this.resultsViewer === "all") {
            var data = {};
            data.div_id = this.divid;
            data.course = eBookConfig.course;
            try {
                const params = new URLSearchParams(data);
                const resp = await fetch(
                    `${eBookConfig.new_server_prefix}/assessment/getpollresults?${params.toString()}`,
                );
                const json = await resp.json();
                this.showPollResults(json);
            } catch (e) {
                this.indicate_component_ready();
            }
        }
    }
    showPollResults(results) {
        //displays the results returned by the server
        results = results.detail;
        var total = results["total"];
        var optCounts = results["opt_counts"];
        var div_id = results["div_id"];
        var my_vote = results["my_vote"];
        // restore current users vote
        if (my_vote > -1) {
            this.optsArray[my_vote].checked = true;
        }
        // show results summary if appropriate
        if (
            (this.resultsViewer === "all" &&
                localStorage.getItem(this.divid) === "true") ||
            eBookConfig.isInstructor
        ) {
            this.resultsDiv.innerHTML = `<b>Results:</b> ${total} responses <br><br>`;
            var list = document.createElement("div");
            list.classList.add("results-container");
            for (var i = 0; i < this.optionList.length; i++) {
                var count;
                var percent;
                if (optCounts[i] > 0) {
                    count = optCounts[i];
                    percent = (count / total) * 100;
                } else {
                    count = 0;
                    percent = 0;
                }
                var text = count + " (" + Math.round(10 * percent) / 10 + "%)"; // round percent to 10ths
                let progressCounterEl = document.createElement("div");
                progressCounterEl.className = "progresscounter";
                progressCounterEl.innerText = `${i + 1}. `;
                let progressBarEl = document.createElement("div");
                let progressBarHTML = "";
                if (percent > 10) {
                    progressBarHTML =
                        "<div class='progress'>" +
                        "<div class='progress-bar progress-bar-success'" +
                        `style="width: ${percent}%; min-width: 2em;">` +
                        "<span class='poll-text'>" +
                        text +
                        "</span></div></div>";
                } else {
                    progressBarHTML =
                        "<div class='progress'>" +
                        "<div class='progress-bar progress-bar-success'" +
                        `style="width: ${percent}%; min-width: 2em;"></div>` +
                        "<span class='poll-text' style='margin: 0 0 0 10px;'>" +
                        text +
                        "</span></div>";
                }
                progressBarEl.innerHTML = progressBarHTML;
                list.appendChild(progressCounterEl);
                list.appendChild(progressBarEl);
            }
            this.resultsDiv.appendChild(list);
        }
        this.indicate_component_ready();
    }
    disableOptions() {}
    async checkPollStorage() {
        //checks the localstorage to see if the poll has been completed already
        var _this = this;
        var len = localStorage.length;
        if (len > 0) {
            //If the poll has already been completed, show the results
            var data = {};
            data.div_id = this.divid;
            data.course = eBookConfig.course;
            try {
                const params = new URLSearchParams(data);
                const resp = await fetch(
                    `${eBookConfig.new_server_prefix}/assessment/getpollresults?${params.toString()}`,
                );
                const json = await resp.json();
                this.showPollResults(json);
            } catch (e) {
                this.indicate_component_ready();
            }
        } else {
            this.indicate_component_ready();
        }
    }
}

// Do not render poll data until login-complete event so we know instructor status
document.addEventListener("runestone:login-complete", function () {
    document
        .querySelectorAll("[data-component=poll]")
        .forEach(function (el, index) {
            try {
                window.componentMap[el.id] = new Poll({ orig: el });
            } catch (err) {
                console.log(`Error rendering Poll Problem ${el.id}
                         Details: ${err}`);
                console.log(err.stack);
            }
        });
});

if (typeof window.component_factory === "undefined") {
    window.component_factory = {};
}
window.component_factory.poll = function (opts) {
    return new Poll(opts);
};


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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O0FBQ0E7QUFDQSx3REFBd0QsVUFBVTtBQUNsRSxjQUFjO0FBQ2QsNERBQTREO0FBQzVELG9DQUFvQyxJQUFJO0FBQ3hDO0FBQ0E7QUFDQSxTQUFTO0FBQ1QsQ0FBQzs7QUFFRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL3BvbGwvY3NzL3BvbGwuY3NzPzhjYTgiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9wb2xsL2pzL3BvbGwuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLypcbl9fYXV0aG9yX18gPSBLaXJieSBPbHNvblxuX19kYXRlX18gPSA2LzEyLzIwMTUgICovXG5cInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9ydW5lc3RvbmViYXNlLmpzXCI7XG5pbXBvcnQgXCIuLi9jc3MvcG9sbC5jc3NcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUG9sbCBleHRlbmRzIFJ1bmVzdG9uZUJhc2Uge1xuICAgIGNvbnN0cnVjdG9yKG9wdHMpIHtcbiAgICAgICAgc3VwZXIob3B0cyk7XG4gICAgICAgIHZhciBvcmlnID0gb3B0cy5vcmlnOyAvL2VudGlyZSA8cD4gZWxlbWVudFxuICAgICAgICB0aGlzLm9yaWdFbGVtID0gb3JpZztcbiAgICAgICAgdGhpcy5kaXZpZCA9IG9yaWcuaWQ7XG4gICAgICAgIHRoaXMuY2hpbGRyZW4gPSB0aGlzLm9yaWdFbGVtLmNoaWxkTm9kZXM7XG4gICAgICAgIHRoaXMub3B0aW9uTGlzdCA9IFtdO1xuICAgICAgICB0aGlzLm9wdHNBcnJheSA9IFtdO1xuICAgICAgICB0aGlzLmNvbW1lbnQgPSBmYWxzZTtcbiAgICAgICAgaWYgKHRoaXMub3JpZ0VsZW0uaGFzQXR0cmlidXRlKFwiZGF0YS1jb21tZW50XCIpKSB7XG4gICAgICAgICAgICB0aGlzLmNvbW1lbnQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVzdWx0c1ZpZXdlciA9IHRoaXMub3JpZ0VsZW0uZ2V0QXR0cmlidXRlKFwiZGF0YS1yZXN1bHRzXCIpO1xuICAgICAgICB0aGlzLmdldFF1ZXN0aW9uVGV4dCgpO1xuICAgICAgICB0aGlzLmdldE9wdGlvblRleHQoKTsgLy9wb3B1bGF0ZXMgb3B0aW9uTGlzdFxuICAgICAgICB0aGlzLnJlbmRlclBvbGwoKTsgLy9nZW5lcmF0ZXMgSFRNTFxuICAgICAgICAvLyBDaGVja3MgbG9jYWxTdG9yYWdlIHRvIHNlZSBpZiB0aGlzIHBvbGwgaGFzIGFscmVhZHkgYmVlbiBjb21wbGV0ZWQgYnkgdGhpcyB1c2VyLlxuICAgICAgICB0aGlzLmNoZWNrUG9sbFN0b3JhZ2UoKTtcbiAgICAgICAgdGhpcy5jYXB0aW9uID0gXCJQb2xsXCI7XG4gICAgICAgIHRoaXMuYWRkQ2FwdGlvbihcInJ1bmVzdG9uZVwiKTtcbiAgICB9XG4gICAgZ2V0UXVlc3Rpb25UZXh0KCkge1xuICAgICAgICAvL2ZpbmRzIHRoZSB0ZXh0IGluc2lkZSB0aGUgcGFyZW50IHRhZywgYnV0IGJlZm9yZSB0aGUgZmlyc3QgPGxpPiB0YWcgYW5kIHNldHMgaXQgYXMgdGhlIHF1ZXN0aW9uXG4gICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgIHZhciBmaXJzdEFuc3dlcjtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLmNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5jaGlsZHJlbltpXS50YWdOYW1lID09IFwiTElcIikge1xuICAgICAgICAgICAgICAgIGZpcnN0QW5zd2VyID0gX3RoaXMuY2hpbGRyZW5baV07XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdmFyIGRlbGltaXRlciA9IGZpcnN0QW5zd2VyLm91dGVySFRNTDtcbiAgICAgICAgdmFyIGZ1bGx0ZXh0ID0gdGhpcy5vcmlnRWxlbS5pbm5lckhUTUw7XG4gICAgICAgIHZhciB0ZW1wID0gZnVsbHRleHQuc3BsaXQoZGVsaW1pdGVyKTtcbiAgICAgICAgdGhpcy5xdWVzdGlvbiA9IHRlbXBbMF07XG4gICAgfVxuICAgIGdldE9wdGlvblRleHQoKSB7XG4gICAgICAgIC8vR2V0cyB0aGUgdGV4dCBmcm9tIGVhY2ggPGxpPiB0YWcgYW5kIHBsYWNlcyBpdCBpbiB0aGlzLm9wdGlvbkxpc3RcbiAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLmNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAoX3RoaXMuY2hpbGRyZW5baV0udGFnTmFtZSA9PSBcIkxJXCIpIHtcbiAgICAgICAgICAgICAgICBfdGhpcy5vcHRpb25MaXN0LnB1c2goX3RoaXMuY2hpbGRyZW5baV0uaW5uZXJIVE1MKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICByZW5kZXJQb2xsKCkge1xuICAgICAgICAvL2dlbmVyYXRlcyB0aGUgSFRNTCB0aGF0IHRoZSB1c2VyIGludGVyYWN0cyB3aXRoXG4gICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5wb2xsRm9ybSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJmb3JtXCIpO1xuICAgICAgICB0aGlzLnJlc3VsdHNEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLnJlc3VsdHNEaXYuY2xhc3NMaXN0LmFkZChcInBvbGwtcmVzdWx0c1wiKTtcbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYuaWQgPSB0aGlzLmRpdmlkO1xuICAgICAgICBjb25zdCBvcmlnQ2xhc3MgPSB0aGlzLm9yaWdFbGVtLmdldEF0dHJpYnV0ZShcImNsYXNzXCIpO1xuICAgICAgICBpZiAob3JpZ0NsYXNzKSB7XG4gICAgICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5jbGFzc0xpc3QuYWRkKFxuICAgICAgICAgICAgICAgIC4uLm9yaWdDbGFzcy5zcGxpdChcIiBcIikuZmlsdGVyKEJvb2xlYW4pLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnBvbGxGb3JtLmlubmVySFRNTCA9IGA8ZGl2IGNsYXNzPVwiZXhlcmNpc2Utc3RhdGVtZW50XCI+JHt0aGlzLnF1ZXN0aW9ufTwvZGl2PmA7XG4gICAgICAgIHRoaXMucG9sbEZvcm0uaWQgPSB0aGlzLmRpdmlkICsgXCJfZm9ybVwiO1xuICAgICAgICB0aGlzLnBvbGxGb3JtLm1ldGhvZCA9IFwiZ2V0XCI7XG4gICAgICAgIHRoaXMucG9sbEZvcm0uYWN0aW9uID0gXCJcIjtcbiAgICAgICAgdGhpcy5wb2xsRm9ybS5vbnN1Ym1pdCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5wb2xsRmllbGRzZXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZmllbGRzZXRcIik7XG4gICAgICAgIGxldCBsZWdlbmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGVnZW5kXCIpO1xuICAgICAgICBsZWdlbmQuaW5uZXJIVE1MID0gXCJDaG9pY2VzOlwiO1xuICAgICAgICB0aGlzLnBvbGxGaWVsZHNldC5hcHBlbmRDaGlsZChsZWdlbmQpO1xuICAgICAgICB0aGlzLnBvbGxGb3JtLmFwcGVuZENoaWxkKHRoaXMucG9sbEZpZWxkc2V0KTtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLm9wdGlvbkxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBsYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsYWJlbFwiKTtcbiAgICAgICAgICAgIGxhYmVsLmNsYXNzTGlzdC5hZGQoXCJwb2xsLW9wdGlvblwiKTtcbiAgICAgICAgICAgIGxhYmVsLmlubmVySFRNTCArPSB0aGlzLm9wdGlvbkxpc3RbaV07IC8vIHRleHQgY29udGVudFxuICAgICAgICAgICAgdmFyIHJhZGlvID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImlucHV0XCIpO1xuICAgICAgICAgICAgdmFyIHRtcGlkID0gX3RoaXMuZGl2aWQgKyBcIl9vcHRfXCIgKyBpO1xuICAgICAgICAgICAgcmFkaW8uaWQgPSB0bXBpZDtcbiAgICAgICAgICAgIHJhZGlvLm5hbWUgPSB0aGlzLmRpdmlkICsgXCJfZ3JvdXAxXCI7XG4gICAgICAgICAgICByYWRpby50eXBlID0gXCJyYWRpb1wiO1xuICAgICAgICAgICAgcmFkaW8udmFsdWUgPSBpO1xuICAgICAgICAgICAgcmFkaW8uY2xhc3NMaXN0LmFkZChcInBvbGwtY2hvaWNlLWlucHV0XCIpO1xuICAgICAgICAgICAgcmFkaW8uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIHRoaXMuc3VibWl0UG9sbC5iaW5kKHRoaXMpKTtcbiAgICAgICAgICAgIGxhYmVsLnByZXBlbmQocmFkaW8pO1xuICAgICAgICAgICAgdGhpcy5wb2xsRmllbGRzZXQuYXBwZW5kQ2hpbGQobGFiZWwpO1xuICAgICAgICAgICAgdGhpcy5vcHRzQXJyYXkucHVzaChyYWRpbyk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5jb21tZW50KSB7XG4gICAgICAgICAgICB0aGlzLnJlbmRlclRleHRGaWVsZCgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVzdWx0c0Rpdi5pZCA9IHRoaXMuZGl2aWQgKyBcIl9yZXN1bHRzXCI7XG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2LmFwcGVuZENoaWxkKHRoaXMucG9sbEZvcm0pO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLnJlc3VsdHNEaXYpO1xuICAgICAgICB0aGlzLm9yaWdFbGVtLnJlcGxhY2VXaXRoKHRoaXMuY29udGFpbmVyRGl2KTtcbiAgICAgICAgdGhpcy5xdWV1ZU1hdGhKYXgodGhpcy5jb250YWluZXJEaXYpO1xuICAgIH1cbiAgICByZW5kZXJUZXh0RmllbGQoKSB7XG4gICAgICAgIHRoaXMudGV4dGZpZWxkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImlucHV0XCIpO1xuICAgICAgICB0aGlzLnRleHRmaWVsZC50eXBlID0gXCJ0ZXh0XCI7XG4gICAgICAgIHRoaXMudGV4dGZpZWxkLmNsYXNzTGlzdC5hZGQoXCJmb3JtLWNvbnRyb2xcIik7XG4gICAgICAgIHRoaXMudGV4dGZpZWxkLnN0eWxlLndpZHRoID0gXCIzMDBweFwiO1xuICAgICAgICB0aGlzLnRleHRmaWVsZC5uYW1lID0gdGhpcy5kaXZpZCArIFwiX2NvbW1lbnRcIjtcbiAgICAgICAgdGhpcy50ZXh0ZmllbGQucGxhY2Vob2xkZXIgPSBcIkFueSBjb21tZW50cz9cIjtcbiAgICAgICAgdGhpcy5wb2xsRm9ybS5hcHBlbmRDaGlsZCh0aGlzLnRleHRmaWVsZCk7XG4gICAgICAgIHRoaXMucG9sbEZvcm0uYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJyXCIpKTtcbiAgICB9XG4gICAgYXN5bmMgc3VibWl0UG9sbCgpIHtcbiAgICAgICAgLy9jaGVja3MgdGhlIHBvbGwsIHNldHMgbG9jYWxzdG9yYWdlIGFuZCBzdWJtaXRzIHRvIHRoZSBzZXJ2ZXJcbiAgICAgICAgdmFyIHBvbGxfdmFsID0gbnVsbDtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLm9wdHNBcnJheS5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgaWYgKHRoaXMub3B0c0FycmF5W2ldLmNoZWNrZWQpIHtcbiAgICAgICAgICAgICAgICBwb2xsX3ZhbCA9IHRoaXMub3B0c0FycmF5W2ldLnZhbHVlO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChwb2xsX3ZhbCA9PT0gbnVsbCkgcmV0dXJuO1xuICAgICAgICB2YXIgY29tbWVudF92YWwgPSBcIlwiO1xuICAgICAgICBpZiAodGhpcy5jb21tZW50KSB7XG4gICAgICAgICAgICBjb21tZW50X3ZhbCA9IHRoaXMudGV4dGZpZWxkLnZhbHVlO1xuICAgICAgICB9XG4gICAgICAgIHZhciBhY3QgPSBcIlwiO1xuICAgICAgICBpZiAoY29tbWVudF92YWwgIT09IFwiXCIpIHtcbiAgICAgICAgICAgIGFjdCA9IHBvbGxfdmFsICsgXCI6XCIgKyBjb21tZW50X3ZhbDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGFjdCA9IHBvbGxfdmFsO1xuICAgICAgICB9XG4gICAgICAgIHZhciBldmVudEluZm8gPSB7IGV2ZW50OiBcInBvbGxcIiwgYWN0OiBhY3QsIGRpdl9pZDogdGhpcy5kaXZpZCB9O1xuICAgICAgICAvLyBsb2cgdGhlIHJlc3BvbnNlIHRvIHRoZSBkYXRhYmFzZVxuICAgICAgICB0aGlzLmxvZ0Jvb2tFdmVudChldmVudEluZm8pOyAvLyBpbiBydW5lc3RvbmViYXNlLmpzXG4gICAgICAgIC8vIGxvZyB0aGUgZmFjdCB0aGF0IHRoZSB1c2VyIGhhcyBhbnN3ZXJlZCB0aGUgcG9sbCB0byBsb2NhbCBzdG9yYWdlXG4gICAgICAgIGxldCBvbmxpbmVSZXNwb25zZSA9IFwiVGhhbmtzLCB5b3VyIHJlc3BvbnNlIGhhcyBiZWVuIHJlY29yZGVkXCI7XG4gICAgICAgIGxldCBvZmZsaW5lUmVzcG9uc2UgPSBcIlRoYW5rcywgeW91ciBhbnN3ZXJzIGFyZSBub3QgcmVjb3JkZWRcIjtcbiAgICAgICAgbGV0IG9ubGluZVVwZGF0ZSA9IFwiT25seSBZb3VyIGxhc3QgcmVwb25zZSBpcyByZWNvcmRlZFwiO1xuICAgICAgICBsZXQgb2ZmbGluZVVwZGF0ZSA9IFwiVGhhbmtzLCB5b3VyIGFuc3dlcnMgYXJlIG5vdCByZWNvcmRlZFwiO1xuICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSh0aGlzLmRpdmlkLCBcInRydWVcIik7XG4gICAgICAgIGlmICghZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYCR7dGhpcy5kaXZpZH1fc2VudGApKSB7XG4gICAgICAgICAgICBjb25zdCBzcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gICAgICAgICAgICBzcGFuLmlkID0gYCR7dGhpcy5kaXZpZH1fc2VudGA7XG4gICAgICAgICAgICBzcGFuLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7ZUJvb2tDb25maWcudXNlUnVuZXN0b25lU2VydmljZXMgPyBvbmxpbmVSZXNwb25zZSA6IG9mZmxpbmVSZXNwb25zZX08L3N0cm9uZz5gO1xuICAgICAgICAgICAgdGhpcy5wb2xsRm9ybS5hcHBlbmRDaGlsZChzcGFuKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IHNlbnRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGAke3RoaXMuZGl2aWR9X3NlbnRgKTtcbiAgICAgICAgICAgIHNlbnRFbC5pbm5lckhUTUwgPSBgPHN0cm9uZz4ke2VCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzID8gb25saW5lVXBkYXRlIDogb2ZmbGluZVVwZGF0ZX08L3N0cm9uZz5gO1xuICAgICAgICB9XG4gICAgICAgIC8vIHNob3cgdGhlIHJlc3VsdHMgb2YgdGhlIHBvbGxcbiAgICAgICAgaWYgKHRoaXMucmVzdWx0c1ZpZXdlciA9PT0gXCJhbGxcIikge1xuICAgICAgICAgICAgdmFyIGRhdGEgPSB7fTtcbiAgICAgICAgICAgIGRhdGEuZGl2X2lkID0gdGhpcy5kaXZpZDtcbiAgICAgICAgICAgIGRhdGEuY291cnNlID0gZUJvb2tDb25maWcuY291cnNlO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBwYXJhbXMgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKGRhdGEpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaChcbiAgICAgICAgICAgICAgICAgICAgYCR7ZUJvb2tDb25maWcubmV3X3NlcnZlcl9wcmVmaXh9L2Fzc2Vzc21lbnQvZ2V0cG9sbHJlc3VsdHM/JHtwYXJhbXMudG9TdHJpbmcoKX1gLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgY29uc3QganNvbiA9IGF3YWl0IHJlc3AuanNvbigpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1BvbGxSZXN1bHRzKGpzb24pO1xuICAgICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICAgIHRoaXMuaW5kaWNhdGVfY29tcG9uZW50X3JlYWR5KCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgc2hvd1BvbGxSZXN1bHRzKHJlc3VsdHMpIHtcbiAgICAgICAgLy9kaXNwbGF5cyB0aGUgcmVzdWx0cyByZXR1cm5lZCBieSB0aGUgc2VydmVyXG4gICAgICAgIHJlc3VsdHMgPSByZXN1bHRzLmRldGFpbDtcbiAgICAgICAgdmFyIHRvdGFsID0gcmVzdWx0c1tcInRvdGFsXCJdO1xuICAgICAgICB2YXIgb3B0Q291bnRzID0gcmVzdWx0c1tcIm9wdF9jb3VudHNcIl07XG4gICAgICAgIHZhciBkaXZfaWQgPSByZXN1bHRzW1wiZGl2X2lkXCJdO1xuICAgICAgICB2YXIgbXlfdm90ZSA9IHJlc3VsdHNbXCJteV92b3RlXCJdO1xuICAgICAgICAvLyByZXN0b3JlIGN1cnJlbnQgdXNlcnMgdm90ZVxuICAgICAgICBpZiAobXlfdm90ZSA+IC0xKSB7XG4gICAgICAgICAgICB0aGlzLm9wdHNBcnJheVtteV92b3RlXS5jaGVja2VkID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICAvLyBzaG93IHJlc3VsdHMgc3VtbWFyeSBpZiBhcHByb3ByaWF0ZVxuICAgICAgICBpZiAoXG4gICAgICAgICAgICAodGhpcy5yZXN1bHRzVmlld2VyID09PSBcImFsbFwiICYmXG4gICAgICAgICAgICAgICAgbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5kaXZpZCkgPT09IFwidHJ1ZVwiKSB8fFxuICAgICAgICAgICAgZUJvb2tDb25maWcuaXNJbnN0cnVjdG9yXG4gICAgICAgICkge1xuICAgICAgICAgICAgdGhpcy5yZXN1bHRzRGl2LmlubmVySFRNTCA9IGA8Yj5SZXN1bHRzOjwvYj4gJHt0b3RhbH0gcmVzcG9uc2VzIDxicj48YnI+YDtcbiAgICAgICAgICAgIHZhciBsaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgICAgIGxpc3QuY2xhc3NMaXN0LmFkZChcInJlc3VsdHMtY29udGFpbmVyXCIpO1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLm9wdGlvbkxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICB2YXIgY291bnQ7XG4gICAgICAgICAgICAgICAgdmFyIHBlcmNlbnQ7XG4gICAgICAgICAgICAgICAgaWYgKG9wdENvdW50c1tpXSA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgY291bnQgPSBvcHRDb3VudHNbaV07XG4gICAgICAgICAgICAgICAgICAgIHBlcmNlbnQgPSAoY291bnQgLyB0b3RhbCkgKiAxMDA7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgY291bnQgPSAwO1xuICAgICAgICAgICAgICAgICAgICBwZXJjZW50ID0gMDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdmFyIHRleHQgPSBjb3VudCArIFwiIChcIiArIE1hdGgucm91bmQoMTAgKiBwZXJjZW50KSAvIDEwICsgXCIlKVwiOyAvLyByb3VuZCBwZXJjZW50IHRvIDEwdGhzXG4gICAgICAgICAgICAgICAgbGV0IHByb2dyZXNzQ291bnRlckVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgICAgICAgICBwcm9ncmVzc0NvdW50ZXJFbC5jbGFzc05hbWUgPSBcInByb2dyZXNzY291bnRlclwiO1xuICAgICAgICAgICAgICAgIHByb2dyZXNzQ291bnRlckVsLmlubmVyVGV4dCA9IGAke2kgKyAxfS4gYDtcbiAgICAgICAgICAgICAgICBsZXQgcHJvZ3Jlc3NCYXJFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgICAgICAgICAgbGV0IHByb2dyZXNzQmFySFRNTCA9IFwiXCI7XG4gICAgICAgICAgICAgICAgaWYgKHBlcmNlbnQgPiAxMCkge1xuICAgICAgICAgICAgICAgICAgICBwcm9ncmVzc0JhckhUTUwgPVxuICAgICAgICAgICAgICAgICAgICAgICAgXCI8ZGl2IGNsYXNzPSdwcm9ncmVzcyc+XCIgK1xuICAgICAgICAgICAgICAgICAgICAgICAgXCI8ZGl2IGNsYXNzPSdwcm9ncmVzcy1iYXIgcHJvZ3Jlc3MtYmFyLXN1Y2Nlc3MnXCIgK1xuICAgICAgICAgICAgICAgICAgICAgICAgYHN0eWxlPVwid2lkdGg6ICR7cGVyY2VudH0lOyBtaW4td2lkdGg6IDJlbTtcIj5gICtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiPHNwYW4gY2xhc3M9J3BvbGwtdGV4dCc+XCIgK1xuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dCArXG4gICAgICAgICAgICAgICAgICAgICAgICBcIjwvc3Bhbj48L2Rpdj48L2Rpdj5cIjtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBwcm9ncmVzc0JhckhUTUwgPVxuICAgICAgICAgICAgICAgICAgICAgICAgXCI8ZGl2IGNsYXNzPSdwcm9ncmVzcyc+XCIgK1xuICAgICAgICAgICAgICAgICAgICAgICAgXCI8ZGl2IGNsYXNzPSdwcm9ncmVzcy1iYXIgcHJvZ3Jlc3MtYmFyLXN1Y2Nlc3MnXCIgK1xuICAgICAgICAgICAgICAgICAgICAgICAgYHN0eWxlPVwid2lkdGg6ICR7cGVyY2VudH0lOyBtaW4td2lkdGg6IDJlbTtcIj48L2Rpdj5gICtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiPHNwYW4gY2xhc3M9J3BvbGwtdGV4dCcgc3R5bGU9J21hcmdpbjogMCAwIDAgMTBweDsnPlwiICtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQgK1xuICAgICAgICAgICAgICAgICAgICAgICAgXCI8L3NwYW4+PC9kaXY+XCI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHByb2dyZXNzQmFyRWwuaW5uZXJIVE1MID0gcHJvZ3Jlc3NCYXJIVE1MO1xuICAgICAgICAgICAgICAgIGxpc3QuYXBwZW5kQ2hpbGQocHJvZ3Jlc3NDb3VudGVyRWwpO1xuICAgICAgICAgICAgICAgIGxpc3QuYXBwZW5kQ2hpbGQocHJvZ3Jlc3NCYXJFbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnJlc3VsdHNEaXYuYXBwZW5kQ2hpbGQobGlzdCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5pbmRpY2F0ZV9jb21wb25lbnRfcmVhZHkoKTtcbiAgICB9XG4gICAgZGlzYWJsZU9wdGlvbnMoKSB7fVxuICAgIGFzeW5jIGNoZWNrUG9sbFN0b3JhZ2UoKSB7XG4gICAgICAgIC8vY2hlY2tzIHRoZSBsb2NhbHN0b3JhZ2UgdG8gc2VlIGlmIHRoZSBwb2xsIGhhcyBiZWVuIGNvbXBsZXRlZCBhbHJlYWR5XG4gICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgIHZhciBsZW4gPSBsb2NhbFN0b3JhZ2UubGVuZ3RoO1xuICAgICAgICBpZiAobGVuID4gMCkge1xuICAgICAgICAgICAgLy9JZiB0aGUgcG9sbCBoYXMgYWxyZWFkeSBiZWVuIGNvbXBsZXRlZCwgc2hvdyB0aGUgcmVzdWx0c1xuICAgICAgICAgICAgdmFyIGRhdGEgPSB7fTtcbiAgICAgICAgICAgIGRhdGEuZGl2X2lkID0gdGhpcy5kaXZpZDtcbiAgICAgICAgICAgIGRhdGEuY291cnNlID0gZUJvb2tDb25maWcuY291cnNlO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBwYXJhbXMgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKGRhdGEpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaChcbiAgICAgICAgICAgICAgICAgICAgYCR7ZUJvb2tDb25maWcubmV3X3NlcnZlcl9wcmVmaXh9L2Fzc2Vzc21lbnQvZ2V0cG9sbHJlc3VsdHM/JHtwYXJhbXMudG9TdHJpbmcoKX1gLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgY29uc3QganNvbiA9IGF3YWl0IHJlc3AuanNvbigpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1BvbGxSZXN1bHRzKGpzb24pO1xuICAgICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICAgIHRoaXMuaW5kaWNhdGVfY29tcG9uZW50X3JlYWR5KCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmluZGljYXRlX2NvbXBvbmVudF9yZWFkeSgpO1xuICAgICAgICB9XG4gICAgfVxufVxuXG4vLyBEbyBub3QgcmVuZGVyIHBvbGwgZGF0YSB1bnRpbCBsb2dpbi1jb21wbGV0ZSBldmVudCBzbyB3ZSBrbm93IGluc3RydWN0b3Igc3RhdHVzXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwicnVuZXN0b25lOmxvZ2luLWNvbXBsZXRlXCIsIGZ1bmN0aW9uICgpIHtcbiAgICBkb2N1bWVudFxuICAgICAgICAucXVlcnlTZWxlY3RvckFsbChcIltkYXRhLWNvbXBvbmVudD1wb2xsXVwiKVxuICAgICAgICAuZm9yRWFjaChmdW5jdGlvbiAoZWwsIGluZGV4KSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIHdpbmRvdy5jb21wb25lbnRNYXBbZWwuaWRdID0gbmV3IFBvbGwoeyBvcmlnOiBlbCB9KTtcbiAgICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGBFcnJvciByZW5kZXJpbmcgUG9sbCBQcm9ibGVtICR7ZWwuaWR9XG4gICAgICAgICAgICAgICAgICAgICAgICAgRGV0YWlsczogJHtlcnJ9YCk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coZXJyLnN0YWNrKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG59KTtcblxuaWYgKHR5cGVvZiB3aW5kb3cuY29tcG9uZW50X2ZhY3RvcnkgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICB3aW5kb3cuY29tcG9uZW50X2ZhY3RvcnkgPSB7fTtcbn1cbndpbmRvdy5jb21wb25lbnRfZmFjdG9yeS5wb2xsID0gZnVuY3Rpb24gKG9wdHMpIHtcbiAgICByZXR1cm4gbmV3IFBvbGwob3B0cyk7XG59O1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9