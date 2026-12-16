// Explain in Plain English (EiPE) page script, shared by every EiPE question.
//
// The page is eipe.html?q=<question name>. That question is an activecode
// (made in the Assignment Builder or the book) whose starter code is the
// function to explain and whose tests check code written from an explanation.
// The script loads it from /ns/assessment/htmlsrc, shows the function, and
// builds a read-only activecode with the same tests.
//
// The student explains the function; POST /ns/eipe/generate has an LLM write
// a function from that explanation alone (with the course's token, on the
// server); the code goes into the activecode and runs against the tests.
// Running it logs a unittest event, which the bundle turns into
// SPLICE.reportScoreAndState, so the test result is the score.
//
// The server also judges whether the explanation is a summary or narrates the
// code line by line. A narration whose code passes gets part credit
// (LINE_BY_LINE_CREDIT), and the page shows which of its phrases read out
// which line, so the student sees what to lift into a summary.
(function () {
    "use strict";

    const MAX_CHARS = 250; // the server enforces the same limit
    // Share of the score for a correct line-by-line explanation. Grading keeps
    // the best answer, so a later summary still earns full credit.
    const LINE_BY_LINE_CREDIT = 0.5;

    // Phrases that mean the student wrote code, or narrated it token by
    // token, instead of explaining it. Feedback only: the server doesn't
    // repeat this check.
    const CODE_LIKE = [
        /\bdef\s+\w+\s*\(/, // a function definition
        /[=!<>]=|\+=|-=|\*=|\/=/, // comparison/augmented assignment
        /\b\w+\[[^\]]*\]/, // indexing: nums[i]
        /\b\w+\([^)]*\)\s*:/, // a call or header ending in a colon
        /\bfor\s+\w+\s+in\s+[\w.()[\]]+\s*:/, // a for header
        /\b(?:if|elif|while)\b[^.\n]*:/, // a condition header
        /^(?: {2,}|\t)\S/m, // an indented line
        /`/, // code formatting
    ];

    function explanationProblem(text) {
        text = text.trim();
        if (!text) return "Write an explanation first.";
        if (text.length > MAX_CHARS) {
            return (
                `Keep your explanation to ${MAX_CHARS} characters ` +
                `(yours has ${text.length}). Say what the code does overall, ` +
                "not what each line does."
            );
        }
        if (CODE_LIKE.some((re) => re.test(text))) {
            return (
                "That looks like code. Explain in plain English what the code " +
                "does, as you would to someone who can't read code."
            );
        }
        return null;
    }

    // Theme variables, so the list follows the book's colors and dark mode.
    const PIECES_CSS = `
        .eipe-pieces { margin: 0.4rem 0 0; padding: 0; list-style: none; }
        .eipe-pieces li { display: flex; flex-wrap: wrap; gap: 0.5rem;
            align-items: baseline; margin: 0.35rem 0; }
        .eipe-pieces .piece-text { background: var(--background);
            border: 1px solid var(--synPrompt); border-radius: 4px;
            padding: 0.05rem 0.45rem; }
        .eipe-pieces .piece-arrow { opacity: 0.7; }
        .eipe-pieces code { white-space: pre; font-family: var(--font-monospace);
            font-size: 0.9rem; color: var(--synPlain); }
    `;

    // The pieces of a line-by-line explanation, each beside its code.
    function piecesList(segments) {
        const list = document.createElement("ul");
        list.className = "eipe-pieces";
        for (const segment of segments) {
            const item = document.createElement("li");
            const text = document.createElement("span");
            text.className = "piece-text";
            text.textContent = `“${segment.text}”`;
            const arrow = document.createElement("span");
            arrow.className = "piece-arrow";
            arrow.textContent = "→";
            const code = document.createElement("code");
            code.textContent = segment.code;
            item.append(text, arrow, code);
            list.append(item);
        }
        return list;
    }

    const PLACEHOLDER = "# The code written from your explanation appears here.";

    // Split activecode source the way activecode.js does: an invisible prefix
    // before ^^^^, tests after ====, and the ^^^! and ===! markers dropped
    // while the visible code around them stays.
    function splitSource(text) {
        let prefix = "";
        let tests = "";
        const marker = (match, at) =>
            match[0].length + (text[at + match[0].length] === "\n" ? 1 : 0);
        const pre = text.match(/\^\^\^\^\^*/);
        if (pre) {
            prefix = text.slice(0, pre.index);
            text = text.slice(pre.index + marker(pre, pre.index));
        }
        const suf = text.match(/=====*/);
        if (suf) {
            tests = text.slice(suf.index + marker(suf, suf.index));
            text = text.slice(0, suf.index);
        }
        const starter = text.replace(/\^\^\^!\n?/, "").replace(/===!\n?/, "");
        return { prefix, starter, tests };
    }

    // The question named `name`: its activecode's id, language and code.
    async function loadQuestion(name) {
        const response = await fetch(
            `/ns/assessment/htmlsrc?acid=${encodeURIComponent(name)}`,
        );
        if (!response.ok) throw new Error(`htmlsrc said ${response.status}`);
        const body = await response.json();
        const doc = new DOMParser().parseFromString(body.detail || "", "text/html");
        const component = doc.querySelector('[data-component="activecode"]');
        const source = component && component.querySelector("textarea");
        if (!source) throw new Error(`${name} is not an activecode question`);
        return {
            id: component.id,
            lang: source.dataset.lang || "python",
            ...splitSource(source.textContent),
        };
    }

    // A read-only home for generated code: the question's prefix and tests,
    // with a placeholder where the student's code would go.
    function buildRunner(question) {
        const runner = document.getElementById("eipe-runner");
        const div = document.createElement("div");
        div.dataset.component = "activecode";
        div.id = question.id;
        const area = document.createElement("textarea");
        area.dataset.lang = question.lang;
        area.dataset.timelimit = "25000";
        area.id = `${question.id}_editor`;
        area.style.visibility = "hidden";
        const prefix = question.prefix ? `${question.prefix}^^^^\n` : "";
        area.textContent = `${prefix}${PLACEHOLDER}\n====\n${question.tests}`;
        div.append(area);
        runner.append(div);
        // renderOneComponent registers the component here, and a missing map
        // would make it fail quietly.
        window.componentMap = window.componentMap || {};
        return window.runestoneComponents.renderOneComponent(runner);
    }

    function waitForComponent(id) {
        return new Promise((resolve) => {
            const look = () => {
                const component = window.componentMap && window.componentMap[id];
                if (component && component.editor) resolve(component);
                else setTimeout(look, 100);
            };
            look();
        });
    }

    // Show the function in a read-only editor like the activecode's, so both
    // pieces of code look alike (highlighting, line numbers, dark mode). The
    // bundle doesn't export CodeMirror; the activecode's editor is one.
    function showFunction(ac, source, lang) {
        const box = document.getElementById("eipe-function-box");
        const CodeMirror = ac.editor && ac.editor.constructor;
        if (typeof CodeMirror !== "function") return; // keep the <pre>
        box.textContent = "";
        CodeMirror(box, {
            value: source,
            mode: ac.editor.getOption("mode") || lang,
            lineNumbers: true,
            readOnly: "nocursor",
            viewportMargin: Infinity,
        });
    }

    function setup() {
        const problemId = new URLSearchParams(location.search).get("q");
        const functionBox = document.getElementById("eipe-function");
        const box = document.getElementById("eipe-explanation");
        const button = document.getElementById("eipe-check");
        const count = document.getElementById("eipe-count");
        const status = document.getElementById("eipe-status");
        const generated = document.getElementById("eipe-generated");
        const storageKey = `eipe:${eBookConfig.course}:${eBookConfig.username}:${problemId}`;

        const style = document.createElement("style");
        style.textContent = PIECES_CSS;
        document.head.append(style);

        function show(kind, message, segments) {
            status.className = `eipe-status ${kind}`;
            status.textContent = message;
            if (segments && segments.length) {
                const intro = document.createElement("p");
                intro.style.margin = "0.5rem 0 0";
                intro.textContent = "The steps you described, and the code each one reads out:";
                status.append(intro, piecesList(segments));
            }
        }

        function updateCount() {
            const length = box.value.trim().length;
            count.textContent = `${length} / ${MAX_CHARS} characters`;
            count.classList.toggle("over", length > MAX_CHARS);
        }

        // Keep the explanation across reloads.
        try {
            box.value = localStorage.getItem(storageKey) || "";
        } catch (e) {
            // storage can be blocked in a third-party iframe
        }
        updateCount();
        box.addEventListener("input", () => {
            updateCount();
            try {
                localStorage.setItem(storageKey, box.value);
            } catch (e) {
                // ignore
            }
        });

        if (!problemId) {
            functionBox.textContent = "";
            show("info", "This page needs a question: add ?q=<question name> to its URL.");
            button.disabled = true;
            return;
        }
        button.disabled = true;
        const activecode = loadQuestion(problemId)
            .then(async (question) => {
                const source = question.starter.replace(/^\n+|\s+$/g, "");
                functionBox.textContent = source;
                await buildRunner(question);
                const ac = await waitForComponent(question.id);
                showFunction(ac, source, question.lang);
                return ac;
            })
            .then((ac) => {
                ac.editor.setOption("readOnly", true);
                // Code saved from an earlier visit means there's something to
                // show. The activecode may load it after this point, so look
                // again whenever the editor changes.
                const showSaved = () => {
                    if (generated.hidden && !ac.editor.getValue().startsWith(PLACEHOLDER)) {
                        generated.hidden = false;
                        ac.editor.refresh();
                    }
                };
                showSaved();
                ac.editor.on("change", showSaved);
                button.disabled = false;
                return ac;
            });
        activecode.catch((e) => {
            console.error("EiPE: couldn't load the question", problemId, e);
            functionBox.textContent = "";
            show("info", "Sorry, this question couldn't be loaded.");
        });

        async function check() {
            const explanation = box.value.trim();
            const problem = explanationProblem(explanation);
            if (problem) {
                show("info", problem);
                return;
            }
            button.disabled = true;
            show("info", "Writing code from your explanation…");
            try {
                const response = await fetch("/ns/eipe/generate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ problem_id: problemId, explanation }),
                });
                const body = await response.json().catch(() => ({}));
                if (response.status === 401) {
                    show("info", "Log in to Runestone to check your explanation.");
                    return;
                }
                if (!response.ok) {
                    show(
                        "info",
                        "Sorry, your explanation couldn't be checked right now. " +
                            "Try again in a minute.",
                    );
                    console.error("EiPE: /ns/eipe/generate said", response.status, body);
                    return;
                }
                if (body.status !== "generated") {
                    show("info", body.message || "Sorry, something went wrong.");
                    return;
                }

                const ac = await activecode;
                generated.hidden = false;
                ac.editor.setValue(body.code);
                ac.editor.refresh();
                show("info", "Running the tests on the code…");
                const lineByLine = body.level === "line_by_line";
                // read by the bundle when it reports the run's score
                ac.spliceCredit = lineByLine ? LINE_BY_LINE_CREDIT : 1;
                ac.unit_results = null;
                await ac.runButtonHandler();
                const passed = /^percent:100(\.0+)?:/.test(ac.unit_results || "");
                const sayWhole =
                    "What do those steps add up to? Say what the function does " +
                    "as a whole, in one sentence, the way you'd tell a classmate.";
                if (passed && !lineByLine) {
                    show(
                        "pass",
                        "The code written from your explanation passes all the tests.",
                    );
                } else if (passed) {
                    show(
                        "revise",
                        "Each step you described is right: the code written from " +
                            "your explanation passes the tests. But you described " +
                            `the code one step at a time. ${sayWhole} This one gets ` +
                            "half credit; a summary gets full credit.",
                        body.steps,
                    );
                } else if (lineByLine) {
                    show(
                        "revise",
                        "The code written from your explanation doesn't pass all " +
                            "the tests, and your explanation describes the code one " +
                            `step at a time. ${sayWhole}`,
                        body.steps,
                    );
                } else {
                    show(
                        "revise",
                        "The code written from your explanation doesn't pass all " +
                            "the tests. Compare it with the function above, then " +
                            "revise your explanation.",
                    );
                }
            } catch (e) {
                console.error("EiPE:", e);
                show(
                    "info",
                    "Sorry, your explanation couldn't be checked right now. " +
                        "Try again in a minute.",
                );
            } finally {
                button.disabled = false;
            }
        }

        button.addEventListener("click", check);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setup);
    } else {
        setup();
    }
})();
