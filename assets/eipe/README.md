# Explain in Plain English (EiPE) questions

A student reads a function and explains in plain English what it does. An LLM
writes code from the explanation alone, without seeing the function. That code
runs against the function's tests, and the test result is the score. The method
is from Smith & Zilles (ITiCSE 2024). The server also judges whether the
explanation is a summary or reads the code out line by line. A correct
line-by-line explanation gets half credit, and the page asks the student to say
what the steps add up to.

This folder is published to `external/eipe/`. Runestone serves those files
as-is, so the pages don't go through PreTeXt.

## Files

- `eipe.html`: the page for every EiPE question. It's loaded as
  `eipe.html?q=<source question name>`. It shows the function, takes the
  explanation, and runs the generated code in a read-only activecode with the
  source question's tests.
- `eipe_page.js`: the page logic. It loads the source question from
  `/ns/assessment/htmlsrc`, calls `POST /ns/eipe/generate`, shows feedback,
  and sets the half credit (`LINE_BY_LINE_CREDIT`).
- Everything else is a Runestone JavaScript bundle, built from
  `RunestoneInteractive/rs` `main` plus two small changes for components
  inside an iframe question:
  - a test run's score is reported to the assignment page
    (`SPLICE.reportScoreAndState`), scaled by the page's credit;
  - no donation appeal is shown.

  Rebuild it from the `eipe-bundle` branch of
  [aspadiyath/rs](https://github.com/aspadiyath/rs/tree/eipe-bundle), in
  `bases/rsptx/interactives`:
  `npm run build -- --env builddir=<this folder>`. That development build
  doesn't clear the folder, so the EiPE files survive. It also leaves files
  from earlier builds in place, so after a rebuild, check the folder for chunks
  that are no longer used.

## Adding a question (no book rebuild)

1. **The source question.** Make an activecode question in the Assignment
   Builder:
   - its starter code is the function the student explains, and nothing else;
   - its tests (the suffix code) check a function with the same name.

   The builder adds it to whatever assignment you create it in, and students
   would see it there as a plain activecode with the answer filled in. So
   create it in a hidden assignment (for example "EiPE sources", not visible
   to students).
2. **The iFrame question.** Create a question with the iFrame option. Its URL
   is this page under the published book, with the source question's name:
   `/ns/books/published/<book>/external/eipe/eipe.html?q=<name>`. Add it to
   the assignment students do. The grade is recorded under this iFrame question.

## Requirements

- The course needs an LLM API key that covers the `eipe` feature. This is the
  same course-level key setup CodeTailor uses.
- The server needs `/ns/eipe/generate` (rs PR #1733). The line-by-line judgment
  needs rs PR #1740.
- Students must be logged in. The page uses the assignment page's login.

## Known limits

- **Not for timed exams.** The page shows the generated code and feedback even
  during an exam.
- **The score is reported by the browser**, as it is for any activecode.
- **The line-by-line judgment hasn't been checked against human ratings yet.**
