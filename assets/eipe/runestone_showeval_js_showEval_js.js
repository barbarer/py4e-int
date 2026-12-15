"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_showeval_js_showEval_js"],{

/***/ 26775
/*!*********************************************!*\
  !*** ./runestone/showeval/css/showEval.css ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 8824
/*!*******************************************!*\
  !*** ./runestone/showeval/js/showEval.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShowEval: () => (/* binding */ ShowEval)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase */ 78673);
/* harmony import */ var _common_js_domutil_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/js/domutil.js */ 34089);
/* harmony import */ var _css_showEval_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../css/showEval.css */ 26775);
/*
ShowEval, a JS module for creating visualizations of expression evaluation.
Mainly for programming tutorials.

Al Sweigart
al@inventwithpython.com
https://github.com/asweigart/

This is Al's jQuery-free 0.10.0 core wrapped as a Runestone component (the
component features -- annotations, logging, per-question buttons -- come
from the old 0.9.1-based showEval.js it replaces). The standalone variant
used by PreTeXt <interactive> slates is served from the Runestone CDN as
showEval-0.10.0.js and is not built from this module.
*/






class ShowEval extends _common_js_runestonebase__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        this.divid = opts.orig.id;
        this.containerDiv = opts.orig;
        this.containerDiv.classList.add("showEval");
        let steps = [];
        for (let s of opts.raw) {
            steps.push(s.replace(/\\/g, ""));
        }
        this.steps = steps.slice();
        this.currentStep = 0;
        this.createTrace = (0,_common_js_domutil_js__WEBPACK_IMPORTED_MODULE_1__.getDataValue)(opts.orig, "tracemode"); // TODO - reset doesn't work for traces

        // create elements
        this.currentStepDiv = document.createElement("div");
        this.currentStepDiv.classList.add("currentStepDiv");
        this.containerDiv.appendChild(this.currentStepDiv);
        for (const part of ["pre", "eval", "post"]) {
            let span = document.createElement("span");
            span.classList.add(part);
            this.currentStepDiv.appendChild(span);
        }
        this.annoDiv = document.createElement("div");
        this.annoDiv.classList.add("anno");
        this.currentStepDiv.appendChild(this.annoDiv);
        this.evalSpan = this.currentStepDiv.querySelector(".eval");
        this.setNextButton(`#${this.divid}_nextStep`);
        this.setResetButton(`#${this.divid}_reset`);

        // parse steps and turn into a 5-string array:
        // ['pre', 'before eval', 'after eval', 'post', 'anno']
        for (var i = 0; i < this.steps.length; i++) {
            var s = this.steps[i];
            let endpoint, comment;

            if (s.includes("##")) {
                // If there is an annotation
                endpoint = s.indexOf("##");
                comment = s.substring(endpoint + 2, s.length);
            } else {
                endpoint = s.length;
                comment = false;
            }
            this.steps[i] = [
                s.substring(0, s.indexOf("{{")), // 'pre'
                s.substring(s.indexOf("{{") + 2, s.indexOf("}}{{")), // 'before eval'
                s.substring(
                    s.indexOf("}}{{") + 4,
                    s.indexOf("}}", s.indexOf("}}{{") + 4),
                ), // 'after eval'
                s.substring(
                    s.indexOf("}}", s.indexOf("}}{{") + 4) + 2,
                    endpoint,
                ), // 'post'
            ];
            this.steps[i].push(comment); // 'anno'
        }
        this.reset();
        this.caption = "ShowEval";
        this.addCaption("runestone");
        this.indicate_component_ready();
    }

    setNextButton(nextButtonSelector) {
        const button = document.querySelector(nextButtonSelector);
        button?.addEventListener("click", () => {
            this.evaluateStep(button);
        });
    }

    setResetButton(resetButtonSelector) {
        document
            .querySelector(resetButtonSelector)
            ?.addEventListener("click", () => {
                this.reset();
            });
    }

    reset() {
        for (const el of this.containerDiv.querySelectorAll(
            ".previousStep",
        )) {
            el.remove();
        }
        this.setStep(0);
        this.logBookEvent({
            event: "showeval",
            act: "reset",
            div_id: this.containerDiv.id,
        });
    }

    setStep(step) {
        this.currentStep = step;
        let newWidth = this.getWidth(this.steps[this.currentStep][1]);
        if (this.steps[step][4]) {
            this.annoDiv.innerHTML = this.steps[step][4];
            this.annoDiv.style.display = "";
        } else {
            this.annoDiv.style.display = "none";
        }
        this.evalSpan.style.width = newWidth + "px";
        this.currentStepDiv.querySelector(".pre").innerHTML =
            this.steps[step][0];
        this.evalSpan.innerHTML = this.steps[step][1];
        this.currentStepDiv.querySelector(".post").innerHTML =
            this.steps[step][3];
    }

    getWidth(text) {
        // TODO - class style must match or else width will be off.
        var newElem = document.createElement("div");
        newElem.classList.add("showEval", "evalCont");
        newElem.style.display = "none";
        newElem.innerHTML = text;
        document.body.appendChild(newElem);
        var newWidth = newElem.offsetWidth + 1; // +1 is a hack
        newElem.remove();

        return newWidth;
    }

    createPreviousStepDiv(step) {
        let prevDiv = document.createElement("div");
        prevDiv.classList.add("previousStep");
        prevDiv.innerHTML =
            this.steps[step][0] + this.steps[step][1] + this.steps[step][3];
        this.currentStepDiv.before(prevDiv);
    }

    evaluateStep(button, step) {
        this.annoDiv.style.display = "none";
        if (button) {
            button.disabled = true;
        }
        if (step === undefined) {
            step = this.currentStep;
        }
        if (this.currentStep >= this.steps.length) {
            if (button) {
                button.disabled = false;
            }
            return; // do nothing if on last step
        }

        var fadeInSpeed = 0;
        if (this.createTrace) {
            this.createPreviousStepDiv(step);
            this.currentStepDiv.style.display = "none";
            fadeInSpeed = 200;
        }

        let newWidth = this.getWidth(this.steps[step][2]);
        var evalElem = this.evalSpan;

        var thisShowEval = this;

        evalElem.style.color = "red";

        // Fade in currentStepDiv
        this.fadeToOpacity(this.currentStepDiv, 1, fadeInSpeed, function () {
            window.setTimeout(function () {
                // Fade out evalElem
                thisShowEval.fadeToOpacity(evalElem, 0, 400, function () {
                    // Animate width
                    thisShowEval.animateWidth(
                        evalElem,
                        newWidth,
                        400,
                        function () {
                            evalElem.innerHTML = thisShowEval.steps[step][2];
                            // Fade in evalElem
                            thisShowEval.fadeToOpacity(
                                evalElem,
                                1,
                                400,
                                function () {
                                    window.setTimeout(function () {
                                        evalElem.style.color = "#333";
                                        thisShowEval.currentStep += 1;
                                        if (
                                            thisShowEval.currentStep <
                                            thisShowEval.steps.length
                                        ) {
                                            thisShowEval.setStep(
                                                thisShowEval.currentStep,
                                            );
                                        }
                                        if (button) {
                                            button.disabled = false;
                                        }
                                    }, 600);
                                },
                            );
                        },
                    );
                });
            }, 600);
        });

        this.logBookEvent({
            event: "showeval",
            act: "next",
            div_id: this.containerDiv.id,
        });
    }

    // Helper function to fade element to specific opacity
    fadeToOpacity(element, targetOpacity, duration, callback) {
        if (duration === 0) {
            element.style.opacity = targetOpacity;
            if (targetOpacity === 1 && element.style.display === "none") {
                element.style.display = "";
            }
            if (callback) callback();
            return;
        }

        var startOpacity =
            parseFloat(window.getComputedStyle(element).opacity) || 0;
        var startTime = performance.now();

        if (targetOpacity === 1 && element.style.display === "none") {
            element.style.display = "";
            element.style.opacity = startOpacity;
        }

        function animate(currentTime) {
            var elapsed = currentTime - startTime;
            var progress = Math.min(elapsed / duration, 1);

            element.style.opacity =
                startOpacity + (targetOpacity - startOpacity) * progress;

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                if (callback) callback();
            }
        }

        requestAnimationFrame(animate);
    }

    // Helper function to animate width
    animateWidth(element, targetWidth, duration, callback) {
        var startWidth = element.offsetWidth;
        var startTime = performance.now();

        function animate(currentTime) {
            var elapsed = currentTime - startTime;
            var progress = Math.min(elapsed / duration, 1);

            element.style.width =
                startWidth + (targetWidth - startWidth) * progress + "px";

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                if (callback) callback();
            }
        }

        requestAnimationFrame(animate);
    }
}

/*=================================
== Find the custom HTML tags and ==
==   execute our code on them    ==
=================================*/
document.addEventListener("runestone:login-complete", function () {
    for (let element of document.querySelectorAll(
        "[data-component=showeval]",
    )) {
        var opts = {
            orig: element,
            useRunestoneServices: eBookConfig.useRunestoneServices,
        };
        opts.raw = window.raw_steps[element.id];
        if (!element.closest("[data-component=timedAssessment]")) {
            // If this element exists within a timed component, don't render it here
            window.componentMap[element.id] = new ShowEval(opts);
        }
    }
});

if (typeof window.component_factory === "undefined") {
    window.component_factory = {};
}
window.component_factory["showeval"] = function (opts) {
    return new ShowEval(opts);
};


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX3Nob3dldmFsX2pzX3Nob3dFdmFsX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDQUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDYTs7QUFFNkM7QUFDQTtBQUM3Qjs7QUFFdEIsdUJBQXVCLGdFQUFhO0FBQzNDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSwyQkFBMkIsbUVBQVksMEJBQTBCOztBQUVqRTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLCtCQUErQixXQUFXO0FBQzFDLGdDQUFnQyxXQUFXOztBQUUzQztBQUNBO0FBQ0Esd0JBQXdCLHVCQUF1QjtBQUMvQztBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsY0FBYztBQUNkO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNENBQTRDO0FBQzVDLHlDQUF5Qyx1QkFBdUI7QUFDaEU7QUFDQSxtQ0FBbUM7QUFDbkMsaUNBQWlDLGtCQUFrQjtBQUNuRDtBQUNBO0FBQ0EsaUNBQWlDLGtCQUFrQjtBQUNuRDtBQUNBO0FBQ0E7QUFDQSx5Q0FBeUM7QUFDekM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0RBQWdEO0FBQ2hEOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0JBQW9CO0FBQ3BCOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxQ0FBcUM7QUFDckMsaUNBQWlDO0FBQ2pDO0FBQ0EseUJBQXlCO0FBQ3pCO0FBQ0EsaUJBQWlCO0FBQ2pCLGFBQWE7QUFDYixTQUFTOztBQUVUO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsY0FBYztBQUNkO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxjQUFjO0FBQ2Q7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvc2hvd2V2YWwvY3NzL3Nob3dFdmFsLmNzcz8wYTczIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvc2hvd2V2YWwvanMvc2hvd0V2YWwuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLypcblNob3dFdmFsLCBhIEpTIG1vZHVsZSBmb3IgY3JlYXRpbmcgdmlzdWFsaXphdGlvbnMgb2YgZXhwcmVzc2lvbiBldmFsdWF0aW9uLlxuTWFpbmx5IGZvciBwcm9ncmFtbWluZyB0dXRvcmlhbHMuXG5cbkFsIFN3ZWlnYXJ0XG5hbEBpbnZlbnR3aXRocHl0aG9uLmNvbVxuaHR0cHM6Ly9naXRodWIuY29tL2Fzd2VpZ2FydC9cblxuVGhpcyBpcyBBbCdzIGpRdWVyeS1mcmVlIDAuMTAuMCBjb3JlIHdyYXBwZWQgYXMgYSBSdW5lc3RvbmUgY29tcG9uZW50ICh0aGVcbmNvbXBvbmVudCBmZWF0dXJlcyAtLSBhbm5vdGF0aW9ucywgbG9nZ2luZywgcGVyLXF1ZXN0aW9uIGJ1dHRvbnMgLS0gY29tZVxuZnJvbSB0aGUgb2xkIDAuOS4xLWJhc2VkIHNob3dFdmFsLmpzIGl0IHJlcGxhY2VzKS4gVGhlIHN0YW5kYWxvbmUgdmFyaWFudFxudXNlZCBieSBQcmVUZVh0IDxpbnRlcmFjdGl2ZT4gc2xhdGVzIGlzIHNlcnZlZCBmcm9tIHRoZSBSdW5lc3RvbmUgQ0ROIGFzXG5zaG93RXZhbC0wLjEwLjAuanMgYW5kIGlzIG5vdCBidWlsdCBmcm9tIHRoaXMgbW9kdWxlLlxuKi9cblwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgUnVuZXN0b25lQmFzZSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL3J1bmVzdG9uZWJhc2VcIjtcbmltcG9ydCB7IGdldERhdGFWYWx1ZSB9IGZyb20gXCIuLi8uLi9jb21tb24vanMvZG9tdXRpbC5qc1wiO1xuaW1wb3J0IFwiLi4vY3NzL3Nob3dFdmFsLmNzc1wiO1xuXG5leHBvcnQgY2xhc3MgU2hvd0V2YWwgZXh0ZW5kcyBSdW5lc3RvbmVCYXNlIHtcbiAgICBjb25zdHJ1Y3RvcihvcHRzKSB7XG4gICAgICAgIHN1cGVyKG9wdHMpO1xuICAgICAgICB0aGlzLmRpdmlkID0gb3B0cy5vcmlnLmlkO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdiA9IG9wdHMub3JpZztcbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYuY2xhc3NMaXN0LmFkZChcInNob3dFdmFsXCIpO1xuICAgICAgICBsZXQgc3RlcHMgPSBbXTtcbiAgICAgICAgZm9yIChsZXQgcyBvZiBvcHRzLnJhdykge1xuICAgICAgICAgICAgc3RlcHMucHVzaChzLnJlcGxhY2UoL1xcXFwvZywgXCJcIikpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3RlcHMgPSBzdGVwcy5zbGljZSgpO1xuICAgICAgICB0aGlzLmN1cnJlbnRTdGVwID0gMDtcbiAgICAgICAgdGhpcy5jcmVhdGVUcmFjZSA9IGdldERhdGFWYWx1ZShvcHRzLm9yaWcsIFwidHJhY2Vtb2RlXCIpOyAvLyBUT0RPIC0gcmVzZXQgZG9lc24ndCB3b3JrIGZvciB0cmFjZXNcblxuICAgICAgICAvLyBjcmVhdGUgZWxlbWVudHNcbiAgICAgICAgdGhpcy5jdXJyZW50U3RlcERpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHRoaXMuY3VycmVudFN0ZXBEaXYuY2xhc3NMaXN0LmFkZChcImN1cnJlbnRTdGVwRGl2XCIpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLmN1cnJlbnRTdGVwRGl2KTtcbiAgICAgICAgZm9yIChjb25zdCBwYXJ0IG9mIFtcInByZVwiLCBcImV2YWxcIiwgXCJwb3N0XCJdKSB7XG4gICAgICAgICAgICBsZXQgc3BhbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgICAgICAgc3Bhbi5jbGFzc0xpc3QuYWRkKHBhcnQpO1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50U3RlcERpdi5hcHBlbmRDaGlsZChzcGFuKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFubm9EaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICB0aGlzLmFubm9EaXYuY2xhc3NMaXN0LmFkZChcImFubm9cIik7XG4gICAgICAgIHRoaXMuY3VycmVudFN0ZXBEaXYuYXBwZW5kQ2hpbGQodGhpcy5hbm5vRGl2KTtcbiAgICAgICAgdGhpcy5ldmFsU3BhbiA9IHRoaXMuY3VycmVudFN0ZXBEaXYucXVlcnlTZWxlY3RvcihcIi5ldmFsXCIpO1xuICAgICAgICB0aGlzLnNldE5leHRCdXR0b24oYCMke3RoaXMuZGl2aWR9X25leHRTdGVwYCk7XG4gICAgICAgIHRoaXMuc2V0UmVzZXRCdXR0b24oYCMke3RoaXMuZGl2aWR9X3Jlc2V0YCk7XG5cbiAgICAgICAgLy8gcGFyc2Ugc3RlcHMgYW5kIHR1cm4gaW50byBhIDUtc3RyaW5nIGFycmF5OlxuICAgICAgICAvLyBbJ3ByZScsICdiZWZvcmUgZXZhbCcsICdhZnRlciBldmFsJywgJ3Bvc3QnLCAnYW5ubyddXG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdGhpcy5zdGVwcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdmFyIHMgPSB0aGlzLnN0ZXBzW2ldO1xuICAgICAgICAgICAgbGV0IGVuZHBvaW50LCBjb21tZW50O1xuXG4gICAgICAgICAgICBpZiAocy5pbmNsdWRlcyhcIiMjXCIpKSB7XG4gICAgICAgICAgICAgICAgLy8gSWYgdGhlcmUgaXMgYW4gYW5ub3RhdGlvblxuICAgICAgICAgICAgICAgIGVuZHBvaW50ID0gcy5pbmRleE9mKFwiIyNcIik7XG4gICAgICAgICAgICAgICAgY29tbWVudCA9IHMuc3Vic3RyaW5nKGVuZHBvaW50ICsgMiwgcy5sZW5ndGgpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBlbmRwb2ludCA9IHMubGVuZ3RoO1xuICAgICAgICAgICAgICAgIGNvbW1lbnQgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc3RlcHNbaV0gPSBbXG4gICAgICAgICAgICAgICAgcy5zdWJzdHJpbmcoMCwgcy5pbmRleE9mKFwie3tcIikpLCAvLyAncHJlJ1xuICAgICAgICAgICAgICAgIHMuc3Vic3RyaW5nKHMuaW5kZXhPZihcInt7XCIpICsgMiwgcy5pbmRleE9mKFwifX17e1wiKSksIC8vICdiZWZvcmUgZXZhbCdcbiAgICAgICAgICAgICAgICBzLnN1YnN0cmluZyhcbiAgICAgICAgICAgICAgICAgICAgcy5pbmRleE9mKFwifX17e1wiKSArIDQsXG4gICAgICAgICAgICAgICAgICAgIHMuaW5kZXhPZihcIn19XCIsIHMuaW5kZXhPZihcIn19e3tcIikgKyA0KSxcbiAgICAgICAgICAgICAgICApLCAvLyAnYWZ0ZXIgZXZhbCdcbiAgICAgICAgICAgICAgICBzLnN1YnN0cmluZyhcbiAgICAgICAgICAgICAgICAgICAgcy5pbmRleE9mKFwifX1cIiwgcy5pbmRleE9mKFwifX17e1wiKSArIDQpICsgMixcbiAgICAgICAgICAgICAgICAgICAgZW5kcG9pbnQsXG4gICAgICAgICAgICAgICAgKSwgLy8gJ3Bvc3QnXG4gICAgICAgICAgICBdO1xuICAgICAgICAgICAgdGhpcy5zdGVwc1tpXS5wdXNoKGNvbW1lbnQpOyAvLyAnYW5ubydcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlc2V0KCk7XG4gICAgICAgIHRoaXMuY2FwdGlvbiA9IFwiU2hvd0V2YWxcIjtcbiAgICAgICAgdGhpcy5hZGRDYXB0aW9uKFwicnVuZXN0b25lXCIpO1xuICAgICAgICB0aGlzLmluZGljYXRlX2NvbXBvbmVudF9yZWFkeSgpO1xuICAgIH1cblxuICAgIHNldE5leHRCdXR0b24obmV4dEJ1dHRvblNlbGVjdG9yKSB7XG4gICAgICAgIGNvbnN0IGJ1dHRvbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IobmV4dEJ1dHRvblNlbGVjdG9yKTtcbiAgICAgICAgYnV0dG9uPy5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5ldmFsdWF0ZVN0ZXAoYnV0dG9uKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgc2V0UmVzZXRCdXR0b24ocmVzZXRCdXR0b25TZWxlY3Rvcikge1xuICAgICAgICBkb2N1bWVudFxuICAgICAgICAgICAgLnF1ZXJ5U2VsZWN0b3IocmVzZXRCdXR0b25TZWxlY3RvcilcbiAgICAgICAgICAgID8uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnJlc2V0KCk7XG4gICAgICAgICAgICB9KTtcbiAgICB9XG5cbiAgICByZXNldCgpIHtcbiAgICAgICAgZm9yIChjb25zdCBlbCBvZiB0aGlzLmNvbnRhaW5lckRpdi5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgICAgICAgXCIucHJldmlvdXNTdGVwXCIsXG4gICAgICAgICkpIHtcbiAgICAgICAgICAgIGVsLnJlbW92ZSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2V0U3RlcCgwKTtcbiAgICAgICAgdGhpcy5sb2dCb29rRXZlbnQoe1xuICAgICAgICAgICAgZXZlbnQ6IFwic2hvd2V2YWxcIixcbiAgICAgICAgICAgIGFjdDogXCJyZXNldFwiLFxuICAgICAgICAgICAgZGl2X2lkOiB0aGlzLmNvbnRhaW5lckRpdi5pZCxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgc2V0U3RlcChzdGVwKSB7XG4gICAgICAgIHRoaXMuY3VycmVudFN0ZXAgPSBzdGVwO1xuICAgICAgICBsZXQgbmV3V2lkdGggPSB0aGlzLmdldFdpZHRoKHRoaXMuc3RlcHNbdGhpcy5jdXJyZW50U3RlcF1bMV0pO1xuICAgICAgICBpZiAodGhpcy5zdGVwc1tzdGVwXVs0XSkge1xuICAgICAgICAgICAgdGhpcy5hbm5vRGl2LmlubmVySFRNTCA9IHRoaXMuc3RlcHNbc3RlcF1bNF07XG4gICAgICAgICAgICB0aGlzLmFubm9EaXYuc3R5bGUuZGlzcGxheSA9IFwiXCI7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmFubm9EaXYuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZXZhbFNwYW4uc3R5bGUud2lkdGggPSBuZXdXaWR0aCArIFwicHhcIjtcbiAgICAgICAgdGhpcy5jdXJyZW50U3RlcERpdi5xdWVyeVNlbGVjdG9yKFwiLnByZVwiKS5pbm5lckhUTUwgPVxuICAgICAgICAgICAgdGhpcy5zdGVwc1tzdGVwXVswXTtcbiAgICAgICAgdGhpcy5ldmFsU3Bhbi5pbm5lckhUTUwgPSB0aGlzLnN0ZXBzW3N0ZXBdWzFdO1xuICAgICAgICB0aGlzLmN1cnJlbnRTdGVwRGl2LnF1ZXJ5U2VsZWN0b3IoXCIucG9zdFwiKS5pbm5lckhUTUwgPVxuICAgICAgICAgICAgdGhpcy5zdGVwc1tzdGVwXVszXTtcbiAgICB9XG5cbiAgICBnZXRXaWR0aCh0ZXh0KSB7XG4gICAgICAgIC8vIFRPRE8gLSBjbGFzcyBzdHlsZSBtdXN0IG1hdGNoIG9yIGVsc2Ugd2lkdGggd2lsbCBiZSBvZmYuXG4gICAgICAgIHZhciBuZXdFbGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgbmV3RWxlbS5jbGFzc0xpc3QuYWRkKFwic2hvd0V2YWxcIiwgXCJldmFsQ29udFwiKTtcbiAgICAgICAgbmV3RWxlbS5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICAgIG5ld0VsZW0uaW5uZXJIVE1MID0gdGV4dDtcbiAgICAgICAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChuZXdFbGVtKTtcbiAgICAgICAgdmFyIG5ld1dpZHRoID0gbmV3RWxlbS5vZmZzZXRXaWR0aCArIDE7IC8vICsxIGlzIGEgaGFja1xuICAgICAgICBuZXdFbGVtLnJlbW92ZSgpO1xuXG4gICAgICAgIHJldHVybiBuZXdXaWR0aDtcbiAgICB9XG5cbiAgICBjcmVhdGVQcmV2aW91c1N0ZXBEaXYoc3RlcCkge1xuICAgICAgICBsZXQgcHJldkRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHByZXZEaXYuY2xhc3NMaXN0LmFkZChcInByZXZpb3VzU3RlcFwiKTtcbiAgICAgICAgcHJldkRpdi5pbm5lckhUTUwgPVxuICAgICAgICAgICAgdGhpcy5zdGVwc1tzdGVwXVswXSArIHRoaXMuc3RlcHNbc3RlcF1bMV0gKyB0aGlzLnN0ZXBzW3N0ZXBdWzNdO1xuICAgICAgICB0aGlzLmN1cnJlbnRTdGVwRGl2LmJlZm9yZShwcmV2RGl2KTtcbiAgICB9XG5cbiAgICBldmFsdWF0ZVN0ZXAoYnV0dG9uLCBzdGVwKSB7XG4gICAgICAgIHRoaXMuYW5ub0Rpdi5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICAgIGlmIChidXR0b24pIHtcbiAgICAgICAgICAgIGJ1dHRvbi5kaXNhYmxlZCA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHN0ZXAgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgc3RlcCA9IHRoaXMuY3VycmVudFN0ZXA7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuY3VycmVudFN0ZXAgPj0gdGhpcy5zdGVwcy5sZW5ndGgpIHtcbiAgICAgICAgICAgIGlmIChidXR0b24pIHtcbiAgICAgICAgICAgICAgICBidXR0b24uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybjsgLy8gZG8gbm90aGluZyBpZiBvbiBsYXN0IHN0ZXBcbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBmYWRlSW5TcGVlZCA9IDA7XG4gICAgICAgIGlmICh0aGlzLmNyZWF0ZVRyYWNlKSB7XG4gICAgICAgICAgICB0aGlzLmNyZWF0ZVByZXZpb3VzU3RlcERpdihzdGVwKTtcbiAgICAgICAgICAgIHRoaXMuY3VycmVudFN0ZXBEaXYuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgICAgICAgICAgZmFkZUluU3BlZWQgPSAyMDA7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgbmV3V2lkdGggPSB0aGlzLmdldFdpZHRoKHRoaXMuc3RlcHNbc3RlcF1bMl0pO1xuICAgICAgICB2YXIgZXZhbEVsZW0gPSB0aGlzLmV2YWxTcGFuO1xuXG4gICAgICAgIHZhciB0aGlzU2hvd0V2YWwgPSB0aGlzO1xuXG4gICAgICAgIGV2YWxFbGVtLnN0eWxlLmNvbG9yID0gXCJyZWRcIjtcblxuICAgICAgICAvLyBGYWRlIGluIGN1cnJlbnRTdGVwRGl2XG4gICAgICAgIHRoaXMuZmFkZVRvT3BhY2l0eSh0aGlzLmN1cnJlbnRTdGVwRGl2LCAxLCBmYWRlSW5TcGVlZCwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgd2luZG93LnNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgIC8vIEZhZGUgb3V0IGV2YWxFbGVtXG4gICAgICAgICAgICAgICAgdGhpc1Nob3dFdmFsLmZhZGVUb09wYWNpdHkoZXZhbEVsZW0sIDAsIDQwMCwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAvLyBBbmltYXRlIHdpZHRoXG4gICAgICAgICAgICAgICAgICAgIHRoaXNTaG93RXZhbC5hbmltYXRlV2lkdGgoXG4gICAgICAgICAgICAgICAgICAgICAgICBldmFsRWxlbSxcbiAgICAgICAgICAgICAgICAgICAgICAgIG5ld1dpZHRoLFxuICAgICAgICAgICAgICAgICAgICAgICAgNDAwLFxuICAgICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV2YWxFbGVtLmlubmVySFRNTCA9IHRoaXNTaG93RXZhbC5zdGVwc1tzdGVwXVsyXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBGYWRlIGluIGV2YWxFbGVtXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpc1Nob3dFdmFsLmZhZGVUb09wYWNpdHkoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV2YWxFbGVtLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAxLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA0MDAsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpbmRvdy5zZXRUaW1lb3V0KGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBldmFsRWxlbS5zdHlsZS5jb2xvciA9IFwiIzMzM1wiO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXNTaG93RXZhbC5jdXJyZW50U3RlcCArPSAxO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpc1Nob3dFdmFsLmN1cnJlbnRTdGVwIDxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpc1Nob3dFdmFsLnN0ZXBzLmxlbmd0aFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzU2hvd0V2YWwuc2V0U3RlcChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXNTaG93RXZhbC5jdXJyZW50U3RlcCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGJ1dHRvbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBidXR0b24uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LCA2MDApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSwgNjAwKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy5sb2dCb29rRXZlbnQoe1xuICAgICAgICAgICAgZXZlbnQ6IFwic2hvd2V2YWxcIixcbiAgICAgICAgICAgIGFjdDogXCJuZXh0XCIsXG4gICAgICAgICAgICBkaXZfaWQ6IHRoaXMuY29udGFpbmVyRGl2LmlkLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBIZWxwZXIgZnVuY3Rpb24gdG8gZmFkZSBlbGVtZW50IHRvIHNwZWNpZmljIG9wYWNpdHlcbiAgICBmYWRlVG9PcGFjaXR5KGVsZW1lbnQsIHRhcmdldE9wYWNpdHksIGR1cmF0aW9uLCBjYWxsYmFjaykge1xuICAgICAgICBpZiAoZHVyYXRpb24gPT09IDApIHtcbiAgICAgICAgICAgIGVsZW1lbnQuc3R5bGUub3BhY2l0eSA9IHRhcmdldE9wYWNpdHk7XG4gICAgICAgICAgICBpZiAodGFyZ2V0T3BhY2l0eSA9PT0gMSAmJiBlbGVtZW50LnN0eWxlLmRpc3BsYXkgPT09IFwibm9uZVwiKSB7XG4gICAgICAgICAgICAgICAgZWxlbWVudC5zdHlsZS5kaXNwbGF5ID0gXCJcIjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjYWxsYmFjaykgY2FsbGJhY2soKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBzdGFydE9wYWNpdHkgPVxuICAgICAgICAgICAgcGFyc2VGbG9hdCh3aW5kb3cuZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KS5vcGFjaXR5KSB8fCAwO1xuICAgICAgICB2YXIgc3RhcnRUaW1lID0gcGVyZm9ybWFuY2Uubm93KCk7XG5cbiAgICAgICAgaWYgKHRhcmdldE9wYWNpdHkgPT09IDEgJiYgZWxlbWVudC5zdHlsZS5kaXNwbGF5ID09PSBcIm5vbmVcIikge1xuICAgICAgICAgICAgZWxlbWVudC5zdHlsZS5kaXNwbGF5ID0gXCJcIjtcbiAgICAgICAgICAgIGVsZW1lbnQuc3R5bGUub3BhY2l0eSA9IHN0YXJ0T3BhY2l0eTtcbiAgICAgICAgfVxuXG4gICAgICAgIGZ1bmN0aW9uIGFuaW1hdGUoY3VycmVudFRpbWUpIHtcbiAgICAgICAgICAgIHZhciBlbGFwc2VkID0gY3VycmVudFRpbWUgLSBzdGFydFRpbWU7XG4gICAgICAgICAgICB2YXIgcHJvZ3Jlc3MgPSBNYXRoLm1pbihlbGFwc2VkIC8gZHVyYXRpb24sIDEpO1xuXG4gICAgICAgICAgICBlbGVtZW50LnN0eWxlLm9wYWNpdHkgPVxuICAgICAgICAgICAgICAgIHN0YXJ0T3BhY2l0eSArICh0YXJnZXRPcGFjaXR5IC0gc3RhcnRPcGFjaXR5KSAqIHByb2dyZXNzO1xuXG4gICAgICAgICAgICBpZiAocHJvZ3Jlc3MgPCAxKSB7XG4gICAgICAgICAgICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKGFuaW1hdGUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIGNhbGxiYWNrKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoYW5pbWF0ZSk7XG4gICAgfVxuXG4gICAgLy8gSGVscGVyIGZ1bmN0aW9uIHRvIGFuaW1hdGUgd2lkdGhcbiAgICBhbmltYXRlV2lkdGgoZWxlbWVudCwgdGFyZ2V0V2lkdGgsIGR1cmF0aW9uLCBjYWxsYmFjaykge1xuICAgICAgICB2YXIgc3RhcnRXaWR0aCA9IGVsZW1lbnQub2Zmc2V0V2lkdGg7XG4gICAgICAgIHZhciBzdGFydFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKTtcblxuICAgICAgICBmdW5jdGlvbiBhbmltYXRlKGN1cnJlbnRUaW1lKSB7XG4gICAgICAgICAgICB2YXIgZWxhcHNlZCA9IGN1cnJlbnRUaW1lIC0gc3RhcnRUaW1lO1xuICAgICAgICAgICAgdmFyIHByb2dyZXNzID0gTWF0aC5taW4oZWxhcHNlZCAvIGR1cmF0aW9uLCAxKTtcblxuICAgICAgICAgICAgZWxlbWVudC5zdHlsZS53aWR0aCA9XG4gICAgICAgICAgICAgICAgc3RhcnRXaWR0aCArICh0YXJnZXRXaWR0aCAtIHN0YXJ0V2lkdGgpICogcHJvZ3Jlc3MgKyBcInB4XCI7XG5cbiAgICAgICAgICAgIGlmIChwcm9ncmVzcyA8IDEpIHtcbiAgICAgICAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoYW5pbWF0ZSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGlmIChjYWxsYmFjaykgY2FsbGJhY2soKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZShhbmltYXRlKTtcbiAgICB9XG59XG5cbi8qPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG49PSBGaW5kIHRoZSBjdXN0b20gSFRNTCB0YWdzIGFuZCA9PVxuPT0gICBleGVjdXRlIG91ciBjb2RlIG9uIHRoZW0gICAgPT1cbj09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSovXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwicnVuZXN0b25lOmxvZ2luLWNvbXBsZXRlXCIsIGZ1bmN0aW9uICgpIHtcbiAgICBmb3IgKGxldCBlbGVtZW50IG9mIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICAgIFwiW2RhdGEtY29tcG9uZW50PXNob3dldmFsXVwiLFxuICAgICkpIHtcbiAgICAgICAgdmFyIG9wdHMgPSB7XG4gICAgICAgICAgICBvcmlnOiBlbGVtZW50LFxuICAgICAgICAgICAgdXNlUnVuZXN0b25lU2VydmljZXM6IGVCb29rQ29uZmlnLnVzZVJ1bmVzdG9uZVNlcnZpY2VzLFxuICAgICAgICB9O1xuICAgICAgICBvcHRzLnJhdyA9IHdpbmRvdy5yYXdfc3RlcHNbZWxlbWVudC5pZF07XG4gICAgICAgIGlmICghZWxlbWVudC5jbG9zZXN0KFwiW2RhdGEtY29tcG9uZW50PXRpbWVkQXNzZXNzbWVudF1cIikpIHtcbiAgICAgICAgICAgIC8vIElmIHRoaXMgZWxlbWVudCBleGlzdHMgd2l0aGluIGEgdGltZWQgY29tcG9uZW50LCBkb24ndCByZW5kZXIgaXQgaGVyZVxuICAgICAgICAgICAgd2luZG93LmNvbXBvbmVudE1hcFtlbGVtZW50LmlkXSA9IG5ldyBTaG93RXZhbChvcHRzKTtcbiAgICAgICAgfVxuICAgIH1cbn0pO1xuXG5pZiAodHlwZW9mIHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeSA9IHt9O1xufVxud2luZG93LmNvbXBvbmVudF9mYWN0b3J5W1wic2hvd2V2YWxcIl0gPSBmdW5jdGlvbiAob3B0cykge1xuICAgIHJldHVybiBuZXcgU2hvd0V2YWwob3B0cyk7XG59O1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9