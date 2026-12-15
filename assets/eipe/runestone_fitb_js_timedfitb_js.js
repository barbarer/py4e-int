"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_fitb_js_timedfitb_js"],{

/***/ 44695
/*!*************************************!*\
  !*** ./runestone/fitb/css/fitb.css ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 39604
/*!*******************************************!*\
  !*** ./runestone/fitb/js/fitb-i18n.en.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    en: {
        msg_no_answer: "No answer provided.",
        msg_fitb_check_me: "Check me",
        msg_fitb_compare_me: "Compare me",
        msg_fitb_randomize: "Randomize",
        // Accessible names. A screen reader reads only a field's own name when
        // focus lands on it, so the prompt has to travel with the blank.
        // $1 = blank number, $2 = number of blanks, $3 = the prompt text.
        msg_fitb_blank_label: "Blank $1 of $2. $3",
        // $1 = the prompt text.
        msg_fitb_blank_label_single: "Fill in the blank. $1",
        // Used when the prompt has no text to read, e.g. an image-only problem.
        msg_fitb_blank_fallback: "Blank $1 of $2",
        msg_fitb_blank_fallback_single: "Fill in the blank",
        // How a blank is spoken where it appears in the prompt text. $1 = its
        // number.
        msg_fitb_blank_n: "blank $1",
        msg_fitb_group_label: "Fill in the blank question",
        // $1 = the question number shown in the caption.
        msg_fitb_group_label_numbered: "Fill in the blank question $1",
        msg_fitb_correct: "Correct:",
        msg_fitb_incorrect: "Incorrect:",
        msg_fitb_result_correct: "All blanks correct.",
        msg_fitb_result_incorrect: "Some blanks are incorrect.",
        msg_fitb_top_answers: "Top Answers",
        msg_fitb_close: "Close",
    },
});


/***/ },

/***/ 30612
/*!**********************************************!*\
  !*** ./runestone/fitb/js/fitb-i18n.pt-br.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    "pt-br": {
        msg_no_answer: "Nenhuma resposta dada.",
        msg_fitb_check_me: "Verificar",
        msg_fitb_compare_me: "Comparar"
    },
});


/***/ },

/***/ 61529
/*!************************************************!*\
  !*** ./runestone/fitb/js/fitb-i18n.sr-Cyrl.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);


(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_0__.load)({
    "sr-Cyrl": {
        msg_no_answer: "Неодговорено.",
        msg_fitb_check_me: "Провери",
        msg_fitb_compare_me: "Упореди",
    },
});


/***/ },

/***/ 84548
/*!*****************************************!*\
  !*** ./runestone/fitb/js/fitb-utils.js ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   checkAnswersCore: () => (/* binding */ checkAnswersCore),
/* harmony export */   renderDynamicContent: () => (/* binding */ renderDynamicContent),
/* harmony export */   renderDynamicFeedback: () => (/* binding */ renderDynamicFeedback)
/* harmony export */ });
/* harmony import */ var _libs_aleaPRNG_1_1_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./libs/aleaPRNG-1.1.js */ 30923);
// ********************************************************
// |docname| - grading-related utilities for FITB questions
// ********************************************************
// This code runs both on the server (for server-side grading) and on the client. It's placed here as a set of functions specifically for this purpose.





// Includes
// ========
// None.
//
//
// Globals
// =======
function render_html(html_in, dyn_vars_eval) {
    // Change the replacement tokens in the HTML into tags, so we can replace them using XML. The horrible regex is:
    //
    // Look for the characters ``[%=`` (the opening delimiter)
    /// \[%=
    // Followed by any amount of whitespace.
    /// \s*
    // Start a group that will capture the contents (excluding whitespace) of the tokens. For example, given ``[%= foo() %]``, the contents is ``foo()``.
    /// (
    // Don't capture the contents of this group, since it's only a single character. Match any character...
    /// (
    /// ?:.
    /// ...that doesn't end with ``%]`` (the closing delimiter).
    /// (?!%])
    /// )
    // Match this (anything but the closing delimiter) as much as we can.
    /// *)
    // Next, look for any whitespace.
    /// \s*
    // Finally, look for the closing delimiter ``%]``.
    /// %\]
    const html_replaced = html_in.replaceAll(
        /\[%=\s*((?:.(?!%]))*)\s*%\]/g,
        // Replace it with a `<script-eval>` tag. Quote the string, which will automatically escape any double quotes, using JSON.
        (match, group1) =>
            `<script-eval expr=${JSON.stringify(group1)}></script-eval>`,
    );
    // Given HTML, turn it into a DOM. Walk the ``<script-eval>`` tags, performing the requested evaluation on them.
    //
    // See `DOMParser <https://developer.mozilla.org/en-US/docs/Web/API/DOMParser>`_.
    const parser = new DOMParser();
    // See `DOMParser.parseFromString() <https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString>`_.
    const doc = parser.parseFromString(html_replaced, "text/html");
    const script_eval_tags = doc.getElementsByTagName("script-eval");
    while (script_eval_tags.length) {
        // Get the first tag. It will be removed from the collection after it's replaced with its value.
        const script_eval_tag = script_eval_tags[0];
        // See if this ``<script-eval>`` tag has as ``@expr`` attribute.
        const expr = script_eval_tag.getAttribute("expr");
        // If so, evaluate it.
        if (expr) {
            const eval_result = window.Function(
                "v",
                ...Object.keys(dyn_vars_eval),
                `"use strict;"\nreturn ${expr};`,
            )(dyn_vars_eval, ...Object.values(dyn_vars_eval));
            // Replace the tag with the resulting value.
            script_eval_tag.replaceWith(eval_result);
        }
    }

    // Return the body contents. Note that the ``DOMParser`` constructs an entire document, not just the document fragment we passed it. Therefore, extract the desired fragment and return that. Note that we need to use `childNodes <https://developer.mozilla.org/en-US/docs/Web/API/Node/childNodes>`_, which includes non-element children like text and comments; using ``children`` omits these non-element children.
    return doc.body.childNodes;
}

// Functions
// =========
// Update the problem's description based on dynamically-generated content.
function renderDynamicContent(
    seed,
    dyn_vars,
    dyn_imports,
    html_in,
    divid,
    prepareCheckAnswers,
) {
    // Initialize RNG with ``seed``.
    const rand = (0,_libs_aleaPRNG_1_1_js__WEBPACK_IMPORTED_MODULE_0__.aleaPRNG)(seed);

    // See `RAND_FUNC <RAND_FUNC>`_, which refers to ``rand`` above.
    const dyn_vars_eval = window.Function(
        "v",
        "rand",
        ...Object.keys(dyn_imports),
        `"use strict";\n${dyn_vars};\nreturn v;`,
    )(
        // We want v.divid = divid and v.prepareCheckAnswers = prepareCheckAnswers. In contrast, the key/values pairs of dyn_imports should be directly assigned to v, hence the Object.assign.
        Object.assign({ divid, prepareCheckAnswers }, dyn_imports),
        rand,
        // In addition to providing this in v, make it available in the function as well, since most problem authors will write ``foo = new BTM()`` (for example, assuming BTM is in dyn_imports) instead of ``foo = new v.BTM()`` (which is unusual syntax).
        ...Object.values(dyn_imports),
    );

    let html_out;
    if (typeof dyn_vars_eval.beforeContentRender === "function") {
        try {
            dyn_vars_eval.beforeContentRender(dyn_vars_eval);
        } catch (err) {
            console.assert(
                false,
                `Error in problem ${divid} invoking beforeContentRender`,
            );
            throw err;
        }
    }
    try {
        html_out = render_html(html_in, dyn_vars_eval);
    } catch (err) {
        console.assert(false, `Error rendering problem ${divid} text.`);
        throw err;
    }

    // the afterContentRender event will be called by the caller of this function (after it updated the HTML based on the contents of html_out).
    return [html_out, dyn_vars_eval];
}

// Given student answers, grade them and provide feedback.
//
// Outputs:
//
// -    ``displayFeed`` is an array of HTML feedback.
// -    ``isCorrectArray`` is an array of true, false, or null (the question wasn't answered).
// -    ``correct`` is true, false, or null (the question wasn't answered).
// -    ``percent`` is the percentage of correct answers (from 0 to 1, not 0 to 100).
function checkAnswersCore(
    // _`blankNamesDict`: An dict of {blank_name, blank_index} specifying the name for each named blank.
    blankNamesDict,
    // _`given_arr`: An array of strings containing student-provided answers for each blank.
    given_arr,
    // A 2-D array of strings giving feedback for each blank.
    feedbackArray,
    // _`dyn_vars_eval`: A dict produced by evaluating the JavaScript for a dynamic exercise.
    dyn_vars_eval,
) {
    if (
        dyn_vars_eval &&
        typeof dyn_vars_eval.beforeCheckAnswers === "function"
    ) {
        const [namedBlankValues, given_arr_converted] = parseAnswers(
            blankNamesDict,
            given_arr,
            dyn_vars_eval,
        );
        const dve_blanks = Object.assign({}, dyn_vars_eval, namedBlankValues);
        try {
            dyn_vars_eval.beforeCheckAnswers(dve_blanks, given_arr_converted);
        } catch (err) {
            console.assert(false, "Error calling beforeCheckAnswers");
            throw err;
        }
    }

    // Keep track if all answers are correct or not.
    let correct = true;
    const isCorrectArray = [];
    const displayFeed = [];
    for (let i = 0; i < given_arr.length; i++) {
        const given = given_arr[i];
        // If this blank is empty, provide no feedback for it.
        if (given === "") {
            isCorrectArray.push(null);
            // TODO: should be localized, e.g. t("msg_no_answer").
            displayFeed.push("No answer provided.");
            correct = false;
        } else {
            // Look through all feedback for this blank. The last element in the array always matches. If no feedback for this blank exists, use an empty list.
            const fbl = feedbackArray[i] || [];
            let j;
            for (j = 0; j < fbl.length; j++) {
                // The last item of feedback always matches.
                if (j === fbl.length - 1) {
                    displayFeed.push(fbl[j]["feedback"]);
                    break;
                }
                // If this is a regexp...
                if ("regex" in fbl[j]) {
                    const patt = RegExp(fbl[j]["regex"], fbl[j]["regexFlags"]);
                    if (patt.test(given)) {
                        displayFeed.push(fbl[j]["feedback"]);
                        break;
                    }
                } else if ("number" in fbl[j]) {
                    // This is a number.
                    const [min, max] = fbl[j]["number"];
                    // Convert the given string to a number. While there are `lots of ways <https://coderwall.com/p/5tlhmw/converting-strings-to-number-in-javascript-pitfalls>`_ to do this; this version supports other bases (hex/binary/octal) as well as floats.
                    const actual = +given;
                    if (actual >= min && actual <= max) {
                        displayFeed.push(fbl[j]["feedback"]);
                        break;
                    }
                    // If this is a dynamic solution, they should provide a testing function
                } else if (dyn_vars_eval) {
                    const [namedBlankValues, given_arr_converted] =
                        parseAnswers(blankNamesDict, given_arr, dyn_vars_eval);
                    // If there was a parse error, then it student's answer is incorrect.
                    if (given_arr_converted[i] instanceof TypeError) {
                        displayFeed.push(given_arr_converted[i].message);
                        // Count this as wrong by making j != 0 -- see the code that runs immediately after the executing the break.
                        j = 1;
                        break;
                    }
                    // Create a function to wrap the expression to evaluate. See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/Function.
                    // Pass the answer, array of all answers, then all entries in ``this.dyn_vars_eval`` dict as function parameters.
                    const is_equal = window.Function(
                        "ans",
                        "ans_array",
                        ...Object.keys(dyn_vars_eval),
                        ...Object.keys(namedBlankValues),
                        `"use strict;"\nreturn ${fbl[j]["solution_code"]};`,
                    )(
                        given_arr_converted[i],
                        given_arr_converted,
                        ...Object.values(dyn_vars_eval),
                        ...Object.values(namedBlankValues),
                    );
                    // If student's answer is equal to this item, then append this item's feedback.
                    if (is_equal) {
                        displayFeed.push(
                            typeof is_equal === "string"
                                ? is_equal
                                : fbl[j]["feedback"],
                        );
                        break;
                    }
                    // If this is NOT a dynamic solution, but given a testing function
                } else if ("solution_code" in fbl[j]) {
                    // Create a function to wrap the expression to evaluate. See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/Function.
                    // Pass the answer, array of all answers, then all entries in ``this.dyn_vars_eval`` dict as function parameters.
                    const is_equal = window.Function(
                        "ans",
                        "ans_array",
                        `"use strict;"\nreturn ${fbl[j]["solution_code"]};`,
                    )(given, given_arr);
                    // If student's answer is equal to this item, then append this item's feedback.
                    if (is_equal) {
                        displayFeed.push(
                            typeof is_equal === "string"
                                ? is_equal
                                : fbl[j]["feedback"],
                        );
                        break;
                    }
                } else {
                    // Undefined method of testing.
                    console.assert("number" in fbl[j]);
                }
            }

            // The answer is correct if it matched the first element in the array. A special case: if only one answer is provided, count it wrong; this is a misformed problem.
            const is_correct = j === 0 && fbl.length > 1;
            isCorrectArray.push(is_correct);
            if (!is_correct) {
                correct = false;
            }
        }
    }

    if (
        dyn_vars_eval &&
        typeof dyn_vars_eval.afterCheckAnswers === "function"
    ) {
        const [namedBlankValues, given_arr_converted] = parseAnswers(
            blankNamesDict,
            given_arr,
            dyn_vars_eval,
        );
        const dve_blanks = Object.assign({}, dyn_vars_eval, namedBlankValues);
        try {
            dyn_vars_eval.afterCheckAnswers(dve_blanks, given_arr_converted);
        } catch (err) {
            console.assert(false, "Error calling afterCheckAnswers");
            throw err;
        }
    }

    const percent =
        isCorrectArray.filter(Boolean).length / isCorrectArray.length;
    return [displayFeed, correct, isCorrectArray, percent];
}

// Use the provided parsers to convert a student's answers (as strings) to the type produced by the parser for each blank.
function parseAnswers(
    // See blankNamesDict_.
    blankNamesDict,
    // See given_arr_.
    given_arr,
    // See `dyn_vars_eval`.
    dyn_vars_eval,
) {
    // Provide a dict of {blank_name, converter_answer_value}.
    const namedBlankValues = getNamedBlankValues(
        given_arr,
        blankNamesDict,
        dyn_vars_eval,
    );
    // Invert blankNamedDict: compute an array of [blank_0_name, ...]. Note that the array may be sparse: it only contains values for named blanks.
    const given_arr_names = [];
    for (const [k, v] of Object.entries(blankNamesDict)) {
        given_arr_names[v] = k;
    }
    // Compute an array of [converted_blank_0_val, ...]. Note that this re-converts all the values, rather than (possibly deep) copying the values from already-converted named blanks.
    const given_arr_converted = given_arr.map((value, index) =>
        type_convert(given_arr_names[index], value, index, dyn_vars_eval),
    );

    return [namedBlankValues, given_arr_converted];
}

// Render the feedback for a dynamic problem.
function renderDynamicFeedback(
    // See blankNamesDict_.
    blankNamesDict,
    // See given_arr_.
    given_arr,
    // The index of this blank in given_arr_.
    index,
    // The feedback for this blank, containing a template to be rendered.
    displayFeed_i,
    // See dyn_vars_eval_.
    dyn_vars_eval,
) {
    // Use the answer, an array of all answers, the value of all named blanks, and all solution variables for the template.
    const namedBlankValues = getNamedBlankValues(
        given_arr,
        blankNamesDict,
        dyn_vars_eval,
    );
    const sol_vars_plus = Object.assign(
        {
            ans: given_arr[index],
            ans_array: given_arr,
        },
        dyn_vars_eval,
        namedBlankValues,
    );
    try {
        displayFeed_i = render_html(displayFeed_i, sol_vars_plus);
    } catch (err) {
        console.assert(false, `Error evaluating feedback index ${index}.`);
        throw err;
    }

    return displayFeed_i;
}

// Utilities
// ---------
// For each named blank, get the value for the blank: the value of each ``blankName`` gives the index of the blank for that name.
function getNamedBlankValues(given_arr, blankNamesDict, dyn_vars_eval) {
    const namedBlankValues = {};
    for (const [blank_name, blank_index] of Object.entries(blankNamesDict)) {
        namedBlankValues[blank_name] = type_convert(
            blank_name,
            given_arr[blank_index],
            blank_index,
            dyn_vars_eval,
        );
    }
    return namedBlankValues;
}

// Convert a value given its type.
function type_convert(name, value, index, dyn_vars_eval) {
    // The converter can be defined by index, name, or by a single value (which applies to all blanks). If not provided, just pass the data through.
    const types = dyn_vars_eval.types || pass_through;
    const converter = types[name] || types[index] || types;
    // ES5 hack: it doesn't support binary values, and js2py doesn't allow me to override the ``Number`` class. So, define the workaround class ``Number_`` and use it if available.
    if (converter === Number && typeof Number_ !== "undefined") {
        converter = Number_;
    }

    // Return the converted type. If the converter raises a TypeError, return that; it will be displayed to the user, since we assume type errors are a way for the parser to explain to the user why the parse failed. For all other errors, re-throw it since something went wrong.
    try {
        return converter(value);
    } catch (err) {
        if (err instanceof TypeError) {
            return err;
        } else {
            throw err;
        }
    }
}

// A pass-through "converter".
function pass_through(val) {
    return val;
}


/***/ },

/***/ 54088
/*!***********************************!*\
  !*** ./runestone/fitb/js/fitb.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FITBList: () => (/* binding */ FITBList),
/* harmony export */   "default": () => (/* binding */ FITB)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase.js */ 78673);
/* harmony import */ var _common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/js/rsi18n.js */ 54250);
/* harmony import */ var _fitb_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./fitb-utils.js */ 84548);
/* harmony import */ var _fitb_i18n_en_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./fitb-i18n.en.js */ 39604);
/* harmony import */ var _fitb_i18n_pt_br_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./fitb-i18n.pt-br.js */ 30612);
/* harmony import */ var _fitb_i18n_sr_Cyrl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./fitb-i18n.sr-Cyrl.js */ 61529);
/* harmony import */ var _css_fitb_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../css/fitb.css */ 44695);
// ***********************************************
// |docname| -- fill-in-the-blank client-side code
// ***********************************************
// This file contains the JS for the Runestone fillintheblank component. It was created By Isaiah Mayerchak and Kirby Olson, 6/4/15 then revised by Brad Miller, 2/7/20.
//
// Data storage notes
// ==================
//
// Initial problem restore
// -----------------------
// In the constructor, this code (the client) restores the problem by calling ``checkServer``. To do so, either the server sends or local storage has:
//
// -    seed (used only for dynamic problems)
// -    answer
// -    displayFeed (server-side grading only; otherwise, this is generated locally by client code)
// -    correct (SSG)
// -    isCorrectArray (SSG)
// -    problemHtml (SSG with dynamic problems only)
//
// If any of the answers are correct, then the client shows feedback. This is implemented in restoreAnswers_.
//
// Grading
// -------
// When the user presses the "Check me" button, the logCurrentAnswer_ function:
//
// -    Saves the following to local storage:
//
//      -   seed
//      -   answer
//      -   timestamp
//      -   problemHtml
//
//      Note that there's no point in saving displayFeed, correct, or isCorrectArray, since these values applied to the previous answer, not the new answer just submitted.
//
// -    Sends the following to the server; stop after this for client-side grading:
//
//      -   seed (ignored for server-side grading)
//      -   answer
//      -   correct (ignored for SSG)
//      -   percent (ignored for SSG)
//
// -    Receives the following from the server:
//
//      -   timestamp
//      -   displayFeed
//      -   correct
//      -   isCorrectArray
//
// -    Saves the following to local storage:
//
//      -   seed
//      -   answer
//      -   timestamp
//      -   displayFeed (SSG only)
//      -   correct (SSG only)
//      -   isCorrectArray (SSG only)
//      -   problemHtml
//
// Randomize
// ---------
// When the user presses the "Randomize" button (which is only available for dynamic problems), the randomize_ function:
//
// -    For the client-side case, sets the seed to a new, random value. For the server-side case, requests a new seed and problemHtml from the server.
// -    Sets the answer to an array of empty strings.
// -    Saves the usual local data.











// Object containing all instances of FITB that aren't a child of a timed assessment.
var FITBList = {};

// FITB constructor
class FITB extends _common_js_runestonebase_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        var orig = opts.orig; // entire <p> element
        this.useRunestoneServices = opts.useRunestoneServices;
        this.origElem = orig;
        this.divid = orig.id;
        this.correct = null;
        // See comments in fitb.py for the format of ``feedbackArray`` (which is identical in both files).
        //
        // Find the script tag containing JSON and parse it. See `SO <https://stackoverflow.com/questions/9320427/best-practice-for-embedding-arbitrary-json-in-the-dom>`__. If this tag doesn't exist, then no feedback is available; server-side grading will be performed.
        //
        // A destructuring assignment would be perfect, but they don't work with ``this.blah`` and ``with`` statements aren't supported in strict mode.
        const json_element = this.scriptSelector(this.origElem);
        const dict_ = JSON.parse(json_element.textContent);
        json_element.remove();
        // Check for older versions that have raw html content.
        if (dict_.problemHtml !== undefined) {
            // if dict_.problemHtml starts with &lt; then unescape it this happens for previews
            // when the problem comes from the DB
            if (dict_.problemHtml.startsWith("&lt;")) {
                dict_.problemHtml = dict_.problemHtml
                    .replace(/&lt;/g, "<")
                    .replace(/&gt;/g, ">");
            }
            if (eBookConfig.useRunestoneServices) {
                dict_.problemHtml = dict_.problemHtml.replace(
                    /src="external/g,
                    'src="' +
                        `/ns/books/published/${eBookConfig.basecourse}` +
                        "/external",
                );
            }

            this.problemHtml = dict_.problemHtml;
            this.dyn_vars = dict_.dyn_vars;
            this.blankNames = dict_.blankNames;
            this.feedbackArray = dict_.feedbackArray;
        } else {
            this.problemHtml = this.origElem.innerHTML;
            this.feedbackArray = dict_;
        }

        this.createFITBElement();
        this.setupBlanks();
        this.caption = "Fill in the Blank";
        this.addCaption("runestone");
        this.setGroupLabel();

        // Define a promise which imports any libraries needed by dynamic problems.
        this.dyn_imports = {};
        let imports_promise = Promise.resolve();
        if (dict_.dyn_imports !== undefined) {
            // Collect all import promises.
            let import_promises = [];
            for (const import_ of dict_.dyn_imports) {
                switch (import_) {
                    // For imports known at webpack build, bring these in.
                    case "BTM":
                        import_promises.push(
                            __webpack_require__.e(/*! import() */ "vendors-node_modules_btm-expressions_src_BTM_root_js").then(() => (__webpack_require__(/*! btm-expressions/src/BTM_root.js */ 30571))),
                        );
                        break;
                    // Allow for local imports, usually from problems defined outside the Runestone Components.
                    // Relative URL should be relative to document base, not this library
                    default:
                        const absoluteUrl = new URL(import_, document.baseURI)
                            .href;
                        import_promises.push(
                            import(/* webpackIgnore: true */ absoluteUrl),
                        );
                        break;
                }
            }

            // Combine the resulting module namespace objects when these promises resolve.
            imports_promise = Promise.all(import_promises)
                .then(
                    (module_namespace_arr) =>
                        (this.dyn_imports = Object.assign(
                            {},
                            ...module_namespace_arr,
                        )),
                )
                .catch((err) => {
                    throw `Failed dynamic import: ${err}.`;
                });
        }

        // Resolve these promises.
        imports_promise.then(() => {
            this.checkServer("fillb", false).then(() => {
                // One option for a dynamic problem is to produce a static problem by providing a fixed seed value. This is typically used when the goal is to render the problem as an image for inclusion in static content (a PDF, etc.). To support this, consider the following cases:
                //
                /// Case  Has static seed?  Is a client-side, dynamic problem?  Has local seed?  Result
                /// 0     No                No                                  X                No action needed.
                /// 1     No                Yes                                 No               this.randomize().
                /// 2     No                Yes                                 Yes              No action needed -- problem already restored from local storage.
                /// 3     Yes               No                                  X                Warning: seed ignored.
                /// 4     Yes               Yes                                 No               Assign seed; this.renderDynamicContent().
                /// 5     Yes               Yes                                 Yes              If seeds differ, issue warning. No additional action needed -- problem already restored from local storage.

                const has_static_seed = dict_.static_seed !== undefined;
                const is_client_dynamic = typeof this.dyn_vars === "string";
                const has_local_seed = this.seed !== undefined;

                // Case 1
                if (!has_static_seed && is_client_dynamic && !has_local_seed) {
                    this.randomize();
                }
                // Case 3
                else if (has_static_seed && !is_client_dynamic) {
                    console.assert(
                        false,
                        "Warning: the provided static seed was ignored, because it only affects client-side, dynamic problems.",
                    );
                }
                // Case 4
                else if (
                    has_static_seed &&
                    is_client_dynamic &&
                    !has_local_seed
                ) {
                    this.seed = dict_.static_seed;
                    this.renderDynamicContent();
                }
                // Case 5
                else if (
                    has_static_seed &&
                    is_client_dynamic &&
                    has_local_seed &&
                    this.seed !== dict_.static_seed
                ) {
                    console.assert(
                        false,
                        "Warning: the provided static seed was overridden by the seed found in local storage.",
                    );
                }
                // Cases 0 and 2
                else {
                    // No action needed.
                }

                if (typeof Prism !== "undefined") {
                    Prism.highlightAllUnder(this.containerDiv);
                }

                this.indicate_component_ready();
            });
        });
        this.typesetPrompt();
    }

    // Find the script tag containing JSON in a given root DOM node.
    scriptSelector(root_node) {
        return root_node.querySelector(`script[type="application/json"]`);
    }

    /*===========================================
    ====   Functions generating final HTML   ====
    ===========================================*/
    createFITBElement() {
        this.renderFITBInput();
        this.renderFITBButtons();
        this.renderFITBFeedbackDiv();
        // replaces the intermediate HTML for this component with the rendered HTML of this component
        this.origElem.replaceWith(this.containerDiv);
    }
    renderFITBInput() {
        // The text [input] elements are created by the template.
        this.containerDiv = document.createElement("div");
        this.containerDiv.id = this.divid;
        // Create another container which stores the problem description.
        this.descriptionDiv = document.createElement("div");
        this.descriptionDiv.classList.add("exercise-statement");
        this.containerDiv.appendChild(this.descriptionDiv);
        // Copy the original elements to the container holding what the user will see (client-side grading only).
        if (this.problemHtml) {
            this.descriptionDiv.innerHTML = this.problemHtml;
            // Save original HTML (with templates) used in dynamic problems.
            this.descriptionDiv.origInnerHTML = this.problemHtml;
        }
    }

    renderFITBButtons() {
        // "submit" button
        this.submitButton = document.createElement("button");
        this.submitButton.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_check_me");
        this.submitButton.className = "btn btn-success";
        this.submitButton.name = "do answer";
        this.submitButton.type = "button";
        this.submitButton.addEventListener(
            "click",
            async function () {
                this.checkCurrentAnswer();
                await this.logCurrentAnswer();
            }.bind(this),
            false,
        );
        this.containerDiv.appendChild(this.submitButton);

        // "compare me" button
        if (this.useRunestoneServices) {
            this.compareButton = document.createElement("button");
            this.compareButton.className = "btn btn-default";
            this.compareButton.id = this.origElem.id + "_bcomp";
            this.compareButton.type = "button";
            this.compareButton.disabled = true;
            this.compareButton.name = "compare";
            this.compareButton.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_compare_me");
            this.compareButton.addEventListener(
                "click",
                function () {
                    this.compareFITBAnswers();
                }.bind(this),
                false,
            );
            this.containerDiv.appendChild(this.compareButton);
        }

        // Randomize button for dynamic problems.
        if (this.dyn_vars) {
            this.randomizeButton = document.createElement("button");
            this.randomizeButton.className = "btn btn-default";
            // Not ``_bcomp``; that is the compare button's id, and dynamic
            // problems that offer both would have produced a duplicate id.
            this.randomizeButton.id = this.origElem.id + "_brand";
            this.randomizeButton.type = "button";
            this.randomizeButton.name = "randomize";
            this.randomizeButton.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_randomize");
            this.randomizeButton.addEventListener(
                "click",
                function () {
                    this.randomize();
                }.bind(this),
                false,
            );
            this.containerDiv.appendChild(this.randomizeButton);
        }

        this.containerDiv.appendChild(document.createElement("div"));
    }
    renderFITBFeedbackDiv() {
        this.feedBackDiv = document.createElement("div");
        this.feedBackDiv.id = this.divid + "_feedback";
        // ``role="status"`` is an implicitly polite live region. The previous
        // ``role="alert"`` was assertive, contradicting the polite setting
        // beside it and interrupting whatever the screen reader was saying.
        this.feedBackDiv.setAttribute("role", "status");
        this.feedBackDiv.setAttribute("aria-live", "polite");
        this.feedBackDiv.setAttribute("aria-atomic", "true");
        this.feedBackDiv.classList.add("fitb-feedback");
        this.containerDiv.appendChild(this.feedBackDiv);
    }

    clearFeedbackDiv() {
        // Setting the ``outerHTML`` removes this from the DOM. Use an alternative process -- remove the class (which makes it red/green based on grading) and content.
        this.feedBackDiv.innerHTML = "";
        // Keep ``fitb-feedback``; only the alert colouring is per-grade.
        this.feedBackDiv.className = "fitb-feedback";
        this.clearBlankFeedback();
    }

    // Drop the per-blank grading state, so a stale ``aria-describedby`` never
    // points at feedback that has already been removed from the page.
    clearBlankFeedback() {
        for (const blank of this.blankArray || []) {
            blank.classList.remove("input-validation-error");
            blank.removeAttribute("aria-invalid");
            blank.removeAttribute("aria-describedby");
        }
    }

    // Update the problem's description based on dynamically-generated content.
    renderDynamicContent() {
        // ``this.dyn_vars`` can be true; if so, don't render it, since the server does all the rendering.
        if (typeof this.dyn_vars === "string") {
            let html_nodes;
            [html_nodes, this.dyn_vars_eval] = (0,_fitb_utils_js__WEBPACK_IMPORTED_MODULE_2__.renderDynamicContent)(
                this.seed,
                this.dyn_vars,
                this.dyn_imports,
                this.descriptionDiv.origInnerHTML,
                this.divid,
                this.prepareCheckAnswers.bind(this),
            );
            this.descriptionDiv.replaceChildren(...html_nodes);

            if (typeof this.dyn_vars_eval.afterContentRender === "function") {
                try {
                    this.dyn_vars_eval.afterContentRender(this.dyn_vars_eval);
                } catch (err) {
                    console.assert(
                        false,
                        `Error in problem ${this.divid} invoking afterContentRender`,
                    );
                    throw err;
                }
            }

            this.setupBlanks();
        }
    }

    setupBlanks() {
        // Find and format the blanks. If a dynamic problem just changed the HTML, this will find the newly-created blanks.
        // WARNING - this assumes that all text/number inputs in the descriptionDiv are the blanks.
        // Ideally, there should be some unique attribute that can be used to select the blanks.
        const ba = this.descriptionDiv.querySelectorAll(
            'input[type="text"],input[type="number"]',
        );
        ba.forEach((el) => {
            el.className = "form form-control selectwidthauto";
        });
        this.blankArray = Array.from(ba);
        for (let blank of this.blankArray) {
            blank.addEventListener("change", this.recordAnswered.bind(this));
        }
        this.labelBlanks();
    }

    /*========================================
    ====  Accessible names for the blanks  ====
    ========================================*/
    // Name the exercise as a whole, so entering it announces what it is rather
    // than an anonymous group of text boxes.
    setGroupLabel() {
        this.containerDiv.setAttribute("role", "group");
        this.containerDiv.setAttribute(
            "aria-label",
            this.question_label
                ? (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_group_label_numbered", this.question_label)
                : (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_group_label"),
        );
    }

    // A screen reader announces a form field's accessible name when focus lands
    // on it and nothing else -- the prompt text around the field is never read
    // in forms mode. Every blank was named "input area", so tabbing into a
    // question said nothing about the question. Build each name out of the
    // prompt instead, spelling out every blank in that prompt as "blank 1",
    // "blank 2", ... so the gaps have audible positions.
    labelBlanks() {
        const total = this.blankArray.length;
        this.blankArray.forEach((blank, i) => {
            const context = this.blankContext(blank, i);
            let label;
            if (total === 1) {
                label = context
                    ? (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_blank_label_single", context)
                    : (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_blank_fallback_single");
            } else {
                label = context
                    ? (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_blank_label", i + 1, total, context)
                    : (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_blank_fallback", i + 1, total);
            }
            blank.setAttribute("aria-label", label);
        });
    }

    // The prompt text to read out for blank ``i``.
    blankContext(blank, i) {
        const block = this.blankBlock(blank);
        let text = this.blankContextText(block);
        // Newlines are only significant in a code listing, and there the useful
        // context is the blank's own line: reading a whole program aloud on
        // every Tab is as unusable as reading nothing. Fall back to the entire
        // listing for a blank that sits alone on its line, which says nothing
        // by itself.
        if (block.tagName.toLowerCase() === "pre") {
            const marker = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_blank_n", i + 1);
            const line = text.split("\n").find((l) => l.includes(marker));
            if (line !== undefined && line.replace(marker, "").trim()) {
                text = line;
            }
        }
        return (
            text
                .replace(/\s+/g, " ")
                // A blank is padded with spaces so it never runs into the words
                // beside it; pull the padding back off punctuation, which
                // otherwise reads as "blank 1 , then".
                .replace(/\s+([,.;:!?)\]}])/g, "$1")
                .trim()
        );
    }

    // The block the blank sits in -- its sentence, list item or table cell --
    // which is the useful unit of context. Falls back to the whole prompt.
    blankBlock(blank) {
        const block = blank.closest(
            "p,li,dd,dt,td,th,pre,blockquote,section,div,h1,h2,h3,h4,h5,h6",
        );
        return block && this.descriptionDiv.contains(block)
            ? block
            : this.descriptionDiv;
    }

    // Flatten an element into the text a screen reader would hear, with each
    // blank replaced by its spoken number. Whitespace is not normalized here.
    blankContextText(root) {
        const parts = [];
        const walk = (node) => {
            if (node.nodeType === Node.TEXT_NODE) {
                parts.push(node.nodeValue);
                return;
            }
            if (node.nodeType !== Node.ELEMENT_NODE) {
                return;
            }
            // Skip whatever is already hidden from assistive technology. This
            // also drops MathJax's visual output, leaving its assistive MathML.
            if (node.getAttribute("aria-hidden") === "true") {
                return;
            }
            const tag = node.tagName.toLowerCase();
            if (tag === "script" || tag === "style" || tag === "template") {
                return;
            }
            const blankIndex = this.blankArray.indexOf(node);
            if (blankIndex !== -1) {
                parts.push(` ${(0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_blank_n", blankIndex + 1)} `);
                return;
            }
            if (tag === "br") {
                parts.push(" ");
                return;
            }
            if (tag === "img") {
                parts.push(` ${node.getAttribute("alt") || ""} `);
                return;
            }
            if (tag === "input" || tag === "select" || tag === "textarea") {
                // Some other control the author put in the prompt: read the
                // name it carries rather than descending into it.
                parts.push(` ${node.getAttribute("aria-label") || ""} `);
                return;
            }
            for (const child of node.childNodes) {
                walk(child);
            }
        };
        walk(root);
        // Whitespace is left as-is; the caller decides whether newlines matter.
        return parts.join("");
    }

    // MathJax rewrites the prompt asynchronously, after the blanks have been
    // named; rebuild the names once it is done so they hold the typeset text
    // instead of raw LaTeX.
    typesetPrompt() {
        return this.queueMathJax(this.descriptionDiv).then(() =>
            this.labelBlanks(),
        );
    }

    // This tells timed questions that the fitb blanks received some interaction.
    recordAnswered() {
        this.isAnswered = true;
    }

    /*===================================
    === Checking/loading from storage ===
    ===================================*/
    restoreAnswers(data) {
        // Restore the seed first, since the dynamic render clears all the blanks.
        this.seed = data.seed;
        this.renderDynamicContent();
        this.typesetPrompt();

        var arr;
        // Restore answers from storage retrieval done in RunestoneBase.
        try {
            // The newer format encodes data as a JSON object.
            arr = JSON.parse(data.answer);
            // The result should be an array. If not, try comma parsing instead.
            if (!Array.isArray(arr)) {
                throw new Error();
            }
        } catch (err) {
            // The old format didn't.
            arr = (data.answer || "").split(",");
        }
        let hasAnswer = false;
        for (var i = 0; i < this.blankArray.length; i++) {
            this.blankArray[i].value = arr[i] || "";
            if (arr[i]) {
                hasAnswer = true;
            }
        }
        // Is this client-side grading, or server-side grading?
        if (this.feedbackArray) {
            // For client-side grading, re-generate feedback if there's an answer.
            if (hasAnswer) {
                this.checkCurrentAnswer();
            }
        } else {
            // For server-side grading, use the provided feedback from the server or local storage.
            this.displayFeed = data.displayFeed;
            this.correct = data.correct;
            this.isCorrectArray = data.isCorrectArray;
            // Only render if all the data is present; local storage might have old data missing some of these items.
            if (
                typeof this.displayFeed !== "undefined" &&
                typeof this.correct !== "undefined" &&
                typeof this.isCorrectArray !== "undefined"
            ) {
                this.renderFeedback();
            }
            // For server-side dynamic problems, show the rendered problem text.
            this.problemHtml = data.problemHtml;
            if (this.problemHtml) {
                this.descriptionDiv.innerHTML = this.problemHtml;
                this.typesetPrompt();
                this.setupBlanks();
            }
        }
    }

    checkLocalStorage() {
        // Loads previous answers from local storage if they exist
        var storedData;
        if (this.graderactive) {
            return;
        }
        var len = localStorage.length;
        if (len > 0) {
            var ex = localStorage.getItem(this.localStorageKey());
            if (ex !== null) {
                let error = false;
                try {
                    storedData = JSON.parse(ex);
                } catch (err) {
                    // error while parsing; likely due to bad value stored in storage
                    console.log(
                        `Error parsing stored FITB data for ${this.divid}: ${err.message}`,
                    );
                    error = true;
                }
                if (error || storedData.timestamp < eBookConfig.termStartDate) {
                    localStorage.removeItem(this.localStorageKey());
                    return;
                }
                this.restoreAnswers(storedData);
            }
        }
    }

    setLocalStorage(data) {
        let key = this.localStorageKey();
        localStorage.setItem(key, JSON.stringify(data));
    }

    checkCurrentAnswer() {
        // Start of the evaluation chain
        this.isCorrectArray = [];
        this.displayFeed = [];
        const pca = this.prepareCheckAnswers();

        if (this.useRunestoneServices) {
            if (eBookConfig.enableCompareMe) {
                this.enableCompareButton();
            }
        }

        // Grade locally if we can't ask the server to grade.
        if (this.feedbackArray) {
            [
                // An array of HTML feedback.
                this.displayFeed,
                // true, false, or null (the question wasn't answered).
                this.correct,
                // An array of true, false, or null (the question wasn't answered).
                this.isCorrectArray,
                this.percent,
            ] = (0,_fitb_utils_js__WEBPACK_IMPORTED_MODULE_2__.checkAnswersCore)(...pca);
            if (!this.isTimed) {
                this.renderFeedback();
            }
        }
    }

    // Inputs:
    //
    // - Strings entered by the student in ``this.blankArray[i].value``.
    // - Feedback in ``this.feedbackArray``.
    prepareCheckAnswers() {
        this.given_arr = [];
        for (var i = 0; i < this.blankArray.length; i++)
            this.given_arr.push(this.blankArray[i].value);
        return [
            this.blankNames,
            this.given_arr,
            this.feedbackArray,
            this.dyn_vars_eval,
        ];
    }

    // _`randomize`: This handles a click to the "Randomize" button.
    async randomize() {
        // Use the client-side case or the server-side case?
        if (this.feedbackArray) {
            // This is the client-side case.
            //
            this.seed = Math.floor(Math.random() * 2 ** 32);
            this.renderDynamicContent();
            this.typesetPrompt();
        } else {
            // This is the server-side case. Send a request to the `results <getAssessResults>` endpoint with ``new_seed`` set to True.
            const request = new Request("/assessment/results", {
                method: "POST",
                body: JSON.stringify({
                    div_id: this.divid,
                    course: eBookConfig.course,
                    event: "fillb",
                    sid: this.sid,
                    new_seed: true,
                }),
                headers: this.jsonHeaders,
            });
            const response = await fetch(request);
            if (!response.ok) {
                alert(`HTTP error getting results: ${response.statusText}`);
                return;
            }
            const data = await response.json();
            const res = data.detail;
            this.seed = res.seed;
            this.descriptionDiv.innerHTML = res.problemHtml;
            this.typesetPrompt();
            this.setupBlanks();
        }
        // When getting a new seed, clear all the old answers and feedback.
        this.given_arr = Array(this.blankArray.length).fill("");
        this.blankArray.forEach((el) => (el.value = ""));
        this.clearFeedbackDiv();
        this.saveAnswersLocallyOnly();
    }

    // Save the answers and associated data locally; don't save feedback provided by the server for this answer. It assumes that ``this.given_arr`` contains the current answers.
    saveAnswersLocallyOnly() {
        this.setLocalStorage({
            // The seed is used for client-side operation, but doesn't matter for server-side.
            seed: this.seed,
            answer: JSON.stringify(this.given_arr),
            timestamp: new Date(),
            // This is only needed for server-side grading with dynamic problems.
            problemHtml: this.descriptionDiv.innerHTML,
        });
    }

    // _`logCurrentAnswer`: Save the current state of the problem to local storage and the server; display server feedback.
    async logCurrentAnswer(sid) {
        let answer = JSON.stringify(this.given_arr);
        let feedback = true;
        // Save the answer locally.
        this.saveAnswersLocallyOnly();
        // Save the answer to the server.
        const data = {
            event: "fillb",
            div_id: this.divid,
            act: answer || "",
            seed: this.seed,
            answer: answer || "",
            correct: this.correct ? "T" : "F",
            percent: this.percent,
        };
        if (typeof sid !== "undefined") {
            data.sid = sid;
            feedback = false;
        }
        const server_data = await this.logBookEvent(data);
        if (!feedback) return;
        // Non-server side graded problems are done at this point; likewise, stop here if the server didn't respond.
        if (this.feedbackArray || !server_data) {
            return data;
        }
        // This is the server-side case. On success, update the feedback from the server's grade.
        const res = server_data.detail;
        this.timestamp = res.timestamp;
        this.displayFeed = res.displayFeed;
        this.correct = res.correct;
        this.isCorrectArray = res.isCorrectArray;
        this.setLocalStorage({
            seed: this.seed,
            answer: answer,
            timestamp: this.timestamp,
            problemHtml: this.descriptionDiv.innerHTML,
            displayFeed: this.displayFeed,
            correct: this.correct,
            isCorrectArray: this.isCorrectArray,
        });
        this.renderFeedback();
        return server_data;
    }

    /*==============================
    === Evaluation of answer and ===
    ===     display feedback     ===
    ==============================*/
    renderFeedback() {
        // Start from a clean slate: a previous grade may have left an
        // ``aria-describedby`` pointing at feedback about to be replaced.
        this.clearBlankFeedback();
        if (this.correct) {
            this.feedBackDiv.className = "alert alert-info fitb-feedback";
        } else {
            if (this.displayFeed === null) {
                this.displayFeed = "";
            }
            this.feedBackDiv.className = "alert alert-danger fitb-feedback";
        }
        // Mark the blanks themselves. The red border is invisible to a screen
        // reader; ``aria-invalid`` is what it reports when focus returns.
        for (let j = 0; j < this.blankArray.length; j++) {
            const wrong = !this.correct && this.isCorrectArray[j] !== true;
            this.blankArray[j].classList.toggle(
                "input-validation-error",
                wrong,
            );
            this.blankArray[j].setAttribute(
                "aria-invalid",
                wrong ? "true" : "false",
            );
        }

        // A single piece of feedback is not a list; don't make a screen reader
        // announce "list, 1 item" for it.
        const single = this.displayFeed.length === 1;
        const list = single
            ? document.createDocumentFragment()
            : document.createElement("ul");
        for (var i = 0; i < this.displayFeed.length; i++) {
            let df = this.displayFeed[i];
            const ok = this.isCorrectArray[i] === true;
            // Render any dynamic feedback in the provided feedback, for client-side grading of dynamic problems.
            if (typeof this.dyn_vars === "string") {
                df = (0,_fitb_utils_js__WEBPACK_IMPORTED_MODULE_2__.renderDynamicFeedback)(
                    this.blankNames,
                    this.given_arr,
                    i,
                    df,
                    this.dyn_vars_eval,
                );
                // Convert the returned NodeList into a string of HTML.
                df =
                    df?.[0] !== undefined
                        ? df[0].parentElement.innerHTML
                        : "No feedback provided";
            }
            const item = document.createElement(single ? "span" : "li");
            item.id = `${this.divid}_feedback_${i}`;
            // The check or cross is decoration -- screen readers either skip it
            // or read the emoji's name. Hide it and say the word instead.
            const mark = document.createElement("span");
            mark.setAttribute("aria-hidden", "true");
            mark.textContent = ok ? "✔️" : "✖️";
            const spoken = document.createElement("span");
            spoken.className = "visuallyhidden";
            spoken.textContent = `${
                ok ? (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_correct") : (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_incorrect")
            } `;
            const body = document.createElement("span");
            body.innerHTML = df ?? "";
            item.append(mark, document.createTextNode(" "), spoken, body);
            list.appendChild(item);
            // Tie the feedback to the blank it grades, so tabbing back into a
            // wrong answer repeats why it was wrong.
            if (this.blankArray[i]) {
                this.blankArray[i].setAttribute("aria-describedby", item.id);
            }
        }
        this.feedBackDiv.innerHTML = "";
        if (this.displayFeed.length > 1) {
            // With several blanks the per-blank marks are easy to lose track
            // of; lead the announcement with the overall verdict.
            const summary = document.createElement("div");
            summary.className = "visuallyhidden";
            summary.textContent = this.correct
                ? (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_result_correct")
                : (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_result_incorrect");
            this.feedBackDiv.appendChild(summary);
        }
        this.feedBackDiv.appendChild(list);
        this.queueMathJax(this.feedBackDiv);
    }

    /*==================================
    === Functions for compare button ===
    ==================================*/
    enableCompareButton() {
        this.compareButton.disabled = false;
    }
    // _`compareFITBAnswers`
    async compareFITBAnswers() {
        var data = {};
        data.div_id = this.divid;
        data.course = eBookConfig.course;
        try {
            const params = new URLSearchParams(data);
            const resp = await fetch(
                `${eBookConfig.new_server_prefix}/assessment/gettop10Answers?${params.toString()}`,
            );
            const json = await resp.json();
            this.compareFITB(json);
        } catch (e) {
            console.error("Error fetching top answers:", e);
        }
    }
    compareFITB(data, status, whatever) {
        const answers = data.detail.res;
        const titleId = `${this.divid}_compare_title`;
        // A real header row, marked up as one, so a screen reader can announce
        // the column when reading down the table.
        let body = "<table><thead><tr>";
        body += "<th scope='col'>Answer</th><th scope='col'>Count</th>";
        body += "</tr></thead><tbody>";
        for (const row in answers) {
            body +=
                "<tr><td>" +
                answers[row].answer +
                "</td><td>" +
                answers[row].count +
                " times</td></tr>";
        }
        body += "</tbody></table>";

        // Simple modal without Bootstrap/jQuery
        const previouslyFocused = document.activeElement;
        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.inset = "0";
        overlay.style.background = "rgba(0,0,0,0.5)";
        overlay.style.zIndex = "9999";

        const dialog = document.createElement("div");
        dialog.className = "compare-modal";
        // Announce this as a dialog named by its heading, and hide the page
        // behind it from assistive technology while it is open.
        dialog.setAttribute("role", "dialog");
        dialog.setAttribute("aria-modal", "true");
        dialog.setAttribute("aria-labelledby", titleId);
        dialog.tabIndex = -1;
        dialog.style.maxWidth = "720px";
        dialog.style.margin = "10vh auto";
        dialog.style.background = "#fff";
        dialog.style.borderRadius = "6px";
        dialog.style.boxShadow = "0 2px 12px rgba(0,0,0,0.3)";
        dialog.style.padding = "16px";

        const close = () => {
            document.removeEventListener("keydown", onKeydown, true);
            overlay.remove();
            // Put the user back where they were, not at the top of the page.
            if (previouslyFocused && previouslyFocused.focus) {
                previouslyFocused.focus();
            }
        };
        // Escape closes, and Tab cycles inside the dialog: ``aria-modal`` tells
        // a screen reader the rest of the page is inert, but does not keep the
        // keyboard from tabbing out into it.
        const onKeydown = (ev) => {
            if (ev.key === "Escape") {
                ev.preventDefault();
                close();
                return;
            }
            if (ev.key !== "Tab") {
                return;
            }
            const focusable = dialog.querySelectorAll(
                "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
            );
            if (!focusable.length) {
                return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (ev.shiftKey && document.activeElement === first) {
                ev.preventDefault();
                last.focus();
            } else if (!ev.shiftKey && document.activeElement === last) {
                ev.preventDefault();
                first.focus();
            }
        };

        const header = document.createElement("div");
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        // The glyph is decoration; the button needs a name that can be spoken.
        const closeGlyph = document.createElement("span");
        closeGlyph.setAttribute("aria-hidden", "true");
        closeGlyph.textContent = "\u00d7";
        closeBtn.appendChild(closeGlyph);
        closeBtn.setAttribute("aria-label", (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_close"));
        closeBtn.style.float = "right";
        closeBtn.className = "btn btn-light";
        closeBtn.onclick = close;
        const title = document.createElement("h4");
        title.className = "modal-title";
        title.id = titleId;
        title.textContent = (0,_common_js_rsi18n_js__WEBPACK_IMPORTED_MODULE_1__.t)("msg_fitb_top_answers");
        header.appendChild(closeBtn);
        header.appendChild(title);

        const modalBody = document.createElement("div");
        modalBody.innerHTML = body;

        dialog.appendChild(header);
        dialog.appendChild(modalBody);
        overlay.appendChild(dialog);
        overlay.addEventListener("click", (ev) => {
            if (ev.target === overlay) {
                close();
            }
        });
        document.body.appendChild(overlay);
        document.addEventListener("keydown", onKeydown, true);
        dialog.focus();
    }

    disableInteraction() {
        for (var i = 0; i < this.blankArray.length; i++) {
            // Read-only rather than disabled: a disabled input is skipped by
            // the keyboard and by screen readers, so a student reviewing a
            // finished timed exam could no longer hear what they answered.
            this.blankArray[i].readOnly = true;
            this.blankArray[i].setAttribute("aria-disabled", "true");
        }
    }
}

/*=================================
== Find the custom HTML tags and ==
==   execute our code on them    ==
=================================*/
document.addEventListener("runestone:login-complete", function () {
    document
        .querySelectorAll("[data-component=fillintheblank]")
        .forEach(function (el, index) {
            var opts = {
                orig: el,
                useRunestoneServices: eBookConfig.useRunestoneServices,
            };
            if (!el.closest("[data-component=timedAssessment]")) {
                // If this element exists within a timed component, don't render it here
                try {
                    FITBList[el.id] = new FITB(opts);
                    window.componentMap[el.id] = FITBList[el.id];
                } catch (err) {
                    console.assert(
                        false,
                        `Error rendering Fill in the Blank Problem ${el.id}
                     Details: ${err}`,
                    );
                }
            }
        });
});


/***/ },

/***/ 30923
/*!************************************************!*\
  !*** ./runestone/fitb/js/libs/aleaPRNG-1.1.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   aleaPRNG: () => (/* binding */ aleaPRNG)
/* harmony export */ });
/*////////////////////////////////////////////////////////////////
aleaPRNG 1.1
//////////////////////////////////////////////////////////////////
https://github.com/macmcmeans/aleaPRNG/blob/master/aleaPRNG-1.1.js
//////////////////////////////////////////////////////////////////
Original work copyright © 2010 Johannes Baagøe, under MIT license
This is a derivative work copyright (c) 2017-2020, W. Mac" McMeans, under BSD license.
Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.
THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
////////////////////////////////////////////////////////////////*/
function aleaPRNG() {
    return( function( args ) {
        "use strict";

        const version = 'aleaPRNG 1.1.0';

        var s0
            , s1
            , s2
            , c
            , uinta = new Uint32Array( 3 )
            , initialArgs
            , mashver = ''
        ;

        /* private: initializes generator with specified seed */
        function _initState( _internalSeed ) {
            var mash = Mash();

            // internal state of generator
            s0 = mash( ' ' );
            s1 = mash( ' ' );
            s2 = mash( ' ' );

            c = 1;

            for( var i = 0; i < _internalSeed.length; i++ ) {
                s0 -= mash( _internalSeed[ i ] );
                if( s0 < 0 ) { s0 += 1; }

                s1 -= mash( _internalSeed[ i ] );
                if( s1 < 0 ) { s1 += 1; }

                s2 -= mash( _internalSeed[ i ] );
                if( s2 < 0 ) { s2 += 1; }
            }

            mashver = mash.version;

            mash = null;
        };

        /* private: dependent string hash function */
        function Mash() {
            var n = 4022871197; // 0xefc8249d

            var mash = function( data ) {
                data = data.toString();

                // cache the length
                for( var i = 0, l = data.length; i < l; i++ ) {
                    n += data.charCodeAt( i );

                    var h = 0.02519603282416938 * n;

                    n  = h >>> 0;
                    h -= n;
                    h *= n;
                    n  = h >>> 0;
                    h -= n;
                    n += h * 4294967296; // 0x100000000      2^32
                }
                return ( n >>> 0 ) * 2.3283064365386963e-10; // 2^-32
            };

            mash.version = 'Mash 0.9';
            return mash;
        };


        /* private: check if number is integer */
        function _isInteger( _int ) {
            return parseInt( _int, 10 ) === _int;
        };

        /* public: return a 32-bit fraction in the range [0, 1]
        This is the main function returned when aleaPRNG is instantiated
        */
        var random = function() {
            var t = 2091639 * s0 + c * 2.3283064365386963e-10; // 2^-32

            s0 = s1;
            s1 = s2;

            return s2 = t - ( c = t | 0 );
        };

        /* public: return a 53-bit fraction in the range [0, 1] */
        random.fract53 = function() {
            return random() + ( random() * 0x200000  | 0 ) * 1.1102230246251565e-16; // 2^-53
        };

        /* public: return an unsigned integer in the range [0, 2^32] */
        random.int32 = function() {
            return random() * 0x100000000; // 2^32
        };

        /* public: advance the generator the specified amount of cycles */
        random.cycle = function( _run ) {
            _run = typeof _run === 'undefined' ? 1 : +_run;
            if( _run < 1 ) { _run = 1; }
            for( var i = 0; i < _run; i++ ) { random(); }
        };

        /* public: return inclusive range */
        random.range = function() {
            var loBound
                , hiBound
            ;

            if( arguments.length === 1 ) {
                loBound = 0;
                hiBound = arguments[ 0 ];

            } else {
                loBound = arguments[ 0 ];
                hiBound = arguments[ 1 ];
            }

            if( arguments[ 0 ] > arguments[ 1 ] ) {
                loBound = arguments[ 1 ];
                hiBound = arguments[ 0 ];
            }

            // return integer
            if( _isInteger( loBound ) && _isInteger( hiBound ) ) {
                return Math.floor( random() * ( hiBound - loBound + 1 ) ) + loBound;

            // return float
            } else {
                return random() * ( hiBound - loBound ) + loBound;
            }
        };

        /* public: initialize generator with the seed values used upon instantiation */
        random.restart = function() {
            _initState( initialArgs );
        };

        /* public: seeding function */
        random.seed = function() {
            _initState( Array.prototype.slice.call( arguments ) );
        };

        /* public: show the version of the RNG */
        random.version = function() {
            return version;
        };

        /* public: show the version of the RNG and the Mash string hasher */
        random.versions = function() {
            return version + ', ' + mashver;
        };

        // when no seed is specified, create a random one from Windows Crypto (Monte Carlo application)
        if( args.length === 0 ) {
             window.crypto.getRandomValues( uinta );
             args = [ uinta[ 0 ], uinta[ 1 ], uinta[ 2 ] ];
        };

        // store the seed used when the RNG was instantiated, if any
        initialArgs = args;

        // initialize the RNG
        _initState( args );

        return random;

    })( Array.prototype.slice.call( arguments ) );
};

/***/ },

/***/ 1103
/*!****************************************!*\
  !*** ./runestone/fitb/js/timedfitb.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ TimedFITB)
/* harmony export */ });
/* harmony import */ var _fitb_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./fitb.js */ 54088);

class TimedFITB extends _fitb_js__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        this.renderTimedIcon(this.inputDiv);
        this.hideButtons();
        this.needsReinitialization = true;
    }
    hideButtons() {
        if (this.submitButton) this.submitButton.style.display = "none";
        if (this.compareButton) this.compareButton.style.display = "none";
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
        if (component) {
            if (component.firstChild) {
                component.insertBefore(timeIconDiv, component.firstChild);
            } else {
                component.appendChild(timeIconDiv);
            }
        }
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
        // Also drops each blank's aria-describedby: hidden text is still read
        // out when a description points at it, so leaving the links in place
        // would announce feedback the student is not supposed to have yet.
        this.clearBlankFeedback();
        this.feedBackDiv.style.display = "none";
    }

    reinitializeListeners() {
        this.setupBlanks();
    }
}

if (typeof window.component_factory === "undefined") {
    window.component_factory = {};
}
window.component_factory.fillintheblank = function (opts) {
    if (opts.timed) {
        return new TimedFITB(opts);
    }
    return new _fitb_js__WEBPACK_IMPORTED_MODULE_0__["default"](opts);
};


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX2ZpdGJfanNfdGltZWRmaXRiX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7Ozs7OztBQ0FpRDs7QUFFakQsMERBQUk7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLENBQUM7Ozs7Ozs7Ozs7Ozs7QUM5QmdEOztBQUVqRCwwREFBSTtBQUNKO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLENBQUM7Ozs7Ozs7Ozs7Ozs7QUNSZ0Q7O0FBRWpELDBEQUFJO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0wsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDUkQ7QUFDQTtBQUNBO0FBQ0E7O0FBRWE7O0FBRXFDOztBQUVsRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUNBQWlDLHVCQUF1QjtBQUN4RDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw2QkFBNkIsWUFBWSxNQUFNO0FBQy9DO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEseVdBQXlXO0FBQ3pXO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ087QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCLCtEQUFROztBQUV6QjtBQUNBO0FBQ0E7QUFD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Z0RBQUk7QUFDbkIiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2ZpdGIvY3NzL2ZpdGIuY3NzPzllYmQiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9maXRiL2pzL2ZpdGItaTE4bi5lbi5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2ZpdGIvanMvZml0Yi1pMThuLnB0LWJyLmpzIiwid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvZml0Yi9qcy9maXRiLWkxOG4uc3ItQ3lybC5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2ZpdGIvanMvZml0Yi11dGlscy5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2ZpdGIvanMvZml0Yi5qcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2ZpdGIvanMvbGlicy9hbGVhUFJORy0xLjEuanMiLCJ3ZWJwYWNrOi8vV2ViQ29tcG9uZW50cy8uL3J1bmVzdG9uZS9maXRiL2pzL3RpbWVkZml0Yi5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCJpbXBvcnQgeyBsb2FkIH0gZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9yc2kxOG4uanNcIjtcblxubG9hZCh7XG4gICAgZW46IHtcbiAgICAgICAgbXNnX25vX2Fuc3dlcjogXCJObyBhbnN3ZXIgcHJvdmlkZWQuXCIsXG4gICAgICAgIG1zZ19maXRiX2NoZWNrX21lOiBcIkNoZWNrIG1lXCIsXG4gICAgICAgIG1zZ19maXRiX2NvbXBhcmVfbWU6IFwiQ29tcGFyZSBtZVwiLFxuICAgICAgICBtc2dfZml0Yl9yYW5kb21pemU6IFwiUmFuZG9taXplXCIsXG4gICAgICAgIC8vIEFjY2Vzc2libGUgbmFtZXMuIEEgc2NyZWVuIHJlYWRlciByZWFkcyBvbmx5IGEgZmllbGQncyBvd24gbmFtZSB3aGVuXG4gICAgICAgIC8vIGZvY3VzIGxhbmRzIG9uIGl0LCBzbyB0aGUgcHJvbXB0IGhhcyB0byB0cmF2ZWwgd2l0aCB0aGUgYmxhbmsuXG4gICAgICAgIC8vICQxID0gYmxhbmsgbnVtYmVyLCAkMiA9IG51bWJlciBvZiBibGFua3MsICQzID0gdGhlIHByb21wdCB0ZXh0LlxuICAgICAgICBtc2dfZml0Yl9ibGFua19sYWJlbDogXCJCbGFuayAkMSBvZiAkMi4gJDNcIixcbiAgICAgICAgLy8gJDEgPSB0aGUgcHJvbXB0IHRleHQuXG4gICAgICAgIG1zZ19maXRiX2JsYW5rX2xhYmVsX3NpbmdsZTogXCJGaWxsIGluIHRoZSBibGFuay4gJDFcIixcbiAgICAgICAgLy8gVXNlZCB3aGVuIHRoZSBwcm9tcHQgaGFzIG5vIHRleHQgdG8gcmVhZCwgZS5nLiBhbiBpbWFnZS1vbmx5IHByb2JsZW0uXG4gICAgICAgIG1zZ19maXRiX2JsYW5rX2ZhbGxiYWNrOiBcIkJsYW5rICQxIG9mICQyXCIsXG4gICAgICAgIG1zZ19maXRiX2JsYW5rX2ZhbGxiYWNrX3NpbmdsZTogXCJGaWxsIGluIHRoZSBibGFua1wiLFxuICAgICAgICAvLyBIb3cgYSBibGFuayBpcyBzcG9rZW4gd2hlcmUgaXQgYXBwZWFycyBpbiB0aGUgcHJvbXB0IHRleHQuICQxID0gaXRzXG4gICAgICAgIC8vIG51bWJlci5cbiAgICAgICAgbXNnX2ZpdGJfYmxhbmtfbjogXCJibGFuayAkMVwiLFxuICAgICAgICBtc2dfZml0Yl9ncm91cF9sYWJlbDogXCJGaWxsIGluIHRoZSBibGFuayBxdWVzdGlvblwiLFxuICAgICAgICAvLyAkMSA9IHRoZSBxdWVzdGlvbiBudW1iZXIgc2hvd24gaW4gdGhlIGNhcHRpb24uXG4gICAgICAgIG1zZ19maXRiX2dyb3VwX2xhYmVsX251bWJlcmVkOiBcIkZpbGwgaW4gdGhlIGJsYW5rIHF1ZXN0aW9uICQxXCIsXG4gICAgICAgIG1zZ19maXRiX2NvcnJlY3Q6IFwiQ29ycmVjdDpcIixcbiAgICAgICAgbXNnX2ZpdGJfaW5jb3JyZWN0OiBcIkluY29ycmVjdDpcIixcbiAgICAgICAgbXNnX2ZpdGJfcmVzdWx0X2NvcnJlY3Q6IFwiQWxsIGJsYW5rcyBjb3JyZWN0LlwiLFxuICAgICAgICBtc2dfZml0Yl9yZXN1bHRfaW5jb3JyZWN0OiBcIlNvbWUgYmxhbmtzIGFyZSBpbmNvcnJlY3QuXCIsXG4gICAgICAgIG1zZ19maXRiX3RvcF9hbnN3ZXJzOiBcIlRvcCBBbnN3ZXJzXCIsXG4gICAgICAgIG1zZ19maXRiX2Nsb3NlOiBcIkNsb3NlXCIsXG4gICAgfSxcbn0pO1xuIiwiaW1wb3J0IHsgbG9hZCB9IGZyb20gXCIuLi8uLi9jb21tb24vanMvcnNpMThuLmpzXCI7XG5cbmxvYWQoe1xuICAgIFwicHQtYnJcIjoge1xuICAgICAgICBtc2dfbm9fYW5zd2VyOiBcIk5lbmh1bWEgcmVzcG9zdGEgZGFkYS5cIixcbiAgICAgICAgbXNnX2ZpdGJfY2hlY2tfbWU6IFwiVmVyaWZpY2FyXCIsXG4gICAgICAgIG1zZ19maXRiX2NvbXBhcmVfbWU6IFwiQ29tcGFyYXJcIlxuICAgIH0sXG59KTtcbiIsImltcG9ydCB7IGxvYWQgfSBmcm9tIFwiLi4vLi4vY29tbW9uL2pzL3JzaTE4bi5qc1wiO1xuXG5sb2FkKHtcbiAgICBcInNyLUN5cmxcIjoge1xuICAgICAgICBtc2dfbm9fYW5zd2VyOiBcItCd0LXQvtC00LPQvtCy0L7RgNC10L3Qvi5cIixcbiAgICAgICAgbXNnX2ZpdGJfY2hlY2tfbWU6IFwi0J/RgNC+0LLQtdGA0LhcIixcbiAgICAgICAgbXNnX2ZpdGJfY29tcGFyZV9tZTogXCLQo9C/0L7RgNC10LTQuFwiLFxuICAgIH0sXG59KTtcbiIsIi8vICoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG4vLyB8ZG9jbmFtZXwgLSBncmFkaW5nLXJlbGF0ZWQgdXRpbGl0aWVzIGZvciBGSVRCIHF1ZXN0aW9uc1xuLy8gKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcbi8vIFRoaXMgY29kZSBydW5zIGJvdGggb24gdGhlIHNlcnZlciAoZm9yIHNlcnZlci1zaWRlIGdyYWRpbmcpIGFuZCBvbiB0aGUgY2xpZW50LiBJdCdzIHBsYWNlZCBoZXJlIGFzIGEgc2V0IG9mIGZ1bmN0aW9ucyBzcGVjaWZpY2FsbHkgZm9yIHRoaXMgcHVycG9zZS5cblxuXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGFsZWFQUk5HIH0gZnJvbSBcIi4vbGlicy9hbGVhUFJORy0xLjEuanNcIjtcblxuLy8gSW5jbHVkZXNcbi8vID09PT09PT09XG4vLyBOb25lLlxuLy9cbi8vXG4vLyBHbG9iYWxzXG4vLyA9PT09PT09XG5mdW5jdGlvbiByZW5kZXJfaHRtbChodG1sX2luLCBkeW5fdmFyc19ldmFsKSB7XG4gICAgLy8gQ2hhbmdlIHRoZSByZXBsYWNlbWVudCB0b2tlbnMgaW4gdGhlIEhUTUwgaW50byB0YWdzLCBzbyB3ZSBjYW4gcmVwbGFjZSB0aGVtIHVzaW5nIFhNTC4gVGhlIGhvcnJpYmxlIHJlZ2V4IGlzOlxuICAgIC8vXG4gICAgLy8gTG9vayBmb3IgdGhlIGNoYXJhY3RlcnMgYGBbJT1gYCAodGhlIG9wZW5pbmcgZGVsaW1pdGVyKVxuICAgIC8vLyBcXFslPVxuICAgIC8vIEZvbGxvd2VkIGJ5IGFueSBhbW91bnQgb2Ygd2hpdGVzcGFjZS5cbiAgICAvLy8gXFxzKlxuICAgIC8vIFN0YXJ0IGEgZ3JvdXAgdGhhdCB3aWxsIGNhcHR1cmUgdGhlIGNvbnRlbnRzIChleGNsdWRpbmcgd2hpdGVzcGFjZSkgb2YgdGhlIHRva2Vucy4gRm9yIGV4YW1wbGUsIGdpdmVuIGBgWyU9IGZvbygpICVdYGAsIHRoZSBjb250ZW50cyBpcyBgYGZvbygpYGAuXG4gICAgLy8vIChcbiAgICAvLyBEb24ndCBjYXB0dXJlIHRoZSBjb250ZW50cyBvZiB0aGlzIGdyb3VwLCBzaW5jZSBpdCdzIG9ubHkgYSBzaW5nbGUgY2hhcmFjdGVyLiBNYXRjaCBhbnkgY2hhcmFjdGVyLi4uXG4gICAgLy8vIChcbiAgICAvLy8gPzouXG4gICAgLy8vIC4uLnRoYXQgZG9lc24ndCBlbmQgd2l0aCBgYCVdYGAgKHRoZSBjbG9zaW5nIGRlbGltaXRlcikuXG4gICAgLy8vICg/ISVdKVxuICAgIC8vLyApXG4gICAgLy8gTWF0Y2ggdGhpcyAoYW55dGhpbmcgYnV0IHRoZSBjbG9zaW5nIGRlbGltaXRlcikgYXMgbXVjaCBhcyB3ZSBjYW4uXG4gICAgLy8vICopXG4gICAgLy8gTmV4dCwgbG9vayBmb3IgYW55IHdoaXRlc3BhY2UuXG4gICAgLy8vIFxccypcbiAgICAvLyBGaW5hbGx5LCBsb29rIGZvciB0aGUgY2xvc2luZyBkZWxpbWl0ZXIgYGAlXWBgLlxuICAgIC8vLyAlXFxdXG4gICAgY29uc3QgaHRtbF9yZXBsYWNlZCA9IGh0bWxfaW4ucmVwbGFjZUFsbChcbiAgICAgICAgL1xcWyU9XFxzKigoPzouKD8hJV0pKSopXFxzKiVcXF0vZyxcbiAgICAgICAgLy8gUmVwbGFjZSBpdCB3aXRoIGEgYDxzY3JpcHQtZXZhbD5gIHRhZy4gUXVvdGUgdGhlIHN0cmluZywgd2hpY2ggd2lsbCBhdXRvbWF0aWNhbGx5IGVzY2FwZSBhbnkgZG91YmxlIHF1b3RlcywgdXNpbmcgSlNPTi5cbiAgICAgICAgKG1hdGNoLCBncm91cDEpID0+XG4gICAgICAgICAgICBgPHNjcmlwdC1ldmFsIGV4cHI9JHtKU09OLnN0cmluZ2lmeShncm91cDEpfT48L3NjcmlwdC1ldmFsPmAsXG4gICAgKTtcbiAgICAvLyBHaXZlbiBIVE1MLCB0dXJuIGl0IGludG8gYSBET00uIFdhbGsgdGhlIGBgPHNjcmlwdC1ldmFsPmBgIHRhZ3MsIHBlcmZvcm1pbmcgdGhlIHJlcXVlc3RlZCBldmFsdWF0aW9uIG9uIHRoZW0uXG4gICAgLy9cbiAgICAvLyBTZWUgYERPTVBhcnNlciA8aHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvQVBJL0RPTVBhcnNlcj5gXy5cbiAgICBjb25zdCBwYXJzZXIgPSBuZXcgRE9NUGFyc2VyKCk7XG4gICAgLy8gU2VlIGBET01QYXJzZXIucGFyc2VGcm9tU3RyaW5nKCkgPGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9ET01QYXJzZXIvcGFyc2VGcm9tU3RyaW5nPmBfLlxuICAgIGNvbnN0IGRvYyA9IHBhcnNlci5wYXJzZUZyb21TdHJpbmcoaHRtbF9yZXBsYWNlZCwgXCJ0ZXh0L2h0bWxcIik7XG4gICAgY29uc3Qgc2NyaXB0X2V2YWxfdGFncyA9IGRvYy5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdC1ldmFsXCIpO1xuICAgIHdoaWxlIChzY3JpcHRfZXZhbF90YWdzLmxlbmd0aCkge1xuICAgICAgICAvLyBHZXQgdGhlIGZpcnN0IHRhZy4gSXQgd2lsbCBiZSByZW1vdmVkIGZyb20gdGhlIGNvbGxlY3Rpb24gYWZ0ZXIgaXQncyByZXBsYWNlZCB3aXRoIGl0cyB2YWx1ZS5cbiAgICAgICAgY29uc3Qgc2NyaXB0X2V2YWxfdGFnID0gc2NyaXB0X2V2YWxfdGFnc1swXTtcbiAgICAgICAgLy8gU2VlIGlmIHRoaXMgYGA8c2NyaXB0LWV2YWw+YGAgdGFnIGhhcyBhcyBgYEBleHByYGAgYXR0cmlidXRlLlxuICAgICAgICBjb25zdCBleHByID0gc2NyaXB0X2V2YWxfdGFnLmdldEF0dHJpYnV0ZShcImV4cHJcIik7XG4gICAgICAgIC8vIElmIHNvLCBldmFsdWF0ZSBpdC5cbiAgICAgICAgaWYgKGV4cHIpIHtcbiAgICAgICAgICAgIGNvbnN0IGV2YWxfcmVzdWx0ID0gd2luZG93LkZ1bmN0aW9uKFxuICAgICAgICAgICAgICAgIFwidlwiLFxuICAgICAgICAgICAgICAgIC4uLk9iamVjdC5rZXlzKGR5bl92YXJzX2V2YWwpLFxuICAgICAgICAgICAgICAgIGBcInVzZSBzdHJpY3Q7XCJcXG5yZXR1cm4gJHtleHByfTtgLFxuICAgICAgICAgICAgKShkeW5fdmFyc19ldmFsLCAuLi5PYmplY3QudmFsdWVzKGR5bl92YXJzX2V2YWwpKTtcbiAgICAgICAgICAgIC8vIFJlcGxhY2UgdGhlIHRhZyB3aXRoIHRoZSByZXN1bHRpbmcgdmFsdWUuXG4gICAgICAgICAgICBzY3JpcHRfZXZhbF90YWcucmVwbGFjZVdpdGgoZXZhbF9yZXN1bHQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmV0dXJuIHRoZSBib2R5IGNvbnRlbnRzLiBOb3RlIHRoYXQgdGhlIGBgRE9NUGFyc2VyYGAgY29uc3RydWN0cyBhbiBlbnRpcmUgZG9jdW1lbnQsIG5vdCBqdXN0IHRoZSBkb2N1bWVudCBmcmFnbWVudCB3ZSBwYXNzZWQgaXQuIFRoZXJlZm9yZSwgZXh0cmFjdCB0aGUgZGVzaXJlZCBmcmFnbWVudCBhbmQgcmV0dXJuIHRoYXQuIE5vdGUgdGhhdCB3ZSBuZWVkIHRvIHVzZSBgY2hpbGROb2RlcyA8aHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvQVBJL05vZGUvY2hpbGROb2Rlcz5gXywgd2hpY2ggaW5jbHVkZXMgbm9uLWVsZW1lbnQgY2hpbGRyZW4gbGlrZSB0ZXh0IGFuZCBjb21tZW50czsgdXNpbmcgYGBjaGlsZHJlbmBgIG9taXRzIHRoZXNlIG5vbi1lbGVtZW50IGNoaWxkcmVuLlxuICAgIHJldHVybiBkb2MuYm9keS5jaGlsZE5vZGVzO1xufVxuXG4vLyBGdW5jdGlvbnNcbi8vID09PT09PT09PVxuLy8gVXBkYXRlIHRoZSBwcm9ibGVtJ3MgZGVzY3JpcHRpb24gYmFzZWQgb24gZHluYW1pY2FsbHktZ2VuZXJhdGVkIGNvbnRlbnQuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyRHluYW1pY0NvbnRlbnQoXG4gICAgc2VlZCxcbiAgICBkeW5fdmFycyxcbiAgICBkeW5faW1wb3J0cyxcbiAgICBodG1sX2luLFxuICAgIGRpdmlkLFxuICAgIHByZXBhcmVDaGVja0Fuc3dlcnMsXG4pIHtcbiAgICAvLyBJbml0aWFsaXplIFJORyB3aXRoIGBgc2VlZGBgLlxuICAgIGNvbnN0IHJhbmQgPSBhbGVhUFJORyhzZWVkKTtcblxuICAgIC8vIFNlZSBgUkFORF9GVU5DIDxSQU5EX0ZVTkM+YF8sIHdoaWNoIHJlZmVycyB0byBgYHJhbmRgYCBhYm92ZS5cbiAgICBjb25zdCBkeW5fdmFyc19ldmFsID0gd2luZG93LkZ1bmN0aW9uKFxuICAgICAgICBcInZcIixcbiAgICAgICAgXCJyYW5kXCIsXG4gICAgICAgIC4uLk9iamVjdC5rZXlzKGR5bl9pbXBvcnRzKSxcbiAgICAgICAgYFwidXNlIHN0cmljdFwiO1xcbiR7ZHluX3ZhcnN9O1xcbnJldHVybiB2O2AsXG4gICAgKShcbiAgICAgICAgLy8gV2Ugd2FudCB2LmRpdmlkID0gZGl2aWQgYW5kIHYucHJlcGFyZUNoZWNrQW5zd2VycyA9IHByZXBhcmVDaGVja0Fuc3dlcnMuIEluIGNvbnRyYXN0LCB0aGUga2V5L3ZhbHVlcyBwYWlycyBvZiBkeW5faW1wb3J0cyBzaG91bGQgYmUgZGlyZWN0bHkgYXNzaWduZWQgdG8gdiwgaGVuY2UgdGhlIE9iamVjdC5hc3NpZ24uXG4gICAgICAgIE9iamVjdC5hc3NpZ24oeyBkaXZpZCwgcHJlcGFyZUNoZWNrQW5zd2VycyB9LCBkeW5faW1wb3J0cyksXG4gICAgICAgIHJhbmQsXG4gICAgICAgIC8vIEluIGFkZGl0aW9uIHRvIHByb3ZpZGluZyB0aGlzIGluIHYsIG1ha2UgaXQgYXZhaWxhYmxlIGluIHRoZSBmdW5jdGlvbiBhcyB3ZWxsLCBzaW5jZSBtb3N0IHByb2JsZW0gYXV0aG9ycyB3aWxsIHdyaXRlIGBgZm9vID0gbmV3IEJUTSgpYGAgKGZvciBleGFtcGxlLCBhc3N1bWluZyBCVE0gaXMgaW4gZHluX2ltcG9ydHMpIGluc3RlYWQgb2YgYGBmb28gPSBuZXcgdi5CVE0oKWBgICh3aGljaCBpcyB1bnVzdWFsIHN5bnRheCkuXG4gICAgICAgIC4uLk9iamVjdC52YWx1ZXMoZHluX2ltcG9ydHMpLFxuICAgICk7XG5cbiAgICBsZXQgaHRtbF9vdXQ7XG4gICAgaWYgKHR5cGVvZiBkeW5fdmFyc19ldmFsLmJlZm9yZUNvbnRlbnRSZW5kZXIgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgZHluX3ZhcnNfZXZhbC5iZWZvcmVDb250ZW50UmVuZGVyKGR5bl92YXJzX2V2YWwpO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuYXNzZXJ0KFxuICAgICAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgICAgIGBFcnJvciBpbiBwcm9ibGVtICR7ZGl2aWR9IGludm9raW5nIGJlZm9yZUNvbnRlbnRSZW5kZXJgLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgfVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBodG1sX291dCA9IHJlbmRlcl9odG1sKGh0bWxfaW4sIGR5bl92YXJzX2V2YWwpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmFzc2VydChmYWxzZSwgYEVycm9yIHJlbmRlcmluZyBwcm9ibGVtICR7ZGl2aWR9IHRleHQuYCk7XG4gICAgICAgIHRocm93IGVycjtcbiAgICB9XG5cbiAgICAvLyB0aGUgYWZ0ZXJDb250ZW50UmVuZGVyIGV2ZW50IHdpbGwgYmUgY2FsbGVkIGJ5IHRoZSBjYWxsZXIgb2YgdGhpcyBmdW5jdGlvbiAoYWZ0ZXIgaXQgdXBkYXRlZCB0aGUgSFRNTCBiYXNlZCBvbiB0aGUgY29udGVudHMgb2YgaHRtbF9vdXQpLlxuICAgIHJldHVybiBbaHRtbF9vdXQsIGR5bl92YXJzX2V2YWxdO1xufVxuXG4vLyBHaXZlbiBzdHVkZW50IGFuc3dlcnMsIGdyYWRlIHRoZW0gYW5kIHByb3ZpZGUgZmVlZGJhY2suXG4vL1xuLy8gT3V0cHV0czpcbi8vXG4vLyAtICAgIGBgZGlzcGxheUZlZWRgYCBpcyBhbiBhcnJheSBvZiBIVE1MIGZlZWRiYWNrLlxuLy8gLSAgICBgYGlzQ29ycmVjdEFycmF5YGAgaXMgYW4gYXJyYXkgb2YgdHJ1ZSwgZmFsc2UsIG9yIG51bGwgKHRoZSBxdWVzdGlvbiB3YXNuJ3QgYW5zd2VyZWQpLlxuLy8gLSAgICBgYGNvcnJlY3RgYCBpcyB0cnVlLCBmYWxzZSwgb3IgbnVsbCAodGhlIHF1ZXN0aW9uIHdhc24ndCBhbnN3ZXJlZCkuXG4vLyAtICAgIGBgcGVyY2VudGBgIGlzIHRoZSBwZXJjZW50YWdlIG9mIGNvcnJlY3QgYW5zd2VycyAoZnJvbSAwIHRvIDEsIG5vdCAwIHRvIDEwMCkuXG5leHBvcnQgZnVuY3Rpb24gY2hlY2tBbnN3ZXJzQ29yZShcbiAgICAvLyBfYGJsYW5rTmFtZXNEaWN0YDogQW4gZGljdCBvZiB7YmxhbmtfbmFtZSwgYmxhbmtfaW5kZXh9IHNwZWNpZnlpbmcgdGhlIG5hbWUgZm9yIGVhY2ggbmFtZWQgYmxhbmsuXG4gICAgYmxhbmtOYW1lc0RpY3QsXG4gICAgLy8gX2BnaXZlbl9hcnJgOiBBbiBhcnJheSBvZiBzdHJpbmdzIGNvbnRhaW5pbmcgc3R1ZGVudC1wcm92aWRlZCBhbnN3ZXJzIGZvciBlYWNoIGJsYW5rLlxuICAgIGdpdmVuX2FycixcbiAgICAvLyBBIDItRCBhcnJheSBvZiBzdHJpbmdzIGdpdmluZyBmZWVkYmFjayBmb3IgZWFjaCBibGFuay5cbiAgICBmZWVkYmFja0FycmF5LFxuICAgIC8vIF9gZHluX3ZhcnNfZXZhbGA6IEEgZGljdCBwcm9kdWNlZCBieSBldmFsdWF0aW5nIHRoZSBKYXZhU2NyaXB0IGZvciBhIGR5bmFtaWMgZXhlcmNpc2UuXG4gICAgZHluX3ZhcnNfZXZhbCxcbikge1xuICAgIGlmIChcbiAgICAgICAgZHluX3ZhcnNfZXZhbCAmJlxuICAgICAgICB0eXBlb2YgZHluX3ZhcnNfZXZhbC5iZWZvcmVDaGVja0Fuc3dlcnMgPT09IFwiZnVuY3Rpb25cIlxuICAgICkge1xuICAgICAgICBjb25zdCBbbmFtZWRCbGFua1ZhbHVlcywgZ2l2ZW5fYXJyX2NvbnZlcnRlZF0gPSBwYXJzZUFuc3dlcnMoXG4gICAgICAgICAgICBibGFua05hbWVzRGljdCxcbiAgICAgICAgICAgIGdpdmVuX2FycixcbiAgICAgICAgICAgIGR5bl92YXJzX2V2YWwsXG4gICAgICAgICk7XG4gICAgICAgIGNvbnN0IGR2ZV9ibGFua3MgPSBPYmplY3QuYXNzaWduKHt9LCBkeW5fdmFyc19ldmFsLCBuYW1lZEJsYW5rVmFsdWVzKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGR5bl92YXJzX2V2YWwuYmVmb3JlQ2hlY2tBbnN3ZXJzKGR2ZV9ibGFua3MsIGdpdmVuX2Fycl9jb252ZXJ0ZWQpO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuYXNzZXJ0KGZhbHNlLCBcIkVycm9yIGNhbGxpbmcgYmVmb3JlQ2hlY2tBbnN3ZXJzXCIpO1xuICAgICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gS2VlcCB0cmFjayBpZiBhbGwgYW5zd2VycyBhcmUgY29ycmVjdCBvciBub3QuXG4gICAgbGV0IGNvcnJlY3QgPSB0cnVlO1xuICAgIGNvbnN0IGlzQ29ycmVjdEFycmF5ID0gW107XG4gICAgY29uc3QgZGlzcGxheUZlZWQgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGdpdmVuX2Fyci5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCBnaXZlbiA9IGdpdmVuX2FycltpXTtcbiAgICAgICAgLy8gSWYgdGhpcyBibGFuayBpcyBlbXB0eSwgcHJvdmlkZSBubyBmZWVkYmFjayBmb3IgaXQuXG4gICAgICAgIGlmIChnaXZlbiA9PT0gXCJcIikge1xuICAgICAgICAgICAgaXNDb3JyZWN0QXJyYXkucHVzaChudWxsKTtcbiAgICAgICAgICAgIC8vIFRPRE86IHNob3VsZCBiZSBsb2NhbGl6ZWQsIGUuZy4gdChcIm1zZ19ub19hbnN3ZXJcIikuXG4gICAgICAgICAgICBkaXNwbGF5RmVlZC5wdXNoKFwiTm8gYW5zd2VyIHByb3ZpZGVkLlwiKTtcbiAgICAgICAgICAgIGNvcnJlY3QgPSBmYWxzZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIExvb2sgdGhyb3VnaCBhbGwgZmVlZGJhY2sgZm9yIHRoaXMgYmxhbmsuIFRoZSBsYXN0IGVsZW1lbnQgaW4gdGhlIGFycmF5IGFsd2F5cyBtYXRjaGVzLiBJZiBubyBmZWVkYmFjayBmb3IgdGhpcyBibGFuayBleGlzdHMsIHVzZSBhbiBlbXB0eSBsaXN0LlxuICAgICAgICAgICAgY29uc3QgZmJsID0gZmVlZGJhY2tBcnJheVtpXSB8fCBbXTtcbiAgICAgICAgICAgIGxldCBqO1xuICAgICAgICAgICAgZm9yIChqID0gMDsgaiA8IGZibC5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgICAgIC8vIFRoZSBsYXN0IGl0ZW0gb2YgZmVlZGJhY2sgYWx3YXlzIG1hdGNoZXMuXG4gICAgICAgICAgICAgICAgaWYgKGogPT09IGZibC5sZW5ndGggLSAxKSB7XG4gICAgICAgICAgICAgICAgICAgIGRpc3BsYXlGZWVkLnB1c2goZmJsW2pdW1wiZmVlZGJhY2tcIl0pO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLy8gSWYgdGhpcyBpcyBhIHJlZ2V4cC4uLlxuICAgICAgICAgICAgICAgIGlmIChcInJlZ2V4XCIgaW4gZmJsW2pdKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHBhdHQgPSBSZWdFeHAoZmJsW2pdW1wicmVnZXhcIl0sIGZibFtqXVtcInJlZ2V4RmxhZ3NcIl0pO1xuICAgICAgICAgICAgICAgICAgICBpZiAocGF0dC50ZXN0KGdpdmVuKSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheUZlZWQucHVzaChmYmxbal1bXCJmZWVkYmFja1wiXSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoXCJudW1iZXJcIiBpbiBmYmxbal0pIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gVGhpcyBpcyBhIG51bWJlci5cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgW21pbiwgbWF4XSA9IGZibFtqXVtcIm51bWJlclwiXTtcbiAgICAgICAgICAgICAgICAgICAgLy8gQ29udmVydCB0aGUgZ2l2ZW4gc3RyaW5nIHRvIGEgbnVtYmVyLiBXaGlsZSB0aGVyZSBhcmUgYGxvdHMgb2Ygd2F5cyA8aHR0cHM6Ly9jb2RlcndhbGwuY29tL3AvNXRsaG13L2NvbnZlcnRpbmctc3RyaW5ncy10by1udW1iZXItaW4tamF2YXNjcmlwdC1waXRmYWxscz5gXyB0byBkbyB0aGlzOyB0aGlzIHZlcnNpb24gc3VwcG9ydHMgb3RoZXIgYmFzZXMgKGhleC9iaW5hcnkvb2N0YWwpIGFzIHdlbGwgYXMgZmxvYXRzLlxuICAgICAgICAgICAgICAgICAgICBjb25zdCBhY3R1YWwgPSArZ2l2ZW47XG4gICAgICAgICAgICAgICAgICAgIGlmIChhY3R1YWwgPj0gbWluICYmIGFjdHVhbCA8PSBtYXgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXlGZWVkLnB1c2goZmJsW2pdW1wiZmVlZGJhY2tcIl0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLy8gSWYgdGhpcyBpcyBhIGR5bmFtaWMgc29sdXRpb24sIHRoZXkgc2hvdWxkIHByb3ZpZGUgYSB0ZXN0aW5nIGZ1bmN0aW9uXG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChkeW5fdmFyc19ldmFsKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IFtuYW1lZEJsYW5rVmFsdWVzLCBnaXZlbl9hcnJfY29udmVydGVkXSA9XG4gICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUFuc3dlcnMoYmxhbmtOYW1lc0RpY3QsIGdpdmVuX2FyciwgZHluX3ZhcnNfZXZhbCk7XG4gICAgICAgICAgICAgICAgICAgIC8vIElmIHRoZXJlIHdhcyBhIHBhcnNlIGVycm9yLCB0aGVuIGl0IHN0dWRlbnQncyBhbnN3ZXIgaXMgaW5jb3JyZWN0LlxuICAgICAgICAgICAgICAgICAgICBpZiAoZ2l2ZW5fYXJyX2NvbnZlcnRlZFtpXSBpbnN0YW5jZW9mIFR5cGVFcnJvcikge1xuICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheUZlZWQucHVzaChnaXZlbl9hcnJfY29udmVydGVkW2ldLm1lc3NhZ2UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gQ291bnQgdGhpcyBhcyB3cm9uZyBieSBtYWtpbmcgaiAhPSAwIC0tIHNlZSB0aGUgY29kZSB0aGF0IHJ1bnMgaW1tZWRpYXRlbHkgYWZ0ZXIgdGhlIGV4ZWN1dGluZyB0aGUgYnJlYWsuXG4gICAgICAgICAgICAgICAgICAgICAgICBqID0gMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIC8vIENyZWF0ZSBhIGZ1bmN0aW9uIHRvIHdyYXAgdGhlIGV4cHJlc3Npb24gdG8gZXZhbHVhdGUuIFNlZSBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9KYXZhU2NyaXB0L1JlZmVyZW5jZS9HbG9iYWxfT2JqZWN0cy9GdW5jdGlvbi9GdW5jdGlvbi5cbiAgICAgICAgICAgICAgICAgICAgLy8gUGFzcyB0aGUgYW5zd2VyLCBhcnJheSBvZiBhbGwgYW5zd2VycywgdGhlbiBhbGwgZW50cmllcyBpbiBgYHRoaXMuZHluX3ZhcnNfZXZhbGBgIGRpY3QgYXMgZnVuY3Rpb24gcGFyYW1ldGVycy5cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgaXNfZXF1YWwgPSB3aW5kb3cuRnVuY3Rpb24oXG4gICAgICAgICAgICAgICAgICAgICAgICBcImFuc1wiLFxuICAgICAgICAgICAgICAgICAgICAgICAgXCJhbnNfYXJyYXlcIixcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLk9iamVjdC5rZXlzKGR5bl92YXJzX2V2YWwpLFxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uT2JqZWN0LmtleXMobmFtZWRCbGFua1ZhbHVlcyksXG4gICAgICAgICAgICAgICAgICAgICAgICBgXCJ1c2Ugc3RyaWN0O1wiXFxucmV0dXJuICR7ZmJsW2pdW1wic29sdXRpb25fY29kZVwiXX07YCxcbiAgICAgICAgICAgICAgICAgICAgKShcbiAgICAgICAgICAgICAgICAgICAgICAgIGdpdmVuX2Fycl9jb252ZXJ0ZWRbaV0sXG4gICAgICAgICAgICAgICAgICAgICAgICBnaXZlbl9hcnJfY29udmVydGVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uT2JqZWN0LnZhbHVlcyhkeW5fdmFyc19ldmFsKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLk9iamVjdC52YWx1ZXMobmFtZWRCbGFua1ZhbHVlcyksXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgIC8vIElmIHN0dWRlbnQncyBhbnN3ZXIgaXMgZXF1YWwgdG8gdGhpcyBpdGVtLCB0aGVuIGFwcGVuZCB0aGlzIGl0ZW0ncyBmZWVkYmFjay5cbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzX2VxdWFsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5RmVlZC5wdXNoKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGVvZiBpc19lcXVhbCA9PT0gXCJzdHJpbmdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IGlzX2VxdWFsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogZmJsW2pdW1wiZmVlZGJhY2tcIl0sXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLy8gSWYgdGhpcyBpcyBOT1QgYSBkeW5hbWljIHNvbHV0aW9uLCBidXQgZ2l2ZW4gYSB0ZXN0aW5nIGZ1bmN0aW9uXG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChcInNvbHV0aW9uX2NvZGVcIiBpbiBmYmxbal0pIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gQ3JlYXRlIGEgZnVuY3Rpb24gdG8gd3JhcCB0aGUgZXhwcmVzc2lvbiB0byBldmFsdWF0ZS4gU2VlIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0phdmFTY3JpcHQvUmVmZXJlbmNlL0dsb2JhbF9PYmplY3RzL0Z1bmN0aW9uL0Z1bmN0aW9uLlxuICAgICAgICAgICAgICAgICAgICAvLyBQYXNzIHRoZSBhbnN3ZXIsIGFycmF5IG9mIGFsbCBhbnN3ZXJzLCB0aGVuIGFsbCBlbnRyaWVzIGluIGBgdGhpcy5keW5fdmFyc19ldmFsYGAgZGljdCBhcyBmdW5jdGlvbiBwYXJhbWV0ZXJzLlxuICAgICAgICAgICAgICAgICAgICBjb25zdCBpc19lcXVhbCA9IHdpbmRvdy5GdW5jdGlvbihcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYW5zXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBcImFuc19hcnJheVwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgYFwidXNlIHN0cmljdDtcIlxcbnJldHVybiAke2ZibFtqXVtcInNvbHV0aW9uX2NvZGVcIl19O2AsXG4gICAgICAgICAgICAgICAgICAgICkoZ2l2ZW4sIGdpdmVuX2Fycik7XG4gICAgICAgICAgICAgICAgICAgIC8vIElmIHN0dWRlbnQncyBhbnN3ZXIgaXMgZXF1YWwgdG8gdGhpcyBpdGVtLCB0aGVuIGFwcGVuZCB0aGlzIGl0ZW0ncyBmZWVkYmFjay5cbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzX2VxdWFsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5RmVlZC5wdXNoKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGVvZiBpc19lcXVhbCA9PT0gXCJzdHJpbmdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IGlzX2VxdWFsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogZmJsW2pdW1wiZmVlZGJhY2tcIl0sXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAvLyBVbmRlZmluZWQgbWV0aG9kIG9mIHRlc3RpbmcuXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuYXNzZXJ0KFwibnVtYmVyXCIgaW4gZmJsW2pdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFRoZSBhbnN3ZXIgaXMgY29ycmVjdCBpZiBpdCBtYXRjaGVkIHRoZSBmaXJzdCBlbGVtZW50IGluIHRoZSBhcnJheS4gQSBzcGVjaWFsIGNhc2U6IGlmIG9ubHkgb25lIGFuc3dlciBpcyBwcm92aWRlZCwgY291bnQgaXQgd3Jvbmc7IHRoaXMgaXMgYSBtaXNmb3JtZWQgcHJvYmxlbS5cbiAgICAgICAgICAgIGNvbnN0IGlzX2NvcnJlY3QgPSBqID09PSAwICYmIGZibC5sZW5ndGggPiAxO1xuICAgICAgICAgICAgaXNDb3JyZWN0QXJyYXkucHVzaChpc19jb3JyZWN0KTtcbiAgICAgICAgICAgIGlmICghaXNfY29ycmVjdCkge1xuICAgICAgICAgICAgICAgIGNvcnJlY3QgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGlmIChcbiAgICAgICAgZHluX3ZhcnNfZXZhbCAmJlxuICAgICAgICB0eXBlb2YgZHluX3ZhcnNfZXZhbC5hZnRlckNoZWNrQW5zd2VycyA9PT0gXCJmdW5jdGlvblwiXG4gICAgKSB7XG4gICAgICAgIGNvbnN0IFtuYW1lZEJsYW5rVmFsdWVzLCBnaXZlbl9hcnJfY29udmVydGVkXSA9IHBhcnNlQW5zd2VycyhcbiAgICAgICAgICAgIGJsYW5rTmFtZXNEaWN0LFxuICAgICAgICAgICAgZ2l2ZW5fYXJyLFxuICAgICAgICAgICAgZHluX3ZhcnNfZXZhbCxcbiAgICAgICAgKTtcbiAgICAgICAgY29uc3QgZHZlX2JsYW5rcyA9IE9iamVjdC5hc3NpZ24oe30sIGR5bl92YXJzX2V2YWwsIG5hbWVkQmxhbmtWYWx1ZXMpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgZHluX3ZhcnNfZXZhbC5hZnRlckNoZWNrQW5zd2VycyhkdmVfYmxhbmtzLCBnaXZlbl9hcnJfY29udmVydGVkKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICBjb25zb2xlLmFzc2VydChmYWxzZSwgXCJFcnJvciBjYWxsaW5nIGFmdGVyQ2hlY2tBbnN3ZXJzXCIpO1xuICAgICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcGVyY2VudCA9XG4gICAgICAgIGlzQ29ycmVjdEFycmF5LmZpbHRlcihCb29sZWFuKS5sZW5ndGggLyBpc0NvcnJlY3RBcnJheS5sZW5ndGg7XG4gICAgcmV0dXJuIFtkaXNwbGF5RmVlZCwgY29ycmVjdCwgaXNDb3JyZWN0QXJyYXksIHBlcmNlbnRdO1xufVxuXG4vLyBVc2UgdGhlIHByb3ZpZGVkIHBhcnNlcnMgdG8gY29udmVydCBhIHN0dWRlbnQncyBhbnN3ZXJzIChhcyBzdHJpbmdzKSB0byB0aGUgdHlwZSBwcm9kdWNlZCBieSB0aGUgcGFyc2VyIGZvciBlYWNoIGJsYW5rLlxuZnVuY3Rpb24gcGFyc2VBbnN3ZXJzKFxuICAgIC8vIFNlZSBibGFua05hbWVzRGljdF8uXG4gICAgYmxhbmtOYW1lc0RpY3QsXG4gICAgLy8gU2VlIGdpdmVuX2Fycl8uXG4gICAgZ2l2ZW5fYXJyLFxuICAgIC8vIFNlZSBgZHluX3ZhcnNfZXZhbGAuXG4gICAgZHluX3ZhcnNfZXZhbCxcbikge1xuICAgIC8vIFByb3ZpZGUgYSBkaWN0IG9mIHtibGFua19uYW1lLCBjb252ZXJ0ZXJfYW5zd2VyX3ZhbHVlfS5cbiAgICBjb25zdCBuYW1lZEJsYW5rVmFsdWVzID0gZ2V0TmFtZWRCbGFua1ZhbHVlcyhcbiAgICAgICAgZ2l2ZW5fYXJyLFxuICAgICAgICBibGFua05hbWVzRGljdCxcbiAgICAgICAgZHluX3ZhcnNfZXZhbCxcbiAgICApO1xuICAgIC8vIEludmVydCBibGFua05hbWVkRGljdDogY29tcHV0ZSBhbiBhcnJheSBvZiBbYmxhbmtfMF9uYW1lLCAuLi5dLiBOb3RlIHRoYXQgdGhlIGFycmF5IG1heSBiZSBzcGFyc2U6IGl0IG9ubHkgY29udGFpbnMgdmFsdWVzIGZvciBuYW1lZCBibGFua3MuXG4gICAgY29uc3QgZ2l2ZW5fYXJyX25hbWVzID0gW107XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoYmxhbmtOYW1lc0RpY3QpKSB7XG4gICAgICAgIGdpdmVuX2Fycl9uYW1lc1t2XSA9IGs7XG4gICAgfVxuICAgIC8vIENvbXB1dGUgYW4gYXJyYXkgb2YgW2NvbnZlcnRlZF9ibGFua18wX3ZhbCwgLi4uXS4gTm90ZSB0aGF0IHRoaXMgcmUtY29udmVydHMgYWxsIHRoZSB2YWx1ZXMsIHJhdGhlciB0aGFuIChwb3NzaWJseSBkZWVwKSBjb3B5aW5nIHRoZSB2YWx1ZXMgZnJvbSBhbHJlYWR5LWNvbnZlcnRlZCBuYW1lZCBibGFua3MuXG4gICAgY29uc3QgZ2l2ZW5fYXJyX2NvbnZlcnRlZCA9IGdpdmVuX2Fyci5tYXAoKHZhbHVlLCBpbmRleCkgPT5cbiAgICAgICAgdHlwZV9jb252ZXJ0KGdpdmVuX2Fycl9uYW1lc1tpbmRleF0sIHZhbHVlLCBpbmRleCwgZHluX3ZhcnNfZXZhbCksXG4gICAgKTtcblxuICAgIHJldHVybiBbbmFtZWRCbGFua1ZhbHVlcywgZ2l2ZW5fYXJyX2NvbnZlcnRlZF07XG59XG5cbi8vIFJlbmRlciB0aGUgZmVlZGJhY2sgZm9yIGEgZHluYW1pYyBwcm9ibGVtLlxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlckR5bmFtaWNGZWVkYmFjayhcbiAgICAvLyBTZWUgYmxhbmtOYW1lc0RpY3RfLlxuICAgIGJsYW5rTmFtZXNEaWN0LFxuICAgIC8vIFNlZSBnaXZlbl9hcnJfLlxuICAgIGdpdmVuX2FycixcbiAgICAvLyBUaGUgaW5kZXggb2YgdGhpcyBibGFuayBpbiBnaXZlbl9hcnJfLlxuICAgIGluZGV4LFxuICAgIC8vIFRoZSBmZWVkYmFjayBmb3IgdGhpcyBibGFuaywgY29udGFpbmluZyBhIHRlbXBsYXRlIHRvIGJlIHJlbmRlcmVkLlxuICAgIGRpc3BsYXlGZWVkX2ksXG4gICAgLy8gU2VlIGR5bl92YXJzX2V2YWxfLlxuICAgIGR5bl92YXJzX2V2YWwsXG4pIHtcbiAgICAvLyBVc2UgdGhlIGFuc3dlciwgYW4gYXJyYXkgb2YgYWxsIGFuc3dlcnMsIHRoZSB2YWx1ZSBvZiBhbGwgbmFtZWQgYmxhbmtzLCBhbmQgYWxsIHNvbHV0aW9uIHZhcmlhYmxlcyBmb3IgdGhlIHRlbXBsYXRlLlxuICAgIGNvbnN0IG5hbWVkQmxhbmtWYWx1ZXMgPSBnZXROYW1lZEJsYW5rVmFsdWVzKFxuICAgICAgICBnaXZlbl9hcnIsXG4gICAgICAgIGJsYW5rTmFtZXNEaWN0LFxuICAgICAgICBkeW5fdmFyc19ldmFsLFxuICAgICk7XG4gICAgY29uc3Qgc29sX3ZhcnNfcGx1cyA9IE9iamVjdC5hc3NpZ24oXG4gICAgICAgIHtcbiAgICAgICAgICAgIGFuczogZ2l2ZW5fYXJyW2luZGV4XSxcbiAgICAgICAgICAgIGFuc19hcnJheTogZ2l2ZW5fYXJyLFxuICAgICAgICB9LFxuICAgICAgICBkeW5fdmFyc19ldmFsLFxuICAgICAgICBuYW1lZEJsYW5rVmFsdWVzLFxuICAgICk7XG4gICAgdHJ5IHtcbiAgICAgICAgZGlzcGxheUZlZWRfaSA9IHJlbmRlcl9odG1sKGRpc3BsYXlGZWVkX2ksIHNvbF92YXJzX3BsdXMpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmFzc2VydChmYWxzZSwgYEVycm9yIGV2YWx1YXRpbmcgZmVlZGJhY2sgaW5kZXggJHtpbmRleH0uYCk7XG4gICAgICAgIHRocm93IGVycjtcbiAgICB9XG5cbiAgICByZXR1cm4gZGlzcGxheUZlZWRfaTtcbn1cblxuLy8gVXRpbGl0aWVzXG4vLyAtLS0tLS0tLS1cbi8vIEZvciBlYWNoIG5hbWVkIGJsYW5rLCBnZXQgdGhlIHZhbHVlIGZvciB0aGUgYmxhbms6IHRoZSB2YWx1ZSBvZiBlYWNoIGBgYmxhbmtOYW1lYGAgZ2l2ZXMgdGhlIGluZGV4IG9mIHRoZSBibGFuayBmb3IgdGhhdCBuYW1lLlxuZnVuY3Rpb24gZ2V0TmFtZWRCbGFua1ZhbHVlcyhnaXZlbl9hcnIsIGJsYW5rTmFtZXNEaWN0LCBkeW5fdmFyc19ldmFsKSB7XG4gICAgY29uc3QgbmFtZWRCbGFua1ZhbHVlcyA9IHt9O1xuICAgIGZvciAoY29uc3QgW2JsYW5rX25hbWUsIGJsYW5rX2luZGV4XSBvZiBPYmplY3QuZW50cmllcyhibGFua05hbWVzRGljdCkpIHtcbiAgICAgICAgbmFtZWRCbGFua1ZhbHVlc1tibGFua19uYW1lXSA9IHR5cGVfY29udmVydChcbiAgICAgICAgICAgIGJsYW5rX25hbWUsXG4gICAgICAgICAgICBnaXZlbl9hcnJbYmxhbmtfaW5kZXhdLFxuICAgICAgICAgICAgYmxhbmtfaW5kZXgsXG4gICAgICAgICAgICBkeW5fdmFyc19ldmFsLFxuICAgICAgICApO1xuICAgIH1cbiAgICByZXR1cm4gbmFtZWRCbGFua1ZhbHVlcztcbn1cblxuLy8gQ29udmVydCBhIHZhbHVlIGdpdmVuIGl0cyB0eXBlLlxuZnVuY3Rpb24gdHlwZV9jb252ZXJ0KG5hbWUsIHZhbHVlLCBpbmRleCwgZHluX3ZhcnNfZXZhbCkge1xuICAgIC8vIFRoZSBjb252ZXJ0ZXIgY2FuIGJlIGRlZmluZWQgYnkgaW5kZXgsIG5hbWUsIG9yIGJ5IGEgc2luZ2xlIHZhbHVlICh3aGljaCBhcHBsaWVzIHRvIGFsbCBibGFua3MpLiBJZiBub3QgcHJvdmlkZWQsIGp1c3QgcGFzcyB0aGUgZGF0YSB0aHJvdWdoLlxuICAgIGNvbnN0IHR5cGVzID0gZHluX3ZhcnNfZXZhbC50eXBlcyB8fCBwYXNzX3Rocm91Z2g7XG4gICAgY29uc3QgY29udmVydGVyID0gdHlwZXNbbmFtZV0gfHwgdHlwZXNbaW5kZXhdIHx8IHR5cGVzO1xuICAgIC8vIEVTNSBoYWNrOiBpdCBkb2Vzbid0IHN1cHBvcnQgYmluYXJ5IHZhbHVlcywgYW5kIGpzMnB5IGRvZXNuJ3QgYWxsb3cgbWUgdG8gb3ZlcnJpZGUgdGhlIGBgTnVtYmVyYGAgY2xhc3MuIFNvLCBkZWZpbmUgdGhlIHdvcmthcm91bmQgY2xhc3MgYGBOdW1iZXJfYGAgYW5kIHVzZSBpdCBpZiBhdmFpbGFibGUuXG4gICAgaWYgKGNvbnZlcnRlciA9PT0gTnVtYmVyICYmIHR5cGVvZiBOdW1iZXJfICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgIGNvbnZlcnRlciA9IE51bWJlcl87XG4gICAgfVxuXG4gICAgLy8gUmV0dXJuIHRoZSBjb252ZXJ0ZWQgdHlwZS4gSWYgdGhlIGNvbnZlcnRlciByYWlzZXMgYSBUeXBlRXJyb3IsIHJldHVybiB0aGF0OyBpdCB3aWxsIGJlIGRpc3BsYXllZCB0byB0aGUgdXNlciwgc2luY2Ugd2UgYXNzdW1lIHR5cGUgZXJyb3JzIGFyZSBhIHdheSBmb3IgdGhlIHBhcnNlciB0byBleHBsYWluIHRvIHRoZSB1c2VyIHdoeSB0aGUgcGFyc2UgZmFpbGVkLiBGb3IgYWxsIG90aGVyIGVycm9ycywgcmUtdGhyb3cgaXQgc2luY2Ugc29tZXRoaW5nIHdlbnQgd3JvbmcuXG4gICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIGNvbnZlcnRlcih2YWx1ZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGlmIChlcnIgaW5zdGFuY2VvZiBUeXBlRXJyb3IpIHtcbiAgICAgICAgICAgIHJldHVybiBlcnI7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbi8vIEEgcGFzcy10aHJvdWdoIFwiY29udmVydGVyXCIuXG5mdW5jdGlvbiBwYXNzX3Rocm91Z2godmFsKSB7XG4gICAgcmV0dXJuIHZhbDtcbn1cbiIsIi8vICoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG4vLyB8ZG9jbmFtZXwgLS0gZmlsbC1pbi10aGUtYmxhbmsgY2xpZW50LXNpZGUgY29kZVxuLy8gKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcbi8vIFRoaXMgZmlsZSBjb250YWlucyB0aGUgSlMgZm9yIHRoZSBSdW5lc3RvbmUgZmlsbGludGhlYmxhbmsgY29tcG9uZW50LiBJdCB3YXMgY3JlYXRlZCBCeSBJc2FpYWggTWF5ZXJjaGFrIGFuZCBLaXJieSBPbHNvbiwgNi80LzE1IHRoZW4gcmV2aXNlZCBieSBCcmFkIE1pbGxlciwgMi83LzIwLlxuLy9cbi8vIERhdGEgc3RvcmFnZSBub3Rlc1xuLy8gPT09PT09PT09PT09PT09PT09XG4vL1xuLy8gSW5pdGlhbCBwcm9ibGVtIHJlc3RvcmVcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4vLyBJbiB0aGUgY29uc3RydWN0b3IsIHRoaXMgY29kZSAodGhlIGNsaWVudCkgcmVzdG9yZXMgdGhlIHByb2JsZW0gYnkgY2FsbGluZyBgYGNoZWNrU2VydmVyYGAuIFRvIGRvIHNvLCBlaXRoZXIgdGhlIHNlcnZlciBzZW5kcyBvciBsb2NhbCBzdG9yYWdlIGhhczpcbi8vXG4vLyAtICAgIHNlZWQgKHVzZWQgb25seSBmb3IgZHluYW1pYyBwcm9ibGVtcylcbi8vIC0gICAgYW5zd2VyXG4vLyAtICAgIGRpc3BsYXlGZWVkIChzZXJ2ZXItc2lkZSBncmFkaW5nIG9ubHk7IG90aGVyd2lzZSwgdGhpcyBpcyBnZW5lcmF0ZWQgbG9jYWxseSBieSBjbGllbnQgY29kZSlcbi8vIC0gICAgY29ycmVjdCAoU1NHKVxuLy8gLSAgICBpc0NvcnJlY3RBcnJheSAoU1NHKVxuLy8gLSAgICBwcm9ibGVtSHRtbCAoU1NHIHdpdGggZHluYW1pYyBwcm9ibGVtcyBvbmx5KVxuLy9cbi8vIElmIGFueSBvZiB0aGUgYW5zd2VycyBhcmUgY29ycmVjdCwgdGhlbiB0aGUgY2xpZW50IHNob3dzIGZlZWRiYWNrLiBUaGlzIGlzIGltcGxlbWVudGVkIGluIHJlc3RvcmVBbnN3ZXJzXy5cbi8vXG4vLyBHcmFkaW5nXG4vLyAtLS0tLS0tXG4vLyBXaGVuIHRoZSB1c2VyIHByZXNzZXMgdGhlIFwiQ2hlY2sgbWVcIiBidXR0b24sIHRoZSBsb2dDdXJyZW50QW5zd2VyXyBmdW5jdGlvbjpcbi8vXG4vLyAtICAgIFNhdmVzIHRoZSBmb2xsb3dpbmcgdG8gbG9jYWwgc3RvcmFnZTpcbi8vXG4vLyAgICAgIC0gICBzZWVkXG4vLyAgICAgIC0gICBhbnN3ZXJcbi8vICAgICAgLSAgIHRpbWVzdGFtcFxuLy8gICAgICAtICAgcHJvYmxlbUh0bWxcbi8vXG4vLyAgICAgIE5vdGUgdGhhdCB0aGVyZSdzIG5vIHBvaW50IGluIHNhdmluZyBkaXNwbGF5RmVlZCwgY29ycmVjdCwgb3IgaXNDb3JyZWN0QXJyYXksIHNpbmNlIHRoZXNlIHZhbHVlcyBhcHBsaWVkIHRvIHRoZSBwcmV2aW91cyBhbnN3ZXIsIG5vdCB0aGUgbmV3IGFuc3dlciBqdXN0IHN1Ym1pdHRlZC5cbi8vXG4vLyAtICAgIFNlbmRzIHRoZSBmb2xsb3dpbmcgdG8gdGhlIHNlcnZlcjsgc3RvcCBhZnRlciB0aGlzIGZvciBjbGllbnQtc2lkZSBncmFkaW5nOlxuLy9cbi8vICAgICAgLSAgIHNlZWQgKGlnbm9yZWQgZm9yIHNlcnZlci1zaWRlIGdyYWRpbmcpXG4vLyAgICAgIC0gICBhbnN3ZXJcbi8vICAgICAgLSAgIGNvcnJlY3QgKGlnbm9yZWQgZm9yIFNTRylcbi8vICAgICAgLSAgIHBlcmNlbnQgKGlnbm9yZWQgZm9yIFNTRylcbi8vXG4vLyAtICAgIFJlY2VpdmVzIHRoZSBmb2xsb3dpbmcgZnJvbSB0aGUgc2VydmVyOlxuLy9cbi8vICAgICAgLSAgIHRpbWVzdGFtcFxuLy8gICAgICAtICAgZGlzcGxheUZlZWRcbi8vICAgICAgLSAgIGNvcnJlY3Rcbi8vICAgICAgLSAgIGlzQ29ycmVjdEFycmF5XG4vL1xuLy8gLSAgICBTYXZlcyB0aGUgZm9sbG93aW5nIHRvIGxvY2FsIHN0b3JhZ2U6XG4vL1xuLy8gICAgICAtICAgc2VlZFxuLy8gICAgICAtICAgYW5zd2VyXG4vLyAgICAgIC0gICB0aW1lc3RhbXBcbi8vICAgICAgLSAgIGRpc3BsYXlGZWVkIChTU0cgb25seSlcbi8vICAgICAgLSAgIGNvcnJlY3QgKFNTRyBvbmx5KVxuLy8gICAgICAtICAgaXNDb3JyZWN0QXJyYXkgKFNTRyBvbmx5KVxuLy8gICAgICAtICAgcHJvYmxlbUh0bWxcbi8vXG4vLyBSYW5kb21pemVcbi8vIC0tLS0tLS0tLVxuLy8gV2hlbiB0aGUgdXNlciBwcmVzc2VzIHRoZSBcIlJhbmRvbWl6ZVwiIGJ1dHRvbiAod2hpY2ggaXMgb25seSBhdmFpbGFibGUgZm9yIGR5bmFtaWMgcHJvYmxlbXMpLCB0aGUgcmFuZG9taXplXyBmdW5jdGlvbjpcbi8vXG4vLyAtICAgIEZvciB0aGUgY2xpZW50LXNpZGUgY2FzZSwgc2V0cyB0aGUgc2VlZCB0byBhIG5ldywgcmFuZG9tIHZhbHVlLiBGb3IgdGhlIHNlcnZlci1zaWRlIGNhc2UsIHJlcXVlc3RzIGEgbmV3IHNlZWQgYW5kIHByb2JsZW1IdG1sIGZyb20gdGhlIHNlcnZlci5cbi8vIC0gICAgU2V0cyB0aGUgYW5zd2VyIHRvIGFuIGFycmF5IG9mIGVtcHR5IHN0cmluZ3MuXG4vLyAtICAgIFNhdmVzIHRoZSB1c3VhbCBsb2NhbCBkYXRhLlxuXG5cInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9ydW5lc3RvbmViYXNlLmpzXCI7XG5pbXBvcnQgeyB0IH0gZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9yc2kxOG4uanNcIjtcbmltcG9ydCB7XG4gICAgcmVuZGVyRHluYW1pY0NvbnRlbnQsXG4gICAgY2hlY2tBbnN3ZXJzQ29yZSxcbiAgICByZW5kZXJEeW5hbWljRmVlZGJhY2ssXG59IGZyb20gXCIuL2ZpdGItdXRpbHMuanNcIjtcbmltcG9ydCBcIi4vZml0Yi1pMThuLmVuLmpzXCI7XG5pbXBvcnQgXCIuL2ZpdGItaTE4bi5wdC1ici5qc1wiO1xuaW1wb3J0IFwiLi9maXRiLWkxOG4uc3ItQ3lybC5qc1wiO1xuaW1wb3J0IFwiLi4vY3NzL2ZpdGIuY3NzXCI7XG5cbi8vIE9iamVjdCBjb250YWluaW5nIGFsbCBpbnN0YW5jZXMgb2YgRklUQiB0aGF0IGFyZW4ndCBhIGNoaWxkIG9mIGEgdGltZWQgYXNzZXNzbWVudC5cbmV4cG9ydCB2YXIgRklUQkxpc3QgPSB7fTtcblxuLy8gRklUQiBjb25zdHJ1Y3RvclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRklUQiBleHRlbmRzIFJ1bmVzdG9uZUJhc2Uge1xuICAgIGNvbnN0cnVjdG9yKG9wdHMpIHtcbiAgICAgICAgc3VwZXIob3B0cyk7XG4gICAgICAgIHZhciBvcmlnID0gb3B0cy5vcmlnOyAvLyBlbnRpcmUgPHA+IGVsZW1lbnRcbiAgICAgICAgdGhpcy51c2VSdW5lc3RvbmVTZXJ2aWNlcyA9IG9wdHMudXNlUnVuZXN0b25lU2VydmljZXM7XG4gICAgICAgIHRoaXMub3JpZ0VsZW0gPSBvcmlnO1xuICAgICAgICB0aGlzLmRpdmlkID0gb3JpZy5pZDtcbiAgICAgICAgdGhpcy5jb3JyZWN0ID0gbnVsbDtcbiAgICAgICAgLy8gU2VlIGNvbW1lbnRzIGluIGZpdGIucHkgZm9yIHRoZSBmb3JtYXQgb2YgYGBmZWVkYmFja0FycmF5YGAgKHdoaWNoIGlzIGlkZW50aWNhbCBpbiBib3RoIGZpbGVzKS5cbiAgICAgICAgLy9cbiAgICAgICAgLy8gRmluZCB0aGUgc2NyaXB0IHRhZyBjb250YWluaW5nIEpTT04gYW5kIHBhcnNlIGl0LiBTZWUgYFNPIDxodHRwczovL3N0YWNrb3ZlcmZsb3cuY29tL3F1ZXN0aW9ucy85MzIwNDI3L2Jlc3QtcHJhY3RpY2UtZm9yLWVtYmVkZGluZy1hcmJpdHJhcnktanNvbi1pbi10aGUtZG9tPmBfXy4gSWYgdGhpcyB0YWcgZG9lc24ndCBleGlzdCwgdGhlbiBubyBmZWVkYmFjayBpcyBhdmFpbGFibGU7IHNlcnZlci1zaWRlIGdyYWRpbmcgd2lsbCBiZSBwZXJmb3JtZWQuXG4gICAgICAgIC8vXG4gICAgICAgIC8vIEEgZGVzdHJ1Y3R1cmluZyBhc3NpZ25tZW50IHdvdWxkIGJlIHBlcmZlY3QsIGJ1dCB0aGV5IGRvbid0IHdvcmsgd2l0aCBgYHRoaXMuYmxhaGBgIGFuZCBgYHdpdGhgYCBzdGF0ZW1lbnRzIGFyZW4ndCBzdXBwb3J0ZWQgaW4gc3RyaWN0IG1vZGUuXG4gICAgICAgIGNvbnN0IGpzb25fZWxlbWVudCA9IHRoaXMuc2NyaXB0U2VsZWN0b3IodGhpcy5vcmlnRWxlbSk7XG4gICAgICAgIGNvbnN0IGRpY3RfID0gSlNPTi5wYXJzZShqc29uX2VsZW1lbnQudGV4dENvbnRlbnQpO1xuICAgICAgICBqc29uX2VsZW1lbnQucmVtb3ZlKCk7XG4gICAgICAgIC8vIENoZWNrIGZvciBvbGRlciB2ZXJzaW9ucyB0aGF0IGhhdmUgcmF3IGh0bWwgY29udGVudC5cbiAgICAgICAgaWYgKGRpY3RfLnByb2JsZW1IdG1sICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIC8vIGlmIGRpY3RfLnByb2JsZW1IdG1sIHN0YXJ0cyB3aXRoICZsdDsgdGhlbiB1bmVzY2FwZSBpdCB0aGlzIGhhcHBlbnMgZm9yIHByZXZpZXdzXG4gICAgICAgICAgICAvLyB3aGVuIHRoZSBwcm9ibGVtIGNvbWVzIGZyb20gdGhlIERCXG4gICAgICAgICAgICBpZiAoZGljdF8ucHJvYmxlbUh0bWwuc3RhcnRzV2l0aChcIiZsdDtcIikpIHtcbiAgICAgICAgICAgICAgICBkaWN0Xy5wcm9ibGVtSHRtbCA9IGRpY3RfLnByb2JsZW1IdG1sXG4gICAgICAgICAgICAgICAgICAgIC5yZXBsYWNlKC8mbHQ7L2csIFwiPFwiKVxuICAgICAgICAgICAgICAgICAgICAucmVwbGFjZSgvJmd0Oy9nLCBcIj5cIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoZUJvb2tDb25maWcudXNlUnVuZXN0b25lU2VydmljZXMpIHtcbiAgICAgICAgICAgICAgICBkaWN0Xy5wcm9ibGVtSHRtbCA9IGRpY3RfLnByb2JsZW1IdG1sLnJlcGxhY2UoXG4gICAgICAgICAgICAgICAgICAgIC9zcmM9XCJleHRlcm5hbC9nLFxuICAgICAgICAgICAgICAgICAgICAnc3JjPVwiJyArXG4gICAgICAgICAgICAgICAgICAgICAgICBgL25zL2Jvb2tzL3B1Ymxpc2hlZC8ke2VCb29rQ29uZmlnLmJhc2Vjb3Vyc2V9YCArXG4gICAgICAgICAgICAgICAgICAgICAgICBcIi9leHRlcm5hbFwiLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMucHJvYmxlbUh0bWwgPSBkaWN0Xy5wcm9ibGVtSHRtbDtcbiAgICAgICAgICAgIHRoaXMuZHluX3ZhcnMgPSBkaWN0Xy5keW5fdmFycztcbiAgICAgICAgICAgIHRoaXMuYmxhbmtOYW1lcyA9IGRpY3RfLmJsYW5rTmFtZXM7XG4gICAgICAgICAgICB0aGlzLmZlZWRiYWNrQXJyYXkgPSBkaWN0Xy5mZWVkYmFja0FycmF5O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5wcm9ibGVtSHRtbCA9IHRoaXMub3JpZ0VsZW0uaW5uZXJIVE1MO1xuICAgICAgICAgICAgdGhpcy5mZWVkYmFja0FycmF5ID0gZGljdF87XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmNyZWF0ZUZJVEJFbGVtZW50KCk7XG4gICAgICAgIHRoaXMuc2V0dXBCbGFua3MoKTtcbiAgICAgICAgdGhpcy5jYXB0aW9uID0gXCJGaWxsIGluIHRoZSBCbGFua1wiO1xuICAgICAgICB0aGlzLmFkZENhcHRpb24oXCJydW5lc3RvbmVcIik7XG4gICAgICAgIHRoaXMuc2V0R3JvdXBMYWJlbCgpO1xuXG4gICAgICAgIC8vIERlZmluZSBhIHByb21pc2Ugd2hpY2ggaW1wb3J0cyBhbnkgbGlicmFyaWVzIG5lZWRlZCBieSBkeW5hbWljIHByb2JsZW1zLlxuICAgICAgICB0aGlzLmR5bl9pbXBvcnRzID0ge307XG4gICAgICAgIGxldCBpbXBvcnRzX3Byb21pc2UgPSBQcm9taXNlLnJlc29sdmUoKTtcbiAgICAgICAgaWYgKGRpY3RfLmR5bl9pbXBvcnRzICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIC8vIENvbGxlY3QgYWxsIGltcG9ydCBwcm9taXNlcy5cbiAgICAgICAgICAgIGxldCBpbXBvcnRfcHJvbWlzZXMgPSBbXTtcbiAgICAgICAgICAgIGZvciAoY29uc3QgaW1wb3J0XyBvZiBkaWN0Xy5keW5faW1wb3J0cykge1xuICAgICAgICAgICAgICAgIHN3aXRjaCAoaW1wb3J0Xykge1xuICAgICAgICAgICAgICAgICAgICAvLyBGb3IgaW1wb3J0cyBrbm93biBhdCB3ZWJwYWNrIGJ1aWxkLCBicmluZyB0aGVzZSBpbi5cbiAgICAgICAgICAgICAgICAgICAgY2FzZSBcIkJUTVwiOlxuICAgICAgICAgICAgICAgICAgICAgICAgaW1wb3J0X3Byb21pc2VzLnB1c2goXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1wb3J0KFwiYnRtLWV4cHJlc3Npb25zL3NyYy9CVE1fcm9vdC5qc1wiKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgLy8gQWxsb3cgZm9yIGxvY2FsIGltcG9ydHMsIHVzdWFsbHkgZnJvbSBwcm9ibGVtcyBkZWZpbmVkIG91dHNpZGUgdGhlIFJ1bmVzdG9uZSBDb21wb25lbnRzLlxuICAgICAgICAgICAgICAgICAgICAvLyBSZWxhdGl2ZSBVUkwgc2hvdWxkIGJlIHJlbGF0aXZlIHRvIGRvY3VtZW50IGJhc2UsIG5vdCB0aGlzIGxpYnJhcnlcbiAgICAgICAgICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGFic29sdXRlVXJsID0gbmV3IFVSTChpbXBvcnRfLCBkb2N1bWVudC5iYXNlVVJJKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5ocmVmO1xuICAgICAgICAgICAgICAgICAgICAgICAgaW1wb3J0X3Byb21pc2VzLnB1c2goXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1wb3J0KC8qIHdlYnBhY2tJZ25vcmU6IHRydWUgKi8gYWJzb2x1dGVVcmwpLFxuICAgICAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gQ29tYmluZSB0aGUgcmVzdWx0aW5nIG1vZHVsZSBuYW1lc3BhY2Ugb2JqZWN0cyB3aGVuIHRoZXNlIHByb21pc2VzIHJlc29sdmUuXG4gICAgICAgICAgICBpbXBvcnRzX3Byb21pc2UgPSBQcm9taXNlLmFsbChpbXBvcnRfcHJvbWlzZXMpXG4gICAgICAgICAgICAgICAgLnRoZW4oXG4gICAgICAgICAgICAgICAgICAgIChtb2R1bGVfbmFtZXNwYWNlX2FycikgPT5cbiAgICAgICAgICAgICAgICAgICAgICAgICh0aGlzLmR5bl9pbXBvcnRzID0gT2JqZWN0LmFzc2lnbihcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7fSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5tb2R1bGVfbmFtZXNwYWNlX2FycixcbiAgICAgICAgICAgICAgICAgICAgICAgICkpLFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBgRmFpbGVkIGR5bmFtaWMgaW1wb3J0OiAke2Vycn0uYDtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJlc29sdmUgdGhlc2UgcHJvbWlzZXMuXG4gICAgICAgIGltcG9ydHNfcHJvbWlzZS50aGVuKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuY2hlY2tTZXJ2ZXIoXCJmaWxsYlwiLCBmYWxzZSkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgLy8gT25lIG9wdGlvbiBmb3IgYSBkeW5hbWljIHByb2JsZW0gaXMgdG8gcHJvZHVjZSBhIHN0YXRpYyBwcm9ibGVtIGJ5IHByb3ZpZGluZyBhIGZpeGVkIHNlZWQgdmFsdWUuIFRoaXMgaXMgdHlwaWNhbGx5IHVzZWQgd2hlbiB0aGUgZ29hbCBpcyB0byByZW5kZXIgdGhlIHByb2JsZW0gYXMgYW4gaW1hZ2UgZm9yIGluY2x1c2lvbiBpbiBzdGF0aWMgY29udGVudCAoYSBQREYsIGV0Yy4pLiBUbyBzdXBwb3J0IHRoaXMsIGNvbnNpZGVyIHRoZSBmb2xsb3dpbmcgY2FzZXM6XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICAvLy8gQ2FzZSAgSGFzIHN0YXRpYyBzZWVkPyAgSXMgYSBjbGllbnQtc2lkZSwgZHluYW1pYyBwcm9ibGVtPyAgSGFzIGxvY2FsIHNlZWQ/ICBSZXN1bHRcbiAgICAgICAgICAgICAgICAvLy8gMCAgICAgTm8gICAgICAgICAgICAgICAgTm8gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgWCAgICAgICAgICAgICAgICBObyBhY3Rpb24gbmVlZGVkLlxuICAgICAgICAgICAgICAgIC8vLyAxICAgICBObyAgICAgICAgICAgICAgICBZZXMgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBObyAgICAgICAgICAgICAgIHRoaXMucmFuZG9taXplKCkuXG4gICAgICAgICAgICAgICAgLy8vIDIgICAgIE5vICAgICAgICAgICAgICAgIFllcyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFllcyAgICAgICAgICAgICAgTm8gYWN0aW9uIG5lZWRlZCAtLSBwcm9ibGVtIGFscmVhZHkgcmVzdG9yZWQgZnJvbSBsb2NhbCBzdG9yYWdlLlxuICAgICAgICAgICAgICAgIC8vLyAzICAgICBZZXMgICAgICAgICAgICAgICBObyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBYICAgICAgICAgICAgICAgIFdhcm5pbmc6IHNlZWQgaWdub3JlZC5cbiAgICAgICAgICAgICAgICAvLy8gNCAgICAgWWVzICAgICAgICAgICAgICAgWWVzICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgTm8gICAgICAgICAgICAgICBBc3NpZ24gc2VlZDsgdGhpcy5yZW5kZXJEeW5hbWljQ29udGVudCgpLlxuICAgICAgICAgICAgICAgIC8vLyA1ICAgICBZZXMgICAgICAgICAgICAgICBZZXMgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBZZXMgICAgICAgICAgICAgIElmIHNlZWRzIGRpZmZlciwgaXNzdWUgd2FybmluZy4gTm8gYWRkaXRpb25hbCBhY3Rpb24gbmVlZGVkIC0tIHByb2JsZW0gYWxyZWFkeSByZXN0b3JlZCBmcm9tIGxvY2FsIHN0b3JhZ2UuXG5cbiAgICAgICAgICAgICAgICBjb25zdCBoYXNfc3RhdGljX3NlZWQgPSBkaWN0Xy5zdGF0aWNfc2VlZCAhPT0gdW5kZWZpbmVkO1xuICAgICAgICAgICAgICAgIGNvbnN0IGlzX2NsaWVudF9keW5hbWljID0gdHlwZW9mIHRoaXMuZHluX3ZhcnMgPT09IFwic3RyaW5nXCI7XG4gICAgICAgICAgICAgICAgY29uc3QgaGFzX2xvY2FsX3NlZWQgPSB0aGlzLnNlZWQgIT09IHVuZGVmaW5lZDtcblxuICAgICAgICAgICAgICAgIC8vIENhc2UgMVxuICAgICAgICAgICAgICAgIGlmICghaGFzX3N0YXRpY19zZWVkICYmIGlzX2NsaWVudF9keW5hbWljICYmICFoYXNfbG9jYWxfc2VlZCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnJhbmRvbWl6ZSgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAvLyBDYXNlIDNcbiAgICAgICAgICAgICAgICBlbHNlIGlmIChoYXNfc3RhdGljX3NlZWQgJiYgIWlzX2NsaWVudF9keW5hbWljKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuYXNzZXJ0KFxuICAgICAgICAgICAgICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICBcIldhcm5pbmc6IHRoZSBwcm92aWRlZCBzdGF0aWMgc2VlZCB3YXMgaWdub3JlZCwgYmVjYXVzZSBpdCBvbmx5IGFmZmVjdHMgY2xpZW50LXNpZGUsIGR5bmFtaWMgcHJvYmxlbXMuXCIsXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8vIENhc2UgNFxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKFxuICAgICAgICAgICAgICAgICAgICBoYXNfc3RhdGljX3NlZWQgJiZcbiAgICAgICAgICAgICAgICAgICAgaXNfY2xpZW50X2R5bmFtaWMgJiZcbiAgICAgICAgICAgICAgICAgICAgIWhhc19sb2NhbF9zZWVkXG4gICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2VlZCA9IGRpY3RfLnN0YXRpY19zZWVkO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlckR5bmFtaWNDb250ZW50KCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8vIENhc2UgNVxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKFxuICAgICAgICAgICAgICAgICAgICBoYXNfc3RhdGljX3NlZWQgJiZcbiAgICAgICAgICAgICAgICAgICAgaXNfY2xpZW50X2R5bmFtaWMgJiZcbiAgICAgICAgICAgICAgICAgICAgaGFzX2xvY2FsX3NlZWQgJiZcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zZWVkICE9PSBkaWN0Xy5zdGF0aWNfc2VlZFxuICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmFzc2VydChcbiAgICAgICAgICAgICAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICAgICAgXCJXYXJuaW5nOiB0aGUgcHJvdmlkZWQgc3RhdGljIHNlZWQgd2FzIG92ZXJyaWRkZW4gYnkgdGhlIHNlZWQgZm91bmQgaW4gbG9jYWwgc3RvcmFnZS5cIixcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLy8gQ2FzZXMgMCBhbmQgMlxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAvLyBObyBhY3Rpb24gbmVlZGVkLlxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgUHJpc20gIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgUHJpc20uaGlnaGxpZ2h0QWxsVW5kZXIodGhpcy5jb250YWluZXJEaXYpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIHRoaXMuaW5kaWNhdGVfY29tcG9uZW50X3JlYWR5KCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMudHlwZXNldFByb21wdCgpO1xuICAgIH1cblxuICAgIC8vIEZpbmQgdGhlIHNjcmlwdCB0YWcgY29udGFpbmluZyBKU09OIGluIGEgZ2l2ZW4gcm9vdCBET00gbm9kZS5cbiAgICBzY3JpcHRTZWxlY3Rvcihyb290X25vZGUpIHtcbiAgICAgICAgcmV0dXJuIHJvb3Rfbm9kZS5xdWVyeVNlbGVjdG9yKGBzY3JpcHRbdHlwZT1cImFwcGxpY2F0aW9uL2pzb25cIl1gKTtcbiAgICB9XG5cbiAgICAvKj09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgICA9PT09ICAgRnVuY3Rpb25zIGdlbmVyYXRpbmcgZmluYWwgSFRNTCAgID09PT1cbiAgICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cbiAgICBjcmVhdGVGSVRCRWxlbWVudCgpIHtcbiAgICAgICAgdGhpcy5yZW5kZXJGSVRCSW5wdXQoKTtcbiAgICAgICAgdGhpcy5yZW5kZXJGSVRCQnV0dG9ucygpO1xuICAgICAgICB0aGlzLnJlbmRlckZJVEJGZWVkYmFja0RpdigpO1xuICAgICAgICAvLyByZXBsYWNlcyB0aGUgaW50ZXJtZWRpYXRlIEhUTUwgZm9yIHRoaXMgY29tcG9uZW50IHdpdGggdGhlIHJlbmRlcmVkIEhUTUwgb2YgdGhpcyBjb21wb25lbnRcbiAgICAgICAgdGhpcy5vcmlnRWxlbS5yZXBsYWNlV2l0aCh0aGlzLmNvbnRhaW5lckRpdik7XG4gICAgfVxuICAgIHJlbmRlckZJVEJJbnB1dCgpIHtcbiAgICAgICAgLy8gVGhlIHRleHQgW2lucHV0XSBlbGVtZW50cyBhcmUgY3JlYXRlZCBieSB0aGUgdGVtcGxhdGUuXG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYuaWQgPSB0aGlzLmRpdmlkO1xuICAgICAgICAvLyBDcmVhdGUgYW5vdGhlciBjb250YWluZXIgd2hpY2ggc3RvcmVzIHRoZSBwcm9ibGVtIGRlc2NyaXB0aW9uLlxuICAgICAgICB0aGlzLmRlc2NyaXB0aW9uRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgdGhpcy5kZXNjcmlwdGlvbkRpdi5jbGFzc0xpc3QuYWRkKFwiZXhlcmNpc2Utc3RhdGVtZW50XCIpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5hcHBlbmRDaGlsZCh0aGlzLmRlc2NyaXB0aW9uRGl2KTtcbiAgICAgICAgLy8gQ29weSB0aGUgb3JpZ2luYWwgZWxlbWVudHMgdG8gdGhlIGNvbnRhaW5lciBob2xkaW5nIHdoYXQgdGhlIHVzZXIgd2lsbCBzZWUgKGNsaWVudC1zaWRlIGdyYWRpbmcgb25seSkuXG4gICAgICAgIGlmICh0aGlzLnByb2JsZW1IdG1sKSB7XG4gICAgICAgICAgICB0aGlzLmRlc2NyaXB0aW9uRGl2LmlubmVySFRNTCA9IHRoaXMucHJvYmxlbUh0bWw7XG4gICAgICAgICAgICAvLyBTYXZlIG9yaWdpbmFsIEhUTUwgKHdpdGggdGVtcGxhdGVzKSB1c2VkIGluIGR5bmFtaWMgcHJvYmxlbXMuXG4gICAgICAgICAgICB0aGlzLmRlc2NyaXB0aW9uRGl2Lm9yaWdJbm5lckhUTUwgPSB0aGlzLnByb2JsZW1IdG1sO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmVuZGVyRklUQkJ1dHRvbnMoKSB7XG4gICAgICAgIC8vIFwic3VibWl0XCIgYnV0dG9uXG4gICAgICAgIHRoaXMuc3VibWl0QnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKTtcbiAgICAgICAgdGhpcy5zdWJtaXRCdXR0b24udGV4dENvbnRlbnQgPSB0KFwibXNnX2ZpdGJfY2hlY2tfbWVcIik7XG4gICAgICAgIHRoaXMuc3VibWl0QnV0dG9uLmNsYXNzTmFtZSA9IFwiYnRuIGJ0bi1zdWNjZXNzXCI7XG4gICAgICAgIHRoaXMuc3VibWl0QnV0dG9uLm5hbWUgPSBcImRvIGFuc3dlclwiO1xuICAgICAgICB0aGlzLnN1Ym1pdEJ1dHRvbi50eXBlID0gXCJidXR0b25cIjtcbiAgICAgICAgdGhpcy5zdWJtaXRCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICAgICAgIFwiY2xpY2tcIixcbiAgICAgICAgICAgIGFzeW5jIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmNoZWNrQ3VycmVudEFuc3dlcigpO1xuICAgICAgICAgICAgICAgIGF3YWl0IHRoaXMubG9nQ3VycmVudEFuc3dlcigpO1xuICAgICAgICAgICAgfS5iaW5kKHRoaXMpLFxuICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuY29udGFpbmVyRGl2LmFwcGVuZENoaWxkKHRoaXMuc3VibWl0QnV0dG9uKTtcblxuICAgICAgICAvLyBcImNvbXBhcmUgbWVcIiBidXR0b25cbiAgICAgICAgaWYgKHRoaXMudXNlUnVuZXN0b25lU2VydmljZXMpIHtcbiAgICAgICAgICAgIHRoaXMuY29tcGFyZUJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gICAgICAgICAgICB0aGlzLmNvbXBhcmVCdXR0b24uY2xhc3NOYW1lID0gXCJidG4gYnRuLWRlZmF1bHRcIjtcbiAgICAgICAgICAgIHRoaXMuY29tcGFyZUJ1dHRvbi5pZCA9IHRoaXMub3JpZ0VsZW0uaWQgKyBcIl9iY29tcFwiO1xuICAgICAgICAgICAgdGhpcy5jb21wYXJlQnV0dG9uLnR5cGUgPSBcImJ1dHRvblwiO1xuICAgICAgICAgICAgdGhpcy5jb21wYXJlQnV0dG9uLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuY29tcGFyZUJ1dHRvbi5uYW1lID0gXCJjb21wYXJlXCI7XG4gICAgICAgICAgICB0aGlzLmNvbXBhcmVCdXR0b24udGV4dENvbnRlbnQgPSB0KFwibXNnX2ZpdGJfY29tcGFyZV9tZVwiKTtcbiAgICAgICAgICAgIHRoaXMuY29tcGFyZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgICAgICAgICAgIFwiY2xpY2tcIixcbiAgICAgICAgICAgICAgICBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY29tcGFyZUZJVEJBbnN3ZXJzKCk7XG4gICAgICAgICAgICAgICAgfS5iaW5kKHRoaXMpLFxuICAgICAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHRoaXMuY29udGFpbmVyRGl2LmFwcGVuZENoaWxkKHRoaXMuY29tcGFyZUJ1dHRvbik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBSYW5kb21pemUgYnV0dG9uIGZvciBkeW5hbWljIHByb2JsZW1zLlxuICAgICAgICBpZiAodGhpcy5keW5fdmFycykge1xuICAgICAgICAgICAgdGhpcy5yYW5kb21pemVCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpO1xuICAgICAgICAgICAgdGhpcy5yYW5kb21pemVCdXR0b24uY2xhc3NOYW1lID0gXCJidG4gYnRuLWRlZmF1bHRcIjtcbiAgICAgICAgICAgIC8vIE5vdCBgYF9iY29tcGBgOyB0aGF0IGlzIHRoZSBjb21wYXJlIGJ1dHRvbidzIGlkLCBhbmQgZHluYW1pY1xuICAgICAgICAgICAgLy8gcHJvYmxlbXMgdGhhdCBvZmZlciBib3RoIHdvdWxkIGhhdmUgcHJvZHVjZWQgYSBkdXBsaWNhdGUgaWQuXG4gICAgICAgICAgICB0aGlzLnJhbmRvbWl6ZUJ1dHRvbi5pZCA9IHRoaXMub3JpZ0VsZW0uaWQgKyBcIl9icmFuZFwiO1xuICAgICAgICAgICAgdGhpcy5yYW5kb21pemVCdXR0b24udHlwZSA9IFwiYnV0dG9uXCI7XG4gICAgICAgICAgICB0aGlzLnJhbmRvbWl6ZUJ1dHRvbi5uYW1lID0gXCJyYW5kb21pemVcIjtcbiAgICAgICAgICAgIHRoaXMucmFuZG9taXplQnV0dG9uLnRleHRDb250ZW50ID0gdChcIm1zZ19maXRiX3JhbmRvbWl6ZVwiKTtcbiAgICAgICAgICAgIHRoaXMucmFuZG9taXplQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICAgICAgICAgXCJjbGlja1wiLFxuICAgICAgICAgICAgICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yYW5kb21pemUoKTtcbiAgICAgICAgICAgICAgICB9LmJpbmQodGhpcyksXG4gICAgICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5jb250YWluZXJEaXYuYXBwZW5kQ2hpbGQodGhpcy5yYW5kb21pemVCdXR0b24pO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKSk7XG4gICAgfVxuICAgIHJlbmRlckZJVEJGZWVkYmFja0RpdigpIHtcbiAgICAgICAgdGhpcy5mZWVkQmFja0RpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHRoaXMuZmVlZEJhY2tEaXYuaWQgPSB0aGlzLmRpdmlkICsgXCJfZmVlZGJhY2tcIjtcbiAgICAgICAgLy8gYGByb2xlPVwic3RhdHVzXCJgYCBpcyBhbiBpbXBsaWNpdGx5IHBvbGl0ZSBsaXZlIHJlZ2lvbi4gVGhlIHByZXZpb3VzXG4gICAgICAgIC8vIGBgcm9sZT1cImFsZXJ0XCJgYCB3YXMgYXNzZXJ0aXZlLCBjb250cmFkaWN0aW5nIHRoZSBwb2xpdGUgc2V0dGluZ1xuICAgICAgICAvLyBiZXNpZGUgaXQgYW5kIGludGVycnVwdGluZyB3aGF0ZXZlciB0aGUgc2NyZWVuIHJlYWRlciB3YXMgc2F5aW5nLlxuICAgICAgICB0aGlzLmZlZWRCYWNrRGl2LnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJzdGF0dXNcIik7XG4gICAgICAgIHRoaXMuZmVlZEJhY2tEaXYuc2V0QXR0cmlidXRlKFwiYXJpYS1saXZlXCIsIFwicG9saXRlXCIpO1xuICAgICAgICB0aGlzLmZlZWRCYWNrRGl2LnNldEF0dHJpYnV0ZShcImFyaWEtYXRvbWljXCIsIFwidHJ1ZVwiKTtcbiAgICAgICAgdGhpcy5mZWVkQmFja0Rpdi5jbGFzc0xpc3QuYWRkKFwiZml0Yi1mZWVkYmFja1wiKTtcbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYuYXBwZW5kQ2hpbGQodGhpcy5mZWVkQmFja0Rpdik7XG4gICAgfVxuXG4gICAgY2xlYXJGZWVkYmFja0RpdigpIHtcbiAgICAgICAgLy8gU2V0dGluZyB0aGUgYGBvdXRlckhUTUxgYCByZW1vdmVzIHRoaXMgZnJvbSB0aGUgRE9NLiBVc2UgYW4gYWx0ZXJuYXRpdmUgcHJvY2VzcyAtLSByZW1vdmUgdGhlIGNsYXNzICh3aGljaCBtYWtlcyBpdCByZWQvZ3JlZW4gYmFzZWQgb24gZ3JhZGluZykgYW5kIGNvbnRlbnQuXG4gICAgICAgIHRoaXMuZmVlZEJhY2tEaXYuaW5uZXJIVE1MID0gXCJcIjtcbiAgICAgICAgLy8gS2VlcCBgYGZpdGItZmVlZGJhY2tgYDsgb25seSB0aGUgYWxlcnQgY29sb3VyaW5nIGlzIHBlci1ncmFkZS5cbiAgICAgICAgdGhpcy5mZWVkQmFja0Rpdi5jbGFzc05hbWUgPSBcImZpdGItZmVlZGJhY2tcIjtcbiAgICAgICAgdGhpcy5jbGVhckJsYW5rRmVlZGJhY2soKTtcbiAgICB9XG5cbiAgICAvLyBEcm9wIHRoZSBwZXItYmxhbmsgZ3JhZGluZyBzdGF0ZSwgc28gYSBzdGFsZSBgYGFyaWEtZGVzY3JpYmVkYnlgYCBuZXZlclxuICAgIC8vIHBvaW50cyBhdCBmZWVkYmFjayB0aGF0IGhhcyBhbHJlYWR5IGJlZW4gcmVtb3ZlZCBmcm9tIHRoZSBwYWdlLlxuICAgIGNsZWFyQmxhbmtGZWVkYmFjaygpIHtcbiAgICAgICAgZm9yIChjb25zdCBibGFuayBvZiB0aGlzLmJsYW5rQXJyYXkgfHwgW10pIHtcbiAgICAgICAgICAgIGJsYW5rLmNsYXNzTGlzdC5yZW1vdmUoXCJpbnB1dC12YWxpZGF0aW9uLWVycm9yXCIpO1xuICAgICAgICAgICAgYmxhbmsucmVtb3ZlQXR0cmlidXRlKFwiYXJpYS1pbnZhbGlkXCIpO1xuICAgICAgICAgICAgYmxhbmsucmVtb3ZlQXR0cmlidXRlKFwiYXJpYS1kZXNjcmliZWRieVwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSB0aGUgcHJvYmxlbSdzIGRlc2NyaXB0aW9uIGJhc2VkIG9uIGR5bmFtaWNhbGx5LWdlbmVyYXRlZCBjb250ZW50LlxuICAgIHJlbmRlckR5bmFtaWNDb250ZW50KCkge1xuICAgICAgICAvLyBgYHRoaXMuZHluX3ZhcnNgYCBjYW4gYmUgdHJ1ZTsgaWYgc28sIGRvbid0IHJlbmRlciBpdCwgc2luY2UgdGhlIHNlcnZlciBkb2VzIGFsbCB0aGUgcmVuZGVyaW5nLlxuICAgICAgICBpZiAodHlwZW9mIHRoaXMuZHluX3ZhcnMgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgICAgICAgIGxldCBodG1sX25vZGVzO1xuICAgICAgICAgICAgW2h0bWxfbm9kZXMsIHRoaXMuZHluX3ZhcnNfZXZhbF0gPSByZW5kZXJEeW5hbWljQ29udGVudChcbiAgICAgICAgICAgICAgICB0aGlzLnNlZWQsXG4gICAgICAgICAgICAgICAgdGhpcy5keW5fdmFycyxcbiAgICAgICAgICAgICAgICB0aGlzLmR5bl9pbXBvcnRzLFxuICAgICAgICAgICAgICAgIHRoaXMuZGVzY3JpcHRpb25EaXYub3JpZ0lubmVySFRNTCxcbiAgICAgICAgICAgICAgICB0aGlzLmRpdmlkLFxuICAgICAgICAgICAgICAgIHRoaXMucHJlcGFyZUNoZWNrQW5zd2Vycy5iaW5kKHRoaXMpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHRoaXMuZGVzY3JpcHRpb25EaXYucmVwbGFjZUNoaWxkcmVuKC4uLmh0bWxfbm9kZXMpO1xuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHRoaXMuZHluX3ZhcnNfZXZhbC5hZnRlckNvbnRlbnRSZW5kZXIgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHluX3ZhcnNfZXZhbC5hZnRlckNvbnRlbnRSZW5kZXIodGhpcy5keW5fdmFyc19ldmFsKTtcbiAgICAgICAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5hc3NlcnQoXG4gICAgICAgICAgICAgICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGBFcnJvciBpbiBwcm9ibGVtICR7dGhpcy5kaXZpZH0gaW52b2tpbmcgYWZ0ZXJDb250ZW50UmVuZGVyYCxcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgdGhpcy5zZXR1cEJsYW5rcygpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc2V0dXBCbGFua3MoKSB7XG4gICAgICAgIC8vIEZpbmQgYW5kIGZvcm1hdCB0aGUgYmxhbmtzLiBJZiBhIGR5bmFtaWMgcHJvYmxlbSBqdXN0IGNoYW5nZWQgdGhlIEhUTUwsIHRoaXMgd2lsbCBmaW5kIHRoZSBuZXdseS1jcmVhdGVkIGJsYW5rcy5cbiAgICAgICAgLy8gV0FSTklORyAtIHRoaXMgYXNzdW1lcyB0aGF0IGFsbCB0ZXh0L251bWJlciBpbnB1dHMgaW4gdGhlIGRlc2NyaXB0aW9uRGl2IGFyZSB0aGUgYmxhbmtzLlxuICAgICAgICAvLyBJZGVhbGx5LCB0aGVyZSBzaG91bGQgYmUgc29tZSB1bmlxdWUgYXR0cmlidXRlIHRoYXQgY2FuIGJlIHVzZWQgdG8gc2VsZWN0IHRoZSBibGFua3MuXG4gICAgICAgIGNvbnN0IGJhID0gdGhpcy5kZXNjcmlwdGlvbkRpdi5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgICAgICAgJ2lucHV0W3R5cGU9XCJ0ZXh0XCJdLGlucHV0W3R5cGU9XCJudW1iZXJcIl0nLFxuICAgICAgICApO1xuICAgICAgICBiYS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgICAgICAgZWwuY2xhc3NOYW1lID0gXCJmb3JtIGZvcm0tY29udHJvbCBzZWxlY3R3aWR0aGF1dG9cIjtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuYmxhbmtBcnJheSA9IEFycmF5LmZyb20oYmEpO1xuICAgICAgICBmb3IgKGxldCBibGFuayBvZiB0aGlzLmJsYW5rQXJyYXkpIHtcbiAgICAgICAgICAgIGJsYW5rLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgdGhpcy5yZWNvcmRBbnN3ZXJlZC5iaW5kKHRoaXMpKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmxhYmVsQmxhbmtzKCk7XG4gICAgfVxuXG4gICAgLyo9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gICAgPT09PSAgQWNjZXNzaWJsZSBuYW1lcyBmb3IgdGhlIGJsYW5rcyAgPT09PVxuICAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0qL1xuICAgIC8vIE5hbWUgdGhlIGV4ZXJjaXNlIGFzIGEgd2hvbGUsIHNvIGVudGVyaW5nIGl0IGFubm91bmNlcyB3aGF0IGl0IGlzIHJhdGhlclxuICAgIC8vIHRoYW4gYW4gYW5vbnltb3VzIGdyb3VwIG9mIHRleHQgYm94ZXMuXG4gICAgc2V0R3JvdXBMYWJlbCgpIHtcbiAgICAgICAgdGhpcy5jb250YWluZXJEaXYuc2V0QXR0cmlidXRlKFwicm9sZVwiLCBcImdyb3VwXCIpO1xuICAgICAgICB0aGlzLmNvbnRhaW5lckRpdi5zZXRBdHRyaWJ1dGUoXG4gICAgICAgICAgICBcImFyaWEtbGFiZWxcIixcbiAgICAgICAgICAgIHRoaXMucXVlc3Rpb25fbGFiZWxcbiAgICAgICAgICAgICAgICA/IHQoXCJtc2dfZml0Yl9ncm91cF9sYWJlbF9udW1iZXJlZFwiLCB0aGlzLnF1ZXN0aW9uX2xhYmVsKVxuICAgICAgICAgICAgICAgIDogdChcIm1zZ19maXRiX2dyb3VwX2xhYmVsXCIpLFxuICAgICAgICApO1xuICAgIH1cblxuICAgIC8vIEEgc2NyZWVuIHJlYWRlciBhbm5vdW5jZXMgYSBmb3JtIGZpZWxkJ3MgYWNjZXNzaWJsZSBuYW1lIHdoZW4gZm9jdXMgbGFuZHNcbiAgICAvLyBvbiBpdCBhbmQgbm90aGluZyBlbHNlIC0tIHRoZSBwcm9tcHQgdGV4dCBhcm91bmQgdGhlIGZpZWxkIGlzIG5ldmVyIHJlYWRcbiAgICAvLyBpbiBmb3JtcyBtb2RlLiBFdmVyeSBibGFuayB3YXMgbmFtZWQgXCJpbnB1dCBhcmVhXCIsIHNvIHRhYmJpbmcgaW50byBhXG4gICAgLy8gcXVlc3Rpb24gc2FpZCBub3RoaW5nIGFib3V0IHRoZSBxdWVzdGlvbi4gQnVpbGQgZWFjaCBuYW1lIG91dCBvZiB0aGVcbiAgICAvLyBwcm9tcHQgaW5zdGVhZCwgc3BlbGxpbmcgb3V0IGV2ZXJ5IGJsYW5rIGluIHRoYXQgcHJvbXB0IGFzIFwiYmxhbmsgMVwiLFxuICAgIC8vIFwiYmxhbmsgMlwiLCAuLi4gc28gdGhlIGdhcHMgaGF2ZSBhdWRpYmxlIHBvc2l0aW9ucy5cbiAgICBsYWJlbEJsYW5rcygpIHtcbiAgICAgICAgY29uc3QgdG90YWwgPSB0aGlzLmJsYW5rQXJyYXkubGVuZ3RoO1xuICAgICAgICB0aGlzLmJsYW5rQXJyYXkuZm9yRWFjaCgoYmxhbmssIGkpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGNvbnRleHQgPSB0aGlzLmJsYW5rQ29udGV4dChibGFuaywgaSk7XG4gICAgICAgICAgICBsZXQgbGFiZWw7XG4gICAgICAgICAgICBpZiAodG90YWwgPT09IDEpIHtcbiAgICAgICAgICAgICAgICBsYWJlbCA9IGNvbnRleHRcbiAgICAgICAgICAgICAgICAgICAgPyB0KFwibXNnX2ZpdGJfYmxhbmtfbGFiZWxfc2luZ2xlXCIsIGNvbnRleHQpXG4gICAgICAgICAgICAgICAgICAgIDogdChcIm1zZ19maXRiX2JsYW5rX2ZhbGxiYWNrX3NpbmdsZVwiKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgbGFiZWwgPSBjb250ZXh0XG4gICAgICAgICAgICAgICAgICAgID8gdChcIm1zZ19maXRiX2JsYW5rX2xhYmVsXCIsIGkgKyAxLCB0b3RhbCwgY29udGV4dClcbiAgICAgICAgICAgICAgICAgICAgOiB0KFwibXNnX2ZpdGJfYmxhbmtfZmFsbGJhY2tcIiwgaSArIDEsIHRvdGFsKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGJsYW5rLnNldEF0dHJpYnV0ZShcImFyaWEtbGFiZWxcIiwgbGFiZWwpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBUaGUgcHJvbXB0IHRleHQgdG8gcmVhZCBvdXQgZm9yIGJsYW5rIGBgaWBgLlxuICAgIGJsYW5rQ29udGV4dChibGFuaywgaSkge1xuICAgICAgICBjb25zdCBibG9jayA9IHRoaXMuYmxhbmtCbG9jayhibGFuayk7XG4gICAgICAgIGxldCB0ZXh0ID0gdGhpcy5ibGFua0NvbnRleHRUZXh0KGJsb2NrKTtcbiAgICAgICAgLy8gTmV3bGluZXMgYXJlIG9ubHkgc2lnbmlmaWNhbnQgaW4gYSBjb2RlIGxpc3RpbmcsIGFuZCB0aGVyZSB0aGUgdXNlZnVsXG4gICAgICAgIC8vIGNvbnRleHQgaXMgdGhlIGJsYW5rJ3Mgb3duIGxpbmU6IHJlYWRpbmcgYSB3aG9sZSBwcm9ncmFtIGFsb3VkIG9uXG4gICAgICAgIC8vIGV2ZXJ5IFRhYiBpcyBhcyB1bnVzYWJsZSBhcyByZWFkaW5nIG5vdGhpbmcuIEZhbGwgYmFjayB0byB0aGUgZW50aXJlXG4gICAgICAgIC8vIGxpc3RpbmcgZm9yIGEgYmxhbmsgdGhhdCBzaXRzIGFsb25lIG9uIGl0cyBsaW5lLCB3aGljaCBzYXlzIG5vdGhpbmdcbiAgICAgICAgLy8gYnkgaXRzZWxmLlxuICAgICAgICBpZiAoYmxvY2sudGFnTmFtZS50b0xvd2VyQ2FzZSgpID09PSBcInByZVwiKSB7XG4gICAgICAgICAgICBjb25zdCBtYXJrZXIgPSB0KFwibXNnX2ZpdGJfYmxhbmtfblwiLCBpICsgMSk7XG4gICAgICAgICAgICBjb25zdCBsaW5lID0gdGV4dC5zcGxpdChcIlxcblwiKS5maW5kKChsKSA9PiBsLmluY2x1ZGVzKG1hcmtlcikpO1xuICAgICAgICAgICAgaWYgKGxpbmUgIT09IHVuZGVmaW5lZCAmJiBsaW5lLnJlcGxhY2UobWFya2VyLCBcIlwiKS50cmltKCkpIHtcbiAgICAgICAgICAgICAgICB0ZXh0ID0gbGluZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgdGV4dFxuICAgICAgICAgICAgICAgIC5yZXBsYWNlKC9cXHMrL2csIFwiIFwiKVxuICAgICAgICAgICAgICAgIC8vIEEgYmxhbmsgaXMgcGFkZGVkIHdpdGggc3BhY2VzIHNvIGl0IG5ldmVyIHJ1bnMgaW50byB0aGUgd29yZHNcbiAgICAgICAgICAgICAgICAvLyBiZXNpZGUgaXQ7IHB1bGwgdGhlIHBhZGRpbmcgYmFjayBvZmYgcHVuY3R1YXRpb24sIHdoaWNoXG4gICAgICAgICAgICAgICAgLy8gb3RoZXJ3aXNlIHJlYWRzIGFzIFwiYmxhbmsgMSAsIHRoZW5cIi5cbiAgICAgICAgICAgICAgICAucmVwbGFjZSgvXFxzKyhbLC47OiE/KVxcXX1dKS9nLCBcIiQxXCIpXG4gICAgICAgICAgICAgICAgLnRyaW0oKVxuICAgICAgICApO1xuICAgIH1cblxuICAgIC8vIFRoZSBibG9jayB0aGUgYmxhbmsgc2l0cyBpbiAtLSBpdHMgc2VudGVuY2UsIGxpc3QgaXRlbSBvciB0YWJsZSBjZWxsIC0tXG4gICAgLy8gd2hpY2ggaXMgdGhlIHVzZWZ1bCB1bml0IG9mIGNvbnRleHQuIEZhbGxzIGJhY2sgdG8gdGhlIHdob2xlIHByb21wdC5cbiAgICBibGFua0Jsb2NrKGJsYW5rKSB7XG4gICAgICAgIGNvbnN0IGJsb2NrID0gYmxhbmsuY2xvc2VzdChcbiAgICAgICAgICAgIFwicCxsaSxkZCxkdCx0ZCx0aCxwcmUsYmxvY2txdW90ZSxzZWN0aW9uLGRpdixoMSxoMixoMyxoNCxoNSxoNlwiLFxuICAgICAgICApO1xuICAgICAgICByZXR1cm4gYmxvY2sgJiYgdGhpcy5kZXNjcmlwdGlvbkRpdi5jb250YWlucyhibG9jaylcbiAgICAgICAgICAgID8gYmxvY2tcbiAgICAgICAgICAgIDogdGhpcy5kZXNjcmlwdGlvbkRpdjtcbiAgICB9XG5cbiAgICAvLyBGbGF0dGVuIGFuIGVsZW1lbnQgaW50byB0aGUgdGV4dCBhIHNjcmVlbiByZWFkZXIgd291bGQgaGVhciwgd2l0aCBlYWNoXG4gICAgLy8gYmxhbmsgcmVwbGFjZWQgYnkgaXRzIHNwb2tlbiBudW1iZXIuIFdoaXRlc3BhY2UgaXMgbm90IG5vcm1hbGl6ZWQgaGVyZS5cbiAgICBibGFua0NvbnRleHRUZXh0KHJvb3QpIHtcbiAgICAgICAgY29uc3QgcGFydHMgPSBbXTtcbiAgICAgICAgY29uc3Qgd2FsayA9IChub2RlKSA9PiB7XG4gICAgICAgICAgICBpZiAobm9kZS5ub2RlVHlwZSA9PT0gTm9kZS5URVhUX05PREUpIHtcbiAgICAgICAgICAgICAgICBwYXJ0cy5wdXNoKG5vZGUubm9kZVZhbHVlKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAobm9kZS5ub2RlVHlwZSAhPT0gTm9kZS5FTEVNRU5UX05PREUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBTa2lwIHdoYXRldmVyIGlzIGFscmVhZHkgaGlkZGVuIGZyb20gYXNzaXN0aXZlIHRlY2hub2xvZ3kuIFRoaXNcbiAgICAgICAgICAgIC8vIGFsc28gZHJvcHMgTWF0aEpheCdzIHZpc3VhbCBvdXRwdXQsIGxlYXZpbmcgaXRzIGFzc2lzdGl2ZSBNYXRoTUwuXG4gICAgICAgICAgICBpZiAobm9kZS5nZXRBdHRyaWJ1dGUoXCJhcmlhLWhpZGRlblwiKSA9PT0gXCJ0cnVlXCIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCB0YWcgPSBub2RlLnRhZ05hbWUudG9Mb3dlckNhc2UoKTtcbiAgICAgICAgICAgIGlmICh0YWcgPT09IFwic2NyaXB0XCIgfHwgdGFnID09PSBcInN0eWxlXCIgfHwgdGFnID09PSBcInRlbXBsYXRlXCIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCBibGFua0luZGV4ID0gdGhpcy5ibGFua0FycmF5LmluZGV4T2Yobm9kZSk7XG4gICAgICAgICAgICBpZiAoYmxhbmtJbmRleCAhPT0gLTEpIHtcbiAgICAgICAgICAgICAgICBwYXJ0cy5wdXNoKGAgJHt0KFwibXNnX2ZpdGJfYmxhbmtfblwiLCBibGFua0luZGV4ICsgMSl9IGApO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWcgPT09IFwiYnJcIikge1xuICAgICAgICAgICAgICAgIHBhcnRzLnB1c2goXCIgXCIpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWcgPT09IFwiaW1nXCIpIHtcbiAgICAgICAgICAgICAgICBwYXJ0cy5wdXNoKGAgJHtub2RlLmdldEF0dHJpYnV0ZShcImFsdFwiKSB8fCBcIlwifSBgKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnID09PSBcImlucHV0XCIgfHwgdGFnID09PSBcInNlbGVjdFwiIHx8IHRhZyA9PT0gXCJ0ZXh0YXJlYVwiKSB7XG4gICAgICAgICAgICAgICAgLy8gU29tZSBvdGhlciBjb250cm9sIHRoZSBhdXRob3IgcHV0IGluIHRoZSBwcm9tcHQ6IHJlYWQgdGhlXG4gICAgICAgICAgICAgICAgLy8gbmFtZSBpdCBjYXJyaWVzIHJhdGhlciB0aGFuIGRlc2NlbmRpbmcgaW50byBpdC5cbiAgICAgICAgICAgICAgICBwYXJ0cy5wdXNoKGAgJHtub2RlLmdldEF0dHJpYnV0ZShcImFyaWEtbGFiZWxcIikgfHwgXCJcIn0gYCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZm9yIChjb25zdCBjaGlsZCBvZiBub2RlLmNoaWxkTm9kZXMpIHtcbiAgICAgICAgICAgICAgICB3YWxrKGNoaWxkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgd2Fsayhyb290KTtcbiAgICAgICAgLy8gV2hpdGVzcGFjZSBpcyBsZWZ0IGFzLWlzOyB0aGUgY2FsbGVyIGRlY2lkZXMgd2hldGhlciBuZXdsaW5lcyBtYXR0ZXIuXG4gICAgICAgIHJldHVybiBwYXJ0cy5qb2luKFwiXCIpO1xuICAgIH1cblxuICAgIC8vIE1hdGhKYXggcmV3cml0ZXMgdGhlIHByb21wdCBhc3luY2hyb25vdXNseSwgYWZ0ZXIgdGhlIGJsYW5rcyBoYXZlIGJlZW5cbiAgICAvLyBuYW1lZDsgcmVidWlsZCB0aGUgbmFtZXMgb25jZSBpdCBpcyBkb25lIHNvIHRoZXkgaG9sZCB0aGUgdHlwZXNldCB0ZXh0XG4gICAgLy8gaW5zdGVhZCBvZiByYXcgTGFUZVguXG4gICAgdHlwZXNldFByb21wdCgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMucXVldWVNYXRoSmF4KHRoaXMuZGVzY3JpcHRpb25EaXYpLnRoZW4oKCkgPT5cbiAgICAgICAgICAgIHRoaXMubGFiZWxCbGFua3MoKSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBUaGlzIHRlbGxzIHRpbWVkIHF1ZXN0aW9ucyB0aGF0IHRoZSBmaXRiIGJsYW5rcyByZWNlaXZlZCBzb21lIGludGVyYWN0aW9uLlxuICAgIHJlY29yZEFuc3dlcmVkKCkge1xuICAgICAgICB0aGlzLmlzQW5zd2VyZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIC8qPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgICA9PT0gQ2hlY2tpbmcvbG9hZGluZyBmcm9tIHN0b3JhZ2UgPT09XG4gICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0qL1xuICAgIHJlc3RvcmVBbnN3ZXJzKGRhdGEpIHtcbiAgICAgICAgLy8gUmVzdG9yZSB0aGUgc2VlZCBmaXJzdCwgc2luY2UgdGhlIGR5bmFtaWMgcmVuZGVyIGNsZWFycyBhbGwgdGhlIGJsYW5rcy5cbiAgICAgICAgdGhpcy5zZWVkID0gZGF0YS5zZWVkO1xuICAgICAgICB0aGlzLnJlbmRlckR5bmFtaWNDb250ZW50KCk7XG4gICAgICAgIHRoaXMudHlwZXNldFByb21wdCgpO1xuXG4gICAgICAgIHZhciBhcnI7XG4gICAgICAgIC8vIFJlc3RvcmUgYW5zd2VycyBmcm9tIHN0b3JhZ2UgcmV0cmlldmFsIGRvbmUgaW4gUnVuZXN0b25lQmFzZS5cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIC8vIFRoZSBuZXdlciBmb3JtYXQgZW5jb2RlcyBkYXRhIGFzIGEgSlNPTiBvYmplY3QuXG4gICAgICAgICAgICBhcnIgPSBKU09OLnBhcnNlKGRhdGEuYW5zd2VyKTtcbiAgICAgICAgICAgIC8vIFRoZSByZXN1bHQgc2hvdWxkIGJlIGFuIGFycmF5LiBJZiBub3QsIHRyeSBjb21tYSBwYXJzaW5nIGluc3RlYWQuXG4gICAgICAgICAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSkge1xuICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcigpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIC8vIFRoZSBvbGQgZm9ybWF0IGRpZG4ndC5cbiAgICAgICAgICAgIGFyciA9IChkYXRhLmFuc3dlciB8fCBcIlwiKS5zcGxpdChcIixcIik7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGhhc0Fuc3dlciA9IGZhbHNlO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMuYmxhbmtBcnJheS5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5ibGFua0FycmF5W2ldLnZhbHVlID0gYXJyW2ldIHx8IFwiXCI7XG4gICAgICAgICAgICBpZiAoYXJyW2ldKSB7XG4gICAgICAgICAgICAgICAgaGFzQW5zd2VyID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAvLyBJcyB0aGlzIGNsaWVudC1zaWRlIGdyYWRpbmcsIG9yIHNlcnZlci1zaWRlIGdyYWRpbmc/XG4gICAgICAgIGlmICh0aGlzLmZlZWRiYWNrQXJyYXkpIHtcbiAgICAgICAgICAgIC8vIEZvciBjbGllbnQtc2lkZSBncmFkaW5nLCByZS1nZW5lcmF0ZSBmZWVkYmFjayBpZiB0aGVyZSdzIGFuIGFuc3dlci5cbiAgICAgICAgICAgIGlmIChoYXNBbnN3ZXIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmNoZWNrQ3VycmVudEFuc3dlcigpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gRm9yIHNlcnZlci1zaWRlIGdyYWRpbmcsIHVzZSB0aGUgcHJvdmlkZWQgZmVlZGJhY2sgZnJvbSB0aGUgc2VydmVyIG9yIGxvY2FsIHN0b3JhZ2UuXG4gICAgICAgICAgICB0aGlzLmRpc3BsYXlGZWVkID0gZGF0YS5kaXNwbGF5RmVlZDtcbiAgICAgICAgICAgIHRoaXMuY29ycmVjdCA9IGRhdGEuY29ycmVjdDtcbiAgICAgICAgICAgIHRoaXMuaXNDb3JyZWN0QXJyYXkgPSBkYXRhLmlzQ29ycmVjdEFycmF5O1xuICAgICAgICAgICAgLy8gT25seSByZW5kZXIgaWYgYWxsIHRoZSBkYXRhIGlzIHByZXNlbnQ7IGxvY2FsIHN0b3JhZ2UgbWlnaHQgaGF2ZSBvbGQgZGF0YSBtaXNzaW5nIHNvbWUgb2YgdGhlc2UgaXRlbXMuXG4gICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgdHlwZW9mIHRoaXMuZGlzcGxheUZlZWQgIT09IFwidW5kZWZpbmVkXCIgJiZcbiAgICAgICAgICAgICAgICB0eXBlb2YgdGhpcy5jb3JyZWN0ICE9PSBcInVuZGVmaW5lZFwiICYmXG4gICAgICAgICAgICAgICAgdHlwZW9mIHRoaXMuaXNDb3JyZWN0QXJyYXkgIT09IFwidW5kZWZpbmVkXCJcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyRmVlZGJhY2soKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIEZvciBzZXJ2ZXItc2lkZSBkeW5hbWljIHByb2JsZW1zLCBzaG93IHRoZSByZW5kZXJlZCBwcm9ibGVtIHRleHQuXG4gICAgICAgICAgICB0aGlzLnByb2JsZW1IdG1sID0gZGF0YS5wcm9ibGVtSHRtbDtcbiAgICAgICAgICAgIGlmICh0aGlzLnByb2JsZW1IdG1sKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kZXNjcmlwdGlvbkRpdi5pbm5lckhUTUwgPSB0aGlzLnByb2JsZW1IdG1sO1xuICAgICAgICAgICAgICAgIHRoaXMudHlwZXNldFByb21wdCgpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2V0dXBCbGFua3MoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNoZWNrTG9jYWxTdG9yYWdlKCkge1xuICAgICAgICAvLyBMb2FkcyBwcmV2aW91cyBhbnN3ZXJzIGZyb20gbG9jYWwgc3RvcmFnZSBpZiB0aGV5IGV4aXN0XG4gICAgICAgIHZhciBzdG9yZWREYXRhO1xuICAgICAgICBpZiAodGhpcy5ncmFkZXJhY3RpdmUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB2YXIgbGVuID0gbG9jYWxTdG9yYWdlLmxlbmd0aDtcbiAgICAgICAgaWYgKGxlbiA+IDApIHtcbiAgICAgICAgICAgIHZhciBleCA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMubG9jYWxTdG9yYWdlS2V5KCkpO1xuICAgICAgICAgICAgaWYgKGV4ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgbGV0IGVycm9yID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgc3RvcmVkRGF0YSA9IEpTT04ucGFyc2UoZXgpO1xuICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgICAgICAvLyBlcnJvciB3aGlsZSBwYXJzaW5nOyBsaWtlbHkgZHVlIHRvIGJhZCB2YWx1ZSBzdG9yZWQgaW4gc3RvcmFnZVxuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICAgICAgICAgIGBFcnJvciBwYXJzaW5nIHN0b3JlZCBGSVRCIGRhdGEgZm9yICR7dGhpcy5kaXZpZH06ICR7ZXJyLm1lc3NhZ2V9YCxcbiAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgZXJyb3IgPSB0cnVlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAoZXJyb3IgfHwgc3RvcmVkRGF0YS50aW1lc3RhbXAgPCBlQm9va0NvbmZpZy50ZXJtU3RhcnREYXRlKSB7XG4gICAgICAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMubG9jYWxTdG9yYWdlS2V5KCkpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMucmVzdG9yZUFuc3dlcnMoc3RvcmVkRGF0YSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzZXRMb2NhbFN0b3JhZ2UoZGF0YSkge1xuICAgICAgICBsZXQga2V5ID0gdGhpcy5sb2NhbFN0b3JhZ2VLZXkoKTtcbiAgICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oa2V5LCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG4gICAgfVxuXG4gICAgY2hlY2tDdXJyZW50QW5zd2VyKCkge1xuICAgICAgICAvLyBTdGFydCBvZiB0aGUgZXZhbHVhdGlvbiBjaGFpblxuICAgICAgICB0aGlzLmlzQ29ycmVjdEFycmF5ID0gW107XG4gICAgICAgIHRoaXMuZGlzcGxheUZlZWQgPSBbXTtcbiAgICAgICAgY29uc3QgcGNhID0gdGhpcy5wcmVwYXJlQ2hlY2tBbnN3ZXJzKCk7XG5cbiAgICAgICAgaWYgKHRoaXMudXNlUnVuZXN0b25lU2VydmljZXMpIHtcbiAgICAgICAgICAgIGlmIChlQm9va0NvbmZpZy5lbmFibGVDb21wYXJlTWUpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmVuYWJsZUNvbXBhcmVCdXR0b24oKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEdyYWRlIGxvY2FsbHkgaWYgd2UgY2FuJ3QgYXNrIHRoZSBzZXJ2ZXIgdG8gZ3JhZGUuXG4gICAgICAgIGlmICh0aGlzLmZlZWRiYWNrQXJyYXkpIHtcbiAgICAgICAgICAgIFtcbiAgICAgICAgICAgICAgICAvLyBBbiBhcnJheSBvZiBIVE1MIGZlZWRiYWNrLlxuICAgICAgICAgICAgICAgIHRoaXMuZGlzcGxheUZlZWQsXG4gICAgICAgICAgICAgICAgLy8gdHJ1ZSwgZmFsc2UsIG9yIG51bGwgKHRoZSBxdWVzdGlvbiB3YXNuJ3QgYW5zd2VyZWQpLlxuICAgICAgICAgICAgICAgIHRoaXMuY29ycmVjdCxcbiAgICAgICAgICAgICAgICAvLyBBbiBhcnJheSBvZiB0cnVlLCBmYWxzZSwgb3IgbnVsbCAodGhlIHF1ZXN0aW9uIHdhc24ndCBhbnN3ZXJlZCkuXG4gICAgICAgICAgICAgICAgdGhpcy5pc0NvcnJlY3RBcnJheSxcbiAgICAgICAgICAgICAgICB0aGlzLnBlcmNlbnQsXG4gICAgICAgICAgICBdID0gY2hlY2tBbnN3ZXJzQ29yZSguLi5wY2EpO1xuICAgICAgICAgICAgaWYgKCF0aGlzLmlzVGltZWQpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlckZlZWRiYWNrKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBJbnB1dHM6XG4gICAgLy9cbiAgICAvLyAtIFN0cmluZ3MgZW50ZXJlZCBieSB0aGUgc3R1ZGVudCBpbiBgYHRoaXMuYmxhbmtBcnJheVtpXS52YWx1ZWBgLlxuICAgIC8vIC0gRmVlZGJhY2sgaW4gYGB0aGlzLmZlZWRiYWNrQXJyYXlgYC5cbiAgICBwcmVwYXJlQ2hlY2tBbnN3ZXJzKCkge1xuICAgICAgICB0aGlzLmdpdmVuX2FyciA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMuYmxhbmtBcnJheS5sZW5ndGg7IGkrKylcbiAgICAgICAgICAgIHRoaXMuZ2l2ZW5fYXJyLnB1c2godGhpcy5ibGFua0FycmF5W2ldLnZhbHVlKTtcbiAgICAgICAgcmV0dXJuIFtcbiAgICAgICAgICAgIHRoaXMuYmxhbmtOYW1lcyxcbiAgICAgICAgICAgIHRoaXMuZ2l2ZW5fYXJyLFxuICAgICAgICAgICAgdGhpcy5mZWVkYmFja0FycmF5LFxuICAgICAgICAgICAgdGhpcy5keW5fdmFyc19ldmFsLFxuICAgICAgICBdO1xuICAgIH1cblxuICAgIC8vIF9gcmFuZG9taXplYDogVGhpcyBoYW5kbGVzIGEgY2xpY2sgdG8gdGhlIFwiUmFuZG9taXplXCIgYnV0dG9uLlxuICAgIGFzeW5jIHJhbmRvbWl6ZSgpIHtcbiAgICAgICAgLy8gVXNlIHRoZSBjbGllbnQtc2lkZSBjYXNlIG9yIHRoZSBzZXJ2ZXItc2lkZSBjYXNlP1xuICAgICAgICBpZiAodGhpcy5mZWVkYmFja0FycmF5KSB7XG4gICAgICAgICAgICAvLyBUaGlzIGlzIHRoZSBjbGllbnQtc2lkZSBjYXNlLlxuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHRoaXMuc2VlZCA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDIgKiogMzIpO1xuICAgICAgICAgICAgdGhpcy5yZW5kZXJEeW5hbWljQ29udGVudCgpO1xuICAgICAgICAgICAgdGhpcy50eXBlc2V0UHJvbXB0KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAvLyBUaGlzIGlzIHRoZSBzZXJ2ZXItc2lkZSBjYXNlLiBTZW5kIGEgcmVxdWVzdCB0byB0aGUgYHJlc3VsdHMgPGdldEFzc2Vzc1Jlc3VsdHM+YCBlbmRwb2ludCB3aXRoIGBgbmV3X3NlZWRgYCBzZXQgdG8gVHJ1ZS5cbiAgICAgICAgICAgIGNvbnN0IHJlcXVlc3QgPSBuZXcgUmVxdWVzdChcIi9hc3Nlc3NtZW50L3Jlc3VsdHNcIiwge1xuICAgICAgICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgICAgICAgICBkaXZfaWQ6IHRoaXMuZGl2aWQsXG4gICAgICAgICAgICAgICAgICAgIGNvdXJzZTogZUJvb2tDb25maWcuY291cnNlLFxuICAgICAgICAgICAgICAgICAgICBldmVudDogXCJmaWxsYlwiLFxuICAgICAgICAgICAgICAgICAgICBzaWQ6IHRoaXMuc2lkLFxuICAgICAgICAgICAgICAgICAgICBuZXdfc2VlZDogdHJ1ZSxcbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICBoZWFkZXJzOiB0aGlzLmpzb25IZWFkZXJzLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHJlcXVlc3QpO1xuICAgICAgICAgICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgIGFsZXJ0KGBIVFRQIGVycm9yIGdldHRpbmcgcmVzdWx0czogJHtyZXNwb25zZS5zdGF0dXNUZXh0fWApO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgICAgICBjb25zdCByZXMgPSBkYXRhLmRldGFpbDtcbiAgICAgICAgICAgIHRoaXMuc2VlZCA9IHJlcy5zZWVkO1xuICAgICAgICAgICAgdGhpcy5kZXNjcmlwdGlvbkRpdi5pbm5lckhUTUwgPSByZXMucHJvYmxlbUh0bWw7XG4gICAgICAgICAgICB0aGlzLnR5cGVzZXRQcm9tcHQoKTtcbiAgICAgICAgICAgIHRoaXMuc2V0dXBCbGFua3MoKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBXaGVuIGdldHRpbmcgYSBuZXcgc2VlZCwgY2xlYXIgYWxsIHRoZSBvbGQgYW5zd2VycyBhbmQgZmVlZGJhY2suXG4gICAgICAgIHRoaXMuZ2l2ZW5fYXJyID0gQXJyYXkodGhpcy5ibGFua0FycmF5Lmxlbmd0aCkuZmlsbChcIlwiKTtcbiAgICAgICAgdGhpcy5ibGFua0FycmF5LmZvckVhY2goKGVsKSA9PiAoZWwudmFsdWUgPSBcIlwiKSk7XG4gICAgICAgIHRoaXMuY2xlYXJGZWVkYmFja0RpdigpO1xuICAgICAgICB0aGlzLnNhdmVBbnN3ZXJzTG9jYWxseU9ubHkoKTtcbiAgICB9XG5cbiAgICAvLyBTYXZlIHRoZSBhbnN3ZXJzIGFuZCBhc3NvY2lhdGVkIGRhdGEgbG9jYWxseTsgZG9uJ3Qgc2F2ZSBmZWVkYmFjayBwcm92aWRlZCBieSB0aGUgc2VydmVyIGZvciB0aGlzIGFuc3dlci4gSXQgYXNzdW1lcyB0aGF0IGBgdGhpcy5naXZlbl9hcnJgYCBjb250YWlucyB0aGUgY3VycmVudCBhbnN3ZXJzLlxuICAgIHNhdmVBbnN3ZXJzTG9jYWxseU9ubHkoKSB7XG4gICAgICAgIHRoaXMuc2V0TG9jYWxTdG9yYWdlKHtcbiAgICAgICAgICAgIC8vIFRoZSBzZWVkIGlzIHVzZWQgZm9yIGNsaWVudC1zaWRlIG9wZXJhdGlvbiwgYnV0IGRvZXNuJ3QgbWF0dGVyIGZvciBzZXJ2ZXItc2lkZS5cbiAgICAgICAgICAgIHNlZWQ6IHRoaXMuc2VlZCxcbiAgICAgICAgICAgIGFuc3dlcjogSlNPTi5zdHJpbmdpZnkodGhpcy5naXZlbl9hcnIpLFxuICAgICAgICAgICAgdGltZXN0YW1wOiBuZXcgRGF0ZSgpLFxuICAgICAgICAgICAgLy8gVGhpcyBpcyBvbmx5IG5lZWRlZCBmb3Igc2VydmVyLXNpZGUgZ3JhZGluZyB3aXRoIGR5bmFtaWMgcHJvYmxlbXMuXG4gICAgICAgICAgICBwcm9ibGVtSHRtbDogdGhpcy5kZXNjcmlwdGlvbkRpdi5pbm5lckhUTUwsXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIF9gbG9nQ3VycmVudEFuc3dlcmA6IFNhdmUgdGhlIGN1cnJlbnQgc3RhdGUgb2YgdGhlIHByb2JsZW0gdG8gbG9jYWwgc3RvcmFnZSBhbmQgdGhlIHNlcnZlcjsgZGlzcGxheSBzZXJ2ZXIgZmVlZGJhY2suXG4gICAgYXN5bmMgbG9nQ3VycmVudEFuc3dlcihzaWQpIHtcbiAgICAgICAgbGV0IGFuc3dlciA9IEpTT04uc3RyaW5naWZ5KHRoaXMuZ2l2ZW5fYXJyKTtcbiAgICAgICAgbGV0IGZlZWRiYWNrID0gdHJ1ZTtcbiAgICAgICAgLy8gU2F2ZSB0aGUgYW5zd2VyIGxvY2FsbHkuXG4gICAgICAgIHRoaXMuc2F2ZUFuc3dlcnNMb2NhbGx5T25seSgpO1xuICAgICAgICAvLyBTYXZlIHRoZSBhbnN3ZXIgdG8gdGhlIHNlcnZlci5cbiAgICAgICAgY29uc3QgZGF0YSA9IHtcbiAgICAgICAgICAgIGV2ZW50OiBcImZpbGxiXCIsXG4gICAgICAgICAgICBkaXZfaWQ6IHRoaXMuZGl2aWQsXG4gICAgICAgICAgICBhY3Q6IGFuc3dlciB8fCBcIlwiLFxuICAgICAgICAgICAgc2VlZDogdGhpcy5zZWVkLFxuICAgICAgICAgICAgYW5zd2VyOiBhbnN3ZXIgfHwgXCJcIixcbiAgICAgICAgICAgIGNvcnJlY3Q6IHRoaXMuY29ycmVjdCA/IFwiVFwiIDogXCJGXCIsXG4gICAgICAgICAgICBwZXJjZW50OiB0aGlzLnBlcmNlbnQsXG4gICAgICAgIH07XG4gICAgICAgIGlmICh0eXBlb2Ygc2lkICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICBkYXRhLnNpZCA9IHNpZDtcbiAgICAgICAgICAgIGZlZWRiYWNrID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgc2VydmVyX2RhdGEgPSBhd2FpdCB0aGlzLmxvZ0Jvb2tFdmVudChkYXRhKTtcbiAgICAgICAgaWYgKCFmZWVkYmFjaykgcmV0dXJuO1xuICAgICAgICAvLyBOb24tc2VydmVyIHNpZGUgZ3JhZGVkIHByb2JsZW1zIGFyZSBkb25lIGF0IHRoaXMgcG9pbnQ7IGxpa2V3aXNlLCBzdG9wIGhlcmUgaWYgdGhlIHNlcnZlciBkaWRuJ3QgcmVzcG9uZC5cbiAgICAgICAgaWYgKHRoaXMuZmVlZGJhY2tBcnJheSB8fCAhc2VydmVyX2RhdGEpIHtcbiAgICAgICAgICAgIHJldHVybiBkYXRhO1xuICAgICAgICB9XG4gICAgICAgIC8vIFRoaXMgaXMgdGhlIHNlcnZlci1zaWRlIGNhc2UuIE9uIHN1Y2Nlc3MsIHVwZGF0ZSB0aGUgZmVlZGJhY2sgZnJvbSB0aGUgc2VydmVyJ3MgZ3JhZGUuXG4gICAgICAgIGNvbnN0IHJlcyA9IHNlcnZlcl9kYXRhLmRldGFpbDtcbiAgICAgICAgdGhpcy50aW1lc3RhbXAgPSByZXMudGltZXN0YW1wO1xuICAgICAgICB0aGlzLmRpc3BsYXlGZWVkID0gcmVzLmRpc3BsYXlGZWVkO1xuICAgICAgICB0aGlzLmNvcnJlY3QgPSByZXMuY29ycmVjdDtcbiAgICAgICAgdGhpcy5pc0NvcnJlY3RBcnJheSA9IHJlcy5pc0NvcnJlY3RBcnJheTtcbiAgICAgICAgdGhpcy5zZXRMb2NhbFN0b3JhZ2Uoe1xuICAgICAgICAgICAgc2VlZDogdGhpcy5zZWVkLFxuICAgICAgICAgICAgYW5zd2VyOiBhbnN3ZXIsXG4gICAgICAgICAgICB0aW1lc3RhbXA6IHRoaXMudGltZXN0YW1wLFxuICAgICAgICAgICAgcHJvYmxlbUh0bWw6IHRoaXMuZGVzY3JpcHRpb25EaXYuaW5uZXJIVE1MLFxuICAgICAgICAgICAgZGlzcGxheUZlZWQ6IHRoaXMuZGlzcGxheUZlZWQsXG4gICAgICAgICAgICBjb3JyZWN0OiB0aGlzLmNvcnJlY3QsXG4gICAgICAgICAgICBpc0NvcnJlY3RBcnJheTogdGhpcy5pc0NvcnJlY3RBcnJheSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMucmVuZGVyRmVlZGJhY2soKTtcbiAgICAgICAgcmV0dXJuIHNlcnZlcl9kYXRhO1xuICAgIH1cblxuICAgIC8qPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gICAgPT09IEV2YWx1YXRpb24gb2YgYW5zd2VyIGFuZCA9PT1cbiAgICA9PT0gICAgIGRpc3BsYXkgZmVlZGJhY2sgICAgID09PVxuICAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSovXG4gICAgcmVuZGVyRmVlZGJhY2soKSB7XG4gICAgICAgIC8vIFN0YXJ0IGZyb20gYSBjbGVhbiBzbGF0ZTogYSBwcmV2aW91cyBncmFkZSBtYXkgaGF2ZSBsZWZ0IGFuXG4gICAgICAgIC8vIGBgYXJpYS1kZXNjcmliZWRieWBgIHBvaW50aW5nIGF0IGZlZWRiYWNrIGFib3V0IHRvIGJlIHJlcGxhY2VkLlxuICAgICAgICB0aGlzLmNsZWFyQmxhbmtGZWVkYmFjaygpO1xuICAgICAgICBpZiAodGhpcy5jb3JyZWN0KSB7XG4gICAgICAgICAgICB0aGlzLmZlZWRCYWNrRGl2LmNsYXNzTmFtZSA9IFwiYWxlcnQgYWxlcnQtaW5mbyBmaXRiLWZlZWRiYWNrXCI7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZiAodGhpcy5kaXNwbGF5RmVlZCA9PT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIHRoaXMuZGlzcGxheUZlZWQgPSBcIlwiO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5mZWVkQmFja0Rpdi5jbGFzc05hbWUgPSBcImFsZXJ0IGFsZXJ0LWRhbmdlciBmaXRiLWZlZWRiYWNrXCI7XG4gICAgICAgIH1cbiAgICAgICAgLy8gTWFyayB0aGUgYmxhbmtzIHRoZW1zZWx2ZXMuIFRoZSByZWQgYm9yZGVyIGlzIGludmlzaWJsZSB0byBhIHNjcmVlblxuICAgICAgICAvLyByZWFkZXI7IGBgYXJpYS1pbnZhbGlkYGAgaXMgd2hhdCBpdCByZXBvcnRzIHdoZW4gZm9jdXMgcmV0dXJucy5cbiAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCB0aGlzLmJsYW5rQXJyYXkubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHdyb25nID0gIXRoaXMuY29ycmVjdCAmJiB0aGlzLmlzQ29ycmVjdEFycmF5W2pdICE9PSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5ibGFua0FycmF5W2pdLmNsYXNzTGlzdC50b2dnbGUoXG4gICAgICAgICAgICAgICAgXCJpbnB1dC12YWxpZGF0aW9uLWVycm9yXCIsXG4gICAgICAgICAgICAgICAgd3JvbmcsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5ibGFua0FycmF5W2pdLnNldEF0dHJpYnV0ZShcbiAgICAgICAgICAgICAgICBcImFyaWEtaW52YWxpZFwiLFxuICAgICAgICAgICAgICAgIHdyb25nID8gXCJ0cnVlXCIgOiBcImZhbHNlXCIsXG4gICAgICAgICAgICApO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQSBzaW5nbGUgcGllY2Ugb2YgZmVlZGJhY2sgaXMgbm90IGEgbGlzdDsgZG9uJ3QgbWFrZSBhIHNjcmVlbiByZWFkZXJcbiAgICAgICAgLy8gYW5ub3VuY2UgXCJsaXN0LCAxIGl0ZW1cIiBmb3IgaXQuXG4gICAgICAgIGNvbnN0IHNpbmdsZSA9IHRoaXMuZGlzcGxheUZlZWQubGVuZ3RoID09PSAxO1xuICAgICAgICBjb25zdCBsaXN0ID0gc2luZ2xlXG4gICAgICAgICAgICA/IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKVxuICAgICAgICAgICAgOiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwidWxcIik7XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdGhpcy5kaXNwbGF5RmVlZC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgbGV0IGRmID0gdGhpcy5kaXNwbGF5RmVlZFtpXTtcbiAgICAgICAgICAgIGNvbnN0IG9rID0gdGhpcy5pc0NvcnJlY3RBcnJheVtpXSA9PT0gdHJ1ZTtcbiAgICAgICAgICAgIC8vIFJlbmRlciBhbnkgZHluYW1pYyBmZWVkYmFjayBpbiB0aGUgcHJvdmlkZWQgZmVlZGJhY2ssIGZvciBjbGllbnQtc2lkZSBncmFkaW5nIG9mIGR5bmFtaWMgcHJvYmxlbXMuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHRoaXMuZHluX3ZhcnMgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgICAgICAgICAgICBkZiA9IHJlbmRlckR5bmFtaWNGZWVkYmFjayhcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5ibGFua05hbWVzLFxuICAgICAgICAgICAgICAgICAgICB0aGlzLmdpdmVuX2FycixcbiAgICAgICAgICAgICAgICAgICAgaSxcbiAgICAgICAgICAgICAgICAgICAgZGYsXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHluX3ZhcnNfZXZhbCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIC8vIENvbnZlcnQgdGhlIHJldHVybmVkIE5vZGVMaXN0IGludG8gYSBzdHJpbmcgb2YgSFRNTC5cbiAgICAgICAgICAgICAgICBkZiA9XG4gICAgICAgICAgICAgICAgICAgIGRmPy5bMF0gIT09IHVuZGVmaW5lZFxuICAgICAgICAgICAgICAgICAgICAgICAgPyBkZlswXS5wYXJlbnRFbGVtZW50LmlubmVySFRNTFxuICAgICAgICAgICAgICAgICAgICAgICAgOiBcIk5vIGZlZWRiYWNrIHByb3ZpZGVkXCI7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCBpdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChzaW5nbGUgPyBcInNwYW5cIiA6IFwibGlcIik7XG4gICAgICAgICAgICBpdGVtLmlkID0gYCR7dGhpcy5kaXZpZH1fZmVlZGJhY2tfJHtpfWA7XG4gICAgICAgICAgICAvLyBUaGUgY2hlY2sgb3IgY3Jvc3MgaXMgZGVjb3JhdGlvbiAtLSBzY3JlZW4gcmVhZGVycyBlaXRoZXIgc2tpcCBpdFxuICAgICAgICAgICAgLy8gb3IgcmVhZCB0aGUgZW1vamkncyBuYW1lLiBIaWRlIGl0IGFuZCBzYXkgdGhlIHdvcmQgaW5zdGVhZC5cbiAgICAgICAgICAgIGNvbnN0IG1hcmsgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgICAgICAgICAgIG1hcmsuc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpO1xuICAgICAgICAgICAgbWFyay50ZXh0Q29udGVudCA9IG9rID8gXCLinJTvuI9cIiA6IFwi4pyW77iPXCI7XG4gICAgICAgICAgICBjb25zdCBzcG9rZW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgICAgICAgICAgIHNwb2tlbi5jbGFzc05hbWUgPSBcInZpc3VhbGx5aGlkZGVuXCI7XG4gICAgICAgICAgICBzcG9rZW4udGV4dENvbnRlbnQgPSBgJHtcbiAgICAgICAgICAgICAgICBvayA/IHQoXCJtc2dfZml0Yl9jb3JyZWN0XCIpIDogdChcIm1zZ19maXRiX2luY29ycmVjdFwiKVxuICAgICAgICAgICAgfSBgO1xuICAgICAgICAgICAgY29uc3QgYm9keSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgICAgICAgYm9keS5pbm5lckhUTUwgPSBkZiA/PyBcIlwiO1xuICAgICAgICAgICAgaXRlbS5hcHBlbmQobWFyaywgZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoXCIgXCIpLCBzcG9rZW4sIGJvZHkpO1xuICAgICAgICAgICAgbGlzdC5hcHBlbmRDaGlsZChpdGVtKTtcbiAgICAgICAgICAgIC8vIFRpZSB0aGUgZmVlZGJhY2sgdG8gdGhlIGJsYW5rIGl0IGdyYWRlcywgc28gdGFiYmluZyBiYWNrIGludG8gYVxuICAgICAgICAgICAgLy8gd3JvbmcgYW5zd2VyIHJlcGVhdHMgd2h5IGl0IHdhcyB3cm9uZy5cbiAgICAgICAgICAgIGlmICh0aGlzLmJsYW5rQXJyYXlbaV0pIHtcbiAgICAgICAgICAgICAgICB0aGlzLmJsYW5rQXJyYXlbaV0uc2V0QXR0cmlidXRlKFwiYXJpYS1kZXNjcmliZWRieVwiLCBpdGVtLmlkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLmZlZWRCYWNrRGl2LmlubmVySFRNTCA9IFwiXCI7XG4gICAgICAgIGlmICh0aGlzLmRpc3BsYXlGZWVkLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgICAgIC8vIFdpdGggc2V2ZXJhbCBibGFua3MgdGhlIHBlci1ibGFuayBtYXJrcyBhcmUgZWFzeSB0byBsb3NlIHRyYWNrXG4gICAgICAgICAgICAvLyBvZjsgbGVhZCB0aGUgYW5ub3VuY2VtZW50IHdpdGggdGhlIG92ZXJhbGwgdmVyZGljdC5cbiAgICAgICAgICAgIGNvbnN0IHN1bW1hcnkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICAgICAgc3VtbWFyeS5jbGFzc05hbWUgPSBcInZpc3VhbGx5aGlkZGVuXCI7XG4gICAgICAgICAgICBzdW1tYXJ5LnRleHRDb250ZW50ID0gdGhpcy5jb3JyZWN0XG4gICAgICAgICAgICAgICAgPyB0KFwibXNnX2ZpdGJfcmVzdWx0X2NvcnJlY3RcIilcbiAgICAgICAgICAgICAgICA6IHQoXCJtc2dfZml0Yl9yZXN1bHRfaW5jb3JyZWN0XCIpO1xuICAgICAgICAgICAgdGhpcy5mZWVkQmFja0Rpdi5hcHBlbmRDaGlsZChzdW1tYXJ5KTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmZlZWRCYWNrRGl2LmFwcGVuZENoaWxkKGxpc3QpO1xuICAgICAgICB0aGlzLnF1ZXVlTWF0aEpheCh0aGlzLmZlZWRCYWNrRGl2KTtcbiAgICB9XG5cbiAgICAvKj09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgICA9PT0gRnVuY3Rpb25zIGZvciBjb21wYXJlIGJ1dHRvbiA9PT1cbiAgICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cbiAgICBlbmFibGVDb21wYXJlQnV0dG9uKCkge1xuICAgICAgICB0aGlzLmNvbXBhcmVCdXR0b24uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgLy8gX2Bjb21wYXJlRklUQkFuc3dlcnNgXG4gICAgYXN5bmMgY29tcGFyZUZJVEJBbnN3ZXJzKCkge1xuICAgICAgICB2YXIgZGF0YSA9IHt9O1xuICAgICAgICBkYXRhLmRpdl9pZCA9IHRoaXMuZGl2aWQ7XG4gICAgICAgIGRhdGEuY291cnNlID0gZUJvb2tDb25maWcuY291cnNlO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgcGFyYW1zID0gbmV3IFVSTFNlYXJjaFBhcmFtcyhkYXRhKTtcbiAgICAgICAgICAgIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaChcbiAgICAgICAgICAgICAgICBgJHtlQm9va0NvbmZpZy5uZXdfc2VydmVyX3ByZWZpeH0vYXNzZXNzbWVudC9nZXR0b3AxMEFuc3dlcnM/JHtwYXJhbXMudG9TdHJpbmcoKX1gLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGNvbnN0IGpzb24gPSBhd2FpdCByZXNwLmpzb24oKTtcbiAgICAgICAgICAgIHRoaXMuY29tcGFyZUZJVEIoanNvbik7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBmZXRjaGluZyB0b3AgYW5zd2VyczpcIiwgZSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgY29tcGFyZUZJVEIoZGF0YSwgc3RhdHVzLCB3aGF0ZXZlcikge1xuICAgICAgICBjb25zdCBhbnN3ZXJzID0gZGF0YS5kZXRhaWwucmVzO1xuICAgICAgICBjb25zdCB0aXRsZUlkID0gYCR7dGhpcy5kaXZpZH1fY29tcGFyZV90aXRsZWA7XG4gICAgICAgIC8vIEEgcmVhbCBoZWFkZXIgcm93LCBtYXJrZWQgdXAgYXMgb25lLCBzbyBhIHNjcmVlbiByZWFkZXIgY2FuIGFubm91bmNlXG4gICAgICAgIC8vIHRoZSBjb2x1bW4gd2hlbiByZWFkaW5nIGRvd24gdGhlIHRhYmxlLlxuICAgICAgICBsZXQgYm9keSA9IFwiPHRhYmxlPjx0aGVhZD48dHI+XCI7XG4gICAgICAgIGJvZHkgKz0gXCI8dGggc2NvcGU9J2NvbCc+QW5zd2VyPC90aD48dGggc2NvcGU9J2NvbCc+Q291bnQ8L3RoPlwiO1xuICAgICAgICBib2R5ICs9IFwiPC90cj48L3RoZWFkPjx0Ym9keT5cIjtcbiAgICAgICAgZm9yIChjb25zdCByb3cgaW4gYW5zd2Vycykge1xuICAgICAgICAgICAgYm9keSArPVxuICAgICAgICAgICAgICAgIFwiPHRyPjx0ZD5cIiArXG4gICAgICAgICAgICAgICAgYW5zd2Vyc1tyb3ddLmFuc3dlciArXG4gICAgICAgICAgICAgICAgXCI8L3RkPjx0ZD5cIiArXG4gICAgICAgICAgICAgICAgYW5zd2Vyc1tyb3ddLmNvdW50ICtcbiAgICAgICAgICAgICAgICBcIiB0aW1lczwvdGQ+PC90cj5cIjtcbiAgICAgICAgfVxuICAgICAgICBib2R5ICs9IFwiPC90Ym9keT48L3RhYmxlPlwiO1xuXG4gICAgICAgIC8vIFNpbXBsZSBtb2RhbCB3aXRob3V0IEJvb3RzdHJhcC9qUXVlcnlcbiAgICAgICAgY29uc3QgcHJldmlvdXNseUZvY3VzZWQgPSBkb2N1bWVudC5hY3RpdmVFbGVtZW50O1xuICAgICAgICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgb3ZlcmxheS5zdHlsZS5wb3NpdGlvbiA9IFwiZml4ZWRcIjtcbiAgICAgICAgb3ZlcmxheS5zdHlsZS5pbnNldCA9IFwiMFwiO1xuICAgICAgICBvdmVybGF5LnN0eWxlLmJhY2tncm91bmQgPSBcInJnYmEoMCwwLDAsMC41KVwiO1xuICAgICAgICBvdmVybGF5LnN0eWxlLnpJbmRleCA9IFwiOTk5OVwiO1xuXG4gICAgICAgIGNvbnN0IGRpYWxvZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIGRpYWxvZy5jbGFzc05hbWUgPSBcImNvbXBhcmUtbW9kYWxcIjtcbiAgICAgICAgLy8gQW5ub3VuY2UgdGhpcyBhcyBhIGRpYWxvZyBuYW1lZCBieSBpdHMgaGVhZGluZywgYW5kIGhpZGUgdGhlIHBhZ2VcbiAgICAgICAgLy8gYmVoaW5kIGl0IGZyb20gYXNzaXN0aXZlIHRlY2hub2xvZ3kgd2hpbGUgaXQgaXMgb3Blbi5cbiAgICAgICAgZGlhbG9nLnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJkaWFsb2dcIik7XG4gICAgICAgIGRpYWxvZy5zZXRBdHRyaWJ1dGUoXCJhcmlhLW1vZGFsXCIsIFwidHJ1ZVwiKTtcbiAgICAgICAgZGlhbG9nLnNldEF0dHJpYnV0ZShcImFyaWEtbGFiZWxsZWRieVwiLCB0aXRsZUlkKTtcbiAgICAgICAgZGlhbG9nLnRhYkluZGV4ID0gLTE7XG4gICAgICAgIGRpYWxvZy5zdHlsZS5tYXhXaWR0aCA9IFwiNzIwcHhcIjtcbiAgICAgICAgZGlhbG9nLnN0eWxlLm1hcmdpbiA9IFwiMTB2aCBhdXRvXCI7XG4gICAgICAgIGRpYWxvZy5zdHlsZS5iYWNrZ3JvdW5kID0gXCIjZmZmXCI7XG4gICAgICAgIGRpYWxvZy5zdHlsZS5ib3JkZXJSYWRpdXMgPSBcIjZweFwiO1xuICAgICAgICBkaWFsb2cuc3R5bGUuYm94U2hhZG93ID0gXCIwIDJweCAxMnB4IHJnYmEoMCwwLDAsMC4zKVwiO1xuICAgICAgICBkaWFsb2cuc3R5bGUucGFkZGluZyA9IFwiMTZweFwiO1xuXG4gICAgICAgIGNvbnN0IGNsb3NlID0gKCkgPT4ge1xuICAgICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgb25LZXlkb3duLCB0cnVlKTtcbiAgICAgICAgICAgIG92ZXJsYXkucmVtb3ZlKCk7XG4gICAgICAgICAgICAvLyBQdXQgdGhlIHVzZXIgYmFjayB3aGVyZSB0aGV5IHdlcmUsIG5vdCBhdCB0aGUgdG9wIG9mIHRoZSBwYWdlLlxuICAgICAgICAgICAgaWYgKHByZXZpb3VzbHlGb2N1c2VkICYmIHByZXZpb3VzbHlGb2N1c2VkLmZvY3VzKSB7XG4gICAgICAgICAgICAgICAgcHJldmlvdXNseUZvY3VzZWQuZm9jdXMoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgLy8gRXNjYXBlIGNsb3NlcywgYW5kIFRhYiBjeWNsZXMgaW5zaWRlIHRoZSBkaWFsb2c6IGBgYXJpYS1tb2RhbGBgIHRlbGxzXG4gICAgICAgIC8vIGEgc2NyZWVuIHJlYWRlciB0aGUgcmVzdCBvZiB0aGUgcGFnZSBpcyBpbmVydCwgYnV0IGRvZXMgbm90IGtlZXAgdGhlXG4gICAgICAgIC8vIGtleWJvYXJkIGZyb20gdGFiYmluZyBvdXQgaW50byBpdC5cbiAgICAgICAgY29uc3Qgb25LZXlkb3duID0gKGV2KSA9PiB7XG4gICAgICAgICAgICBpZiAoZXYua2V5ID09PSBcIkVzY2FwZVwiKSB7XG4gICAgICAgICAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICAgICBjbG9zZSgpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChldi5rZXkgIT09IFwiVGFiXCIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCBmb2N1c2FibGUgPSBkaWFsb2cucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgICAgICAgICBcImJ1dHRvbiwgW2hyZWZdLCBpbnB1dCwgc2VsZWN0LCB0ZXh0YXJlYSwgW3RhYmluZGV4XTpub3QoW3RhYmluZGV4PSctMSddKVwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmICghZm9jdXNhYmxlLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGZpcnN0ID0gZm9jdXNhYmxlWzBdO1xuICAgICAgICAgICAgY29uc3QgbGFzdCA9IGZvY3VzYWJsZVtmb2N1c2FibGUubGVuZ3RoIC0gMV07XG4gICAgICAgICAgICBpZiAoZXYuc2hpZnRLZXkgJiYgZG9jdW1lbnQuYWN0aXZlRWxlbWVudCA9PT0gZmlyc3QpIHtcbiAgICAgICAgICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgICAgIGxhc3QuZm9jdXMoKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIWV2LnNoaWZ0S2V5ICYmIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgPT09IGxhc3QpIHtcbiAgICAgICAgICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgICAgIGZpcnN0LmZvY3VzKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgY29uc3QgaGVhZGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgY29uc3QgY2xvc2VCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpO1xuICAgICAgICBjbG9zZUJ0bi50eXBlID0gXCJidXR0b25cIjtcbiAgICAgICAgLy8gVGhlIGdseXBoIGlzIGRlY29yYXRpb247IHRoZSBidXR0b24gbmVlZHMgYSBuYW1lIHRoYXQgY2FuIGJlIHNwb2tlbi5cbiAgICAgICAgY29uc3QgY2xvc2VHbHlwaCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgICBjbG9zZUdseXBoLnNldEF0dHJpYnV0ZShcImFyaWEtaGlkZGVuXCIsIFwidHJ1ZVwiKTtcbiAgICAgICAgY2xvc2VHbHlwaC50ZXh0Q29udGVudCA9IFwiXFx1MDBkN1wiO1xuICAgICAgICBjbG9zZUJ0bi5hcHBlbmRDaGlsZChjbG9zZUdseXBoKTtcbiAgICAgICAgY2xvc2VCdG4uc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCB0KFwibXNnX2ZpdGJfY2xvc2VcIikpO1xuICAgICAgICBjbG9zZUJ0bi5zdHlsZS5mbG9hdCA9IFwicmlnaHRcIjtcbiAgICAgICAgY2xvc2VCdG4uY2xhc3NOYW1lID0gXCJidG4gYnRuLWxpZ2h0XCI7XG4gICAgICAgIGNsb3NlQnRuLm9uY2xpY2sgPSBjbG9zZTtcbiAgICAgICAgY29uc3QgdGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDRcIik7XG4gICAgICAgIHRpdGxlLmNsYXNzTmFtZSA9IFwibW9kYWwtdGl0bGVcIjtcbiAgICAgICAgdGl0bGUuaWQgPSB0aXRsZUlkO1xuICAgICAgICB0aXRsZS50ZXh0Q29udGVudCA9IHQoXCJtc2dfZml0Yl90b3BfYW5zd2Vyc1wiKTtcbiAgICAgICAgaGVhZGVyLmFwcGVuZENoaWxkKGNsb3NlQnRuKTtcbiAgICAgICAgaGVhZGVyLmFwcGVuZENoaWxkKHRpdGxlKTtcblxuICAgICAgICBjb25zdCBtb2RhbEJvZHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICBtb2RhbEJvZHkuaW5uZXJIVE1MID0gYm9keTtcblxuICAgICAgICBkaWFsb2cuYXBwZW5kQ2hpbGQoaGVhZGVyKTtcbiAgICAgICAgZGlhbG9nLmFwcGVuZENoaWxkKG1vZGFsQm9keSk7XG4gICAgICAgIG92ZXJsYXkuYXBwZW5kQ2hpbGQoZGlhbG9nKTtcbiAgICAgICAgb3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKGV2KSA9PiB7XG4gICAgICAgICAgICBpZiAoZXYudGFyZ2V0ID09PSBvdmVybGF5KSB7XG4gICAgICAgICAgICAgICAgY2xvc2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQob3ZlcmxheSk7XG4gICAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIG9uS2V5ZG93biwgdHJ1ZSk7XG4gICAgICAgIGRpYWxvZy5mb2N1cygpO1xuICAgIH1cblxuICAgIGRpc2FibGVJbnRlcmFjdGlvbigpIHtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLmJsYW5rQXJyYXkubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIC8vIFJlYWQtb25seSByYXRoZXIgdGhhbiBkaXNhYmxlZDogYSBkaXNhYmxlZCBpbnB1dCBpcyBza2lwcGVkIGJ5XG4gICAgICAgICAgICAvLyB0aGUga2V5Ym9hcmQgYW5kIGJ5IHNjcmVlbiByZWFkZXJzLCBzbyBhIHN0dWRlbnQgcmV2aWV3aW5nIGFcbiAgICAgICAgICAgIC8vIGZpbmlzaGVkIHRpbWVkIGV4YW0gY291bGQgbm8gbG9uZ2VyIGhlYXIgd2hhdCB0aGV5IGFuc3dlcmVkLlxuICAgICAgICAgICAgdGhpcy5ibGFua0FycmF5W2ldLnJlYWRPbmx5ID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuYmxhbmtBcnJheVtpXS5zZXRBdHRyaWJ1dGUoXCJhcmlhLWRpc2FibGVkXCIsIFwidHJ1ZVwiKTtcbiAgICAgICAgfVxuICAgIH1cbn1cblxuLyo9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbj09IEZpbmQgdGhlIGN1c3RvbSBIVE1MIHRhZ3MgYW5kID09XG49PSAgIGV4ZWN1dGUgb3VyIGNvZGUgb24gdGhlbSAgICA9PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJydW5lc3RvbmU6bG9naW4tY29tcGxldGVcIiwgZnVuY3Rpb24gKCkge1xuICAgIGRvY3VtZW50XG4gICAgICAgIC5xdWVyeVNlbGVjdG9yQWxsKFwiW2RhdGEtY29tcG9uZW50PWZpbGxpbnRoZWJsYW5rXVwiKVxuICAgICAgICAuZm9yRWFjaChmdW5jdGlvbiAoZWwsIGluZGV4KSB7XG4gICAgICAgICAgICB2YXIgb3B0cyA9IHtcbiAgICAgICAgICAgICAgICBvcmlnOiBlbCxcbiAgICAgICAgICAgICAgICB1c2VSdW5lc3RvbmVTZXJ2aWNlczogZUJvb2tDb25maWcudXNlUnVuZXN0b25lU2VydmljZXMsXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgaWYgKCFlbC5jbG9zZXN0KFwiW2RhdGEtY29tcG9uZW50PXRpbWVkQXNzZXNzbWVudF1cIikpIHtcbiAgICAgICAgICAgICAgICAvLyBJZiB0aGlzIGVsZW1lbnQgZXhpc3RzIHdpdGhpbiBhIHRpbWVkIGNvbXBvbmVudCwgZG9uJ3QgcmVuZGVyIGl0IGhlcmVcbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICBGSVRCTGlzdFtlbC5pZF0gPSBuZXcgRklUQihvcHRzKTtcbiAgICAgICAgICAgICAgICAgICAgd2luZG93LmNvbXBvbmVudE1hcFtlbC5pZF0gPSBGSVRCTGlzdFtlbC5pZF07XG4gICAgICAgICAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuYXNzZXJ0KFxuICAgICAgICAgICAgICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICBgRXJyb3IgcmVuZGVyaW5nIEZpbGwgaW4gdGhlIEJsYW5rIFByb2JsZW0gJHtlbC5pZH1cbiAgICAgICAgICAgICAgICAgICAgIERldGFpbHM6ICR7ZXJyfWAsXG4gICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbn0pO1xuIiwiLyovLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vXG5hbGVhUFJORyAxLjFcbi8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vL1xuaHR0cHM6Ly9naXRodWIuY29tL21hY21jbWVhbnMvYWxlYVBSTkcvYmxvYi9tYXN0ZXIvYWxlYVBSTkctMS4xLmpzXG4vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy9cbk9yaWdpbmFsIHdvcmsgY29weXJpZ2h0IMKpIDIwMTAgSm9oYW5uZXMgQmFhZ8O4ZSwgdW5kZXIgTUlUIGxpY2Vuc2VcblRoaXMgaXMgYSBkZXJpdmF0aXZlIHdvcmsgY29weXJpZ2h0IChjKSAyMDE3LTIwMjAsIFcuIE1hY1wiIE1jTWVhbnMsIHVuZGVyIEJTRCBsaWNlbnNlLlxuUmVkaXN0cmlidXRpb24gYW5kIHVzZSBpbiBzb3VyY2UgYW5kIGJpbmFyeSBmb3Jtcywgd2l0aCBvciB3aXRob3V0IG1vZGlmaWNhdGlvbiwgYXJlIHBlcm1pdHRlZCBwcm92aWRlZCB0aGF0IHRoZSBmb2xsb3dpbmcgY29uZGl0aW9ucyBhcmUgbWV0OlxuMS4gUmVkaXN0cmlidXRpb25zIG9mIHNvdXJjZSBjb2RlIG11c3QgcmV0YWluIHRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlLCB0aGlzIGxpc3Qgb2YgY29uZGl0aW9ucyBhbmQgdGhlIGZvbGxvd2luZyBkaXNjbGFpbWVyLlxuMi4gUmVkaXN0cmlidXRpb25zIGluIGJpbmFyeSBmb3JtIG11c3QgcmVwcm9kdWNlIHRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlLCB0aGlzIGxpc3Qgb2YgY29uZGl0aW9ucyBhbmQgdGhlIGZvbGxvd2luZyBkaXNjbGFpbWVyIGluIHRoZSBkb2N1bWVudGF0aW9uIGFuZC9vciBvdGhlciBtYXRlcmlhbHMgcHJvdmlkZWQgd2l0aCB0aGUgZGlzdHJpYnV0aW9uLlxuMy4gTmVpdGhlciB0aGUgbmFtZSBvZiB0aGUgY29weXJpZ2h0IGhvbGRlciBub3IgdGhlIG5hbWVzIG9mIGl0cyBjb250cmlidXRvcnMgbWF5IGJlIHVzZWQgdG8gZW5kb3JzZSBvciBwcm9tb3RlIHByb2R1Y3RzIGRlcml2ZWQgZnJvbSB0aGlzIHNvZnR3YXJlIHdpdGhvdXQgc3BlY2lmaWMgcHJpb3Igd3JpdHRlbiBwZXJtaXNzaW9uLlxuVEhJUyBTT0ZUV0FSRSBJUyBQUk9WSURFRCBCWSBUSEUgQ09QWVJJR0hUIEhPTERFUlMgQU5EIENPTlRSSUJVVE9SUyBcIkFTIElTXCIgQU5EIEFOWSBFWFBSRVNTIE9SIElNUExJRUQgV0FSUkFOVElFUywgSU5DTFVESU5HLCBCVVQgTk9UIExJTUlURUQgVE8sIFRIRSBJTVBMSUVEIFdBUlJBTlRJRVMgT0YgTUVSQ0hBTlRBQklMSVRZIEFORCBGSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBUkUgRElTQ0xBSU1FRC4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIENPUFlSSUdIVCBIT0xERVIgT1IgQ09OVFJJQlVUT1JTIEJFIExJQUJMRSBGT1IgQU5ZIERJUkVDVCwgSU5ESVJFQ1QsIElOQ0lERU5UQUwsIFNQRUNJQUwsIEVYRU1QTEFSWSwgT1IgQ09OU0VRVUVOVElBTCBEQU1BR0VTIChJTkNMVURJTkcsIEJVVCBOT1QgTElNSVRFRCBUTywgUFJPQ1VSRU1FTlQgT0YgU1VCU1RJVFVURSBHT09EUyBPUiBTRVJWSUNFUzsgTE9TUyBPRiBVU0UsIERBVEEsIE9SIFBST0ZJVFM7IE9SIEJVU0lORVNTIElOVEVSUlVQVElPTikgSE9XRVZFUiBDQVVTRUQgQU5EIE9OIEFOWSBUSEVPUlkgT0YgTElBQklMSVRZLCBXSEVUSEVSIElOIENPTlRSQUNULCBTVFJJQ1QgTElBQklMSVRZLCBPUiBUT1JUIChJTkNMVURJTkcgTkVHTElHRU5DRSBPUiBPVEhFUldJU0UpIEFSSVNJTkcgSU4gQU5ZIFdBWSBPVVQgT0YgVEhFIFVTRSBPRiBUSElTIFNPRlRXQVJFLCBFVkVOIElGIEFEVklTRUQgT0YgVEhFIFBPU1NJQklMSVRZIE9GIFNVQ0ggREFNQUdFLlxuLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLyovXG5leHBvcnQgZnVuY3Rpb24gYWxlYVBSTkcoKSB7XG4gICAgcmV0dXJuKCBmdW5jdGlvbiggYXJncyApIHtcbiAgICAgICAgXCJ1c2Ugc3RyaWN0XCI7XG5cbiAgICAgICAgY29uc3QgdmVyc2lvbiA9ICdhbGVhUFJORyAxLjEuMCc7XG5cbiAgICAgICAgdmFyIHMwXG4gICAgICAgICAgICAsIHMxXG4gICAgICAgICAgICAsIHMyXG4gICAgICAgICAgICAsIGNcbiAgICAgICAgICAgICwgdWludGEgPSBuZXcgVWludDMyQXJyYXkoIDMgKVxuICAgICAgICAgICAgLCBpbml0aWFsQXJnc1xuICAgICAgICAgICAgLCBtYXNodmVyID0gJydcbiAgICAgICAgO1xuXG4gICAgICAgIC8qIHByaXZhdGU6IGluaXRpYWxpemVzIGdlbmVyYXRvciB3aXRoIHNwZWNpZmllZCBzZWVkICovXG4gICAgICAgIGZ1bmN0aW9uIF9pbml0U3RhdGUoIF9pbnRlcm5hbFNlZWQgKSB7XG4gICAgICAgICAgICB2YXIgbWFzaCA9IE1hc2goKTtcblxuICAgICAgICAgICAgLy8gaW50ZXJuYWwgc3RhdGUgb2YgZ2VuZXJhdG9yXG4gICAgICAgICAgICBzMCA9IG1hc2goICcgJyApO1xuICAgICAgICAgICAgczEgPSBtYXNoKCAnICcgKTtcbiAgICAgICAgICAgIHMyID0gbWFzaCggJyAnICk7XG5cbiAgICAgICAgICAgIGMgPSAxO1xuXG4gICAgICAgICAgICBmb3IoIHZhciBpID0gMDsgaSA8IF9pbnRlcm5hbFNlZWQubGVuZ3RoOyBpKysgKSB7XG4gICAgICAgICAgICAgICAgczAgLT0gbWFzaCggX2ludGVybmFsU2VlZFsgaSBdICk7XG4gICAgICAgICAgICAgICAgaWYoIHMwIDwgMCApIHsgczAgKz0gMTsgfVxuXG4gICAgICAgICAgICAgICAgczEgLT0gbWFzaCggX2ludGVybmFsU2VlZFsgaSBdICk7XG4gICAgICAgICAgICAgICAgaWYoIHMxIDwgMCApIHsgczEgKz0gMTsgfVxuXG4gICAgICAgICAgICAgICAgczIgLT0gbWFzaCggX2ludGVybmFsU2VlZFsgaSBdICk7XG4gICAgICAgICAgICAgICAgaWYoIHMyIDwgMCApIHsgczIgKz0gMTsgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBtYXNodmVyID0gbWFzaC52ZXJzaW9uO1xuXG4gICAgICAgICAgICBtYXNoID0gbnVsbDtcbiAgICAgICAgfTtcblxuICAgICAgICAvKiBwcml2YXRlOiBkZXBlbmRlbnQgc3RyaW5nIGhhc2ggZnVuY3Rpb24gKi9cbiAgICAgICAgZnVuY3Rpb24gTWFzaCgpIHtcbiAgICAgICAgICAgIHZhciBuID0gNDAyMjg3MTE5NzsgLy8gMHhlZmM4MjQ5ZFxuXG4gICAgICAgICAgICB2YXIgbWFzaCA9IGZ1bmN0aW9uKCBkYXRhICkge1xuICAgICAgICAgICAgICAgIGRhdGEgPSBkYXRhLnRvU3RyaW5nKCk7XG5cbiAgICAgICAgICAgICAgICAvLyBjYWNoZSB0aGUgbGVuZ3RoXG4gICAgICAgICAgICAgICAgZm9yKCB2YXIgaSA9IDAsIGwgPSBkYXRhLmxlbmd0aDsgaSA8IGw7IGkrKyApIHtcbiAgICAgICAgICAgICAgICAgICAgbiArPSBkYXRhLmNoYXJDb2RlQXQoIGkgKTtcblxuICAgICAgICAgICAgICAgICAgICB2YXIgaCA9IDAuMDI1MTk2MDMyODI0MTY5MzggKiBuO1xuXG4gICAgICAgICAgICAgICAgICAgIG4gID0gaCA+Pj4gMDtcbiAgICAgICAgICAgICAgICAgICAgaCAtPSBuO1xuICAgICAgICAgICAgICAgICAgICBoICo9IG47XG4gICAgICAgICAgICAgICAgICAgIG4gID0gaCA+Pj4gMDtcbiAgICAgICAgICAgICAgICAgICAgaCAtPSBuO1xuICAgICAgICAgICAgICAgICAgICBuICs9IGggKiA0Mjk0OTY3Mjk2OyAvLyAweDEwMDAwMDAwMCAgICAgIDJeMzJcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmV0dXJuICggbiA+Pj4gMCApICogMi4zMjgzMDY0MzY1Mzg2OTYzZS0xMDsgLy8gMl4tMzJcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIG1hc2gudmVyc2lvbiA9ICdNYXNoIDAuOSc7XG4gICAgICAgICAgICByZXR1cm4gbWFzaDtcbiAgICAgICAgfTtcblxuXG4gICAgICAgIC8qIHByaXZhdGU6IGNoZWNrIGlmIG51bWJlciBpcyBpbnRlZ2VyICovXG4gICAgICAgIGZ1bmN0aW9uIF9pc0ludGVnZXIoIF9pbnQgKSB7XG4gICAgICAgICAgICByZXR1cm4gcGFyc2VJbnQoIF9pbnQsIDEwICkgPT09IF9pbnQ7XG4gICAgICAgIH07XG5cbiAgICAgICAgLyogcHVibGljOiByZXR1cm4gYSAzMi1iaXQgZnJhY3Rpb24gaW4gdGhlIHJhbmdlIFswLCAxXVxuICAgICAgICBUaGlzIGlzIHRoZSBtYWluIGZ1bmN0aW9uIHJldHVybmVkIHdoZW4gYWxlYVBSTkcgaXMgaW5zdGFudGlhdGVkXG4gICAgICAgICovXG4gICAgICAgIHZhciByYW5kb20gPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHZhciB0ID0gMjA5MTYzOSAqIHMwICsgYyAqIDIuMzI4MzA2NDM2NTM4Njk2M2UtMTA7IC8vIDJeLTMyXG5cbiAgICAgICAgICAgIHMwID0gczE7XG4gICAgICAgICAgICBzMSA9IHMyO1xuXG4gICAgICAgICAgICByZXR1cm4gczIgPSB0IC0gKCBjID0gdCB8IDAgKTtcbiAgICAgICAgfTtcblxuICAgICAgICAvKiBwdWJsaWM6IHJldHVybiBhIDUzLWJpdCBmcmFjdGlvbiBpbiB0aGUgcmFuZ2UgWzAsIDFdICovXG4gICAgICAgIHJhbmRvbS5mcmFjdDUzID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICByZXR1cm4gcmFuZG9tKCkgKyAoIHJhbmRvbSgpICogMHgyMDAwMDAgIHwgMCApICogMS4xMTAyMjMwMjQ2MjUxNTY1ZS0xNjsgLy8gMl4tNTNcbiAgICAgICAgfTtcblxuICAgICAgICAvKiBwdWJsaWM6IHJldHVybiBhbiB1bnNpZ25lZCBpbnRlZ2VyIGluIHRoZSByYW5nZSBbMCwgMl4zMl0gKi9cbiAgICAgICAgcmFuZG9tLmludDMyID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICByZXR1cm4gcmFuZG9tKCkgKiAweDEwMDAwMDAwMDsgLy8gMl4zMlxuICAgICAgICB9O1xuXG4gICAgICAgIC8qIHB1YmxpYzogYWR2YW5jZSB0aGUgZ2VuZXJhdG9yIHRoZSBzcGVjaWZpZWQgYW1vdW50IG9mIGN5Y2xlcyAqL1xuICAgICAgICByYW5kb20uY3ljbGUgPSBmdW5jdGlvbiggX3J1biApIHtcbiAgICAgICAgICAgIF9ydW4gPSB0eXBlb2YgX3J1biA9PT0gJ3VuZGVmaW5lZCcgPyAxIDogK19ydW47XG4gICAgICAgICAgICBpZiggX3J1biA8IDEgKSB7IF9ydW4gPSAxOyB9XG4gICAgICAgICAgICBmb3IoIHZhciBpID0gMDsgaSA8IF9ydW47IGkrKyApIHsgcmFuZG9tKCk7IH1cbiAgICAgICAgfTtcblxuICAgICAgICAvKiBwdWJsaWM6IHJldHVybiBpbmNsdXNpdmUgcmFuZ2UgKi9cbiAgICAgICAgcmFuZG9tLnJhbmdlID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICB2YXIgbG9Cb3VuZFxuICAgICAgICAgICAgICAgICwgaGlCb3VuZFxuICAgICAgICAgICAgO1xuXG4gICAgICAgICAgICBpZiggYXJndW1lbnRzLmxlbmd0aCA9PT0gMSApIHtcbiAgICAgICAgICAgICAgICBsb0JvdW5kID0gMDtcbiAgICAgICAgICAgICAgICBoaUJvdW5kID0gYXJndW1lbnRzWyAwIF07XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgbG9Cb3VuZCA9IGFyZ3VtZW50c1sgMCBdO1xuICAgICAgICAgICAgICAgIGhpQm91bmQgPSBhcmd1bWVudHNbIDEgXTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYoIGFyZ3VtZW50c1sgMCBdID4gYXJndW1lbnRzWyAxIF0gKSB7XG4gICAgICAgICAgICAgICAgbG9Cb3VuZCA9IGFyZ3VtZW50c1sgMSBdO1xuICAgICAgICAgICAgICAgIGhpQm91bmQgPSBhcmd1bWVudHNbIDAgXTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gcmV0dXJuIGludGVnZXJcbiAgICAgICAgICAgIGlmKCBfaXNJbnRlZ2VyKCBsb0JvdW5kICkgJiYgX2lzSW50ZWdlciggaGlCb3VuZCApICkge1xuICAgICAgICAgICAgICAgIHJldHVybiBNYXRoLmZsb29yKCByYW5kb20oKSAqICggaGlCb3VuZCAtIGxvQm91bmQgKyAxICkgKSArIGxvQm91bmQ7XG5cbiAgICAgICAgICAgIC8vIHJldHVybiBmbG9hdFxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcmFuZG9tKCkgKiAoIGhpQm91bmQgLSBsb0JvdW5kICkgKyBsb0JvdW5kO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgIC8qIHB1YmxpYzogaW5pdGlhbGl6ZSBnZW5lcmF0b3Igd2l0aCB0aGUgc2VlZCB2YWx1ZXMgdXNlZCB1cG9uIGluc3RhbnRpYXRpb24gKi9cbiAgICAgICAgcmFuZG9tLnJlc3RhcnQgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIF9pbml0U3RhdGUoIGluaXRpYWxBcmdzICk7XG4gICAgICAgIH07XG5cbiAgICAgICAgLyogcHVibGljOiBzZWVkaW5nIGZ1bmN0aW9uICovXG4gICAgICAgIHJhbmRvbS5zZWVkID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBfaW5pdFN0YXRlKCBBcnJheS5wcm90b3R5cGUuc2xpY2UuY2FsbCggYXJndW1lbnRzICkgKTtcbiAgICAgICAgfTtcblxuICAgICAgICAvKiBwdWJsaWM6IHNob3cgdGhlIHZlcnNpb24gb2YgdGhlIFJORyAqL1xuICAgICAgICByYW5kb20udmVyc2lvbiA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgcmV0dXJuIHZlcnNpb247XG4gICAgICAgIH07XG5cbiAgICAgICAgLyogcHVibGljOiBzaG93IHRoZSB2ZXJzaW9uIG9mIHRoZSBSTkcgYW5kIHRoZSBNYXNoIHN0cmluZyBoYXNoZXIgKi9cbiAgICAgICAgcmFuZG9tLnZlcnNpb25zID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICByZXR1cm4gdmVyc2lvbiArICcsICcgKyBtYXNodmVyO1xuICAgICAgICB9O1xuXG4gICAgICAgIC8vIHdoZW4gbm8gc2VlZCBpcyBzcGVjaWZpZWQsIGNyZWF0ZSBhIHJhbmRvbSBvbmUgZnJvbSBXaW5kb3dzIENyeXB0byAoTW9udGUgQ2FybG8gYXBwbGljYXRpb24pXG4gICAgICAgIGlmKCBhcmdzLmxlbmd0aCA9PT0gMCApIHtcbiAgICAgICAgICAgICB3aW5kb3cuY3J5cHRvLmdldFJhbmRvbVZhbHVlcyggdWludGEgKTtcbiAgICAgICAgICAgICBhcmdzID0gWyB1aW50YVsgMCBdLCB1aW50YVsgMSBdLCB1aW50YVsgMiBdIF07XG4gICAgICAgIH07XG5cbiAgICAgICAgLy8gc3RvcmUgdGhlIHNlZWQgdXNlZCB3aGVuIHRoZSBSTkcgd2FzIGluc3RhbnRpYXRlZCwgaWYgYW55XG4gICAgICAgIGluaXRpYWxBcmdzID0gYXJncztcblxuICAgICAgICAvLyBpbml0aWFsaXplIHRoZSBSTkdcbiAgICAgICAgX2luaXRTdGF0ZSggYXJncyApO1xuXG4gICAgICAgIHJldHVybiByYW5kb207XG5cbiAgICB9KSggQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoIGFyZ3VtZW50cyApICk7XG59OyIsImltcG9ydCBGSVRCIGZyb20gXCIuL2ZpdGIuanNcIjtcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpbWVkRklUQiBleHRlbmRzIEZJVEIge1xuICAgIGNvbnN0cnVjdG9yKG9wdHMpIHtcbiAgICAgICAgc3VwZXIob3B0cyk7XG4gICAgICAgIHRoaXMucmVuZGVyVGltZWRJY29uKHRoaXMuaW5wdXREaXYpO1xuICAgICAgICB0aGlzLmhpZGVCdXR0b25zKCk7XG4gICAgICAgIHRoaXMubmVlZHNSZWluaXRpYWxpemF0aW9uID0gdHJ1ZTtcbiAgICB9XG4gICAgaGlkZUJ1dHRvbnMoKSB7XG4gICAgICAgIGlmICh0aGlzLnN1Ym1pdEJ1dHRvbikgdGhpcy5zdWJtaXRCdXR0b24uc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgICAgICBpZiAodGhpcy5jb21wYXJlQnV0dG9uKSB0aGlzLmNvbXBhcmVCdXR0b24uc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICAgIH1cbiAgICByZW5kZXJUaW1lZEljb24oY29tcG9uZW50KSB7XG4gICAgICAgIC8vIHJlbmRlcnMgdGhlIGNsb2NrIGljb24gb24gdGltZWQgY29tcG9uZW50cy4gICAgVGhlIGNvbXBvbmVudCBwYXJhbWV0ZXJcbiAgICAgICAgLy8gaXMgdGhlIGVsZW1lbnQgdGhhdCB0aGUgaWNvbiBzaG91bGQgYmUgYXBwZW5kZWQgdG8uXG4gICAgICAgIHZhciB0aW1lSWNvbkRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIHZhciB0aW1lSWNvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4gICAgICAgIHRpbWVJY29uLnNyYyA9IFwiLi4vX3N0YXRpYy9jbG9jay5wbmdcIjtcbiAgICAgICAgdGltZUljb24uc3R5bGUud2lkdGggPSBcIjE1cHhcIjtcbiAgICAgICAgdGltZUljb24uc3R5bGUuaGVpZ2h0ID0gXCIxNXB4XCI7XG4gICAgICAgIHRpbWVJY29uRGl2LmNsYXNzTmFtZSA9IFwidGltZVRpcFwiO1xuICAgICAgICB0aW1lSWNvbkRpdi50aXRsZSA9IFwiXCI7XG4gICAgICAgIHRpbWVJY29uRGl2LmFwcGVuZENoaWxkKHRpbWVJY29uKTtcbiAgICAgICAgaWYgKGNvbXBvbmVudCkge1xuICAgICAgICAgICAgaWYgKGNvbXBvbmVudC5maXJzdENoaWxkKSB7XG4gICAgICAgICAgICAgICAgY29tcG9uZW50Lmluc2VydEJlZm9yZSh0aW1lSWNvbkRpdiwgY29tcG9uZW50LmZpcnN0Q2hpbGQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjb21wb25lbnQuYXBwZW5kQ2hpbGQodGltZUljb25EaXYpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIGNoZWNrQ29ycmVjdFRpbWVkKCkge1xuICAgICAgICAvLyBSZXR1cm5zIGlmIHRoZSBxdWVzdGlvbiB3YXMgY29ycmVjdCwgaW5jb3JyZWN0LCBvciBza2lwcGVkIChyZXR1cm4gbnVsbCBpbiB0aGUgbGFzdCBjYXNlKVxuICAgICAgICBzd2l0Y2ggKHRoaXMuY29ycmVjdCkge1xuICAgICAgICAgICAgY2FzZSB0cnVlOlxuICAgICAgICAgICAgICAgIHJldHVybiBcIlRcIjtcbiAgICAgICAgICAgIGNhc2UgZmFsc2U6XG4gICAgICAgICAgICAgICAgcmV0dXJuIFwiRlwiO1xuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgIH1cbiAgICBoaWRlRmVlZGJhY2soKSB7XG4gICAgICAgIC8vIEFsc28gZHJvcHMgZWFjaCBibGFuaydzIGFyaWEtZGVzY3JpYmVkYnk6IGhpZGRlbiB0ZXh0IGlzIHN0aWxsIHJlYWRcbiAgICAgICAgLy8gb3V0IHdoZW4gYSBkZXNjcmlwdGlvbiBwb2ludHMgYXQgaXQsIHNvIGxlYXZpbmcgdGhlIGxpbmtzIGluIHBsYWNlXG4gICAgICAgIC8vIHdvdWxkIGFubm91bmNlIGZlZWRiYWNrIHRoZSBzdHVkZW50IGlzIG5vdCBzdXBwb3NlZCB0byBoYXZlIHlldC5cbiAgICAgICAgdGhpcy5jbGVhckJsYW5rRmVlZGJhY2soKTtcbiAgICAgICAgdGhpcy5mZWVkQmFja0Rpdi5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgfVxuXG4gICAgcmVpbml0aWFsaXplTGlzdGVuZXJzKCkge1xuICAgICAgICB0aGlzLnNldHVwQmxhbmtzKCk7XG4gICAgfVxufVxuXG5pZiAodHlwZW9mIHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHdpbmRvdy5jb21wb25lbnRfZmFjdG9yeSA9IHt9O1xufVxud2luZG93LmNvbXBvbmVudF9mYWN0b3J5LmZpbGxpbnRoZWJsYW5rID0gZnVuY3Rpb24gKG9wdHMpIHtcbiAgICBpZiAob3B0cy50aW1lZCkge1xuICAgICAgICByZXR1cm4gbmV3IFRpbWVkRklUQihvcHRzKTtcbiAgICB9XG4gICAgcmV0dXJuIG5ldyBGSVRCKG9wdHMpO1xufTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==